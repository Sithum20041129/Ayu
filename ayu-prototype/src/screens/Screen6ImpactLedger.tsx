import React from 'react';
import {
  ArrowRight,
  CameraOff,
  Check,
  Lock,
} from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { calculateFreshnessWindow, selectActiveRecipientHub } from '../engine/aiRules';

export const Screen6ImpactLedger: React.FC = () => {
  const { state, toggleRestWeek, setRole } = useAyuStore();
  const t = I18N[state.lang];

  const deliveredListing =
    state.listings.find((l) => l.id === state.kitchenConfirmedId) ||
    state.listings.find((l) => l.status === 'delivered');

  const isVerified = Boolean(deliveredListing);
  const confirmedMeals = deliveredListing?.confirmedMeals ?? 22;
  const rescuedKg = deliveredListing?.weightKg ?? 9.2;
  const minsBeforeClose = deliveredListing?.minutesBeforeCloseAtDelivery ?? 22;
  const kitchenNote =
    deliveredListing?.kitchenNote ??
    'Warm trays arrived sealed and right on time for evening service. Thank you!';

  // Dynamic recipient hub sign-off (reflects fallback re-route if triggered)
  const activeHubRemaining = deliveredListing
    ? calculateFreshnessWindow({
        category: deliveredListing.category,
        storage: deliveredListing.storage,
        elapsedMinutes: deliveredListing.elapsedMinutes,
        shortenedMinutes: deliveredListing.shortenedMinutes,
        clockOffsetMinutes: state.clockOffsetMinutes,
        baseRemainingOverride: deliveredListing.baseRemainingOverride,
      }).remainingMinutes
    : 60;
  const activeHubInfo = selectActiveRecipientHub(activeHubRemaining);

  // Live verified volunteer time derived from state.volunteer.verifiedHoursThisMonth
  const totalVerifiedMins = Math.round(state.volunteer.verifiedHoursThisMonth * 60);
  const thisTripMins = 40;

  const weekSlots = [1, 2, 3, 4];

  return (
    <div className="p-4 space-y-4 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-base font-semibold text-ink leading-tight">
            My Impact &amp; Reliability
          </h1>
          <p className="text-xs text-ink-muted mt-0.5 countdown">
            {state.volunteer.name} · {state.volunteer.completedRescues} completed rescues ·{' '}
            {state.volunteer.verifiedHoursThisMonth} hrs/mo
          </p>
        </div>
      </div>

      {/* Pending Kitchen Confirmation Prompt */}
      {!isVerified && (
        <div className="p-3 rounded-2xl bg-warn-soft/80 border border-warn/30 space-y-2">
          <p className="text-xs font-medium text-warn leading-snug">
            Awaiting {activeHubInfo.hub.contactName}'s SMS reply ("YES 22") on Screen 5 to verify
            tonight's impact.
          </p>
          <button
            type="button"
            onClick={() => setRole('kitchen')}
            className="w-full min-h-[44px] rounded-xl bg-warn text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Open Kitchen SMS (Screen 5)
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* M-1 Weekly Rescue Streak (Matches Wireframe: 4 Weeks Active + W1-W4 circles + Rest Week switch) */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-3">
        <span className="block text-xs font-semibold text-ink">
          {t.s6StreakLabel} (M-1)
        </span>

        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            <p className="text-xl font-bold text-ink countdown">
              {state.volunteer.weeklyStreak} Weeks
            </p>
            <p className="text-xs font-medium text-ink-muted">Active</p>
          </div>

          <div className="flex items-center gap-2" aria-label="Weekly streak progress">
            {weekSlots.map((weekNum) => {
              const completed = weekNum <= state.volunteer.weeklyStreak;
              return (
                <div key={weekNum} className="flex flex-col items-center gap-1">
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center ${
                      completed
                        ? 'bg-safe-soft border-safe text-safe'
                        : 'bg-slate-50 border-slate-200 text-slate-300'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-medium text-ink-muted countdown">
                    W{weekNum}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 1 Rest Week Available Switch */}
        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-ink">
              {state.volunteer.restWeekUsed
                ? 'Rest Week Active'
                : '1 Rest Week Available'}
            </p>
            <p className="text-[11px] text-ink-muted">
              {state.volunteer.restWeekUsed
                ? 'Streak protected for this week'
                : 'One protected skip per month'}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={state.volunteer.restWeekUsed}
            aria-label="Toggle 1 Rest Week Available"
            onClick={toggleRestWeek}
            className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center cursor-pointer shrink-0 ${
              state.volunteer.restWeekUsed ? 'bg-safe justify-end' : 'bg-slate-200 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
          </button>
        </div>
      </section>

      {/* M-3 Private Reliability Score (Matches Wireframe: Private lock + 96/100 + Progress Bar + Unlocked perks) */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">{t.s6PrivateScore} (M-3)</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
            <Lock className="w-3 h-3" />
            Only visible to you
          </span>
        </div>

        <div className="flex items-baseline gap-1 countdown">
          <span className="text-2xl font-bold text-ink">{state.volunteer.reliabilityScore}</span>
          <span className="text-sm font-medium text-ink-muted">/ 100</span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
          <div
            className="h-full bg-safe rounded-full transition-[width] duration-500"
            style={{ width: `${state.volunteer.reliabilityScore}%` }}
          />
        </div>

        <p className="text-xs text-safe font-medium flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 shrink-0" />
          Unlocked: Cold-bag priority routes &amp; early access
        </p>
      </section>

      {/* M-4 Dignity-Safe Impact Card (Matches Wireframe: 2x2 Clean Stat Cards + Opt-In Kitchen Note) */}
      <section className="bg-white rounded-2xl p-3.5 border border-safe/30 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">{t.s6VerifiedImpact} (M-4)</span>
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              isVerified ? 'bg-safe-soft text-safe' : 'bg-slate-100 text-ink-muted'
            }`}
          >
            {isVerified ? 'Verified' : 'Preview'}
          </span>
        </div>

        {/* 2x2 Clean Numeric Stat Grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-3 rounded-xl bg-safe-soft/70 border border-safe/15 text-center space-y-0.5">
            <p className="text-xl font-bold text-ink countdown">{confirmedMeals}</p>
            <p className="text-[11px] font-medium text-ink-muted">Meals Confirmed</p>
          </div>

          <div className="p-3 rounded-xl bg-safe-soft/70 border border-safe/15 text-center space-y-0.5">
            <p className="text-xl font-bold text-ink countdown">{rescuedKg} kg</p>
            <p className="text-[11px] font-medium text-ink-muted">Rescued</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
            <p className="text-xl font-bold text-ink countdown">
              {isVerified ? `${thisTripMins} mins` : `${totalVerifiedMins} mins`}
            </p>
            <p className="text-[11px] font-medium text-ink-muted">
              {isVerified ? `This Trip (${totalVerifiedMins}m mo)` : 'Verified Time (Month)'}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-0.5">
            <p className="text-xl font-bold text-safe countdown">{minsBeforeClose}m</p>
            <p className="text-[11px] font-medium text-ink-muted">Before Window Closed</p>
          </div>
        </div>

        {/* Partner Kitchen Note (Opt-in · No recipient photos) */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">Partner Kitchen Note</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
              <CameraOff className="w-3 h-3" />
              No recipient photos
            </span>
          </div>
          <p className="text-xs text-ink leading-relaxed">"{kitchenNote}"</p>
          <p className="text-[11px] text-ink-muted">
            — {activeHubInfo.hub.contactName}, {activeHubInfo.hub.hubName}
          </p>
        </div>
      </section>
    </div>
  );
};
