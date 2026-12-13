import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  RotateCcw,
  ShieldAlert,
  Store,
  Truck,
  Utensils,
  WifiOff,
  X,
} from 'lucide-react';
import { type EvaluatorRole, useAyuStore } from '../context/AyuStore';

const ROLE_BUTTONS: { id: EvaluatorRole; label: string; sub: string; icon: React.ReactNode }[] = [
  { id: 'donor', label: '1. Donor', sub: 'Nimal', icon: <Store className="w-3.5 h-3.5" /> },
  { id: 'volunteer', label: '2. Volunteer', sub: 'Tharindu', icon: <Truck className="w-3.5 h-3.5" /> },
  { id: 'kitchen', label: '3. Kitchen', sub: 'Fathima', icon: <Utensils className="w-3.5 h-3.5" /> },
];

export const EvaluatorBar: React.FC = () => {
  const {
    state,
    setRole,
    toggleGuideMode,
    toggleOfflineMode,
    triggerFlagUnsafeStress,
    triggerFastForwardClock,
    clearStressNotice,
    resetDemo,
  } = useAyuStore();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Live End-to-End Journey Status for Evaluators
  const hasPosted = Boolean(state.donorPublishedId) || state.listings.some((l) => l.isPrimaryDonor);
  const hasClaimed =
    Boolean(state.activeClaimId) ||
    state.listings.some((l) => l.status === 'claimed' || l.status === 'picked_up' || l.status === 'delivered');
  const hasHandedOff =
    Boolean(state.handoffCompletedId) ||
    state.listings.some((l) => l.status === 'picked_up' || l.status === 'delivered');
  const hasConfirmed =
    Boolean(state.kitchenConfirmedId) || state.listings.some((l) => l.status === 'delivered');

  const journeySteps = [
    { label: 'Post', done: hasPosted },
    { label: 'Pick Up', done: hasClaimed },
    { label: 'Verify', done: hasHandedOff },
    { label: 'Confirm', done: hasConfirmed },
  ];

  return (
    <header className="w-full bg-hs-teal text-white shadow-sm z-30">
      <div className="max-w-5xl mx-auto px-3.5 py-2.5">
        {/* Top Row: Brand + Live Journey Progress + Reset */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-hs-yellow text-hs-teal text-[11px] font-extrabold tracking-wide uppercase font-display shrink-0">
              NEXUS 2026
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-white truncate font-display">
              AYU Phone Simulator
            </span>
          </div>

          {/* Live End-to-End Journey Checklist (Desktop) */}
          <div
            className="hidden md:flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full"
            aria-label="Demo journey progress"
          >
            {journeySteps.map((js, idx) => (
              <React.Fragment key={js.label}>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                    js.done ? 'text-hs-yellow' : 'text-white/55'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {js.label}
                </span>
                {idx < journeySteps.length - 1 && (
                  <span className="text-white/25 text-[10px]">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {state.clockOffsetMinutes > 0 && (
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-hs-yellow/20 text-hs-yellow border border-hs-yellow/40 countdown">
                +{state.clockOffsetMinutes}m
              </span>
            )}
            <button
              type="button"
              onClick={toggleGuideMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition active:scale-95 cursor-pointer ${
                state.guideMode
                  ? 'bg-hs-yellow text-hs-teal shadow-xs'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title="Turn step-by-step instructions on or off"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{state.guideMode ? 'Guide: ON' : 'Guide: OFF'}</span>
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition active:scale-95 cursor-pointer"
              title="Reset the entire demo back to the start"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="sm:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold"
              aria-label="Toggle simulator controls"
            >
              Controls
              {mobileOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Controls Grid: Role Switcher + Stress Tests */}
        <div
          className={`${
            mobileOpen ? 'flex' : 'hidden'
          } sm:flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-2.5 pt-2.5 border-t border-white/10`}
        >
          {/* Switch Persona (Clean, single way to switch roles) */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Switch persona">
            <span className="text-[11px] font-bold text-hs-green uppercase tracking-wider mr-1">
              View as:
            </span>
            {ROLE_BUTTONS.map((btn) => {
              const active = state.role === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setRole(btn.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-hs-coral text-white shadow-xs'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {btn.icon}
                  <span>{btn.label}</span>
                  <span className={`text-[10px] ${active ? 'text-white/90' : 'text-white/60'}`}>
                    ({btn.sub})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scenario 2 Stress Tests */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-hs-yellow uppercase tracking-wider mr-0.5 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              Stress:
            </span>

            <button
              type="button"
              onClick={toggleOfflineMode}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold transition active:scale-95 cursor-pointer ${
                state.offlineMode
                  ? 'bg-hs-yellow text-hs-teal'
                  : 'bg-white/10 text-white/90 hover:bg-white/20'
              }`}
            >
              <WifiOff className="w-3 h-3" />
              {state.offlineMode ? 'Offline: ON' : 'Offline'}
            </button>

            <button
              type="button"
              onClick={triggerFlagUnsafeStress}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-hs-coral/25 hover:bg-hs-coral/40 text-hs-peach border border-hs-coral/40 transition active:scale-95 cursor-pointer"
            >
              <AlertTriangle className="w-3 h-3 text-hs-yellow" />
              Shorten -30m
            </button>

            <button
              type="button"
              onClick={() => triggerFastForwardClock(30)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-hs-yellow/15 hover:bg-hs-yellow/25 text-hs-yellow border border-hs-yellow/35 transition active:scale-95 cursor-pointer"
            >
              <Clock className="w-3 h-3" />
              +30m Clock
            </button>
          </div>
        </div>

        {/* Live Stress Notice Banner */}
        {state.lastStressNotice && (
          <div className="mt-2.5 px-3.5 py-2 rounded-2xl bg-hs-yellow text-hs-teal text-xs flex items-center justify-between gap-2 shadow-xs">
            <span className="font-bold">{state.lastStressNotice}</span>
            <button
              type="button"
              onClick={clearStressNotice}
              className="p-1 hover:bg-black/10 rounded-full cursor-pointer shrink-0"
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
