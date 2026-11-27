import React, { useState } from 'react';
import { Wine, Language, getWineStyle, getWineBadge } from '../types';
import GlassIcon from './GlassIcon';
import { Sparkles, ArrowRight, ChevronUp, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getWineBottleImageUrl } from '../utils/wineImages';

interface WineCardItemProps {
  wine: Wine;
  currentLanguage: Language;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onViewDetails: () => void;
}

export default function WineCardItem({
  wine,
  currentLanguage,
  isExpanded,
  onToggleExpand,
  onViewDetails,
}: WineCardItemProps) {
  const [imgError, setImgError] = useState(false);
  const bottleImgUrl = getWineBottleImageUrl(wine);
  const hasPhoto = Boolean(bottleImgUrl && !imgError);

  const getButtonLabel = () => {
    switch (currentLanguage) {
      case 'RU':
        return 'Подробнее';
      case 'EN':
        return 'View details';
      case 'PT':
        return 'Ver mais';
      case 'ES':
      default:
        return 'Ver más';
    }
  };

  const badgeText = getWineBadge(wine, currentLanguage);

  // Background style depending on wine status
  const cardBorderAndBg = wine.isSoloHoy
    ? 'bg-gradient-to-br from-amber-50/95 via-amber-100/40 to-amber-50/95 border-2 border-amber-400 shadow-[0_4px_20px_rgba(245,158,11,0.2)]'
    : wine.isGreen
      ? 'bg-gradient-to-br from-emerald-500/[0.04] via-emerald-100/20 to-white border border-emerald-500/60 shadow-[0_2px_14px_rgba(16,185,129,0.12)] hover:border-emerald-500'
      : wine.isGold || badgeText
        ? 'bg-gradient-to-br from-amber-500/[0.04] via-amber-100/20 to-white border border-amber-400/80 shadow-[0_2px_14px_rgba(245,158,11,0.12)] hover:border-amber-400'
        : 'bg-white border border-brand-charcoal/10 hover:border-brand-red/30 shadow-xs';

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      onClick={onToggleExpand}
      className={`rounded-2xl transition-all duration-300 cursor-pointer relative overflow-hidden select-none group ${cardBorderAndBg} ${
        isExpanded ? 'p-5 sm:p-6 aspect-square sm:aspect-auto sm:min-h-[360px] flex flex-col justify-between shadow-lg' : 'p-4 flex items-center justify-between active:scale-[0.99]'
      }`}
      id={`wine-row-${wine.id}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isExpanded ? (
          /* ================= COLLAPSED ROW VIEW ================= */
          <motion.div
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center space-x-4 min-w-0 pr-3">
              {/* Glass Icon Indicator with concentric rings style */}
              <div className="group-hover:scale-105 transition-transform duration-300 shrink-0">
                <GlassIcon color={wine.color} size="md" />
              </div>

              {/* Text Info */}
              <div className="flex flex-col min-w-0">
                <span className="font-sans text-[9px] tracking-widest font-semibold text-brand-charcoal/40 uppercase truncate">
                  {getWineStyle(wine, currentLanguage)}
                </span>
                <h3 className="font-serif text-xl text-brand-charcoal font-bold tracking-tight leading-tight group-hover:text-brand-red transition-colors mt-0.5 whitespace-pre-line">
                  {wine.name}
                </h3>
              </div>
            </div>

            {/* Right side Price */}
            <div className="flex flex-col items-end justify-center shrink-0 text-right">
              {badgeText ? (
                <span className="inline-flex items-center space-x-1 font-sans text-[10px] tracking-wider font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-2.5 py-0.5 rounded-full uppercase shadow-xs border border-amber-300 mb-1.5 whitespace-nowrap shrink-0">
                  <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                  <span className="whitespace-nowrap">{badgeText}</span>
                </span>
              ) : wine.isSoloHoy ? (
                <span className="inline-flex items-center space-x-1 font-sans text-[9px] sm:text-[9.5px] tracking-wider font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-amber-950 px-2.5 py-0.5 rounded-full uppercase shadow-xs border border-amber-400/90 mb-1.5 shrink-0">
                  <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                  <span>
                    {currentLanguage === 'ES' && 'sólo hoy'}
                    {currentLanguage === 'PT' && 'só hoje'}
                    {currentLanguage === 'EN' && 'today only'}
                    {currentLanguage === 'RU' && 'только сегодня'}
                  </span>
                </span>
              ) : null}

              {wine.isComingSoon ? (
                <span className="font-sans text-[10px] sm:text-xs tracking-wider font-bold bg-brand-charcoal/10 text-brand-charcoal/80 px-2.5 py-1 rounded-md uppercase border border-brand-charcoal/20">
                  {currentLanguage === 'ES' && 'Próximamente'}
                  {currentLanguage === 'PT' && 'Em breve'}
                  {currentLanguage === 'EN' && 'Coming soon'}
                  {currentLanguage === 'RU' && 'Скоро'}
                </span>
              ) : wine.isWelcomeDrink ? (
                <span className="font-sans text-[9px] tracking-wider font-bold bg-brand-red/10 text-brand-red px-2.5 py-1 rounded-sm uppercase">
                  Welcome Drink
                </span>
              ) : wine.glassPrice ? (
                <div className="flex flex-col items-end space-y-1">
                  <div className="flex items-center space-x-1 font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-red transition-colors leading-none">
                    <span className="font-sans text-[7px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-brand-charcoal/20 text-brand-charcoal/50 shrink-0 leading-none">
                      {currentLanguage === 'RU' ? 'бокал' : currentLanguage === 'EN' ? 'glass' : currentLanguage === 'PT' ? 'taça' : 'copa'}
                    </span>
                    <span>${wine.glassPrice.toLocaleString('es-AR')}</span>
                  </div>
                  {wine.price && (
                    <div className="flex items-center space-x-1 font-serif text-xs font-semibold text-brand-charcoal/70 group-hover:text-brand-red/80 transition-colors leading-none pt-0.5">
                      <span className="font-sans text-[6.5px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-brand-charcoal/20 text-brand-charcoal/50 shrink-0 leading-none">
                        {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                      </span>
                      <span>${wine.price.toLocaleString('es-AR')}</span>
                    </div>
                  )}
                </div>
              ) : wine.price ? (
                <div className="flex items-center space-x-1 font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-red transition-colors leading-none">
                  <span className="font-sans text-[7px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-brand-charcoal/20 text-brand-charcoal/50 shrink-0 leading-none">
                    {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                  </span>
                  <span>${wine.price.toLocaleString('es-AR')}</span>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : (
          /* ================= EXPANDED SQUARE PREVIEW CARD ================= */
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="w-full h-full flex flex-col justify-between"
          >
            {/* Top Bar: Style, Badges, Price, and Collapse Icon */}
            <div>
              <div className="flex justify-between items-start">
                <div className="flex flex-col min-w-0 pr-2">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                    <span className="font-sans text-[9px] tracking-widest font-bold text-brand-charcoal/50 uppercase">
                      {getWineStyle(wine, currentLanguage)}
                    </span>
                    {badgeText && (
                      <span className="inline-flex items-center space-x-1 font-sans text-[8.5px] tracking-wider font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 px-2 py-0.5 rounded-full uppercase shadow-xs border border-amber-300 whitespace-nowrap shrink-0">
                        <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                        <span className="whitespace-nowrap">{badgeText}</span>
                      </span>
                    )}
                    {wine.isSoloHoy && !badgeText && (
                      <span className="inline-flex items-center space-x-1 font-sans text-[8.5px] tracking-wider font-bold bg-gradient-to-r from-amber-400 to-amber-300 text-amber-950 px-2 py-0.5 rounded-full uppercase shadow-xs border border-amber-400/90">
                        <Sparkles className="w-2.5 h-2.5 text-amber-950 shrink-0" />
                        <span>
                          {currentLanguage === 'ES' && 'sólo hoy'}
                          {currentLanguage === 'PT' && 'só hoje'}
                          {currentLanguage === 'EN' && 'today only'}
                          {currentLanguage === 'RU' && 'только сегодня'}
                        </span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-brand-charcoal font-bold tracking-tight leading-tight mt-1 whitespace-pre-line">
                    {wine.name}
                  </h3>
                </div>

                {/* Price block & Quick Collapse Chevron */}
                <div className="flex items-start space-x-2 shrink-0">
                  <div className="flex flex-col items-end text-right">
                    {wine.glassPrice ? (
                      <>
                        <div className="flex items-center space-x-1 font-serif text-lg sm:text-xl font-bold text-brand-charcoal leading-none">
                          <span className="font-sans text-[7px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-brand-charcoal/20 text-brand-charcoal/50 shrink-0 leading-none">
                            {currentLanguage === 'RU' ? 'бокал' : currentLanguage === 'EN' ? 'glass' : currentLanguage === 'PT' ? 'taça' : 'copa'}
                          </span>
                          <span>${wine.glassPrice.toLocaleString('es-AR')}</span>
                        </div>
                        {wine.price && (
                          <div className="flex items-center space-x-1 font-serif text-xs font-semibold text-brand-charcoal/70 leading-none pt-1">
                            <span className="font-sans text-[6.5px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-brand-charcoal/20 text-brand-charcoal/50 shrink-0 leading-none">
                              {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                            </span>
                            <span>${wine.price.toLocaleString('es-AR')}</span>
                          </div>
                        )}
                      </>
                    ) : wine.price ? (
                      <div className="flex items-center space-x-1 font-serif text-lg sm:text-xl font-bold text-brand-charcoal leading-none">
                        <span className="font-sans text-[7px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-brand-charcoal/20 text-brand-charcoal/50 shrink-0 leading-none">
                          {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                        </span>
                        <span>${wine.price.toLocaleString('es-AR')}</span>
                      </div>
                    ) : null}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleExpand();
                    }}
                    className="p-1 rounded-full bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal/60 hover:text-brand-charcoal transition-colors ml-1"
                    title="Свернуть"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Middle Section: Bottle on the Left (morphed from the circle) + Character Description on the Right */}
            <div className="flex items-center space-x-4 my-auto py-2">
              {/* Bottle representation on the left with subtle ambient back-glow */}
              <div className="relative w-20 sm:w-24 h-44 sm:h-52 shrink-0 flex items-center justify-center">
                {/* Soft glow matching the wine color */}
                <div
                  className="absolute inset-0 m-auto w-16 h-36 rounded-full blur-xl opacity-35 pointer-events-none"
                  style={{ backgroundColor: wine.color }}
                />

                {hasPhoto ? (
                  <img
                    src={bottleImgUrl}
                    alt={wine.name}
                    onError={() => setImgError(true)}
                    className="h-full w-auto object-contain filter drop-shadow-[0_12px_22px_rgba(0,0,0,0.18)] transition-transform duration-500 hover:scale-105 relative z-10"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  /* Elegant stylized fallback vector bottle */
                  <div className="h-full w-14 flex flex-col items-center justify-end relative z-10 filter drop-shadow-md">
                    <div className="w-3 h-8 bg-neutral-800 rounded-t-sm" />
                    <div className="w-5 h-7 bg-neutral-700 rounded-t-lg" />
                    <div
                      className="w-12 h-28 rounded-b-xl border border-neutral-700/60 shadow-inner flex flex-col items-center justify-center relative overflow-hidden"
                      style={{ backgroundColor: `${wine.color}35` }}
                    >
                      <div className="w-8 h-10 bg-white/90 rounded-sm shadow-xs flex items-center justify-center p-0.5">
                        <span className="font-serif text-[6px] font-bold text-neutral-800 text-center uppercase leading-none">
                          BRUT
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Text Description of Character and Uniqueness */}
              <div className="flex-1 flex flex-col justify-center min-w-0 pr-1 space-y-2">
                <p className={`font-sans text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed ${wine.id === 'copa-de-la-suerte' ? '' : 'line-clamp-4 sm:line-clamp-5'}`}>
                  {wine.descriptions[currentLanguage]}
                </p>

                {/* Terroir / Region badge */}
                <div className="flex items-center space-x-1.5 text-brand-charcoal/60 text-[10px] sm:text-[11px] font-medium pt-1">
                  <MapPin className="w-3 h-3 text-brand-red shrink-0" />
                  <span className="truncate">{wine.region[currentLanguage]}</span>
                </div>

                {/* Tag chips */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {wine.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="font-sans text-[8.5px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-charcoal/5 text-brand-charcoal/65 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Row: View Details button in the bottom right corner */}
            <div className="flex items-center justify-between pt-2 border-t border-brand-charcoal/10">
              <span className="text-[10px] tracking-wider font-sans uppercase text-brand-charcoal/40 font-medium">
                BRUT Selección
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onViewDetails();
                }}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md active:scale-95 bg-brand-charcoal text-white hover:bg-brand-red cursor-pointer"
                id={`btn-view-details-${wine.id}`}
              >
                <span>{getButtonLabel()}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
