import React, { useState } from 'react';
import {
  ArrowRight,
  Flame,
  Hourglass,
  SlidersHorizontal,
  Snowflake,
  Truck,
  X,
} from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import {
  formatMinutesToClock,
  formatSecondsToMMSS,
  rankCorridorListings,
} from '../engine/aiRules';

export const Screen2WindowFeed: React.FC = () => {
  const { state, softClaimListing, releaseSoftClaim, setRole, setScreen } = useAyuStore();
  const t = I18N[state.lang];

  const [showFilters, setShowFilters] = useState(false);
  const [coldBagOnly, setColdBagOnly] = useState(false);

  const activeClaim = state.activeClaimId
    ? state.listings.find((l) => l.id === state.activeClaimId && l.status === 'claimed') ?? null
    : null;
  const inTransitRescue = state.listings.find((l) => l.status === 'picked_up') ?? null;
  const hasActiveRescue = Boolean(activeClaim || inTransitRescue);

  const { ranked: allRanked, filteredOut } = rankCorridorListings(
    state.listings,
    state.clockOffsetMinutes
  );

  const ranked = coldBagOnly
    ? allRanked.filter((item) => item.listing.coldBagRecommended)
    : allRanked;

  return (
    <div className="p-4 space-y-4 pb-6">
      {/* Header: Near You + Filter Icon Button */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-base font-semibold text-ink leading-tight">{t.s2Title}</h1>
          <p className="text-xs text-ink-muted mt-0.5">
            {state.volunteer.name} · {state.volunteer.roleLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-label="Toggle route filters"
          aria-expanded={showFilters}
          className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer relative ${
            showFilters || coldBagOnly
              ? 'bg-safe-soft border-safe/40 text-safe'
              : 'bg-white border-slate-200 text-ink hover:bg-slate-50'
          }`}
        >
          {showFilters ? (
            <X className="w-4 h-4" />
          ) : (
            <SlidersHorizontal className="w-4 h-4" />
          )}
          {(coldBagOnly || filteredOut.length > 0) && !showFilters && (
            <span className="w-2 h-2 rounded-full bg-safe absolute top-2 right-2" />
          )}
        </button>
      </div>

      {/* Collapsible Filter & AI-2 Safety Disclosure Drawer */}
      {showFilters && (
        <section className="bg-white rounded-2xl p-3 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">Scooter Route Filters</span>
            <span className="text-[11px] font-medium text-ink-muted">≤12 kg · ≥20m left</span>
          </div>

          <button
            type="button"
            onClick={() => setColdBagOnly((v) => !v)}
            className={`w-full min-h-[42px] px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
              coldBagOnly
                ? 'bg-safe-soft border-safe text-safe font-semibold'
                : 'bg-slate-50 border-slate-200 text-ink hover:bg-slate-100'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Snowflake className="w-3.5 h-3.5" />
              Cold-Bag Priority Routes only
            </span>
            <span className="text-[11px]">{coldBagOnly ? 'On' : 'Off'}</span>
          </button>

          {filteredOut.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-1">
              <p className="text-[11px] font-medium text-ink-muted">
                Filtered out by AI-2 safety rules ({filteredOut.length}):
              </p>
              {filteredOut.map((f) => (
                <div
                  key={f.listing.id}
                  className="text-[11px] flex items-center justify-between gap-2"
                >
                  <span className="text-ink truncate">{f.listing.businessName}</span>
                  <span className="shrink-0 text-danger font-medium">{f.reason}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Active Single-Rescue Lock Banner */}
      {activeClaim && (
        <section className="p-3 rounded-2xl bg-safe-soft border border-safe/30 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-safe flex items-center gap-1.5">
              <Hourglass className="w-3.5 h-3.5 shrink-0" />
              Active hold · {formatSecondsToMMSS(state.claimHoldSeconds)}
            </span>
            <span className="text-[11px] font-medium text-ink-muted">1 rescue at a time</span>
          </div>
          <p className="text-xs text-ink leading-snug">
            <strong>{activeClaim.businessName}</strong> ({activeClaim.weightKg} kg) — finish or
            release this hold before claiming another parcel.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScreen(3)}
              className="flex-1 min-h-[40px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              Open Pickup Brief
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={releaseSoftClaim}
              className="min-h-[40px] px-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-ink text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.s3ReleaseFree}
            </button>
          </div>
        </section>
      )}

      {!activeClaim && inTransitRescue && (
        <section className="p-3 rounded-2xl bg-safe-soft border border-safe/30 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-safe flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 shrink-0" />
              Delivery in progress
            </span>
            <span className="text-[11px] font-medium text-ink-muted">1 rescue at a time</span>
          </div>
          <p className="text-xs text-ink leading-snug">
            <strong>{inTransitRescue.businessName}</strong> ({inTransitRescue.weightKg} kg) is on
            your scooter. Complete kitchen drop-off before claiming another parcel.
          </p>
          <button
            type="button"
            onClick={() => setRole('kitchen')}
            className="w-full min-h-[40px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            Open Kitchen SMS Confirmation
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>
      )}

      {/* Ranked For You (AI-2) Header */}
      <div className="flex items-center justify-between pt-0.5">
        <h2 className="text-xs font-semibold text-ink">{t.s2RankedHeader}</h2>
        <span className="text-xs text-ink-muted countdown">
          {ranked.length} {ranked.length === 1 ? 'match' : 'matches'}
        </span>
      </div>

      {/* Window Cards — Countdown as Primary Visual Element */}
      {ranked.length === 0 ? (
        <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center space-y-2">
          <p className="text-sm font-semibold text-ink">No matching rescue windows</p>
          <p className="text-xs text-ink-muted leading-relaxed">
            {coldBagOnly
              ? 'No open cold-bag routes right now. Turn off the Cold-Bag filter to see all scooter fits.'
              : 'All open windows are either claimed, under the 20-minute safety cutoff, or over 12 kg.'}
          </p>
          {coldBagOnly && (
            <button
              type="button"
              onClick={() => setColdBagOnly(false)}
              className="min-h-[42px] px-4 rounded-xl bg-safe text-white text-xs font-semibold cursor-pointer"
            >
              Show all routes
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {ranked.map((item, idx) => {
            const { listing, freshness, rationale, roundTripMinutes, fuelEstimateLkr } = item;
            const isTopPick = idx === 0;

            const countdownTextColor =
              freshness.band === 'safe'
                ? 'text-safe'
                : freshness.band === 'warn'
                ? 'text-warn'
                : 'text-danger';

            const barColor =
              freshness.band === 'safe'
                ? 'bg-safe'
                : freshness.band === 'warn'
                ? 'bg-warn'
                : 'bg-danger';

            return (
              <article
                key={listing.id}
                className={`bg-white rounded-2xl p-3.5 border space-y-2.5 transition-colors ${
                  isTopPick
                    ? 'border-safe/50 ring-1 ring-safe/15 shadow-xs'
                    : 'border-slate-200'
                }`}
              >
                {/* Primary Countdown Row + Dish & Weight */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        className={`text-lg font-bold countdown leading-none ${countdownTextColor}`}
                      >
                        {formatMinutesToClock(freshness.remainingMinutes)} {t.s2WindowLeft}
                      </span>
                      {listing.isPrimaryDonor && (
                        <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-safe-soft text-safe">
                          New
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-ink leading-snug pt-0.5">
                      {listing.title} · <span className="countdown">{listing.weightKg} kg</span>
                    </h3>
                  </div>

                  {listing.coldBagRecommended && (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-lg bg-slate-100 text-ink border border-slate-200">
                      {listing.storage === 'hot' ? (
                        <Flame className="w-3.5 h-3.5 text-warn" />
                      ) : (
                        <Snowflake className="w-3.5 h-3.5 text-sky-700" />
                      )}
                      {t.s2ColdBagBadge}
                    </span>
                  )}
                </div>

                {/* Thin Freshness Window Bar */}
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${barColor}`}
                    style={{ width: `${freshness.percentRemaining}%` }}
                  />
                </div>

                {/* Effort, Distance & Area Only (Location Privacy Before Claim) */}
                <p className="text-xs text-ink-muted countdown">
                  {listing.area} · {listing.distanceKm.toFixed(1)} km · ~{roundTripMinutes} min
                  round trip · ~Rs. {fuelEstimateLkr} fuel
                </p>

                {/* Plain 1-Line AI-2 Rationale + Soft-Claim CTA */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="text-[11px] font-medium text-safe bg-safe-soft/80 border border-safe/15 px-2.5 py-1.5 rounded-lg leading-tight truncate">
                    AI Match: {rationale}
                  </span>

                  <button
                    type="button"
                    onClick={() => softClaimListing(listing.id)}
                    disabled={hasActiveRescue}
                    className={`shrink-0 min-h-[44px] px-4 rounded-xl text-xs font-semibold transition-colors ${
                      hasActiveRescue
                        ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                        : isTopPick
                        ? 'bg-safe hover:bg-emerald-900 text-white cursor-pointer'
                        : 'bg-white hover:bg-safe-soft text-safe border border-safe/40 cursor-pointer'
                    }`}
                  >
                    {hasActiveRescue ? 'Active Hold' : 'Soft-Claim'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quiet Footer Note When Hidden Listings Exist */}
      {!showFilters && filteredOut.length > 0 && (
        <button
          type="button"
          onClick={() => setShowFilters(true)}
          className="w-full text-center text-xs text-ink-muted hover:text-ink py-1 cursor-pointer"
        >
          {filteredOut.length} listing hidden by scooter &amp; safety filter · Tap to view
        </button>
      )}
    </div>
  );
};
