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
      className="bg-offline text-white px-3 py-2 flex items-center justify-between gap-2 border-b border-slate-600"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2 min-w-0">
        <WifiOff className="w-4 h-4 text-amber-300 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold leading-tight truncate">
            {state.offlineMode ? t.offlineBanner : `${state.offlineQueue.length} ${t.offlineQueued}`}
          </p>
          {state.offlineQueue.length > 0 && (
            <p className="text-[11px] text-slate-300 truncate">
              {state.offlineQueue.length} item(s) cached locally · 4-digit PIN works offline
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={syncOfflineQueueNow}
        className="shrink-0 min-h-[36px] px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        {t.syncNow}
      </button>
    </div>
  );
};
