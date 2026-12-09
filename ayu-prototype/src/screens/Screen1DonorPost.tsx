import React from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  Mic,
  Scissors,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import {
  type FoodCategory,
  PRIMARY_DONOR_PRESETS,
  type StorageType,
} from '../data/corridorData';
import { I18N } from '../data/i18n';
import { calculateFreshnessWindow, formatMinutesToClock } from '../engine/aiRules';

export const Screen1DonorPost: React.FC = () => {
  const {
    state,
    updateDonorDraft,
    shortenDonorDraftWindow,
    publishDonorListing,
    setRole,
  } = useAyuStore();

  const t = I18N[state.lang];
  const draft = state.donorDraft;

  const freshness = calculateFreshnessWindow({
    category: draft.category,
    storage: draft.storage,
    elapsedMinutes: draft.elapsedMinutes,
    shortenedMinutes: draft.shortenedMinutes,
    clockOffsetMinutes: state.clockOffsetMinutes,
  });

  const bandStyles =
    freshness.band === 'safe'
      ? {
          bg: 'bg-safe-soft',
          border: 'border-safe/30',
          text: 'text-safe',
          bar: 'bg-safe',
          label: 'SAFE WINDOW',
        }
      : freshness.band === 'warn'
      ? {
          bg: 'bg-warn-soft',
          border: 'border-warn/40',
          text: 'text-warn',
          bar: 'bg-warn',
          label: 'URGENT (<60m)',
        }
      : {
          bg: 'bg-danger-soft',
          border: 'border-danger/40',
          text: 'text-danger',
          bar: 'bg-danger',
          label: freshness.isExpired ? 'EXPIRED / BLOCKED' : 'CRITICAL (<20m)',
        };

  const canPublish =
    !freshness.isExpired && draft.halalCertified && draft.allergensConfirmed;

  const handleApplyPreset = (presetId: string) => {
    const preset = PRIMARY_DONOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    updateDonorDraft({
      activePresetId: preset.id,
      title: preset.title,
      category: preset.category,
      storage: preset.storage,
      weightKg: preset.weightKg,
      estimatedMeals: preset.estimatedMeals,
      elapsedMinutes: preset.elapsedMinutes,
      heldWarmSince: preset.heldWarmSince,
      shortenedMinutes: 0,
      voiceTranscript: preset.transcript ?? null,
    });
  };

  const categories: { id: FoodCategory; label: string; base: string }[] = [
    { id: 'cooked_rice_curry', label: t.catRiceCurry, base: '240m' },
    { id: 'dairy_sambol', label: t.catDairySambol, base: '150m' },
    { id: 'dry_bakery', label: t.catDryBakery, base: '480m' },
  ];

  const storages: { id: StorageType; label: string; mult: string }[] = [
    { id: 'hot', label: t.storHot, mult: '1.0×' },
    { id: 'chilled', label: t.storChilled, mult: '1.4×' },
    { id: 'ambient', label: t.storAmbient, mult: '0.65×' },
  ];

  const isPublished = Boolean(state.donorPublishedId);

  return (
    <div className="p-3.5 space-y-3.5 pb-6">
      {/* Screen Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-lg font-extrabold text-ink leading-tight">{t.s1Title}</h1>
          <p className="text-xs font-medium text-ink-muted">{t.s1Subtitle}</p>
        </div>
        <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-slate-200 text-ink">
          PIN 4821
        </span>
      </div>

      {/* Published Confirmation Banner */}
      {isPublished && (
        <div className="p-3 rounded-xl bg-safe-soft border border-safe/30 space-y-2">
          <div className="flex items-center gap-2 text-safe font-bold text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{t.s1PublishedBadge}</span>
          </div>
          <p className="text-xs text-ink-muted">
            {draft.weightKg} kg (~{draft.estimatedMeals} meals) is now ranked live on Tharindu's
            Moratuwa–Nugegoda feed.
          </p>
          <button
            type="button"
            onClick={() => setRole('volunteer')}
            className="w-full min-h-[44px] rounded-xl bg-safe text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-emerald-900 transition cursor-pointer"
          >
            Switch to Tharindu's Volunteer Feed
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* AI-4 Simulated Photo & 5s Voice Presets */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-ink flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-safe" />
            {t.s1QuickCapture}
          </span>
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-ink-muted">
            AI-4 Presets
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          {PRIMARY_DONOR_PRESETS.map((preset) => {
            const selected = draft.activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset.id)}
                className={`min-h-[48px] text-left px-3 py-2 rounded-xl border transition flex items-start gap-2.5 cursor-pointer ${
                  selected
                    ? 'bg-safe-soft border-safe text-ink ring-1 ring-safe/40'
                    : 'bg-slate-50 border-slate-200 text-ink hover:bg-slate-100'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    selected ? 'bg-safe text-white' : 'bg-white border border-slate-200 text-ink-muted'
                  }`}
                >
                  {preset.type === 'photo' ? (
                    <Camera className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold leading-snug">{preset.label}</p>
                  <p className="text-[11px] text-ink-muted leading-tight mt-0.5">
                    {preset.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {draft.voiceTranscript && (
          <div className="px-2.5 py-2 rounded-lg bg-slate-100 border border-slate-200 text-[11px] text-ink italic">
            {draft.voiceTranscript}
          </div>
        )}
      </section>

      {/* Food Category & Storage Condition */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-3">
        <div>
          <label className="block text-xs font-bold text-ink mb-1.5">{t.s1FoodType}</label>
          <div className="grid grid-cols-3 gap-1.5">
            {categories.map((cat) => {
              const active = draft.category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateDonorDraft({ category: cat.id, shortenedMinutes: 0 })}
                  className={`min-h-[48px] p-1.5 rounded-xl border text-center transition flex flex-col items-center justify-center cursor-pointer ${
                    active
                      ? 'bg-safe text-white border-safe font-bold'
                      : 'bg-slate-50 text-ink border-slate-200 hover:bg-slate-100 font-semibold'
                  }`}
                >
                  <span className="text-[11px] leading-tight">{cat.label}</span>
                  <span
                    className={`text-[10px] mt-0.5 ${active ? 'text-emerald-200' : 'text-ink-muted'}`}
                  >
                    {cat.base}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-ink mb-1.5">{t.s1StorageTemp}</label>
          <div className="grid grid-cols-3 gap-1.5">
            {storages.map((stor) => {
              const active = draft.storage === stor.id;
              return (
                <button
                  key={stor.id}
                  type="button"
                  onClick={() => updateDonorDraft({ storage: stor.id })}
                  className={`min-h-[48px] p-1.5 rounded-xl border text-center transition flex flex-col items-center justify-center cursor-pointer ${
                    active
                      ? 'bg-ink text-white border-ink font-bold'
                      : 'bg-slate-50 text-ink border-slate-200 hover:bg-slate-100 font-semibold'
                  }`}
                >
                  <span className="text-[11px] leading-tight">{stor.label}</span>
                  <span className={`text-[10px] mt-0.5 ${active ? 'text-slate-300' : 'text-ink-muted'}`}>
                    {stor.mult}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Weight & Meal Summary */}
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
          <div>
            <p className="text-[11px] font-semibold text-ink-muted">{t.s1WeightMeals}</p>
            <p className="text-sm font-extrabold text-ink">
              {draft.weightKg} kg · ~{draft.estimatedMeals} meals
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold text-ink-muted">Held warm since</p>
            <p className="text-xs font-bold text-ink">{draft.heldWarmSince}</p>
          </div>
        </div>
      </section>

      {/* AI-1 Live Freshness Window Bar */}
      <section className={`rounded-2xl p-3 border ${bandStyles.bg} ${bandStyles.border} space-y-2.5`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-extrabold flex items-center gap-1.5 ${bandStyles.text}`}>
            <Clock className="w-4 h-4" />
            {t.s1FreshnessWindow}
          </span>
          <span
            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white ${bandStyles.bar}`}
          >
            {bandStyles.label}
          </span>
        </div>

        <div className="flex items-baseline justify-between">
          <div className={`text-2xl font-extrabold countdown ${bandStyles.text}`}>
            {freshness.isExpired ? '0m' : formatMinutesToClock(freshness.remainingMinutes)}
            <span className="text-xs font-semibold ml-1.5 text-ink-muted">remaining</span>
          </div>
          <span className="text-[11px] font-semibold text-ink-muted countdown">
            {freshness.percentRemaining}% of safe window
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 rounded-full bg-white/80 overflow-hidden border border-black/10">
          <div
            className={`h-full transition-all duration-300 ${bandStyles.bar}`}
            style={{ width: `${freshness.percentRemaining}%` }}
          />
        </div>

        <p className="text-[11px] font-medium text-ink-muted">{freshness.ruleSummary}</p>

        {/* Not sure? Shorten window (-30m) */}
        <button
          type="button"
          onClick={() => shortenDonorDraftWindow(30)}
          disabled={freshness.isExpired}
          className="w-full min-h-[48px] px-3 py-2 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 border border-slate-300 text-ink text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <Scissors className="w-4 h-4 text-warn" />
          {t.s1ShortenBtn}
        </button>

        <p className="text-[11px] font-semibold text-ink-muted flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-safe shrink-0" />
          {t.s1AiGuardrailNote}
        </p>
      </section>

      {/* Mandatory Donor-Confirmed Halal & Allergen Checkboxes */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-2">
        <label className="min-h-[48px] flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={draft.halalCertified}
            onChange={(e) => updateDonorDraft({ halalCertified: e.target.checked })}
            className="w-5 h-5 accent-safe rounded shrink-0 cursor-pointer"
          />
          <span className="text-xs font-semibold text-ink leading-snug">{t.s1HalalCheck}</span>
        </label>

        <label className="min-h-[48px] flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={draft.allergensConfirmed}
            onChange={(e) => updateDonorDraft({ allergensConfirmed: e.target.checked })}
            className="w-5 h-5 accent-safe rounded shrink-0 cursor-pointer"
          />
          <span className="text-xs font-semibold text-ink leading-snug">{t.s1AllergenCheck}</span>
        </label>
      </section>

      {/* Primary Publish CTA or Safety Block */}
      {freshness.isExpired ? (
        <div className="p-3.5 rounded-2xl bg-danger text-white flex items-center gap-2.5 shadow-sm">
          <AlertOctagon className="w-5 h-5 shrink-0" />
          <div>
            <p className="text-xs font-extrabold">{t.s1BlockedExpired}</p>
            <p className="text-[11px] text-red-100 mt-0.5">
              Per AI-1 food safety policy, expired trays cannot be listed. Select a fresh batch or
              reset demo.
            </p>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={publishDonorListing}
          disabled={!canPublish}
          className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 disabled:bg-slate-400 text-white font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShieldCheck className="w-5 h-5" />
          {t.s1PublishCta}
        </button>
      )}
    </div>
  );
};
