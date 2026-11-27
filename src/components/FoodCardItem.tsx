import React, { useState } from 'react';
import { Food, Language, Wine } from '../types';
import { getItemDisplayName, getItemDescription, getWinesForFood } from '../utils/pairings';
import { ChevronUp, Wine as WineIcon, Sparkles, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useMenu } from '../context/MenuContext';

interface FoodCardItemProps {
  food: Food;
  currentLanguage: Language;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onSelectWine?: (wineId: string) => void;
}

export function getFoodShortComposition(food: Food, lang: Language): string {
  const shortMap: Record<string, Record<Language, string>> = {
    'hot-dog-royal-shrimp': {
      RU: 'Булочка бриошь, крабовый крем, обжаренные креветки и красная икра.',
      ES: 'Pan brioche, crema de cangrejo, camarones salteados y caviar rojo.',
      EN: 'Brioche bun, crab cream, sautéed shrimp, and red caviar.',
      PT: 'Pão brioche, creme de caranguejo, camarões salteados e caviar vermelho.',
    },
    'hot-dog-carne-desmechada': {
      RU: 'Говядина 5-часового запекания, хрустящая булочка, горчично-медовый соус, лук и маринованный огурец.',
      ES: 'Carne vacuna braseada 5 horas, pan crocante, salsa de mostaza y miel, cebolla caramelizada y pepino.',
      EN: '5-hour slow-roasted pulled beef, crispy bun, honey-mustard sauce, caramelized onions, and pickles.',
      PT: 'Carne bovina assada por 5 horas, pão crocante, molho de mostarda e mel, cebola caramelizada e picles.',
    },
    'crepes-caviar-queso-crema': {
      RU: 'Традиционные блины, красная икра и сливочный крем с укропом.',
      ES: 'Crêpes finos en tradición eslava, caviar rojo y suave crema con eneldo fresco.',
      EN: 'Slavic-style crêpes, red caviar, and fresh dill cream.',
      PT: 'Crêpes finos na tradição eslava, caviar vermelho e creme suave com endro fresco.',
    },
    'pasta-negra-mejillones': {
      RU: 'Черные феттуччине с чернилами каракатицы, мидии, сливочно-чесночный соус и масло белого трюфеля.',
      ES: 'Fettuccine con tinta de calamar, mejillones frescos, crema de ajo suave y aceite de trufa blanca.',
      EN: 'Squid-ink fettuccine, fresh mussels, garlic cream sauce, and white truffle oil.',
      PT: 'Fettuccine com tinta de lula, mexilhões frescos, molho de alho cremoso e azeite trufado.',
    },
    'ensalada-mejillones': {
      RU: 'Свежие мидии, руккола, лепестки выдержанного пармезана, томаты черри и горчично-медовая заправка.',
      ES: 'Mejillones frescos, rúcula, lajas de parmesano estacionado, tomates cherry y aderezo de mostaza y miel.',
      EN: 'Fresh mussels, arugula, shaved aged parmesan petals, cherry tomatoes, and honey-mustard vinaigrette.',
      PT: 'Mexilhões frescos, rúcula, lascas de parmesão maturado, tomates-cereja e molho de mostarda e mel.',
    },
    'spaghetti-pesto-stracciatella': {
      RU: 'Пенне al dente, базиликовый песто, сливочная страчателла, томаты черри и кедровые орехи.',
      ES: 'Penne al dente, pesto fresco de albahaca, stracciatella cremosa, tomates cherry y piñones tostados.',
      EN: 'Penne al dente, fresh basil pesto, velvety stracciatella, cherry tomatoes, and toasted pine nuts.',
      PT: 'Penne al dente, pesto fresco de manjericão, stracciatella cremosa, tomates cereja e pinhões.',
    },
    'duo-brusquetas': {
      RU: 'Тартин на закваске, слабосоленый лосось с творожным сыром, страчателла с песто и томатами.',
      ES: 'Pan de masa madre, salmón curado con queso crema al eneldo, stracciatella fresca con pesto y tomates cherry.',
      EN: 'Sourdough toasts, house-cured salmon with dill cream cheese, stracciatella with basil pesto and tomatoes.',
      PT: 'Pão de fermentação natural, salmão curado com cream cheese de dill, stracciatella com pesto e tomates.',
    },
    'set-brut': {
      RU: 'Выдержанные сыры пармезан и гауда, испанский хамон крудо, тосты с песто и оливковое масло с бальзамиком.',
      ES: 'Quesos estacionados parmesano y gouda, jamón crudo, tostadas con pesto y oliva virgen con balsámico.',
      EN: 'Aged parmesan and gouda cheeses, prosciutto crudo, toasts with pesto, and olive oil with balsamic.',
      PT: 'Queijos nobres maturados, presunto cru, torradas com pesto e azeite extravirgem com balsâmico.',
    },
    'croissant-crema-limon': {
      RU: 'Слоеный полумесяц на сливочном масле, лимонный крем на игристом вине брют и цитрусовая цедра.',
      ES: 'Masa hojaldrada con manteca, crema de limón al espumoso Brut y ralladura fresca de lima.',
      EN: 'Flaky all-butter pastry, artisanal lemon curd reduced with Brut sparkling wine, and fresh zest.',
      PT: 'Massa folhada na manteiga, creme de limão ao espumante Brut e raspas frescas de lima.',
    },
    'croissant-crema-pistacho': {
      RU: 'Слоеный полумесяц на сливочном масле, сицилийский фисташковый крем и дробленые фисташки.',
      ES: 'Masa hojaldrada con manteca, crema de pistacho siciliano y crocante de pistachos tostados.',
      EN: 'Flaky all-butter pastry, Sicilian pistachio cream, and toasted crushed pistachios.',
      PT: 'Massa folhada na manteiga, creme de pistache siciliano e crocante de pistache tostado.',
    },
    'waffles-salmon-huevo-poche': {
      RU: 'Несладкие вафли со сливочным сыром, слабосолёным лососем, яйцом пашот и голландским соусом.',
      ES: 'Waffles salados con queso crema, salmón curado, huevo poché y salsa holandesa.',
      EN: 'Savory waffles with cream cheese, cured salmon, poached egg, and hollandaise sauce.',
      PT: 'Waffles salgados com cream cheese, salmão curado, ovo pochê e molho hollandaise.',
    },
    'avocado-toast-huevos-revueltos': {
      RU: 'Тост на закваске с нежным кремом, пастой из авокадо с чесноком, скрэмблом и свежей зеленью.',
      ES: 'Tostón de masa madre con crema suave, pasta de palta con toque de ajo, huevos revueltos y hierbas.',
      EN: 'Sourdough toast with smooth cream, garlic-kissed avocado mash, creamy scrambled eggs, and herbs.',
      PT: 'Pão de fermentação natural com creme suave, pasta de abacate com toque de alho, ovos mexidos e ervas.',
    },
    'panqueques-dulce-de-leche-frutos': {
      RU: 'Четыре пышных мини-панкейка с дульсе де лече, мёдом и свежими сезонными фруктами.',
      ES: 'Cuatro mini panqueques esponjosos con dips de dulce de leche, miel y fruta fresca de estación.',
      EN: 'Four fluffy mini pancakes with dulce de leche, honey dips, and fresh seasonal fruit.',
      PT: 'Quatro mini panquecas fofinhas com dips de doce de leite, mel e frutas frescas da estação.',
    },
    'ostras-1': {
      RU: 'Живые устрицы на подушке из морской соли и дольками лимона. Ничего лишнего!',
      ES: 'Ostra viva sobre un colchón de sal marina con gajos de limón fresco. ¡Nada de más!',
      EN: 'Live oyster served on a bed of sea salt with fresh lemon wedges. Nothing unnecessary!',
      PT: 'Ostra viva sobre uma cama de sal marinho com fatias de limão fresco. Nada além do essencial!',
    },
    'ostras-set-3': {
      RU: 'Живые устрицы на подушке из морской соли и дольками лимона. Ничего лишнего!',
      ES: 'Ostras vivas sobre un colchón de sal marina con gajos de limón fresco. ¡Nada de más!',
      EN: 'Live oysters served on a bed of sea salt with fresh lemon wedges. Nothing unnecessary!',
      PT: 'Ostras vivas sobre uma cama de sal marinho com fatias de limão fresco. Nada além do essencial!',
    },
  };

  if (shortMap[food.id]?.[lang]) {
    return shortMap[food.id][lang];
  }

  // Fallback from food.ingredients
  const ings = food.ingredients?.[lang] || food.ingredients?.ES;
  if (ings && ings.length > 0) {
    return ings.slice(0, 4).join(', ') + '.';
  }

  // Fallback to description
  return food.descriptions?.[lang] || '';
}

export default function FoodCardItem({
  food,
  currentLanguage,
  isExpanded,
  onToggleExpand,
  onSelectWine,
}: FoodCardItemProps) {
  const { wines } = useMenu();
  const [imgError, setImgError] = useState(false);

  // Suggested wine pairing
  const pairedWines = getWinesForFood(food.id, wines);
  const primaryWine = pairedWines && pairedWines.length > 0 ? pairedWines[0] : null;

  const displayName = getItemDisplayName(food, currentLanguage);
  const displayDescription = getItemDescription(food, currentLanguage);
  const shortComposition = getFoodShortComposition(food, currentLanguage);

  const isOyster =
    food.id === 'ostras-1' ||
    food.id === 'ostras-set-3' ||
    food.id.toLowerCase().includes('ostra');

  // Card background styling
  const cardBorderAndBg = food.isGold
    ? 'bg-gradient-to-br from-amber-500/[0.04] via-amber-100/20 to-white border border-amber-400/80 shadow-[0_2px_14px_rgba(245,158,11,0.12)]'
    : food.badgeText
      ? 'bg-gradient-to-br from-amber-500/10 via-amber-100/30 to-white border-2 border-amber-400 shadow-md shadow-amber-300/30'
      : isOyster
        ? 'bg-gradient-to-br from-rose-50/90 via-pink-50/60 to-white border border-rose-200/90 hover:border-rose-300 shadow-[0_2px_14px_rgba(244,114,182,0.10)]'
        : 'bg-white border border-brand-charcoal/10 hover:border-brand-red/30 shadow-xs';

  const hasImage = Boolean(food.imageUrl && !imgError);

  const wineRecommendationLabel = () => {
    switch (currentLanguage) {
      case 'RU':
        return 'Рекомендация вина к блюду';
      case 'EN':
        return 'Wine pairing recommendation';
      case 'PT':
        return 'Recomendação de vinho para o prato';
      case 'ES':
      default:
        return 'Recomendación de vino para el plato';
    }
  };

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      onClick={onToggleExpand}
      className={`rounded-2xl transition-all duration-300 cursor-pointer relative overflow-hidden select-none group ${cardBorderAndBg} ${
        isExpanded
          ? 'p-5 sm:p-6 flex flex-col shadow-lg'
          : 'p-4 flex items-center justify-between active:scale-[0.99]'
      }`}
      id={`food-row-${food.id}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isExpanded ? (
          /* ================= COLLAPSED ROW VIEW ================= */
          /* Clean design: NO circle icon, NO category header. Just title + short 1-sentence composition */
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="w-full flex items-center justify-between"
          >
            {/* Title + 1-sentence basic composition */}
            <div className="flex flex-col min-w-0 pr-3 flex-1">
              <h3 className="font-serif text-lg sm:text-xl text-brand-charcoal font-bold tracking-tight leading-tight group-hover:text-brand-red transition-colors whitespace-pre-line">
                {displayName}
              </h3>
              <p className="font-sans text-xs text-brand-charcoal/65 mt-1 leading-snug line-clamp-2">
                {shortComposition}
              </p>
            </div>

            {/* Price & optional badge on right */}
            <div className="flex flex-col items-end justify-center shrink-0 text-right pl-2">
              {food.badgeText && (
                <span className="inline-flex items-center space-x-1 font-sans text-[10px] tracking-wider font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-2.5 py-0.5 rounded-full uppercase shadow-xs border border-amber-300 mb-1.5">
                  <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                  <span>
                    {typeof food.badgeText === 'string'
                      ? food.badgeText
                      : food.badgeText[currentLanguage] || food.badgeText.ES}
                  </span>
                </span>
              )}

              <div className="flex items-center space-x-1 font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-red transition-colors leading-none">
                <span>${food.price.toLocaleString('es-AR')}</span>
              </div>
              <span className="text-[7px] tracking-wider text-brand-charcoal/35 font-sans uppercase mt-1">
                ARS
              </span>
            </div>
          </motion.div>
        ) : (
          /* ================= EXPANDED PREVIEW CARD ================= */
          /* Rich view: Dish image, detailed description, ingredients, wine pairing */
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="w-full flex flex-col gap-4 sm:gap-5"
          >
            {/* Top Bar: Title, Price and Collapse Chevron */}
            <div>
              <div className="flex justify-between items-start">
                <div className="flex flex-col min-w-0 pr-2">
                  {food.badgeText && (
                    <div className="mb-1">
                      <span className="inline-flex items-center space-x-1 font-sans text-[8.5px] tracking-wider font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-2 py-0.5 rounded-full uppercase shadow-xs border border-amber-300">
                        <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                        <span>
                          {typeof food.badgeText === 'string'
                            ? food.badgeText
                            : food.badgeText[currentLanguage] || food.badgeText.ES}
                        </span>
                      </span>
                    </div>
                  )}

                  <h3 className="font-serif text-xl sm:text-2xl text-brand-charcoal font-bold tracking-tight leading-tight whitespace-pre-line">
                    {displayName}
                  </h3>
                </div>

                {/* Price block & Quick Collapse Chevron */}
                <div className="flex items-start space-x-2 shrink-0">
                  <div className="flex flex-col items-end text-right">
                    <div className="flex items-center space-x-1 font-serif text-lg sm:text-xl font-bold text-brand-charcoal leading-none">
                      <span>${food.price.toLocaleString('es-AR')}</span>
                    </div>
                    <span className="text-[7.5px] tracking-wider text-brand-charcoal/40 font-sans uppercase mt-1">
                      ARS
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleExpand();
                    }}
                    className="p-1 rounded-full bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal/60 hover:text-brand-charcoal transition-colors ml-1 cursor-pointer"
                    title="Свернуть"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Middle Section: Dish Image on Left + Detailed Description & Ingredients on Right */}
            <div className="flex items-center space-x-4">
              {/* Dish Visual on the left */}
              <div
                className={`relative w-22 sm:w-26 h-22 sm:h-26 shrink-0 rounded-xl overflow-hidden flex items-center justify-center shadow-inner ${
                  isOyster && !hasImage
                    ? 'bg-gradient-to-br from-rose-100/80 via-pink-50/70 to-white border border-rose-200/80'
                    : 'bg-brand-charcoal/5 border border-brand-charcoal/10'
                }`}
              >
                {hasImage ? (
                  <img
                    src={food.imageUrl}
                    alt={displayName}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : isOyster ? (
                  <span
                    role="img"
                    aria-label={displayName}
                    className="font-noto-emoji text-6xl sm:text-[68px] leading-none select-none drop-shadow-[0_6px_12px_rgba(190,24,93,0.16)] transition-transform duration-500 group-hover:scale-105"
                  >
                    🦪
                  </span>
                ) : (
                  <div className="flex flex-col items-center justify-center p-2 text-center text-brand-charcoal/40">
                    <Utensils className="w-7 h-7 stroke-[1.5] text-brand-charcoal/60" />
                    <span className="font-serif text-[7px] uppercase tracking-widest mt-1 text-brand-charcoal/50">
                      BRUT
                    </span>
                  </div>
                )}
              </div>

              {/* Character Description */}
              <div className="flex-1 flex flex-col justify-center min-w-0 pr-1">
                <p className="font-sans text-xs sm:text-sm text-brand-charcoal/85 leading-relaxed">
                  {displayDescription}
                </p>
              </div>
            </div>

            {/* Bottom Row: Suggested wine pairing */}
            <div
              className={`pt-3.5 sm:pt-4 border-t flex flex-col space-y-2 shrink-0 ${
                isOyster ? 'border-rose-200/70' : 'border-brand-charcoal/10'
              }`}
            >
              <span className="text-[9px] sm:text-[10px] tracking-wider font-sans uppercase text-brand-charcoal/50 font-bold">
                {wineRecommendationLabel()}
              </span>

              {primaryWine && (
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onSelectWine) {
                        onSelectWine(primaryWine.id);
                      }
                    }}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 bg-brand-red/10 text-brand-red hover:bg-brand-red hover:text-white cursor-pointer active:scale-95 group/btn min-w-0 max-w-[62%]"
                    title={primaryWine.name}
                  >
                    <WineIcon className="w-3.5 h-3.5 shrink-0 text-brand-red group-hover/btn:text-white transition-colors" />
                    <span className="truncate">{primaryWine.name}</span>
                  </button>

                  {/* Wine price: by glass or by bottle */}
                  <div className="flex flex-col items-end text-right leading-tight shrink-0">
                    {primaryWine.glassPrice ? (
                      <>
                        <span className="font-sans text-[11px] font-bold text-brand-charcoal">
                          <span className="text-brand-charcoal/50 text-[8.5px] uppercase tracking-wider mr-1 font-normal">
                            {currentLanguage === 'RU' ? 'бокал' : currentLanguage === 'EN' ? 'glass' : currentLanguage === 'PT' ? 'taça' : 'copa'}
                          </span>
                          ${primaryWine.glassPrice.toLocaleString('es-AR')}
                        </span>
                        {primaryWine.price && (
                          <span className="font-sans text-[9px] text-brand-charcoal/60 font-medium">
                            <span className="text-brand-charcoal/40 text-[7.5px] uppercase tracking-wider mr-1 font-normal">
                              {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                            </span>
                            ${primaryWine.price.toLocaleString('es-AR')}
                          </span>
                        )}
                      </>
                    ) : primaryWine.price ? (
                      <span className="font-sans text-[11px] font-bold text-brand-charcoal">
                        <span className="text-brand-charcoal/50 text-[8.5px] uppercase tracking-wider mr-1 font-normal">
                          {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                        </span>
                        ${primaryWine.price.toLocaleString('es-AR')}
                      </span>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
