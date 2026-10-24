import React, { useState } from 'react';
import { Language, Wine, Message } from './types';
import { TRANSLATIONS } from './data';
import { useMenu } from './context/MenuContext';
import LanguageSwitcher from './components/LanguageSwitcher';
import VinosTab from './components/VinosTab';
import CocktailsTab from './components/CocktailsTab';
import FoodTab from './components/FoodTab';
import SommelierTab from './components/SommelierTab';
import HappyHourTab from './components/HappyHourTab';
import WineDetailModal from './components/WineDetailModal';
import AdminView from './components/AdminView';
import PinCodeModal from './components/PinCodeModal';
import { Wine as WineIcon, Martini, Utensils, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { wines, foods } = useMenu();
  const [currentLanguage, setCurrentLanguage] = useState<Language>('ES');
  const [activeTab, setActiveTab] = useState<'vinos' | 'cocktails' | 'comida' | 'sommelier' | 'happyHour'>('vinos');
  const [selectedWineId, setSelectedWineId] = useState<string | null>(null);
  const [expandedFoodId, setExpandedFoodId] = useState<string | undefined>(undefined);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  
  // Admin & PIN Authentication state
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const strings = TRANSLATIONS[currentLanguage];
  const selectedWine = wines.find((w) => w.id === selectedWineId) || null;

  return (
    <div 
      className={`h-full w-full h-[100dvh] flex justify-center items-center font-sans antialiased overflow-hidden selection:bg-brand-red/15 selection:text-brand-red transition-colors duration-500 ${
        isAdminOpen ? 'bg-neutral-900 p-0 sm:p-3 md:p-5 lg:p-6' : 'bg-neutral-200 py-0 sm:py-8'
      }`} 
      id="app-root-shell"
    >
      {/* Editorial Frame: Responsive wide dashboard for Admin, Phone Emulator on Desktop for Guest Menu */}
      <div 
        className={`w-full h-full flex flex-col shadow-2xl relative overflow-hidden transition-all duration-300 ${
          isAdminOpen
            ? 'max-w-7xl sm:h-[96vh] max-h-full sm:max-h-[96vh] sm:rounded-2xl bg-neutral-950 text-neutral-100 border border-neutral-800'
            : `max-w-md sm:h-[840px] max-h-full sm:max-h-[840px] sm:rounded-3xl ${
                activeTab === 'happyHour'
                  ? 'bg-[#0a0a0a] text-amber-100 border border-amber-500/40 shadow-[0_0_80px_rgba(245,158,11,0.25)]'
                  : 'bg-brand-beige text-brand-charcoal border border-brand-charcoal/10'
              }`
        }`}
        id="phone-frame-container"
      >
        {/* If Admin view is open, render Admin Screen */}
        {isAdminOpen ? (
          <AdminView onClose={() => setIsAdminOpen(false)} />
        ) : (
          <>
            {/* TOP BRAND HEADER */}
            <header 
              className={`px-6 py-4 flex flex-col space-y-3 sticky top-0 z-30 shrink-0 shadow-xs transition-colors duration-500 ${
                activeTab === 'happyHour'
                  ? 'bg-[#0a0a0a]/95 border-b border-amber-500/30 text-amber-100'
                  : 'bg-brand-beige border-b border-brand-charcoal/10'
              }`} 
              id="app-main-header"
            >
              <div className="flex justify-between items-center">
                {/* Elegant Serif Logo with Real Champagne Cork Brand Mark */}
                <div className="flex items-center space-x-2.5 select-none">
                  <div className="w-8 h-8 shrink-0 flex items-center justify-center">
                    <img 
                      src="/images/Logo Brut.png" 
                      alt="BRUT Logo" 
                      className="h-full w-auto object-contain filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)] transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h1 className={`font-serif text-2xl font-bold tracking-tight leading-none ${
                      activeTab === 'happyHour' ? 'text-amber-200' : 'text-brand-charcoal'
                    }`}>
                      BRUT bar
                    </h1>
                    <span className={`font-sans text-[7px] tracking-[3px] uppercase font-bold mt-0.5 leading-none ${
                      activeTab === 'happyHour' ? 'text-amber-400' : 'text-brand-red'
                    }`}>
                      Buenos Aires
                    </span>
                  </div>
                </div>
                
                {/* Minimalist Language Switcher */}
                <LanguageSwitcher 
                  currentLanguage={currentLanguage} 
                  onLanguageChange={(lang) => setCurrentLanguage(lang)} 
                />
              </div>

              {/* Subtitle/Tagline */}
              <div className="flex justify-between items-center text-[10px] font-sans uppercase tracking-wider pt-1">
                <span className={activeTab === 'happyHour' ? 'text-amber-300/70' : 'text-brand-charcoal/60'}>
                  {strings.brandTagline}
                </span>
              </div>
            </header>

            {/* MAIN CONTAINER (Scrollable) */}
            <main 
              className={`flex-1 scrollbar-hide transition-colors duration-500 ${
                activeTab === 'sommelier' 
                  ? 'overflow-hidden flex flex-col' 
                  : 'overflow-y-auto px-6 pt-5'
              } ${
                activeTab === 'happyHour'
                  ? 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-[#0a0a0a] to-[#080808]'
                  : ''
              }`} 
              id="main-scrollable-content"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className={activeTab === 'sommelier' ? 'h-full flex-1 flex flex-col overflow-hidden' : 'min-h-full flex flex-col'}
                >
                  {activeTab === 'vinos' && (
                    <VinosTab 
                      currentLanguage={currentLanguage} 
                      onWineSelect={(wine) => setSelectedWineId(wine.id)} 
                      onSelectHappyHour={() => setActiveTab('happyHour')}
                    />
                  )}

                  {activeTab === 'cocktails' && (
                    <CocktailsTab 
                      currentLanguage={currentLanguage} 
                      expandedFoodId={expandedFoodId}
                      onExpandFood={setExpandedFoodId}
                      onSelectHappyHour={() => setActiveTab('happyHour')}
                      onWineSelect={(wineId) => setSelectedWineId(wineId)}
                    />
                  )}

                  {activeTab === 'comida' && (
                    <FoodTab 
                      currentLanguage={currentLanguage} 
                      onOpenAdmin={() => setIsPinModalOpen(true)}
                      onWineSelect={(wineId) => setSelectedWineId(wineId)}
                    />
                  )}

                  {activeTab === 'sommelier' && (
                    <SommelierTab 
                      currentLanguage={currentLanguage}
                      chatHistory={chatHistory}
                      onUpdateHistory={setChatHistory}
                    />
                  )}

                  {activeTab === 'happyHour' && (
                    <HappyHourTab
                      currentLanguage={currentLanguage}
                      onWineSelect={(wine) => setSelectedWineId(wine.id)}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* FLOATING PILL BUBBLE NAVIGATION BAR */}
            <nav 
              className={`fixed bottom-3 left-1/2 -translate-x-1/2 sm:absolute sm:bottom-5 sm:left-1/2 sm:-translate-x-1/2 w-[calc(100%-1.25rem)] max-w-sm backdrop-blur-md rounded-full py-1 px-1 shadow-2xl grid grid-cols-4 items-center z-40 transition-all duration-300 ${
                activeTab === 'happyHour'
                  ? 'bg-neutral-950/95 text-amber-100 border border-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.25)]'
                  : 'bg-brand-charcoal/95 text-white border border-white/10'
              }`}
              id="bubble-bar-nav"
            >
              {/* Vinos Tab Button */}
              <button
                onClick={() => setActiveTab('vinos')}
                className={`flex items-center justify-center space-x-1 py-2 px-0.5 rounded-full transition-all duration-300 relative focus:outline-hidden cursor-pointer select-none ${
                  activeTab === 'vinos' 
                    ? 'text-brand-red font-bold' 
                    : activeTab === 'happyHour'
                      ? 'text-amber-200/70 hover:text-amber-200'
                      : 'text-white/65 hover:text-white'
                }`}
                id="nav-btn-vinos"
              >
                <WineIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.vinos}</span>
                {activeTab === 'vinos' && (
                  <motion.div 
                    layoutId="activeBubbleTab" 
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              {/* Cocktails Tab Button */}
              <button
                onClick={() => setActiveTab('cocktails')}
                className={`flex items-center justify-center space-x-1 py-2 px-0.5 rounded-full transition-all duration-300 relative focus:outline-hidden cursor-pointer select-none ${
                  activeTab === 'cocktails' 
                    ? 'text-brand-red font-bold' 
                    : activeTab === 'happyHour'
                      ? 'text-amber-200/70 hover:text-amber-200'
                      : 'text-white/65 hover:text-white'
                }`}
                id="nav-btn-cocktails"
              >
                <Martini className="w-3.5 h-3.5 shrink-0" />
                <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.cocktails}</span>
                {activeTab === 'cocktails' && (
                  <motion.div 
                    layoutId="activeBubbleTab" 
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              {/* Comida (Food) Tab Button */}
              <button
                onClick={() => setActiveTab('comida')}
                className={`flex items-center justify-center space-x-1 py-2 px-0.5 rounded-full transition-all duration-300 relative focus:outline-hidden cursor-pointer select-none ${
                  activeTab === 'comida' 
                    ? 'text-brand-red font-bold' 
                    : activeTab === 'happyHour'
                      ? 'text-amber-200/70 hover:text-amber-200'
                      : 'text-white/65 hover:text-white'
                }`}
                id="nav-btn-comida"
              >
                <Utensils className="w-3.5 h-3.5 shrink-0" />
                <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.comida}</span>
                {activeTab === 'comida' && (
                  <motion.div 
                    layoutId="activeBubbleTab" 
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>

              {/* AI Sommelier Tab Button */}
              <button
                onClick={() => setActiveTab('sommelier')}
                className={`flex items-center justify-center space-x-1 py-2 px-0.5 rounded-full transition-all duration-300 relative focus:outline-hidden cursor-pointer select-none ${
                  activeTab === 'sommelier' 
                    ? 'text-brand-red font-bold' 
                    : activeTab === 'happyHour'
                      ? 'text-amber-200/70 hover:text-amber-200'
                      : 'text-white/65 hover:text-white'
                }`}
                id="nav-btn-sommelier"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.sommelier}</span>
                {activeTab === 'sommelier' && (
                  <motion.div 
                    layoutId="activeBubbleTab" 
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </nav>

            {/* FULL SCREEN WINE DETAIL CARD / MODAL */}
            <AnimatePresence>
              {selectedWine && (
                <motion.div
                  initial={{ opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className="absolute inset-0 z-50"
                >
                  <WineDetailModal 
                    wine={selectedWine} 
                    currentLanguage={currentLanguage} 
                    onClose={() => setSelectedWineId(null)}
                    onSelectFood={(foodId) => {
                      setSelectedWineId(null);
                      const matchedFood = foods.find((item) => item.id === foodId);
                      if (matchedFood && matchedFood.type === 'cocktail') {
                        setActiveTab('cocktails');
                      } else {
                        setActiveTab('comida');
                      }
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        {/* PIN CODE MODAL */}
        <PinCodeModal
          isOpen={isPinModalOpen}
          onClose={() => setIsPinModalOpen(false)}
          onSuccess={() => {
            setIsPinModalOpen(false);
            setIsAdminOpen(true);
          }}
        />
      </div>
    </div>
  );
}
