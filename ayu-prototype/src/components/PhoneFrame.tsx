import React from 'react';
import {
  Award,
  BatteryCharging,
  ClipboardCheck,
  Leaf,
  ListFilter,
  MessageSquareText,
  PackageCheck,
  PlusCircle,
  QrCode,
  Signal,
  WifiOff,
} from 'lucide-react';
import { type DonorTab, type ScreenId, useAyuStore } from '../context/AyuStore';
import { I18N, LANG_LABELS, type Lang } from '../data/i18n';
import { formatClockTime, getCorridorClockMinutes } from '../engine/aiRules';
import { OfflineBanner } from './OfflineBanner';

interface PhoneFrameProps {
  children: React.ReactNode;
}

const LANGS: Lang[] = ['en', 'si', 'ta'];

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const { state, setLang, setScreen, setDonorTab } = useAyuStore();
  const t = I18N[state.lang];

  const showVolunteerNav = state.role === 'volunteer';
  const showDonorNav = state.role === 'donor';

  const donorBatchCount = state.listings.filter((l) => l.isPrimaryDonor).length;
  const kitchenSmsCount = state.kitchenMessages.length;

  const donorTabs: {
    id: DonorTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'post', label: 'Post', icon: <PlusCircle className="w-4 h-4" /> },
    {
      id: 'track',
      label: 'Packets',
      icon: <PackageCheck className="w-4 h-4" />,
      badge: donorBatchCount > 0 ? donorBatchCount : undefined,
    },
    {
      id: 'messages',
      label: 'Kitchen SMS',
      icon: <MessageSquareText className="w-4 h-4" />,
      badge: kitchenSmsCount > 1 ? kitchenSmsCount : undefined,
    },
  ];

  const volunteerTabs: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
    { id: 2, label: 'Feed', icon: <ListFilter className="w-4 h-4" /> },
    { id: 3, label: 'Claim', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 4, label: 'Handoff', icon: <QrCode className="w-4 h-4" /> },
    { id: 6, label: 'Impact', icon: <Award className="w-4 h-4" /> },
  ];

  // Shared deterministic corridor clock (synced with Screen 1 cooked-time intervals)
  const clockLabel = formatClockTime(getCorridorClockMinutes(state.clockOffsetMinutes), true);

  return (
    <div className="w-full flex-1 flex items-start sm:items-center justify-center sm:py-5 sm:px-4">
      {/* Crisp 360x800 Android Frame on Desktop; Edge-to-Edge Full Screen on Mobile */}
      <div className="w-full min-h-[calc(100dvh-52px)] sm:min-h-0 sm:w-[360px] sm:h-[800px] bg-surface sm:rounded-[34px] sm:border-[8px] sm:border-slate-900 sm:shadow-2xl flex flex-col overflow-hidden relative">
        {/* Desktop Android Status Bar */}
        <div className="hidden sm:flex items-center justify-between px-4 py-1.5 bg-slate-900 text-white text-[11px] font-semibold select-none shrink-0">
          <span className="countdown">{clockLabel}</span>
          <div className="w-16 h-3.5 bg-slate-800 rounded-full" aria-hidden="true" />
          <div className="flex items-center gap-1.5">
            {state.offlineMode ? (
              <WifiOff className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Signal className="w-3.5 h-3.5 text-emerald-400" />
            )}
            <BatteryCharging className="w-3.5 h-3.5 text-slate-200" />
          </div>
        </div>

        {/* App Top Header with Trilingual Switcher */}
        <div className="bg-safe text-white px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5 text-emerald-200" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight leading-none">AYU</span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white/15 text-emerald-100">
                  {state.role === 'donor'
                    ? 'Donor'
                    : state.role === 'kitchen'
                    ? 'SMS Kit'
                    : 'Rider'}
                </span>
              </div>
              <p className="text-[11px] text-emerald-100/90 truncate mt-0.5 leading-tight">
                {t.appTagline}
              </p>
            </div>
          </div>

          {/* Trilingual Toggle (EN / සිං / தமி) */}
          <div
            className="inline-flex items-center bg-black/25 p-0.5 rounded-lg border border-white/15 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            {LANGS.map((code) => {
              const active = state.lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-white text-safe shadow-xs'
                      : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  {LANG_LABELS[code]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Persistent Offline Sync Banner */}
        <OfflineBanner />

        {/* Main Scrollable Screen Viewport */}
        <main className="flex-1 overflow-y-auto phone-scroll bg-surface">
          {children}
        </main>

        {/* Bottom Navigation for Donor Role (48dp touch targets) */}
        {showDonorNav && (
          <nav
            className="bg-white border-t border-slate-200 grid grid-cols-3 shrink-0"
            aria-label="Donor navigation"
          >
            {donorTabs.map((tab) => {
              const active = state.donorTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDonorTab(tab.id)}
                  className={`min-h-[52px] relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'text-safe bg-safe-soft/70 border-t-2 border-safe'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <div className="relative">
                    {tab.icon}
                    {tab.badge !== undefined && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-safe text-white text-[9px] font-bold flex items-center justify-center countdown">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Bottom Navigation for Volunteer Role (48dp touch targets) */}
        {showVolunteerNav && (
          <nav
            className="bg-white border-t border-slate-200 grid grid-cols-4 shrink-0"
            aria-label="Volunteer navigation"
          >
            {volunteerTabs.map((tab) => {
              const active = state.screen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScreen(tab.id)}
                  className={`min-h-[52px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition cursor-pointer ${
                    active
                      ? 'text-safe bg-safe-soft/70 border-t-2 border-safe'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
};
