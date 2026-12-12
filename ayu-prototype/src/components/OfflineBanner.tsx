import React from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';

export const OfflineBanner: React.FC = () => {
  const { state, syncOfflineQueueNow } = useAyuStore();
  const t = I18N[state.lang];

  if (!state.offlineMode && state.offlineQueue.length === 0) {
    return null;
  }

  return (
    <div
      className="mx-4 mb-2 px-3.5 py-2.5 rounded-2xl bg-hs-yellow-soft border border-hs-yellow/60 text-hs-teal flex items-center justify-between gap-2 shadow-xs"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-full bg-hs-yellow text-hs-teal flex items-center justify-center shrink-0">
          <WifiOff className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-extrabold leading-tight truncate">
            {state.offlineMode ? t.offlineBanner : `${state.offlineQueue.length} ${t.offlineQueued}`}
          </p>
          {state.offlineQueue.length > 0 && (
            <p className="text-[11px] text-hs-muted truncate">
              {state.offlineQueue.length} saved locally · 4-digit PIN works offline
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={syncOfflineQueueNow}
        className="shrink-0 min-h-[36px] px-3 py-1 rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-bold inline-flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        {t.syncNow}
      </button>
    </div>
  );
};
