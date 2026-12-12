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
  } = useAyuStore();
  const t = I18N[state.lang];
  const [showMissionDetails, setShowMissionDetails] = useState(false);

  const claimed = state.listings.find((l) => l.id === state.activeClaimId);

  if (!claimed) {
    const firstOpen = state.listings.find((l) => l.status === 'open' && l.weightKg <= 12);
    return (
      <div className="p-4 space-y-3">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center space-y-3">
          <p className="text-sm font-semibold text-ink">No active Soft-Claim hold</p>
          <p className="text-xs text-ink-muted leading-relaxed">
            Pick a rescue from Near You to start a penalty-free 10-minute hold and unlock the exact
            pickup door and contact.
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => setScreen(2)}
              className="w-full min-h-[48px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Near You
            </button>
            {firstOpen && (
              <button
                type="button"
                onClick={() => softClaimListing(firstOpen.id)}
                className="w-full min-h-[48px] rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-ink text-xs font-semibold transition-colors cursor-pointer"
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
      ? 'bg-safe-soft text-safe border-safe/20'
      : freshness.band === 'warn'
      ? 'bg-warn-soft text-warn border-warn/30'
      : 'bg-danger-soft text-danger border-danger/30';

  return (
    <div className="p-4 space-y-3.5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-base font-semibold text-ink leading-tight">Pickup Brief</h1>
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border countdown ${badgeTone}`}
        >
          <Clock className="w-3.5 h-3.5" />
          {formatMinutesToClock(freshness.remainingMinutes)} left
        </span>
      </div>

      {/* Top Soft-Claim Hold Strip (Matches Wireframe: Held for 09:42 + Release Free) */}
      <section className="bg-white rounded-2xl px-3.5 py-2.5 border border-slate-300 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-slate-100 text-ink flex items-center justify-center shrink-0">
            <Hourglass className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink countdown leading-tight">
              Held for {formatSecondsToMMSS(state.claimHoldSeconds)}
            </p>
            <p className="text-[11px] text-ink-muted truncate">{t.s3HoldTimerLabel}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={releaseSoftClaim}
          className="shrink-0 min-h-[42px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-ink text-xs font-semibold transition-colors cursor-pointer"
        >
          {t.s3ReleaseFree}
        </button>
      </section>

      {/* Auto Re-route / Expiry Stress Alert */}
      {freshness.isExpired ? (
        <div className="p-3 rounded-2xl bg-danger text-white flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold">Freshness window expired (0m left)</p>
            <p className="text-[11px] text-red-100 mt-0.5 leading-relaxed">
              Pickup is blocked for food safety. Tap Release Free with zero penalty.
            </p>
          </div>
        </div>
      ) : hubRoute.isRerouted ? (
        <div className="p-3 rounded-2xl bg-warn-soft border border-warn/40 text-warn flex items-start gap-2.5">
          <Navigation className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold">Auto re-routed to nearer kitchen</p>
            <p className="text-[11px] text-ink mt-0.5 leading-snug">{hubRoute.reason}</p>
          </div>
        </div>
      ) : null}

      {/* Unlocked Pickup Details Card (Matches Wireframe 3-Row Layout) */}
      <section className="bg-white rounded-2xl p-3.5 border border-safe/30 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-safe">{t.s3UnlockedBrief}</span>
          <span className="text-[11px] font-medium text-ink-muted countdown">
            PIN {claimed.backupPin}
          </span>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink leading-snug">
            {claimed.businessName} — {claimed.area}
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">{claimed.title}</p>
        </div>

        <div className="space-y-2.5 pt-0.5">
          {/* Row 1: Exact Pickup Door */}
          <div className="flex items-start gap-2.5">
            <DoorOpen className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
            <p className="text-xs text-ink leading-snug">{claimed.pickupGate}</p>
          </div>

          {/* Row 2: Contact + Direct Call Button */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <Phone className="w-4 h-4 text-ink-muted shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-ink font-medium truncate">
                  Contact: {claimed.donorName}
                </p>
                <p className="text-[11px] text-ink-muted countdown">{claimed.contactPhone}</p>
              </div>
            </div>
            <a
              href={`tel:${claimed.contactPhone.replace(/\s+/g, '')}`}
              aria-label={`Call ${claimed.donorName}`}
              className="w-10 h-10 rounded-xl bg-safe-soft hover:bg-emerald-100 border border-safe/25 text-safe flex items-center justify-center shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          {/* Row 3: What to Ask For */}
          <div className="flex items-start gap-2.5">
            <Package className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
            <p className="text-xs text-ink leading-snug">
              Ask for: {claimed.handlingChecks.packaging.split('·')[0].trim()} (~{claimed.weightKg}{' '}
              kg · ~{claimed.estimatedMeals} meals)
            </p>
          </div>
        </div>

        {/* Assigned Drop-Off Hub Strip */}
        <div className="pt-2.5 border-t border-slate-100 flex items-start gap-2.5">
          <Navigation className="w-4 h-4 text-safe shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-safe">
              Drop-off hub{hubRoute.isRerouted ? ' (Re-routed nearer)' : ''}
            </p>
            <p className="text-xs font-semibold text-ink leading-snug">{hubRoute.hub.hubName}</p>
            <p className="text-[11px] text-ink-muted">
              {hubRoute.hub.contactName} · {hubRoute.hub.distanceFromNugegodaKm} km from pickup
            </p>
          </div>
        </div>
      </section>

      {/* Insulated Bag Reminder Pill (Matches Wireframe Directly) */}
      {claimed.coldBagRecommended && (
        <div className="px-3.5 py-2.5 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center gap-2 text-xs font-medium text-ink">
          {claimed.storage === 'hot' ? (
            <Flame className="w-4 h-4 text-warn shrink-0" />
          ) : (
            <Snowflake className="w-4 h-4 text-sky-700 shrink-0" />
          )}
          <span>
            Reminder: Bring insulated {claimed.storage === 'hot' ? 'thermal' : 'cold'} bag
          </span>
        </div>
      )}

      {/* Donor's 4 Handling Answers */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
        <h3 className="text-xs font-semibold text-ink">{t.s3FoodChecksTitle}</h3>
        <div className="space-y-2">
          {handlingAnswers.map((answer, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs">
              <span className="w-4 h-4 rounded bg-safe-soft border border-safe/30 text-safe flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3" />
              </span>
              <span className="text-ink leading-snug">{answer}</span>
            </div>
          ))}
        </div>
      </section>

      {/* M-2 Neighbourhood Mission Card (Shown After Soft-Claim, Clickable for Details) */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowMissionDetails((v) => !v)}
          aria-expanded={showMissionDetails}
          className="w-full p-3.5 text-left space-y-2 hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">
              {t.s2MissionLabel} (M-2)
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-safe countdown">
              {missionPct}%
              {showMissionDetails ? (
                <ChevronUp className="w-4 h-4 text-ink-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-ink-muted" />
              )}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
            <div
              className="h-full bg-safe rounded-full transition-[width] duration-500"
              style={{ width: `${missionPct}%` }}
            />
          </div>

          <p className="text-xs text-ink-muted countdown leading-snug">
            Nugegoda &amp; Moratuwa:{' '}
            <strong className="font-semibold text-ink">
              {state.mission.currentMeals} / {state.mission.targetMeals}
            </strong>{' '}
            in-window meals this week (+{claimed.estimatedMeals} on delivery)
          </p>
        </button>

        {showMissionDetails && (
          <div className="px-3.5 pb-3.5 pt-2.5 border-t border-slate-100 bg-slate-50/60 space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5 text-safe" />
                  Collective Rewards at {state.mission.targetMeals} Meals
                </span>
                <span className="text-[11px] font-medium text-safe countdown">
                  {Math.max(0, state.mission.targetMeals - state.mission.currentMeals)} to go
                </span>
              </div>
              <ul className="space-y-1 text-xs text-ink-muted pl-5 list-disc">
                <li>Partner kitchen LP gas refill funded</li>
                <li>2 insulated cold-bags for the corridor rider crew</li>
                <li>Opt-in community story shared with kitchen consent</li>
              </ul>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-200/70">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink">
                  Corridor Coverage (Weekly Improvement)
                </span>
                <span className="text-[10px] text-ink-muted">Before Sunday</span>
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
                <div
                  key={row.area}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="text-ink font-medium">{row.area}</span>
                  <span className="text-[11px] text-ink-muted countdown">
                    <strong className="text-ink font-semibold">{row.meals}</strong> ·{' '}
                    <span className="text-safe">{row.delta}</span>
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-ink-muted pt-2 border-t border-slate-200/70 flex items-start gap-1.5 leading-snug">
              <ShieldCheck className="w-3.5 h-3.5 text-safe shrink-0 mt-0.5" />
              <span>
                Fixed rule (never AI): Counts only in-window meals confirmed via Partner Kitchen
                SMS. Ranked on improvement, never on poverty.
              </span>
            </p>
          </div>
        )}
      </section>

      {/* Arrived at Pickup CTA */}
      <button
        type="button"
        onClick={proceedToHandoff}
        disabled={freshness.isExpired}
        className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 disabled:bg-slate-300 disabled:text-slate-600 text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        {t.s3ArrivedCta}
      </button>
    </div>
  );
};
