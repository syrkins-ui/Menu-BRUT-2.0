import React, { useState } from 'react';
import { Wine, Language, getWineStyle, getWineBadge } from '../types';
import { TRANSLATIONS } from '../data';
import GlassIcon from './GlassIcon';
import ArgentinaMap from './ArgentinaMap';
import WineBottle from './WineBottle';
import { ArrowLeft, MapPin, Sparkles, Utensils, Info, X } from 'lucide-react';
import { getFoodForWine, getPairingHint, getItemDisplayName } from '../utils/pairings';

import { useMenu } from '../context/MenuContext';

const cleanWineNameForBackground = (name: string): string => {
  if (!name) return '';
  let cleaned = name;
  const terms = [
    /Extra\s+Brut/gi,
    /Brut\s+Nature/gi,
    /Extra\s+Dry/gi,
    /Blanc\s+de\s+Blancs/gi,
    /Blanc\s+de\s+Noirs/gi,
    /Rosé\s+de\s+Malbec/gi,
    /Rosé\s+de\s+Noir/gi,
    /Malbec\s+Rosé/gi,
    /Pet-Nat\s+Ámbar/gi,
    /Pet-Nat/gi,
    /Pét-Nat/gi,
    /Pet\s+Nat/gi,
    /Brut/gi,
    /Dry/gi,
    /Demi\s+Sec/gi,
    /Dulce/gi,
    /Rosé/gi,
    /Ámbar/gi,
    /Ancestral/gi
  ];
  
  terms.forEach(term => {
    cleaned = cleaned.replace(term, '');
  });
  
  return cleaned.replace(/\s+/g, ' ').trim();
};

interface WineDetailModalProps {
  wine: Wine;
  currentLanguage: Language;
  onClose: () => void;
  onSelectFood: (foodId: string) => void;
}

export default function WineDetailModal({ wine, currentLanguage, onClose, onSelectFood }: WineDetailModalProps) {
  const { foods } = useMenu();
  const strings = TRANSLATIONS[currentLanguage];

  const pairingFood = getFoodForWine(wine, foods);

  // Helper to render linear sliders matching the Artistic Flair design theme
  const renderStatSlider = (label: string, value: number) => {
    const percentage = (value / 5) * 100;
    return (
      <div className="flex flex-col space-y-1" id={`stat-slider-${label.toLowerCase()}`}>
        <div className="flex justify-between items-center text-[10px] font-sans font-bold uppercase tracking-wider text-brand-charcoal">
          <span>{label}</span>
          <span className="font-mono text-brand-red">{value}/5</span>
        </div>
        <div className="py-2.5 flex items-center">
          <div className="stat-bar w-full">
            <div className="stat-fill" style={{ width: `${percentage}%` }} />
            <div className="stat-dot" style={{ left: `${percentage}%` }} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div 
      className="fixed inset-0 bg-brand-beige z-50 overflow-y-auto flex flex-col p-6 animate-fade-in"
      id="wine-detail-modal"
    >
      {/* Top Header */}
      <div className="flex justify-between items-center mb-6 relative z-20">
        <button 
          onClick={onClose}
          className="flex items-center space-x-2 text-brand-charcoal/75 hover:text-brand-charcoal transition-colors group py-2"
          id="btn-back-to-list"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="font-sans text-xs font-bold tracking-widest uppercase">{strings.wineDetail.back}</span>
        </button>
        <div className="flex items-center space-x-2">
          <span className="font-sans text-[10px] tracking-widest font-semibold text-brand-charcoal/40 uppercase bg-brand-charcoal/5 px-2 py-0.5 rounded-sm">
            {getWineStyle(wine, currentLanguage)}
          </span>
          <GlassIcon color={wine.color} size="sm" />
        </div>
      </div>

      {/* Hero Magazine-Style Layout with overlapping text and bottle */}
      <div className="relative mb-8 pt-0 flex flex-col items-center" id="wine-detail-hero">
        {/* Huge background Title */}
        <div className="absolute top-2 inset-x-0 select-none pointer-events-none z-0">
          <h1 className="font-serif text-[4.5rem] sm:text-[6.5rem] md:text-[8.5rem] lg:text-[10rem] leading-[0.8] text-brand-charcoal/[0.08] font-extrabold tracking-tighter uppercase text-center break-words px-4">
            {cleanWineNameForBackground(wine.name)}
          </h1>
        </div>

        {/* Overlapping bottle */}
        <div className="relative z-10 mt-8 sm:mt-12 md:mt-16 filter drop-shadow-2xl hover:scale-105 transition-transform duration-500">
          <WineBottle color={wine.color} name={wine.name} style={getWineStyle(wine, currentLanguage)} imageUrl={wine.imageUrl} />
        </div>

        {/* Floating Price label and tags */}
        <div className="absolute bottom-4 right-2 bg-brand-red text-white py-2 px-3.5 rounded-xs shadow-md z-20 rotate-3 flex flex-col items-center min-w-[95px]">
          {wine.isComingSoon ? (
            <>
              <span className="font-sans text-[8px] tracking-wider opacity-85 uppercase leading-none mb-1">
                {currentLanguage === 'ES' && 'Lanzamiento'}
                {currentLanguage === 'PT' && 'Lançamento'}
                {currentLanguage === 'EN' && 'Release'}
                {currentLanguage === 'RU' && 'Релиз'}
              </span>
              <span className="font-sans text-[11px] tracking-wider font-bold uppercase leading-tight text-center">
                {currentLanguage === 'ES' && 'Próximamente'}
                {currentLanguage === 'PT' && 'Em breve'}
                {currentLanguage === 'EN' && 'Coming Soon'}
                {currentLanguage === 'RU' && 'Скоро'}
              </span>
            </>
          ) : wine.isWelcomeDrink ? (
            <>
              <span className="font-sans text-[8px] tracking-wider opacity-85 uppercase leading-none mb-1">
                {currentLanguage === 'ES' && 'Incluso'}
                {currentLanguage === 'PT' && 'Incluso'}
                {currentLanguage === 'EN' && 'Included'}
                {currentLanguage === 'RU' && 'Включено'}
              </span>
              <span className="font-sans text-[10px] tracking-widest font-bold uppercase leading-none">Welcome</span>
              <span className="font-sans text-[10px] tracking-widest font-bold uppercase leading-none mt-0.5">Drink</span>
            </>
          ) : wine.glassPrice ? (
            <>
              {getWineBadge(wine, currentLanguage) ? (
                <span className="font-sans text-[8px] tracking-wider font-extrabold bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full uppercase mb-1.5 shadow-xs border border-amber-300 text-center">
                  {getWineBadge(wine, currentLanguage)}
                </span>
              ) : wine.isSoloHoy ? (
                <span className="font-sans text-[8px] tracking-wider font-extrabold bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full uppercase mb-1.5 shadow-xs border border-amber-300 text-center">
                  {currentLanguage === 'ES' && 'sólo hoy'}
                  {currentLanguage === 'PT' && 'só hoje'}
                  {currentLanguage === 'EN' && 'today only'}
                  {currentLanguage === 'RU' && 'только сегодня'}
                </span>
              ) : null}
              <div className="flex items-center space-x-1 my-0.5">
                <span className="font-sans text-[6.5px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-white/30 text-white/70 shrink-0 leading-none">
                  {currentLanguage === 'RU' ? 'бокал' : currentLanguage === 'EN' ? 'glass' : currentLanguage === 'PT' ? 'taça' : 'copa'}
                </span>
                <span className="font-mono text-xs font-bold leading-none">${wine.glassPrice.toLocaleString('es-AR')}</span>
              </div>
              {wine.price && (
                <div className="flex items-center space-x-1 my-0.5">
                  <span className="font-sans text-[6.5px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-white/30 text-white/70 shrink-0 leading-none">
                    {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                  </span>
                  <span className="font-mono text-sm font-bold leading-none">${wine.price.toLocaleString('es-AR')}</span>
                </div>
              )}
            </>
          ) : wine.price ? (
            <>
              {getWineBadge(wine, currentLanguage) ? (
                <span className="font-sans text-[8px] tracking-wider font-extrabold bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full uppercase mb-1.5 shadow-xs border border-amber-300 text-center">
                  {getWineBadge(wine, currentLanguage)}
                </span>
              ) : wine.isSoloHoy ? (
                <span className="font-sans text-[8px] tracking-wider font-extrabold bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full uppercase mb-1.5 shadow-xs border border-amber-300 text-center">
                  {currentLanguage === 'ES' && 'sólo hoy'}
                  {currentLanguage === 'PT' && 'só hoje'}
                  {currentLanguage === 'EN' && 'today only'}
                  {currentLanguage === 'RU' && 'только сегодня'}
                </span>
              ) : null}
              <div className="flex items-center space-x-1 my-0.5">
                <span className="font-sans text-[6.5px] font-medium tracking-wide uppercase px-1 py-[1px] rounded-full border border-white/30 text-white/70 shrink-0 leading-none">
                  {currentLanguage === 'RU' ? 'бут.' : currentLanguage === 'EN' ? 'bottle' : currentLanguage === 'PT' ? 'garrafa' : 'botella'}
                </span>
                <span className="font-mono text-sm font-bold leading-none">${wine.price.toLocaleString('es-AR')}</span>
              </div>
            </>
          ) : getWineBadge(wine, currentLanguage) ? (
            <>
              <span className="font-sans text-[8px] tracking-wider opacity-85 uppercase leading-none mb-1">
                {currentLanguage === 'ES' && 'Disponible'}
                {currentLanguage === 'PT' && 'Disponível'}
                {currentLanguage === 'EN' && 'Available'}
                {currentLanguage === 'RU' && 'Доступно'}
              </span>
              <span className="font-sans text-[11px] tracking-wider font-bold uppercase leading-tight text-center">
                {getWineBadge(wine, currentLanguage)}
              </span>
            </>
          ) : null}
        </div>
      </div>

      {/* Wine Info Card */}
      <div className="space-y-6 flex-1">
        {/* Name and Tags */}
        <div className="text-center space-y-2">
          <h2 className="font-serif text-3xl text-brand-charcoal tracking-tight font-bold whitespace-pre-line">{wine.name}</h2>
          <div className="flex flex-wrap justify-center gap-1.5">
            {wine.tags.map((tag) => (
              <span 
                key={tag} 
                className="font-sans text-[10px] font-semibold text-brand-red bg-brand-red/5 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="font-sans text-sm text-brand-charcoal/80 leading-relaxed text-justify bg-white/50 p-4 rounded-xl border border-brand-charcoal/5 shadow-xs">
          {wine.descriptions[currentLanguage]}
        </p>

        {/* Visual characteristics sliders */}
        <div className="bg-white/70 p-5 rounded-xl border border-brand-charcoal/5 space-y-4 shadow-xs">
          <div className="flex items-center space-x-1.5 border-b border-brand-charcoal/5 pb-2 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-red" />
            <h3 className="font-sans text-xs font-bold tracking-widest text-brand-charcoal uppercase">Perfil de Sabor</h3>
          </div>
          {renderStatSlider(strings.wineDetail.acidity, wine.stats.acidity)}
          {renderStatSlider(strings.wineDetail.sugar, wine.stats.sugar)}
          {renderStatSlider(strings.wineDetail.body, wine.stats.body)}
        </div>

        {/* Geography Map Section */}
        <div className="space-y-3 pb-8">
          <div className="flex items-center space-x-1.5 px-1">
            <MapPin className="w-3.5 h-3.5 text-brand-red" />
            <h3 className="font-sans text-xs font-bold tracking-widest text-brand-charcoal uppercase">{strings.wineDetail.terroir}</h3>
          </div>
          {wine.id === 'veuve-clicquot-yellow-label' || wine.highlightedRegion === 'none' || !wine.highlightedRegion ? (
            <div className="bg-white border border-brand-charcoal/10 p-4 rounded-xl shadow-xs space-y-1">
              <span className="font-sans text-[10px] tracking-widest text-brand-red font-semibold uppercase">
                {wine.region[currentLanguage]}
              </span>
              <p className="font-sans text-xs text-brand-charcoal/70 leading-relaxed pt-1">
                {wine.regionDescription[currentLanguage]}
              </p>
            </div>
          ) : (
            <ArgentinaMap
              highlighted={wine.highlightedRegion}
              regionName={wine.region[currentLanguage]}
              description={wine.regionDescription[currentLanguage]}
              currentLanguage={currentLanguage}
            />
          )}
        </div>

        {/* Recommended Food Pairing Section */}
        {pairingFood && (
          <div className="space-y-3 pb-8" id="wine-pairing-section">
            <div className="flex items-center space-x-1.5 px-1">
              <Utensils className="w-3.5 h-3.5 text-brand-red" />
              <h3 className="font-sans text-xs font-bold tracking-widest text-brand-charcoal uppercase">
                {strings.wineDetail.idealPairing || (currentLanguage === 'RU' ? 'Идеальная пара' : currentLanguage === 'EN' ? 'Ideal Pairing' : currentLanguage === 'PT' ? 'Harmonização Ideal' : 'Maridaje Ideal')}
              </h3>
            </div>
            
            <div 
              onClick={() => onSelectFood(pairingFood.id)}
              className="bg-white/90 border border-amber-300/60 hover:border-amber-400 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group flex justify-between items-start bg-gradient-to-r from-amber-500/5 via-white to-amber-500/5 relative overflow-hidden"
              id="wine-pairing-card"
            >
              <div className="space-y-1 pr-3 flex-1">
                <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                  <span className="font-serif font-bold text-brand-charcoal text-base group-hover:text-brand-red transition-colors">
                    {getItemDisplayName(pairingFood, currentLanguage)}
                  </span>
                  <span className="text-[8px] bg-amber-100 text-amber-950 border border-amber-300 font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0">
                    {currentLanguage === 'RU' ? 'рекомендуем' : currentLanguage === 'EN' ? 'recommended' : currentLanguage === 'PT' ? 'recomendado' : 'recomendado'}
                  </span>
                </div>
                <p className="font-sans text-xs text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                  {pairingFood.descriptions[currentLanguage]}
                </p>
              </div>
              <div className="flex flex-col items-end shrink-0 pl-2">
                <span className="font-mono text-sm font-bold text-brand-charcoal">
                  ${pairingFood.price.toLocaleString('es-AR')}
                </span>
                <span className="text-[7px] font-mono text-brand-charcoal/40 uppercase">ARS</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
