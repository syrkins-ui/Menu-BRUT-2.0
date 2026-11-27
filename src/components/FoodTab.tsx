import React, { useState, useEffect } from 'react';
import { Language, Food } from '../types';
import { useMenu } from '../context/MenuContext';
import FoodCardItem from './FoodCardItem';
import { Lock } from 'lucide-react';
import { isBrunchTimeNow } from '../utils/brunch';

interface FoodTabProps {
  currentLanguage: Language;
  onOpenAdmin: () => void;
  onWineSelect?: (wineId: string) => void;
}

export default function FoodTab({
  currentLanguage,
  onOpenAdmin,
  onWineSelect,
}: FoodTabProps) {
  const { foods } = useMenu();
  const [expandedFoodId, setExpandedFoodId] = useState<string | null>('ostras-set-3');
  const [brunchActive, setBrunchActive] = useState<boolean>(() => isBrunchTimeNow());

  useEffect(() => {
    const checkBrunch = () => setBrunchActive(isBrunchTimeNow());
    checkBrunch();
    const timer = setInterval(checkBrunch, 30000);
    return () => clearInterval(timer);
  }, []);

  const foodItems = foods.filter((f) => !f.hidden && !f.disabled && f.type === 'food');

  const isBrunchItem = (f: Food) =>
    Boolean(f.isBrunch) ||
    [
      'waffles-salmon-huevo-poche',
      'avocado-toast-huevos-revueltos',
      'panqueques-dulce-de-leche-frutos',
    ].includes(f.id);

  // Categorize food items into clear sections:
  // 0. Бранч-меню (Brunch Menu — daily 14:00–17:00 & all day Sundays)
  // 1. Закуски (Starters / Entradas)
  // 2. Платос принсипалес (Main dishes / Platos principales)
  // 3. Пострес (Desserts / Postres)

  const isDessertItem = (f: Food) => {
    if (isBrunchItem(f)) return false;
    if (f.isDessert) return true;
    const id = f.id.toLowerCase();
    return id.includes('croissant') || id.includes('medialuna') || id.includes('postre') || id.includes('dessert');
  };

  const isStarterItem = (f: Food) => {
    if (isBrunchItem(f) || isDessertItem(f)) return false;
    const id = f.id.toLowerCase();
    return (
      id === 'ostras-1' ||
      id === 'ostras-set-3' ||
      id.includes('ostra') ||
      id === 'duo-brusquetas' ||
      id === 'set-brut' ||
      id === 'crepes-caviar-queso-crema' ||
      id === 'ensalada-mejillones' ||
      id.includes('ensalada') ||
      id.includes('brusqueta') ||
      id.includes('tapa') ||
      id.includes('tabla') ||
      id.includes('snack')
    );
  };

  const isMainItem = (f: Food) => {
    return !isBrunchItem(f) && !isDessertItem(f) && !isStarterItem(f);
  };

  const mainOrder = [
    'hot-dog-royal-shrimp',
    'hot-dog-carne-desmechada',
    'spaghetti-pesto-stracciatella',
    'pasta-negra-mejillones',
  ];

  const getMainSortIndex = (id: string) => {
    const idx = mainOrder.indexOf(id);
    return idx === -1 ? 999 : idx;
  };

  const brunchItems = brunchActive ? foodItems.filter(isBrunchItem) : [];
  const mainItems = [...foodItems.filter(isMainItem)].sort(
    (a, b) => getMainSortIndex(a.id) - getMainSortIndex(b.id)
  );

  const sections: {
    id: string;
    title: Record<Language, string>;
    subtitle?: Record<Language, string>;
    items: Food[];
  }[] = [
    ...(brunchItems.length > 0
      ? [
          {
            id: 'brunch',
            title: {
              RU: 'Бранч-меню',
              ES: 'Menú Brunch',
              EN: 'Brunch Menu',
              PT: 'Menu Brunch',
            },
            subtitle: {
              RU: 'Каждый день 14:00–17:00 · Воскресенье весь день',
              ES: 'Todos los días 14:00–17:00 · Domingos todo el día',
              EN: 'Every day 14:00–17:00 · All day Sunday',
              PT: 'Todos os dias 14:00–17:00 · Domingos o dia todo',
            },
            items: brunchItems,
          },
        ]
      : []),
    {
      id: 'entradas',
      title: {
        RU: 'Закуски',
        ES: 'Entradas',
        EN: 'Appetizers',
        PT: 'Entradas',
      },
      items: foodItems.filter(isStarterItem),
    },
    {
      id: 'platos-principales',
      title: {
        RU: 'Платос принсипалес',
        ES: 'Platos principales',
        EN: 'Main courses',
        PT: 'Pratos principais',
      },
      items: mainItems,
    },
    {
      id: 'postres',
      title: {
        RU: 'Пострес',
        ES: 'Postres',
        EN: 'Desserts',
        PT: 'Sobremesas',
      },
      items: foodItems.filter(isDessertItem),
    },
  ];

  return (
    <div className="flex flex-col space-y-7 pb-16" id="food-tab-content">
      {sections.map((section) => {
        if (section.items.length === 0) return null;

        return (
          <div key={section.id} className="space-y-3.5" id={`section-${section.id}`}>
            {/* Centered Section Header */}
            <div className="pt-2 pb-2 border-b border-brand-charcoal/15 text-center">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal tracking-wide">
                {section.title[currentLanguage]}
              </h2>
              {section.subtitle && (
                <p className="font-sans text-[10px] uppercase tracking-wider text-brand-charcoal/55 mt-0.5">
                  {section.subtitle[currentLanguage]}
                </p>
              )}
            </div>

            {/* Dishes in this section */}
            <div className="space-y-3.5">
              {section.items.map((item) => (
                <FoodCardItem
                  key={item.id}
                  food={item}
                  currentLanguage={currentLanguage}
                  isExpanded={expandedFoodId === item.id}
                  onToggleExpand={() => {
                    setExpandedFoodId((prev) => (prev === item.id ? null : item.id));
                  }}
                  onSelectWine={onWineSelect}
                />
              ))}
            </div>
          </div>
        );
      })}

      {/* Staff / Admin Access Button */}
      <div className="pt-8 pb-4 flex justify-center">
        <button
          onClick={onOpenAdmin}
          className="flex items-center space-x-2 font-sans text-xs text-brand-charcoal/40 hover:text-brand-charcoal transition-colors px-3 py-1.5 rounded-full hover:bg-black/5 cursor-pointer"
          id="btn-open-admin-panel"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Panel de Administración (Staff)</span>
        </button>
      </div>
    </div>
  );
}
