import React from 'react';
import { ArrowRight, CameraOff, Check, Lock } from 'lucide-react';
import { ImpactCelebrationIllustration } from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { calculateFreshnessWindow, selectActiveRecipientHub } from '../engine/aiRules';

export const Screen6ImpactLedger: React.FC = () => {
  const { state, toggleRestWeek, setKitchenTab, toggleGuideMode } = useAyuStore();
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

  const totalVerifiedMins = Math.round(state.volunteer.verifiedHoursThisMonth * 60);
  const thisTripMins = 40;
  const weekSlots = [1, 2, 3, 4];

  return (
    <div className="px-4 pt-1 pb-7 space-y-4 animate-hs-in">
      {state.guideMode && (
        <StepGuideCard
          roleLabel="Summary"
          step={1}
          totalSteps={1}
          instruction={
            isVerified
              ? 'All done! Here are the verified meals and kitchen thank-you note.'
              : 'Waiting for the kitchen to reply "YES 22". Tap "Open Kitchen SMS" below.'
          }
          onShowAll={toggleGuideMode}
        />
      )}

      {/* Celebratory Header */}
      <div className="flex items-center gap-3">
        <ImpactCelebrationIllustration className="w-16 h-16 shrink-0 animate-hs-float" />
        <div className="min-w-0">
          <h1 className="text-xl font-black text-hs-teal leading-tight">
            {t.s6Title}
          </h1>
          <p className="text-xs font-semibold text-hs-muted mt-0.5 countdown">
            {state.volunteer.name} · {state.volunteer.completedRescues} rescues ·{' '}
            {state.volunteer.verifiedHoursThisMonth} hrs/mo
          </p>
        </div>
      </div>

      {/* Pending Kitchen Confirmation Prompt */}
      {!isVerified && (
        <div className="p-4 rounded-3xl bg-hs-yellow-soft space-y-3">
          <p className="text-xs font-bold text-hs-teal leading-relaxed">{t.s6PendingText}</p>
          <button
            type="button"
            onClick={() => setKitchenTab('sms')}
            className="w-full min-h-[46px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-xs transition active:scale-95 cursor-pointer"
          >
            {t.s6OpenSms}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* M-1 Weekly Rescue Streak */}
      <section className="hs-card p-5 space-y-4">
        <span className="block text-xs font-extrabold text-hs-muted uppercase tracking-wider">
          {t.s6StreakLabel}
        </span>

        <div className="flex items-center justify-between gap-3">
          <div className="leading-tight">
            <p className="text-2xl font-black font-display text-hs-teal countdown">
              {state.volunteer.weeklyStreak} {t.s6Weeks}
            </p>
            <p className="text-xs font-bold text-hs-coral">{t.s6ActiveStreak}</p>
          </div>

          <div className="flex items-center gap-2" aria-label="Weekly streak progress">
            {weekSlots.map((weekNum) => {
              const completed = weekNum <= state.volunteer.weeklyStreak;
              return (
                <div key={weekNum} className="flex flex-col items-center gap-1">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                      completed
                        ? 'bg-hs-yellow text-hs-teal shadow-xs'
                        : 'bg-hs-cream-light text-hs-muted/40'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-[11px] font-extrabold text-hs-muted countdown">
                    W{weekNum}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 1 Rest Week Available Switch */}
        <div className="pt-3 border-t border-hs-cream flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold text-hs-teal">
              {state.volunteer.restWeekUsed ? t.s6RestActive : t.s6RestAvailable}
            </p>
            <p className="text-[11px] font-medium text-hs-muted">
              {state.volunteer.restWeekUsed ? t.s6RestActiveSub : t.s6RestAvailSub}
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={state.volunteer.restWeekUsed}
            aria-label="Toggle 1 Rest Week Available"
            onClick={toggleRestWeek}
            className={`w-13 h-8 rounded-full p-1 transition-colors flex items-center cursor-pointer shrink-0 ${
              state.volunteer.restWeekUsed
                ? 'bg-hs-teal justify-end'
                : 'bg-hs-cream justify-start'
            }`}
          >
            <span className="w-6 h-6 rounded-full bg-white shadow-sm" />
          </button>
        </div>
      </section>

      {/* M-3 Private Reliability Score */}
      <section className="rounded-3xl p-5 bg-hs-lavender space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-hs-teal">{t.s6PrivateScore}</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-hs-lavender-dark bg-white/80 px-2.5 py-0.5 rounded-full">
            <Lock className="w-3 h-3" />
            {t.s6PrivateTag}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 countdown">
          <span className="text-3xl font-black font-display text-hs-teal">
            {state.volunteer.reliabilityScore}
          </span>
          <span className="text-sm font-bold text-hs-muted">/ 100</span>
        </div>

        <div className="w-full h-3 rounded-full bg-white/85 overflow-hidden p-0.5">
          <div
            className="h-full bg-hs-teal rounded-full transition-[width] duration-500"
            style={{ width: `${state.volunteer.reliabilityScore}%` }}
          />
        </div>

        <p className="text-xs text-hs-teal font-bold flex items-center gap-1.5">
          <Check className="w-4 h-4 text-hs-coral shrink-0" />
          {t.s6UnlockedPerks}
        </p>
      </section>

      {/* M-4 Dignity-Safe Verified Impact */}
      <section className="hs-card p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-hs-teal">{t.s6VerifiedImpact}</span>
          <span
            className={`text-[11px] font-extrabold px-3 py-0.5 rounded-full ${
              isVerified
                ? 'bg-hs-green-soft text-hs-teal'
                : 'bg-hs-cream text-hs-muted'
            }`}
          >
            {isVerified ? t.s6Verified : t.s6Preview}
          </span>
        </div>

        {/* 2x2 Warm Pastel Stat Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3.5 rounded-2xl bg-hs-green-soft text-center space-y-0.5">
            <p className="text-2xl font-black font-display text-hs-teal countdown">
              {confirmedMeals}
            </p>
            <p className="text-[11px] font-bold text-hs-muted">{t.s6MealsConfirmed}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-hs-yellow-soft text-center space-y-0.5">
            <p className="text-2xl font-black font-display text-hs-teal countdown">
              {rescuedKg} kg
            </p>
            <p className="text-[11px] font-bold text-hs-muted">{t.s6FoodRescued}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-hs-lavender text-center space-y-0.5">
            <p className="text-2xl font-black font-display text-hs-teal countdown">
              {isVerified ? `${thisTripMins}m` : `${totalVerifiedMins}m`}
            </p>
            <p className="text-[11px] font-bold text-hs-muted">{t.s6VerifiedTime}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-hs-peach-soft text-center space-y-0.5">
            <p className="text-2xl font-black font-display text-hs-coral countdown">
              {minsBeforeClose}m
            </p>
            <p className="text-[11px] font-bold text-hs-muted">{t.s6BeforeClose}</p>
          </div>
        </div>

        {/* Partner Kitchen Note (Opt-in · No recipient photos) */}
        <div className="p-4 rounded-2xl bg-hs-cream-light space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal">{t.s6KitchenNote}</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-hs-muted bg-white px-2.5 py-0.5 rounded-full">
              <CameraOff className="w-3 h-3" />
              {t.s6NoPhotos}
            </span>
          </div>
          <p className="text-xs font-medium text-hs-charcoal leading-relaxed">
            &ldquo;{kitchenNote}&rdquo;
          </p>
          <p className="text-[11px] font-bold text-hs-muted">
            — {activeHubInfo.hub.contactName}, {activeHubInfo.hub.hubName}
          </p>
        </div>
      </section>
    </div>
  );
};
