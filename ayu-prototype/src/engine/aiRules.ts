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

/**
 * Shared deterministic corridor clock (starts at 7:05 pm + evaluator fast-forward offset).
 * Both the PhoneFrame status bar and Screen 1 Cooked-Since intervals derive from this single source.
 */
export const CORRIDOR_BASE_MINUTES = 19 * 60 + 5; // 7:05 pm

export function getCorridorClockMinutes(clockOffsetMinutes: number): number {
  return CORRIDOR_BASE_MINUTES + Math.max(0, clockOffsetMinutes);
}

function normalizeDayMinutes(totalMinutes: number): number {
  const mod = totalMinutes % 1440;
  return mod < 0 ? mod + 1440 : mod;
}

export function formatClockTime(totalMinutes: number, uppercase = false): string {
  const norm = normalizeDayMinutes(totalMinutes);
  const hrs24 = Math.floor(norm / 60);
  const mins = norm % 60;
  const hrs12 = hrs24 % 12 || 12;
  const ampm = hrs24 >= 12 ? (uppercase ? 'PM' : 'pm') : uppercase ? 'AM' : 'am';
  return `${hrs12}:${mins.toString().padStart(2, '0')} ${ampm}`;
}

function formatClockRange(startMinutes: number, endMinutes: number): string {
  const sNorm = normalizeDayMinutes(startMinutes);
  const eNorm = normalizeDayMinutes(endMinutes);
  const sHrs24 = Math.floor(sNorm / 60);
  const eHrs24 = Math.floor(eNorm / 60);
  const sAmPm = sHrs24 >= 12 ? 'pm' : 'am';
  const eAmPm = eHrs24 >= 12 ? 'pm' : 'am';

  const sTime = `${sHrs24 % 12 || 12}:${(sNorm % 60).toString().padStart(2, '0')}`;
  const eTime = `${eHrs24 % 12 || 12}:${(eNorm % 60).toString().padStart(2, '0')}`;

  if (sAmPm === eAmPm) {
    return `${sTime} – ${eTime} ${eAmPm}`;
  }
  return `${sTime} ${sAmPm} – ${eTime} ${eAmPm}`;
}

export type CookedBucketId = 'recent' | 'prev_30m' | 'prev_90m' | 'older';

export interface DynamicCookedInterval {
  id: CookedBucketId;
  label: string;
  /** Conservative elapsed minutes (oldest edge of the interval) for AI-1 freshness math */
  elapsedMinutes: number;
  isConservativeEdge?: boolean;
}

/**
 * Pure deterministic 30-minute rounded cooked-time intervals (no AI, no gaps, no overlaps).
 * Anchors down to the nearest 30-minute boundary (e.g. 7:05 pm -> 7:00 pm) and partitions
 * the timeline backwards cleanly into 3 bounded slices + 1 conservative older edge bucket.
 */
export function getDynamicCookedTimeIntervals(
  clockOffsetMinutes: number
): DynamicCookedInterval[] {
  const nowMinutes = getCorridorClockMinutes(clockOffsetMinutes);
  const anchor = Math.floor(nowMinutes / 30) * 30;

  return [
    {
      id: 'recent',
      label: `After ${formatClockTime(anchor)}`,
      elapsedMinutes: Math.max(15, nowMinutes - anchor),
    },
    {
      id: 'prev_30m',
      label: formatClockRange(anchor - 30, anchor),
      elapsedMinutes: nowMinutes - (anchor - 30),
    },
    {
      id: 'prev_90m',
      label: formatClockRange(anchor - 90, anchor - 30),
      elapsedMinutes: nowMinutes - (anchor - 90),
    },
    {
      id: 'older',
      label: `Before ${formatClockTime(anchor - 90)}`,
      elapsedMinutes: nowMinutes - (anchor - 150),
      isConservativeEdge: true,
    },
  ];
}
