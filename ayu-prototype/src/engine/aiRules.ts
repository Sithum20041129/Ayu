import {
  type DonationListing,
  FALLBACK_HUB,
  type FoodCategory,
  PRIMARY_HUB,
  type RecipientHub,
  type StorageType,
} from '../data/corridorData';

export const BASE_SAFE_WINDOW_MIN: Record<FoodCategory, number> = {
  cooked_rice_curry: 240,
  dairy_sambol: 150,
  dry_bakery: 480,
};

export const STORAGE_MULTIPLIER: Record<StorageType, number> = {
  hot: 1.0,
  chilled: 1.4,
  ambient: 0.65,
};

export type FreshnessBand = 'safe' | 'warn' | 'danger';

export interface FreshnessResult {
  baseWindowMin: number;
  storageMultiplier: number;
  adjustedMaxMin: number;
  remainingMinutes: number;
  percentRemaining: number;
  band: FreshnessBand;
  isExpired: boolean;
  ruleSummary: string;
}

/**
 * AI-1 · Freshness Window Estimation (Deterministic Rules)
 * Safety Guardrail: AI can ONLY shorten, never extend a window.
 */
export function calculateFreshnessWindow(params: {
  category: FoodCategory;
  storage: StorageType;
  elapsedMinutes: number;
  shortenedMinutes: number;
  clockOffsetMinutes?: number;
  baseRemainingOverride?: number;
}): FreshnessResult {
  const baseWindowMin = BASE_SAFE_WINDOW_MIN[params.category];
  const storageMultiplier = STORAGE_MULTIPLIER[params.storage];
  const adjustedMaxMin = Math.round(baseWindowMin * storageMultiplier);
  const safeShorten = Math.max(0, params.shortenedMinutes); // never negative (never extend)
  const clockOffset = Math.max(0, params.clockOffsetMinutes ?? 0);

  const rawRemaining =
    params.baseRemainingOverride !== undefined
      ? params.baseRemainingOverride - safeShorten - clockOffset
      : adjustedMaxMin - params.elapsedMinutes - safeShorten - clockOffset;

  const remainingMinutes = Math.max(0, Math.round(rawRemaining));
  const percentRemaining = Math.min(
    100,
    Math.max(0, Math.round((remainingMinutes / Math.max(1, adjustedMaxMin)) * 100))
  );

  let band: FreshnessBand = 'safe';
  if (remainingMinutes < 20) {
    band = 'danger';
  } else if (remainingMinutes < 60) {
    band = 'warn';
  }

  const ruleSummary = `${baseWindowMin}m base × ${storageMultiplier.toFixed(2)}× storage${
    safeShorten > 0 ? ` − ${safeShorten}m safety trim` : ''
  }`;

  return {
    baseWindowMin,
    storageMultiplier,
    adjustedMaxMin,
    remainingMinutes,
    percentRemaining,
    band,
    isExpired: remainingMinutes <= 0,
    ruleSummary,
  };
}

export interface RankedListing {
  listing: DonationListing;
  freshness: FreshnessResult;
  urgencyScore: number;
  rationale: string;
  roundTripMinutes: number;
  fuelEstimateLkr: number;
}

export interface FilteredOutListing {
  listing: DonationListing;
  reason: string;
}

export interface Ai2FeedResult {
  ranked: RankedListing[];
  filteredOut: FilteredOutListing[];
}

/**
 * AI-2 · Window-Aware Matching & Effort Estimator
 * Filter: Exclude listings >12 kg (too heavy for scooter) or <20 min remaining.
 * Score: urgencyScore = (1 / remainingMinutes) * 0.65 + (1 / distanceKm) * 0.35
 */
export function rankCorridorListings(
  listings: DonationListing[],
  clockOffsetMinutes: number
): Ai2FeedResult {
  const ranked: RankedListing[] = [];
  const filteredOut: FilteredOutListing[] = [];

  for (const listing of listings) {
    if (listing.status !== 'open') continue;

    const freshness = calculateFreshnessWindow({
      category: listing.category,
      storage: listing.storage,
      elapsedMinutes: listing.elapsedMinutes,
      shortenedMinutes: listing.shortenedMinutes,
      clockOffsetMinutes,
      baseRemainingOverride: listing.baseRemainingOverride,
    });

    if (listing.weightKg > 12) {
      filteredOut.push({
        listing,
        reason: `Excluded (${listing.weightKg} kg > 12 kg scooter limit)`,
      });
      continue;
    }

    if (freshness.remainingMinutes < 20) {
      filteredOut.push({
        listing,
        reason:
          freshness.remainingMinutes === 0
            ? 'Expired (0 min remaining)'
            : `Unsafe window (${freshness.remainingMinutes}m < 20m cutoff)`,
      });
      continue;
    }

    const urgencyScore =
      (1 / freshness.remainingMinutes) * 0.65 + (1 / Math.max(0.2, listing.distanceKm)) * 0.35;

    // Rule-based effort & fuel estimate
    const roundTripMinutes = Math.round(listing.distanceKm * 6 + 26);
    const fuelEstimateLkr = Math.round(((listing.distanceKm * 2 + 1.8) * 26) / 10) * 10;

    ranked.push({
      listing,
      freshness,
      urgencyScore,
      rationale: '',
      roundTripMinutes,
      fuelEstimateLkr,
    });
  }

  ranked.sort((a, b) => b.urgencyScore - a.urgencyScore);

  // Assign plain 1-line rationale after sorting
  const minRemaining = ranked.length > 0 ? Math.min(...ranked.map((r) => r.freshness.remainingMinutes)) : 0;
  const minDistance = ranked.length > 0 ? Math.min(...ranked.map((r) => r.listing.distanceKm)) : 0;

  ranked.forEach((item, idx) => {
    const parts: string[] = [];
    if (item.freshness.remainingMinutes === minRemaining) {
      parts.push('Closes soonest');
    } else if (item.listing.distanceKm === minDistance) {
      parts.push('Closest pickup');
    } else if (idx === 0) {
      parts.push('Best urgency match');
    } else {
      parts.push('Safe window');
    }
    parts.push(`${item.listing.distanceKm.toFixed(1)} km`);
    parts.push('fits scooter');
    item.rationale = parts.join(' · ');
  });

  return {
    ranked: ranked.slice(0, 3),
    filteredOut,
  };
}

/**
 * Stress Re-routing Rule:
 * If a late pickup / fast-forwarded clock leaves < 45 min remaining (and > 0),
 * automatically re-route from Dehiwala Community Meal Centre (1.8 km) to
 * Ratmalana Elders' Kitchen (0.9 km nearer) to keep the rescue inside the Freshness Window.
 */
export function selectActiveRecipientHub(remainingMinutes: number): {
  hub: RecipientHub;
  isRerouted: boolean;
  reason: string;
} {
  if (remainingMinutes > 0 && remainingMinutes < 45) {
    return {
      hub: FALLBACK_HUB,
      isRerouted: true,
      reason: `Auto re-routed (${remainingMinutes}m left): Ratmalana Elders' Kitchen is 0.9 km nearer to protect freshness.`,
    };
  }
  return {
    hub: PRIMARY_HUB,
    isRerouted: false,
    reason: 'Primary corridor hub within safe window.',
  };
}

export function formatMinutesToClock(totalMinutes: number): string {
  const m = Math.max(0, Math.round(totalMinutes));
  const hrs = Math.floor(m / 60);
  const mins = m % 60;
  if (hrs === 0) return `${mins}m`;
  return `${hrs}h ${mins.toString().padStart(2, '0')}m`;
}

export function formatSecondsToMMSS(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
