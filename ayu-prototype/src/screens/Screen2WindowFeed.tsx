import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import { ScooterHeroIllustration } from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { formatMinutesToClock, rankCorridorListings } from '../engine/aiRules';

export const Screen2WindowFeed: React.FC = () => {
  const {
    state,
    softClaimListing,
    releaseSoftClaim,
    setScreen,
    toggleGuideMode,
  } = useAyuStore();
  const t = I18N[state.lang];

  const [showFilters, setShowFilters] = useState(false);
  const [coldBagOnly, setColdBagOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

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

  const missionPct = Math.min(
    100,
    Math.round((state.mission.currentMeals / state.mission.targetMeals) * 100)
  );

  const isGuided = state.guideMode;

  return (
    <div className="px-4 pt-1 pb-7 space-y-4 animate-hs-in">
      {isGuided && (
        <StepGuideCard
          roleLabel={t.roleRider}
          step={1}
          totalSteps={1}
          instruction={
            activeClaim
              ? t.guideVolFeedClaim
              : inTransitRescue
              ? t.guideVolFeedTransit
              : t.guideVolFeedDefault
          }
          onShowAll={toggleGuideMode}
        />
      )}

      {/* Friendly Greeting Header + Filter Pill */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <ScooterHeroIllustration className="w-14 h-14 shrink-0" />
          <div className="min-w-0">
            <h1 className="text-xl font-black text-hs-teal leading-tight truncate">
              {t.s2Title}
            </h1>
            <p className="text-xs font-medium text-hs-muted truncate mt-0.5">
              {state.volunteer.name} · {state.volunteer.roleLabel}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-label="Toggle route filters"
          aria-expanded={showFilters}
          className={`w-11 h-11 rounded-full flex items-center justify-center transition active:scale-95 cursor-pointer relative shrink-0 ${
            showFilters || coldBagOnly
              ? 'bg-hs-teal text-white shadow-xs'
              : 'bg-white text-hs-teal shadow-xs hover:bg-hs-cream'
          }`}
        >
          {showFilters ? <X className="w-4 h-4" /> : <SlidersHorizontal className="w-4 h-4" />}
          {(coldBagOnly || filteredOut.length > 0) && !showFilters && (
            <span className="w-2.5 h-2.5 rounded-full bg-hs-coral absolute top-2 right-2 ring-2 ring-white" />
          )}
        </button>
      </div>

      {/* M-2 Neighbourhood Mission Warm Banner */}
      <section className="rounded-3xl p-4 bg-hs-yellow-soft space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-hs-teal">
            {t.s2MissionLabel} · Nugegoda &amp; Moratuwa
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
      </section>

      {/* Collapsible Filter & AI-2 Safety Disclosure Drawer */}
      {showFilters && (
        <section className="hs-card p-4 space-y-3 animate-hs-in">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal">{t.s2FiltersTitle}</span>
            <span className="text-[11px] font-bold text-hs-muted bg-hs-cream-light px-2.5 py-0.5 rounded-full">
              ≤12 kg · ≥20m
            </span>
          </div>

          <button
            type="button"
            onClick={() => setColdBagOnly((v) => !v)}
            className={`w-full min-h-[46px] px-4 rounded-2xl text-xs font-extrabold flex items-center justify-between transition cursor-pointer ${
              coldBagOnly
                ? 'bg-hs-teal text-white'
                : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Snowflake className="w-4 h-4" />
              {t.s2ColdBagOnly}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px]">
              {coldBagOnly ? 'On' : 'Off'}
            </span>
          </button>

          {filteredOut.length > 0 && (
            <div className="pt-2.5 border-t border-hs-cream space-y-1.5">
              <p className="text-[11px] font-bold text-hs-muted">
                Not shown — too heavy or closing soon ({filteredOut.length}):
              </p>
              {filteredOut.map((f) => (
                <div
                  key={f.listing.id}
                  className="text-xs flex items-center justify-between gap-2 bg-hs-peach-soft/70 px-3 py-1.5 rounded-xl"
                >
                  <span className="text-hs-teal font-bold truncate">{f.listing.businessName}</span>
                  <span className="shrink-0 text-danger text-[11px] font-bold">{f.reason}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Active Single-Rescue Lock Banner */}
      {activeClaim && (
        <section className="rounded-3xl p-4 bg-hs-green-soft space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-hs-coral shrink-0" />
              Active trip claimed
            </span>
            <span className="text-[11px] font-bold text-hs-teal/75 bg-white/80 px-2.5 py-0.5 rounded-full">
              1 rescue at a time
            </span>
          </div>
          <p className="text-xs font-medium text-hs-charcoal leading-relaxed">
            <strong>{activeClaim.businessName}</strong> ({activeClaim.weightKg} kg) — finish or
            cancel this trip before claiming another pack.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScreen(3)}
              className="flex-1 min-h-[44px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              Open Pickup Brief
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={releaseSoftClaim}
              className="min-h-[44px] px-4 rounded-full bg-white hover:bg-hs-cream text-hs-teal text-xs font-extrabold transition cursor-pointer"
            >
              Cancel Trip
            </button>
          </div>
        </section>
      )}

      {!activeClaim && inTransitRescue && (
        <section className="rounded-3xl p-4 bg-hs-lavender space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-hs-coral shrink-0" />
              Delivery in progress
            </span>
            <span className="text-[11px] font-bold text-hs-teal/75 bg-white/80 px-2.5 py-0.5 rounded-full">
              On scooter
            </span>
          </div>
          <p className="text-xs font-medium text-hs-charcoal leading-relaxed">
            <strong>{inTransitRescue.businessName}</strong> ({inTransitRescue.weightKg} kg) is on
            your scooter. Complete kitchen drop-off first.
          </p>
          <button
            type="button"
            onClick={() => setScreen(4)}
            className="w-full min-h-[44px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            View Active Delivery
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* Ranked For You Header */}
      <div className="flex items-center justify-between pt-1">
        <h2 className="text-xs font-extrabold text-hs-muted uppercase tracking-wider">
          {t.s2RankedHeader}
        </h2>
        <span className="text-xs font-extrabold text-hs-teal countdown">
          {ranked.length} {ranked.length === 1 ? 'match' : 'matches'}
        </span>
      </div>

      {/* Window Cards */}
      {ranked.length === 0 ? (
        <div className="hs-card p-6 text-center space-y-3">
          <ScooterHeroIllustration className="w-20 h-20 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-hs-teal">{t.s2NoMatchesTitle}</h3>
            <p className="text-xs text-hs-muted leading-relaxed">
              {coldBagOnly
                ? 'No open cold-bag routes right now. Turn off the filter to see all scooter fits.'
                : 'All open windows are either claimed, under the 20-minute safety cutoff, or over 12 kg.'}
            </p>
          </div>
          {coldBagOnly && (
            <button
              type="button"
              onClick={() => setColdBagOnly(false)}
              className="min-h-[46px] px-6 rounded-full bg-hs-coral text-white text-xs font-extrabold cursor-pointer"
            >
              Show all routes
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {ranked.map((item, idx) => {
            const { listing, freshness, rationale, roundTripMinutes, fuelEstimateLkr } = item;
            const isTopPick = idx === 0;

            const countdownTone =
              freshness.band === 'safe'
                ? 'text-hs-teal'
                : freshness.band === 'warn'
                ? 'text-hs-coral'
                : 'text-danger';

            const barColor =
              freshness.band === 'safe'
                ? 'bg-hs-teal'
                : freshness.band === 'warn'
                ? 'bg-hs-coral'
                : 'bg-danger';

            const isExpanded = expandedId === listing.id;

            return (
              <article
                key={listing.id}
                className={`hs-card p-4 space-y-3 transition-all ${
                  isTopPick ? 'ring-2 ring-hs-yellow' : ''
                }`}
              >
                {/* Clickable Card Header with Dropdown Arrow */}
                <button
                  type="button"
                  onClick={() => setExpandedId((prev) => (prev === listing.id ? null : listing.id))}
                  aria-expanded={isExpanded}
                  className="w-full text-left space-y-3 cursor-pointer"
                >
                  {/* Top Row: Countdown + Cold-Bag Badge + Dropdown Arrow */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-2xl font-black font-display countdown leading-none ${countdownTone}`}
                        >
                          {formatMinutesToClock(freshness.remainingMinutes)} {t.s2WindowLeft}
                        </span>
                        {listing.isPrimaryDonor && (
                          <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-hs-yellow text-hs-teal">
                            New
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm font-extrabold text-hs-teal leading-snug">
                        {listing.title}
                      </h3>
                      <p className="text-xs font-bold text-hs-muted countdown">
                        {listing.weightKg} kg
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {listing.coldBagRecommended && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-hs-cream text-hs-teal">
                          {listing.storage === 'hot' ? (
                            <Flame className="w-3.5 h-3.5 text-hs-coral" />
                          ) : (
                            <Snowflake className="w-3.5 h-3.5 text-hs-teal" />
                          )}
                          {t.s2ColdBagBadge}
                        </span>
                      )}
                      <span className="w-8 h-8 rounded-full bg-hs-cream text-hs-teal flex items-center justify-center">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Smooth Freshness Bar */}
                  <div className="w-full h-2 rounded-full bg-hs-cream overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${barColor}`}
                      style={{ width: `${freshness.percentRemaining}%` }}
                    />
                  </div>

                  {/* Effort, Distance & Area (Location Privacy Before Claim) */}
                  <p className="text-xs font-semibold text-hs-muted countdown">
                    {listing.area} · {listing.distanceKm.toFixed(1)} km · ~{roundTripMinutes}m trip ·
                    ~Rs. {fuelEstimateLkr} fuel
                  </p>

                  {/* AI-2 Rationale Pill */}
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-hs-lavender-dark bg-hs-lavender px-3 py-1.5 rounded-full max-w-full">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{rationale}</span>
                  </div>
                </button>

                {/* Expanded Extra Details + Claim Trip CTA */}
                {isExpanded && (
                  <div className="pt-3 border-t border-black/10 space-y-3 animate-hs-in">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-hs-cream">
                        <p className="text-[10px] font-bold text-hs-muted uppercase">Portions</p>
                        <p className="font-extrabold text-hs-teal mt-0.5 flex items-center gap-1">
                          <Utensils className="w-3.5 h-3.5 text-hs-coral" />~{listing.estimatedMeals} meals
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-hs-cream">
                        <p className="text-[10px] font-bold text-hs-muted uppercase">Dietary</p>
                        <p className="font-extrabold text-hs-teal mt-0.5 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-safe" />
                          {listing.halalCertified ? 'Halal Certified' : 'Non-Halal'}
                        </p>
                      </div>
                    </div>

                    {/* Donor Handling & Safety Summary */}
                    <div className="p-3 rounded-xl bg-hs-cream space-y-1.5">
                      <p className="text-[10px] font-extrabold text-hs-muted uppercase tracking-wider">
                        Food Safety &amp; Handling
                      </p>
                      {[
                        listing.handlingChecks.cookedWithinWindow,
                        listing.handlingChecks.holdingTemp,
                        listing.handlingChecks.dietaryAndAllergens,
                        listing.handlingChecks.packaging,
                      ].map((check) => (
                        <div key={check} className="flex items-start gap-2 text-xs text-hs-charcoal">
                          <Check className="w-3.5 h-3.5 text-safe shrink-0 mt-0.5" />
                          <span className="leading-snug">{check}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-[11px] font-medium text-hs-muted">
                      Exact pickup door and donor contact unlock once you claim the trip.
                    </p>

                    <button
                      type="button"
                      onClick={() => softClaimListing(listing.id)}
                      disabled={hasActiveRescue}
                      className={`w-full min-h-[48px] rounded-full text-sm font-extrabold transition active:scale-[0.98] ${
                        hasActiveRescue
                          ? 'bg-hs-cream text-hs-muted cursor-not-allowed'
                          : isTopPick
                          ? 'bg-hs-coral hover:bg-hs-coral-dark text-white shadow-xs cursor-pointer'
                          : 'bg-hs-teal hover:bg-hs-teal-dark text-white cursor-pointer'
                      }`}
                    >
                      {hasActiveRescue ? t.s2ActiveHoldBtn : 'Claim Trip'}
                    </button>
                  </div>
                )}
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
          className="w-full text-center text-xs font-bold text-hs-muted hover:text-hs-teal py-2 cursor-pointer"
        >
          {filteredOut.length} listing hidden by scooter &amp; safety filter · Tap to view
        </button>
      )}
    </div>
  );
};
