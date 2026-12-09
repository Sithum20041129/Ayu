import React from 'react';
import {
  Clock,
  Filter,
  Flame,
  Fuel,
  MapPin,
  Scale,
  Snowflake,
  Sparkles,
  Target,
} from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { formatMinutesToClock, rankCorridorListings } from '../engine/aiRules';

export const Screen2WindowFeed: React.FC = () => {
  const { state, softClaimListing, setRole } = useAyuStore();
  const t = I18N[state.lang];

  const { ranked, filteredOut } = rankCorridorListings(
    state.listings,
    state.clockOffsetMinutes
  );

  const missionPct = Math.min(
    100,
    Math.round((state.mission.currentMeals / state.mission.targetMeals) * 100)
  );

  return (
    <div className="p-3.5 space-y-3.5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-extrabold text-ink leading-tight">{t.s2Title}</h1>
          <p className="text-xs font-medium text-ink-muted">
            {state.volunteer.name} · {state.volunteer.roleLabel}
          </p>
        </div>
        <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-safe-soft text-safe border border-safe/20">
          Scooter ≤12 kg
        </span>
      </div>

      {/* M-2 Neighbourhood Mission Banner */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-safe flex items-center gap-1.5">
            <Target className="w-4 h-4" />
            M-2 · {t.s2MissionLabel}
          </span>
          <span className="text-xs font-extrabold text-ink countdown">
            {state.mission.currentMeals} / {state.mission.targetMeals} meals
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-safe rounded-full transition-all duration-500"
            style={{ width: `${missionPct}%` }}
          />
        </div>
        <p className="text-[11px] text-ink-muted">
          {state.mission.corridorName} · Increments only after Partner Kitchen confirms via SMS.
        </p>
      </section>

      {/* Hint if Nimal hasn't published yet */}
      {!state.donorPublishedId && (
        <div className="p-2.5 rounded-xl bg-warn-soft border border-warn/30 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold text-warn leading-snug">
            Tip: Post Nimal's 9.2 kg surplus on Screen 1 to see it jump to #1 here.
          </p>
          <button
            type="button"
            onClick={() => setRole('donor')}
            className="shrink-0 px-2.5 py-1.5 rounded-lg bg-warn text-white text-[11px] font-bold cursor-pointer"
          >
            Go to S1
          </button>
        </div>
      )}

      {/* AI-2 Ranked Window Cards */}
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-extrabold text-ink uppercase tracking-wide flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-safe" />
          {t.s2RankedHeader}
        </h2>
        <span className="text-[11px] font-semibold text-ink-muted">
          Top {ranked.length} matches
        </span>
      </div>

      {ranked.length === 0 ? (
        <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center space-y-2">
          <p className="text-sm font-bold text-ink">No safe open windows right now</p>
          <p className="text-xs text-ink-muted">
            All listings are either claimed, expired (&lt;20m cutoff), or above the 12 kg scooter
            limit.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {ranked.map((item, idx) => {
            const { listing, freshness, rationale, roundTripMinutes, fuelEstimateLkr } = item;
            const badgeClass =
              freshness.band === 'safe'
                ? 'bg-safe text-white'
                : freshness.band === 'warn'
                ? 'bg-warn text-white'
                : 'bg-danger text-white';

            return (
              <article
                key={listing.id}
                className={`bg-white rounded-2xl p-3 border shadow-xs space-y-2.5 ${
                  listing.isPrimaryDonor
                    ? 'border-safe ring-1 ring-safe/30'
                    : 'border-slate-200'
                }`}
              >
                {/* Top Row: Rank + Business + Countdown */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-slate-900 text-white">
                        #{idx + 1}
                      </span>
                      {listing.isPrimaryDonor && (
                        <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-safe-soft text-safe border border-safe/20">
                          LIVE NEW
                        </span>
                      )}
                      {listing.coldBagRecommended && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200">
                          {listing.storage === 'hot' ? (
                            <Flame className="w-3 h-3 text-amber-600" />
                          ) : (
                            <Snowflake className="w-3 h-3 text-sky-700" />
                          )}
                          {t.s2ColdBagBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-extrabold text-ink mt-1 leading-snug">
                      {listing.businessName}
                    </h3>
                    <p className="text-xs font-medium text-ink-muted leading-tight">
                      {listing.title}
                    </p>
                  </div>

                  <div
                    className={`shrink-0 px-2.5 py-1.5 rounded-xl text-center countdown ${badgeClass}`}
                  >
                    <div className="text-sm font-extrabold leading-none flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatMinutesToClock(freshness.remainingMinutes)}
                    </div>
                    <div className="text-[10px] font-semibold opacity-90 mt-0.5">
                      {t.s2WindowLeft}
                    </div>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="bg-slate-50 rounded-xl py-1.5 px-1 border border-slate-200">
                    <div className="text-xs font-extrabold text-ink flex items-center justify-center gap-1">
                      <Scale className="w-3 h-3 text-ink-muted" />
                      {listing.weightKg} kg
                    </div>
                    <div className="text-[10px] text-ink-muted">~{listing.estimatedMeals} meals</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl py-1.5 px-1 border border-slate-200">
                    <div className="text-xs font-extrabold text-ink flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3 text-ink-muted" />
                      {listing.distanceKm.toFixed(1)} km
                    </div>
                    <div className="text-[10px] text-ink-muted">{listing.area}</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl py-1.5 px-1 border border-slate-200">
                    <div className="text-xs font-extrabold text-ink flex items-center justify-center gap-1">
                      <Fuel className="w-3 h-3 text-ink-muted" />
                      ~Rs. {fuelEstimateLkr}
                    </div>
                    <div className="text-[10px] text-ink-muted">~{roundTripMinutes} min trip</div>
                  </div>
                </div>

                {/* Transparent 1-Line AI-2 Rationale */}
                <div className="px-2.5 py-1.5 rounded-lg bg-safe-soft/70 border border-safe/15 text-[11px] font-semibold text-safe">
                  AI-2 Match: {rationale}
                </div>

                {/* 48dp Soft-Claim CTA */}
                <button
                  type="button"
                  onClick={() => softClaimListing(listing.id)}
                  className="w-full min-h-[48px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-extrabold transition cursor-pointer shadow-xs"
                >
                  {t.s2ClaimBtn}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Transparent AI-2 Filter Disclosure */}
      {filteredOut.length > 0 && (
        <section className="bg-slate-100 rounded-2xl p-3 border border-slate-200 space-y-1.5">
          <div className="text-[11px] font-extrabold text-ink-muted flex items-center gap-1.5 uppercase tracking-wide">
            <Filter className="w-3.5 h-3.5" />
            AI-2 Safety & Scooter Filter ({filteredOut.length} hidden)
          </div>
          {filteredOut.map((f) => (
            <div
              key={f.listing.id}
              className="text-[11px] text-ink-muted flex items-center justify-between gap-2"
            >
              <span className="font-semibold text-ink truncate">{f.listing.businessName}</span>
              <span className="shrink-0 text-danger font-semibold">{f.reason}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
