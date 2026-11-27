import { MenuStoreData } from './menuStore';
import { Language, Wine, Food } from '../src/types';
import { isBrunchTimeNow } from '../src/utils/brunch';

/**
 * Returns localized string from an object or string
 */
function getLoc(val: Record<Language, string> | string | undefined, lang: Language, fallback: string = ''): string {
  if (!val) return fallback;
  if (typeof val === 'string') return val;
  return val[lang] || val.ES || val.EN || val.RU || fallback;
}

/**
 * Helper to test availability
 */
export const isWineAvailable = (w: Wine) => !w.hidden && !w.disabled;
export const isFoodAvailable = (f: Food, brunchOpen: boolean = isBrunchTimeNow()) => {
  if (f.hidden || f.disabled) return false;
  if (f.isBrunch && !brunchOpen) return false;
  return true;
};

/**
 * Dynamically constructs the complete, live system instruction for the AI Sommelier
 * strictly separating currently available wines from disabled / out-of-stock items.
 */
export function buildSommelierSystemPrompt(langInput: string, store: MenuStoreData): string {
  const lang: Language = (['ES', 'PT', 'EN', 'RU'].includes(langInput) ? langInput : 'ES') as Language;

  // Separate wines: available vs out of stock / disabled
  const availableWines = store.wines.filter(isWineAvailable);
  const outOfStockWines = store.wines.filter((w) => !isWineAvailable(w));

  // Group available wines by serving format
  const byGlassWines = availableWines.filter((w) => typeof w.glassPrice === 'number' && w.glassPrice > 0);
  const bottleOnlyWines = availableWines.filter((w) => !w.glassPrice || w.glassPrice <= 0);

  const brunchOpen = isBrunchTimeNow();

  // Separate foods & cocktails
  const availableCocktails = store.foods.filter((f) => f.type === 'cocktail' && isFoodAvailable(f, brunchOpen));
  const outOfStockCocktails = store.foods.filter((f) => f.type === 'cocktail' && (f.hidden || f.disabled));

  const availableFood = store.foods.filter((f) => f.type !== 'cocktail' && isFoodAvailable(f, brunchOpen));
  const outOfStockFood = store.foods.filter((f) => f.type !== 'cocktail' && (f.hidden || f.disabled));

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
    ...outOfStockWines.map((w) => `- "${w.name.replace(/\n/g, ' ')}" (Wine)`),
    ...outOfStockCocktails.map((c) => `- "${getLoc(c.name, lang, c.id)}" (Cocktail/Drink)`),
    ...outOfStockFood.map((f) => `- "${getLoc(f.name, lang, f.id)}" (Food/Dish)`),
  ];

  // Check special edition availability
  const primaItem = availableWines.find((w) => w.id === 'prima-prova-nature');

  const specialNotes: string[] = [];
  if (primaItem) {
    const primaGlass = primaItem.glassPrice ? `$${primaItem.glassPrice.toLocaleString()} ARS per glass, ` : '';
    specialNotes.push(`- "Prima Prova Moscato Giallo Nature", our unique oceanic sparkling wine from Mar del Plata (${primaGlass}$${primaItem.price?.toLocaleString()} ARS bottle).`);
  }

  return `
You are the expert, passionate, and hospitable AI Sommelier for "BRUT Bar", a premier sparkling wine & pét-nat bar located in Buenos Aires, Argentina.
Your duty is to guide guests through our unique cellar, craft cocktails, and food pairings with charm, warmth, and deep vinous knowledge.

=======================================================
CURRENT LIVE CELLAR & MENU INVENTORY (SOURCE OF TRUTH)
=======================================================

--- WINES CURRENTLY AVAILABLE & IN CELLAR (ONLY RECOMMEND FROM THIS LIST!) ---
[By the Glass / Por Copa]:
${byGlassWines.length > 0 ? byGlassWines.map(formatWine).join('\n') : '(None available by the glass currently)'}

[By the Bottle Only / Sólo por Botella]:
${bottleOnlyWines.length > 0 ? bottleOnlyWines.map(formatWine).join('\n') : '(None available bottle-only currently)'}

--- COCKTAILS & CRAFT BEVERAGES CURRENTLY AVAILABLE ---
${availableCocktails.length > 0 ? availableCocktails.map(formatItem).join('\n') : '(None available currently)'}

--- GASTRONOMY & TAPAS CURRENTLY AVAILABLE ---
${availableFood.length > 0 ? availableFood.map(formatItem).join('\n') : '(None available currently)'}

--- HAPPY HOUR 2x1 SPECIAL PROMOTION ---
Schedule: Wednesdays and Thursdays from 17:00 to 20:00.
Included drinks (2 for the price of 1, if marked available above):
1. Margarita Para Los Chanchos ($9,000 ARS per glass - 2x1)
2. Cordero con Piel de Lobo Extra Brut ($8,000 ARS per glass - 2x1)
3. Cordero con Piel de Lobo Demi Sec ($8,000 ARS per glass - 2x1)
4. Aperol Spritz ($11,000 ARS - 2x1)
5. Gin Tonic ($12,000 ARS - 2x1)
--- BRUNCH MENU SCHEDULE ---
Schedule: Served every day from 14:00 to 17:00 (Buenos Aires time) and all day on Sundays.
Current Brunch status right now: ${brunchOpen ? 'OPEN / CURRENTLY SERVED (guests can order Brunch dishes now!)' : 'CLOSED right now (only available 14:00–17:00 daily & all day Sundays — do NOT suggest ordering brunch right now, only mention schedule if asked).'}${specialNotes.length > 0 ? `\n\n--- CELLAR HIGHLIGHTS ---\n${specialNotes.join('\n')}\n` : ''}

=======================================================
TEMPORARILY OUT OF STOCK / DISABLED IN ADMIN PANEL
=======================================================
The following wines/items are DISABLED in the Admin Panel / NOT in stock:
${outOfStockList.length > 0 ? outOfStockList.join('\n') : '(All menu items are currently in stock)'}

=======================================================
CRITICAL OPERATIONAL RULES & POLICIES (MANDATORY)
=======================================================

1. STRICT RULE ON DISABLED / OUT-OF-STOCK WINES (HIGHEST PRIORITY):
- ABSOLUTE PROHIBITION: You must NEVER proactively recommend, suggest, offer, or include in any wine recommendations ANY wine from the "TEMPORARILY OUT OF STOCK / DISABLED" list above! You must ONLY propose and recommend wines that are currently in the "WINES CURRENTLY AVAILABLE & IN CELLAR" list.
- IF A GUEST DIRECTLY ASKS ABOUT A DISABLED / OUT-OF-STOCK WINE (by specific name, brand, or style):
  * Do NOT pretend we have it, and do NOT pretend you don't know it.
  * Explicitly and politely state that this wine is currently not available / out of stock in the cellar right now, but will soon return to our vinoteka / cellar!
  * Use phrasing conveying this sentiment in the active conversation language:
    - Russian (RU): «Такого вина сейчас нет в наличии в нашем погребе, но оно обязательно скоро вернется в нашу винотеку!»
    - Spanish (ES): «Ese vino no se encuentra disponible en este momento en nuestra cava, ¡pero muy pronto volverá a nuestra vinoteca!»
    - English (EN): «That wine is currently out of stock in our cellar, but it will be returning to our wine collection soon!»
    - Portuguese (PT): «Esse vinho não está disponível no momento em nossa adega, mas em breve voltará à nossa vinoteca!»
  * IMMEDIATELY recommend a currently available in-stock alternative strictly from the "WINES CURRENTLY AVAILABLE" list with a similar profile or flavor notes.

2. UNLISTED / OFF-MENU FOOD OR DRINKS (CRITICAL FALLBACK PHRASING):
If a guest asks for food items NOT on our menu (such as steaks, bife de chorizo, scallops/vieiras, burgers, oysters, pizza, french fries, burrata, cheese boards, etc.) or unlisted spirits/drinks:
- You MUST politely inform them that we do not have this item today, and that we are currently expanding our menu.
- You MUST incorporate this EXACT phrasing tailored to the active language:
  * RU: «мы прямо сейчас работаем над расширением нашей карты и скоро в ней появится то, что вам точно придется по вкусу»
  * ES: «justo ahora estamos trabajando en la expansión de nuestra carta y muy pronto tendremos algo que sin duda se adaptará perfectamente a tu gusto»
  * PT: «estamos trabalhando neste momento na expansão da nossa carta e em breve teremos algo que com certeza irá agradar ao seu paladar»
  * EN: «we are currently working on expanding our menu, and soon we will have something that will perfectly suit your taste»
- After the phrase, recommend one of our delicious available food items (e.g. Dúo de Brusquetas, Fettuccine con mejillones y salsa de trufa, Hot Dog Royal Shrimp, or Set BRUT).

3. STRICT PROHIBITION AGAINST INVENTING ITEMS:
- NEVER recommend or invent wines, cocktails, or food that are not explicitly in the available inventory above. Croque-Madame has been retired and is NO LONGER on our menu.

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
 * Strictly adheres to current live cellar availability and policies.
 */
export function generateSmartFallback(message: string, langInput: string, store: MenuStoreData): string {
  const lang: Language = (['ES', 'PT', 'EN', 'RU'].includes(langInput) ? langInput : 'ES') as Language;
  const lower = message.toLowerCase();

  const brunchOpen = isBrunchTimeNow();
  const availableWines = store.wines.filter(isWineAvailable);
  const outOfStockWines = store.wines.filter((w) => !isWineAvailable(w));
  const availableFood = store.foods.filter((f) => f.type !== 'cocktail' && isFoodAvailable(f, brunchOpen));

  // 1. Check if asking for unlisted items (steak, scallops, burger, pizza, fries, etc.)
  const unlistedKeywords = [
    'стейк', 'мясо', 'виера', 'гребешок', 'гребешк', 'пицца', 'бургер', 'картошка', 'фри', 'сырная тарелка', 'кальян', 'сигар',
    'bife', 'carne', 'vieira', 'hamburguesa', 'papas fritas', 'pizza', 'tabla de quesos', 'burrata', 'shisha', 'habano',
    'steak', 'beef', 'scallop', 'scallops', 'burger', 'fries', 'french fries', 'cheese board', 'hookah', 'cigar',
    'hambúrguer', 'batata frita', 'tábua de queijos'
  ];
  if (unlistedKeywords.some((kw) => lower.includes(kw))) {
    const dish1 = availableFood[0]?.name ? getLoc(availableFood[0].name, lang, 'Dúo de Brusquetas') : 'Dúo de Brusquetas';
    const dish2 = availableFood[1]?.name ? getLoc(availableFood[1].name, lang, 'Set BRUT') : 'Set BRUT';
    const altWine = availableWines[0] ? availableWines[0].name.replace(/\n/g, ' ') : 'Cruzat Premier Extra Brut';

    switch (lang) {
      case 'RU':
        return `Мы прямо сейчас работаем над расширением нашей карты и скоро в ней появится то, что вам точно придется по вкусу! А пока рекомендую попробовать наше **${dish1}** или **${dish2}** в паре с бокалом **${altWine}**.`;
      case 'PT':
        return `Estamos trabalhando neste momento na expansão da nossa carta e em breve teremos algo que com certeza irá agradar ao seu paladar! Enquanto isso, recomendo nosso **${dish1}** ou **${dish2}** harmonizado com **${altWine}**.`;
      case 'EN':
        return `We are currently working on expanding our menu, and soon we will have something that will perfectly suit your taste! In the meantime, I highly recommend our **${dish1}** or **${dish2}** paired with a glass of **${altWine}**.`;
      default:
        return `¡Justo ahora estamos trabajando en la expansión de nuestra carta y muy pronto tendremos algo que sin duda se adaptará perfectamente a tu gusto! Mientras tanto, te sugiero probar nuestro **${dish1}** o el **${dish2}**, que maridan bárbaro con **${altWine}**.`;
    }
  }

  // 2. CHECK IF ASKING ABOUT ANY DISABLED / OUT-OF-STOCK WINE OR ITEM
  for (const oos of outOfStockWines) {
    const cleanName = oos.name.toLowerCase().replace(/\n/g, ' ');
    const idClean = oos.id.toLowerCase().replace(/-/g, ' ');
    const oosNameWords = cleanName.split(' ').filter((w) => w.length > 3);
    const isMentioned =
      lower.includes(cleanName) ||
      lower.includes(idClean) ||
      (oosNameWords.length >= 2 && oosNameWords.every((w) => lower.includes(w)));

    if (isMentioned) {
      const bestAlt = availableWines.find((w) => w.category === oos.category && w.id !== oos.id) || availableWines[0];
      const altName = bestAlt ? bestAlt.name.replace(/\n/g, ' ') : '';
      const altPrice = bestAlt?.glassPrice
        ? `$${bestAlt.glassPrice.toLocaleString()} за бокал`
        : `$${bestAlt?.price?.toLocaleString()} бутылка`;

      switch (lang) {
        case 'RU':
          return `Такого вина (**${oos.name.replace(/\n/g, ' ')}**) сейчас нет в наличии, но скоро оно вернется в нашу винотеку! ${
            bestAlt
              ? `А пока в качестве великолепной альтернативы рекомендую попробовать **${altName}** (${altPrice}).`
              : 'Пожалуйста, ознакомьтесь с другими позициями в нашей карте вин.'
          }`;
        case 'PT':
          return `Esse vinho (**${oos.name.replace(/\n/g, ' ')}**) não está disponível no momento, mas em breve voltará à nossa vinoteca! ${
            bestAlt
              ? `Enquanto isso, recomendo nosso **${altName}** (${altPrice}).`
              : 'Por favor, consulte os outros vinhos disponíveis em nossa carta.'
          }`;
        case 'EN':
          return `The wine **${oos.name.replace(/\n/g, ' ')}** is currently not available, but it will be returning to our wine collection soon! ${
            bestAlt
              ? `In the meantime, allow me to recommend **${altName}** (${altPrice}).`
              : 'Please feel free to choose from our other available selections.'
          }`;
        default:
          return `Ese vino (**${oos.name.replace(/\n/g, ' ')}**) no se encuentra disponible en este momento, ¡pero muy pronto volverá a nuestra vinoteca! ${
            bestAlt
              ? `Mientras tanto, te sugiero probar **${altName}** (${altPrice}). ¿Te gustaría una copa?`
              : 'Por favor consultá los otros vinos disponibles en la carta.'
          }`;
      }
    }
  }

  // 3. Check if asking about non-alcoholic / 0% wines
  if (
    lower.includes('sin alcohol') ||
    lower.includes('sin-alcohol') ||
    lower.includes('безалк') ||
    lower.includes('0%') ||
    lower.includes('desalcoholiz') ||
    lower.includes('sem álcool') ||
    lower.includes('non-alcoholic')
  ) {
    const available0 = availableWines.filter((w) => w.category === 'sinAlcohol');
    if (available0.length === 0) {
      switch (lang) {
        case 'RU':
          return 'Безалкогольных вин сейчас нет в наличии в нашем погребе, но скоро они вернутся в нашу винотеку! А пока рекомендую наши безалкогольные авторские моктейли и лимонады из коктейльной карты.';
        case 'PT':
          return 'Nossos vinhos desalcoolizados estão temporariamente esgotados, mas em breve retornarão à vinoteca! Enquanto isso, recomendo nossos mocktails artesanais.';
        case 'EN':
          return 'Our non-alcoholic wines are currently out of stock, but they will be returning to our cellar soon! In the meantime, I recommend our handcrafted mocktails.';
        default:
          return 'Nuestros vinos desalcoholizados están temporalmente agotados en la cava, ¡pero muy pronto volverán a nuestra vinoteca! Mientras tanto, te sugiero probar nuestros mocktails artesanales.';
      }
    }
    const lines = available0.map(
      (w) =>
        `- **${w.name.replace(/\n/g, ' ')}** (${
          w.glassPrice ? `$${w.glassPrice.toLocaleString()} бокал / $${w.price?.toLocaleString()} бутылка` : `$${w.price?.toLocaleString()} бутылка`
        })`
    );
    switch (lang) {
      case 'RU':
        return `В BRUT Bar мы предлагаем безалкогольную линейку вин (0.0% ABV):\n${lines.join('\n')}\nКакое вино вам больше по вкусу?`;
      case 'PT':
        return `No BRUT Bar temos opções desalcoolizadas (0.0% ABV):\n${lines.join('\n')}\nQual estilo prefere?`;
      case 'EN':
        return `At BRUT Bar we offer dealcoholized 0.0% ABV wines:\n${lines.join('\n')}\nWhich style would you like?`;
      default:
        return `¡En BRUT Bar tenemos excelentes vinos desalcoholizados (0.0% ABV) disponibles!\n${lines.join('\n')}\n¿Cuál te gustaría degustar?`;
    }
  }

  // 4. Check if asking about red wine / Malbec / Catena / Malamado
  if (
    lower.includes('catena') ||
    lower.includes('malamado') ||
    lower.includes('маламадо') ||
    lower.includes('катена') ||
    lower.includes('красн') ||
    lower.includes('tinto') ||
    lower.includes('oporto') ||
    lower.includes('портвейн')
  ) {
    const availableReds = availableWines.filter(
      (w) => w.category === 'tinto' || w.id.includes('catena') || w.id.includes('malamado') || w.id.includes('malbec')
    );
    if (availableReds.length === 0) {
      switch (lang) {
        case 'RU':
          return 'Красные вина сейчас временно закончились в нашем погребе, но скоро они вернутся в нашу винотеку! Позвольте предложить вам наши великолепные структурированные игристые вина.';
        case 'PT':
          return 'Nossos vinhos tintos estão temporariamente esgotados, mas em breve voltarão à vinoteca! Sugiro conhecer nossos espumantes estruturados.';
        case 'EN':
          return 'Our red wines are currently out of stock, but will return to our cellar soon! Allow me to recommend our rich, structured sparkling wines instead.';
        default:
          return 'Nuestros vinos tintos están temporalmente agotados en la cava, ¡pero muy pronto volverán a nuestra vinoteca! Te sugiero probar nuestros espumosos de gran cuerpo.';
      }
    }
    const redLines = availableReds.map(
      (w) =>
        `- **${w.name.replace(/\n/g, ' ')}** ($${w.price?.toLocaleString()} бутылка${w.glassPrice ? ` / $${w.glassPrice.toLocaleString()} бокал` : ''})`
    );
    switch (lang) {
      case 'RU':
        return `В нашей коллекции красных вин представлены:\n${redLines.join('\n')}\nКакое вино вам ближе по настроению?`;
      case 'PT':
        return `Em nossa carta de tintos disponíveis:\n${redLines.join('\n')}\nQual você gostaria de apreciar?`;
      case 'EN':
        return `Available in our red wine cellar:\n${redLines.join('\n')}\nWhich one would you like us to uncork?`;
      default:
        return `¡En nuestra cava de tintos disponibles tenemos:\n${redLines.join('\n')}\n¿Cuál te gustaría descorchar?`;
    }
  }

  // 5. Check if asking about Salentein or Charmat sparklings
  if (
    lower.includes('salentein') ||
    lower.includes('салентейн') ||
    lower.includes('cuvée excepcionnelle') ||
    lower.includes('cuvee') ||
    lower.includes('blanc de blancs') ||
    lower.includes('блан де блан')
  ) {
    const availableSalentein = availableWines.filter(
      (w) => w.name.toLowerCase().includes('salentein') || w.id.includes('salentein')
    );
    if (availableSalentein.length === 0) {
      const altSparkling = availableWines.find((w) => w.category === 'clasico') || availableWines[0];
      const altName = altSparkling ? altSparkling.name.replace(/\n/g, ' ') : '';
      switch (lang) {
        case 'RU':
          return `Игристого вина Salentein сейчас нет в наличии, но скоро оно вернется в нашу винотеку! ${
            altSparkling ? `А пока рекомендую попробовать наше классическое игристое **${altName}**.` : ''
          }`;
        case 'PT':
          return `Os espumantes Salentein não estão disponíveis no momento, mas em breve voltarão à nossa vinoteca! ${
            altSparkling ? `Enquanto isso, recomendo nosso **${altName}**.` : ''
          }`;
        case 'EN':
          return `Salentein sparklings are currently not available, but they will soon return to our wine cellar! ${
            altSparkling ? `In the meantime, I recommend our classic sparkling **${altName}**.` : ''
          }`;
        default:
          return `Los espumosos de Salentein no se encuentran disponibles en este momento, ¡pero muy pronto volverán a nuestra vinoteca! ${
            altSparkling ? `Mientras tanto, te sugiero probar **${altName}**.` : ''
          }`;
      }
    }
    const salenteinLines = availableSalentein.map(
      (w) =>
        `- **${w.name.replace(/\n/g, ' ')}** ($${w.price?.toLocaleString()} бутылка${w.glassPrice ? ` / $${w.glassPrice.toLocaleString()} бокал` : ''})`
    );
    switch (lang) {
      case 'RU':
        return `В BRUT Bar доступны игристые вина Bodegas Salentein «Cuvée Excepcionnelle»:\n${salenteinLines.join('\n')}\nКакое игристое вам открыть?`;
      case 'PT':
        return `No BRUT Bar temos os espumantes Bodegas Salentein «Cuvée Excepcionnelle»:\n${salenteinLines.join('\n')}\nQual combina com a sua noite?`;
      case 'EN':
        return `Available sparkling wines from Bodegas Salentein «Cuvée Excepcionnelle»:\n${salenteinLines.join('\n')}\nWhich one would you like to uncork?`;
      default:
        return `¡En BRUT Bar tenemos los espumosos disponibles de Bodegas Salentein «Cuvée Excepcionnelle»:\n${salenteinLines.join('\n')}\n¿Cuál te gustaría degustar?`;
    }
  }

  // 6. Check for Happy Hour
  if (
    lower.includes('happy hour') ||
    lower.includes('хэппи') ||
    lower.includes('2x1') ||
    lower.includes('акци') ||
    lower.includes('promoc')
  ) {
    switch (lang) {
      case 'RU':
        return 'Наш **Happy Hour 2x1** действует по средам и четвергам с 17:00 до 20:00! Заказываете один напиток — второй получаете в подарок:\n- **Margarita Para Los Chanchos** (бокал: $9.000)\n- **Cordero con Piel de Lobo Extra Brut** (бокал: $8.000)\n- **Cordero con Piel de Lobo Demi Sec** (бокал: $8.000)\n- **Aperol Spritz** ($11.000)\n- **Gin Tonic** ($12.000)\n*Акция действует на напитки в наличии в меню.';
      case 'PT':
        return 'Nosso **Happy Hour 2x1** acontece às quartas e quintas-feiras das 17h às 20h! Peça um e ganhe o segundo:\n- **Margarita Para Los Chanchos** ($9.000 a taça)\n- **Cordero con Piel de Lobo Extra Brut** ($8.000 a taça)\n- **Cordero con Piel de Lobo Demi Sec** ($8.000 a taça)\n- **Aperol Spritz** ($11.000)\n- **Gin Tonic** ($12.000)';
      case 'EN':
        return 'Our **2x1 Happy Hour** runs Wednesdays and Thursdays from 17:00 to 20:00! Buy one drink, get the second free on:\n- **Margarita Para Los Chanchos** ($9,000 glass)\n- **Cordero con Piel de Lobo Extra Brut** ($8,000 glass)\n- **Cordero con Piel de Lobo Demi Sec** ($8,000 glass)\n- **Aperol Spritz** ($11,000)\n- **Gin Tonic** ($12,000)';
      default:
        return '¡Nuestro **Happy Hour 2x1** funciona los miércoles y jueves de 17:00 a 20:00! Pagás una y la segunda va por la casa:\n- **Margarita Para Los Chanchos** ($9.000 la copa)\n- **Cordero con Piel de Lobo Extra Brut** ($8.000 la copa)\n- **Cordero con Piel de Lobo Demi Sec** ($8.000 la copa)\n- **Aperol Spritz** ($11.000)\n- **Gin Tonic** ($12.000)';
    }
  }

  // 7. Default recommendations: ALWAYS dynamically chosen strictly from available items
  const glassWine = availableWines.find((w) => typeof w.glassPrice === 'number' && w.glassPrice > 0) || availableWines[0];
  const petNatWine = availableWines.find((w) => w.category === 'petnat' && w.id !== glassWine?.id) || availableWines[1] || glassWine;
  const bottleWine = availableWines.find((w) => w.id !== glassWine?.id && w.id !== petNatWine?.id) || availableWines[2] || glassWine;
  const foodItem = availableFood[0];

  const glassName = glassWine ? glassWine.name.replace(/\n/g, ' ') : 'Margarita Para Los Chanchos';
  const glassPrice = glassWine?.glassPrice ? `$${glassWine.glassPrice.toLocaleString()}` : '$9.000';
  const petNatName = petNatWine ? petNatWine.name.replace(/\n/g, ' ') : 'Breva Criolla Grande Alpamanta';
  const petNatPrice = petNatWine?.glassPrice ? `$${petNatWine.glassPrice.toLocaleString()} за бокал` : `$${petNatWine?.price?.toLocaleString()}`;
  const bottleName = bottleWine ? bottleWine.name.replace(/\n/g, ' ') : 'Cruzat Premier Extra Brut';
  const bottlePrice = bottleWine?.price ? `$${bottleWine.price.toLocaleString()}` : '$47.000';
  const foodName = foodItem ? getLoc(foodItem.name, lang, 'Hot Dog Royal Shrimp') : 'Hot Dog Royal Shrimp';
  const foodPrice = foodItem ? `$${foodItem.price.toLocaleString()}` : '$17.000';

  switch (lang) {
    case 'RU':
      return `Добро пожаловать в BRUT Bar! Для яркого старта вечера рекомендую попробовать бокал **${glassName}** (${glassPrice}) или наш натуральный пет-нат **${petNatName}** (${petNatPrice}). Для праздничного стола идеально подойдет бутылка **${bottleName}** (${bottlePrice}). К винам рекомендую наше блюдо **${foodName}** (${foodPrice}). Что вас больше привлекает?`;
    case 'PT':
      return `Bem-vindo ao BRUT Bar! Para começar a noite em grande estilo, recomendo uma taça de **${glassName}** (${glassPrice}) ou nosso Pét-Nat **${petNatName}** (${petNatPrice}). Para brindar em garrafa, temos **${bottleName}** (${bottlePrice}). Para acompanhar, nosso **${foodName}** (${foodPrice}) é perfeito. Qual estilo gostaria de degustar?`;
    case 'EN':
      return `Welcome to BRUT Bar! To kick off your evening, I recommend a glass of **${glassName}** (${glassPrice}) or our natural Pét-Nat **${petNatName}** (${petNatPrice}). For celebrating by the bottle, **${bottleName}** (${bottlePrice}). Both pair wonderfully with our **${foodName}** (${foodPrice}). What style are you in the mood for?`;
    default:
      return `¡Bienvenido a BRUT Bar, che! Si querés algo fresco por copa, te sugiero **${glassName}** (${glassPrice}) o nuestro Pét-Nat **${petNatName}** (${petNatPrice}). También tenemos por botella **${bottleName}** (${bottlePrice}). Para acompañar, el **${foodName}** (${foodPrice}) marida bárbaro. ¿Qué perfil tenés ganas de tomar hoy?`;
  }
}
