import React, { useState } from 'react';
import { Wine, Language, getWineStyle } from '../types';
import { useMenu } from '../context/MenuContext';
import WineCardItem from './WineCardItem';

interface VinosTabProps {
  currentLanguage: Language;
  onWineSelect: (wine: Wine) => void;
}

export default function VinosTab({ currentLanguage, onWineSelect }: VinosTabProps) {
  const { wines } = useMenu();
  const [expandedBySection, setExpandedBySection] = useState<Record<string, string | null>>({
    'by-glass': 'le-petit-voyage-pet-nat',
    'argentina-sparkling': 'terpenica',
    'still-wines': 'il-pazzo-moscato-giallo',
  });

  const isFrenchChampagne = (wine: Wine) => {
    if (wine.id === 'veuve-clicquot-yellow-label') return true;
    const regionEs = (wine.region?.ES || '').toLowerCase();
    const styleEs = getWineStyle(wine, 'ES').toLowerCase();
    return (
      regionEs.includes('francia') ||
      styleEs.includes('champagne francés') ||
      wine.tags.some((t) => ['#francia', '#reims'].includes(t.toLowerCase()))
    );
  };

  const isStillWine = (wine: Wine) => {
    if (wine.category === 'tinto') return true;
    if (
      [
        'il-pazzo-moscato-giallo',
        'nieto-senetiner-0-chardonnay',
        'nieto-senetiner-0-malbec-pinot-noir',
      ].includes(wine.id)
    ) {
      return true;
    }
    const styleEs = getWineStyle(wine, 'ES').toLowerCase();
    return (
      styleEs.includes('tranquilo') ||
      styleEs.includes('blanco sin alcohol') ||
      styleEs.includes('tinto sin alcohol')
    );
  };

  const isPetNatWine = (wine: Wine) => {
    return wine.category === 'petnat';
  };

  const sortWinesList = (list: Wine[]) => {
    return [...list].sort((a, b) => {
      const aSoloHoy = Boolean(a.isSoloHoy);
      const bSoloHoy = Boolean(b.isSoloHoy);

      if (aSoloHoy && !bSoloHoy) return -1;
      if (!aSoloHoy && bSoloHoy) return 1;

      if (aSoloHoy && bSoloHoy) {
        if (a.id === 'le-petit-voyage-pet-nat') return -1;
        if (b.id === 'le-petit-voyage-pet-nat') return 1;
        if (a.id === 'alyda-van-salentein-brut-nature') return -1;
        if (b.id === 'alyda-van-salentein-brut-nature') return 1;
        if (a.id === 'cruzat-naranjo') return -1;
        if (b.id === 'cruzat-naranjo') return 1;
        if (a.id === 'castel-conegliano-pinot-rose-nature') return -1;
        if (b.id === 'castel-conegliano-pinot-rose-nature') return 1;
        return (a.glassPrice || 0) - (b.glassPrice || 0);
      }

      const aHasGlass = a.glassPrice !== undefined && a.glassPrice > 0;
      const bHasGlass = b.glassPrice !== undefined && b.glassPrice > 0;

      if (aHasGlass && !bHasGlass) return -1;
      if (!aHasGlass && bHasGlass) return 1;

      if (aHasGlass && bHasGlass) {
        if (a.glassPrice !== b.glassPrice) {
          return (a.glassPrice || 0) - (b.glassPrice || 0);
        }
        return (a.price || 0) - (b.price || 0);
      }

      return (a.price || 0) - (b.price || 0);
    });
  };

  const visibleWines = wines.filter((wine) => !wine.hidden && !wine.disabled);

  // Breakdown into 5 curated sections:
  // 1. По бокалам
  // 2. Игристые Аргентины
  // 3. Пет-наты
  // 4. Тихое вино
  // 5. Шампанское (Франция)
  const sortedByGlassWines = sortWinesList(
    visibleWines.filter((w) => w.glassPrice !== undefined && w.glassPrice > 0)
  );
  const byGlassWines = (() => {
    let list = [...sortedByGlassWines];

    // 1. Always place Copa de la Suerte first in "By the Glass"
    const luckyIdx = list.findIndex((w) => w.id === 'copa-de-la-suerte');
    if (luckyIdx > 0) {
      const [lucky] = list.splice(luckyIdx, 1);
      list.unshift(lucky);
    }

    // 2. Keep Le Petit Voyage Pet-Nat in 3rd position (index 2)
    const petitVoyageIdx = list.findIndex((w) => w.id === 'le-petit-voyage-pet-nat');
    if (petitVoyageIdx !== -1) {
      const [petitVoyage] = list.splice(petitVoyageIdx, 1);
      const targetIdx = Math.min(2, list.length);
      list.splice(targetIdx, 0, petitVoyage);
    }

    return list;
  })();
  const bottleOnlyWines = visibleWines.filter(
    (w) => w.glassPrice === undefined || w.glassPrice <= 0
  );

  const champagneWines = sortWinesList(
    bottleOnlyWines.filter((w) => isFrenchChampagne(w))
  );
  const petNatWines = sortWinesList(
    bottleOnlyWines.filter((w) => !isFrenchChampagne(w) && isPetNatWine(w))
  );
  const stillWines = sortWinesList(
    bottleOnlyWines.filter((w) => !isFrenchChampagne(w) && !isPetNatWine(w) && isStillWine(w))
  );
  const argentineSparklingWines = sortWinesList(
    bottleOnlyWines.filter(
      (w) => !isFrenchChampagne(w) && !isPetNatWine(w) && !isStillWine(w)
    )
  );

  const wineSections: {
    id: string;
    title: Record<Language, string>;
    items: Wine[];
  }[] = [
    {
      id: 'by-glass',
      title: {
        RU: 'По бокалам',
        ES: 'Por copa',
        EN: 'By the Glass',
        PT: 'Em taça',
      },
      items: byGlassWines,
    },
    {
      id: 'argentina-sparkling',
      title: {
        RU: 'Игристые Аргентины',
        ES: 'Espumantes de Argentina',
        EN: 'Argentine Sparkling Wines',
        PT: 'Espumantes da Argentina',
      },
      items: argentineSparklingWines,
    },
    {
      id: 'pet-nats',
      title: {
        RU: 'Пет-наты',
        ES: 'Pét-Nats',
        EN: 'Pét-Nats',
        PT: 'Pét-Nats',
      },
      items: petNatWines,
    },
    {
      id: 'still-wines',
      title: {
        RU: 'Тихое вино',
        ES: 'Vinos tranquilos',
        EN: 'Still Wines',
        PT: 'Vinhos tranquilos',
      },
      items: stillWines,
    },
    {
      id: 'champagne-france',
      title: {
        RU: 'Шампанское (Франция)',
        ES: 'Champagne (Francia)',
        EN: 'Champagne (France)',
        PT: 'Champagne (França)',
      },
      items: champagneWines,
    },
  ];

  const renderWineCard = (sectionId: string) => (wine: Wine) => (
    <WineCardItem
      key={wine.id}
      wine={wine}
      currentLanguage={currentLanguage}
      isExpanded={expandedBySection[sectionId] === wine.id}
      onToggleExpand={() => {
        setExpandedBySection((prev) => ({
          ...prev,
          [sectionId]: prev[sectionId] === wine.id ? null : wine.id,
        }));
      }}
      onViewDetails={() => onWineSelect(wine)}
    />
  );

  return (
    <div className="flex flex-col space-y-6 pb-12" id="vinos-tab-content">
      <div className="space-y-8" id="wine-vertical-list">
        {wineSections.map((section) => {
          if (section.items.length === 0) return null;

          return (
            <div key={section.id} className="space-y-3.5" id={`wine-section-${section.id}`}>
              {/* Centered Section Header matching CocktailsTab */}
              <div className="pt-2 pb-2 border-b border-brand-charcoal/15 text-center">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal tracking-wide">
                  {section.title[currentLanguage]}
                </h2>
              </div>

              {/* List of wines in this section */}
              <div className="space-y-4">
                {section.items.map(renderWineCard(section.id))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
