import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  DoorOpen,
  Flame,
  Gift,
  Hourglass,
  Navigation,
  Package,
  Phone,
  ShieldCheck,
  Snowflake,
} from 'lucide-react';
import { ScooterHeroIllustration } from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import {
  calculateFreshnessWindow,
  formatMinutesToClock,
  formatSecondsToMMSS,
  selectActiveRecipientHub,
} from '../engine/aiRules';

export const Screen3SoftClaim: React.FC = () => {
  const {
    state,
    releaseSoftClaim,
    proceedToHandoff,
    setScreen,
    softClaimListing,
    toggleGuideMode,
    nextGuideStep,
    prevGuideStep,
  } = useAyuStore();
  const t = I18N[state.lang];
  const [showMissionDetails, setShowMissionDetails] = useState(false);
  const guideStep = Math.min(2, Math.max(1, state.guideStepByScreen[3] ?? 1));

  const claimed = state.listings.find((l) => l.id === state.activeClaimId);

  if (!claimed) {
    const firstOpen = state.listings.find((l) => l.status === 'open' && l.weightKg <= 12);
    return (
      <div className="px-4 pt-3 pb-7 space-y-4 animate-hs-in">
        {state.guideMode && (
          <StepGuideCard
            roleLabel="Volunteer"
            step={1}
            totalSteps={1}
            instruction="No pickup claimed yet. Tap 'Find Nearby Food' below to pick one."
            onShowAll={toggleGuideMode}
          />
        )}
        <div className="hs-card p-6 text-center space-y-4">
          <ScooterHeroIllustration className="w-24 h-24 mx-auto animate-hs-float" />
          <div className="space-y-1.5">
            <h1 className="text-lg font-black text-hs-teal">{t.s3EmptyTitle}</h1>
            <p className="text-xs text-hs-muted leading-relaxed max-w-[260px] mx-auto">
              {t.s3EmptyDesc}
            </p>
          </div>
          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setScreen(2)}
              className="w-full min-h-[52px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-xs transition active:scale-[0.98] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.s3BrowseBtn}
            </button>
            {firstOpen && (
              <button
                type="button"
                onClick={() => softClaimListing(firstOpen.id)}
                className="w-full min-h-[48px] rounded-full bg-hs-cream hover:bg-hs-yellow-soft text-hs-teal text-xs font-extrabold transition cursor-pointer"
              >
                Quick Soft-Claim: {firstOpen.businessName}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const freshness = calculateFreshnessWindow({
    category: claimed.category,
    storage: claimed.storage,
    elapsedMinutes: claimed.elapsedMinutes,
    shortenedMinutes: claimed.shortenedMinutes,
    clockOffsetMinutes: state.clockOffsetMinutes,
    baseRemainingOverride: claimed.baseRemainingOverride,
  });

  const hubRoute = selectActiveRecipientHub(freshness.remainingMinutes);

  const handlingAnswers = [
    claimed.handlingChecks.cookedWithinWindow,
    claimed.handlingChecks.holdingTemp,
    claimed.handlingChecks.dietaryAndAllergens,
    `Window closes in ${formatMinutesToClock(freshness.remainingMinutes)} (${
      freshness.band === 'safe' ? 'safe margin' : 'priority pickup'
    })`,
  ];

  const missionPct = Math.min(
    100,
    Math.round((state.mission.currentMeals / state.mission.targetMeals) * 100)
  );

  const badgeTone =
    freshness.band === 'safe'
      ? 'bg-hs-green-soft text-hs-teal'
      : freshness.band === 'warn'
      ? 'bg-hs-yellow-soft text-warn'
      : 'bg-hs-peach-soft text-danger';

  const isGuided = state.guideMode;
  const showStep1 = !isGuided || guideStep === 1;
  const showStep2 = !isGuided || guideStep === 2;

  return (
    <div className="px-4 pt-1 pb-7 space-y-4 animate-hs-in">
      {isGuided && (
        <StepGuideCard
          roleLabel="Volunteer"
          step={guideStep}
          totalSteps={2}
          instruction={
            guideStep === 1
              ? 'Check where to pick up the food and who to call, then tap "Next".'
              : 'Read the food safety checks below, then tap "I Arrived at Pickup".'
          }
          onBack={guideStep > 1 ? () => prevGuideStep(3) : undefined}
          onNext={guideStep < 2 ? () => nextGuideStep(3, 2) : undefined}
          onShowAll={toggleGuideMode}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl font-black text-hs-teal leading-tight">{t.s3BriefTitle}</h1>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full countdown ${badgeTone}`}
        >
          <Clock className="w-3.5 h-3.5" />
          {formatMinutesToClock(freshness.remainingMinutes)} {t.s2WindowLeft}
        </span>
      </div>

      {/* Warm Yellow Soft-Claim Hold Strip */}
      <section className="rounded-3xl px-4 py-3 bg-hs-yellow-soft flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-hs-yellow text-hs-teal flex items-center justify-center shrink-0">
            <Hourglass className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-base font-black text-hs-teal countdown leading-tight">
              Held {formatSecondsToMMSS(state.claimHoldSeconds)}
            </p>
            <p className="text-[11px] font-bold text-hs-muted truncate">{t.s3HoldTimerLabel}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={releaseSoftClaim}
          className="shrink-0 min-h-[42px] px-4 rounded-full bg-white hover:bg-hs-cream text-hs-teal text-xs font-extrabold shadow-xs transition active:scale-95 cursor-pointer"
        >
          {t.s3ReleaseFree}
        </button>
      </section>

      {/* Auto Re-route / Expiry Stress Alert */}
      {freshness.isExpired ? (
        <div className="p-4 rounded-3xl bg-danger text-white flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-hs-yellow" />
          <div>
            <p className="text-sm font-extrabold">Freshness window expired (0m left)</p>
            <p className="text-xs text-white/90 mt-0.5 leading-relaxed">
              Pickup is blocked for food safety. Tap Release Free with zero penalty.
            </p>
          </div>
        </div>
      ) : hubRoute.isRerouted ? (
        <div className="p-4 rounded-3xl bg-hs-peach-soft text-hs-teal flex items-start gap-3">
          <Navigation className="w-5 h-5 text-hs-coral shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-extrabold text-hs-coral">Auto re-routed to nearer kitchen</p>
            <p className="text-xs font-medium text-hs-charcoal mt-0.5 leading-snug">
              {hubRoute.reason}
            </p>
          </div>
        </div>
      ) : null}

      {/* Unlocked Pickup Details Card */}
      {showStep1 && (
      <section className="hs-card p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-hs-green-soft text-hs-teal">
            {t.s3UnlockedBrief}
          </span>
          <span className="text-xs font-extrabold text-hs-teal countdown bg-hs-cream-light px-2.5 py-1 rounded-full">
            PIN {claimed.backupPin}
          </span>
        </div>

        <div>
          <h2 className="text-base font-black text-hs-teal leading-snug">
            {claimed.businessName} — {claimed.area}
          </h2>
          <p className="text-xs font-semibold text-hs-muted mt-0.5">{claimed.title}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-hs-cream-light text-hs-coral flex items-center justify-center shrink-0">
              <DoorOpen className="w-4 h-4" />
            </span>
            <p className="text-xs font-semibold text-hs-charcoal leading-snug pt-1.5">
              {claimed.pickupGate}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-8 h-8 rounded-full bg-hs-cream-light text-hs-teal flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-hs-teal font-extrabold truncate">
                  Contact: {claimed.donorName}
                </p>
                <p className="text-[11px] font-semibold text-hs-muted countdown">
                  {claimed.contactPhone}
                </p>
              </div>
            </div>
            <a
              href={`tel:${claimed.contactPhone.replace(/\s+/g, '')}`}
              aria-label={`Call ${claimed.donorName}`}
              className="w-10 h-10 rounded-full bg-hs-green-soft hover:bg-hs-green text-hs-teal flex items-center justify-center shrink-0 transition"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-full bg-hs-cream-light text-hs-teal flex items-center justify-center shrink-0">
              <Package className="w-4 h-4" />
            </span>
            <p className="text-xs font-semibold text-hs-charcoal leading-snug pt-1">
              Ask for: {claimed.handlingChecks.packaging.split('·')[0].trim()} (~{claimed.weightKg}{' '}
              kg · ~{claimed.estimatedMeals} meals)
            </p>
          </div>
        </div>

        {/* Assigned Drop-Off Hub */}
        <div className="p-3.5 rounded-2xl bg-hs-cream-light flex items-start gap-3">
          <Navigation className="w-4 h-4 text-hs-coral shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold text-hs-coral uppercase tracking-wider">
              {t.s3DropoffHub}{hubRoute.isRerouted ? ' · Re-routed' : ''}
            </p>
            <p className="text-sm font-extrabold text-hs-teal leading-snug mt-0.5">
              {hubRoute.hub.hubName}
            </p>
            <p className="text-xs font-medium text-hs-muted">
              {hubRoute.hub.contactName} · {hubRoute.hub.distanceFromNugegodaKm} km from pickup
            </p>
          </div>
        </div>
      </section>
      )}

      {/* Insulated Bag Reminder Pill */}
      {showStep1 && claimed.coldBagRecommended && (
        <div className="px-4 py-3 rounded-full bg-hs-lavender text-hs-teal flex items-center justify-center gap-2 text-xs font-extrabold">
          {claimed.storage === 'hot' ? (
            <Flame className="w-4 h-4 text-hs-coral shrink-0" />
          ) : (
            <Snowflake className="w-4 h-4 text-hs-teal shrink-0" />
          )}
          <span>
            {claimed.storage === 'hot' ? t.s3BagReminderHot : t.s3BagReminderCold}
          </span>
        </div>
      )}

      {/* Donor's 4 Handling Answers */}
      {showStep2 && (
      <section className="hs-card p-4 space-y-3">
        <h3 className="text-xs font-extrabold text-hs-teal uppercase tracking-wider">
          {t.s3FoodChecksTitle}
        </h3>
        <div className="space-y-2.5">
          {handlingAnswers.map((answer, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs">
              <span className="w-5 h-5 rounded-full bg-hs-green-soft text-hs-teal flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3" />
              </span>
              <span className="text-hs-charcoal font-medium leading-snug">{answer}</span>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* Expandable M-2 Neighbourhood Mission Card */}
      {!isGuided && (
      <section className="hs-card overflow-hidden">
        <button
          type="button"
          onClick={() => setShowMissionDetails((v) => !v)}
          aria-expanded={showMissionDetails}
          className="w-full p-4 text-left space-y-2.5 hover:bg-hs-cream-light/60 transition cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal">
              {t.s2MissionLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-black text-hs-coral countdown">
              {missionPct}%
              {showMissionDetails ? (
                <ChevronUp className="w-4 h-4 text-hs-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-hs-muted" />
              )}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-hs-cream overflow-hidden">
            <div
              className="h-full bg-hs-teal rounded-full transition-[width] duration-500"
              style={{ width: `${missionPct}%` }}
            />
          </div>

          <p className="text-xs text-hs-muted countdown leading-snug">
            Nugegoda &amp; Moratuwa:{' '}
            <strong className="font-extrabold text-hs-teal">
              {state.mission.currentMeals} / {state.mission.targetMeals}
            </strong>{' '}
            meals this week (+{claimed.estimatedMeals} on delivery)
          </p>
        </button>

        {showMissionDetails && (
          <div className="px-4 pb-4 pt-3 border-t border-hs-cream bg-hs-cream-light/70 space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-hs-coral" />
                  Collective Rewards at {state.mission.targetMeals} Meals
                </span>
                <span className="text-[11px] font-extrabold text-hs-coral countdown">
                  {Math.max(0, state.mission.targetMeals - state.mission.currentMeals)} to go
                </span>
              </div>
              <ul className="space-y-1 text-xs text-hs-charcoal/85 pl-5 list-disc">
                <li>Partner kitchen LP gas refill funded</li>
                <li>2 insulated cold-bags for the corridor rider crew</li>
                <li>Opt-in community story shared with kitchen consent</li>
              </ul>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-hs-cream">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-hs-teal">
                  Corridor Coverage (Weekly Improvement)
                </span>
                <span className="text-[10px] font-bold text-hs-muted">Before Sunday</span>
              </div>
              {[
                {
                  area: 'Nugegoda',
                  meals: 108 + Math.max(0, state.mission.currentMeals - 240),
                  delta: '+18% vs last wk',
                },
                { area: 'Dehiwala & Kohuwala', meals: 78, delta: '+12% vs last wk' },
                { area: 'Moratuwa & Ratmalana', meals: 54, delta: '+9% vs last wk' },
              ].map((row) => (
                <div key={row.area} className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-hs-teal font-bold">{row.area}</span>
                  <span className="text-[11px] text-hs-muted countdown">
                    <strong className="text-hs-teal font-extrabold">{row.meals}</strong> ·{' '}
                    <span className="text-hs-coral font-bold">{row.delta}</span>
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-hs-muted pt-2 border-t border-hs-cream flex items-start gap-1.5 leading-snug">
              <ShieldCheck className="w-4 h-4 text-hs-teal shrink-0 mt-0.5" />
              <span>
                Only meals confirmed by the partner kitchen via SMS count toward this community
                goal.
              </span>
            </p>
          </div>
        )}
      </section>
      )}

      {/* Primary Arrived at Pickup CTA */}
      {showStep2 && (
      <button
        type="button"
        onClick={proceedToHandoff}
        disabled={freshness.isExpired}
        className="w-full min-h-[56px] rounded-full bg-hs-coral hover:bg-hs-coral-dark disabled:opacity-45 text-white font-extrabold text-base shadow-md transition active:scale-[0.98] cursor-pointer"
      >
        {t.s3ArrivedCta}
      </button>
      )}
    </div>
  );
};
