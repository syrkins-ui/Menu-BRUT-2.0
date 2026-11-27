import fs from 'fs';
import path from 'path';
import { Wine, Food } from '../src/types';
import { WINES_DATA, FOOD_DATA } from '../src/data';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'menu_store.json');

export interface MenuStoreData {
  wines: Wine[];
  foods: Food[];
  updatedAt: number;
}

let inMemoryStore: MenuStoreData | null = null;

function ensureDataDirExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function mergeWithDefaults(saved: { wines?: any[]; foods?: any[]; updatedAt?: number }): MenuStoreData {
  const savedWines = Array.isArray(saved.wines) ? saved.wines : [];
  const savedFoods = Array.isArray(saved.foods) ? saved.foods : [];

  // Merge wines: keep user-modified fields (price, glassPrice, hidden, isSoloHoy) while ensuring all default items exist
  const mergedWines: Wine[] = WINES_DATA.map((defaultWine) => {
    const matched = savedWines.find((w: any) => w.id === defaultWine.id);
    if (!matched) return defaultWine;
    
    let resolvedGlassPrice = defaultWine.glassPrice;
    if (Object.prototype.hasOwnProperty.call(matched, 'glassPrice')) {
      resolvedGlassPrice = matched.glassPrice ? Number(matched.glassPrice) : undefined;
    }

    const wineObj: Wine = {
      ...defaultWine,
      ...matched,
      // Ensure essential fields and updated canonical names are respected
      name: defaultWine.name,
      category: matched.category || defaultWine.category,
      price: matched.price !== undefined ? Number(matched.price) : defaultWine.price,
      glassPrice: resolvedGlassPrice,
      hidden: matched.hidden !== undefined ? Boolean(matched.hidden) : (matched.disabled !== undefined ? Boolean(matched.disabled) : Boolean(defaultWine.hidden)),
      disabled: matched.disabled !== undefined ? Boolean(matched.disabled) : (matched.hidden !== undefined ? Boolean(matched.hidden) : Boolean((defaultWine as any).disabled || defaultWine.hidden)),
      isSoloHoy: matched.isSoloHoy !== undefined ? Boolean(matched.isSoloHoy) : Boolean(defaultWine.isSoloHoy),
      isGold: matched.isGold !== undefined ? Boolean(matched.isGold) : Boolean(defaultWine.isGold),
      badgeText: matched.badgeText !== undefined ? matched.badgeText : defaultWine.badgeText,
      imageUrl: matched.imageUrl || defaultWine.imageUrl,
    };

    if (resolvedGlassPrice === undefined) {
      delete wineObj.glassPrice;
    }

    return wineObj;
  });

  const retiredWineIds = ['vinalba-malbec', 'antro-burbujas'];

  // Also include any custom wines that might have been added
  for (const sw of savedWines) {
    if (!retiredWineIds.includes(sw.id) && !mergedWines.some((w) => w.id === sw.id)) {
      mergedWines.push(sw);
    }
  }

  // Merge foods: keep user-modified fields (price, hidden, imageUrl)
  const mergedFoods: Food[] = FOOD_DATA.map((defaultFood) => {
    const matched = savedFoods.find((f: any) => f.id === defaultFood.id);
    if (!matched) return defaultFood;
    return {
      ...defaultFood,
      ...matched,
      price: matched.price !== undefined ? matched.price : defaultFood.price,
      hidden: matched.hidden !== undefined ? Boolean(matched.hidden) : (matched.disabled !== undefined ? Boolean(matched.disabled) : Boolean(defaultFood.hidden)),
      disabled: matched.disabled !== undefined ? Boolean(matched.disabled) : (matched.hidden !== undefined ? Boolean(matched.hidden) : Boolean((defaultFood as any).disabled || defaultFood.hidden)),
      isGold: matched.isGold !== undefined ? Boolean(matched.isGold) : Boolean(defaultFood.isGold),
      isBrunch: matched.isBrunch !== undefined ? Boolean(matched.isBrunch) : Boolean(defaultFood.isBrunch),
      badgeText: matched.badgeText !== undefined ? matched.badgeText : defaultFood.badgeText,
      imageUrl: matched.imageUrl || defaultFood.imageUrl,
      ingredients: matched.ingredients || defaultFood.ingredients,
      pairingDrinkIds: matched.pairingDrinkIds || defaultFood.pairingDrinkIds,
    };
  });

  const retiredFoodIds = ['croque-madame', 'syrkins-spritz-con-queso-azul'];
  for (const sf of savedFoods) {
    if (!retiredFoodIds.includes(sf.id) && !mergedFoods.some((f) => f.id === sf.id)) {
      mergedFoods.push(sf);
    }
  }

  // Ensure retired items like croque-madame and syrkins-spritz-con-queso-azul are never restored
  const finalFoods = mergedFoods.filter((f) => !retiredFoodIds.includes(f.id));

  return {
    wines: mergedWines,
    foods: finalFoods,
    updatedAt: saved.updatedAt || Date.now(),
  };
}

export function getMenuStore(): MenuStoreData {
  if (inMemoryStore) {
    return inMemoryStore;
  }

  ensureDataDirExists();

  if (fs.existsSync(STORE_PATH)) {
    try {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      inMemoryStore = mergeWithDefaults(parsed);
      return inMemoryStore;
    } catch (err) {
      console.error('Failed to parse menu_store.json, resetting to defaults:', err);
    }
  }

  // First time initialization
  inMemoryStore = {
    wines: WINES_DATA,
    foods: FOOD_DATA,
    updatedAt: Date.now(),
  };

  saveMenuStore(inMemoryStore);
  return inMemoryStore;
}

export function saveMenuStore(data: MenuStoreData): void {
  try {
    ensureDataDirExists();
    inMemoryStore = {
      ...data,
      updatedAt: Date.now(),
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(inMemoryStore, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing menu_store.json:', err);
  }
}

export function updateWineInStore(id: string, updates: Partial<Wine>): Wine | null {
  const current = getMenuStore();
  const index = current.wines.findIndex((w) => w.id === id);
  if (index === -1) {
    return null;
  }

  const updatedWine: Wine = {
    ...current.wines[index],
    ...updates,
  };

  if (updates.hidden !== undefined && updates.disabled === undefined) {
    updatedWine.disabled = updates.hidden;
  }
  if (updates.disabled !== undefined && updates.hidden === undefined) {
    updatedWine.hidden = updates.disabled;
  }

  if ('glassPrice' in updates && (!updates.glassPrice || updates.glassPrice === null)) {
    delete updatedWine.glassPrice;
  }

  current.wines[index] = updatedWine;
  saveMenuStore(current);
  return updatedWine;
}

export function updateFoodInStore(id: string, updates: Partial<Food>): Food | null {
  const current = getMenuStore();
  const index = current.foods.findIndex((f) => f.id === id);
  if (index === -1) {
    return null;
  }

  const updatedFood: Food = {
    ...current.foods[index],
    ...updates,
  };

  if (updates.hidden !== undefined && updates.disabled === undefined) {
    updatedFood.disabled = updates.hidden;
  }
  if (updates.disabled !== undefined && updates.hidden === undefined) {
    updatedFood.hidden = updates.disabled;
  }

  current.foods[index] = updatedFood;
  saveMenuStore(current);
  return updatedFood;
}

export function resetMenuStore(): MenuStoreData {
  const resetData: MenuStoreData = {
    wines: WINES_DATA,
    foods: FOOD_DATA,
    updatedAt: Date.now(),
  };
  saveMenuStore(resetData);
  return resetData;
}

export function saveUploadedImage(foodId: string, base64Data: string): string {
  // Extract mime and raw base64
  const matches = base64Data.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
  let ext = 'jpg';
  let buffer: Buffer;

  if (matches) {
    ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
    buffer = Buffer.from(matches[2], 'base64');
  } else {
    // raw base64
    buffer = Buffer.from(base64Data, 'base64');
  }

  const filename = `food-${foodId}-${Date.now()}.${ext}`;
  const rootImagesDir = path.join(process.cwd(), 'images', 'food');

  if (!fs.existsSync(rootImagesDir)) {
    fs.mkdirSync(rootImagesDir, { recursive: true });
  }

  const targetPathRoot = path.join(rootImagesDir, filename);
  fs.writeFileSync(targetPathRoot, buffer);

  const publicUrl = `/images/food/${filename}`;

  // Update in store
  updateFoodInStore(foodId, { imageUrl: publicUrl });

  return publicUrl;
}

export function saveUploadedWineImage(wineId: string, base64Data: string): string {
  // Extract mime and raw base64
  const matches = base64Data.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
  let ext = 'png';
  let buffer: Buffer;

  if (matches) {
    ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
    buffer = Buffer.from(matches[2], 'base64');
  } else {
    // raw base64
    buffer = Buffer.from(base64Data, 'base64');
  }

  const filename = `wine-${wineId}-${Date.now()}.${ext}`;
  const winesDir = path.join(process.cwd(), 'images', 'wines');

  if (!fs.existsSync(winesDir)) {
    fs.mkdirSync(winesDir, { recursive: true });
  }

  const targetPathWines = path.join(winesDir, filename);
  fs.writeFileSync(targetPathWines, buffer);

  const publicUrl = `/images/wines/${filename}`;

  // Update in store
  updateWineInStore(wineId, { imageUrl: publicUrl });

  return publicUrl;
}
