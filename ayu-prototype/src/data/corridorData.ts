export type FoodCategory = 'cooked_rice_curry' | 'dairy_sambol' | 'dry_bakery';
export type StorageType = 'hot' | 'chilled' | 'ambient';
export type ListingStatus = 'open' | 'claimed' | 'picked_up' | 'delivered' | 'expired';
export type AllergenTag = 'dairy_coconut' | 'nuts' | 'none' | 'unknown';
export type HalalStatus = 'unconfirmed' | 'halal' | 'non_halal';

export interface VarietyOption {
  id: string;
  label: string;
  titlePrefix: string;
}

export const CATEGORY_VARIETIES: Record<FoodCategory, VarietyOption[]> = {
  cooked_rice_curry: [
    { id: 'samba', label: 'Samba', titlePrefix: 'Samba Rice & Dhal/Chicken Curry' },
    { id: 'rathu_kakulu', label: 'Rathu Kakulu', titlePrefix: 'Rathu Kakulu Rice & Curry' },
    { id: 'sudu_kakulu', label: 'Sudu Kakulu', titlePrefix: 'Sudu Kakulu Rice & Curry' },
    { id: 'yellow_fried', label: 'Yellow / Fried Rice', titlePrefix: 'Yellow Rice & Devilled Curry' },
  ],
  dairy_sambol: [
    { id: 'pol_sambol', label: 'Pol Sambol & Hoppers', titlePrefix: 'String Hoppers & Pol Sambol' },
    { id: 'kiribath', label: 'Kiribath (Milk Rice)', titlePrefix: 'Kiribath & Lunu Miris' },
    { id: 'curd_dairy', label: 'Curd / Dairy Dessert', titlePrefix: 'Fresh Curd & Treacle Cups' },
  ],
  dry_bakery: [
    { id: 'roast_paan', label: 'Roast Paan & Buns', titlePrefix: 'Roast Paan & Soft Tea Buns' },
    { id: 'short_eats', label: 'Fish / Veg Short Eats', titlePrefix: 'Assorted Short Eats & Rolls' },
    { id: 'dry_cake', label: 'Plain Cake / Biscuits', titlePrefix: 'Wrapped Sponge Cake Slices' },
  ],
};

export interface CookedTimePreset {
  id: string;
  label: string;
  elapsedMinutes: number;
}

export const COOKED_TIME_PRESETS: CookedTimePreset[] = [
  { id: '530pm', label: '5:30 pm', elapsedMinutes: 135 },
  { id: '600pm', label: '6:00 pm', elapsedMinutes: 105 },
  { id: '630pm', label: '6:30 pm', elapsedMinutes: 75 },
  { id: 'just_now', label: 'Just now', elapsedMinutes: 20 },
];

export interface FoodHandlingChecks {
  cookedWithinWindow: string;
  holdingTemp: string;
  packaging: string;
  dietaryAndAllergens: string;
}

export interface DonationListing {
  id: string;
  donorName: string;
  businessName: string;
  area: string;
  title: string;
  category: FoodCategory;
  storage: StorageType;
  weightKg: number;
  estimatedMeals: number;
  distanceKm: number;
  /** Elapsed minutes since cooked/prepared at initial load */
  elapsedMinutes: number;
  /** Manual/AI safety trims applied (in minutes) — AI can only shorten, never extend */
  shortenedMinutes: number;
  /** Optional explicit remaining override for pre-loaded corridor items */
  baseRemainingOverride?: number;
  heldWarmSince: string;
  halalCertified: boolean;
  allergensConfirmed: boolean;
  coldBagRecommended: boolean;
  pickupGate: string;
  contactPhone: string;
  backupPin: string;
  status: ListingStatus;
  handlingChecks: FoodHandlingChecks;
  isPrimaryDonor?: boolean;
  trayPhotoCaptured?: boolean;
  conditionSealed?: boolean;
  conditionTempOk?: boolean;
  conditionTempLabel?: 'warm' | 'chilled' | 'ambient';
  handoffMethod?: 'qr' | 'pin';
  handoffSyncedOffline?: boolean;
  confirmedMeals?: number;
  minutesBeforeCloseAtDelivery?: number;
  kitchenNote?: string;
}

export interface RecipientHub {
  id: string;
  contactName: string;
  hubName: string;
  area: string;
  distanceFromNugegodaKm: number;
  phone: string;
  isFallback?: boolean;
}

export interface VolunteerProfile {
  name: string;
  roleLabel: string;
  area: string;
  completedRescues: number;
  weeklyStreak: number;
  restWeekAvailable: boolean;
  restWeekUsed: boolean;
  reliabilityScore: number;
  verifiedHoursThisMonth: number;
  coldBagPriorityUnlocked: boolean;
}

export interface CorridorMission {
  corridorName: string;
  currentMeals: number;
  targetMeals: number;
}

export interface DonorCapturePreset {
  id: string;
  label: string;
  shortLabel: string;
  type: 'photo' | 'voice';
  summary: string;
  description: string;
  variety: string;
  trayCount: number;
  transcript?: string;
  title: string;
  category: FoodCategory;
  storage: StorageType;
  weightKg: number;
  estimatedMeals: number;
  elapsedMinutes: number;
  heldWarmSince: string;
}

export const PRIMARY_DONOR_PRESETS: DonorCapturePreset[] = [
  {
    id: 'preset-rice-curry-photo',
    label: 'Tray Photo: Rice & Dhal/Chicken Curry',
    shortLabel: 'Rice & Curry',
    type: 'photo',
    summary: 'Detected 3 covered trays (~9.2 kg · ~22 meals)',
    description:
      '3 covered trays of hot Samba rice with dhal & chicken curry, freshly packed at closing.',
    variety: 'Samba',
    trayCount: 3,
    title: 'Samba Rice & Dhal/Chicken Curry',
    category: 'cooked_rice_curry',
    storage: 'hot',
    weightKg: 9.2,
    estimatedMeals: 22,
    elapsedMinutes: 135,
    heldWarmSince: '5:30 pm',
  },
  {
    id: 'preset-sambol-photo',
    label: 'Tray Photo: Pol Sambol & String Hoppers',
    shortLabel: 'Sambol & Hoppers',
    type: 'photo',
    summary: 'Detected coconut sambol tray (~4.8 kg · ~16 meals · strict window)',
    description:
      '2 sealed trays of string hoppers with fresh pol sambol, kept covered at room temp.',
    variety: 'Pol Sambol & Hoppers',
    trayCount: 2,
    title: 'String Hoppers & Pol Sambol',
    category: 'dairy_sambol',
    storage: 'ambient',
    weightKg: 4.8,
    estimatedMeals: 16,
    elapsedMinutes: 45,
    heldWarmSince: '6:30 pm',
  },
  {
    id: 'preset-bakery-photo',
    label: 'Tray Photo: Bakery Buns & Short Eats',
    shortLabel: 'Bakery Trays',
    type: 'photo',
    summary: 'Detected dry bakery trays (~4.5 kg · ~18 portions)',
    description:
      '2 clean boxes of same-day roast paan, tea buns and veg rolls, sealed for transport.',
    variety: 'Roast Paan & Buns',
    trayCount: 2,
    title: 'Roast Paan & Soft Tea Buns',
    category: 'dry_bakery',
    storage: 'ambient',
    weightKg: 4.5,
    estimatedMeals: 18,
    elapsedMinutes: 90,
    heldWarmSince: '6:00 pm',
  },
  {
    id: 'preset-voice-si',
    label: '5s Voice: "බත් සහ පරිප්පු 9kg, 5.30 ඉඳන් උණුසුම්ව"',
    shortLabel: '5s Voice',
    type: 'voice',
    summary: 'Sinhala voice parsed → 3 trays Samba rice & curry, hot since 5:30 pm',
    description:
      '3 covered trays of hot Samba rice with dhal & chicken curry, held warm since 5:30 pm.',
    variety: 'Samba',
    trayCount: 3,
    transcript: '"සම්බා බත්, පරිප්පු සහ කුකුළු මස් තැටි 3ක්, 5.30 ඉඳන් උණුසුම්ව තියෙන්නේ."',
    title: 'Samba Rice & Dhal/Chicken Curry',
    category: 'cooked_rice_curry',
    storage: 'hot',
    weightKg: 9.2,
    estimatedMeals: 22,
    elapsedMinutes: 135,
    heldWarmSince: '5:30 pm',
  },
];

export const PRIMARY_HUB: RecipientHub = {
  id: 'hub-dehiwala',
  contactName: 'Fathima',
  hubName: 'Dehiwala Community Meal Centre',
  area: 'Dehiwala',
  distanceFromNugegodaKm: 1.8,
  phone: '+94 71 042 1190',
};

export const FALLBACK_HUB: RecipientHub = {
  id: 'hub-ratmalana',
  contactName: 'Sunil (Duty Matron)',
  hubName: "Ratmalana Elders' Kitchen",
  area: 'Ratmalana',
  distanceFromNugegodaKm: 0.9,
  phone: '+94 77 088 3341',
  isFallback: true,
};

export const INITIAL_VOLUNTEER: VolunteerProfile = {
  name: 'Tharindu',
  roleLabel: 'Scooter Rider · Moratuwa',
  area: 'Moratuwa',
  completedRescues: 14,
  weeklyStreak: 3,
  restWeekAvailable: true,
  restWeekUsed: false,
  reliabilityScore: 96,
  verifiedHoursThisMonth: 4.5,
  coldBagPriorityUnlocked: true,
};

export const INITIAL_MISSION: CorridorMission = {
  corridorName: 'Moratuwa–Nugegoda Corridor',
  currentMeals: 240,
  targetMeals: 300,
};

export const INITIAL_LISTINGS: DonationListing[] = [
  {
    id: 'listing-kohuwala-bakery',
    donorName: 'Kamal',
    businessName: 'Kohuwala Bakery Co.',
    area: 'Kohuwala',
    title: 'Freshly Baked Buns & Fish Pastry Trays',
    category: 'dry_bakery',
    storage: 'ambient',
    weightKg: 4.5,
    estimatedMeals: 18,
    distanceKm: 2.1,
    elapsedMinutes: 270,
    shortenedMinutes: 0,
    baseRemainingOverride: 42,
    heldWarmSince: '2:00 pm',
    halalCertified: false,
    allergensConfirmed: true,
    coldBagRecommended: false,
    pickupGate: 'Side Bakery Counter, Kohuwala Junction',
    contactPhone: '+94 77 019 4402',
    backupPin: '6194',
    status: 'open',
    handlingChecks: {
      cookedWithinWindow: 'Baked at 2:00 pm today (same-day batch)',
      holdingTemp: 'Stored dry in covered display trays (ambient)',
      packaging: 'Food-grade paper boxes, sealed for scooter rack',
      dietaryAndAllergens: 'Contains wheat gluten & fish (labelled)',
    },
  },
  {
    id: 'listing-dehiwala-canteen',
    donorName: 'Ruwan',
    businessName: 'Dehiwala Canteen',
    area: 'Dehiwala',
    title: 'Vegetarian Rice & 3-Curry Trays',
    category: 'cooked_rice_curry',
    storage: 'hot',
    weightKg: 6.0,
    estimatedMeals: 16,
    distanceKm: 3.4,
    elapsedMinutes: 145,
    shortenedMinutes: 0,
    baseRemainingOverride: 95,
    heldWarmSince: '5:00 pm',
    halalCertified: true,
    allergensConfirmed: true,
    coldBagRecommended: true,
    pickupGate: 'Rear Loading Bay, Galle Rd, Dehiwala',
    contactPhone: '+94 71 063 2219',
    backupPin: '3057',
    status: 'open',
    handlingChecks: {
      cookedWithinWindow: 'Cooked at 5:00 pm in commercial kitchen',
      holdingTemp: 'Held hot above 60°C in bain-marie',
      packaging: '2 insulated foil pans with tight lids',
      dietaryAndAllergens: '100% Vegetarian · Halal-friendly · Contains soy',
    },
  },
  {
    id: 'listing-maharagama-banquet',
    donorName: 'Pradeep',
    businessName: 'Maharagama Banquet Hall',
    area: 'Maharagama',
    title: 'Bulk Yellow Rice & Devilled Chicken',
    category: 'cooked_rice_curry',
    storage: 'hot',
    weightKg: 16.5, // Intentionally >12 kg to demonstrate AI-2 scooter filter
    estimatedMeals: 45,
    distanceKm: 4.2,
    elapsedMinutes: 90,
    shortenedMinutes: 0,
    baseRemainingOverride: 110,
    heldWarmSince: '5:45 pm',
    halalCertified: true,
    allergensConfirmed: true,
    coldBagRecommended: true,
    pickupGate: 'Banquet Service Ramp, High Level Rd',
    contactPhone: '+94 77 091 7730',
    backupPin: '8820',
    status: 'open',
    handlingChecks: {
      cookedWithinWindow: 'Cooked at 5:45 pm',
      holdingTemp: 'Held hot >60°C',
      packaging: '4 large hotel chafing pans (requires tuk/van)',
      dietaryAndAllergens: 'Halal-certified · Nut-free',
    },
  },
];

export const NIMAL_DEFAULT_DRAFT = {
  donorName: 'Nimal',
  businessName: 'Nugegoda Rice & Curry House',
  area: 'Nugegoda',
  title: 'Cooked Rice & Dhal/Chicken Curry',
  category: 'cooked_rice_curry' as FoodCategory,
  storage: 'hot' as StorageType,
  weightKg: 9.2,
  estimatedMeals: 22,
  distanceKm: 1.4,
  elapsedMinutes: 135,
  heldWarmSince: '5:30 pm',
  halalCertified: false,
  allergensConfirmed: false,
  pickupGate: 'Back Service Gate, 42 High Level Rd, Nugegoda',
  contactPhone: '+94 77 014 8821',
  backupPin: '4821',
};
