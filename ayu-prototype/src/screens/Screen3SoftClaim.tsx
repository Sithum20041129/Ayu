import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  DoorOpen,
  Navigation,
  Phone,
  ShieldCheck,
  Unlock,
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

  const claimed = state.listings.find((l) => l.id === state.activeClaimId);

  if (!claimed) {
    const firstOpen = state.listings.find((l) => l.status === 'open' && l.weightKg <= 12);
    return (
      <div className="p-4 space-y-3">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center space-y-3">
          <p className="text-sm font-extrabold text-ink">No active Soft-Claim hold</p>
          <p className="text-xs text-ink-muted">
            Select a rescue window from the ranked feed to start your penalty-free 10-minute hold
            and unlock the pickup gate details.
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setScreen(2)}
              className="w-full min-h-[48px] rounded-xl bg-safe text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Ranked Window Feed
            </button>
            {firstOpen && (
              <button
                type="button"
                onClick={() => softClaimListing(firstOpen.id)}
                className="w-full min-h-[48px] rounded-xl bg-slate-100 hover:bg-slate-200 text-ink text-xs font-bold cursor-pointer"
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

  const checks = [
    { label: '1. Prepared Time', value: claimed.handlingChecks.cookedWithinWindow },
    { label: '2. Holding Temp', value: claimed.handlingChecks.holdingTemp },
    { label: '3. Tray Packaging', value: claimed.handlingChecks.packaging },
    { label: '4. Halal & Allergens', value: claimed.handlingChecks.dietaryAndAllergens },
  ];

  return (
    <div className="p-3.5 space-y-3.5 pb-6">
      {/* 10:00 Penalty-Free Hold Timer Banner */}
      <section className="bg-slate-900 text-white rounded-2xl p-3.5 flex items-center justify-between gap-2 shadow-sm">
        <div>
          <p className="text-[11px] font-bold text-emerald-300 uppercase tracking-wide">
            {t.s3Title}
          </p>
          <p className="text-2xl font-extrabold countdown leading-tight mt-0.5">
            {formatSecondsToMMSS(state.claimHoldSeconds)}
          </p>
          <p className="text-[11px] text-slate-300">{t.s3HoldTimerLabel}</p>
        </div>
        <button
          type="button"
          onClick={releaseSoftClaim}
          className="min-h-[48px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-extrabold transition cursor-pointer shrink-0"
        >
          {t.s3ReleaseFree}
        </button>
      </section>

      {/* Auto Re-route / Expiry Stress Alert */}
      {freshness.isExpired ? (
        <div className="p-3 rounded-2xl bg-danger text-white flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-extrabold">Freshness Window Expired (0 min left)</p>
            <p className="text-[11px] text-red-100 mt-0.5">
              Pickup is automatically blocked for recipient safety. Release this claim with zero
              penalty.
            </p>
          </div>
        </div>
      ) : hubRoute.isRerouted ? (
        <div className="p-3 rounded-2xl bg-warn-soft border border-warn text-warn flex items-start gap-2.5">
          <Navigation className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-extrabold">Auto Re-Route Active (Freshness Guard)</p>
            <p className="text-[11px] text-ink mt-0.5 leading-snug">{hubRoute.reason}</p>
          </div>
        </div>
      ) : null}

      {/* Unlocked Pickup Brief */}
      <section className="bg-white rounded-2xl p-3.5 border border-safe/30 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-safe flex items-center gap-1.5">
            <Unlock className="w-4 h-4" />
            {t.s3UnlockedBrief}
          </span>
          <span
            className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full countdown ${
              freshness.band === 'safe'
                ? 'bg-safe-soft text-safe'
                : freshness.band === 'warn'
                ? 'bg-warn-soft text-warn'
                : 'bg-danger-soft text-danger'
            }`}
          >
            <Clock className="w-3 h-3 inline mr-1" />
            {formatMinutesToClock(freshness.remainingMinutes)} left
          </span>
        </div>

        <div>
          <h2 className="text-base font-extrabold text-ink leading-tight">
            {claimed.businessName}
          </h2>
          <p className="text-xs font-medium text-ink-muted">
            {claimed.title} · {claimed.weightKg} kg (~{claimed.estimatedMeals} meals)
          </p>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <DoorOpen className="w-4 h-4 text-safe shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-ink-muted">Pickup Door</p>
              <p className="text-xs font-extrabold text-ink">{claimed.pickupGate}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-safe shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-ink-muted">Donor Contact ({claimed.donorName})</p>
                <p className="text-xs font-extrabold text-ink countdown">{claimed.contactPhone}</p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-white border border-slate-200 text-ink countdown">
              PIN {claimed.backupPin}
            </span>
          </div>

          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-safe-soft/60 border border-safe/20">
            <Navigation className="w-4 h-4 text-safe shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-safe">
                Assigned Drop-off Hub {hubRoute.isRerouted ? '(Fallback Nearer Hub)' : ''}
              </p>
              <p className="text-xs font-extrabold text-ink">{hubRoute.hub.hubName}</p>
              <p className="text-[11px] text-ink-muted">
                {hubRoute.hub.contactName} · {hubRoute.hub.distanceFromNugegodaKm} km from pickup
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donor's 4 Food-Handling Answers */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2.5">
        <h3 className="text-xs font-extrabold text-ink flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-safe" />
          {t.s3FoodChecksTitle}
        </h3>
        <div className="space-y-2">
          {checks.map((item) => (
            <div key={item.label} className="flex items-start gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-safe shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-ink">{item.label}: </span>
                <span className="text-ink-muted">{item.value}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Arrived at Pickup CTA */}
      <button
        type="button"
        onClick={proceedToHandoff}
        disabled={freshness.isExpired}
        className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 disabled:bg-slate-400 text-white font-extrabold text-sm shadow-md transition cursor-pointer"
      >
        {t.s3ArrivedCta}
      </button>
    </div>
  );
};
