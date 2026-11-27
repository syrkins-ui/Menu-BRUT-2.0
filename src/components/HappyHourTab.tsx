import React from 'react';
import { Language, Wine } from '../types';
import { useMenu } from '../context/MenuContext';
import { Sparkles, Clock, Calendar, Wine as WineIcon, Martini } from 'lucide-react';

interface HappyHourTabProps {
  currentLanguage: Language;
  onWineSelect: (wine: Wine) => void;
}

export default function HappyHourTab({ currentLanguage, onWineSelect }: HappyHourTabProps) {
  const { wines, foods } = useMenu();

  const hhWineIds = [
    'margarita-para-los-chanchos',
    'cordero-piel-lobo',
    'cordero-piel-lobo-demi-sec'
  ];

  const hhCocktailIds = [
    'aperol-spritz',
    'gin-tonic'
  ];

  const hhWines = wines.filter((w) => hhWineIds.includes(w.id) && !w.hidden && !w.disabled);
  const hhCocktails = foods.filter((f) => hhCocktailIds.includes(f.id) && !f.hidden && !f.disabled);

  return (
    <div className="flex flex-col space-y-6 pb-20 text-neutral-100" id="happy-hour-tab-content">
      {/* Editorial Banner */}
      <div className="relative rounded-3xl p-6 bg-gradient-to-b from-amber-500/25 via-neutral-900/90 to-neutral-950 border border-amber-400/40 shadow-[0_0_35px_rgba(245,158,11,0.2)] overflow-hidden">
        {/* Glow orb */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-2">
          <span className="inline-flex items-center space-x-1.5 font-sans text-[10px] uppercase tracking-widest font-extrabold bg-amber-400 text-amber-950 px-3 py-1 rounded-full shadow-xs">
            <Sparkles className="w-3 h-3" />
            <span>2x1 Selection</span>
          </span>

          <h2 className="font-serif text-3xl font-bold text-amber-200 tracking-tight">
            Happy Hour 2x1
          </h2>

          <div className="flex items-center space-x-3 text-xs font-sans text-amber-200/80 pt-1">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {currentLanguage === 'RU'
                  ? 'Среда и Четверг'
                  : currentLanguage === 'EN'
                  ? 'Wednesdays & Thursdays'
                  : currentLanguage === 'PT'
                  ? 'Quartas e Quintas'
                  : 'Miércoles y Jueves'}
              </span>
            </div>
            <span>•</span>
            <div className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>17:00 – 20:00</span>
            </div>
          </div>

          <p className="font-sans text-xs text-neutral-300 max-w-xs pt-1 leading-relaxed">
            {currentLanguage === 'RU'
              ? 'Закажите один бокал или коктейль — получите второй в подарок! 2 напитка по цене 1.'
              : currentLanguage === 'EN'
              ? 'Order any selected glass or cocktail and get the second on us! 2 drinks for the price of 1.'
              : currentLanguage === 'PT'
              ? 'Peça qualquer taça ou coquetel selecionado e ganhe o segundo! 2 bebidas pelo preço de 1.'
              : '¡Pedí una copa o cóctel seleccionado y el segundo te lo invitamos! 2 tragos al precio de 1.'}
          </p>
        </div>
      </div>

      {/* Wines Section */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2 px-1">
          <WineIcon className="w-4 h-4 text-amber-400" />
          <h3 className="font-sans text-xs font-bold tracking-widest uppercase text-amber-300">
            {currentLanguage === 'RU' ? 'Игристые вина 2x1' : currentLanguage === 'EN' ? 'Sparkling by the Glass 2x1' : 'Espumosos por copa 2x1'}
          </h3>
        </div>

        <div className="space-y-3">
          {hhWines.map((wine) => (
            <div
              key={wine.id}
              onClick={() => onWineSelect(wine)}
              className="bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-4 transition-all duration-300 cursor-pointer shadow-md flex items-center justify-between group active:scale-[0.99]"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-neutral-800 border border-amber-500/30 flex items-center justify-center text-amber-300 group-hover:scale-105 transition-transform">
                  <WineIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-sans text-[9px] uppercase font-bold text-amber-400 tracking-wider">
                      2x1
                    </span>
                    <span className="text-neutral-400 text-xs">• Copa</span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-white group-hover:text-amber-300 transition-colors whitespace-pre-line leading-tight">
                    {wine.name}
                  </h4>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0 pl-2">
                <span className="font-serif text-lg font-bold text-amber-300 leading-none">
                  ${(wine.glassPrice || 0).toLocaleString('es-AR')}
                </span>
                <span className="font-sans text-[9px] uppercase tracking-wider text-amber-400/80 mt-1 font-bold">
                  2 copas
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cocktails Section */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2 px-1">
          <Martini className="w-4 h-4 text-amber-400" />
          <h3 className="font-sans text-xs font-bold tracking-widest uppercase text-amber-300">
            {currentLanguage === 'RU' ? 'Коктейли 2x1' : currentLanguage === 'EN' ? 'Cocktails 2x1' : 'Cócteles 2x1'}
          </h3>
        </div>

        <div className="space-y-3">
          {hhCocktails.map((cocktail) => {
            const name = typeof cocktail.name === 'string' ? cocktail.name : cocktail.name[currentLanguage] || cocktail.name.ES;
            return (
              <div
                key={cocktail.id}
                className="bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-4 transition-all duration-300 shadow-md flex items-center justify-between group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-neutral-800 border border-amber-500/30 flex items-center justify-center text-amber-300 group-hover:scale-105 transition-transform">
                    <Martini className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-sans text-[9px] uppercase font-bold text-amber-400 tracking-wider">
                        2x1
                      </span>
                      <span className="text-neutral-400 text-xs">• Trago</span>
                    </div>
                    <h4 className="font-serif text-base font-bold text-white group-hover:text-amber-300 transition-colors leading-tight">
                      {name}
                    </h4>
                  </div>
                </div>

                <div className="flex flex-col items-end shrink-0 pl-2">
                  <span className="font-serif text-lg font-bold text-amber-300 leading-none">
                    ${cocktail.price.toLocaleString('es-AR')}
                  </span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-amber-400/80 mt-1 font-bold">
                    2 tragos
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
