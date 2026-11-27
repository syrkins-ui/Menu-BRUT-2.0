// Utility to reliably resolve wine bottle image URLs for BRUT bar

export const BOTTLE_IMAGES_MAP: Record<string, string> = {
  'Margarita Para Los Chanchos': '/images/wines/Margarita Para Los Chanchos.png',
  'Margarita Para\nLos Chanchos': '/images/wines/Margarita Para Los Chanchos.png',
  'Breva Petit Verdot Blanc de Noir Alpamanta': '/images/wines/alpamanta breva pet nat blanco.png',
  'Breva Criolla Grande Alpamanta': '/images/wines/alpamanta breva pet nat rojo.png',
  'Il Pazzo Moscato Giallo': '/images/wines/Il Pazzo Moscato Giallo.png',
  'Moscato Giallo Il Pazzo': '/images/wines/Il Pazzo Moscato Giallo.png',
  'Castel Conegliano Glera': '/images/wines/Glera.png',
  'Castel Conegliano Pinot Rosé Nature': '/images/wines/Castel Conegliano Pinot Rosé Nature.png',
  'Moscato Giallo Nature Prima Prova': '/images/wines/Moscato Prima Prova.png',
  'Prima Prova': '/images/wines/Moscato Prima Prova.png',
  'Moscato Prima Prova': '/images/wines/Moscato Prima Prova.png',
  'Prima Prova Moscato Giallo Nature': '/images/wines/Moscato Prima Prova.png',
  'Prima Prova\nMoscato Giallo Nature': '/images/wines/Moscato Prima Prova.png',
  'Prima Prova Nature': '/images/wines/Moscato Prima Prova.png',
  'Veuve Clicquot Yellow Label Brut': '/images/wines/Veuve Clicquot Yellow Label Brut.png',
  'Terpenica': '/images/wines/Terpenica Sativa.png',
  'Terpénica Sparkling': '/images/wines/Terpenica Sativa.png',
  'Nieto Senetiner Brut 0%': '/images/wines/Nieto Senetiner 0%.png',
  'Nieto Senetiner Chardonnay 0%': '/images/wines/Nieto-Zero-Chardonnay.png',
  'Nieto Senetiner Malbec - Pinot Noir 0%': '/images/wines/Nieto-Zero-MALBEC-PINOR-NOIR.png',
  'DV Catena Malbec - Malbec': '/images/wines/DV Catena Malbec.png',
  'DV Catena\nMalbec - Malbec': '/images/wines/DV Catena Malbec.png',
  'Malamado Malbec': '/images/wines/Malamado Malbec.png',
  'Malamado\nMalbec': '/images/wines/Malamado Malbec.png',
  'Salentein Blanc de Blancs': '/images/wines/Salentein Blanc de Blancs.png',
  'Salentein\nBlanc de Blancs': '/images/wines/Salentein Blanc de Blancs.png',
  'Salentein Cuvée Excepcionnelle Blanc de Blancs': '/images/wines/Salentein Blanc de Blancs.png',
  'Salentein Cuvée Excepcionnelle\nBlanc de Blancs': '/images/wines/Salentein Blanc de Blancs.png',
  'Salentein Extra Brut': '/images/wines/Salentein Extra Brut.png',
  'Salentein\nExtra Brut': '/images/wines/Salentein Extra Brut.png',
  'Salentein Cuvée Excepcionnelle Extra Brut': '/images/wines/Salentein Extra Brut.png',
  'Salentein Cuvée Excepcionnelle\nExtra Brut': '/images/wines/Salentein Extra Brut.png',
  'Salentein Cuvée Excepcionnelle Extra Brut · Magnum 1.5L': '/images/wines/Salentein Extra Brut.png',
  'Salentein Cuvée Excepcionnelle\nExtra Brut · Magnum 1.5L': '/images/wines/Salentein Extra Brut.png',
  'Salentein Cuvée Excepcionnelle Extra Brut Magnum': '/images/wines/Salentein Extra Brut.png',
  'Salentein Cuvée Excepcionnelle\nExtra Brut Magnum': '/images/wines/Salentein Extra Brut.png',
  'Salentein Extra Brut Magnum': '/images/wines/Salentein Extra Brut.png',
  'Salentein Brut Nature': '/images/wines/Salentein Brut Nature.png',
  'Salentein\nBrut Nature': '/images/wines/Salentein Brut Nature.png',
  'Salentein Cuvée Excepcionnelle Brut Nature': '/images/wines/Salentein Brut Nature.png',
  'Salentein Cuvée Excepcionnelle\nBrut Nature': '/images/wines/Salentein Brut Nature.png',
  'Salentein Doux': '/images/wines/Salentein Doux.png',
  'Salentein\nDoux': '/images/wines/Salentein Doux.png',
  'Salentein Cuvée Excepcionnelle Doux': '/images/wines/Salentein Doux.png',
  'Salentein Cuvée Excepcionnelle\nDoux': '/images/wines/Salentein Doux.png',
  'Cruzat Premier Extra Brut': '/images/wines/Cruzat Extra Brut.png',
  'Cruzat Premier Rosé Extra Brut': '/images/wines/Cruzat Rose.png',
  'Cruzat Premier Nature': '/images/wines/Cruzat Nature.png',
  'Cruzat Ice': '/images/wines/Cruzat Ice.png',
  'Cruzat Naranjo': '/images/wines/Cruzat Naranjo.png',
  'Chandon Extra Brut': '/images/wines/Chandon Extra Brut 750.png',
  'Cordero con Piel de Lobo Extra Brut': '/images/wines/Cordero con Piel de Lobo Extra Brut.png',
  'Cordero con Piel de Lobo Demi Sec': '/images/wines/Cordero Con Piel Del Lobo Demi-sec.webp',
  'Matias Riccitelli Kung Fu Pet-Nat': '/images/wines/KungFu Pet Nat.png',
  'Le Petit Voyage Pet-Nat': '/images/wines/Le Petit Voyage Pet-Nat.png',
  'Antro Burbujas': '/images/wines/Antro Burbujas.png',
  'Piedras Brut': '/images/wines/Piedras Brut.png',
  'Piedras 202 Brut': '/images/wines/Piedras Brut.png',
  'Piedras 202\nBrut': '/images/wines/Piedras Brut.png',
  'Piedras Extra Brut': '/images/wines/Piedras Extra Brut.png',
  'Piedras 202 Extra Brut': '/images/wines/Piedras Extra Brut.png',
  'Piedras 202\nExtra Brut': '/images/wines/Piedras Extra Brut.png',
  'Piedras Rose': '/images/wines/Piedras Rose.png',
  'Piedras Rosé': '/images/wines/Piedras Rose.png',
  'Piedras 202 Rose': '/images/wines/Piedras Rose.png',
  'Piedras 202 Rosé': '/images/wines/Piedras Rose.png',
  'Piedras 202 Rosado Dulce': '/images/wines/Piedras Rose.png',
  'Piedras 202\nRosado Dulce': '/images/wines/Piedras Rose.png',
  'Piedras Demi Sec': '/images/wines/Piedras Demi Sec.png',
  'Piedras 202 Demi Sec': '/images/wines/Piedras Demi Sec.png',
  'Piedras 202\nDemi Sec': '/images/wines/Piedras Demi Sec.png',
  'Terpénica Indica': '/images/wines/Terpenica Indica.png',
  'Terpenica Indica': '/images/wines/Terpenica Indica.png',
  'Alyda Van Salentein': '/images/wines/Alyda Brut Nature.png',
  'Alyda Van Salentein Brut Nature': '/images/wines/Alyda Brut Nature.png',
  'Alyda Van Salentein Cuvée Prestige Brut Nature': '/images/wines/Alyda Brut Nature.png'
};

export function formatImageUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('/')) {
    return url.split('/').map((segment) => encodeURIComponent(segment)).join('/');
  }
  return encodeURI(url);
}

export function getWineBottleImageUrl(wine: { name: string; imageUrl?: string }): string {
  if (wine.imageUrl && wine.imageUrl.trim().length > 0) {
    return formatImageUrl(wine.imageUrl);
  }
  const cleanName = (wine.name || '').replace(/\n/g, ' ').trim();
  const matched = BOTTLE_IMAGES_MAP[cleanName] || BOTTLE_IMAGES_MAP[wine.name] || '';
  return formatImageUrl(matched);
}
