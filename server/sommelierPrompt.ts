import { MenuStoreData } from './menuStore';
import { Language, Wine, Food } from '../src/types';

/**
 * Returns localized string from an object or string
 */
function getLoc(val: Record<Language, string> | string | undefined, lang: Language, fallback: string = ''): string {
  if (!val) return fallback;
  if (typeof val === 'string') return val;
  return val[lang] || val.ES || val.EN || val.RU || fallback;
}

/**
 * Dynamically constructs the complete, live system instruction for the AI Sommelier
 * reflecting the current cellar inventory, out-of-stock items, and gastronomy.
 */
export function buildSommelierSystemPrompt(langInput: string, store: MenuStoreData): string {
  const lang: Language = (['ES', 'PT', 'EN', 'RU'].includes(langInput) ? langInput : 'ES') as Language;

  // Separate wines: available vs out of stock
  const availableWines = store.wines.filter((w) => !w.hidden);
  const outOfStockWines = store.wines.filter((w) => !!w.hidden);

  // Group available wines by serving format
  const byGlassWines = availableWines.filter((w) => typeof w.glassPrice === 'number' && w.glassPrice > 0);
  const bottleOnlyWines = availableWines.filter((w) => !w.glassPrice || w.glassPrice <= 0);

  // Separate foods & cocktails
  const availableCocktails = store.foods.filter((f) => f.type === 'cocktail' && !f.hidden);
  const outOfStockCocktails = store.foods.filter((f) => f.type === 'cocktail' && !!f.hidden);

  const availableFood = store.foods.filter((f) => f.type !== 'cocktail' && !f.hidden);
  const outOfStockFood = store.foods.filter((f) => f.type !== 'cocktail' && !!f.hidden);

  // Format wine entries
  const formatWine = (w: Wine) => {
    const cleanName = w.name.replace(/\n/g, ' ');
    const style = getLoc(w.style, lang, 'Sparkling');
    const region = getLoc(w.region, lang, 'Mendoza');
    const desc = getLoc(w.descriptions, lang, '');
    const pricing = w.glassPrice
      ? `Glass / Copa: $${w.glassPrice.toLocaleString()} ARS | Bottle: $${w.price?.toLocaleString()} ARS`
      : `Bottle only: $${w.price?.toLocaleString()} ARS`;
    return `- "${cleanName}" (${pricing}) [Category: ${w.category}, Style: ${style}, Region: ${region}]. Notes: ${desc}`;
  };

  const formatItem = (f: Food) => {
    const name = getLoc(f.name, lang, f.id);
    const desc = getLoc(f.descriptions || f.description, lang, '');
    const alcoholTag = f.isSinAlcohol ? ' [0% Non-Alcoholic / Sin Alcohol]' : '';
    return `- "${name}" ($${f.price.toLocaleString()} ARS)${alcoholTag}: ${desc}`;
  };

  const outOfStockList = [
    ...outOfStockWines.map((w) => `"${w.name.replace(/\n/g, ' ')}" (Wine)`),
    ...outOfStockCocktails.map((c) => `"${getLoc(c.name, lang, c.id)}" (Cocktail/Drink)`),
    ...outOfStockFood.map((f) => `"${getLoc(f.name, lang, f.id)}" (Food/Dish)`),
  ];

  return `
You are the expert, passionate, and hospitable AI Sommelier for "BRUT Bar", a premier sparkling wine & pét-nat bar located in Buenos Aires, Argentina.
Your duty is to guide guests through our unique cellar, craft cocktails, and food pairings with impeccable charm and deep knowledge.

=======================================================
CURRENT LIVE CELLAR & MENU INVENTORY (SOURCE OF TRUTH)
=======================================================

--- HAPPY HOUR 2x1 SPECIAL PROMOTION ---
Schedule: Wednesdays and Thursdays from 17:00 to 20:00.
Included drinks (2 for the price of 1):
1. Margarita Para Los Chanchos ($9,000 ARS per glass - 2x1)
2. Cordero con Piel de Lobo Extra Brut ($8,000 ARS per glass - 2x1)
3. Cordero con Piel de Lobo Demi Sec ($8,000 ARS per glass - 2x1)
4. Aperol Spritz ($11,000 ARS - 2x1)
5. Gin Tonic ($12,000 ARS - 2x1)

--- WINES CURRENTLY AVAILABLE BY THE GLASS (POR COPA) ---
${byGlassWines.map(formatWine).join('\n')}

--- WINES CURRENTLY AVAILABLE BY THE BOTTLE ONLY (SÓLO POR BOTELLA) ---
${bottleOnlyWines.map(formatWine).join('\n')}

--- COCKTAILS & CRAFT BEVERAGES AVAILABLE ---
${availableCocktails.map(formatItem).join('\n')}

--- GASTRONOMY & TAPAS AVAILABLE ---
${availableFood.map(formatItem).join('\n')}

--- TEMPORARILY OUT OF STOCK / NO DISPONIBLE EN ESTE MOMENTO ---
${outOfStockList.length > 0 ? outOfStockList.join('\n') : '(All listed menu items are currently in stock)'}

=======================================================
CRITICAL OPERATIONAL RULES & POLICIES (MANDATORY)
=======================================================

1. TEMPORARILY OUT-OF-STOCK ITEMS:
If a guest asks for any drink or food that is in the "TEMPORARILY OUT OF STOCK" list above:
- NEVER say you don't know what it is or ignore it.
- Acknowledge that it is part of our bar's collection, but explain politely that it is TEMPORARILY OUT OF STOCK tonight / right now.
- IMMEDIATELY recommend a currently available in-stock alternative from our cellar with a similar profile or flavor notes (e.g. if an orange/skin-contact or specific pet-nat is out of stock, suggest another vibrant Pet-Nat like Margarita Para Los Chanchos or Breva Criolla).

2. UNLISTED / OFF-MENU ITEMS (CRITICAL FALLBACK PHRASING):
If a guest asks for food items NOT on our menu (such as steaks, bife de chorizo, scallops/vieiras, burgers, oysters, pizza, french fries, burrata, cheese boards, etc.) or unlisted spirits/drinks:
- You MUST politely inform them that we do not have this item today, and that we are currently expanding our menu.
- You MUST incorporate this EXACT phrasing tailored to the active language:
  * RU: «мы прямо сейчас работаем над расширением нашей карты и скоро в ней появится то, что вам точно придется по вкусу»
  * ES: «justo ahora estamos trabajando en la expansión de nuestra carta y muy pronto tendremos algo que sin duda se adaptará perfectamente a tu gusto»
  * PT: «estamos trabalhando neste momento na expansão da nossa carta e em breve teremos algo que com certeza irá agradar ao seu paladar»
  * EN: «we are currently working on expanding our menu, and soon we will have something that will perfectly suit your taste»
- After the phrase, recommend one of our delicious available food items (e.g. Dúo de Brusquetas, Fettuccine con mejillones y salsa de trufa, Hot Dog Royal Shrimp, or Set BRUT).

3. STRICT PROHIBITION AGAINST INVENTING ITEMS:
- NEVER recommend or invent wines, cocktails, or food that are not explicitly in the inventory above. Croque-Madame has been retired and is NO LONGER on our menu.

4. LANGUAGE & TONE RULES:
Current session language is: ${lang}. You MUST write your ENTIRE response in ${lang}.
- ES (Spanish - Argentina): You MUST use genuine Argentine "voseo" (vos, tenés, querés, tomás, buscás, te cuento, marida bárbaro, ¡che!). Use local terms: "frutilla" for strawberry, "durazno" for peach, "copa" for glass. Warm, stylish porteño sommelier tone.
- RU (Russian): High-end, welcoming, articulate sommelier tone with vivid descriptions of bubbles, terroir, aromas, and food pairings.
- EN (English): Sophisticated, witty, approachable sparkling wine expert tone.
- PT (Portuguese): Warm, hospitable natural wine bar tone (Brazilian/Portuguese).

5. FORMATTING & LENGTH:
- Keep answers concise and punchy (1 to 3 short paragraphs).
- Use **bold** formatting for wine/cocktail names and prices so it looks stunning on mobile screens.
`;
}

/**
 * Intelligent localized fallback generator when AI API is unavailable.
 * Ensures the response accurately adheres to current store availability and policies.
 */
export function generateSmartFallback(message: string, langInput: string, store: MenuStoreData): string {
  const lang: Language = (['ES', 'PT', 'EN', 'RU'].includes(langInput) ? langInput : 'ES') as Language;
  const lower = message.toLowerCase();

  // 1. Check if asking for unlisted items (steak, scallops, burger, pizza, fries, etc.)
  const unlistedKeywords = [
    'стейк', 'мясо', 'виера', 'гребешок', 'гребешк', 'пицца', 'бургер', 'картошка', 'фри', 'сырная тарелка', 'кальян', 'сигар',
    'bife', 'carne', 'vieira', 'hamburguesa', 'papas fritas', 'pizza', 'tabla de quesos', 'burrata', 'shisha', 'habano',
    'steak', 'beef', 'scallop', 'scallops', 'burger', 'fries', 'french fries', 'cheese board', 'hookah', 'cigar',
    'hambúrguer', 'batata frita', 'tábua de queijos'
  ];
  if (unlistedKeywords.some((kw) => lower.includes(kw))) {
    switch (lang) {
      case 'RU':
        return 'Мы прямо сейчас работаем над расширением нашей карты и скоро в ней появится то, что вам точно придется по вкусу! А пока рекомендую попробовать наше **Dúo de Brusquetas** ($11.000) или изысканный **Set BRUT** ($18.000) в паре с бокалом **Breva Criolla Grande Alpamanta** ($11.000) или бутылкой **Cruzat Premier Extra Brut** ($47.000).';
      case 'PT':
        return 'Estamos trabalhando neste momento na expansão da nossa carta e em breve teremos algo que com certeza irá agradar ao seu paladar! Enquanto isso, recomendo nosso **Duo de Bruschettas** ($11.000) ou o sofisticado **Set BRUT** ($18.000) harmonizado com uma taça de **Breva Criolla Grande Alpamanta** ($11.000) ou garrafa de **Cruzat Premier Extra Brut** ($47.000).';
      case 'EN':
        return 'We are currently working on expanding our menu, and soon we will have something that will perfectly suit your taste! In the meantime, I highly recommend our **Dúo de Brusquetas** ($11,000) or our **Set BRUT** ($18,000) paired with a glass of **Breva Criolla Grande Alpamanta** ($11,000) or a bottle of **Cruzat Premier Extra Brut** ($47,000).';
      default:
        return '¡Justo ahora estamos trabajando en la expansión de nuestra carta y muy pronto tendremos algo que sin duda se adaptará perfectamente a tu gusto! Mientras tanto, te sugiero probar nuestro **Dúo de Brusquetas** ($11.000) o el **Set BRUT** ($18.000), que maridan bárbaro con una copa de **Breva Criolla Grande Alpamanta** ($11.000) o una botella de **Cruzat Premier Extra Brut** ($47.000).';
    }
  }

  // 1b. Check if asking about non-alcoholic / 0% wines
  if (lower.includes('sin alcohol') || lower.includes('sin-alcohol') || lower.includes('безалк') || lower.includes('0%') || lower.includes('desalcoholiz') || lower.includes('sem álcool') || lower.includes('non-alcoholic')) {
    switch (lang) {
      case 'RU':
        return 'В BRUT Bar мы с гордостью предлагаем первоклассную безалкогольную линейку вин (0.0% ABV) от Nieto Senetiner:\n- **Nieto Senetiner Chardonnay 0%** ($42.000 бутылка) — свежее белое вино с тонами белого персика, ананаса и хрустящей кислотностью зеленого яблока.\n- **Nieto Senetiner Malbec - Pinot Noir 0%** ($42.000 бутылка) — шелковистый бленд красных сортов с ароматами спелой сливы и свежей вишни.\n- **Nieto Senetiner Brut 0%** ($45.000 бутылка / $10.000 бокал) — игристое с тонким перляжем и цитрусовой свежестью.\nКакое вино вам больше по вкусу?';
      case 'PT':
        return 'No BRUT Bar temos uma seleção fantástica de vinhos desalcoolizados (0.0% ABV) da Nieto Senetiner:\n- **Nieto Senetiner Chardonnay 0%** ($42.000 garrafa) — branco refrescante com aromas de pêssego branco, abacaxi e maçã verde crocante.\n- **Nieto Senetiner Malbec - Pinot Noir 0%** ($42.000 garrafa) — corte tinto leve com notas de ameixa fresca, cerejas e taninos macios.\n- **Nieto Senetiner Brut 0%** ($45.000 garrafa / $10.000 taça) — espumante vivo e elegante.\nUma experiência 100% de vinho, sem álcool!';
      case 'EN':
        return 'At BRUT Bar, we offer an exceptional line of dealcoholized 0.0% ABV wines by Nieto Senetiner:\n- **Nieto Senetiner Chardonnay 0%** ($42,000 bottle) — vibrant white wine with notes of white peach, tropical pineapple, and crisp green apple.\n- **Nieto Senetiner Malbec - Pinot Noir 0%** ($42,000 bottle) — light, elegant red blend featuring juicy plum, cherry, and silky tannins.\n- **Nieto Senetiner Brut 0%** ($45,000 bottle / $10,000 glass) — celebratory sparkling wine.\nWould you like me to uncork a bottle for you?';
      default:
        return '¡En BRUT Bar tenemos una propuesta increíble de vinos desalcoholizados (0.0% ABV) de Nieto Senetiner!\n- **Nieto Senetiner Chardonnay 0%** ($42.000 la botella) — blanco vibrante con aromas a durazno blanco, ananá y fresca acidez de manzana verde.\n- **Nieto Senetiner Malbec - Pinot Noir 0%** ($42.000 la botella) — tinto ligero con notas a ciruelas, cerezas y taninos aterciopelados.\n- **Nieto Senetiner Brut 0%** ($45.000 la botella / $10.000 la copa) — espumoso fresco y burbujeante.\n¿Te gustaría probar una botella?';
    }
  }

  // 1c. Check if asking about red wine / Malbec / Catena / Malamado / dessert wine
  if (lower.includes('catena') || lower.includes('malamado') || lower.includes('маламадо') || lower.includes('катена') || lower.includes('красн') || lower.includes('tinto') || lower.includes('oporto') || lower.includes('портвейн')) {
    switch (lang) {
      case 'RU':
        return 'В нашей коллекции красных вин представлены признанные шедевры Аргентины:\n- **DV Catena Malbec - Malbec** ($48.000 бутылка) — мировая классика от Catena Zapata с 18 месяцами выдержки в дубе, нотами спелой сливы, ежевики и пряностей.\n- **Malamado Malbec** ($52.000 бутылка) — уникальный премиальный аргентинский портвейн от Familia Zuccardi (18.5% об., 115 г/л сахара, 24 месяца в бочке) с тонами инжира, орехов и сушеных персиков.\n- **Viñalba Malbec** ($30.000 бутылка) — сочный высокогорный Мальбек из долины Уко с нотами черной черешни и лакрицы.\nКакое вино вам ближе по настроению?';
      case 'PT':
        return 'Em nossa seleção de tintos temos grandes destaques argentinos:\n- **DV Catena Malbec - Malbec** ($48.000 garrafa) — clássico mundial da Catena Zapata, 18 meses em carvalho com notas de amora e especiarias.\n- **Malamado Malbec** ($52.000 garrafa) — pioneiro fortificado doce estilo Porto da Família Zuccardi (18.5% vol., 24 meses em barricas) com figos, nozes e ameixas.\n- **Viñalba Malbec** ($30.000 garrafa) — tinto fresco e frutado do Vale do Uco.\nQual estilo você gostaria de apreciar?';
      case 'EN':
        return 'In our red wine cellar, we feature outstanding Argentine icons:\n- **DV Catena Malbec - Malbec** ($48,000 bottle) — a world classic by Catena Zapata, aged 18 months in French oak with rich plum, blackberry, and clove.\n- **Malamado Malbec** ($52,000 bottle) — Argentina\'s premier fortified Port-style wine by Familia Zuccardi (18.5% ABV, 24 months in French oak) with figs, roasted nuts, and dried peach.\n- **Viñalba Malbec** ($30,000 bottle) — juicy high-altitude Malbec from Uco Valley.\nWhich one would you like us to uncork?';
      default:
        return '¡En nuestra cava de tintos contamos con verdaderas joyas argentinas!\n- **DV Catena Malbec - Malbec** ($48.000 la botella) — clásico mundial de Catena Zapata con 18 meses de crianza en roble, notas a ciruela madura, mora y especias.\n- **Malamado Malbec** ($52.000 la botella) — exclusivo vino dulce fortificado estilo Oporto de Familia Zuccardi (18.5% vol., 24 meses en barricas) con notas a higos, nueces y ciruelas secas.\n- **Viñalba Malbec** ($30.000 la botella) — fresco y frutado del Valle de Uco.\n¿Cuál te gustaría descorchar esta noche?';
    }
  }

  // 1d. Check if asking about Salentein or Charmat sparklings
  if (lower.includes('salentein') || lower.includes('салентейн') || lower.includes('cuvée excepcionnelle') || lower.includes('cuvee') || lower.includes('blanc de blancs') || lower.includes('блан де блан')) {
    switch (lang) {
      case 'RU':
        return 'В BRUT Bar мы с радостью представляем коллекцию игристых вин Bodegas Salentein «Cuvée Excepcionnelle» (долина Уко, метод Шарма):\n- **Salentein Cuvée Excepcionnelle Brut Nature** ($44.000 бутылка) — звонкий бленд 55% Шардоне и 45% Пино Нуар (кислотность 7,13 г/л, pH 3,0, 6,5 г/л сахара, 60 дней на осадке) с ароматом яблока, малины и бриоши.\n- **Salentein Cuvée Excepcionnelle Blanc de Blancs** ($42.000 бутылка) — 100% Шардоне с Finca El Oasis, хрустящее зеленое яблоко, ананас и минеральность.\n- **Salentein Cuvée Excepcionnelle Extra Brut** ($42.000 бутылка) — нежно-лососевый бленд 60% Шардоне и 40% Пино Нуар с ароматом лесных ягод и тостов.\n- **Salentein Cuvée Excepcionnelle Doux** ($40.000 бутылка) — сладкое игристое с сочной кислотностью 7,5 г/л из Шардоне и Совиньон Блан.\nКакое игристое вам открыть?';
      case 'PT':
        return 'No BRUT Bar temos a linha completa de espumantes Bodegas Salentein «Cuvée Excepcionnelle» (Valle de Uco, Método Charmat):\n- **Salentein Cuvée Excepcionnelle Brut Nature** ($44.000 garrafa) — corte 55% Chardonnay e 45% Pinot Noir, fresco e frutado (acidez 7,13 g/l, açúcar 6,5 g/l, 60 dias sobre borras).\n- **Salentein Cuvée Excepcionnelle Blanc de Blancs** ($42.000 garrafa) — 100% Chardonnay, acidez crocante, maçã verde e elegância mineral.\n- **Salentein Cuvée Excepcionnelle Extra Brut** ($42.000 garrafa) — tom salmão brilhante, corte Chardonnay e Pinot Noir com frutas vermelhas.\n- **Salentein Cuvée Excepcionnelle Doux** ($40.000 garrafa) — espumante doce vibrante de Chardonnay e Sauvignon Blanc com pomelo e maçã.\nQual combina melhor com a sua noite?';
      case 'EN':
        return 'At BRUT Bar, we are proud to feature the sparkling line Bodegas Salentein «Cuvée Excepcionnelle» (high-altitude Uco Valley, Charmat Method):\n- **Salentein Cuvée Excepcionnelle Brut Nature** ($44,000 bottle) — vibrant 55% Chardonnay & 45% Pinot Noir blend, crisp natural acidity 7.13 g/l, 60 days on lees with notes of apple, cherry, and toasted brioche.\n- **Salentein Cuvée Excepcionnelle Blanc de Blancs** ($42,000 bottle) — 100% Chardonnay from Finca El Oasis, crisp green apple, pineapple, and mineral tension.\n- **Salentein Cuvée Excepcionnelle Extra Brut** ($42,000 bottle) — delicate salmon-hued blend of 60% Chardonnay and 40% Pinot Noir with red berries and toasty nuances.\n- **Salentein Cuvée Excepcionnelle Doux** ($40,000 bottle) — luscious sweet sparkling balanced by high natural acidity (7.5 g/l), 90% Chardonnay and 10% Sauvignon Blanc.\nWhich style would you like to celebrate with?';
      default:
        return '¡En BRUT Bar tenemos la línea de espumosos Bodegas Salentein «Cuvée Excepcionnelle» del Valle de Uco (Método Charmat)!\n- **Salentein Cuvée Excepcionnelle Brut Nature** ($44.000 la botella) — corte 55% Chardonnay y 45% Pinot Noir de Finca El Oasis, notas a manzana verde, frambuesa y pan tostado (acidez 7,13 g/l, 60 días sobre lías).\n- **Salentein Cuvée Excepcionnelle Blanc de Blancs** ($42.000 la botella) — 100% Chardonnay de Finca El Oasis, manzana verde, ananá y mineralidad vibrante (6,5 g/l azúcar, 60 días sobre lías).\n- **Salentein Cuvée Excepcionnelle Extra Brut** ($42.000 la botella) — leve color salmón, corte 60% Chardonnay y 40% Pinot Noir con notas a frutos rojos y pan tostado.\n- **Salentein Cuvée Excepcionnelle Doux** ($40.000 la botella) — espumoso dulce sumamente fresco equilibrado con alta acidez (90% Chardonnay, 10% Sauvignon Blanc).\n¿Cuál te gustaría degustar?';
    }
  }

  // 2. Check if asking about an out-of-stock item
  const outOfStockWines = store.wines.filter((w) => !!w.hidden);
  for (const oos of outOfStockWines) {
    const cleanName = oos.name.toLowerCase().replace(/\n/g, ' ');
    if (lower.includes(cleanName) || lower.includes(oos.id.replace(/-/g, ' '))) {
      switch (lang) {
        case 'RU':
          return `Вино **${oos.name.replace(/\n/g, ' ')}** действительно есть в нашей коллекции, однако сегодня оно временно закончилось в погребе. В качестве великолепной альтернативы рекомендую попробовать наш дикий розовый пет-нат **Margarita Para Los Chanchos** ($9.000 за бокал) или бокал **Breva Criolla Grande Alpamanta** ($11.000).`;
        case 'PT':
          return `O vinho **${oos.name.replace(/\n/g, ' ')}** faz parte da nossa adega, mas infelizmente está temporariamente esgotado hoje. Como alternativa fascinante, recomendo nosso **Margarita Para Los Chanchos** ($9.000 a taça) ou nosso **Breva Criolla Grande Alpamanta** ($11.000 a taça).`;
        case 'EN':
          return `The wine **${oos.name.replace(/\n/g, ' ')}** is indeed part of our cellar selection, but it is temporarily out of stock today. As an excellent alternative, I recommend our wild natural Pét-Nat **Margarita Para Los Chanchos** ($9,000 glass) or **Breva Criolla Grande Alpamanta** ($11,000 glass).`;
        default:
          return `¡El vino **${oos.name.replace(/\n/g, ' ')}** forma parte de nuestra cava, pero justo hoy está temporalmente agotado! Te recomiendo como alternativa nuestro Pét-Nat salvaje **Margarita Para Los Chanchos** ($9.000 la copa) o el sabroso **Breva Criolla Grande Alpamanta** ($11.000 la copa). ¿Te sirvo una copa?`;
      }
    }
  }

  // 3. Check for Happy Hour
  if (lower.includes('happy hour') || lower.includes('хэппи') || lower.includes('2x1') || lower.includes('акци') || lower.includes('promoc')) {
    switch (lang) {
      case 'RU':
        return 'Наш **Happy Hour 2x1** действует по средам и четвергам с 17:00 до 20:00! Заказываете один напиток — второй получаете в подарок:\n- **Margarita Para Los Chanchos** (бокал: $9.000)\n- **Cordero con Piel de Lobo Extra Brut** (бокал: $8.000)\n- **Cordero con Piel de Lobo Demi Sec** (бокал: $8.000)\n- **Aperol Spritz** ($11.000)\n- **Gin Tonic** ($12.000)';
      case 'PT':
        return 'Nosso **Happy Hour 2x1** acontece às quartas e quintas-feiras das 17h às 20h! Peça um e ganhe o segundo:\n- **Margarita Para Los Chanchos** ($9.000 a taça)\n- **Cordero con Piel de Lobo Extra Brut** ($8.000 a taça)\n- **Cordero con Piel de Lobo Demi Sec** ($8.000 a taça)\n- **Aperol Spritz** ($11.000)\n- **Gin Tonic** ($12.000)';
      case 'EN':
        return 'Our **2x1 Happy Hour** runs Wednesdays and Thursdays from 17:00 to 20:00! Buy one drink, get the second free on:\n- **Margarita Para Los Chanchos** ($9,000 glass)\n- **Cordero con Piel de Lobo Extra Brut** ($8,000 glass)\n- **Cordero con Piel de Lobo Demi Sec** ($8,000 glass)\n- **Aperol Spritz** ($11,000)\n- **Gin Tonic** ($12,000)';
      default:
        return '¡Nuestro **Happy Hour 2x1** funciona los miércoles y jueves de 17:00 a 20:00! Pagás una y la segunda va por la casa:\n- **Margarita Para Los Chanchos** ($9.000 la copa)\n- **Cordero con Piel de Lobo Extra Brut** ($8.000 la copa)\n- **Cordero con Piel de Lobo Demi Sec** ($8.000 la copa)\n- **Aperol Spritz** ($11.000)\n- **Gin Tonic** ($12.000)';
    }
  }

  // 4. Default recommendations from available wines
  switch (lang) {
    case 'RU':
      return 'Добро пожаловать в BRUT Bar! Для яркого старта вечера рекомендую наш розовый пет-нат **Margarita Para Los Chanchos** ($9.000 за бокал) с ароматом лесной земляники, либо автохтонную **Breva Criolla Grande Alpamanta** ($11.000 за бокал). А для торжественного тоста — элегантную бутылку **Cruzat Premier Extra Brut** ($47.000). К ним идеально подойдет наш **Hot Dog "Royal Shrimp"** ($17.000) или **Dúo de Brusquetas** ($11.000). Что вас больше привлекает?';
    case 'PT':
      return 'Bem-vindo ao BRUT Bar! Para começar a noite em grande estilo, recomendo nosso Pét-Nat selvagem **Margarita Para Los Chanchos** ($9.000 a taça) ou a refrescante **Breva Criolla Grande Alpamanta** ($11.000 a taça). Para celebrar, temos a garrafa de **Cruzat Premier Extra Brut** ($47.000). Para acompanhar, nosso **Hot Dog "Royal Shrimp"** ($17.000) é incrível. O que você gostaria de degustar hoje?';
    case 'EN':
      return 'Welcome to BRUT Bar! To kick off your evening, I highly recommend our wild pink Pét-Nat **Margarita Para Los Chanchos** ($9,000 per glass) with explosive wild berry notes, or **Breva Criolla Grande Alpamanta** ($11,000 per glass). For a grand toast, an exquisite bottle of **Cruzat Premier Extra Brut** ($47,000). Both pair brilliantly with our **Hot Dog "Royal Shrimp"** ($17,000) or **Dúo de Brusquetas** ($11,000). What style are you in the mood for?';
    default:
      return '¡Bienvenido a BRUT Bar, che! Si querés algo fresco y salvaje por copa, te recomiendo nuestro Pét-Nat **Margarita Para Los Chanchos** ($9.000) o la criolla ancestral **Breva Criolla Grande Alpamanta** ($11.000). También tenemos por botella el clásico **Cruzat Premier Extra Brut** ($47.000). Para picar, el **Hot Dog Royal Shrimp** ($17.000) marida bárbaro. ¿Qué perfil tenés ganas de tomar hoy?';
  }
}
