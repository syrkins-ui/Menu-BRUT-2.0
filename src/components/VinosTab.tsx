import React, { useState } from 'react';
import { Wine, Language, getWineStyle, getWineBadge } from '../types';
import { TRANSLATIONS } from '../data';
import { useMenu } from '../context/MenuContext';
import GlassIcon from './GlassIcon';
import WineCardItem from './WineCardItem';
import { Sparkles, Martini } from 'lucide-react';

interface VinosTabProps {
  currentLanguage: Language;
  onWineSelect: (wine: Wine) => void;
  onSelectHappyHour?: () => void;
}

export default function VinosTab({ currentLanguage, onWineSelect, onSelectHappyHour }: VinosTabProps) {
  const { wines, foods } = useMenu();
  const strings = TRANSLATIONS[currentLanguage];
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedWineId, setExpandedWineId] = useState<string | null>(null);
  const [expandedMocktailId, setExpandedMocktailId] = useState<string | undefined>(undefined);

  const isRoseWine = (wine: Wine) => {
    if ((wine.category as string) === 'rose') return true;
    return wine.tags.some(t => {
      const lower = t.toLowerCase();
      return lower.includes('rosé') || lower.includes('rosado') || lower === '#rose';
    });
  };

  const isRedWine = (wine: Wine) => {
    if ((wine.category as string) === 'tinto') return true;
    return wine.tags.some(t => {
      const lower = t.toLowerCase();
      if (lower.includes('blanc') || lower.includes('rose') || lower.includes('rosé') || lower.includes('rosado')) return false;
      return lower.includes('tinto') || lower.includes('malbec') || lower.includes('red');
    });
  };

  const filterOptions = [
    { id: 'all', label: strings.filters.all },
    { id: 'tinto', label: (strings.filters as any).tinto || (currentLanguage === 'RU' ? 'Красные' : currentLanguage === 'EN' ? 'Red Wines' : 'Tintos') },
    { id: 'petnat', label: strings.filters.petnat },
    { id: 'sinAlcohol', label: strings.filters.sinAlcohol },
    { id: 'clasico', label: strings.filters.clasico },
    { id: 'autor', label: strings.filters.autor },
    { id: 'rose', label: strings.filters.rose },
  ].filter((opt) => {
    if (opt.id === 'all' || opt.id === 'sinAlcohol') return true;
    return wines.some((wine) => {
      if (wine.hidden) return false;
      if (opt.id === 'rose') {
        return isRoseWine(wine);
      }
      if (opt.id === 'tinto') {
        return isRedWine(wine);
      }
      return (wine.category as string) === opt.id;
    });
  });

  const sinAlcoholCocktails = foods.filter((item) => !item.hidden && item.type === 'cocktail' && item.isSinAlcohol);

  const getEffectivePrice = (w: Wine) => w.price ?? w.glassPrice ?? 0;

  // Logic to filter and sort wines:
  // 1. Featured today (isSoloHoy) wines first at the top
  // 2. Wines sold by glass next, sorted by glassPrice (then bottle price)
  // 3. Wines sold only by bottle, sorted by bottle price
  const filteredWines = wines.filter((wine) => {
    if (wine.hidden) return false;
    if (activeFilter === 'all') return true;
    if (activeFilter === 'rose') {
      return isRoseWine(wine);
    }
    if (activeFilter === 'tinto') {
      return isRedWine(wine);
    }
    return (wine.category as string) === activeFilter;
  }).sort((a, b) => {
    const aSoloHoy = Boolean(a.isSoloHoy);
    const bSoloHoy = Boolean(b.isSoloHoy);

    if (aSoloHoy && !bSoloHoy) return -1;
    if (!aSoloHoy && bSoloHoy) return 1;

    if (aSoloHoy && bSoloHoy) {
      if (a.id === 'cruzat-naranjo') return -1;
      if (b.id === 'cruzat-naranjo') return 1;
      if (a.id === 'castel-conegliano-pinot-rose-nature') return -1;
      if (b.id === 'castel-conegliano-pinot-rose-nature') return 1;
      return (a.glassPrice || 0) - (b.glassPrice || 0);
    }

    const aHasGlass = a.glassPrice !== undefined;
    const bHasGlass = b.glassPrice !== undefined;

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

  return (
    <div className="flex flex-col space-y-6 pb-8" id="vinos-tab-content">
      {/* Horizontally scrollable quick filters styled as theme-tags */}
      <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 py-2 flex space-x-2 select-none items-center" id="wine-filters-row">
        {/* 1. Todos (All) First */}
        <button
          onClick={() => setActiveFilter('all')}
          className={`font-sans text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full whitespace-nowrap border transition-all duration-300 cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-brand-charcoal border-brand-charcoal text-white font-medium'
              : 'bg-white border-[#D1D0CB] text-brand-charcoal hover:border-brand-charcoal'
          }`}
          id="filter-btn-all"
        >
          {strings.filters.all ? strings.filters.all.replace(/^#/, '') : 'Todos'}
        </button>

        {/* 2. Happy Hour Tag */}
        {onSelectHappyHour && (
          <button
            onClick={onSelectHappyHour}
            className="font-sans text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full whitespace-nowrap border border-amber-400 bg-amber-50/90 text-amber-950 font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)] hover:shadow-[0_0_14px_rgba(245,158,11,0.5)] hover:bg-amber-100 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shrink-0 inline-flex items-center space-x-1"
            id="filter-btn-happy-hour"
          >
            <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
            <span>
              {currentLanguage === 'RU' ? 'Хэппи-Ауэр 2x1' : 'Happy Hour 2x1'}
            </span>
          </button>
        )}

        {/* 3. Pet-Nats, 4. Sin Alcohol, 5. Classics, 6. De Autor, 7. Rose */}
        {filterOptions
          .filter((opt) => opt.id !== 'all')
          .map((opt) => {
            const isPetNat = opt.id === 'petnat';
            let buttonClasses = '';

            if (isPetNat) {
              buttonClasses = activeFilter === opt.id
                ? 'bg-brand-red border-brand-red text-white font-bold shadow-[0_0_12px_rgba(189,45,45,0.45)]'
                : 'bg-red-50/90 border-brand-red/80 text-brand-red font-bold shadow-[0_0_8px_rgba(189,45,45,0.2)] hover:bg-brand-red hover:text-white hover:border-brand-red';
            } else {
              buttonClasses = activeFilter === opt.id
                ? 'bg-brand-charcoal border-brand-charcoal text-white font-medium'
                : 'bg-white border-[#D1D0CB] text-brand-charcoal hover:border-brand-charcoal';
            }

            return (
              <button
                key={opt.id}
                onClick={() => setActiveFilter(opt.id)}
                className={`font-sans text-[10px] uppercase tracking-widest px-3.5 py-1.5 rounded-full whitespace-nowrap border transition-all duration-300 cursor-pointer ${buttonClasses}`}
                id={`filter-btn-${opt.id}`}
              >
                {opt.label ? opt.label.replace(/^#/, '') : opt.id}
              </button>
            );
          })}
      </div>

      {/* Wine vertical list */}
      <div className="space-y-4" id="wine-vertical-list">
        {filteredWines.map((wine) => (
          <WineCardItem
            key={wine.id}
            wine={wine}
            currentLanguage={currentLanguage}
            isExpanded={expandedWineId === wine.id}
            onToggleExpand={() => {
              setExpandedWineId((prev) => (prev === wine.id ? null : wine.id));
            }}
            onViewDetails={() => onWineSelect(wine)}
          />
        ))}

        {filteredWines.length === 0 && activeFilter !== 'sinAlcohol' && (
          <div className="text-center py-12 text-brand-charcoal/40 font-sans text-sm">
            No se encontraron vinos para esta categoría.
          </div>
        )}

        {/* Non-Alcoholic Cocktails / Mocktails section when Sin Alcohol filter is active */}
        {activeFilter === 'sinAlcohol' && sinAlcoholCocktails.length > 0 && (
          <div className="space-y-3 pt-2" id="sin-alcohol-cocktails-section">
            <div className="flex items-center space-x-2 border-b border-brand-charcoal/15 pb-1.5 pt-1">
              <Martini className="w-4 h-4 text-brand-red shrink-0" />
              <h3 className="font-serif text-lg text-brand-charcoal font-bold tracking-tight">
                {currentLanguage === 'ES' && 'Cócteles Sin Alcohol (Mocktails)'}
                {currentLanguage === 'PT' && 'Coquetéis Sem Álcool (Mocktails)'}
                {currentLanguage === 'EN' && 'Non-Alcoholic Cocktails (Mocktails)'}
                {currentLanguage === 'RU' && 'Безалкогольные коктейли (Моктейли)'}
              </h3>
            </div>

            <div className="space-y-3">
              {sinAlcoholCocktails.map((cocktail) => {
                const displayName = typeof cocktail.name === 'string' ? cocktail.name : cocktail.name[currentLanguage] || cocktail.name.ES;
                const badge = typeof cocktail.badgeText === 'string' ? cocktail.badgeText : cocktail.badgeText?.[currentLanguage] || cocktail.badgeText?.ES;
                const isExpanded = expandedMocktailId === cocktail.id;

                return (
                  <div
                    key={cocktail.id}
                    onClick={() => setExpandedMocktailId(isExpanded ? undefined : cocktail.id)}
                    className="p-4 rounded-xl bg-white border border-brand-charcoal/10 hover:border-brand-red/30 transition-all duration-300 cursor-pointer shadow-xs active:scale-[0.99] group"
                    id={`mocktail-row-${cocktail.id}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1 pr-4">
                        <div className="flex items-center space-x-2">
                          <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                            <Martini className="w-4 h-4 text-amber-800" />
                          </span>
                          <h4 className="font-serif text-xl text-brand-charcoal font-bold leading-tight group-hover:text-brand-red transition-colors">
                            {displayName}
                          </h4>
                        </div>
                        <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed text-justify mt-1">
                          {cocktail.descriptions[currentLanguage]}
                        </p>
                      </div>

                      <div className="flex flex-col items-end shrink-0 text-right">
                        <span className="font-serif text-lg font-bold text-brand-charcoal leading-none">
                          ${cocktail.price.toLocaleString('es-AR')}
                        </span>
                        <span className="text-[7px] tracking-wider text-brand-charcoal/30 font-sans uppercase mt-0.5">ARS</span>
                        {badge && (
                          <span className="font-sans text-[8px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs leading-none shrink-0 mt-1.5 bg-amber-100 text-amber-900 border border-amber-300/80">
                            {badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="pt-1 px-1 text-center sm:text-left">
              <span className="font-sans text-xs text-brand-charcoal/60 tracking-wide">
                Agua c/s gas — $3.000 &nbsp;•&nbsp; Pepsi Lata — $5.000
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Dedicated bottom spacer ensuring full clearance above floating bubble nav */}
      <div className="h-32 sm:h-36 w-full shrink-0 pointer-events-none" aria-hidden="true" />
    </div>
  );
}
