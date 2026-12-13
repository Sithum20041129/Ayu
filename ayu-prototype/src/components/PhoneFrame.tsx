import React, { useState } from 'react';
import {
  Award,
  BatteryCharging,
  Check,
  ClipboardCheck,
  Compass,
  Globe,
  Home,
  MessageCircleHeart,
  MessageSquare,
  PackageCheck,
  PlusCircle,
  Settings,
  ShieldCheck,
  Signal,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { type DonorTab, type KitchenTab, useAyuStore } from '../context/AyuStore';
import { I18N, type Lang } from '../data/i18n';
import { formatClockTime, getCorridorClockMinutes } from '../engine/aiRules';
import { AyuLogoMark } from './Illustrations';
import { OfflineBanner } from './OfflineBanner';

interface PhoneFrameProps {
  children: React.ReactNode;
}

const LANG_OPTIONS: { code: Lang; name: string; native: string }[] = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'si', name: 'Sinhala', native: 'සිංහල' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
];

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const { state, setLang, setScreen, setDonorTab, setKitchenTab } = useAyuStore();
  const t = I18N[state.lang];
  const [settingsOpen, setSettingsOpen] = useState(false);

  const showDonorNav = state.role === 'donor';
  const showVolunteerNav = state.role === 'volunteer';
  const showKitchenNav = state.role === 'kitchen';

  const donorBatchCount = state.listings.filter((l) => l.isPrimaryDonor).length;
  const kitchenSmsCount = state.kitchenMessages.length;

  const hasActiveClaim = Boolean(
    state.activeClaimId &&
      state.listings.some((l) => l.id === state.activeClaimId && l.status === 'claimed')
  );
  const hasInTransit = state.listings.some((l) => l.status === 'picked_up');
  const hasActiveVolunteerTask = hasActiveClaim || hasInTransit;

  const donorTabs: {
    id: DonorTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'home', label: t.navHome, icon: <Home className="w-5 h-5" /> },
    { id: 'post', label: t.navShare, icon: <PlusCircle className="w-5 h-5" /> },
    {
      id: 'track',
      label: t.navPackets,
      icon: <PackageCheck className="w-5 h-5" />,
      badge: donorBatchCount > 0 ? donorBatchCount : undefined,
    },
    {
      id: 'messages',
      label: t.navReceipts,
      icon: <MessageCircleHeart className="w-5 h-5" />,
      badge: kitchenSmsCount > 1 ? kitchenSmsCount : undefined,
    },
  ];

  const handleVolunteerActiveClick = () => {
    if (hasInTransit) {
      setScreen(4);
    } else {
      setScreen(3);
    }
  };

  const volunteerTabs: {
    id: string;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    dot?: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'v-home',
      label: t.navHome,
      icon: <Home className="w-5 h-5" />,
      active: state.screen === 0,
      onClick: () => setScreen(0),
    },
    {
      id: 'v-feed',
      label: t.navRescues,
      icon: <Compass className="w-5 h-5" />,
      active: state.screen === 2,
      onClick: () => setScreen(2),
    },
    {
      id: 'v-active',
      label: t.navActive,
      icon: <ClipboardCheck className="w-5 h-5" />,
      active: state.screen === 3 || state.screen === 4,
      dot: hasActiveVolunteerTask,
      onClick: handleVolunteerActiveClick,
    },
    {
      id: 'v-impact',
      label: t.navImpact,
      icon: <Award className="w-5 h-5" />,
      active: state.screen === 6,
      onClick: () => setScreen(6),
    },
  ];

  const kitchenTabs: {
    id: KitchenTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'home', label: t.navHome, icon: <Home className="w-5 h-5" /> },
    {
      id: 'sms',
      label: t.navSmsThread,
      icon: <MessageSquare className="w-5 h-5" />,
      badge: kitchenSmsCount,
    },
  ];

  const clockLabel = formatClockTime(getCorridorClockMinutes(state.clockOffsetMinutes), true);

  return (
    <div className="w-full flex-1 min-h-0 flex items-stretch sm:items-center justify-center sm:py-6 sm:px-4">
      {/* Friendly Consumer Mobile Frame (382x812 on Desktop, Pinned Edge-to-Edge Viewport on Mobile) */}
      <div className="w-full h-full sm:w-[382px] sm:h-[812px] bg-hs-cream-light sm:rounded-[40px] sm:border-[10px] sm:border-hs-teal sm:shadow-[0_24px_60px_-15px_rgba(20,83,45,0.28)] flex flex-col overflow-hidden relative">
        {/* Desktop Mobile Status Bar */}
        <div className="hidden sm:flex items-center justify-between px-5 pt-2.5 pb-1.5 bg-hs-cream-light text-hs-teal text-[11px] font-extrabold select-none shrink-0">
          <span className="countdown">{clockLabel}</span>
          <div className="w-20 h-4 bg-hs-teal/90 rounded-full" aria-hidden="true" />
          <div className="flex items-center gap-1.5">
            {state.offlineMode ? (
              <WifiOff className="w-3.5 h-3.5 text-hs-coral" />
            ) : (
              <Signal className="w-3.5 h-3.5 text-hs-teal" />
            )}
            <BatteryCharging className="w-4 h-4 text-hs-teal" />
          </div>
        </div>

        {/* Clean, Uncluttered Top Header */}
        <div className="bg-hs-cream-light px-4 pt-2 pb-2.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <AyuLogoMark className="w-9 h-9 shrink-0 drop-shadow-xs" />
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-display font-black text-xl text-hs-teal tracking-tight leading-none">
                AYU
              </span>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-hs-yellow text-hs-teal">
                {state.role === 'donor'
                  ? t.roleDonor
                  : state.role === 'kitchen'
                  ? t.roleKitchen
                  : t.roleRider}
              </span>
            </div>
          </div>

          {/* Single Clean Settings Button (Language + Accessibility + Privacy) */}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="Open settings and language"
            className="w-10 h-10 rounded-full bg-white hover:bg-hs-cream text-hs-teal flex items-center justify-center shadow-xs transition active:scale-95 cursor-pointer shrink-0"
          >
            <Settings className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Persistent Offline Sync Banner */}
        <OfflineBanner />

        {/* Main Scrollable Screen Viewport */}
        <main className="flex-1 min-h-0 overflow-y-auto phone-scroll bg-hs-cream-light">
          {children}
        </main>

        {/* Bottom Navigation — Donor (4 clear tabs, always pinned to bottom) */}
        {showDonorNav && (
          <nav
            className="bg-white/95 backdrop-blur-sm border-t border-hs-cream px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-4 gap-1 shrink-0 z-20"
            aria-label="Donor navigation"
          >
            {donorTabs.map((tab) => {
              const active = state.donorTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDonorTab(tab.id)}
                  className={`min-h-[54px] rounded-2xl relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold transition-all active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-hs-yellow-soft text-hs-teal'
                      : 'text-hs-muted hover:text-hs-teal hover:bg-hs-cream-light'
                  }`}
                >
                  <div className="relative">
                    <span className={active ? 'text-hs-coral' : ''}>{tab.icon}</span>
                    {tab.badge !== undefined && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-hs-coral text-white text-[10px] font-extrabold flex items-center justify-center countdown shadow-xs">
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

        {/* Bottom Navigation — Volunteer (4 clear tabs, always pinned to bottom) */}
        {showVolunteerNav && (
          <nav
            className="bg-white/95 backdrop-blur-sm border-t border-hs-cream px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-4 gap-1 shrink-0 z-20"
            aria-label="Volunteer navigation"
          >
            {volunteerTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={tab.onClick}
                className={`min-h-[54px] rounded-2xl relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold transition-all active:scale-95 cursor-pointer ${
                  tab.active
                    ? 'bg-hs-yellow-soft text-hs-teal'
                    : 'text-hs-muted hover:text-hs-teal hover:bg-hs-cream-light'
                }`}
              >
                <div className="relative">
                  <span className={tab.active ? 'text-hs-coral' : ''}>{tab.icon}</span>
                  {tab.dot && (
                    <span className="w-2.5 h-2.5 rounded-full bg-hs-coral absolute -top-0.5 -right-1 ring-2 ring-white" />
                  )}
                </div>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        )}

        {/* Bottom Navigation — Partner Kitchen (2 clear tabs, always pinned to bottom) */}
        {showKitchenNav && (
          <nav
            className="bg-white/95 backdrop-blur-sm border-t border-hs-cream px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2 shrink-0 z-20"
            aria-label="Kitchen navigation"
          >
            {kitchenTabs.map((tab) => {
              const active = state.kitchenTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setKitchenTab(tab.id)}
                  className={`min-h-[52px] rounded-2xl relative flex items-center justify-center gap-2 text-xs font-extrabold transition-all active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-hs-yellow-soft text-hs-teal'
                      : 'text-hs-muted hover:text-hs-teal hover:bg-hs-cream-light'
                  }`}
                >
                  <span className={active ? 'text-hs-coral' : ''}>{tab.icon}</span>
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-hs-coral text-white text-[10px] font-extrabold flex items-center justify-center countdown">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}

        {/* Settings Bottom Sheet (Language, Accessibility, Privacy & Honest AI) */}
        {settingsOpen && (
          <div
            className="absolute inset-0 z-40 bg-hs-teal/40 backdrop-blur-[2px] flex items-end justify-center"
            onClick={() => setSettingsOpen(false)}
          >
            <div
              className="w-full bg-hs-cream-light rounded-t-[32px] p-5 space-y-5 shadow-2xl animate-hs-in max-h-[85%] overflow-y-auto phone-scroll"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-hs-teal">{t.settingsTitle}</h2>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Close settings"
                  className="w-9 h-9 rounded-full bg-white text-hs-teal flex items-center justify-center shadow-xs cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Language Section */}
              <div className="space-y-2.5">
                <span className="text-xs font-extrabold text-hs-muted uppercase tracking-wider flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-hs-coral" />
                  {t.settingsLang}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {LANG_OPTIONS.map((opt) => {
                    const active = state.lang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setLang(opt.code)}
                        className={`min-h-[58px] p-2.5 rounded-2xl flex flex-col items-center justify-center gap-0.5 transition active:scale-95 cursor-pointer ${
                          active
                            ? 'bg-hs-teal text-white shadow-xs'
                            : 'bg-white text-hs-teal hover:bg-hs-cream'
                        }`}
                      >
                        <span className="text-sm font-extrabold">{opt.native}</span>
                        <span
                          className={`text-[10px] font-semibold ${
                            active ? 'text-hs-yellow' : 'text-hs-muted'
                          }`}
                        >
                          {opt.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Built for Everyone (Accessibility & Inclusion) */}
              <div className="hs-card-sm p-4 space-y-2.5">
                <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-hs-coral" />
                  {t.settingsDesignedTitle}
                </span>
                <ul className="space-y-1.5 text-xs text-hs-charcoal/85">
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-hs-teal shrink-0 mt-0.5" />
                    <span>{t.settingsDesigned1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-hs-teal shrink-0 mt-0.5" />
                    <span>{t.settingsDesigned2}</span>
                  </li>
                </ul>
              </div>

              {/* Honest AI & Prototype Disclosure */}
              <div className="p-4 rounded-2xl bg-hs-lavender space-y-1.5">
                <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-hs-lavender-dark" />
                  {t.settingsHonestTitle}
                </span>
                <p className="text-[11px] font-medium text-hs-charcoal/85 leading-relaxed">
                  {t.settingsHonestBody}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
