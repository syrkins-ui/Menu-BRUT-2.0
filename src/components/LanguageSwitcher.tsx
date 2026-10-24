import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { ChevronDown, Check, Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const LANGUAGES: { code: Language; label: string; nativeName: string }[] = [
  { code: 'ES', label: 'ES', nativeName: 'Español' },
  { code: 'PT', label: 'PT', nativeName: 'Português' },
  { code: 'EN', label: 'EN', nativeName: 'English' },
  { code: 'RU', label: 'RU', nativeName: 'Русский' },
];

export default function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const activeLang = LANGUAGES.find((l) => l.code === currentLanguage) || LANGUAGES[0];

  return (
    <div className="relative select-none" ref={dropdownRef} id="language-switcher-container">
      {/* Trigger: only shows the currently active language by default */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex items-center space-x-1.5 bg-white/90 hover:bg-white active:bg-neutral-100 text-brand-charcoal text-xs font-bold tracking-wider px-2.5 py-1.5 rounded-full border border-brand-charcoal/15 shadow-xs transition-all duration-200 cursor-pointer"
        id="language-switcher-trigger"
      >
        <Globe className="w-3.5 h-3.5 text-brand-charcoal/60" />
        <span className="font-sans font-extrabold">{activeLang.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-brand-charcoal/60 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-brand-red' : ''
          }`}
        />
      </button>

      {/* Dropdown list */}
      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 top-full mt-1.5 w-36 bg-white rounded-xl border border-brand-charcoal/10 shadow-lg py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-md"
          id="language-dropdown-menu"
        >
          {LANGUAGES.map(({ code, label, nativeName }) => {
            const isSelected = currentLanguage === code;
            return (
              <button
                key={code}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onLanguageChange(code);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-brand-charcoal/5 font-bold text-brand-charcoal'
                    : 'text-brand-charcoal/70 hover:bg-black/5 hover:text-brand-charcoal'
                }`}
                id={`lang-option-${code.toLowerCase()}`}
              >
                <div className="flex items-center space-x-2">
                  <span className="font-sans font-extrabold text-[11px] w-6">{label}</span>
                  <span className="font-sans text-[11px] text-brand-charcoal/80">{nativeName}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-brand-red shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
