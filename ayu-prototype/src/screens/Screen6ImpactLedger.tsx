import React from 'react';
import {
  ArrowRight,
  Award,
  CameraOff,
  Clock,
  Flame,
  Lock,
  MessageSquareQuote,
  Scale,
  ShieldCheck,
  Target,
  Timer,
  Utensils,
} from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';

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

  const missionPct = Math.min(
    100,
    Math.round((state.mission.currentMeals / state.mission.targetMeals) * 100)
  );

  return (
    <div className="p-3.5 space-y-3.5 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-lg font-extrabold text-ink leading-tight">{t.s6Title}</h1>
          <p className="text-xs font-medium text-ink-muted">
            {state.volunteer.name} · {state.volunteer.completedRescues} completed rescues
          </p>
        </div>
        <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-safe-soft text-safe border border-safe/20">
          {state.volunteer.verifiedHoursThisMonth} hrs / mo
        </span>
      </div>

      {/* Pending Kitchen Confirmation Prompt */}
      {!isVerified && (
        <div className="p-3 rounded-2xl bg-warn-soft border border-warn/30 space-y-2">
          <p className="text-xs font-bold text-warn">
            Awaiting Fathima's "YES 22" SMS confirmation on Screen 5 to credit tonight's rescue.
          </p>
          <button
            type="button"
            onClick={() => setRole('kitchen')}
            className="w-full min-h-[44px] rounded-xl bg-warn text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Go to Fathima's Kitchen SMS (Screen 5)
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* M-1 Weekly Rescue Streak + 1 Rest Week Available Toggle */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-warn flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold text-ink-muted uppercase">
                M-1 · {t.s6StreakLabel}
              </p>
              <p className="text-lg font-extrabold text-ink leading-tight countdown">
                {state.volunteer.weeklyStreak} Weeks Active
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-100 text-ink-muted">
            Fixed Rule
          </span>
        </div>

        <button
          type="button"
          onClick={toggleRestWeek}
          className={`w-full min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between transition cursor-pointer ${
            state.volunteer.restWeekUsed
              ? 'bg-safe-soft border-safe text-safe'
              : 'bg-slate-50 border-slate-200 text-ink hover:bg-slate-100'
          }`}
        >
          <span>
            {state.volunteer.restWeekUsed
              ? 'Rest Week Active (Streak Protected)'
              : '1 Rest Week Available'}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
              state.volunteer.restWeekUsed
                ? 'bg-safe text-white'
                : 'bg-slate-200 text-ink'
            }`}
          >
            {state.volunteer.restWeekUsed ? 'ON' : 'OFF'}
          </span>
        </button>
      </section>

      {/* M-3 Private Reliability Score (Padlocked, Volunteer-Only) */}
      <section className="bg-slate-900 text-white rounded-2xl p-3.5 shadow-sm space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-extrabold text-emerald-300 uppercase flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            M-3 · {t.s6PrivateScore}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-slate-200">
            Private · Only You
          </span>
        </div>

        <div className="flex items-baseline justify-between">
          <div className="text-3xl font-extrabold countdown">
            {state.volunteer.reliabilityScore}
            <span className="text-sm font-semibold text-slate-400"> / 100</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
            <Award className="w-3.5 h-3.5" />
            Cold-Bag Priority Unlocked
          </span>
        </div>
        <p className="text-[11px] text-slate-300 leading-snug">
          Never shown publicly or ranked on leaderboards. Protects volunteer dignity and unlocks
          high-priority thermal-bag routes.
        </p>
      </section>

      {/* M-4 Dignity-Safe Impact Ledger Card */}
      <section className="bg-white rounded-2xl p-3.5 border-2 border-safe/30 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-safe flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            M-4 · {t.s6VerifiedImpact}
          </span>
          <span
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
              isVerified ? 'bg-safe text-white' : 'bg-slate-200 text-ink-muted'
            }`}
          >
            {isVerified ? 'VERIFIED' : 'PREVIEW'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 rounded-xl bg-safe-soft border border-safe/15">
            <div className="flex items-center gap-1 text-[11px] font-bold text-safe">
              <Utensils className="w-3.5 h-3.5" />
              Meals Confirmed
            </div>
            <p className="text-xl font-extrabold text-ink countdown mt-0.5">
              {confirmedMeals} Meals
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-safe-soft border border-safe/15">
            <div className="flex items-center gap-1 text-[11px] font-bold text-safe">
              <Scale className="w-3.5 h-3.5" />
              Food Rescued
            </div>
            <p className="text-xl font-extrabold text-ink countdown mt-0.5">{rescuedKg} kg</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-1 text-[11px] font-bold text-ink-muted">
              <Timer className="w-3.5 h-3.5" />
              Verified Time
            </div>
            <p className="text-base font-extrabold text-ink countdown mt-0.5">40 mins</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-1 text-[11px] font-bold text-ink-muted">
              <Clock className="w-3.5 h-3.5" />
              Freshness Margin
            </div>
            <p className="text-base font-extrabold text-safe countdown mt-0.5">
              {minsBeforeClose}m Before Close
            </p>
          </div>
        </div>

        {/* Opt-in Text-Only Kitchen Note (Zero Recipient Photos) */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold text-ink flex items-center gap-1">
              <MessageSquareQuote className="w-3.5 h-3.5 text-safe" />
              Opt-In Kitchen Note (Text-Only)
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-ink-muted">
              <CameraOff className="w-3 h-3" />
              Zero Recipient Photos
            </span>
          </div>
          <p className="text-xs text-ink italic leading-relaxed">"{kitchenNote}"</p>
          <p className="text-[10px] font-semibold text-ink-muted">
            — Fathima, Dehiwala Community Meal Centre
          </p>
        </div>

        {/* Updated M-2 Corridor Mission Summary */}
        <div className="pt-1 border-t border-slate-200 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold">
            <span className="text-ink-muted flex items-center gap-1">
              <Target className="w-3.5 h-3.5 text-safe" />
              M-2 Corridor Mission
            </span>
            <span className="text-ink countdown">
              {state.mission.currentMeals} / {state.mission.targetMeals} meals ({missionPct}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-safe rounded-full transition-all duration-500"
              style={{ width: `${missionPct}%` }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
