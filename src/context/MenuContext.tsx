import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Wine, Food } from '../types';
import { WINES_DATA, FOOD_DATA } from '../data';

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
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

const STORAGE_KEY_WINES = 'brut_bar_wines_v8';
const STORAGE_KEY_FOODS = 'brut_bar_foods_v8';
const STORAGE_KEY_UPDATED = 'brut_bar_menu_updated_v8';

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
    name: typeof food.name === 'string' ? (sanitizeStr(food.name) || food.name) : (sanitizeObj(food.name as Record<string, string>) as any),
    descriptions: (sanitizeObj(food.descriptions as Record<string, string>) as any) || food.descriptions,
  };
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

  const lastUpdateTimestampRef = useRef<number>(lastSyncedAt || 0);

  // Initial state loads instantly from cache or defaults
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
            name: defaultItem.name, // prefer updated name definitions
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

  const isFetchingRef = useRef(false);

  // Fetch menu from server with resilient retry & graceful fallback
  const fetchServerMenu = useCallback(async (isSilent = false) => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    try {
      if (!isSilent) setSyncStatus('saving');

      let res: Response | null = null;
      let lastErr: any = null;

      // Try up to 3 times with progressive delay if failed (e.g. during server start/restart)
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          res = await fetch('/api/menu', {
            headers: { Accept: 'application/json' },
            cache: 'no-cache',
          });
          if (res.ok) break;
        } catch (fetchErr) {
          lastErr = fetchErr;
          if (attempt < 2) {
            await new Promise((r) => setTimeout(r, (attempt + 1) * 800));
          }
        }
      }

      if (!res || !res.ok) {
        console.warn('Menu server is currently synchronizing or unavailable. Operating with local menu cache:', lastErr || (res ? `HTTP ${res.status}` : 'No response'));
        setSyncStatus('error');
        return;
      }

      const data = await res.json();

      if (data && Array.isArray(data.wines) && Array.isArray(data.foods)) {
        const serverUpdatedAt = data.updatedAt || Date.now();
        // Always apply if serverUpdatedAt is strictly newer OR we haven't synced yet
        if (serverUpdatedAt >= lastUpdateTimestampRef.current || !lastUpdateTimestampRef.current) {
          lastUpdateTimestampRef.current = serverUpdatedAt;
          const sanitizedFoods = data.foods.map(sanitizeFood);
          setWines(data.wines);
          setFoods(sanitizedFoods);
          setLastSyncedAt(serverUpdatedAt);
          persistLocally(data.wines, sanitizedFoods, serverUpdatedAt);
        }
        setSyncStatus('synced');
      }
    } catch (err) {
      console.warn('Notice: Handled menu sync condition:', err);
      setSyncStatus('error');
    } finally {
      isFetchingRef.current = false;
    }
  }, [persistLocally]);

  // Real-time synchronization: Server-Sent Events (SSE) + fast polling fallback
  useEffect(() => {
    // Initial fetch to get latest menu immediately on load
    fetchServerMenu(false);

    // 1. Establish SSE stream for instant sub-second synchronization across all client devices
    let eventSource: EventSource | null = null;
    let sseRetryTimer: any = null;

    const setupSSE = () => {
      try {
        eventSource = new EventSource('/api/menu/events');

        eventSource.addEventListener('menu_update', (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (payload && payload.fullStore && Array.isArray(payload.fullStore.wines)) {
              const { wines: newWines, foods: newFoods, updatedAt } = payload.fullStore;
              const sanitizedFoods = (newFoods || []).map(sanitizeFood);
              lastUpdateTimestampRef.current = updatedAt || Date.now();
              setWines(newWines);
              setFoods(sanitizedFoods);
              setLastSyncedAt(updatedAt || Date.now());
              persistLocally(newWines, sanitizedFoods, updatedAt);
              setSyncStatus('synced');
            } else if (payload && payload.type === 'wine' && payload.wine) {
              setWines((prev) => {
                const next = prev.map((w) => (w.id === payload.wine.id ? { ...w, ...payload.wine } : w));
                setFoods((currentFoods) => {
                  persistLocally(next, currentFoods, payload.updatedAt);
                  return currentFoods;
                });
                return next;
              });
              if (payload.updatedAt) {
                lastUpdateTimestampRef.current = payload.updatedAt;
                setLastSyncedAt(payload.updatedAt);
              }
              setSyncStatus('synced');
            } else if (payload && payload.type === 'food' && payload.food) {
              const sanitized = sanitizeFood(payload.food);
              setFoods((prev) => {
                const next = prev.map((f) => (f.id === sanitized.id ? { ...f, ...sanitized } : f));
                setWines((currentWines) => {
                  persistLocally(currentWines, next, payload.updatedAt);
                  return currentWines;
                });
                return next;
              });
              if (payload.updatedAt) {
                lastUpdateTimestampRef.current = payload.updatedAt;
                setLastSyncedAt(payload.updatedAt);
              }
              setSyncStatus('synced');
            } else {
              fetchServerMenu(true);
            }
          } catch (e) {
            console.warn('Error parsing SSE menu_update event:', e);
            fetchServerMenu(true);
          }
        });

        eventSource.onerror = () => {
          if (eventSource) {
            eventSource.close();
            eventSource = null;
          }
          // Reconnect after 3 seconds
          if (!sseRetryTimer) {
            sseRetryTimer = setTimeout(() => {
              sseRetryTimer = null;
              setupSSE();
            }, 3000);
          }
        };
      } catch (e) {
        console.warn('SSE connection attempt failed:', e);
      }
    };

    setupSSE();

    // 2. Periodic poll every 4 seconds as a guaranteed backup (e.g. if SSE drops)
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchServerMenu(true);
      }
    }, 4000);

    const handleFocus = () => {
      fetchServerMenu(true);
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    return () => {
      if (eventSource) {
        eventSource.close();
      }
      if (sseRetryTimer) {
        clearTimeout(sseRetryTimer);
      }
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
    };
  }, [fetchServerMenu, persistLocally]);

  // Update wine both optimistically and on the central server
  const updateWine = async (idOrWine: string | Wine, updates?: Partial<Wine>) => {
    const wineId = typeof idOrWine === 'string' ? idOrWine : idOrWine.id;
    const finalUpdates = typeof idOrWine === 'string' ? updates || {} : idOrWine;

    const sanitizedUpdates = { ...finalUpdates };
    if ('glassPrice' in finalUpdates && (finalUpdates.glassPrice === undefined || finalUpdates.glassPrice === null)) {
      sanitizedUpdates.glassPrice = null as any;
    }

    let updatedWinesList: Wine[] = [];
    setWines((prev) => {
      updatedWinesList = prev.map((w) => {
        if (w.id === wineId) {
          const nextWine = { ...w, ...finalUpdates };
          if ('glassPrice' in finalUpdates && (!finalUpdates.glassPrice || finalUpdates.glassPrice === null)) {
            delete nextWine.glassPrice;
          }
          return nextWine;
        }
        return w;
      });
      persistLocally(updatedWinesList, foods);
      return updatedWinesList;
    });

    setSyncStatus('saving');
    try {
      const res = await fetch('/api/menu/wine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: wineId, updates: sanitizedUpdates }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const resData = await res.json();
      if (resData.updatedAt) {
        lastUpdateTimestampRef.current = resData.updatedAt;
        setLastSyncedAt(resData.updatedAt);
        try {
          localStorage.setItem(STORAGE_KEY_UPDATED, resData.updatedAt.toString());
        } catch {}
      }
      setSyncStatus('synced');
    } catch (err) {
      console.warn('Notice: Error saving wine update to server:', err);
      setSyncStatus('error');
    }
  };

  // Update food both optimistically and on the central server
  const updateFood = async (idOrFood: string | Food, updates?: Partial<Food>) => {
    const foodId = typeof idOrFood === 'string' ? idOrFood : idOrFood.id;
    const finalUpdates = typeof idOrFood === 'string' ? updates || {} : idOrFood;

    let updatedFoodsList: Food[] = [];
    setFoods((prev) => {
      updatedFoodsList = prev.map((f) => {
        if (f.id === foodId) {
          return { ...f, ...finalUpdates };
        }
        return f;
      });
      persistLocally(wines, updatedFoodsList);
      return updatedFoodsList;
    });

    setSyncStatus('saving');
    try {
      const res = await fetch('/api/menu/food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: foodId, updates: finalUpdates }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const resData = await res.json();
      if (resData.updatedAt) {
        lastUpdateTimestampRef.current = resData.updatedAt;
        setLastSyncedAt(resData.updatedAt);
        try {
          localStorage.setItem(STORAGE_KEY_UPDATED, resData.updatedAt.toString());
        } catch {}
      }
      setSyncStatus('synced');
    } catch (err) {
      console.warn('Notice: Error saving food update to server:', err);
      setSyncStatus('error');
    }
  };

  // Upload food image to server disk and return server static URL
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
        // Update food with permanent server URL
        setFoods((prev) => {
          const next = prev.map((f) => (f.id === foodId ? { ...f, imageUrl: data.imageUrl } : f));
          persistLocally(wines, next);
          return next;
        });

        if (data.updatedAt) {
          lastUpdateTimestampRef.current = data.updatedAt;
          setLastSyncedAt(data.updatedAt);
        }
        setSyncStatus('synced');
        return data.imageUrl;
      }
      return null;
    } catch (err) {
      console.warn('Notice: Error uploading food image:', err);
      setSyncStatus('error');
      return null;
    }
  };

  // Upload wine bottle image to server disk and return server static URL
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
        // Update wine with permanent server URL
        setWines((prev) => {
          const next = prev.map((w) => (w.id === wineId ? { ...w, imageUrl: data.imageUrl } : w));
          persistLocally(next, foods);
          return next;
        });

        if (data.updatedAt) {
          lastUpdateTimestampRef.current = data.updatedAt;
          setLastSyncedAt(data.updatedAt);
        }
        setSyncStatus('synced');
        return data.imageUrl;
      }
      return null;
    } catch (err) {
      console.warn('Notice: Error uploading wine image:', err);
      setSyncStatus('error');
      return null;
    }
  };

  // Reset to default on both client and server
  const resetToDefault = async () => {
    setWines(WINES_DATA);
    setFoods(FOOD_DATA);
    persistLocally(WINES_DATA, FOOD_DATA, Date.now());
    setSyncStatus('saving');

    try {
      const res = await fetch('/api/menu/reset', { method: 'POST' });
      if (!res.ok) throw new Error(`Reset failed with ${res.status}`);
      const data = await res.json();
      if (data.updatedAt) {
        lastUpdateTimestampRef.current = data.updatedAt;
        setLastSyncedAt(data.updatedAt);
      }
      setSyncStatus('synced');
    } catch (err) {
      console.warn('Notice: Error resetting menu on server:', err);
      setSyncStatus('error');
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
