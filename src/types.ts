export type Language = 'ES' | 'PT' | 'EN' | 'RU';

export interface WineStats {
  acidity: number; // 1 to 5
  sugar: number;   // 0 to 5
  body: number;    // 0 to 5 (Cuerpo & Burbujas / Тело & Перляж)
  perlage?: number; // legacy optional field
}

export interface Wine {
  id: string;
  name: string;
  category: 'clasico' | 'petnat' | 'sinAlcohol' | 'autor' | 'tinto';
  style: string | Record<Language, string>; // e.g. "Pet-Nat" or localized object
  color: string; // Hex color for the glass filling
  price?: number; // in ARS (bottle price)
  glassPrice?: number; // in ARS (optional glass price)
  isWelcomeDrink?: boolean; // if true, it's a welcome drink
  hidden?: boolean; // if true, hidden from the menu
  disabled?: boolean; // if true, disabled in admin panel / cellar
  isComingSoon?: boolean; // if true, price is displayed as "Próximamente" / "Coming soon"
  isSoloHoy?: boolean; // if true, special golden highlight "¡Sólo hoy!" for glass service
  isGold?: boolean; // if true, subtle golden border highlight
  isGreen?: boolean; // if true, subtle light green border highlight
  badgeText?: Record<Language, string> | string; // e.g. custom badge like "В субботу" / "El sábado"
  tags: string[]; // e.g. ["#Frutado", "#Pet-Nat"]
  descriptions: Record<Language, string>;
  stats: WineStats;
  region: Record<Language, string>;
  regionDescription: Record<Language, string>;
  highlightedRegion?: 'mendoza' | 'patagonia' | 'salta' | 'buenos_aires' | 'none';
  pairingFoodId: string;
  imageUrl?: string;
}

export function getWineStyle(wine: Wine, lang: Language = 'ES'): string {
  let styleStr = '';
  if (typeof wine.style === 'string') {
    styleStr = wine.style;
  } else if (wine.style) {
    styleStr = wine.style[lang] || wine.style.ES || '';
  }
  return styleStr.replace(/\s*\([^)]*\)/g, '').trim();
}

export function getWineBadge(wine: Wine, lang: Language = 'ES'): string | undefined {
  if (!wine.badgeText) return undefined;
  if (typeof wine.badgeText === 'string') return wine.badgeText;
  return wine.badgeText[lang] || wine.badgeText.ES || '';
}

export interface Food {
  id: string;
  name: Record<Language, string> | string;
  descriptions: Record<Language, string>;
  description?: Record<Language, string> | string;
  price: number;
  oldPrice?: number;
  badgeText?: Record<Language, string> | string;
  hidden?: boolean;
  disabled?: boolean;
  type?: 'food' | 'cocktail';
  isDessert?: boolean;
  isBrunch?: boolean;
  isGold?: boolean;
  isSinAlcohol?: boolean;
  isSpirit?: boolean;
  imageUrl?: string;
  ingredients?: Record<Language, string[]>;
  pairingDrinkIds?: string[];
}

export interface Message {
  id?: string;
  sender?: 'user' | 'bot';
  role?: 'user' | 'model' | 'system';
  parts?: string;
  text?: string;
  timestamp: string | Date;
}

export interface TranslationStrings {
  brandName: string;
  brandTagline: string;
  tabs: {
    vinos: string;
    cocktails: string;
    comida: string;
    sommelier: string;
  };
  filters: {
    all: string;
    tinto?: string;
    clasico: string;
    petnat: string;
    autor: string;
    rose: string;
    sinAlcohol: string;
  };
  wineDetail: {
    acidity: string;
    sugar: string;
    body: string;
    terroir: string;
    pairing: string;
    idealPairing: string;
    back: string;
  };
  foodTitle: string;
  foodSubtitle: string;
  sommelier: {
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    send: string;
    thinking: string;
    suggestionAlert: string;
  };
}
