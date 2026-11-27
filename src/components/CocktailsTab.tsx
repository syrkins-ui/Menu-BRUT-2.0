import React from 'react';
import { Sparkles } from 'lucide-react';
import { Language, Food } from '../types';
import { useMenu } from '../context/MenuContext';
import { getItemDisplayName, getItemDescription } from '../utils/pairings';

interface CocktailsTabProps {
  currentLanguage: Language;
  expandedFoodId?: string | null;
  onExpandFood?: (id: string | null) => void;
  onSelectHappyHour?: () => void;
  onWineSelect?: (wineId: string) => void;
}

export default function CocktailsTab({
  currentLanguage,
}: CocktailsTabProps) {
  const { foods } = useMenu();

  const cocktailItems = foods.filter((f) => !f.hidden && !f.disabled && f.type === 'cocktail');

  // Classification into 4 distinct categories:
  // 1. Безалкогольные коктейли (Mocktails)
  // 2. Коктейли с игристым вином (Sparkling Wine Cocktails)
  // 3. Другие коктейли (Other Cocktails)
  // 4. Другие напитки - вода и газировка (Other Drinks: water & soda)

  const isOtherDrink = (item: Food) =>
    ['agua-con-sin-gas', 'pepsi-lata'].includes(item.id) ||
    item.id.includes('agua') ||
    item.id.includes('pepsi');

  const isMocktail = (item: Food) =>
    !isOtherDrink(item) &&
    (item.isSinAlcohol || ['barberis', 'passion-spark'].includes(item.id));

  const sparklingOrder = [
    'cold-revenge-spritz',
    'kir-royale',
    'aperol-spritz',
    'pornstar-martini',
    'strawberry-espumante-sour',
    'sour-limon',
    'sgroppino',
    'french-75',
    'mimosa-rouge',
  ];

  const getSparklingIndex = (id: string) => {
    const idx = sparklingOrder.indexOf(id);
    return idx === -1 ? 999 : idx;
  };

  const isSparklingCocktail = (item: Food) =>
    !isOtherDrink(item) &&
    !isMocktail(item) &&
    sparklingOrder.includes(item.id);

  const isOtherCocktail = (item: Food) =>
    !isOtherDrink(item) && !isMocktail(item) && !isSparklingCocktail(item);

  const sections: {
    id: string;
    title: Record<Language, string>;
    items: Food[];
  }[] = [
    {
      id: 'mocktails',
      title: {
        RU: 'Безалкогольные коктейли',
        EN: 'Non-Alcoholic Cocktails',
        ES: 'Cócteles sin alcohol',
        PT: 'Coquetéis sem álcool',
      },
      items: cocktailItems.filter(isMocktail),
    },
    {
      id: 'sparkling-cocktails',
      title: {
        RU: 'Коктейли с игристым вином',
        EN: 'Sparkling Wine Cocktails',
        ES: 'Cócteles con espumante',
        PT: 'Coquetéis com espumante',
      },
      items: cocktailItems
        .filter(isSparklingCocktail)
        .sort((a, b) => getSparklingIndex(a.id) - getSparklingIndex(b.id)),
    },
    {
      id: 'other-cocktails',
      title: {
        RU: 'Другие коктейли',
        EN: 'Other Cocktails',
        ES: 'Otros cócteles',
        PT: 'Outros coquetéis',
      },
      items: cocktailItems.filter(isOtherCocktail),
    },
    {
      id: 'other-drinks',
      title: {
        RU: 'Другие напитки',
        EN: 'Other Beverages',
        ES: 'Otras bebidas',
        PT: 'Outras bebidas',
      },
      items: cocktailItems.filter(isOtherDrink),
    },
  ];

  const getBadgeText = (item: Food) => {
    if (item.id === 'pornstar-martini') {
      return null;
    }
    if (item.badgeText) {
      return typeof item.badgeText === 'string'
        ? item.badgeText
        : item.badgeText[currentLanguage] || item.badgeText.ES;
    }
    if (
      item.id === 'strawberry-espumante-sour' ||
      item.id === 'sour-limon'
    ) {
      switch (currentLanguage) {
        case 'RU':
          return 'Новинка';
        case 'EN':
          return 'New';
        case 'PT':
          return 'Novo';
        case 'ES':
        default:
          return 'Nuevo';
      }
    }
    return null;
  };

  return (
    <div className="flex flex-col space-y-8 pb-12" id="cocktails-tab-content">
      {sections.map((section) => {
        if (section.items.length === 0) return null;

        return (
          <div key={section.id} className="space-y-3.5" id={`section-${section.id}`}>
            {/* Centered Section Header */}
            <div className="pt-2 pb-2 border-b border-brand-charcoal/15 text-center">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal tracking-wide">
                {section.title[currentLanguage]}
              </h2>
            </div>

            {/* List of items in this section */}
            <div className="space-y-3">
              {section.items.map((item) => {
                const badge = getBadgeText(item);
                const isGold =
                  item.id !== 'pornstar-martini' &&
                  (Boolean(item.isGold) || Boolean(badge));

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl p-4 transition-all duration-300 shadow-xs group ${
                      isGold
                        ? 'bg-gradient-to-br from-amber-500/[0.06] via-amber-100/25 to-white border-2 border-amber-400 shadow-md shadow-amber-300/20'
                        : 'bg-white border border-brand-charcoal/10 hover:border-brand-red/30'
                    }`}
                    id={`cocktail-item-${item.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 pr-3">
                        {badge && (
                          <div className="mb-1.5">
                            <span className="inline-flex items-center gap-1 font-sans text-[10px] tracking-wider font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-2.5 py-0.5 rounded-full uppercase shadow-xs border border-amber-300">
                              <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                              <span>{badge}</span>
                            </span>
                          </div>
                        )}
                        <h3 className="font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-red transition-colors">
                          {getItemDisplayName(item, currentLanguage)}
                        </h3>
                        <p className="font-sans text-xs text-brand-charcoal/70 mt-1 leading-relaxed">
                          {getItemDescription(item, currentLanguage)}
                        </p>
                      </div>

                      <div className="flex flex-col items-end shrink-0 pl-2 text-right">
                        <span className="font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-red transition-colors leading-none">
                          ${item.price.toLocaleString('es-AR')}
                        </span>
                        <span className="text-[7.5px] tracking-wider text-brand-charcoal/35 font-sans uppercase mt-1">
                          ARS
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
