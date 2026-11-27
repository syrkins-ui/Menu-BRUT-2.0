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
              className={`relative px-5 sm:px-6 pt-4 pb-2 flex flex-col space-y-3 z-30 shrink-0 transition-colors duration-500 ${
                activeTab === 'happyHour'
                  ? 'bg-[#0a0a0a] text-amber-100'
                  : 'bg-brand-beige'
              }`} 
              id="app-main-header"
            >
              <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                <div aria-hidden="true" />

                {/* Centered Elegant Serif Logo with Real Champagne Cork Brand Mark */}
                <div className="flex items-center space-x-2.5 select-none justify-self-center">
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
                <div className="justify-self-end">
                  <LanguageSwitcher 
                    currentLanguage={currentLanguage} 
                    onLanguageChange={(lang) => setCurrentLanguage(lang)} 
                  />
                </div>
              </div>

              {/* TOP MODE SWITCHER BAR */}
              <nav 
                className={`w-full rounded-full p-1 grid grid-cols-4 items-center transition-all duration-300 shadow-xs ${
                  activeTab === 'happyHour'
                    ? 'bg-neutral-900 text-amber-100 border border-amber-500/40'
                    : 'bg-brand-charcoal text-white border border-brand-charcoal/10'
                }`}
                id="top-mode-nav"
              >
                {/* Vinos Tab Button */}
                <button
                  onClick={() => setActiveTab('vinos')}
                  className={`flex items-center justify-center space-x-1 py-1.5 px-1 rounded-full transition-all duration-300 relative z-0 focus:outline-hidden cursor-pointer select-none ${
                    activeTab === 'vinos'
                      ? 'text-brand-charcoal font-bold'
                      : activeTab === 'happyHour'
                        ? 'text-amber-200/75 hover:text-amber-200'
                        : 'text-white/75 hover:text-white'
                  }`}
                  id="nav-btn-vinos"
                >
                  <WineIcon className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'vinos' ? 'text-brand-red' : ''}`} />
                  <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.vinos}</span>
                  {activeTab === 'vinos' && (
                    <motion.div
                      layoutId="activeTopTab"
                      className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* Cocktails Tab Button */}
                <button
                  onClick={() => setActiveTab('cocktails')}
                  className={`flex items-center justify-center space-x-1 py-1.5 px-1 rounded-full transition-all duration-300 relative z-0 focus:outline-hidden cursor-pointer select-none ${
                    activeTab === 'cocktails'
                      ? 'text-brand-charcoal font-bold'
                      : activeTab === 'happyHour'
                        ? 'text-amber-200/75 hover:text-amber-200'
                        : 'text-white/75 hover:text-white'
                  }`}
                  id="nav-btn-cocktails"
                >
                  <Martini className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'cocktails' ? 'text-brand-red' : ''}`} />
                  <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.cocktails}</span>
                  {activeTab === 'cocktails' && (
                    <motion.div
                      layoutId="activeTopTab"
                      className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* Comida (Food) Tab Button */}
                <button
                  onClick={() => setActiveTab('comida')}
                  className={`flex items-center justify-center space-x-1 py-1.5 px-1 rounded-full transition-all duration-300 relative z-0 focus:outline-hidden cursor-pointer select-none ${
                    activeTab === 'comida'
                      ? 'text-brand-charcoal font-bold'
                      : activeTab === 'happyHour'
                        ? 'text-amber-200/75 hover:text-amber-200'
                        : 'text-white/75 hover:text-white'
                  }`}
                  id="nav-btn-comida"
                >
                  <Utensils className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'comida' ? 'text-brand-red' : ''}`} />
                  <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.comida}</span>
                  {activeTab === 'comida' && (
                    <motion.div
                      layoutId="activeTopTab"
                      className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {/* AI Sommelier Tab Button */}
                <button
                  onClick={() => setActiveTab('sommelier')}
                  className={`flex items-center justify-center space-x-1 py-1.5 px-1 rounded-full transition-all duration-300 relative z-0 focus:outline-hidden cursor-pointer select-none ${
                    activeTab === 'sommelier'
                      ? 'text-brand-charcoal font-bold'
                      : activeTab === 'happyHour'
                        ? 'text-amber-200/75 hover:text-amber-200'
                        : 'text-white/75 hover:text-white'
                  }`}
                  id="nav-btn-sommelier"
                >
                  <Compass className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'sommelier' ? 'text-brand-red' : ''}`} />
                  <span className="font-sans text-[10px] tracking-wider font-semibold truncate">{strings.tabs.sommelier}</span>
                  {activeTab === 'sommelier' && (
                    <motion.div
                      layoutId="activeTopTab"
                      className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </nav>

              {/* Soft fade-out gradient overlay under which scrolling items dissolve */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-full h-7 transition-colors duration-500 ${
                  activeTab === 'happyHour'
                    ? 'bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/65 to-transparent'
                    : 'bg-gradient-to-b from-brand-beige via-brand-beige/65 to-transparent'
                }`}
              />
            </header>

            {/* MAIN CONTAINER (Scrollable) */}
            <main 
              className={`flex-1 scrollbar-hide transition-colors duration-500 ${
                activeTab === 'sommelier' 
                  ? 'overflow-hidden flex flex-col pt-2' 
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
                    />
                  )}

                  {activeTab === 'cocktails' && (
                    <CocktailsTab 
                      currentLanguage={currentLanguage} 
                      expandedFoodId={expandedFoodId}
                      onExpandFood={setExpandedFoodId}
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
