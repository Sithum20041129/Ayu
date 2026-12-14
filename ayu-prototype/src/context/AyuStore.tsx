import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  type AllergenTag,
  type CorridorMission,
  type DonationListing,
  type FoodCategory,
  type HalalStatus,
  INITIAL_LISTINGS,
  INITIAL_MISSION,
  INITIAL_VOLUNTEER,
  NIMAL_DEFAULT_DRAFT,
  type StorageType,
  type VolunteerProfile,
} from '../data/corridorData';
import { type Lang } from '../data/i18n';
import {
  calculateFreshnessWindow,
  type CookedBucketId,
  getDynamicCookedTimeIntervals,
  selectActiveRecipientHub,
} from '../engine/aiRules';

export type EvaluatorRole = 'donor' | 'volunteer' | 'kitchen';
export type ScreenId = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type DonorTab = 'home' | 'post' | 'track' | 'messages';
export type KitchenTab = 'home' | 'sms';

export interface DonorDraft {
  title: string;
  description: string;
  variety: string;
  trayCount: number;
  category: FoodCategory;
  storage: StorageType;
  weightKg: number;
  estimatedMeals: number;
  elapsedMinutes: number;
  shortenedMinutes: number;
  baseRemainingOverride?: number;
  cookedBucketId: CookedBucketId;
  heldWarmSince: string;
  halalStatus: HalalStatus;
  halalCertified: boolean;
  allergensConfirmed: boolean;
  allergenTags: AllergenTag[];
  photoCaptured: boolean;
  photoDataUrl: string | null;
  photoLabel: string | null;
  freshnessGenerated: boolean;
  activePresetId: string | null;
  voiceTranscript: string | null;
  voiceAudioName: string | null;
}

export interface KitchenSmsMessage {
  id: string;
  sender: 'ayu' | 'fathima';
  time: string;
  tag?: 'ESTIMATED' | 'CONFIRMED DISPATCH' | 'REROUTED' | 'VERIFIED';
  text: string;
  hasVoiceNote?: boolean;
  voiceDuration?: string;
}

export interface OfflineQueueItem {
  id: string;
  label: string;
  timestamp: string;
  payloadSummary: string;
}

export interface PersistedAyuState {
  lang: Lang;
  role: EvaluatorRole;
  screen: ScreenId;
  donorTab: DonorTab;
  kitchenTab: KitchenTab;
  guideMode: boolean;
  guideStepByScreen: Record<ScreenId, number>;
  offlineMode: boolean;
  clockOffsetMinutes: number;
  listings: DonationListing[];
  donorDraft: DonorDraft;
  donorPublishedId: string | null;
  activeClaimId: string | null;
  claimHoldSeconds: number;
  handoffCompletedId: string | null;
  kitchenConfirmedId: string | null;
  kitchenMessages: KitchenSmsMessage[];
  volunteer: VolunteerProfile;
  mission: CorridorMission;
  offlineQueue: OfflineQueueItem[];
  lastStressNotice: string | null;
}

const STORAGE_KEY = 'ayu_prototype_state_v11';

const DEFAULT_GUIDE_STEPS: Record<ScreenId, number> = {
  0: 1,
  1: 1,
  2: 1,
  3: 1,
  4: 1,
  5: 1,
  6: 1,
};

function createInitialDraft(): DonorDraft {
  const defaultInterval = getDynamicCookedTimeIntervals(0).find((i) => i.id === 'prev_90m')!;
  return {
    title: 'Samba Rice & Dhal/Chicken Curry',
    description: '',
    variety: 'Samba',
    trayCount: 3,
    category: NIMAL_DEFAULT_DRAFT.category,
    storage: NIMAL_DEFAULT_DRAFT.storage,
    weightKg: NIMAL_DEFAULT_DRAFT.weightKg,
    estimatedMeals: NIMAL_DEFAULT_DRAFT.estimatedMeals,
    elapsedMinutes: defaultInterval.elapsedMinutes,
    shortenedMinutes: 0,
    cookedBucketId: defaultInterval.id,
    heldWarmSince: defaultInterval.label,
    // Saved from Nimal's restaurant profile (toggleable); allergens default to safe 'unknown' per AI-4 guardrail.
    halalStatus: 'halal',
    halalCertified: true,
    allergensConfirmed: true,
    allergenTags: ['unknown'],
    photoCaptured: false,
    photoDataUrl: null,
    photoLabel: null,
    freshnessGenerated: false,
    activePresetId: null,
    voiceTranscript: null,
    voiceAudioName: null,
  };
}

function createInitialKitchenMessages(): KitchenSmsMessage[] {
  return [
    {
      id: 'sms-1',
      sender: 'ayu',
      time: '4:00 pm',
      tag: 'ESTIMATED',
      text: 'AYU Early Estimate (Not Confirmed Yet): Nugegoda area may have ~18–25 hot rice & curry meals tonight around 7:15 pm. No prep needed yet — we will text once a rider confirms pickup.',
      hasVoiceNote: true,
      voiceDuration: '0:12 (සිං / தமி)',
    },
  ];
}

function createInitialState(): PersistedAyuState {
  return {
    lang: 'en',
    role: 'donor',
    screen: 1,
    donorTab: 'home',
    kitchenTab: 'home',
    guideMode: true,
    guideStepByScreen: { ...DEFAULT_GUIDE_STEPS },
    offlineMode: false,
    clockOffsetMinutes: 0,
    listings: INITIAL_LISTINGS,
    donorDraft: createInitialDraft(),
    donorPublishedId: null,
    activeClaimId: null,
    claimHoldSeconds: 600, // 10:00 soft-claim hold
    handoffCompletedId: null,
    kitchenConfirmedId: null,
    kitchenMessages: createInitialKitchenMessages(),
    volunteer: INITIAL_VOLUNTEER,
    mission: INITIAL_MISSION,
    offlineQueue: [],
    lastStressNotice: null,
  };
}

function loadState(): PersistedAyuState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as PersistedAyuState;
    if (!parsed || !Array.isArray(parsed.listings)) return createInitialState();
    return {
      ...createInitialState(),
      ...parsed,
      guideStepByScreen: {
        ...DEFAULT_GUIDE_STEPS,
        ...(parsed.guideStepByScreen || {}),
      },
    };
  } catch {
    return createInitialState();
  }
}

interface AyuContextValue {
  state: PersistedAyuState;
  setLang: (lang: Lang) => void;
  setRole: (role: EvaluatorRole) => void;
  setScreen: (screen: ScreenId) => void;
  setDonorTab: (tab: DonorTab) => void;
  setKitchenTab: (tab: KitchenTab) => void;
  toggleGuideMode: () => void;
  setGuideStep: (screen: ScreenId, step: number) => void;
  nextGuideStep: (screen: ScreenId, maxSteps: number) => void;
  prevGuideStep: (screen: ScreenId) => void;
  updateDonorDraft: (patch: Partial<DonorDraft>) => void;
  shortenDonorDraftWindow: (minutes?: number) => void;
  setDonorDraftWindow: (minutes: number | null) => void;
  setListingPickupWindow: (listingId: string, minutes: number) => void;
  publishDonorListing: () => boolean;
  cancelDonorListing: (listingId?: string) => void;
  softClaimListing: (listingId: string) => void;
  releaseSoftClaim: () => void;
  proceedToHandoff: () => void;
  completeHandoff: (params: {
    trayPhotoCaptured: boolean;
    conditionSealed: boolean;
    conditionTempOk: boolean;
    conditionTempLabel?: 'warm' | 'chilled' | 'ambient';
    method: 'qr' | 'pin';
  }) => void;
  submitKitchenReply: (replyText: string, optionalNote?: string) => {
    accepted: boolean;
    message: string;
  };
  toggleRestWeek: () => void;
  // Evaluator Stress Controls
  toggleOfflineMode: () => void;
  syncOfflineQueueNow: () => void;
  triggerFlagUnsafeStress: () => void;
  triggerFastForwardClock: (minutes?: number) => void;
  clearStressNotice: () => void;
  resetDemo: () => void;
}

const AyuContext = createContext<AyuContextValue | null>(null);

export const AyuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedAyuState>(loadState);

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [state]);

  // Live 1-second tick for 10:00 Soft-Claim hold timer (ticks across ALL screens whenever active!)
  useEffect(() => {
    if (!state.activeClaimId) return;
    const timer = window.setInterval(() => {
      setState((prev) => {
        if (!prev.activeClaimId) return prev;
        if (prev.claimHoldSeconds <= 1) {
          // Gracefully release expired soft-claim back to open pool
          return {
            ...prev,
            activeClaimId: null,
            claimHoldSeconds: 600,
            listings: prev.listings.map((l) =>
              l.id === prev.activeClaimId ? { ...l, status: 'open' } : l
            ),
            lastStressNotice: '10-minute soft-claim hold ended — pack returned to the pool penalty-free.',
          };
        }
        return { ...prev, claimHoldSeconds: prev.claimHoldSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.activeClaimId]);

  const setLang = (lang: Lang) => setState((prev) => ({ ...prev, lang }));

  const setDonorTab = (donorTab: DonorTab) =>
    setState((prev) => ({ ...prev, role: 'donor', screen: 1, donorTab }));

  const setKitchenTab = (kitchenTab: KitchenTab) =>
    setState((prev) => ({
      ...prev,
      role: 'kitchen',
      screen: 5,
      kitchenTab,
      guideStepByScreen: {
        ...prev.guideStepByScreen,
        5: 1,
      },
    }));

  const toggleGuideMode = () =>
    setState((prev) => ({ ...prev, guideMode: !prev.guideMode }));

  const setGuideStep = (screen: ScreenId, step: number) =>
    setState((prev) => ({
      ...prev,
      guideStepByScreen: {
        ...prev.guideStepByScreen,
        [screen]: Math.max(1, step),
      },
    }));

  const nextGuideStep = (screen: ScreenId, maxSteps: number) =>
    setState((prev) => {
      const current = prev.guideStepByScreen[screen] ?? 1;
      return {
        ...prev,
        guideStepByScreen: {
          ...prev.guideStepByScreen,
          [screen]: Math.min(maxSteps, current + 1),
        },
      };
    });

  const prevGuideStep = (screen: ScreenId) =>
    setState((prev) => {
      const current = prev.guideStepByScreen[screen] ?? 1;
      return {
        ...prev,
        guideStepByScreen: {
          ...prev.guideStepByScreen,
          [screen]: Math.max(1, current - 1),
        },
      };
    });

  const setScreen = (screen: ScreenId) => {
    const inferredRole: EvaluatorRole =
      screen === 1 ? 'donor' : screen === 5 ? 'kitchen' : 'volunteer';
    setState((prev) => ({ ...prev, screen, role: inferredRole }));
  };

  const setRole = (role: EvaluatorRole) => {
    setState((prev) => {
      if (role === 'donor') {
        return { ...prev, role: 'donor', screen: 1, donorTab: 'home' };
      }
      if (role === 'kitchen') {
        return { ...prev, role: 'kitchen', screen: 5, kitchenTab: 'home' };
      }
      return { ...prev, role: 'volunteer', screen: 0 };
    });
  };

  const updateDonorDraft = (patch: Partial<DonorDraft>) => {
    setState((prev) => ({
      ...prev,
      donorDraft: { ...prev.donorDraft, ...patch },
    }));
  };

  const shortenDonorDraftWindow = (minutes = 30) => {
    setState((prev) => ({
      ...prev,
      donorDraft: {
        ...prev.donorDraft,
        shortenedMinutes: prev.donorDraft.shortenedMinutes + Math.max(0, minutes),
      },
    }));
  };

  const setDonorDraftWindow = (minutes: number | null) => {
    setState((prev) => {
      if (minutes === null) {
        return {
          ...prev,
          donorDraft: {
            ...prev.donorDraft,
            baseRemainingOverride: undefined,
            shortenedMinutes: 0,
          },
        };
      }
      const clamped = Math.max(15, Math.min(480, Math.round(minutes)));
      return {
        ...prev,
        donorDraft: {
          ...prev.donorDraft,
          baseRemainingOverride: clamped + prev.clockOffsetMinutes,
          shortenedMinutes: 0,
        },
      };
    });
  };

  const setListingPickupWindow = (listingId: string, minutes: number) => {
    const clamped = Math.max(15, Math.min(480, Math.round(minutes)));
    setState((prev) => ({
      ...prev,
      listings: prev.listings.map((item) =>
        item.id === listingId
          ? {
              ...item,
              baseRemainingOverride: clamped + prev.clockOffsetMinutes,
              shortenedMinutes: 0,
            }
          : item
      ),
    }));
  };

  const publishDonorListing = (): boolean => {
    const draft = state.donorDraft;
    const freshness = calculateFreshnessWindow({
      category: draft.category,
      storage: draft.storage,
      elapsedMinutes: draft.elapsedMinutes,
      shortenedMinutes: draft.shortenedMinutes,
      clockOffsetMinutes: state.clockOffsetMinutes,
      baseRemainingOverride: draft.baseRemainingOverride,
    });

    const halalDone = draft.halalStatus !== 'unconfirmed' || draft.halalCertified;
    if (!draft.freshnessGenerated || freshness.isExpired || !halalDone || !draft.allergensConfirmed) {
      return false;
    }

    const allergenSummary =
      draft.allergenTags.length === 0
        ? 'Allergens declared by donor'
        : draft.allergenTags
            .map((tag) =>
              tag === 'dairy_coconut'
                ? 'Dairy / Coconut'
                : tag === 'nuts'
                ? 'Contains Nuts'
                : tag === 'unknown'
                ? 'Unknown allergens (caution)'
                : 'No known allergens'
            )
            .join(', ');

    const dietaryPrefix =
      draft.halalStatus === 'halal' || draft.halalCertified
        ? 'Halal-certified kitchen'
        : 'Non-Halal kitchen';

    const existingDonorBatches = state.listings.filter((l) => l.isPrimaryDonor).length;
    const newId =
      existingDonorBatches === 0
        ? 'listing-nimal-primary'
        : `listing-nimal-${existingDonorBatches + 1}-${Date.now().toString().slice(-4)}`;
    const backupPin =
      existingDonorBatches === 0
        ? NIMAL_DEFAULT_DRAFT.backupPin
        : String(4821 + existingDonorBatches * 113).slice(0, 4);

    const newListing: DonationListing = {
      id: newId,
      donorName: NIMAL_DEFAULT_DRAFT.donorName,
      businessName: NIMAL_DEFAULT_DRAFT.businessName,
      area: NIMAL_DEFAULT_DRAFT.area,
      title: draft.title,
      category: draft.category,
      storage: draft.storage,
      weightKg: draft.weightKg,
      estimatedMeals: draft.estimatedMeals,
      distanceKm: NIMAL_DEFAULT_DRAFT.distanceKm,
      elapsedMinutes: draft.elapsedMinutes,
      shortenedMinutes: draft.shortenedMinutes,
      baseRemainingOverride: draft.baseRemainingOverride,
      heldWarmSince: draft.heldWarmSince,
      halalCertified: draft.halalStatus === 'halal' || draft.halalCertified,
      allergensConfirmed: draft.allergensConfirmed,
      coldBagRecommended: draft.category !== 'dry_bakery',
      pickupGate: NIMAL_DEFAULT_DRAFT.pickupGate,
      contactPhone: NIMAL_DEFAULT_DRAFT.contactPhone,
      backupPin,
      status: 'open',
      isPrimaryDonor: true,
      handlingChecks: {
        cookedWithinWindow: `Prepared today · held since ${draft.heldWarmSince}`,
        holdingTemp:
          draft.storage === 'hot'
            ? 'Held hot >60°C in covered stainless steel trays'
            : draft.storage === 'chilled'
            ? 'Chilled <5°C in commercial cooler'
            : 'Ambient room temp (29°C Colombo — shortened window applied)',
        packaging: `${draft.trayCount} food-grade sealed trays · ${draft.description}`,
        dietaryAndAllergens: `${dietaryPrefix} · ${allergenSummary}`,
      },
    };

    setState((prev) => {
      const freshDraft = createInitialDraft();
      return {
        ...prev,
        listings: [newListing, ...prev.listings],
        donorPublishedId: newId,
        donorTab: 'track',
        guideStepByScreen: {
          ...prev.guideStepByScreen,
          1: 1,
        },
        donorDraft: {
          ...freshDraft,
          halalStatus: prev.donorDraft.halalStatus,
          halalCertified: prev.donorDraft.halalCertified,
        },
        lastStressNotice: null,
      };
    });
    return true;
  };

  const cancelDonorListing = (listingId?: string) => {
    setState((prev) => {
      const targetId = listingId ?? prev.donorPublishedId;
      if (!targetId) return prev;
      const remainingListings = prev.listings.filter((l) => l.id !== targetId);
      const nextDonorListing = remainingListings.find((l) => l.isPrimaryDonor);
      return {
        ...prev,
        listings: remainingListings,
        donorPublishedId: nextDonorListing?.id ?? null,
        activeClaimId: prev.activeClaimId === targetId ? null : prev.activeClaimId,
      };
    });
  };

  const softClaimListing = (listingId: string) => {
    setState((prev) => {
      // Enforce 1 active rescue at a time (prevents over-claiming or orphaned claims)
      const hasActiveClaim = Boolean(
        prev.activeClaimId &&
          prev.listings.some((l) => l.id === prev.activeClaimId && l.status === 'claimed')
      );
      const hasInTransit = prev.listings.some((l) => l.status === 'picked_up');
      if (hasActiveClaim || hasInTransit) {
        return prev;
      }

      return {
        ...prev,
        activeClaimId: listingId,
        claimHoldSeconds: 600,
        role: 'volunteer',
        screen: 3,
        guideStepByScreen: {
          ...prev.guideStepByScreen,
          3: 1,
        },
        listings: prev.listings.map((l) =>
          l.id === listingId ? { ...l, status: 'claimed' } : l
        ),
      };
    });
  };

  const releaseSoftClaim = () => {
    setState((prev) => {
      if (!prev.activeClaimId) return prev;
      return {
        ...prev,
        activeClaimId: null,
        claimHoldSeconds: 600,
        screen: 2,
        listings: prev.listings.map((l) =>
          l.id === prev.activeClaimId ? { ...l, status: 'open' } : l
        ),
      };
    });
  };

  const proceedToHandoff = () => {
    setState((prev) => ({
      ...prev,
      role: 'volunteer',
      screen: 4,
      guideStepByScreen: {
        ...prev.guideStepByScreen,
        4: 1,
      },
    }));
  };

  const completeHandoff = (params: {
    trayPhotoCaptured: boolean;
    conditionSealed: boolean;
    conditionTempOk: boolean;
    conditionTempLabel?: 'warm' | 'chilled' | 'ambient';
    method: 'qr' | 'pin';
  }) => {
    setState((prev) => {
      const targetId = prev.activeClaimId || prev.donorPublishedId;
      const target = prev.listings.find((l) => l.id === targetId);
      if (!target) return prev;

      const freshness = calculateFreshnessWindow({
        category: target.category,
        storage: target.storage,
        elapsedMinutes: target.elapsedMinutes,
        shortenedMinutes: target.shortenedMinutes,
        clockOffsetMinutes: prev.clockOffsetMinutes,
        baseRemainingOverride: target.baseRemainingOverride,
      });

      const hubSelection = selectActiveRecipientHub(freshness.remainingMinutes);
      const savedOffline = prev.offlineMode;

      const dispatchMsg: KitchenSmsMessage = {
        id: `sms-dispatch-${Date.now()}`,
        sender: 'ayu',
        time: '7:15 pm',
        tag: hubSelection.isRerouted ? 'REROUTED' : 'CONFIRMED DISPATCH',
        text: hubSelection.isRerouted
          ? `URGENT RE-ROUTE: ${target.weightKg} kg (~${target.estimatedMeals} meals) ${target.title} from ${target.businessName} picked up by Tharindu (scooter). Redirected to ${hubSelection.hub.hubName} (0.9 km nearer, ${freshness.remainingMinutes}m window left). Reply YES ${target.estimatedMeals} on arrival.`
          : `Confirmed Dispatch: Tharindu (scooter) just verified pickup of ${target.weightKg} kg (~${target.estimatedMeals} meals) ${target.title} from ${target.businessName} via ${params.method.toUpperCase()}. ETA 12 mins to ${hubSelection.hub.hubName}. Reply "YES ${target.estimatedMeals}" once trays arrive safely.`,
      };

      const newQueue = savedOffline
        ? [
            ...prev.offlineQueue,
            {
              id: `q-${Date.now()}`,
              label: `Handoff ${params.method.toUpperCase()} · ${target.businessName}`,
              timestamp: '7:15 pm',
              payloadSummary: `${target.weightKg} kg · PIN ${target.backupPin} · Sealed & Safe Temp`,
            },
          ]
        : prev.offlineQueue;

      return {
        ...prev,
        handoffCompletedId: target.id,
        activeClaimId: null,
        offlineQueue: newQueue,
        listings: prev.listings.map((l) =>
          l.id === target.id
            ? {
                ...l,
                status: 'picked_up',
                trayPhotoCaptured: params.trayPhotoCaptured,
                conditionSealed: params.conditionSealed,
                conditionTempOk: params.conditionTempOk,
                conditionTempLabel: params.conditionTempLabel,
                handoffMethod: params.method,
                handoffSyncedOffline: savedOffline,
              }
            : l
        ),
        kitchenMessages: [...prev.kitchenMessages, dispatchMsg],
      };
    });
  };

  const submitKitchenReply = (
    replyText: string,
    optionalNote?: string
  ): { accepted: boolean; message: string } => {
    const trimmed = replyText.trim();
    const match = trimmed.match(/^yes\s+(\d+)/i);
    if (!match) {
      return {
        accepted: false,
        message: 'Reply with "YES 22" (YES followed by meal count) to verify delivery.',
      };
    }

    const confirmedCount = Math.max(1, parseInt(match[1], 10));

    setState((prev) => {
      const targetId =
        prev.handoffCompletedId ||
        prev.donorPublishedId ||
        prev.listings.find((l) => l.status === 'picked_up')?.id ||
        prev.listings[0]?.id;

      const target = prev.listings.find((l) => l.id === targetId);
      const alreadyConfirmed = prev.kitchenConfirmedId === targetId;

      const freshness = target
        ? calculateFreshnessWindow({
            category: target.category,
            storage: target.storage,
            elapsedMinutes: target.elapsedMinutes,
            shortenedMinutes: target.shortenedMinutes,
            clockOffsetMinutes: prev.clockOffsetMinutes,
            baseRemainingOverride: target.baseRemainingOverride,
          })
        : null;

      // Blueprint Screen 6 example: 22m Before Window Closed (or live remaining if smaller)
      const minsBeforeClose = freshness
        ? Math.max(1, Math.min(freshness.remainingMinutes, 22))
        : 22;

      const kitchenNote =
        optionalNote?.trim() ||
        'Warm trays arrived sealed and right on time for evening service. Thank you!';

      const fathimaReply: KitchenSmsMessage = {
        id: `sms-fathima-${Date.now()}`,
        sender: 'fathima',
        time: '7:32 pm',
        text: trimmed.toUpperCase(),
      };

      const hubInfo = selectActiveRecipientHub(freshness ? freshness.remainingMinutes : 60);

      const ayuAck: KitchenSmsMessage = {
        id: `sms-ack-${Date.now() + 1}`,
        sender: 'ayu',
        time: '7:32 pm',
        tag: 'VERIFIED',
        text: `Thank you ${hubInfo.hub.contactName}! ${confirmedCount} meals verified on the Impact Ledger (no recipient photos). Corridor mission updated to ${
          prev.mission.currentMeals + (alreadyConfirmed ? 0 : confirmedCount)
        }/${prev.mission.targetMeals} meals.`,
      };

      return {
        ...prev,
        kitchenConfirmedId: targetId ?? 'confirmed',
        kitchenMessages: [...prev.kitchenMessages, fathimaReply, ayuAck],
        listings: prev.listings.map((l) =>
          l.id === targetId
            ? {
                ...l,
                status: 'delivered',
                confirmedMeals: confirmedCount,
                minutesBeforeCloseAtDelivery: minsBeforeClose,
                kitchenNote,
              }
            : l
        ),
        mission: alreadyConfirmed
          ? prev.mission
          : {
              ...prev.mission,
              currentMeals: prev.mission.currentMeals + confirmedCount,
            },
        volunteer: alreadyConfirmed
          ? prev.volunteer
          : {
              ...prev.volunteer,
              completedRescues: prev.volunteer.completedRescues + 1,
              weeklyStreak: prev.volunteer.weeklyStreak + 1,
              reliabilityScore: Math.min(100, prev.volunteer.reliabilityScore + 1),
              verifiedHoursThisMonth: Number(
                (prev.volunteer.verifiedHoursThisMonth + 40 / 60).toFixed(2)
              ),
            },
      };
    });

    return {
      accepted: true,
      message: `${confirmedCount} meals verified! Impact Ledger and Corridor Mission updated.`,
    };
  };

  const toggleRestWeek = () => {
    setState((prev) => ({
      ...prev,
      volunteer: {
        ...prev.volunteer,
        restWeekUsed: !prev.volunteer.restWeekUsed,
      },
    }));
  };

  const toggleOfflineMode = () => {
    setState((prev) => {
      const nextOffline = !prev.offlineMode;
      return {
        ...prev,
        offlineMode: nextOffline,
        lastStressNotice: nextOffline
          ? 'Stress Test: Signal dropped. Offline caching & 4-digit PIN handoff active.'
          : 'Signal restored. Ready to sync queued handoffs.',
      };
    });
  };

  const syncOfflineQueueNow = () => {
    setState((prev) => ({
      ...prev,
      offlineMode: false,
      offlineQueue: [],
      listings: prev.listings.map((l) =>
        l.handoffSyncedOffline ? { ...l, handoffSyncedOffline: false } : l
      ),
      lastStressNotice: 'All offline handoff records synced to the AYU Trust Chain.',
    }));
  };

  const triggerFlagUnsafeStress = () => {
    setState((prev) => {
      const nextShorten = prev.donorDraft.shortenedMinutes + 30;
      const preview = calculateFreshnessWindow({
        category: prev.donorDraft.category,
        storage: prev.donorDraft.storage,
        elapsedMinutes: prev.donorDraft.elapsedMinutes,
        shortenedMinutes: nextShorten,
        clockOffsetMinutes: prev.clockOffsetMinutes,
      });

      return {
        ...prev,
        role: 'donor',
        screen: 1,
        donorTab: 'post',
        donorDraft: {
          ...prev.donorDraft,
          freshnessGenerated: true,
          shortenedMinutes: nextShorten,
        },
        lastStressNotice: preview.isExpired
          ? 'Freshness Safety Cutoff Triggered: 0 min left — publishing is now blocked!'
          : `Freshness Safety Trim Applied (-30m): ${preview.remainingMinutes} min remaining on Donor screen.`,
      };
    });
  };

  const triggerFastForwardClock = (minutes = 30) => {
    setState((prev) => {
      const nextOffset = prev.clockOffsetMinutes + minutes;

      // Check if an active claim / handoff is now at risk or expired
      const activeId = prev.activeClaimId || prev.handoffCompletedId || prev.donorPublishedId;
      const activeListing = prev.listings.find((l) => l.id === activeId);
      let notice = `Clock fast-forwarded +${minutes}m (total +${nextOffset}m).`;

      if (activeListing) {
        const fresh = calculateFreshnessWindow({
          category: activeListing.category,
          storage: activeListing.storage,
          elapsedMinutes: activeListing.elapsedMinutes,
          shortenedMinutes: activeListing.shortenedMinutes,
          clockOffsetMinutes: nextOffset,
          baseRemainingOverride: activeListing.baseRemainingOverride,
        });

        if (fresh.isExpired) {
          notice = `Clock +${minutes}m: "${activeListing.businessName}" hit 0 min and auto-expired for food safety.`;
        } else {
          const hubInfo = selectActiveRecipientHub(fresh.remainingMinutes);
          if (hubInfo.isRerouted) {
            notice = `Clock +${minutes}m (${fresh.remainingMinutes}m left): Auto re-routed to Ratmalana Elders' Kitchen (0.9 km nearer)!`;
          }
        }
      }

      return {
        ...prev,
        clockOffsetMinutes: nextOffset,
        listings: prev.listings.map((l) => {
          if (l.status === 'delivered') return l;
          const fresh = calculateFreshnessWindow({
            category: l.category,
            storage: l.storage,
            elapsedMinutes: l.elapsedMinutes,
            shortenedMinutes: l.shortenedMinutes,
            clockOffsetMinutes: nextOffset,
            baseRemainingOverride: l.baseRemainingOverride,
          });
          return fresh.isExpired ? { ...l, status: 'expired' } : l;
        }),
        lastStressNotice: notice,
      };
    });
  };

  const clearStressNotice = () =>
    setState((prev) => ({ ...prev, lastStressNotice: null }));

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  };

  const value = useMemo<AyuContextValue>(
    () => ({
      state,
      setLang,
      setRole,
      setScreen,
      setDonorTab,
      setKitchenTab,
      toggleGuideMode,
      setGuideStep,
      nextGuideStep,
      prevGuideStep,
      updateDonorDraft,
      shortenDonorDraftWindow,
      setDonorDraftWindow,
      setListingPickupWindow,
      publishDonorListing,
      cancelDonorListing,
      softClaimListing,
      releaseSoftClaim,
      proceedToHandoff,
      completeHandoff,
      submitKitchenReply,
      toggleRestWeek,
      toggleOfflineMode,
      syncOfflineQueueNow,
      triggerFlagUnsafeStress,
      triggerFastForwardClock,
      clearStressNotice,
      resetDemo,
    }),
    [state]
  );

  return <AyuContext.Provider value={value}>{children}</AyuContext.Provider>;
};

export function useAyuStore(): AyuContextValue {
  const ctx = useContext(AyuContext);
  if (!ctx) throw new Error('useAyuStore must be used inside AyuProvider');
  return ctx;
}
