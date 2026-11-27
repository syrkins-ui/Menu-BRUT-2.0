import React, { useState, useMemo } from 'react';
import { useMenu } from '../context/MenuContext';
import { Wine, Food } from '../types';
import { 
  ArrowLeft, 
  Wine as WineIcon, 
  Utensils, 
  Martini, 
  Eye, 
  EyeOff, 
  Check, 
  RotateCcw, 
  Sparkles,
  Search,
  Plus,
  Minus,
  Camera,
  Trash2,
  X,
  SlidersHorizontal,
  CloudCheck,
  CloudOff,
  FolderOpen,
  Download,
  Upload,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminViewProps {
  onClose: () => void;
}

type StatusFilter = 'all' | 'visible' | 'hidden' | 'soloHoy';

export default function AdminView({ onClose }: AdminViewProps) {
  const {
    wines,
    foods,
    updateWine,
    updateFood,
    uploadFoodImage,
    uploadWineImage,
    resetToDefault,
    syncStatus,
    firebaseUser,
    isAdmin,
    signInAdmin,
    signOutAdmin,
    syncAllToFirebase,
  } = useMenu();
  const [activeSection, setActiveSection] = useState<'wines' | 'food' | 'cocktails'>('wines');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [isSyncingAll, setIsSyncingAll] = useState(false);

  const showNotification = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => {
      setSaveToast(null);
    }, 2500);
  };

  const handleWineImageUpload = (wineId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        let width = img.width;
        let height = img.height;
        const maxDimension = 1200;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const isPng = file.type === 'image/png';
          const dataUrl = isPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.88);
          showNotification('Загрузка фото бутылки...');
          const serverUrl = await uploadWineImage(wineId, dataUrl);
          if (serverUrl) {
            showNotification('✓ Фото бутылки сохранено');
          } else {
            await updateWine(wineId, { imageUrl: dataUrl });
            showNotification('Фото сохранено');
          }
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleFoodImageUpload = (foodId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        let width = img.width;
        let height = img.height;
        const maxDimension = 1024;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          showNotification('Загрузка фото на сервер...');
          const serverUrl = await uploadFoodImage(foodId, dataUrl);
          if (serverUrl) {
            showNotification('✓ Фото сохранено для всех гостей');
          } else {
            await updateFood(foodId, { imageUrl: dataUrl });
            showNotification('Фото сохранено');
          }
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handlePriceStep = (
    currentVal: number | undefined, 
    step: number, 
    onUpdate: (newVal: number) => void
  ) => {
    const base = currentVal || 0;
    const nextVal = Math.max(0, base + step);
    onUpdate(nextVal);
  };

  const handleExportBackup = () => {
    try {
      const backupData = {
        wines,
        foods,
        exportedAt: new Date().toISOString(),
      };
      const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `brut-bar-menu-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showNotification('✓ Резервная копия меню скачана');
    } catch {
      showNotification('Ошибка при скачивании бэкапа');
    }
  };

  const handleImportBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        if (parsed && (Array.isArray(parsed.wines) || Array.isArray(parsed.foods))) {
          showNotification('Восстановление данных меню...');
          if (Array.isArray(parsed.wines)) {
            for (const w of parsed.wines) {
              if (w && w.id) {
                await updateWine(w.id, {
                  price: w.price,
                  glassPrice: w.glassPrice,
                  hidden: w.hidden,
                  isSoloHoy: w.isSoloHoy,
                  isGold: w.isGold,
                  imageUrl: w.imageUrl,
                });
              }
            }
          }
          if (Array.isArray(parsed.foods)) {
            for (const f of parsed.foods) {
              if (f && f.id) {
                await updateFood(f.id, {
                  price: f.price,
                  hidden: f.hidden,
                  isGold: f.isGold,
                  badgeText: f.badgeText,
                  imageUrl: f.imageUrl,
                });
              }
            }
          }
          showNotification('✓ Меню успешно восстановлено из файла');
        } else {
          showNotification('Неверный формат файла резервной копии');
        }
      } catch (err) {
        showNotification('Ошибка чтения файла бэкапа');
      }
    };
    reader.readAsText(file);
  };

  // Filtered lists
  const filteredWines = useMemo(() => {
    return wines.filter((w) => {
      const isHidden = Boolean(w.hidden || w.disabled);
      if (statusFilter === 'visible' && isHidden) return false;
      if (statusFilter === 'hidden' && !isHidden) return false;
      if (statusFilter === 'soloHoy' && (!w.isSoloHoy || isHidden)) return false;

      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase().trim();
      const nameMatch = w.name.toLowerCase().includes(q);
      const tagMatch = w.tags?.some((t) => t.toLowerCase().includes(q));
      const regionStr = typeof (w.region as any) === 'string' ? (w.region as any) : Object.values(w.region || {}).join(' ');
      const regionMatch = regionStr.toLowerCase().includes(q);
      const styleStr = typeof (w.style as any) === 'string' ? (w.style as any) : Object.values(w.style || {}).join(' ');
      const styleMatch = styleStr.toLowerCase().includes(q);
      return nameMatch || tagMatch || regionMatch || styleMatch;
    });
  }, [wines, searchQuery, statusFilter]);

  const allFoodItems = useMemo(() => foods.filter((f) => f.type === 'food'), [foods]);
  const filteredFood = useMemo(() => {
    return allFoodItems.filter((f) => {
      const isHidden = Boolean(f.hidden || f.disabled);
      if (statusFilter === 'visible' && isHidden) return false;
      if (statusFilter === 'hidden' && !isHidden) return false;

      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase().trim();
      const nameStr = typeof f.name === 'string' ? f.name : Object.values(f.name || {}).join(' ');
      const descStr = typeof f.description === 'string' ? f.description : Object.values(f.descriptions || {}).join(' ');
      return nameStr.toLowerCase().includes(q) || descStr.toLowerCase().includes(q);
    });
  }, [allFoodItems, searchQuery, statusFilter]);

  const allCocktailItems = useMemo(() => foods.filter((f) => f.type === 'cocktail'), [foods]);
  const filteredCocktails = useMemo(() => {
    return allCocktailItems.filter((f) => {
      const isHidden = Boolean(f.hidden || f.disabled);
      if (statusFilter === 'visible' && isHidden) return false;
      if (statusFilter === 'hidden' && !isHidden) return false;
      if (statusFilter === 'soloHoy' && (!f.isGold || isHidden)) return false;

      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase().trim();
      const nameStr = typeof f.name === 'string' ? f.name : Object.values(f.name || {}).join(' ');
      const descStr = typeof f.description === 'string' ? f.description : Object.values(f.descriptions || {}).join(' ');
      return nameStr.toLowerCase().includes(q) || descStr.toLowerCase().includes(q);
    });
  }, [allCocktailItems, searchQuery, statusFilter]);

  // Statistics calculation for current section
  const stats = useMemo(() => {
    if (activeSection === 'wines') {
      const total = wines.length;
      const visible = wines.filter((w) => !w.hidden && !w.disabled).length;
      const hidden = total - visible;
      const soloHoy = wines.filter((w) => w.isSoloHoy && !w.hidden && !w.disabled).length;
      return { total, visible, hidden, soloHoy };
    } else if (activeSection === 'food') {
      const total = allFoodItems.length;
      const visible = allFoodItems.filter((f) => !f.hidden && !f.disabled).length;
      const hidden = total - visible;
      return { total, visible, hidden, soloHoy: 0 };
    } else {
      const total = allCocktailItems.length;
      const visible = allCocktailItems.filter((f) => !f.hidden && !f.disabled).length;
      const hidden = total - visible;
      const soloHoy = allCocktailItems.filter((f) => f.isGold && !f.hidden && !f.disabled).length;
      return { total, visible, hidden, soloHoy };
    }
  }, [activeSection, wines, allFoodItems, allCocktailItems]);

  return (
    <div className="h-full w-full flex flex-col bg-neutral-950 text-neutral-100 font-sans antialiased overflow-hidden select-none" id="admin-panel-root">
      {/* Toast Notification */}
      <AnimatePresence>
        {saveToast && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-amber-400 text-neutral-950 px-5 py-2.5 rounded-full shadow-2xl text-sm font-semibold flex items-center space-x-2.5 border border-amber-300 pointer-events-none"
          >
            <Check className="w-4 h-4 text-neutral-950 stroke-[2.5]" />
            <span>{saveToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP DESKTOP/TABLET HEADER BAR */}
      <header className="shrink-0 bg-neutral-900 border-b border-neutral-800 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 z-30">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 text-sm font-medium text-neutral-200 hover:text-white bg-neutral-800 hover:bg-neutral-750 px-3.5 py-2 rounded-xl transition-all cursor-pointer border border-neutral-700 active:scale-95 shadow-xs"
            id="admin-btn-back"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Вернуться в меню</span>
            <span className="sm:hidden">В меню</span>
          </button>

          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-sm sm:text-base font-semibold text-white tracking-tight leading-none">
                  Управление меню
                </h1>
                <span className="bg-neutral-800 text-amber-300 text-xs px-2 py-0.5 rounded-md font-medium border border-neutral-700 hidden sm:inline">
                  BRUT bar
                </span>
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    syncStatus === 'saving'
                      ? 'bg-amber-400 animate-pulse'
                      : isAdmin && syncStatus === 'synced'
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                      : syncStatus === 'error'
                      ? 'bg-rose-500'
                      : 'bg-amber-400'
                  }`}
                />
                <span className="text-xs text-neutral-400">
                  {syncStatus === 'saving'
                    ? 'Сохранение в Firebase...'
                    : isAdmin && syncStatus === 'synced'
                    ? 'Firebase Cloud · Синхронизировано'
                    : syncStatus === 'error'
                    ? 'Ошибка синхронизации'
                    : 'Войдите в Google для сохранения в облако'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls: Export / Import / Reset */}
        <div className="flex items-center space-x-2">
          {/* Export JSON backup button */}
          <button
            onClick={handleExportBackup}
            className="flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-750 px-3 py-2 rounded-xl border border-neutral-750 transition-colors cursor-pointer active:scale-95 shadow-xs"
            title="Скачать текущие настройки меню (цены, видимость, фото) в JSON файл"
            id="admin-btn-export-backup"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Скачать бэкап</span>
          </button>

          {/* Import JSON backup button */}
          <label
            className="flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-neutral-300 hover:text-white bg-neutral-800 hover:bg-neutral-750 px-3 py-2 rounded-xl border border-neutral-750 transition-colors cursor-pointer active:scale-95 shadow-xs"
            title="Восстановить настройки меню из ранее скачанного файла JSON"
            id="admin-btn-import-backup"
          >
            <Upload className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Загрузить бэкап</span>
            <input
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleImportBackup(file);
                  e.target.value = '';
                }
              }}
            />
          </label>

          <button
            onClick={() => {
              if (window.confirm('Сбросить все цены, фото и наличие позиций к начальным настройкам меню?')) {
                resetToDefault();
                showNotification('Меню сброшено к стандартным значениям');
              }
            }}
            className="flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-neutral-400 hover:text-amber-300 bg-neutral-800/80 hover:bg-neutral-800 px-3 py-2 rounded-xl border border-neutral-700/80 transition-colors cursor-pointer"
            title="Сброс к значениям по умолчанию"
            id="admin-btn-reset"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden lg:inline">Сброс</span>
          </button>
        </div>
      </header>

      {/* FIREBASE CLOUD AUTH & SYNC STATUS BAR */}
      <div
        className={`shrink-0 px-4 sm:px-6 py-2.5 border-b flex flex-wrap items-center justify-between gap-2.5 z-25 ${
          isAdmin
            ? 'bg-emerald-950/40 border-emerald-500/25 text-emerald-200'
            : firebaseUser
            ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
            : 'bg-amber-950/40 border-amber-500/30 text-amber-200'
        }`}
        id="admin-firebase-bar"
      >
        <div className="flex items-center space-x-2.5 text-xs sm:text-sm min-w-0">
          {isAdmin ? (
            <>
              <CloudCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">
                <strong className="font-semibold text-emerald-100">Firebase подключён</strong>
                <span className="hidden sm:inline text-emerald-300/80"> · {firebaseUser?.email} · все правки сохраняются навсегда</span>
              </span>
            </>
          ) : firebaseUser ? (
            <>
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              <span className="truncate">
                Аккаунт <strong>{firebaseUser.email}</strong> не имеет прав администратора Firebase.
              </span>
            </>
          ) : (
            <>
              <CloudOff className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                Войдите через Google-аккаунт администратора, чтобы все изменения цен и наличия сохранялись в <strong>Firebase</strong> при переопубликации.
              </span>
            </>
          )}
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          {isAdmin ? (
            <>
              <button
                onClick={async () => {
                  setIsSyncingAll(true);
                  const ok = await syncAllToFirebase();
                  setIsSyncingAll(false);
                  showNotification(ok ? '✓ Всё меню сохранено в Firebase Cloud' : 'Не удалось синхронизировать с Firebase');
                }}
                disabled={isSyncingAll}
                className="flex items-center space-x-1.5 text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-400/30 transition-colors cursor-pointer disabled:opacity-50"
                id="admin-btn-firebase-sync"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
                <span>{isSyncingAll ? 'Сохранение...' : 'Сохранить всё в облако'}</span>
              </button>
              <button
                onClick={async () => {
                  await signOutAdmin();
                  showNotification('Вы вышли из аккаунта Firebase');
                }}
                className="flex items-center space-x-1 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-800/80 hover:bg-neutral-800 px-2.5 py-1.5 rounded-lg border border-neutral-700 transition-colors cursor-pointer"
                id="admin-btn-firebase-signout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Выйти</span>
              </button>
            </>
          ) : (
            <button
              onClick={async () => {
                if (firebaseUser) {
                  await signOutAdmin();
                }
                const ok = await signInAdmin();
                showNotification(
                  ok
                    ? '✓ Вход выполнен — изменения сохраняются в Firebase'
                    : 'Нужен Google-аккаунт администратора'
                );
              }}
              className="flex items-center space-x-1.5 text-xs font-bold bg-amber-400 hover:bg-amber-300 text-neutral-950 px-3.5 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer active:scale-95"
              id="admin-btn-firebase-signin"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{firebaseUser ? 'Сменить Google-аккаунт' : 'Войти через Google'}</span>
            </button>
          )}
        </div>
      </div>

      {/* TOOLBAR: SECTION TABS, STATS, SEARCH & FILTERS */}
      <div className="shrink-0 bg-neutral-900/60 border-b border-neutral-800 px-4 sm:px-6 py-3 space-y-3 z-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Main Category Tabs */}
          <div className="flex items-center p-1 bg-neutral-900 rounded-xl border border-neutral-800 gap-1 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => {
                setActiveSection('wines');
                setStatusFilter('all');
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer shrink-0 ${
                activeSection === 'wines'
                  ? 'bg-brand-red text-white shadow-sm font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
              }`}
              id="admin-tab-wines"
            >
              <WineIcon className="w-4 h-4" />
              <span>Вина</span>
              <span className={`text-xs px-1.5 py-0.2 rounded-full ${activeSection === 'wines' ? 'bg-black/30 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                {wines.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveSection('food');
                setStatusFilter('all');
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer shrink-0 ${
                activeSection === 'food'
                  ? 'bg-brand-red text-white shadow-sm font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
              }`}
              id="admin-tab-food"
            >
              <Utensils className="w-4 h-4" />
              <span>Еда & Закуски</span>
              <span className={`text-xs px-1.5 py-0.2 rounded-full ${activeSection === 'food' ? 'bg-black/30 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                {allFoodItems.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveSection('cocktails');
                setStatusFilter('all');
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer shrink-0 ${
                activeSection === 'cocktails'
                  ? 'bg-brand-red text-white shadow-sm font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
              }`}
              id="admin-tab-cocktails"
            >
              <Martini className="w-4 h-4" />
              <span>Коктейли</span>
              <span className={`text-xs px-1.5 py-0.2 rounded-full ${activeSection === 'cocktails' ? 'bg-black/30 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                {allCocktailItems.length}
              </span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="hidden sm:flex items-center space-x-2 text-xs bg-neutral-900/90 border border-neutral-800 px-3.5 py-1.5 rounded-xl">
            <span className="text-neutral-400">Всего: <strong className="text-white font-medium">{stats.total}</strong></span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400">В меню: <strong className="text-emerald-400 font-medium">{stats.visible}</strong></span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400">Скрыто: <strong className="text-rose-400 font-medium">{stats.hidden}</strong></span>
            {activeSection === 'wines' && (
              <>
                <span className="text-neutral-600">•</span>
                <span className="text-amber-300 font-medium flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  sólo hoy: <strong>{stats.soloHoy}</strong>
                </span>
              </>
            )}
          </div>
        </div>

        {/* SEARCH & STATUS FILTER BUTTONS */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
          {/* Status Filter Buttons */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-hide text-xs font-medium">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                statusFilter === 'all'
                  ? 'bg-neutral-700 text-white border-neutral-600 font-semibold shadow-xs'
                  : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-neutral-200'
              }`}
            >
              Все позиции ({stats.total})
            </button>
            <button
              onClick={() => setStatusFilter('visible')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1.5 ${
                statusFilter === 'visible'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-semibold shadow-xs'
                  : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-emerald-300'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>В меню ({stats.visible})</span>
            </button>
            <button
              onClick={() => setStatusFilter('hidden')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1.5 ${
                statusFilter === 'hidden'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 font-semibold shadow-xs'
                  : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-rose-300'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Скрытые ({stats.hidden})</span>
            </button>
            {activeSection === 'wines' && (
              <button
                onClick={() => setStatusFilter('soloHoy')}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap flex items-center space-x-1.5 ${
                  statusFilter === 'soloHoy'
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/60 font-semibold shadow-xs'
                    : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-amber-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Только «sólo hoy» ({stats.soloHoy})</span>
              </button>
            )}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по названию или стилю..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-9 pr-8 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500/60 transition-colors"
              id="admin-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white p-0.5 rounded-md cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MAIN SCROLLABLE CONTENT WITH RESPONSIVE MULTI-COLUMN GRID */}
      <main 
        className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-5 pb-20 scrollbar-thin"
        id="admin-scrollable-container"
      >
        {/* WINES MANAGEMENT */}
        {activeSection === 'wines' && (
          <div className="space-y-4" id="admin-wines-section">
            {/* Folder helper card */}
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-sm text-amber-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 shrink-0">
                  <FolderOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Папка с фото бутылок вин: <code className="bg-black/50 px-2 py-0.5 rounded text-xs font-mono text-amber-300">images/wines/</code></p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Файлы PNG с прозрачным фоном автоматически подставляются по имени или загружаются прямо в карточке позиции.
                  </p>
                </div>
              </div>
              <div className="text-xs text-neutral-300 font-medium">
                Показано: <span className="text-amber-300 font-bold">{filteredWines.length}</span> из {wines.length}
              </div>
            </div>

            {filteredWines.length === 0 ? (
              <div className="text-center py-16 bg-neutral-900/40 rounded-2xl border border-neutral-800">
                <WineIcon className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
                <h3 className="text-base font-medium text-neutral-300">Позиции не найдены</h3>
                <p className="text-xs text-neutral-500 mt-1">Попробуйте изменить поисковый запрос или фильтры</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
                {filteredWines.map((wine) => {
                  const isHidden = Boolean(wine.hidden || wine.disabled);
                  const isSoloHoy = Boolean(wine.isSoloHoy);
                  const hasGlass = wine.glassPrice !== undefined && wine.glassPrice > 0;
                  const hasBottle = wine.price !== undefined && wine.price > 0;
                  const wineStyle = typeof wine.style === 'string' ? wine.style : (wine.style?.ES || '');
                  const wineRegion = typeof wine.region === 'string' ? wine.region : (wine.region?.ES || '');

                  return (
                    <div
                      key={wine.id}
                      className={`flex flex-col justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
                        isHidden
                          ? 'bg-neutral-900/40 border-neutral-800/80 opacity-60'
                          : isSoloHoy
                          ? 'bg-neutral-900/95 border-amber-500/60 shadow-md ring-1 ring-amber-500/20'
                          : 'bg-neutral-900/90 border-neutral-800 shadow-sm hover:border-neutral-700'
                      }`}
                      id={`admin-wine-card-${wine.id}`}
                    >
                      {/* CARD TOP: NAME, BADGES & STATUS TOGGLES */}
                      <div className="space-y-3 pb-3 border-b border-neutral-800">
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-white leading-snug">
                              {wine.name.replace('\n', ' ')}
                            </h3>
                            <div className="flex items-center flex-wrap gap-1.5 mt-1.5">
                              {wineStyle && (
                                <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-md font-medium border border-neutral-700/60">
                                  {wineStyle}
                                </span>
                              )}
                              {wineRegion && (
                                <span className="text-xs text-neutral-400">
                                  • {wineRegion}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Quick Visibility Switch */}
                          <button
                            onClick={() => {
                              updateWine(wine.id, { hidden: !isHidden, disabled: !isHidden });
                              showNotification(
                                !isHidden
                                  ? `«${wine.name.replace('\n', ' ')}» скрыто из меню`
                                  : `«${wine.name.replace('\n', ' ')}» возвращено в меню`
                              );
                            }}
                            className={`shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95 border ${
                              !isHidden
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                                : 'bg-rose-500/15 text-rose-300 border-rose-500/40 hover:bg-rose-500/25'
                            }`}
                            title={!isHidden ? 'Скрыть из меню для гостей' : 'Сделать видимым в меню'}
                            id={`toggle-wine-visibility-${wine.id}`}
                          >
                            {!isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                                <span>В меню</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5 text-rose-400" />
                                <span>Скрыто</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Special Badges row: Solo Hoy & Welcome Drink */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <button
                            onClick={() => {
                              const next = !isSoloHoy;
                              updateWine(wine.id, { isSoloHoy: next, isGold: next });
                              showNotification(
                                next
                                  ? `«${wine.name.replace('\n', ' ')}»: включено выделение «sólo hoy»`
                                  : `«${wine.name.replace('\n', ' ')}»: отключено «sólo hoy»`
                              );
                            }}
                            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95 border ${
                              isSoloHoy
                                ? 'bg-gradient-to-r from-amber-400 to-amber-300 text-neutral-950 font-bold border-amber-300 shadow-xs'
                                : 'bg-neutral-800 text-neutral-300 hover:text-amber-300 hover:bg-neutral-750 border-neutral-700'
                            }`}
                            title={isSoloHoy ? 'Отключить золотой статус «sólo hoy»' : 'Включить золотой статус «sólo hoy»'}
                            id={`toggle-wine-solohoy-${wine.id}`}
                          >
                            <Sparkles className={`w-3.5 h-3.5 ${isSoloHoy ? 'text-neutral-950 fill-neutral-950' : 'text-amber-400'}`} />
                            <span>{isSoloHoy ? 'sólo hoy (активно)' : '+ Выделить «sólo hoy»'}</span>
                          </button>

                          {wine.isWelcomeDrink && (
                            <span className="text-xs font-medium px-2 py-1 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40">
                              Welcome Drink
                            </span>
                          )}
                        </div>
                      </div>

                      {/* CARD MIDDLE: PRICING (BOTTLE & GLASS) */}
                      <div className="grid grid-cols-2 gap-3 py-3 border-b border-neutral-800">
                        {/* BOTTLE PRICE */}
                        <div className="bg-neutral-950/70 p-3 rounded-xl border border-neutral-800/80 flex flex-col justify-between space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-neutral-300 flex items-center space-x-1">
                              <span>🍾 Бутылка</span>
                            </span>
                            <button
                              onClick={() => {
                                if (hasBottle) {
                                  updateWine(wine.id, { price: undefined });
                                  showNotification(`Бутылка: продажа отключена`);
                                } else {
                                  updateWine(wine.id, { price: 35000 });
                                  showNotification(`Бутылка: продажа включена`);
                                }
                              }}
                              className={`text-xs font-bold px-2 py-0.5 rounded-md transition-colors cursor-pointer border ${
                                hasBottle
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                                  : 'bg-neutral-800 text-neutral-400 border-neutral-700 hover:text-white'
                              }`}
                            >
                              {hasBottle ? 'АКТИВНО' : 'НЕТ'}
                            </button>
                          </div>

                          {hasBottle ? (
                            <div className="space-y-1.5">
                              <div className="flex items-center bg-neutral-900 border border-neutral-700 rounded-lg px-2.5 py-1.5 focus-within:border-amber-400">
                                <span className="text-xs text-neutral-400 font-mono mr-1.5">$</span>
                                <input
                                  type="number"
                                  value={wine.price ?? ''}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    updateWine(wine.id, { price: isNaN(val) ? undefined : val });
                                  }}
                                  className="w-full bg-transparent text-sm sm:text-base font-mono font-bold text-amber-300 focus:outline-none"
                                />
                              </div>
                              <div className="flex items-center space-x-1.5">
                                <button
                                  onClick={() => handlePriceStep(wine.price, -1000, (p) => updateWine(wine.id, { price: p }))}
                                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium py-1.5 cursor-pointer transition-colors border border-neutral-700/60"
                                >
                                  -1 000
                                </button>
                                <button
                                  onClick={() => handlePriceStep(wine.price, 1000, (p) => updateWine(wine.id, { price: p }))}
                                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium py-1.5 cursor-pointer transition-colors border border-neutral-700/60"
                                >
                                  +1 000
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="py-3 text-center">
                              <span className="text-xs text-neutral-500 italic">Не продается</span>
                            </div>
                          )}
                        </div>

                        {/* GLASS PRICE */}
                        <div className="bg-neutral-950/70 p-3 rounded-xl border border-neutral-800/80 flex flex-col justify-between space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-neutral-300 flex items-center space-x-1">
                              <span>🥂 Бокал</span>
                            </span>
                            <button
                              onClick={() => {
                                if (hasGlass) {
                                  updateWine(wine.id, { glassPrice: undefined });
                                  showNotification(`Бокал: продажа отключена`);
                                } else {
                                  updateWine(wine.id, { glassPrice: 8500 });
                                  showNotification(`Бокал: продажа включена`);
                                }
                              }}
                              className={`text-xs font-bold px-2 py-0.5 rounded-md transition-colors cursor-pointer border ${
                                hasGlass
                                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                                  : 'bg-neutral-800 text-neutral-400 border-neutral-700 hover:text-white'
                              }`}
                            >
                              {hasGlass ? 'АКТИВНО' : 'НЕТ'}
                            </button>
                          </div>

                          {hasGlass ? (
                            <div className="space-y-1.5">
                              <div className="flex items-center bg-neutral-900 border border-neutral-700 rounded-lg px-2.5 py-1.5 focus-within:border-amber-400">
                                <span className="text-xs text-neutral-400 font-mono mr-1.5">$</span>
                                <input
                                  type="number"
                                  value={wine.glassPrice ?? ''}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    updateWine(wine.id, { glassPrice: isNaN(val) ? undefined : val });
                                  }}
                                  className="w-full bg-transparent text-sm sm:text-base font-mono font-bold text-amber-300 focus:outline-none"
                                />
                              </div>
                              <div className="flex items-center space-x-1.5">
                                <button
                                  onClick={() => handlePriceStep(wine.glassPrice, -500, (p) => updateWine(wine.id, { glassPrice: p }))}
                                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium py-1.5 cursor-pointer transition-colors border border-neutral-700/60"
                                >
                                  -500
                                </button>
                                <button
                                  onClick={() => handlePriceStep(wine.glassPrice, 500, (p) => updateWine(wine.id, { glassPrice: p }))}
                                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium py-1.5 cursor-pointer transition-colors border border-neutral-700/60"
                                >
                                  +500
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="py-3 text-center">
                              <span className="text-xs text-neutral-500 italic">Только бутылка</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* CARD BOTTOM: PHOTO ATTACHMENT */}
                      <div className="flex items-center justify-between pt-3">
                        <div className="flex items-center space-x-3">
                          {wine.imageUrl ? (
                            <div className="w-12 h-14 bg-neutral-950 rounded-lg border border-neutral-700 flex items-center justify-center overflow-hidden shrink-0">
                              <img
                                src={wine.imageUrl}
                                alt={wine.name}
                                className="h-full w-auto object-contain p-1"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-14 bg-neutral-950 rounded-lg border border-dashed border-neutral-700 flex items-center justify-center text-neutral-600 shrink-0">
                              <Camera className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <span className="text-xs font-medium text-neutral-300 block">
                              Фото бутылки
                            </span>
                            <span className="text-xs text-neutral-500 truncate block max-w-[140px] font-mono">
                              {wine.imageUrl ? wine.imageUrl.split('/').pop() : 'Не прикреплено'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <label className="text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white px-3 py-1.5 rounded-lg border border-neutral-700 cursor-pointer transition-colors active:scale-95 flex items-center space-x-1.5">
                            <Camera className="w-3.5 h-3.5 text-amber-400" />
                            <span>{wine.imageUrl ? 'Заменить' : 'Загрузить'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleWineImageUpload(wine.id, file);
                              }}
                            />
                          </label>

                          {wine.imageUrl && (
                            <button
                              onClick={() => {
                                updateWine(wine.id, { imageUrl: undefined });
                                showNotification('Фото бутылки удалено');
                              }}
                              className="p-1.5 text-neutral-400 hover:text-rose-400 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                              title="Удалить фото"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* FOOD MANAGEMENT */}
        {activeSection === 'food' && (
          <div className="space-y-4" id="admin-food-section">
            {/* Folder helper card */}
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-sm text-amber-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 shrink-0">
                  <FolderOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Папка с фото блюд: <code className="bg-black/50 px-2 py-0.5 rounded text-xs font-mono text-amber-300">images/food/</code></p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Файлы PNG или JPG можно класть напрямую в папку или загружать прямо через интерфейс администратора.
                  </p>
                </div>
              </div>
              <div className="text-xs text-neutral-300 font-medium">
                Показано: <span className="text-amber-300 font-bold">{filteredFood.length}</span> из {allFoodItems.length}
              </div>
            </div>

            {filteredFood.length === 0 ? (
              <div className="text-center py-16 bg-neutral-900/40 rounded-2xl border border-neutral-800">
                <Utensils className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
                <h3 className="text-base font-medium text-neutral-300">Блюда не найдены</h3>
                <p className="text-xs text-neutral-500 mt-1">Попробуйте изменить поисковый запрос или фильтры</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
                {filteredFood.map((food) => {
                  const isHidden = Boolean(food.hidden || food.disabled);
                  const displayName = typeof food.name === 'string' ? food.name : (food.name?.ES || '');
                  const displayDesc = typeof food.description === 'string' ? food.description : (food.descriptions?.ES || '');

                  return (
                    <div
                      key={food.id}
                      className={`flex flex-col justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
                        isHidden
                          ? 'bg-neutral-900/40 border-neutral-800/80 opacity-60'
                          : 'bg-neutral-900/90 border-neutral-800 shadow-sm hover:border-neutral-700'
                      }`}
                      id={`admin-food-card-${food.id}`}
                    >
                      {/* CARD TOP: NAME & VISIBILITY */}
                      <div className="space-y-2 pb-3 border-b border-neutral-800">
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-white leading-snug">
                              {displayName}
                            </h3>
                            {displayDesc && (
                              <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                                {displayDesc}
                              </p>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              updateFood(food.id, { hidden: !isHidden, disabled: !isHidden });
                              showNotification(
                                !isHidden ? `«${displayName}» скрыто из меню` : `«${displayName}» возвращено в меню`
                              );
                            }}
                            className={`shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95 border ${
                              !isHidden
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                                : 'bg-rose-500/15 text-rose-300 border-rose-500/40 hover:bg-rose-500/25'
                            }`}
                            title={!isHidden ? 'Скрыть из меню' : 'Сделать видимым в меню'}
                          >
                            {!isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                                <span>В меню</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5 text-rose-400" />
                                <span>Скрыто</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* CARD MIDDLE: PRICE EDITING */}
                      <div className="py-3 border-b border-neutral-800">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-xs font-medium text-neutral-300">
                            Цена блюда:
                          </span>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handlePriceStep(food.price, -500, (p) => updateFood(food.id, { price: p }))}
                              className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-700 cursor-pointer active:scale-95"
                            >
                              -500
                            </button>
                            <div className="flex items-center bg-neutral-950 border border-neutral-700 rounded-lg px-2.5 py-1.5 w-32 focus-within:border-amber-400">
                              <span className="text-xs text-neutral-400 font-mono mr-1.5">$</span>
                              <input
                                type="number"
                                value={food.price}
                                onChange={(e) => {
                                  const val = parseInt(e.target.value, 10);
                                  updateFood(food.id, { price: isNaN(val) ? 0 : val });
                                }}
                                className="w-full bg-transparent text-sm sm:text-base font-mono font-bold text-amber-300 focus:outline-none text-right"
                              />
                            </div>
                            <button
                              onClick={() => handlePriceStep(food.price, 500, (p) => updateFood(food.id, { price: p }))}
                              className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-700 cursor-pointer active:scale-95"
                            >
                              +500
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* CARD BOTTOM: PHOTO ATTACHMENT */}
                      <div className="flex items-center justify-between pt-3">
                        <div className="flex items-center space-x-3">
                          {food.imageUrl ? (
                            <img
                              src={food.imageUrl}
                              alt={displayName}
                              className="w-12 h-12 rounded-lg object-cover border border-neutral-700 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-neutral-950 rounded-lg border border-dashed border-neutral-700 flex items-center justify-center text-neutral-600 shrink-0">
                              <Camera className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <span className="text-xs font-medium text-neutral-300 block">
                              Фото блюда
                            </span>
                            <span className="text-xs text-neutral-500 font-mono truncate block max-w-[140px]">
                              {food.imageUrl ? food.imageUrl.split('/').pop() : `/images/food/${food.id}.png`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <label className="text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white px-3 py-1.5 rounded-lg border border-neutral-700 cursor-pointer transition-colors active:scale-95 flex items-center space-x-1.5">
                            <Camera className="w-3.5 h-3.5 text-amber-400" />
                            <span>{food.imageUrl ? 'Заменить' : 'Загрузить'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFoodImageUpload(food.id, file);
                              }}
                            />
                          </label>

                          {food.imageUrl && (
                            <button
                              onClick={() => {
                                updateFood(food.id, { imageUrl: undefined });
                                showNotification('Фото блюда удалено');
                              }}
                              className="p-1.5 text-neutral-400 hover:text-rose-400 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                              title="Удалить фото"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* COCKTAILS MANAGEMENT */}
        {activeSection === 'cocktails' && (
          <div className="space-y-4" id="admin-cocktails-section">
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-sm text-amber-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-300 shrink-0">
                  <Martini className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Коктейльная карта & Крепкий алкоголь</p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Управляйте ценами, золотым выделением и доступностью авторских и классических коктейлей.
                  </p>
                </div>
              </div>
              <div className="text-xs text-neutral-300 font-medium">
                Показано: <span className="text-amber-300 font-bold">{filteredCocktails.length}</span> из {allCocktailItems.length}
              </div>
            </div>

            {filteredCocktails.length === 0 ? (
              <div className="text-center py-16 bg-neutral-900/40 rounded-2xl border border-neutral-800">
                <Martini className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
                <h3 className="text-base font-medium text-neutral-300">Коктейли не найдены</h3>
                <p className="text-xs text-neutral-500 mt-1">Попробуйте изменить поисковый запрос или фильтры</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
                {filteredCocktails.map((cocktail) => {
                  const isHidden = Boolean(cocktail.hidden || cocktail.disabled);
                  const isGold = Boolean(cocktail.isGold);
                  const displayName = typeof cocktail.name === 'string' ? cocktail.name : (cocktail.name?.ES || '');
                  const displayDesc = typeof cocktail.description === 'string' ? cocktail.description : (cocktail.descriptions?.ES || '');

                  return (
                    <div
                      key={cocktail.id}
                      className={`flex flex-col justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
                        isHidden
                          ? 'bg-neutral-900/40 border-neutral-800/80 opacity-60'
                          : isGold
                          ? 'bg-neutral-900/95 border-amber-500/60 shadow-md ring-1 ring-amber-500/20'
                          : 'bg-neutral-900/90 border-neutral-800 shadow-sm hover:border-neutral-700'
                      }`}
                      id={`admin-cocktail-card-${cocktail.id}`}
                    >
                      {/* CARD TOP: NAME, BADGES & TOGGLES */}
                      <div className="space-y-3 pb-3 border-b border-neutral-800">
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-white leading-snug">
                              {displayName}
                            </h3>
                            <div className="flex items-center flex-wrap gap-1.5 mt-1">
                              {cocktail.isSinAlcohol && (
                                <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                                  Mocktail
                                </span>
                              )}
                              {cocktail.isSpirit && (
                                <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40">
                                  Крепкое
                                </span>
                              )}
                            </div>
                            {displayDesc && (
                              <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                                {displayDesc}
                              </p>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              updateFood(cocktail.id, { hidden: !isHidden, disabled: !isHidden });
                              showNotification(
                                !isHidden ? `«${displayName}» скрыто из меню` : `«${displayName}» возвращено в меню`
                              );
                            }}
                            className={`shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95 border ${
                              !isHidden
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                                : 'bg-rose-500/15 text-rose-300 border-rose-500/40 hover:bg-rose-500/25'
                            }`}
                            title={!isHidden ? 'Скрыть из меню' : 'Сделать видимым в меню'}
                          >
                            {!isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                                <span>В меню</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5 text-rose-400" />
                                <span>Скрыто</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Gold status toggle */}
                        <div className="pt-1">
                          <button
                            onClick={() => {
                              const nextGold = !isGold;
                              updateFood(cocktail.id, { isGold: nextGold });
                              showNotification(
                                nextGold
                                  ? `«${displayName}» выделен золотом`
                                  : `«${displayName}» снято золотое выделение`
                              );
                            }}
                            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer active:scale-95 border ${
                              isGold
                                ? 'bg-gradient-to-r from-amber-400 to-amber-300 text-neutral-950 font-bold border-amber-300 shadow-xs'
                                : 'bg-neutral-800 text-neutral-300 hover:text-amber-300 hover:bg-neutral-750 border-neutral-700'
                            }`}
                          >
                            <Sparkles className={`w-3.5 h-3.5 ${isGold ? 'text-neutral-950 fill-neutral-950' : 'text-amber-400'}`} />
                            <span>{isGold ? 'Золотое выделение (активно)' : '+ Выделить золотом'}</span>
                          </button>
                        </div>
                      </div>

                      {/* CARD MIDDLE: PRICE EDITING */}
                      <div className="py-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-xs font-medium text-neutral-300">
                            Цена напитка:
                          </span>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handlePriceStep(cocktail.price, -500, (p) => updateFood(cocktail.id, { price: p }))}
                              className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-700 cursor-pointer active:scale-95"
                            >
                              -500
                            </button>
                            <div className="flex items-center bg-neutral-950 border border-neutral-700 rounded-lg px-2.5 py-1.5 w-32 focus-within:border-amber-400">
                              <span className="text-xs text-neutral-400 font-mono mr-1.5">$</span>
                              <input
                                type="number"
                                value={cocktail.price}
                                onChange={(e) => {
                                  const val = parseInt(e.target.value, 10);
                                  updateFood(cocktail.id, { price: isNaN(val) ? 0 : val });
                                }}
                                className="w-full bg-transparent text-sm sm:text-base font-mono font-bold text-amber-300 focus:outline-none text-right"
                              />
                            </div>
                            <button
                              onClick={() => handlePriceStep(cocktail.price, 500, (p) => updateFood(cocktail.id, { price: p }))}
                              className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-700 cursor-pointer active:scale-95"
                            >
                              +500
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
