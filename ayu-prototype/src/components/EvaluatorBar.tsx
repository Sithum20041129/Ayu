import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Clock,
  RotateCcw,
  ShieldAlert,
  Store,
  Truck,
  Utensils,
  WifiOff,
  X,
} from 'lucide-react';
import { type EvaluatorRole, type ScreenId, useAyuStore } from '../context/AyuStore';

const ROLE_BUTTONS: { id: EvaluatorRole; label: string; icon: React.ReactNode }[] = [
  { id: 'donor', label: '1. Donor (Nimal)', icon: <Store className="w-3.5 h-3.5" /> },
  { id: 'volunteer', label: '2. Volunteer (Tharindu)', icon: <Truck className="w-3.5 h-3.5" /> },
  { id: 'kitchen', label: '3. Kitchen (Fathima)', icon: <Utensils className="w-3.5 h-3.5" /> },
];

const SCREEN_PILLS: { id: ScreenId; short: string }[] = [
  { id: 1, short: 'S1 Post' },
  { id: 2, short: 'S2 Feed' },
  { id: 3, short: 'S3 Claim' },
  { id: 4, short: 'S4 QR/PIN' },
  { id: 5, short: 'S5 SMS' },
  { id: 6, short: 'S6 Impact' },
];

export const EvaluatorBar: React.FC = () => {
  const {
    state,
    setRole,
    setScreen,
    toggleOfflineMode,
    triggerFlagUnsafeStress,
    triggerFastForwardClock,
    clearStressNotice,
    resetDemo,
  } = useAyuStore();

  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full bg-slate-900 text-slate-100 border-b border-slate-700 shadow-md z-30">
      <div className="max-w-5xl mx-auto px-3 py-2">
        {/* Top Row: Brand + Mobile Collapse Toggle */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-700 text-white text-[11px] font-bold tracking-wide uppercase">
              NEXUS 2026
            </span>
            <span className="text-xs sm:text-sm font-bold text-white truncate">
              AYU Evaluator Demo Bar
            </span>
            <span className="hidden md:inline text-[11px] text-slate-400">
              Zero-login · Shared localStorage state
            </span>
          </div>

          <div className="flex items-center gap-2">
            {state.clockOffsetMinutes > 0 && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-900/70 text-amber-200 border border-amber-700 countdown">
                +{state.clockOffsetMinutes}m clock
              </span>
            )}
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-600 transition cursor-pointer"
              title="Clear localStorage and reset corridor state"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="sm:hidden inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-600"
              aria-label="Toggle evaluator controls"
            >
              Controls
              {mobileOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Controls Grid */}
        <div className={`${mobileOpen ? 'flex' : 'hidden'} sm:flex flex-col gap-2 mt-2 pt-2 border-t border-slate-800`}>
          {/* Row 1: Role Switcher + Direct Screen Jump */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Role Switcher">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
                Role:
              </span>
              {ROLE_BUTTONS.map((btn) => {
                const active = state.role === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setRole(btn.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-400'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {btn.icon}
                    {btn.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1" aria-label="Screen Stepper">
              {SCREEN_PILLS.map((s) => {
                const active = state.screen === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScreen(s.id)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900'
                        : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    {s.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Stress Test Toggles */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mr-1 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              Stress Tests:
            </span>

            <button
              type="button"
              onClick={toggleOfflineMode}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                state.offlineMode
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700'
              }`}
            >
              <WifiOff className="w-3.5 h-3.5" />
              {state.offlineMode ? 'Offline Mode: ON (Restore)' : 'Drop Signal (Offline Mode)'}
            </button>

            <button
              type="button"
              onClick={triggerFlagUnsafeStress}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-950/80 hover:bg-red-900 text-red-100 border border-red-700 transition cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-red-300" />
              Flag Unsafe / Shorten Window
            </button>

            <button
              type="button"
              onClick={() => triggerFastForwardClock(30)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-950/80 hover:bg-amber-900 text-amber-100 border border-amber-700 transition cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              Fast-Forward Clock (+30m)
            </button>
          </div>
        </div>

        {/* Live Stress Notice Banner */}
        {state.lastStressNotice && (
          <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-100 text-xs flex items-center justify-between gap-2">
            <span className="font-medium">{state.lastStressNotice}</span>
            <button
              type="button"
              onClick={clearStressNotice}
              className="p-0.5 hover:bg-amber-400/20 rounded cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
