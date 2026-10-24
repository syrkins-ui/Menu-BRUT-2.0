import React, { useState } from 'react';
import { Language, Food } from '../types';
import { useMenu } from '../context/MenuContext';
import FoodCardItem from './FoodCardItem';
import { Lock } from 'lucide-react';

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
  const [expandedFoodId, setExpandedFoodId] = useState<string | null>(null);

  const foodItems = foods.filter((f) => !f.hidden && f.type === 'food');

  // Categorize food items into 3 clear sections:
  // 1. Закуски (Starters / Entradas)
  // 2. Платос принсипалес (Main dishes / Platos principales)
  // 3. Пострес (Desserts / Postres)

  const isDessertItem = (f: Food) => {
    if (f.isDessert) return true;
    const id = f.id.toLowerCase();
    return id.includes('croissant') || id.includes('medialuna') || id.includes('postre') || id.includes('dessert');
  };

  const isStarterItem = (f: Food) => {
    if (isDessertItem(f)) return false;
    const id = f.id.toLowerCase();
    return (
      id === 'duo-brusquetas' ||
      id === 'set-brut' ||
      id === 'crepes-caviar-queso-crema' ||
      id.includes('brusqueta') ||
      id.includes('tapa') ||
      id.includes('tabla') ||
      id.includes('snack')
    );
  };

  const isMainItem = (f: Food) => {
    return !isDessertItem(f) && !isStarterItem(f);
  };

  const sections: {
    id: string;
    title: Record<Language, string>;
    singularTitle: Record<Language, string>;
    items: Food[];
  }[] = [
    {
      id: 'entradas',
      title: {
        RU: 'Закуски',
        ES: 'Entradas',
        EN: 'Appetizers',
        PT: 'Entradas',
      },
      singularTitle: {
        RU: 'Закуска',
        ES: 'Entrada',
        EN: 'Appetizer',
        PT: 'Entrada',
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
      singularTitle: {
        RU: 'Основное блюдо',
        ES: 'Plato principal',
        EN: 'Main course',
        PT: 'Prato principal',
      },
      items: foodItems.filter(isMainItem),
    },
    {
      id: 'postres',
      title: {
        RU: 'Пострес',
        ES: 'Postres',
        EN: 'Desserts',
        PT: 'Sobremesas',
      },
      singularTitle: {
        RU: 'Десерт',
        ES: 'Postre',
        EN: 'Dessert',
        PT: 'Sobremesa',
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
