import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { Wine, Food } from '../types';
import { WINES_DATA, FOOD_DATA } from '../data';
import {
  auth,
  db,
  googleProvider,
  BOOTSTRAP_ADMIN_EMAIL,
  OperationType,
  handleFirestoreError,
  buildWineFirestorePayload,
  buildFoodFirestorePayload,
} from '../firebase';

interface MenuContextType {
  wines: Wine[];
  foods: Food[];
  updateWine: (idOrWine: string | Wine, updates?: Partial<Wine>) => Promise<void>;
  updateFood: (idOrFood: string | Food, updates?: Partial<Food>) => Promise<void>;
  uploadFoodImage: (foodId: string, imageData: string) => Promise<string | null>;
  uploadWineImage: (wineId: string, imageData: string) => Promise<string | null>;
  resetToDefault: () => Promise<void>;
  syncStatus: 'synced' | 'saving' | 'error';
  lastSyncedAt: number | null;
  firebaseUser: User | null;
  isAuthReady: boolean;
  isAdmin: boolean;
  firestoreHasData: boolean;
  signInAdmin: () => Promise<boolean>;
  signOutAdmin: () => Promise<void>;
  syncAllToFirebase: () => Promise<boolean>;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

const STORAGE_KEY_WINES = 'brut_bar_wines_v25';
const STORAGE_KEY_FOODS = 'brut_bar_foods_v25';
const STORAGE_KEY_UPDATED = 'brut_bar_menu_updated_v25';

function sanitizeFood(food: Food): Food {
  const sanitizeStr = (str?: string) => {
    if (!str) return str;
    return str
      .replace(/Croissants/gi, 'Medialunas')
      .replace(/Croissant/gi, 'Medialuna')
      .replace(/Круассаны/gi, 'Медиалуны')
      .replace(/Круассан/gi, 'Медиалуна');
  };

  const sanitizeObj = (obj?: Record<string, string>) => {
    if (!obj) return obj;
    const res: Record<string, string> = {};
    for (const [k, v] of Object.entries(obj)) {
      res[k] = sanitizeStr(v) || v;
    }
    return res;
  };

  return {
    ...food,
    name:
      typeof food.name === 'string'
        ? sanitizeStr(food.name) || food.name
        : (sanitizeObj(food.name as Record<string, string>) as any),
    descriptions:
      (sanitizeObj(food.descriptions as Record<string, string>) as any) ||
      food.descriptions,
  };
}

function mergeWineWithFirestoreDoc(defaultWine: Wine, docData: Record<string, any>): Wine {
  const merged: Wine = {
    ...defaultWine,
    hidden: Boolean(docData.hidden),
    disabled: Boolean(docData.hidden),
    isSoloHoy: Boolean(docData.isSoloHoy),
    isGold: Boolean(docData.isGold),
  };

  if (docData.price === null) {
    delete merged.price;
  } else if (typeof docData.price === 'number') {
    merged.price = docData.price;
  }

  if (docData.glassPrice === null) {
    delete merged.glassPrice;
  } else if (typeof docData.glassPrice === 'number' && docData.glassPrice > 0) {
    merged.glassPrice = docData.glassPrice;
  } else if (docData.glassPrice === 0) {
    delete merged.glassPrice;
  }

  if (typeof docData.imageUrl === 'string' && docData.imageUrl.trim().length > 0) {
    merged.imageUrl = docData.imageUrl;
  }

  if (docData.badgeText === null) {
    delete merged.badgeText;
  } else if (docData.badgeText && typeof docData.badgeText === 'object') {
    merged.badgeText = docData.badgeText;
  }

  return merged;
}

function mergeFoodWithFirestoreDoc(defaultFood: Food, docData: Record<string, any>): Food {
  const merged: Food = {
    ...defaultFood,
    price: typeof docData.price === 'number' ? docData.price : defaultFood.price,
    hidden: Boolean(docData.hidden),
    disabled: Boolean(docData.hidden),
    isGold: Boolean(docData.isGold),
  };

  if (typeof docData.imageUrl === 'string' && docData.imageUrl.trim().length > 0) {
    merged.imageUrl = docData.imageUrl;
  }

  if (docData.badgeText === null) {
    delete merged.badgeText;
  } else if (docData.badgeText && typeof docData.badgeText === 'object') {
    merged.badgeText = docData.badgeText;
  }

  return sanitizeFood(merged);
}

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [syncStatus, setSyncStatus] = useState<'synced' | 'saving' | 'error'>('synced');
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_UPDATED);
      return saved ? parseInt(saved, 10) : null;
    } catch {
      return null;
    }
  });

  // Firebase Auth & Admin state
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [firestoreWinesCount, setFirestoreWinesCount] = useState<number | null>(null);
  const [firestoreFoodsCount, setFirestoreFoodsCount] = useState<number | null>(null);
  const hasAutoSeededRef = useRef(false);

  const firestoreHasData =
    (firestoreWinesCount !== null && firestoreWinesCount > 0) ||
    (firestoreFoodsCount !== null && firestoreFoodsCount > 0);

  // Initial state loads instantly from cache or synced defaults
  const [wines, setWines] = useState<Wine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WINES);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return WINES_DATA;
  });

  const [foods, setFoods] = useState<Food[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FOODS);
      if (saved) {
        const parsed: Food[] = JSON.parse(saved);
        return FOOD_DATA.map((defaultItem) => {
          const matched = parsed.find((p) => p.id === defaultItem.id);
          if (!matched) return sanitizeFood(defaultItem);
          return sanitizeFood({
            ...defaultItem,
            ...matched,
            name: defaultItem.name,
            isBrunch: defaultItem.isBrunch,
            ingredients: matched.ingredients || defaultItem.ingredients,
            pairingDrinkIds: matched.pairingDrinkIds || defaultItem.pairingDrinkIds,
            imageUrl: matched.imageUrl || defaultItem.imageUrl,
          });
        });
      }
    } catch {
      // fallback
    }
    return FOOD_DATA.map(sanitizeFood);
  });

  const winesRef = useRef<Wine[]>(wines);
  const foodsRef = useRef<Food[]>(foods);
  useEffect(() => {
    winesRef.current = wines;
  }, [wines]);
  useEffect(() => {
    foodsRef.current = foods;
  }, [foods]);

  // Save to localStorage safely
  const persistLocally = useCallback((newWines: Wine[], newFoods: Food[], updatedAt?: number) => {
    try {
      localStorage.setItem(STORAGE_KEY_WINES, JSON.stringify(newWines));
      localStorage.setItem(STORAGE_KEY_FOODS, JSON.stringify(newFoods));
      if (updatedAt) {
        localStorage.setItem(STORAGE_KEY_UPDATED, updatedAt.toString());
      }
    } catch (e) {
      console.warn('LocalStorage save failed (quota or disabled):', e);
    }
  }, []);

  // Track Firebase Auth state & resolve admin permissions
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setIsAdmin(false);
        setIsAuthReady(true);
        return;
      }

      const emailLower = (user.email || '').toLowerCase();
      if (user.emailVerified && emailLower === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAdmin(true);
        setIsAuthReady(true);
        return;
      }

      if (user.emailVerified) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', user.uid));
          setIsAdmin(adminSnap.exists());
        } catch (err) {
          console.warn('Admin role lookup notice:', err);
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }

      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  // Real-time Firestore subscriptions for public menu catalog (wines + foods)
  useEffect(() => {
    const winesQuery = query(collection(db, 'wines'), where('isPublic', '==', true));
    const foodsQuery = query(collection(db, 'foods'), where('isPublic', '==', true));

    const unsubWines = onSnapshot(
      winesQuery,
      (snapshot) => {
        setFirestoreWinesCount(snapshot.size);
        if (snapshot.empty) {
          return;
        }
        const docMap = new Map<string, Record<string, any>>();
        snapshot.forEach((docSnap) => {
          docMap.set(docSnap.id, docSnap.data());
        });

        const mergedWines = WINES_DATA.map((defaultWine) => {
          const remote = docMap.get(defaultWine.id);
          return remote ? mergeWineWithFirestoreDoc(defaultWine, remote) : defaultWine;
        });

        const now = Date.now();
        setWines(mergedWines);
        setLastSyncedAt(now);
        setSyncStatus('synced');
        persistLocally(mergedWines, foodsRef.current, now);
      },
      (error) => {
        setSyncStatus('error');
        try {
          handleFirestoreError(error, OperationType.LIST, 'wines');
        } catch {
          // Logged with full structured context by handleFirestoreError; keep cached menu usable for guests
        }
      }
    );

    const unsubFoods = onSnapshot(
      foodsQuery,
      (snapshot) => {
        setFirestoreFoodsCount(snapshot.size);
        if (snapshot.empty) {
          return;
        }
        const docMap = new Map<string, Record<string, any>>();
        snapshot.forEach((docSnap) => {
          docMap.set(docSnap.id, docSnap.data());
        });

        const mergedFoods = FOOD_DATA.map((defaultFood) => {
          const remote = docMap.get(defaultFood.id);
          return remote ? mergeFoodWithFirestoreDoc(defaultFood, remote) : sanitizeFood(defaultFood);
        });

        const now = Date.now();
        setFoods(mergedFoods);
        setLastSyncedAt(now);
        setSyncStatus('synced');
        persistLocally(winesRef.current, mergedFoods, now);
      },
      (error) => {
        setSyncStatus('error');
        try {
          handleFirestoreError(error, OperationType.LIST, 'foods');
        } catch {
          // Logged with full structured context by handleFirestoreError; keep cached menu usable for guests
        }
      }
    );

    return () => {
      unsubWines();
      unsubFoods();
    };
  }, [persistLocally]);

  // Push complete current menu snapshot to Firestore (used for initial seed & manual cloud sync)
  const syncAllToFirebase = useCallback(async (): Promise<boolean> => {
    const user = auth.currentUser;
    if (!user || !isAdmin) {
      return false;
    }

    setSyncStatus('saving');
    try {
      const batch = writeBatch(db);
      for (const wine of winesRef.current) {
        const payload = buildWineFirestorePayload(wine, user.uid);
        batch.set(doc(db, 'wines', wine.id), payload);
      }
      for (const food of foodsRef.current) {
        const payload = buildFoodFirestorePayload(food, user.uid);
        batch.set(doc(db, 'foods', food.id), payload);
      }
      await batch.commit();
      const now = Date.now();
      setLastSyncedAt(now);
      setSyncStatus('synced');
      persistLocally(winesRef.current, foodsRef.current, now);
      return true;
    } catch (error) {
      setSyncStatus('error');
      try {
        handleFirestoreError(error, OperationType.WRITE, 'wines+foods');
      } catch {
        return false;
      }
    }
  }, [isAdmin, persistLocally]);

  // Automatically seed Firestore on first verified admin sign-in when cloud DB is empty
  useEffect(() => {
    if (
      isAuthReady &&
      isAdmin &&
      !hasAutoSeededRef.current &&
      firestoreWinesCount === 0 &&
      firestoreFoodsCount === 0
    ) {
      hasAutoSeededRef.current = true;
      syncAllToFirebase();
    }
  }, [isAuthReady, isAdmin, firestoreWinesCount, firestoreFoodsCount, syncAllToFirebase]);

  const signInAdmin = useCallback(async (): Promise<boolean> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      if (!user) return false;
      const emailLower = (user.email || '').toLowerCase();
      if (user.emailVerified && emailLower === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAdmin(true);
        return true;
      }
      if (user.emailVerified) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', user.uid));
          const allowed = adminSnap.exists();
          setIsAdmin(allowed);
          return allowed;
        } catch {
          setIsAdmin(false);
          return false;
        }
      }
      setIsAdmin(false);
      return false;
    } catch (err) {
      console.warn('Google sign-in cancelled or failed:', err);
      return false;
    }
  }, []);

  const signOutAdmin = useCallback(async (): Promise<void> => {
    try {
      await signOut(auth);
      setIsAdmin(false);
    } catch (err) {
      console.warn('Sign out error:', err);
    }
  }, []);

  // Update wine optimistically, persist permanently to Firestore, and mirror to Express server
  const updateWine = async (idOrWine: string | Wine, updates?: Partial<Wine>) => {
    const wineId = typeof idOrWine === 'string' ? idOrWine : idOrWine.id;
    const finalUpdates = typeof idOrWine === 'string' ? updates || {} : idOrWine;

    const sanitizedUpdates = { ...finalUpdates };
    if (
      'glassPrice' in finalUpdates &&
      (finalUpdates.glassPrice === undefined || finalUpdates.glassPrice === null)
    ) {
      sanitizedUpdates.glassPrice = null as any;
    }

    let nextWineSnapshot: Wine | null = null;
    const updatedWinesList = winesRef.current.map((w) => {
      if (w.id === wineId) {
        const nextWine: Wine = { ...w, ...finalUpdates };
        if (
          'glassPrice' in finalUpdates &&
          (!finalUpdates.glassPrice || finalUpdates.glassPrice === null)
        ) {
          delete nextWine.glassPrice;
        }
        if ('hidden' in finalUpdates) {
          nextWine.disabled = Boolean(finalUpdates.hidden);
        }
        if ('isSoloHoy' in finalUpdates && !finalUpdates.isSoloHoy && !nextWine.isGold) {
          delete nextWine.badgeText;
        }
        nextWineSnapshot = nextWine;
        return nextWine;
      }
      return w;
    });

    setWines(updatedWinesList);
    persistLocally(updatedWinesList, foodsRef.current);

    setSyncStatus('saving');

    // 1. Primary permanent storage: Firebase Firestore (requires verified admin sign-in)
    if (isAdmin && auth.currentUser && nextWineSnapshot) {
      const winePath = `wines/${wineId}`;
      try {
        const payload = buildWineFirestorePayload(nextWineSnapshot, auth.currentUser.uid);
        await setDoc(doc(db, 'wines', wineId), payload);
        const now = Date.now();
        setLastSyncedAt(now);
        setSyncStatus('synced');
      } catch (error) {
        setSyncStatus('error');
        try {
          handleFirestoreError(error, OperationType.WRITE, winePath);
        } catch {
          // Structured error logged
        }
      }
    }

    // 2. Mirror to local Express server store (keeps server-side sommelier & SSE in sync)
    try {
      const res = await fetch('/api/menu/wine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: wineId, updates: sanitizedUpdates }),
      });
      if (res.ok && (!isAdmin || !auth.currentUser)) {
        const resData = await res.json();
        if (resData.updatedAt) {
          setLastSyncedAt(resData.updatedAt);
        }
        setSyncStatus('synced');
      }
    } catch (err) {
      if (!isAdmin || !auth.currentUser) {
        console.warn('Notice: Error saving wine update to server:', err);
        setSyncStatus('error');
      }
    }
  };

  // Update food optimistically, persist permanently to Firestore, and mirror to Express server
  const updateFood = async (idOrFood: string | Food, updates?: Partial<Food>) => {
    const foodId = typeof idOrFood === 'string' ? idOrFood : idOrFood.id;
    const finalUpdates = typeof idOrFood === 'string' ? updates || {} : idOrFood;

    let nextFoodSnapshot: Food | null = null;
    const updatedFoodsList = foodsRef.current.map((f) => {
      if (f.id === foodId) {
        const nextFood: Food = { ...f, ...finalUpdates };
        if ('hidden' in finalUpdates) {
          nextFood.disabled = Boolean(finalUpdates.hidden);
        }
        nextFoodSnapshot = nextFood;
        return nextFood;
      }
      return f;
    });

    setFoods(updatedFoodsList);
    persistLocally(winesRef.current, updatedFoodsList);

    setSyncStatus('saving');

    // 1. Primary permanent storage: Firebase Firestore
    if (isAdmin && auth.currentUser && nextFoodSnapshot) {
      const foodPath = `foods/${foodId}`;
      try {
        const payload = buildFoodFirestorePayload(nextFoodSnapshot, auth.currentUser.uid);
        await setDoc(doc(db, 'foods', foodId), payload);
        const now = Date.now();
        setLastSyncedAt(now);
        setSyncStatus('synced');
      } catch (error) {
        setSyncStatus('error');
        try {
          handleFirestoreError(error, OperationType.WRITE, foodPath);
        } catch {
          // Structured error logged
        }
      }
    }

    // 2. Mirror to local Express server store
    try {
      const res = await fetch('/api/menu/food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: foodId, updates: finalUpdates }),
      });
      if (res.ok && (!isAdmin || !auth.currentUser)) {
        const resData = await res.json();
        if (resData.updatedAt) {
          setLastSyncedAt(resData.updatedAt);
        }
        setSyncStatus('synced');
      }
    } catch (err) {
      if (!isAdmin || !auth.currentUser) {
        console.warn('Notice: Error saving food update to server:', err);
        setSyncStatus('error');
      }
    }
  };

  // Upload food image to server disk and persist URL to Firestore
  const uploadFoodImage = async (foodId: string, imageData: string): Promise<string | null> => {
    setSyncStatus('saving');
    try {
      const res = await fetch('/api/upload-food-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ foodId, imageData }),
      });

      if (!res.ok) {
        throw new Error(`Upload failed with status ${res.status}`);
      }

      const data = await res.json();
      if (data && data.imageUrl) {
        await updateFood(foodId, { imageUrl: data.imageUrl });
        return data.imageUrl;
      }
      return null;
    } catch (err) {
      console.warn('Notice: Error uploading food image:', err);
      setSyncStatus('error');
      return null;
    }
  };

  // Upload wine bottle image to server disk and persist URL to Firestore
  const uploadWineImage = async (wineId: string, imageData: string): Promise<string | null> => {
    setSyncStatus('saving');
    try {
      const res = await fetch('/api/upload-wine-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wineId, imageData }),
      });

      if (!res.ok) {
        throw new Error(`Upload failed with status ${res.status}`);
      }

      const data = await res.json();
      if (data && data.imageUrl) {
        await updateWine(wineId, { imageUrl: data.imageUrl });
        return data.imageUrl;
      }
      return null;
    } catch (err) {
      console.warn('Notice: Error uploading wine image:', err);
      setSyncStatus('error');
      return null;
    }
  };

  // Reset to defaults on client, Firestore, and Express server
  const resetToDefault = async () => {
    const defaultFoods = FOOD_DATA.map(sanitizeFood);
    setWines(WINES_DATA);
    setFoods(defaultFoods);
    winesRef.current = WINES_DATA;
    foodsRef.current = defaultFoods;
    persistLocally(WINES_DATA, defaultFoods, Date.now());
    setSyncStatus('saving');

    if (isAdmin && auth.currentUser) {
      await syncAllToFirebase();
    }

    try {
      const res = await fetch('/api/menu/reset', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data.updatedAt) {
          setLastSyncedAt(data.updatedAt);
        }
        setSyncStatus('synced');
      }
    } catch (err) {
      if (!isAdmin) {
        console.warn('Notice: Error resetting menu on server:', err);
        setSyncStatus('error');
      }
    }
  };

  return (
    <MenuContext.Provider
      value={{
        wines,
        foods,
        updateWine,
        updateFood,
        uploadFoodImage,
        uploadWineImage,
        resetToDefault,
        syncStatus,
        lastSyncedAt,
        firebaseUser,
        isAuthReady,
        isAdmin,
        firestoreHasData,
        signInAdmin,
        signOutAdmin,
        syncAllToFirebase,
      }}
    >
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = (): MenuContextType => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
