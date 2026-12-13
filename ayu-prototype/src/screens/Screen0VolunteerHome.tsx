import React from 'react';
import {
  ArrowRight,
  Compass,
  Flame,
  Gift,
  Hourglass,
  Lock,
  Sparkles,
  Truck,
} from 'lucide-react';
import { ScooterHeroIllustration } from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { formatSecondsToMMSS, rankCorridorListings } from '../engine/aiRules';

export const Screen0VolunteerHome: React.FC = () => {
  const { state, setScreen, setKitchenTab, toggleGuideMode } = useAyuStore();
  const t = I18N[state.lang];

  const { ranked } = rankCorridorListings(state.listings, state.clockOffsetMinutes);

  const activeClaim = state.activeClaimId
    ? state.listings.find((l) => l.id === state.activeClaimId && l.status === 'claimed') ?? null
    : null;
  const inTransitRescue = state.listings.find((l) => l.status === 'picked_up') ?? null;

  const missionPct = Math.min(
    100,
    Math.round((state.mission.currentMeals / state.mission.targetMeals) * 100)
  );

  const isGuided = state.guideMode;

  return (
    <div className="px-4 pt-1 pb-7 space-y-4 animate-hs-in">
      {isGuided && (
        <StepGuideCard
          roleLabel="Volunteer"
          step={1}
          totalSteps={1}
          instruction={
            activeClaim
              ? 'You have a pickup on hold. Tap "Continue to Pickup Details" below.'
              : inTransitRescue
              ? 'Food is on your scooter. Tap "Open Kitchen SMS" below to finish.'
              : 'Tap "Find Nearby Food" below to pick up extra food near you.'
          }
          onShowAll={toggleGuideMode}
        />
      )}

      {/* Warm Greeting Hero */}
      <section className="rounded-3xl p-5 bg-hs-lavender flex items-center gap-3.5">
        <ScooterHeroIllustration className="w-20 h-20 shrink-0 animate-hs-float" />
        <div className="space-y-1 min-w-0">
          <h1 className="text-xl font-black text-hs-teal leading-tight">{t.vHomeHi}</h1>
          <p className="text-xs font-semibold text-hs-charcoal/85 leading-relaxed">
            {t.vHomeDesc}
          </p>
        </div>
      </section>

      {/* Active Hold / Delivery Live Banner (Shows Live Ticking Timer!) */}
      {activeClaim && (
        <section className="rounded-3xl p-4 bg-hs-yellow-soft space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
              <Hourglass className="w-4 h-4 text-hs-coral" />
              {t.vHomeActiveHold} ·{' '}
              <span className="countdown">{formatSecondsToMMSS(state.claimHoldSeconds)}</span>
            </span>
            <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-white text-hs-teal">
              {t.vHomePenaltyFree}
            </span>
          </div>
          <p className="text-xs font-semibold text-hs-charcoal leading-snug">
            <strong>{activeClaim.businessName}</strong> ({activeClaim.weightKg} kg)
          </p>
          <button
            type="button"
            onClick={() => setScreen(3)}
            className="w-full min-h-[48px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-xs transition active:scale-95 cursor-pointer"
          >
            {t.vHomeContinueBrief}
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {!activeClaim && inTransitRescue && (
        <section className="rounded-3xl p-4 bg-hs-green-soft space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-hs-coral" />
              {t.vHomeDeliveryOnScooter}
            </span>
          </div>
          <p className="text-xs font-semibold text-hs-charcoal leading-snug">
            <strong>{inTransitRescue.businessName}</strong> ({inTransitRescue.weightKg} kg)
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScreen(4)}
              className="flex-1 min-h-[46px] rounded-full bg-hs-teal text-white text-xs font-extrabold cursor-pointer"
            >
              {t.vHomeViewRoute}
            </button>
            <button
              type="button"
              onClick={() => setKitchenTab('sms')}
              className="flex-1 min-h-[46px] rounded-full bg-white text-hs-teal text-xs font-extrabold shadow-xs cursor-pointer"
            >
              {t.s6OpenSms} →
            </button>
          </div>
        </section>
      )}

      {/* Primary Action Card: Find Rescues Near Me */}
      {(!isGuided || (!activeClaim && !inTransitRescue)) && (
      <section className="hs-card p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-hs-lavender text-hs-lavender-dark">
            <Sparkles className="w-3.5 h-3.5" />
            Scooter fit
          </span>
          <span className="text-xs font-extrabold text-hs-coral countdown">{ranked.length}</span>
        </div>

        <div>
          <h2 className="text-lg font-black text-hs-teal leading-snug">{t.vHomeBrowseTitle}</h2>
          <p className="text-xs text-hs-muted mt-1 leading-relaxed">{t.vHomeBrowseDesc}</p>
        </div>

        <button
          type="button"
          onClick={() => setScreen(2)}
          className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
        >
          <Compass className="w-5 h-5" />
          {t.vHomeBrowseBtn}
        </button>
      </section>
      )}

      {/* M-2 Neighbourhood Mission Card */}
      {!isGuided && (
      <>
      <section className="rounded-3xl p-4 bg-hs-yellow-soft space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
            <Gift className="w-4 h-4 text-hs-coral" />
            {t.s2MissionLabel}
          </span>
          <span className="text-xs font-black text-hs-teal countdown bg-white/80 px-2.5 py-0.5 rounded-full">
            {state.mission.currentMeals} / {state.mission.targetMeals}
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-white/85 overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-hs-coral transition-[width] duration-500"
            style={{ width: `${missionPct}%` }}
          />
        </div>

        <p className="text-[11px] font-semibold text-hs-charcoal/80 leading-snug">
          {t.vHomeMissionSub}
        </p>
      </section>

      {/* Compact Gamification Strip (M-1 Streak & M-3 Private Score) */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setScreen(6)}
          className="hs-card-sm p-4 text-left space-y-1.5 hover:bg-white/80 transition active:scale-[0.98] cursor-pointer"
        >
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-hs-coral uppercase">
            <Flame className="w-3.5 h-3.5" />
            {t.vHomeStreakLabel}
          </span>
          <p className="text-xl font-black font-display text-hs-teal countdown">
            {state.volunteer.weeklyStreak} {t.s6Weeks}
          </p>
          <p className="text-[11px] font-semibold text-hs-muted">{t.vHomeRestReady}</p>
        </button>

        <button
          type="button"
          onClick={() => setScreen(6)}
          className="hs-card-sm p-4 text-left space-y-1.5 hover:bg-white/80 transition active:scale-[0.98] cursor-pointer"
        >
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-hs-lavender-dark uppercase">
            <Lock className="w-3.5 h-3.5" />
            {t.vHomePrivateLabel}
          </span>
          <p className="text-xl font-black font-display text-hs-teal countdown">
            {state.volunteer.reliabilityScore} / 100
          </p>
          <p className="text-[11px] font-semibold text-hs-muted">{t.vHomeColdBagUnlocked}</p>
        </button>
      </div>
      </>
      )}
    </div>
  );
};
