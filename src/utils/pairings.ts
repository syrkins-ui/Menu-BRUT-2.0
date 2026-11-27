import { Wine, Food, Language } from '../types';
import { WINES_DATA, FOOD_DATA } from '../data';

export interface PairingNote {
  foodId: string;
  hint: Record<Language, string>;
}

// Map of food IDs and explicit sommelier pairing hints
const PAIRING_HINTS: Record<string, Record<Language, string>> = {
  'hot-dog-royal-shrimp': {
    ES: 'La frescura botánica y acidez vibrante del espumoso cortan la riqueza de la crema de cangrejo, camarones y caviar rojo.',
    PT: 'A acidez vibrante e frescor botânico cortam a riqueza do creme de caranguejo, camarões e caviar vermelho.',
    EN: 'Botanical freshness and lively acidity cut through the rich crab cream, succulent shrimp, and red caviar.',
    RU: 'Ботаническая свежесть и бодрящая кислотность игристого идеальны к хрустящей булочке с нежным крабовым кремом, креветками и красной икрой.'
  },
  'pasta-negra-mejillones': {
    ES: 'El cuerpo de vino naranjo con 25 días de maceración marida fabulosamente con la trufa y los mejillones frescos.',
    PT: 'O corpo do vinho laranja com maceração harmoniza perfeitamente com a trufa e mexilhões frescos.',
    EN: 'The complex body and skin-contact structure of orange sparkling balance the rich truffle sauce and fresh mussels.',
    RU: 'Плотное оранжевое игристое с 25-дневной мацерацией выдерживает насыщенность сливочно-трюфельного соуса и морской вкус мидий.'
  },
  'ensalada-mejillones': {
    ES: 'La frescura cítrica y acidez mineral del espumoso cortan sutilmente el aderezo de mostaza y miel, realzando la rúcula y el sabor marino de los mejillones.',
    PT: 'A acidez mineral e o frescor cítrico do espumante equilibram o molho de mostarda e mel, realçando a rúcula e os mexilhões frescos.',
    EN: 'Vibrant mineral acidity and fine bubbles balance the honey-mustard vinaigrette, elevating the fresh mussels, shaved parmesan, and peppery arugula.',
    RU: 'Минеральная свежесть и тонкий перляж сухого игристого идеально балансируют горчично-медовую заправку, подчеркивая вкус мидий, пряность рукколы и пармезан.'
  },
  'spaghetti-pesto-stracciatella': {
    ES: 'La mineralidad salina y notas florales realzan el pesto fresco de albahaca y la dulzura láctea de la stracciatella.',
    PT: 'A mineralidade salina e notas florais realçam o pesto de manjericão e a stracciatella cremosa.',
    EN: 'Saline minerality and floral notes elevate fresh basil pesto and sweet, velvety stracciatella.',
    RU: 'Морская минеральность и аромат белых цветов оттеняют душистый базиликовый песто и нежную сливочную страчателлу.'
  },
  'duo-brusquetas': {
    ES: 'Las notas de frutos rojos y acidez viva equilibran el salmón curado, el queso crema y los tomates confitados.',
    PT: 'As notas de frutas vermelhas e acidez viva equilibram o salmão curado, cream cheese e tomates confitados.',
    EN: 'Juicy red berry notes and vibrant acidity pair beautifully with cured salmon, cream cheese, and slow-roasted tomatoes.',
    RU: 'Сочные ягодные тона биодинамического петната гармонируют с лососем, творожным сыром и пассированными томатами.'
  },
  'set-brut': {
    ES: 'Un maridaje clásico e infalible: la salinidad del jamón crudo y la grasa noble de los quesos duros se equilibran con la burbuja fresca y la acidez del espumoso.',
    PT: 'Uma harmonização clássica e infalível: a salinidade do presunto cru e a gordura nobre dos queijos duros equilibram-se com a efervescência e acidez do espumante.',
    EN: 'A classic sparkling pairing: the salinity of jamón crudo and rich hard cheeses are perfectly balanced by crisp bubbles and vibrant acidity.',
    RU: 'Классический сет к игристому: солоноватость хамона и насыщенность выдержанных сыров идеально гармонируют с освежающими пузырьками и сухой кислотностью.'
  },
  'croissant-crema-limon': {
    ES: 'La acidez noble y burbujas finas del espumoso Extra Brut cortan sutilmente el dulzor y potencian la crema de limón al espumoso.',
    PT: 'A acidez nobre e borbulhas finas do espumante Extra Brut equilibram o dulçor e realçam o creme de limão ao espumante.',
    EN: 'The crisp acidity and fine effervescence of Extra Brut sparkling wine elegantly balance the citrus sweetness of the sparkling-infused lemon curd.',
    RU: 'Сухая благородная кислотность и тонкий перляж экстра брюта подчеркивают цитрусовый лимонный курд, приготовленный на игристом вине.'
  },
  'croissant-limon': {
    ES: 'La acidez noble y burbujas finas del espumoso Extra Brut cortan sutilmente el dulzor y potencian la crema de limón al espumoso.',
    PT: 'A acidez nobre e borbulhas finas do espumante Extra Brut equilibram o dulçor e realçam o creme de limão ao espumante.',
    EN: 'The crisp acidity and fine effervescence of Extra Brut sparkling wine elegantly balance the citrus sweetness of the sparkling-infused lemon curd.',
    RU: 'Сухая благородная кислотность и тонкий перляж экстра брюта подчеркивают цитрусовый лимонный курд, приготовленный на игристом вине.'
  },
  'croissant-crema-pistacho': {
    ES: 'Las notas tostadas del pistacho y la untuosidad del espumoso armonizan deliciosamente con las burbujas y frescura de espumosos Demi-Sec o Ice.',
    PT: 'As notas tostadas do pistache e a textura sedosa do espumante harmonizam deliciosamente com o dulçor e as borbulhas de nossos espumantes Demi-Sec ou Ice.',
    EN: 'The nutty, toasted notes of pistachio and sparkling-infused cream pair luxuriously with the refreshing bubbles of Demi-Sec or Ice sparkling.',
    RU: 'Ореховые ноты сицилийской фисташки и шелковистого крема на игристом вине брют роскошно раскрываются в паре с бокалом Demi-Sec или Cruzat Ice.'
  },
  'croissant-pistacho': {
    ES: 'Las notas tostadas del pistacho y la untuosidad del espumoso armonizan deliciosamente con las burbujas y frescura de espumosos Demi-Sec o Ice.',
    PT: 'As notas tostadas do pistache e a textura sedosa do espumante harmonizam deliciosamente com o dulçor e as borbulhas de nossos espumantes Demi-Sec ou Ice.',
    EN: 'The nutty, toasted notes of pistachio and sparkling-infused cream pair luxuriously with the refreshing bubbles of Demi-Sec or Ice sparkling.',
    RU: 'Ореховые ноты сицилийской фисташки и шелковистого крема на игристом вине брют роскошно раскрываются в паре с бокалом Demi-Sec или Cruzat Ice.'
  },
  'medialuna-crema-limon': {
    ES: 'La acidez noble y burbujas finas del espumoso Extra Brut cortan sutilmente el dulzor y la frescura cítrica de la crema de limón.',
    PT: 'A acidez nobre e borbulhas finas do espumante Extra Brut equilibram o dulçor e o frescor cítrico do creme de limão.',
    EN: 'The crisp acidity and fine effervescence of Extra Brut sparkling wine elegantly balance the citrus sweetness of the lemon curd.',
    RU: 'Сухая кислотность и тонкий перляж игристого экстра брют идеально гармонируют с нежной цитрусовой сладостью лимонного крема.'
  },
  'medialuna-crema-pistacho': {
    ES: 'Las notas tostadas del pistacho y las semillas de zapallo armonizan deliciosamente con la frescura, el dulzor frutal y la burbuja de nuestros espumosos.',
    PT: 'As notas tostadas do pistache e das sementes de abóbora harmonizam deliciosamente com o frescor e a efervescência de nossos espumantes.',
    EN: 'The nutty, toasted notes of pistachio and pumpkin seeds pair luxuriously with the crisp bubbles and aromatic fruit of our sparkling wines.',
    RU: 'Ореховые ноты фисташки и обжаренных тыквенных семечек великолепно сочетаются со свежестью и тонким перляжем игристого вина.'
  },
  'crepes-caviar-queso-crema': {
    ES: 'La salinidad noble del caviar y la textura sedosa de los crêpes encuentran su contrapunto perfecto en la acidez vibrante y el método tradicional de nuestras burbujas.',
    PT: 'A nobre salinidade do caviar e a textura sedosa dos crêpes encontram o contraponto perfeito na acidez vibrante e método tradicional de nossas bolhas.',
    EN: 'The noble salinity of red caviar and silky crêpes find perfect harmony in the vibrant acidity and traditional method of our dry bubbles.',
    RU: 'Благородная солоноватость икры и нежная текстура крепов со сливочным сыром раскрываются во всем великолепии с сухим игристым традиционного метода.'
  },
  'waffles-salmon-huevo-poche': {
    ES: 'La acidez mineral y la burbuja fina cortan la untuosidad de la salsa holandesa y el queso crema, realzando el salmón curado.',
    PT: 'A acidez mineral e as borbulhas finas equilibram o molho hollandaise e o cream cheese, realçando o salmão curado.',
    EN: 'Crisp mineral acidity and fine bubbles cut through rich hollandaise sauce and cream cheese while lifting the cured salmon.',
    RU: 'Минеральная кислотность и тонкий перляж сбалансируют насыщенность голландского соуса и сливочного сыра, подчеркнув вкус лосося.'
  },
  'avocado-toast-huevos-revueltos': {
    ES: 'La frescura vibrante de un Pét-Nat ligero acompaña con naturalidad la cremosidad de la palta y los huevos revueltos.',
    PT: 'O frescor vibrante de um Pét-Nat leve harmoniza naturalmente com a cremosidade do abacate e dos ovos mexidos.',
    EN: 'The lively freshness of a light Pét-Nat pairs effortlessly with creamy avocado mash and silky scrambled eggs.',
    RU: 'Живая свежесть лёгкого петната естественно дополняет нежную кремовую текстуру авокадо и скрэмбла.'
  },
  'panqueques-dulce-de-leche-frutos': {
    ES: 'El sutil dulzor frutal de un espumoso Demi-Sec o Ice abraza las notas caramelizadas del dulce de leche, la miel y la fruta fresca.',
    PT: 'A doçura frutada sutil de um espumante Demi-Sec ou Ice envolve as notas de doce de leite, mel e frutas frescas.',
    EN: 'The delicate fruity sweetness of a Demi-Sec or Ice sparkling wine embraces the caramel richness of dulce de leche, honey, and fresh fruit.',
    RU: 'Деликатная фруктовая сладость игристого Demi-Sec или Ice идеально оттеняет дульсе де лече, мёд и свежие сезонные фрукты.'
  },
  'ostras-set-3': {
    ES: 'La mineralidad salina oceánica de Prima Prova Nature de Mar del Plata potencia la frescura marina y el toque cítrico de las ostras vivas.',
    PT: 'A mineralidade salina oceânica do Prima Prova Nature de Mar del Plata realça o frescor marinho e o toque cítrico das ostras vivas.',
    EN: 'The coastal Atlantic salinity of Prima Prova Moscato Giallo Nature elevates the crisp briny purity and fresh lemon of live oysters.',
    RU: 'Океаническая минеральность и сухость Prima Prova Nature из Мар-дель-Плата идеально раскрывают морскую свежесть живых устриц с лимоном.'
  },
  'ostras-1': {
    ES: 'Una copa bien fría de Cordero con Piel de Lobo Extra Brut aporta frescura cítrica y burbujas ágiles para acompañar una ostra viva con limón.',
    PT: 'Uma taça bem gelada de Cordero con Piel de Lobo Extra Brut traz frescor cítrico e borbulhas vivas para acompanhar uma ostra fresca.',
    EN: 'A chilled glass of Cordero con Piel de Lobo Extra Brut brings crisp citrus and lively bubbles to match a single fresh oyster.',
    RU: 'Охлаждённый бокал Cordero con Piel de Lobo Extra Brut с цитрусовой свежестью и живыми пузырьками идеально дополняет свежую устрицу.'
  }
};

export function getFoodForWine(wine: Wine, customFoods?: Food[]): Food | undefined {
  if (!wine.pairingFoodId) return undefined;
  const foodList = customFoods || FOOD_DATA;
  const item = foodList.find((f) => f.id === wine.pairingFoodId);
  if (!item || item.type !== 'food' || item.hidden) return undefined;
  return item;
}

export function getWinesForFood(foodId: string, customWines?: Wine[]): Wine[] {
  const wineList = customWines || WINES_DATA;
  const wines = wineList.filter((w) => !w.hidden && w.pairingFoodId === foodId);
  if (wines.length > 0) return wines;

  // Fallbacks using visible active wines only
  const getVisibleWine = (...ids: string[]) => {
    for (const id of ids) {
      const found = wineList.find((x) => x.id === id && !x.hidden);
      if (found) return found;
    }
    return wineList.find((x) => !x.hidden);
  };

  if (foodId === 'hot-dog-royal-shrimp') {
    const w = getVisibleWine('terpenica');
    return w ? [w] : [];
  }
  if (foodId === 'hot-dog-carne-desmechada') {
    const w = getVisibleWine('cruzat-premier-extra-brut', 'cordero-piel-lobo');
    return w ? [w] : [];
  }
  if (foodId === 'spaghetti-pesto-stracciatella') {
    const w = getVisibleWine('il-pazzo-moscato-giallo', 'castel-conegliano-glera');
    return w ? [w] : [];
  }
  if (foodId === 'pasta-negra-mejillones') {
    const w = getVisibleWine('cruzat-naranjo');
    return w ? [w] : [];
  }
  if (foodId === 'ensalada-mejillones') {
    const w = getVisibleWine('cruzat-premier-nature', 'colosso-malbec-blanco', 'cruzat-naranjo');
    return w ? [w] : [];
  }
  if (foodId === 'duo-brusquetas') {
    const w = getVisibleWine('alpamanta-breva-criolla-grande', 'cordero-piel-lobo');
    return w ? [w] : [];
  }
  if (foodId === 'set-brut') {
    const w = getVisibleWine('chandon-extra-brut', 'cordero-piel-lobo');
    return w ? [w] : [];
  }
  if (foodId === 'vieiras-tostada-pesto') {
    const w = getVisibleWine('castel-conegliano-glera', 'il-pazzo-moscato-giallo');
    return w ? [w] : [];
  }
  if (foodId === 'crepes-caviar-queso-crema') {
    const w = getVisibleWine('cruzat-premier-nature', 'chandon-extra-brut');
    return w ? [w] : [];
  }
  if (foodId === 'croissant-crema-limon' || foodId === 'croissant-limon' || foodId === 'medialuna-crema-limon') {
    const w = getVisibleWine('cruzat-premier-nature', 'cordero-piel-lobo-demi-sec', 'chandon-extra-brut');
    return w ? [w] : [];
  }
  if (foodId === 'croissant-crema-pistacho' || foodId === 'croissant-pistacho' || foodId === 'medialuna-crema-pistacho') {
    const w = getVisibleWine('cruzat-ice', 'cordero-piel-lobo-demi-sec');
    return w ? [w] : [];
  }
  if (foodId === 'waffles-salmon-huevo-poche') {
    const w = getVisibleWine('cruzat-premier-nature', 'chandon-extra-brut', 'cordero-piel-lobo');
    return w ? [w] : [];
  }
  if (foodId === 'avocado-toast-huevos-revueltos') {
    const w = getVisibleWine('alpamanta-breva-criolla-grande', 'cordero-piel-lobo');
    return w ? [w] : [];
  }
  if (foodId === 'panqueques-dulce-de-leche-frutos') {
    const w = getVisibleWine('cordero-piel-lobo-demi-sec', 'cruzat-ice');
    return w ? [w] : [];
  }
  if (foodId === 'ostras-set-3') {
    const w = getVisibleWine('prima-prova-nature', 'salentein-blanc-de-blancs', 'veuve-clicquot-yellow-label');
    return w ? [w] : [];
  }
  if (foodId === 'ostras-1') {
    const w = getVisibleWine('cordero-piel-lobo', 'prima-prova-nature', 'salentein-blanc-de-blancs');
    return w ? [w] : [];
  }

  // Generic fallback
  const fallback = wineList.find((x) => !x.hidden);
  return fallback ? [fallback] : [];
}

export function getPairingHint(foodId: string, lang: Language): string {
  if (PAIRING_HINTS[foodId]) {
    return PAIRING_HINTS[foodId][lang] || PAIRING_HINTS[foodId]['ES'];
  }
  const defaultNotes: Record<Language, string> = {
    ES: 'Excelente combinación de aromas, burbujas y acidez que resalta el sabor único de esta elección.',
    PT: 'Excelente combinação de aromas, borbulhas e acidez que realça o sabor único desta escolha.',
    EN: 'An excellent pairing of aromas, effervescence, and acidity that enhances every bite.',
    RU: 'Превосходное сочетание аромата, перляжа и кислотности, подчеркивающее тонкие нюансы вкуса.'
  };
  return defaultNotes[lang];
}

export function getItemDisplayName(item: { name: Record<Language, string> | string }, lang: Language): string {
  let nameStr = typeof item.name === 'string' ? item.name : (item.name[lang] || item.name['ES'] || '');
  return nameStr
    .replace(/Croissants/gi, 'Medialunas')
    .replace(/Croissant/gi, 'Medialuna')
    .replace(/Круассаны/gi, 'Медиалуны')
    .replace(/Круассан/gi, 'Медиалуна');
}

export function getItemDescription(
  item: { descriptions?: Record<Language, string>; description?: Record<Language, string> | string },
  lang: Language
): string {
  let desc = '';
  if (item.descriptions) {
    desc = item.descriptions[lang] || item.descriptions['ES'] || '';
  } else if (typeof item.description === 'string') {
    desc = item.description;
  } else if (item.description) {
    desc = item.description[lang] || item.description['ES'] || '';
  }
  return desc
    .replace(/croissants/gi, 'medialunas')
    .replace(/croissant/gi, 'medialuna')
    .replace(/круассаны/gi, 'медиалуны')
    .replace(/круассан/gi, 'медиалуна')
    .replace(/Круассаны/gi, 'Медиалуны')
    .replace(/Круассан/gi, 'Медиалуна');
}

export function getWineForFood(item: Food, customWines?: Wine[]): Wine | undefined {
  const wines = getWinesForFood(item.id, customWines);
  return wines[0];
}

export interface RecommendedDrink {
  id: string;
  type: 'wine' | 'cocktail';
  wine?: Wine;
  cocktail?: Food;
  name: string;
  categoryLabel: string;
  price?: number;
  glassPrice?: number;
  isSinAlcohol?: boolean;
}

export function getDrinksForFood(
  item: Food, 
  customWines?: Wine[], 
  customFoods?: Food[],
  lang: Language = 'ES'
): RecommendedDrink[] {
  const wineList = (customWines || WINES_DATA).filter((w) => !w.hidden);
  const foodList = (customFoods || FOOD_DATA).filter((f) => !f.hidden);
  const cocktailsList = foodList.filter((f) => f.type === 'cocktail');

  // Pairings mapping: [preferredWineId, preferredCocktailId]
  const DEFAULT_PAIRINGS: Record<string, { wineId: string; cocktailId: string }> = {
    'hot-dog-royal-shrimp': { wineId: 'terpenica', cocktailId: 'passion-spark' },
    'hot-dog-carne-desmechada': { wineId: 'cruzat-premier-extra-brut', cocktailId: 'negroni' },
    'pasta-negra-mejillones': { wineId: 'cruzat-naranjo', cocktailId: 'french-75' },
    'spaghetti-pesto-stracciatella': { wineId: 'il-pazzo-moscato-giallo', cocktailId: 'aperol-spritz' },
    'duo-brusquetas': { wineId: 'alpamanta-breva-criolla-grande', cocktailId: 'kir-royale' },
    'set-brut': { wineId: 'chandon-extra-brut', cocktailId: 'aperol-spritz' },
    'vieiras-tostada-pesto': { wineId: 'castel-conegliano-glera', cocktailId: 'french-75' },
    'crepes-caviar-queso-crema': { wineId: 'cruzat-premier-nature', cocktailId: 'pornstar-martini' },
    'croissant-crema-limon': { wineId: 'cruzat-premier-nature', cocktailId: 'sgroppino' },
    'croissant-crema-pistacho': { wineId: 'cruzat-ice', cocktailId: 'pornstar-martini' },
    'waffles-salmon-huevo-poche': { wineId: 'cruzat-premier-nature', cocktailId: 'french-75' },
    'avocado-toast-huevos-revueltos': { wineId: 'alpamanta-breva-criolla-grande', cocktailId: 'mimosa-rouge' },
    'panqueques-dulce-de-leche-frutos': { wineId: 'cordero-piel-lobo-demi-sec', cocktailId: 'pornstar-martini' },
    'ostras-set-3': { wineId: 'prima-prova-nature', cocktailId: 'french-75' },
    'ostras-1': { wineId: 'cordero-piel-lobo', cocktailId: 'french-75' },
  };

  const pairingCfg = DEFAULT_PAIRINGS[item.id] || { wineId: 'cruzat-premier-nature', cocktailId: 'french-75' };

  // 1. Resolve Wine (only non-hidden)
  let chosenWine: Wine | undefined;
  if (item.pairingDrinkIds && item.pairingDrinkIds.length > 0) {
    for (const drinkId of item.pairingDrinkIds) {
      const found = wineList.find((w) => w.id === drinkId && !w.hidden);
      if (found) {
        chosenWine = found;
        break;
      }
    }
  }
  if (!chosenWine) {
    chosenWine = wineList.find((w) => w.id === pairingCfg.wineId && !w.hidden) || getWinesForFood(item.id, wineList)[0] || wineList.find((w) => !w.hidden);
  }

  // 2. Resolve Cocktail (only non-hidden)
  let chosenCocktail: Food | undefined;
  if (item.pairingDrinkIds && item.pairingDrinkIds.length > 0) {
    for (const drinkId of item.pairingDrinkIds) {
      const found = cocktailsList.find((c) => c.id === drinkId && !c.hidden);
      if (found) {
        chosenCocktail = found;
        break;
      }
    }
  }
  if (!chosenCocktail) {
    chosenCocktail = cocktailsList.find((c) => c.id === pairingCfg.cocktailId && !c.hidden) || cocktailsList.find((c) => !c.isSinAlcohol && !c.hidden) || cocktailsList.find((c) => !c.hidden);
  }

  const drinks: RecommendedDrink[] = [];

  if (chosenWine) {
    drinks.push({
      id: chosenWine.id,
      type: 'wine',
      wine: chosenWine,
      name: chosenWine.name.replace(/\n/g, ' '),
      categoryLabel: typeof chosenWine.style === 'string' ? chosenWine.style : chosenWine.style[lang] || chosenWine.style.ES || 'Espumoso',
      price: chosenWine.price,
      glassPrice: chosenWine.glassPrice
    });
  }

  if (chosenCocktail) {
    drinks.push({
      id: chosenCocktail.id,
      type: 'cocktail',
      cocktail: chosenCocktail,
      name: getItemDisplayName(chosenCocktail, lang),
      categoryLabel: chosenCocktail.isSinAlcohol
        ? (lang === 'RU' ? '0% Моктейль' : lang === 'EN' ? '0% Mocktail' : 'Mocktail 0%')
        : (lang === 'RU' ? 'Коктейль' : lang === 'EN' ? 'Cocktail' : 'Cóctel'),
      price: chosenCocktail.price,
      isSinAlcohol: chosenCocktail.isSinAlcohol
    });
  }

  return drinks;
}


