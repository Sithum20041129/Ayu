export type Lang = 'en' | 'si' | 'ta';

export const LANG_LABELS: Record<Lang, string> = {
  en: 'EN',
  si: 'සිං',
  ta: 'தமி',
};

export interface CopyDict {
  appTagline: string;
  // Roles & Nav
  roleDonor: string;
  roleRider: string;
  roleKitchen: string;
  navHome: string;
  navShare: string;
  navPackets: string;
  navReceipts: string;
  navRescues: string;
  navActive: string;
  navImpact: string;
  navSmsThread: string;
  backBtn: string;
  stepWord: string;
  ofWord: string;
  // Settings Sheet
  settingsTitle: string;
  settingsLang: string;
  settingsDesignedTitle: string;
  settingsDesigned1: string;
  settingsDesigned2: string;
  settingsHonestTitle: string;
  settingsHonestBody: string;
  // Donor Home
  dHomeHi: string;
  dHomeDesc: string;
  dHomeBadge: string;
  dHomeCtaTitle: string;
  dHomeCtaDesc: string;
  dHomeCtaBtn: string;
  dHomeForecastTitle: string;
  dHomeForecastTag: string;
  dHomeForecastBody: string;
  dHomeForecastLimit: string;
  dHomeNoPacks: string;
  dHomePacksTonight: string;
  dHomeTrackHint: string;
  dHomeBadgeTitle: string;
  dHomeBadgeSub: string;
  // Donor Wizard & Packets
  stepSnapSpeak: string;
  stepFoodDetails: string;
  stepSafetyCheck: string;
  stepFreshness: string;
  s1Title: string;
  s1Subtitle: string;
  s1SnapPhoto: string;
  s1CameraHint: string;
  s1PhotoReady: string;
  s1ChangePhoto: string;
  s1HoldVoice: string;
  s1VoiceHint: string;
  s1ListeningVoice: string;
  s1UploadAudio: string;
  s1SampleLabel: string;
  s1AiFilledTitle: string;
  s1TapToEdit: string;
  s1DescriptionLabel: string;
  s1DetailsTitle: string;
  s1DetailsSub: string;
  s1ReadyTitle: string;
  s1ReadySub: string;
  s1SafetySub: string;
  s1DietaryLabel: string;
  s1AllergensLabel: string;
  s1AllergensHint: string;
  s1SavedTag: string;
  s1Regenerate: string;
  s1Edit: string;
  btnContinueDetails: string;
  btnPreparing: string;
  btnNextSafety: string;
  btnSeeWindow: string;
  s1FoodType: string;
  s1VarietyLabel: string;
  s1RiceVarietyLabel: string;
  s1TraysLabel: string;
  s1StorageTemp: string;
  s1CookedTimeLabel: string;
  s1RequiredCheckTitle: string;
  s1AiNeverGuesses: string;
  s1HalalOpt: string;
  s1NonHalalOpt: string;
  s1DairyCoconutOpt: string;
  s1NutsOpt: string;
  s1NoAllergensOpt: string;
  s1UnknownOpt: string;
  s1FreshnessWindow: string;
  s1ShortenBtn: string;
  s1Shorten15Btn: string;
  s1AiGuardrailNote: string;
  s1PublishCta: string;
  s1UnlockHint: string;
  s1PublishedBadge: string;
  s1SwitchVolunteer: string;
  s1BlockedExpired: string;
  s1PacketsTitle: string;
  s1PacketsHint: string;
  s1NewBtn: string;
  s1EmptyTitle: string;
  s1EmptyDesc: string;
  s1ReceiptsTitle: string;
  s1ReceiptsSub: string;
  s1TextOnly: string;
  s1VerifiedNotes: string;
  s1OpenKitchenSms: string;
  // Food categories
  catRiceCurry: string;
  catDairySambol: string;
  catDryBakery: string;
  // Storage
  storHot: string;
  storChilled: string;
  storAmbient: string;
  // Volunteer Home
  vHomeHi: string;
  vHomeDesc: string;
  vHomeActiveHold: string;
  vHomePenaltyFree: string;
  vHomeContinueBrief: string;
  vHomeDeliveryOnScooter: string;
  vHomeViewRoute: string;
  vHomeBrowseTitle: string;
  vHomeBrowseDesc: string;
  vHomeBrowseBtn: string;
  vHomeMissionSub: string;
  vHomeStreakLabel: string;
  vHomeRestReady: string;
  vHomePrivateLabel: string;
  vHomeColdBagUnlocked: string;
  // Screen 2 - Volunteer Feed
  s2Title: string;
  s2MissionLabel: string;
  s2RankedHeader: string;
  s2ClaimBtn: string;
  s2ActiveHoldBtn: string;
  s2ColdBagBadge: string;
  s2WindowLeft: string;
  s2FiltersTitle: string;
  s2ColdBagOnly: string;
  s2NoMatchesTitle: string;
  // Screen 3 - Soft-Claim
  s3Title: string;
  s3BriefTitle: string;
  s3HoldTimerLabel: string;
  s3ReleaseFree: string;
  s3UnlockedBrief: string;
  s3FoodChecksTitle: string;
  s3ArrivedCta: string;
  s3EmptyTitle: string;
  s3EmptyDesc: string;
  s3BrowseBtn: string;
  s3DropoffHub: string;
  s3BagReminderHot: string;
  s3BagReminderCold: string;
  // Screen 4 - Handoff
  s4Title: string;
  s4StepPhoto: string;
  s4StepCondition: string;
  s4StepVerify: string;
  s4TrayPhoto: string;
  s4TrayPhotoSub: string;
  s4SnapSealed: string;
  s4SealedVerified: string;
  s4ConditionTitle: string;
  s4ConditionSub: string;
  s4SealedQ: string;
  s4YesSealed: string;
  s4NoOpen: string;
  s4TempQ: string;
  s4Warm: string;
  s4Ambient: string;
  s4Chilled: string;
  s4TransferTitle: string;
  s4QrPinTitle: string;
  s4ScanQr: string;
  s4PinMode: string;
  s4NextCondition: string;
  s4SkipCondition: string;
  s4NextQrPin: string;
  s4CompleteCta: string;
  s4DeliveredTitle: string;
  s4OnTheWayTitle: string;
  s4Synced: string;
  s4OfflineReady: string;
  s4LiveSync: string;
  s4DropoffDest: string;
  s4TrustRecord: string;
  // Screen 5 - Kitchen Home & SMS
  kHomeHi: string;
  kHomeDesc: string;
  kHomeForecastTitle: string;
  kHomeForecastBody: string;
  kHomeForecastLimit: string;
  kHomeVerifiedTitle: string;
  kHomeDispatchTitle: string;
  kHomeDefaultTitle: string;
  kHomeVerifiedDesc: string;
  kHomeDispatchDesc: string;
  kHomeDefaultDesc: string;
  kHomeOpenSmsBtn: string;
  kHomeDignityTitle: string;
  kHomeDignityDesc: string;
  s5Title: string;
  s5NoAppNote: string;
  s5ReplyPlaceholder: string;
  s5SendBtn: string;
  s5QuickReply: string;
  s5MissionUpdates: string;
  s5NotePlaceholder: string;
  s5PlayVoice: string;
  s5PlayingVoice: string;
  s5OpenImpact: string;
  // Screen 6 - Impact Ledger
  s6Title: string;
  s6PendingText: string;
  s6OpenSms: string;
  s6StreakLabel: string;
  s6Weeks: string;
  s6ActiveStreak: string;
  s6RestAvailable: string;
  s6RestActive: string;
  s6RestAvailSub: string;
  s6RestActiveSub: string;
  s6PrivateScore: string;
  s6PrivateTag: string;
  s6UnlockedPerks: string;
  s6VerifiedImpact: string;
  s6Verified: string;
  s6Preview: string;
  s6MealsConfirmed: string;
  s6FoodRescued: string;
  s6VerifiedTime: string;
  s6BeforeClose: string;
  s6KitchenNote: string;
  s6NoPhotos: string;
  // Offline
  offlineBanner: string;
  offlineQueued: string;
  syncNow: string;
}

export const I18N: Record<Lang, CopyDict> = {
  en: {
    appTagline: 'Freshness Window Food Rescue',
    roleDonor: 'Donor',
    roleRider: 'Rider',
    roleKitchen: 'Kitchen',
    navHome: 'Home',
    navShare: 'Share',
    navPackets: 'Packets',
    navReceipts: 'Receipts',
    navRescues: 'Rescues',
    navActive: 'Active',
    navImpact: 'Impact',
    navSmsThread: 'SMS Thread',
    backBtn: 'Back',
    stepWord: 'Step',
    ofWord: 'of',
    settingsTitle: 'Settings',
    settingsLang: 'Language / භාෂාව / மொழி',
    settingsDesignedTitle: 'Designed for Everyone',
    settingsDesigned1: 'Works on 5-inch phones, 3G data & offline with 4-digit PIN.',
    settingsDesigned2: 'Recipient kitchens use regular SMS — zero app install or photos.',
    settingsHonestTitle: 'Honest AI & Demo Privacy',
    settingsHonestBody:
      'This Round 2 prototype uses fictional Colombo sample data and transparent rules-based simulated AI. AI can only shorten a Freshness Window — never extend it.',
    dHomeHi: 'Hi Nimal!',
    dHomeDesc:
      'Share tonight’s leftover trays before closing. Nearby scooter riders rescue them while they’re still fresh.',
    dHomeBadge: '4 Easy Steps · ~40s',
    dHomeCtaTitle: 'Got surplus food tonight?',
    dHomeCtaDesc:
      'Snap a photo or speak in Sinhala, Tamil, or English. AYU calculates a safe Freshness Window automatically.',
    dHomeCtaBtn: 'Share Surplus Food',
    dHomeForecastTitle: 'Tuesday Surplus Forecast',
    dHomeForecastTag: 'Simulated AI-3',
    dHomeForecastBody:
      'Tuesdays usually leave 8–10 kg of rice & curry around 9 pm. Partner kitchens already received a 4 pm heads-up.',
    dHomeForecastLimit: 'Estimate only — nothing goes live until you confirm.',
    dHomeNoPacks: 'No packs shared tonight yet',
    dHomePacksTonight: 'surplus pack(s) tonight',
    dHomeTrackHint: 'Track pickup status & QR codes here',
    dHomeBadgeTitle: 'Verified Safe Donor',
    dHomeBadgeSub: 'meals shared · 100% inside window',
    stepSnapSpeak: 'Snap or Speak',
    stepFoodDetails: 'Food Details',
    stepSafetyCheck: 'Safety Check',
    stepFreshness: 'Freshness Window',
    s1Title: 'Quick Post',
    s1Subtitle: 'Nimal · Nugegoda Rice & Curry House',
    s1SnapPhoto: 'Tap to snap photo',
    s1CameraHint: 'AI detects the dish automatically',
    s1PhotoReady: 'Photo ready',
    s1ChangePhoto: 'Retake',
    s1HoldVoice: 'Voice note (5s)',
    s1VoiceHint: 'Speak in Sinhala, Tamil, or English',
    s1ListeningVoice: 'Listening...',
    s1UploadAudio: 'Upload audio',
    s1SampleLabel: 'Or try a 1-tap sample:',
    s1AiFilledTitle: 'AI Auto-Filled',
    s1TapToEdit: 'Tap to edit',
    s1DescriptionLabel: 'Food description',
    s1DetailsTitle: 'Check the food details',
    s1DetailsSub: 'Tap anything to adjust — this helps calculate a safe window.',
    s1ReadyTitle: 'Ready to share?',
    s1ReadySub: 'Review your AI-1 Freshness Window before publishing.',
    s1SafetySub: 'AI never guesses — your confirmation keeps everyone safe.',
    s1DietaryLabel: 'Dietary / Kitchen Status',
    s1AllergensLabel: 'Allergens',
    s1AllergensHint: 'Tap any allergens present, or keep "Unknown" as the safe default.',
    s1SavedTag: 'Saved',
    s1Regenerate: 'Regenerate',
    s1Edit: 'Edit',
    btnContinueDetails: 'Continue to Details',
    btnPreparing: 'Preparing details...',
    btnNextSafety: 'Next: Safety Check',
    btnSeeWindow: 'See Freshness Window',
    s1FoodType: 'Category',
    s1VarietyLabel: 'Select variety',
    s1RiceVarietyLabel: 'Select rice variety',
    s1TraysLabel: 'Trays',
    s1StorageTemp: 'Storage condition',
    s1CookedTimeLabel: 'Cooked / held since',
    s1RequiredCheckTitle: 'Required Donor Check',
    s1AiNeverGuesses: 'AI never guesses',
    s1HalalOpt: 'Halal-certified',
    s1NonHalalOpt: 'Non-Halal',
    s1DairyCoconutOpt: 'Dairy / Coconut',
    s1NutsOpt: 'Contains Nuts',
    s1NoAllergensOpt: 'No allergens',
    s1UnknownOpt: 'Unknown (caution)',
    s1FreshnessWindow: 'Freshness Window (AI-1)',
    s1ShortenBtn: 'Not sure? Shorten (-30m)',
    s1Shorten15Btn: '-15m',
    s1AiGuardrailNote: 'AI can only shorten a window, never extend it.',
    s1PublishCta: 'Publish Window',
    s1UnlockHint: 'Confirm Halal status and allergens above to publish',
    s1PublishedBadge: 'Window live on corridor feed',
    s1SwitchVolunteer: "Open Tharindu's Volunteer Feed",
    s1BlockedExpired: 'Window closed — unsafe to publish (0m left)',
    s1PacketsTitle: 'Your Surplus Packs',
    s1PacketsHint: 'Tap any pack to expand tracker, QR & PIN',
    s1NewBtn: 'New',
    s1EmptyTitle: 'No active packs yet',
    s1EmptyDesc:
      'Share tonight’s leftover trays in 4 easy steps. Nearby riders will see your Freshness Window right away.',
    s1ReceiptsTitle: 'Kitchen Receipts',
    s1ReceiptsSub: 'Dignity-safe arrival updates · no recipient photos',
    s1TextOnly: 'Text only',
    s1VerifiedNotes: 'Verified Arrival Notes',
    s1OpenKitchenSms: 'Open Kitchen SMS Simulator',
    catRiceCurry: 'Rice & Curry',
    catDairySambol: 'Dairy / Sambol',
    catDryBakery: 'Dry Bakery',
    storHot: 'Hot (>60°C)',
    storChilled: 'Chilled (<5°C)',
    storAmbient: 'Ambient (29°C)',
    vHomeHi: 'Hi Tharindu!',
    vHomeDesc:
      'Pick up nearby surplus trays on your scooter before their Freshness Window closes.',
    vHomeActiveHold: 'Active Hold',
    vHomePenaltyFree: 'Penalty-free',
    vHomeContinueBrief: 'Continue to Pickup Brief',
    vHomeDeliveryOnScooter: 'Delivery On Your Scooter',
    vHomeViewRoute: 'View Route',
    vHomeBrowseTitle: 'Ready for a quick rescue?',
    vHomeBrowseDesc:
      'AI-2 shows only packs under 12 kg with at least 20 mins left, sorted by urgency & distance.',
    vHomeBrowseBtn: 'Browse Rescues Near Me',
    vHomeMissionSub:
      'Collective goal: Partner kitchen gas refill & 2 cold bags. Ranked on improvement, never poverty.',
    vHomeStreakLabel: 'Streak (M-1)',
    vHomeRestReady: '1 rest week ready',
    vHomePrivateLabel: 'Private (M-3)',
    vHomeColdBagUnlocked: 'Cold-bag unlocked',
    s2Title: 'Rescues Near You',
    s2MissionLabel: 'Neighbourhood Mission',
    s2RankedHeader: 'AI-2 Top Matches for Scooter',
    s2ClaimBtn: 'Soft-Claim (10m Hold)',
    s2ActiveHoldBtn: 'Active Hold in Progress',
    s2ColdBagBadge: 'Cold/Hot Bag',
    s2WindowLeft: 'left',
    s2FiltersTitle: 'Scooter Route Filters',
    s2ColdBagOnly: 'Cold-Bag Priority Routes only',
    s2NoMatchesTitle: 'No matching windows right now',
    s3Title: 'Soft-Claim Active',
    s3BriefTitle: 'Pickup Brief',
    s3HoldTimerLabel: 'Penalty-free hold timer',
    s3ReleaseFree: 'Release Free',
    s3UnlockedBrief: 'Unlocked Pickup Brief',
    s3FoodChecksTitle: 'Donor 4-Point Food Safety Checks',
    s3ArrivedCta: 'Arrived at Pickup',
    s3EmptyTitle: 'No active pickup hold',
    s3EmptyDesc:
      'Pick a rescue from Rescues to start a penalty-free 10-minute hold and unlock the exact door & contact.',
    s3BrowseBtn: 'Browse Rescues',
    s3DropoffHub: 'Drop-off hub',
    s3BagReminderHot: 'Reminder: Bring insulated thermal bag',
    s3BagReminderCold: 'Reminder: Bring insulated cold bag',
    s4Title: 'Trust-Chain Handoff',
    s4StepPhoto: 'Tray Photo',
    s4StepCondition: 'Condition Check',
    s4StepVerify: 'QR / PIN Verify',
    s4TrayPhoto: '15s Tray Photo Capture',
    s4TrayPhotoSub: 'Quick proof of food condition — trays only, never faces.',
    s4SnapSealed: 'Tap to snap sealed trays',
    s4SealedVerified: 'Sealed trays verified',
    s4ConditionTitle: 'Quick Condition Check',
    s4ConditionSub: '2 quick taps to confirm the trays are safe to carry.',
    s4SealedQ: 'Trays Sealed?',
    s4YesSealed: 'Yes, Sealed',
    s4NoOpen: 'No / Open',
    s4TempQ: 'Safe Temp?',
    s4Warm: 'Warm',
    s4Ambient: 'Ambient',
    s4Chilled: 'Chilled',
    s4TransferTitle: 'Transfer Responsibility',
    s4QrPinTitle: 'Scan QR or Enter 4-Digit Backup PIN',
    s4ScanQr: 'Scan QR',
    s4PinMode: '4-Digit PIN',
    s4NextCondition: 'Next: Condition Check',
    s4SkipCondition: 'Skip & Check Condition',
    s4NextQrPin: 'Next: QR / PIN Handoff',
    s4CompleteCta: 'Confirm Handoff & Dispatch',
    s4DeliveredTitle: 'Delivered!',
    s4OnTheWayTitle: 'On the Way',
    s4Synced: 'Synced',
    s4OfflineReady: 'Offline ready',
    s4LiveSync: 'Live sync',
    s4DropoffDest: 'Drop-Off Destination',
    s4TrustRecord: 'Trust-Chain Pickup Record',
    kHomeHi: 'Hello Fathima!',
    kHomeDesc:
      'Partner kitchens never need an app. AYU sends simple SMS & voice updates to your regular phone.',
    kHomeForecastTitle: '4:00 PM Menu Forecast',
    kHomeForecastBody:
      'Est. ~18–25 Halal rice & curry meals likely tonight around 7:15 pm so you can plan your 6 pm cooking.',
    kHomeForecastLimit: 'Clearly labelled as an estimate — never a promise.',
    kHomeVerifiedTitle: 'Tonight’s meals verified!',
    kHomeDispatchTitle: 'Rider is on the way!',
    kHomeDefaultTitle: '1-word SMS confirmation',
    kHomeVerifiedDesc: 'Thank you! Your YES reply unlocked verified impact for the corridor.',
    kHomeDispatchDesc: 'Open your SMS thread to reply "YES 22" once the sealed trays arrive.',
    kHomeDefaultDesc:
      'Once a rider picks up food, you’ll get a live text. Just reply "YES 22" on arrival.',
    kHomeOpenSmsBtn: 'Open SMS / WhatsApp Thread',
    kHomeDignityTitle: 'Dignity-First Guarantee',
    kHomeDignityDesc:
      'Families never sign up, prove income, or appear in photos. Only your SMS count updates the corridor mission.',
    s5Title: 'Partner Kitchen SMS',
    s5NoAppNote: 'Works on basic SMS / WhatsApp — no app install needed',
    s5ReplyPlaceholder: 'Type YES 22 to confirm...',
    s5SendBtn: 'Send',
    s5QuickReply: '1-Tap Reply: YES 22',
    s5MissionUpdates: 'Mission updates on YES',
    s5NotePlaceholder: 'Optional thank-you note (text only, no photos)',
    s5PlayVoice: 'Play Trilingual Voice Note',
    s5PlayingVoice: 'Playing voice forecast...',
    s5OpenImpact: "Open Tharindu's Impact Ledger",
    s6Title: 'Impact Ledger',
    s6PendingText: 'Waiting for Fathima’s SMS reply ("YES 22") to verify tonight’s impact.',
    s6OpenSms: 'Open Kitchen SMS',
    s6StreakLabel: 'Weekly Rescue Streak',
    s6Weeks: 'Weeks',
    s6ActiveStreak: 'Active streak',
    s6RestAvailable: '1 Rest Week Available',
    s6RestActive: 'Rest Week Active',
    s6RestAvailSub: 'One protected skip per month — no pressure',
    s6RestActiveSub: 'Your streak is gently protected this week',
    s6PrivateScore: 'Private Reliability Score',
    s6PrivateTag: 'Private',
    s6UnlockedPerks: 'Unlocked: Cold-bag priority routes & early access',
    s6VerifiedImpact: 'Dignity-Safe Verified Impact',
    s6Verified: 'Verified',
    s6Preview: 'Preview',
    s6MealsConfirmed: 'Meals Confirmed',
    s6FoodRescued: 'Food Rescued',
    s6VerifiedTime: 'Verified Time',
    s6BeforeClose: 'Before Window Closed',
    s6KitchenNote: 'Partner Kitchen Note',
    s6NoPhotos: 'No recipient photos',
    offlineBanner: 'Signal Lost — Offline Mode Active',
    offlineQueued: 'Queued locally for sync',
    syncNow: 'Sync Now',
  },

  si: {
    appTagline: 'නැවුම් කාලසීමා ආහාර ගලවාගැනීම',
    roleDonor: 'දායක',
    roleRider: 'සහයක',
    roleKitchen: 'මුළුතැන්ගෙය',
    navHome: 'මුල් පිටුව',
    navShare: 'බෙදන්න',
    navPackets: 'පැකට්',
    navReceipts: 'ලදුපත්',
    navRescues: 'ගලවාගැනීම්',
    navActive: 'සක්‍රීය',
    navImpact: 'බලපෑම',
    navSmsThread: 'SMS පණිවිඩ',
    backBtn: 'ආපසු',
    stepWord: 'පියවර',
    ofWord: '/',
    settingsTitle: 'සැකසුම්',
    settingsLang: 'භාෂාව / Language / மொழி',
    settingsDesignedTitle: 'සැමට පහසු නිර්මාණය',
    settingsDesigned1: 'අඟල් 5 දුරකථන, 3G දත්ත සහ අංක 4 PIN සමඟ නොබැඳිව ක්‍රියා කරයි.',
    settingsDesigned2: 'මුළුතැන්ගෙවල් සඳහා සාමාන්‍ය SMS පමණයි — යෙදුමක් හෝ ඡායාරූප අවශ්‍ය නැත.',
    settingsHonestTitle: 'විනිවිද AI සහ රහස්‍යතාව',
    settingsHonestBody:
      'මෙම Round 2 අනුරූපකය කොළඹ නියැදි දත්ත සහ පැහැදිලි නීති මත පදනම් වූ අනුකරණය කළ AI භාවිතා කරයි. AI හට කාලය අඩු කළ හැකි මුත් දිගු කළ නොහැක.',
    dHomeHi: 'ආයුබෝවන් නිමල්!',
    dHomeDesc:
      'වසා දැමීමට පෙර අද රාත්‍රී ඉතිරි ආහාර තැටි බෙදාගන්න. ළඟම ස්වේච්ඡා සහයකයන් ඒවා නැවුම්ව තිබියදීම ලබාගනී.',
    dHomeBadge: 'පහසු පියවර 4 · තත්. ~40',
    dHomeCtaTitle: 'අද රාත්‍රී ඉතිරි ආහාර තිබේද?',
    dHomeCtaDesc:
      'ඡායාරූපයක් ගන්න හෝ සිංහල, දෙමළ, ඉංග්‍රීසි හඬ සටහනක් තබන්න. AYU ආරක්ෂිත නැවුම් කාලසීමාව ස්වයංක්‍රීයව ගණනය කරයි.',
    dHomeCtaBtn: 'ඉතිරි ආහාර බෙදාගන්න',
    dHomeForecastTitle: 'අඟහරුවාදා අතිරික්ත පුරෝකථනය',
    dHomeForecastTag: 'අනුකරණය කළ AI-3',
    dHomeForecastBody:
      'අඟහරුවාදා රාත්‍රී 9 ට පමණ බත් සහ ව්‍යංජන කි.ග්‍රෑ. 8–10ක් ඉතිරි වේ. හවුල්කාර මුළුතැන්ගෙවල් වෙත සවස 4 ට දැනුම් දී ඇත.',
    dHomeForecastLimit: 'අනුමානයක් පමණි — ඔබ තහවුරු කරන තෙක් කිසිවක් පළ නොවේ.',
    dHomeNoPacks: 'අද රාත්‍රී පැකට් තවම පළ කර නැත',
    dHomePacksTonight: 'අතිරික්ත පැකට් අද රාත්‍රියේ',
    dHomeTrackHint: 'භාරදීමේ තත්ත්වය සහ QR මෙතැනින් බලන්න',
    dHomeBadgeTitle: 'තහවුරු කළ සුරක්ෂිත දායකයා',
    dHomeBadgeSub: 'ආහාර වේල් බෙදා ඇත · 100% නියමිත කාලය තුළ',
    stepSnapSpeak: 'ඡායාරූප / හඬ',
    stepFoodDetails: 'ආහාර විස්තර',
    stepSafetyCheck: 'ආරක්ෂිත පරීක්ෂාව',
    stepFreshness: 'නැවුම් කාලසීමාව',
    s1Title: 'ඉක්මන් පළ කිරීම',
    s1Subtitle: 'නිමල් · නුගේගොඩ බත් සහ ව්‍යංජන නිවස',
    s1SnapPhoto: 'ඡායාරූපයක් ගන්න',
    s1CameraHint: 'AI ආහාර වර්ගය ස්වයංක්‍රීයව හඳුනාගනී',
    s1PhotoReady: 'ඡායාරූපය සූදානම්',
    s1ChangePhoto: 'නැවත ගන්න',
    s1HoldVoice: 'හඬ සටහන (5s)',
    s1VoiceHint: 'සිංහල, දෙමළ හෝ ඉංග්‍රීසියෙන් කතා කරන්න',
    s1ListeningVoice: 'සවන් දෙමින්...',
    s1UploadAudio: 'හඬ ගොනුවක්',
    s1SampleLabel: 'හෝ 1-ටැප් නියැදියක් උත්සාහ කරන්න:',
    s1AiFilledTitle: 'AI ස්වයං-පිරවුම',
    s1TapToEdit: 'සංස්කරණයට තට්ටු කරන්න',
    s1DescriptionLabel: 'ආහාර විස්තරය',
    s1DetailsTitle: 'ආහාර විස්තර පරීක්ෂා කරන්න',
    s1DetailsSub: 'වෙනස් කිරීමට තට්ටු කරන්න — මෙය ආරක්ෂිත කාලය ගණනයට උදව් වේ.',
    s1ReadyTitle: 'පළ කිරීමට සූදානම්ද?',
    s1ReadySub: 'පළ කිරීමට පෙර ඔබේ AI-1 නැවුම් කාලසීමාව බලන්න.',
    s1SafetySub: 'AI කිසිවිටෙක අනුමාන නොකරයි — ඔබේ තහවුරු කිරීම සැම සුරකියි.',
    s1DietaryLabel: 'ආහාර / මුළුතැන්ගෙයි තත්ත්වය',
    s1AllergensLabel: 'අසාත්මිකතා',
    s1AllergensHint: 'ඇති අසාත්මිකතා තෝරන්න, නැතහොත් "නොදනී" ලෙස තබන්න.',
    s1SavedTag: 'සුරකින ලදී',
    s1Regenerate: 'නැවත සකසන්න',
    s1Edit: 'සංස්කරණය',
    btnContinueDetails: 'විස්තර වෙත යන්න',
    btnPreparing: 'විස්තර සකසමින්...',
    btnNextSafety: 'ඊළඟ: ආරක්ෂිත පරීක්ෂාව',
    btnSeeWindow: 'නැවුම් කාලසීමාව බලන්න',
    s1FoodType: 'ආහාර වර්ගය',
    s1VarietyLabel: 'ප්‍රභේදය තෝරන්න',
    s1RiceVarietyLabel: 'සහල් වර්ගය තෝරන්න',
    s1TraysLabel: 'තැටි ගණන',
    s1StorageTemp: 'ගබඩා තත්ත්වය',
    s1CookedTimeLabel: 'පිසූ වේලාව',
    s1RequiredCheckTitle: 'දායකයාගේ අනිවාර්ය පරීක්ෂාව',
    s1AiNeverGuesses: 'AI අනුමාන නොකරයි',
    s1HalalOpt: 'හලාල් සහතික කළ',
    s1NonHalalOpt: 'හලාල් නොවන',
    s1DairyCoconutOpt: 'කිරි / පොල්',
    s1NutsOpt: 'රටකජු / ඇට වර්ග',
    s1NoAllergensOpt: 'අසාත්මිකතා නැත',
    s1UnknownOpt: 'නොදනී (ප්‍රවේශම්)',
    s1FreshnessWindow: 'නැවුම් කාලසීමාව (AI-1)',
    s1ShortenBtn: 'සැකයිද? අඩු කරන්න (-30m)',
    s1Shorten15Btn: '-15m',
    s1AiGuardrailNote: 'AI හට කාලය අඩු කළ හැකි මුත් දිගු කළ නොහැක.',
    s1PublishCta: 'කාලසීමාව පළ කරන්න',
    s1UnlockHint: 'පළ කිරීමට ඉහත හලාල් සහ අසාත්මිකතා තහවුරු කරන්න',
    s1PublishedBadge: 'කාලසීමාව සජීවීව පළ විය',
    s1SwitchVolunteer: 'තරිඳුගේ ස්වේච්ඡා පුවරුව බලන්න',
    s1BlockedExpired: 'කාලය අවසන් — පළ කිරීම අවහිර කර ඇත (මිනි. 0)',
    s1PacketsTitle: 'ඔබේ අතිරික්ත පැකට්',
    s1PacketsHint: 'විස්තර, QR සහ PIN බැලීමට පැකට්ටුව මත තට්ටු කරන්න',
    s1NewBtn: 'නව',
    s1EmptyTitle: 'සක්‍රීය පැකට් තවම නැත',
    s1EmptyDesc:
      'පහසු පියවර 4කින් අද රාත්‍රී ආහාර තැටි බෙදාගන්න. ළඟම සහයකයන්ට එය වහාම පෙනේ.',
    s1ReceiptsTitle: 'මුළුතැන්ගෙයි ලදුපත්',
    s1ReceiptsSub: 'ගෞරවාන්විත ලැබීමේ තහවුරු කිරීම් · ඡායාරූප රහිතයි',
    s1TextOnly: 'පෙළ පමණයි',
    s1VerifiedNotes: 'තහවුරු කළ ලැබීමේ සටහන්',
    s1OpenKitchenSms: 'මුළුතැන්ගෙයි SMS අනුරූපකය විවෘත කරන්න',
    catRiceCurry: 'බත් සහ ව්‍යංජන',
    catDairySambol: 'කිරි / පොල් සම්බෝල',
    catDryBakery: 'වියළි බේකරි',
    storHot: 'උණුසුම් (>60°C)',
    storChilled: 'ශීත කළ (<5°C)',
    storAmbient: 'සාමාන්‍ය (29°C)',
    vHomeHi: 'ආයුබෝවන් තරිඳු!',
    vHomeDesc:
      'නැවුම් කාලසීමාව අවසන් වීමට පෙර ළඟම ඇති අතිරික්ත ආහාර තැටි ඔබේ ස්කූටරයෙන් ලබාගන්න.',
    vHomeActiveHold: 'සක්‍රීය වෙන්කිරීම',
    vHomePenaltyFree: 'දඩ රහිතයි',
    vHomeContinueBrief: 'ලබාගැනීමේ විස්තර වෙත යන්න',
    vHomeDeliveryOnScooter: 'ආහාර ඔබේ ස්කූටරයේ',
    vHomeViewRoute: 'මාර්ගය බලන්න',
    vHomeBrowseTitle: 'ඉක්මන් ගලවාගැනීමකට සූදානම්ද?',
    vHomeBrowseDesc:
      'AI-2 මඟින් කි.ග්‍රෑ. 12 ට අඩු, අවම මිනි. 20ක් ඉතිරි ඇති සුදුසුම පැකට් පමණක් පෙන්වයි.',
    vHomeBrowseBtn: 'ළඟම ගලවාගැනීම් බලන්න',
    vHomeMissionSub:
      'සාමූහික ඉලක්කය: මුළුතැන්ගෙයි ගෑස් සිලින්ඩරය සහ තාප බෑග් 2ක්. දියුණුව අනුව පමණි.',
    vHomeStreakLabel: 'රේඛාව (M-1)',
    vHomeRestReady: 'විවේක සතියක් සූදානම්',
    vHomePrivateLabel: 'පුද්ගලික (M-3)',
    vHomeColdBagUnlocked: 'තාප බෑග් ප්‍රමුඛතාව',
    s2Title: 'ඔබ අසල ගලවාගැනීම්',
    s2MissionLabel: 'ප්‍රදේශයේ ඉලක්කය',
    s2RankedHeader: 'AI-2 ස්කූටරයට සුදුසුම ගැලපීම්',
    s2ClaimBtn: 'තාවකාලිකව වෙන් කරන්න (10m)',
    s2ActiveHoldBtn: 'සක්‍රීය වෙන්කිරීමක් ඇත',
    s2ColdBagBadge: 'තාප බෑගය',
    s2WindowLeft: 'ඉතිරි',
    s2FiltersTitle: 'ස්කූටර් මාර්ග පෙරහන්',
    s2ColdBagOnly: 'තාප බෑග් මාර්ග පමණක්',
    s2NoMatchesTitle: 'දැනට ගැලපෙන කාලසීමා නැත',
    s3Title: 'තාවකාලික වෙන්කිරීම සක්‍රීයයි',
    s3BriefTitle: 'ලබාගැනීමේ විස්තර',
    s3HoldTimerLabel: 'දඩ රහිත වෙන්කිරීමේ කාලය',
    s3ReleaseFree: 'නිදහස් කරන්න',
    s3UnlockedBrief: 'විවෘත වූ ලබාගැනීමේ විස්තර',
    s3FoodChecksTitle: 'දායකයාගේ ආහාර සුරක්ෂිතතා පරීක්ෂාවන් 4',
    s3ArrivedCta: 'ලබාගැනීමේ ස්ථානයට පැමිණියා',
    s3EmptyTitle: 'සක්‍රීය වෙන්කිරීමක් නැත',
    s3EmptyDesc:
      'දඩ රහිත මිනිත්තු 10ක වෙන්කිරීමක් අරඹා දොරටුව සහ දුරකථන අංකය බැලීමට ගලවාගැනීමක් තෝරන්න.',
    s3BrowseBtn: 'ගලවාගැනීම් බලන්න',
    s3DropoffHub: 'භාරදෙන මධ්‍යස්ථානය',
    s3BagReminderHot: 'මතක් කිරීම: උණුසුම් තාප බෑගය රැගෙන එන්න',
    s3BagReminderCold: 'මතක් කිරීම: ශීත තාප බෑගය රැගෙන එන්න',
    s4Title: 'විශ්වාසනීය භාරදීම (QR/PIN)',
    s4StepPhoto: 'තැටි ඡායාරූපය',
    s4StepCondition: 'තත්ත්ව පරීක්ෂාව',
    s4StepVerify: 'QR / PIN තහවුරුව',
    s4TrayPhoto: 'තත්. 15 තැටි ඡායාරූපය',
    s4TrayPhotoSub: 'ආහාර තත්ත්වය තහවුරු කිරීමට — තැටි පමණයි, මුහුණු නැත.',
    s4SnapSealed: 'මුද්‍රා තැබූ තැටි ඡායාරූප ගන්න',
    s4SealedVerified: 'මුද්‍රා තැබූ තැටි තහවුරුයි',
    s4ConditionTitle: 'ඉක්මන් තත්ත්ව පරීක්ෂාව',
    s4ConditionSub: 'ආහාර ආරක්ෂිතව රැගෙන යා හැකි බව තහවුරු කිරීමට තට්ටු 2ක්.',
    s4SealedQ: 'තැටි මුද්‍රා තබා ඇත්ද?',
    s4YesSealed: 'ඔව්, මුද්‍රා තබා ඇත',
    s4NoOpen: 'නැත / විවෘතයි',
    s4TempQ: 'උෂ්ණත්වය සුදුසුද?',
    s4Warm: 'උණුසුම්',
    s4Ambient: 'සාමාන්‍ය',
    s4Chilled: 'ශීත කළ',
    s4TransferTitle: 'වගකීම පැවරීම',
    s4QrPinTitle: 'QR ස්කෑන් කරන්න හෝ අංක 4 PIN යොදන්න',
    s4ScanQr: 'QR ස්කෑන්',
    s4PinMode: 'අංක 4 PIN',
    s4NextCondition: 'ඊළඟ: තත්ත්ව පරීක්ෂාව',
    s4SkipCondition: 'මඟහැර තත්ත්වය බලන්න',
    s4NextQrPin: 'ඊළඟ: QR / PIN භාරදීම',
    s4CompleteCta: 'භාරදීම තහවුරු කරන්න',
    s4DeliveredTitle: 'භාර දුන්නා!',
    s4OnTheWayTitle: 'මුළුතැන්ගෙය වෙත යමින්',
    s4Synced: 'සමමුහුර්තයි',
    s4OfflineReady: 'නොබැඳි සූදානම්',
    s4LiveSync: 'සජීවී සමමුහුර්තය',
    s4DropoffDest: 'භාරදීමේ ගමනාන්තය',
    s4TrustRecord: 'විශ්වාසනීය ලබාගැනීමේ වාර්තාව',
    kHomeHi: 'ආයුබෝවන් ෆාතිමා!',
    kHomeDesc:
      'හවුල්කාර මුළුතැන්ගෙවල් සඳහා යෙදුමක් අවශ්‍ය නැත. AYU ඔබේ සාමාන්‍ය දුරකථනයට SMS සහ හඬ පණිවිඩ එවයි.',
    kHomeForecastTitle: 'සවස 4:00 ආහාර පුරෝකථනය',
    kHomeForecastBody:
      'අද රාත්‍රී 7:15 ට පමණ හලාල් බත් සහ ව්‍යංජන වේල් ~18–25ක් පැමිණීමට ඉඩ ඇත. සවස 6 පිසීම සැලසුම් කරන්න.',
    kHomeForecastLimit: 'පැහැදිලිවම අනුමානයක් පමණි — පොරොන්දුවක් නොවේ.',
    kHomeVerifiedTitle: 'අද රාත්‍රී ආහාර තහවුරුයි!',
    kHomeDispatchTitle: 'සහයකයා මග එමින් සිටී!',
    kHomeDefaultTitle: 'වචනයක SMS තහවුරු කිරීම',
    kHomeVerifiedDesc: 'ස්තූතියි! ඔබේ YES පිළිතුර ප්‍රදේශයේ බලපෑම් ලෙජරය යාවත්කාලීන කළේය.',
    kHomeDispatchDesc: 'ආහාර තැටි ලැබුණු පසු "YES 22" ලෙස පිළිතුරු දීමට SMS විවෘත කරන්න.',
    kHomeDefaultDesc:
      'සහයකයෙකු ආහාර ලබාගත් පසු ඔබට සජීවී SMS එකක් ලැබේ. ලැබුණු පසු "YES 22" ලෙස පිළිතුරු දෙන්න.',
    kHomeOpenSmsBtn: 'SMS / WhatsApp පණිවිඩ විවෘත කරන්න',
    kHomeDignityTitle: 'ගෞරවය සුරකින පොරොන්දුව',
    kHomeDignityDesc:
      'පවුල් කිසිවිටෙක ලියාපදිංචි වීමට හෝ ඡායාරූපවල පෙනී සිටීමට අවශ්‍ය නැත. ඔබේ SMS ගණන පමණක් යාවත්කාලීන වේ.',
    s5Title: 'මුළුතැන්ගෙයි SMS පණිවිඩ',
    s5NoAppNote: 'සාමාන්‍ය SMS / WhatsApp — යෙදුමක් අවශ්‍ය නැත',
    s5ReplyPlaceholder: 'තහවුරු කිරීමට YES 22 ටයිප් කරන්න...',
    s5SendBtn: 'යවන්න',
    s5QuickReply: '1-ටැප් පිළිතුර: YES 22',
    s5MissionUpdates: 'YES මත ඉලක්කය යාවත්කාලීන වේ',
    s5NotePlaceholder: 'විකල්ප ස්තූති සටහන (පෙළ පමණයි, ඡායාරූප නැත)',
    s5PlayVoice: 'ත්‍රිභාෂා හඬ පණිවිඩය අසන්න',
    s5PlayingVoice: 'හඬ පුරෝකථනය වාදනය වෙමින්...',
    s5OpenImpact: 'තරිඳුගේ බලපෑම් ලෙජරය විවෘත කරන්න',
    s6Title: 'බලපෑම් ලෙජරය',
    s6PendingText: 'අද රාත්‍රී බලපෑම තහවුරු කිරීමට ෆාතිමාගේ SMS පිළිතුර ("YES 22") බලාපොරොත්තුවෙන්.',
    s6OpenSms: 'මුළුතැන්ගෙයි SMS විවෘත කරන්න',
    s6StreakLabel: 'සතිපතා ගලවාගැනීමේ රේඛාව',
    s6Weeks: 'සති',
    s6ActiveStreak: 'සක්‍රීය රේඛාව',
    s6RestAvailable: 'විවේක සතියක් තිබේ',
    s6RestActive: 'විවේක සතිය සක්‍රීයයි',
    s6RestAvailSub: 'මසකට එක් ආරක්ෂිත නිවාඩුවක් — පීඩනයක් නැත',
    s6RestActiveSub: 'මෙම සතියේ ඔබේ රේඛාව ආරක්ෂිතයි',
    s6PrivateScore: 'පුද්ගලික විශ්වසනීයත්ව ලකුණු',
    s6PrivateTag: 'පුද්ගලිකයි',
    s6UnlockedPerks: 'විවෘතයි: තාප බෑග් ප්‍රමුඛතා මාර්ග සහ කලින් ප්‍රවේශය',
    s6VerifiedImpact: 'ගෞරවාන්විත තහවුරු කළ බලපෑම',
    s6Verified: 'තහවුරුයි',
    s6Preview: 'පෙරදසුන',
    s6MealsConfirmed: 'තහවුරු කළ වේල්',
    s6FoodRescued: 'ගලවාගත් ආහාර',
    s6VerifiedTime: 'තහවුරු කළ කාලය',
    s6BeforeClose: 'කාලය අවසන් වීමට පෙර',
    s6KitchenNote: 'මුළුතැන්ගෙයි සටහන',
    s6NoPhotos: 'ලබන්නන්ගේ ඡායාරූප නැත',
    offlineBanner: 'සංඥා නැත — නොබැඳි ප්‍රකාරය සක්‍රීයයි',
    offlineQueued: 'සමමුහුර්ත කිරීමට සුරැකිණි',
    syncNow: 'දැන් සමමුහුර්ත කරන්න',
  },

  ta: {
    appTagline: 'புத்துணர்ச்சி நேர உணவு மீட்பு',
    roleDonor: 'நன்கொடை',
    roleRider: 'தன்னார்வலர்',
    roleKitchen: 'சமையலறை',
    navHome: 'முகப்பு',
    navShare: 'பகிர்',
    navPackets: 'பொதிகள்',
    navReceipts: 'ரசீதுகள்',
    navRescues: 'மீட்புகள்',
    navActive: 'செயலில்',
    navImpact: 'தாக்கம்',
    navSmsThread: 'SMS செய்திகள்',
    backBtn: 'பின்',
    stepWord: 'படி',
    ofWord: '/',
    settingsTitle: 'அமைப்புகள்',
    settingsLang: 'மொழி / Language / භාෂාව',
    settingsDesignedTitle: 'அனைவருக்கும் எளிமையானது',
    settingsDesigned1: '5-இன்ச் போன்கள், 3G மற்றும் 4-இலக்க PIN உடன் ஆஃப்லைனில் செயல்படும்.',
    settingsDesigned2: 'சமையலறைகளுக்கு சாதாரண SMS மட்டும் — செயலி அல்லது புகைப்படம் தேவையில்லை.',
    settingsHonestTitle: 'நேர்மையான AI & தனியுரிமை',
    settingsHonestBody:
      'இந்த Round 2 முன்மாதிரி கொழும்பு மாதிரி தரவு மற்றும் தெளிவான விதிகளைப் பயன்படுத்துகிறது. AI நேரத்தைக் குறைக்க மட்டுமே முடியும் — நீட்டிக்க முடியாது.',
    dHomeHi: 'வணக்கம் நிமல்!',
    dHomeDesc:
      'கடையை மூடுவதற்கு முன் மீதமுள்ள உணவுத் தட்டுகளைப் பகிருங்கள். அருகிலுள்ள தன்னார்வலர்கள் புத்துணர்ச்சியுடன் இருக்கும்போதே மீட்பார்கள்.',
    dHomeBadge: '4 எளிய படிகள் · ~40வி',
    dHomeCtaTitle: 'இன்று இரவு மீதமுள்ள உணவு உள்ளதா?',
    dHomeCtaDesc:
      'புகைப்படம் எடுங்கள் அல்லது தமிழ், சிங்களம், ஆங்கிலத்தில் பேசுங்கள். AYU பாதுகாப்பான புத்துணர்ச்சி நேரத்தை தானாகக் கணக்கிடும்.',
    dHomeCtaBtn: 'மீதமுள்ள உணவைப் பகிருங்கள்',
    dHomeForecastTitle: 'செவ்வாய் உணவு முன்னறிவிப்பு',
    dHomeForecastTag: 'மாதிரி AI-3',
    dHomeForecastBody:
      'செவ்வாய்க்கிழமை இரவு 9 மணிக்கு ~8–10 கிலோ சாதம் & கறி மீதமாகும். சமையலறைகளுக்கு மாலை 4 மணிக்கு முன்னறிவிப்பு அனுப்பப்பட்டது.',
    dHomeForecastLimit: 'மதிப்பீடு மட்டுமே — நீங்கள் உறுதிசெய்யும் வரை எதுவும் வெளியிடப்படாது.',
    dHomeNoPacks: 'இன்று இரவு பொதிகள் எதுவும் பகிரப்படவில்லை',
    dHomePacksTonight: 'உணவுப் பொதி(கள்) இன்று இரவு',
    dHomeTrackHint: 'எடுப்பு நிலை & QR குறியீடுகளை இங்கே பாருங்கள்',
    dHomeBadgeTitle: 'சரிபார்க்கப்பட்ட பாதுகாப்பான நன்கொடையாளர்',
    dHomeBadgeSub: 'உணவுகள் பகிரப்பட்டன · 100% நேரத்திற்குள்',
    stepSnapSpeak: 'படம் / குரல்',
    stepFoodDetails: 'உணவு விவரம்',
    stepSafetyCheck: 'பாதுகாப்பு சோதனை',
    stepFreshness: 'புத்துணர்ச்சி நேரம்',
    s1Title: 'விரைவுப் பதிவு',
    s1Subtitle: 'நிமல் · நுகேகொட சாதம் & கறி உணவகம்',
    s1SnapPhoto: 'புகைப்படம் எடுக்க தட்டவும்',
    s1CameraHint: 'AI உணவு வகையைத் தானாகக் கண்டறியும்',
    s1PhotoReady: 'புகைப்படம் தயார்',
    s1ChangePhoto: 'மீண்டும் எடு',
    s1HoldVoice: 'குரல் குறிப்பு (5வி)',
    s1VoiceHint: 'தமிழ், சிங்களம் அல்லது ஆங்கிலத்தில் பேசுங்கள்',
    s1ListeningVoice: 'கேட்கிறது...',
    s1UploadAudio: 'ஆடியோ பதிவேற்று',
    s1SampleLabel: 'அல்லது 1-தட்டு மாதிரியை முயற்சிக்கவும்:',
    s1AiFilledTitle: 'AI தானியங்கி நிரப்பல்',
    s1TapToEdit: 'திருத்தத் தட்டவும்',
    s1DescriptionLabel: 'உணவு விளக்கம்',
    s1DetailsTitle: 'உணவு விவரங்களைச் சரிபார்க்கவும்',
    s1DetailsSub: 'மாற்ற தட்டவும் — இது பாதுகாப்பான நேரத்தைக் கணக்கிட உதவும்.',
    s1ReadyTitle: 'பகிரத் தயாரா?',
    s1ReadySub: 'வெளியிடும் முன் உங்கள் AI-1 புத்துணர்ச்சி நேரத்தைச் சரிபார்க்கவும்.',
    s1SafetySub: 'AI ஒருபோதும் ஊகிக்காது — உங்கள் உறுதிப்படுத்தல் அனைவரையும் பாதுகாக்கும்.',
    s1DietaryLabel: 'உணவு / சமையலறை நிலை',
    s1AllergensLabel: 'ஒவ்வாமைகள்',
    s1AllergensHint: 'உள்ள ஒவ்வாமைகளைத் தேர்ந்தெடுக்கவும், அல்லது "தெரியாது" என வைக்கவும்.',
    s1SavedTag: 'சேமிக்கப்பட்டது',
    s1Regenerate: 'மீண்டும் உருவாக்கு',
    s1Edit: 'திருத்து',
    btnContinueDetails: 'விவரங்களுக்குச் செல்',
    btnPreparing: 'விவரங்கள் தயாராகின்றன...',
    btnNextSafety: 'அடுத்து: பாதுகாப்பு சோதனை',
    btnSeeWindow: 'புத்துணர்ச்சி நேரத்தைப் பார்',
    s1FoodType: 'உணவு வகை',
    s1VarietyLabel: 'வகையைத் தேர்ந்தெடு',
    s1RiceVarietyLabel: 'அரிசி வகையைத் தேர்ந்தெடு',
    s1TraysLabel: 'தட்டுகள்',
    s1StorageTemp: 'சேமிப்பு நிலை',
    s1CookedTimeLabel: 'சமைத்த நேரம்',
    s1RequiredCheckTitle: 'நன்கொடையாளர் சரிபார்ப்பு',
    s1AiNeverGuesses: 'AI ஊகிக்காது',
    s1HalalOpt: 'ஹலால் சான்றிதழ்',
    s1NonHalalOpt: 'ஹலால் அல்லாதது',
    s1DairyCoconutOpt: 'பால் / தேங்காய்',
    s1NutsOpt: 'கொட்டைகள் உள்ளன',
    s1NoAllergensOpt: 'ஒவ்வாமை இல்லை',
    s1UnknownOpt: 'தெரியாது (எச்சரிக்கை)',
    s1FreshnessWindow: 'புத்துணர்ச்சி நேரம் (AI-1)',
    s1ShortenBtn: 'சந்தேகமா? குறைக்கவும் (-30m)',
    s1Shorten15Btn: '-15m',
    s1AiGuardrailNote: 'AI நேரத்தைக் குறைக்க மட்டுமே முடியும், நீட்டிக்க முடியாது.',
    s1PublishCta: 'நேரத்தை வெளியிடு',
    s1UnlockHint: 'வெளியிட மேலே ஹலால் மற்றும் ஒவ்வாமையை உறுதிசெய்யவும்',
    s1PublishedBadge: 'பட்டியலில் நேரலையில் உள்ளது',
    s1SwitchVolunteer: 'தரிந்துவின் தன்னார்வலர் பட்டியலைத் திற',
    s1BlockedExpired: 'நேரம் முடிந்தது — வெளியிட முடியாது (0 நிமிடம்)',
    s1PacketsTitle: 'உங்கள் உணவுப் பொதிகள்',
    s1PacketsHint: 'விவரம், QR & PIN காண பொதியைத் தட்டவும்',
    s1NewBtn: 'புதிய',
    s1EmptyTitle: 'செயலில் பொதிகள் இல்லை',
    s1EmptyDesc:
      '4 எளிய படிகளில் இன்றைய உணவுத் தட்டுகளைப் பகிருங்கள். அருகிலுள்ள தன்னார்வலர்கள் உடனே பார்ப்பார்கள்.',
    s1ReceiptsTitle: 'சமையலறை ரசீதுகள்',
    s1ReceiptsSub: 'கண்ணியமான வருகை உறுதிப்படுத்தல் · புகைப்படங்கள் இல்லை',
    s1TextOnly: 'உரை மட்டும்',
    s1VerifiedNotes: 'உறுதிப்படுத்தப்பட்ட வருகை குறிப்புகள்',
    s1OpenKitchenSms: 'சமையலறை SMS சிமுலேட்டரைத் திற',
    catRiceCurry: 'சாதம் & கறி',
    catDairySambol: 'பால் / சம்பல்',
    catDryBakery: 'உலர் பேக்கரி',
    storHot: 'சூடான (>60°C)',
    storChilled: 'குளிரூட்டப்பட்ட (<5°C)',
    storAmbient: 'அறை வெப்பம் (29°C)',
    vHomeHi: 'வணக்கம் தரிந்து!',
    vHomeDesc:
      'புத்துணர்ச்சி நேரம் முடிவதற்குள் அருகிலுள்ள உணவுத் தட்டுகளை உங்கள் ஸ்கூட்டரில் மீட்டு வழங்குங்கள்.',
    vHomeActiveHold: 'செயலில் உள்ள முன்பதிவு',
    vHomePenaltyFree: 'அபராதமில்லா',
    vHomeContinueBrief: 'எடுப்பு விவரத்திற்குச் செல்',
    vHomeDeliveryOnScooter: 'உணவு உங்கள் ஸ்கூட்டரில்',
    vHomeViewRoute: 'பாதையைப் பார்',
    vHomeBrowseTitle: 'விரைவு மீட்புக்குத் தயாரா?',
    vHomeBrowseDesc:
      'AI-2 12 கிலோவுக்குக் கீழ் மற்றும் குறைந்தது 20 நிமிடம் உள்ள பொதிகளை மட்டுமே காட்டும்.',
    vHomeBrowseBtn: 'அருகிலுள்ள மீட்புகளைப் பார்',
    vHomeMissionSub:
      'கூட்டு இலக்கு: சமையலறை எரிவாயு & 2 வெப்பப் பைகள். முன்னேற்றத்தின் அடிப்படையில் மட்டுமே.',
    vHomeStreakLabel: 'தொடர்ச்சி (M-1)',
    vHomeRestReady: '1 ஓய்வு வாரம் தயார்',
    vHomePrivateLabel: 'தனிப்பட்டது (M-3)',
    vHomeColdBagUnlocked: 'வெப்பப் பை திறக்கப்பட்டது',
    s2Title: 'அருகிலுள்ள மீட்புகள்',
    s2MissionLabel: 'அண்டை இலக்கு',
    s2RankedHeader: 'AI-2 ஸ்கூட்டருக்கான சிறந்தவை',
    s2ClaimBtn: 'தற்காலிக முன்பதிவு (10m)',
    s2ActiveHoldBtn: 'முன்பதிவு செயலில் உள்ளது',
    s2ColdBagBadge: 'வெப்பப் பை',
    s2WindowLeft: 'மீதம்',
    s2FiltersTitle: 'ஸ்கூட்டர் பாதை வடிகட்டிகள்',
    s2ColdBagOnly: 'வெப்பப் பை பாதைகள் மட்டும்',
    s2NoMatchesTitle: 'பொருத்தமான மீட்புகள் இல்லை',
    s3Title: 'தற்காலிக முன்பதிவு செயலில்',
    s3BriefTitle: 'எடுப்பு விவரம்',
    s3HoldTimerLabel: 'அபராதமில்லா முன்பதிவு நேரம்',
    s3ReleaseFree: 'விடுவிக்கவும்',
    s3UnlockedBrief: 'திறக்கப்பட்ட எடுப்பு விவரம்',
    s3FoodChecksTitle: 'நன்கொடையாளரின் 4 உணவுப் பாதுகாப்பு சோதனைகள்',
    s3ArrivedCta: 'எடுப்பு இடத்தை அடைந்தேன்',
    s3EmptyTitle: 'செயலில் முன்பதிவு இல்லை',
    s3EmptyDesc:
      'அபராதமில்லா 10 நிமிட முன்பதிவைத் தொடங்க மீட்புகள் பக்கத்திலிருந்து ஒன்றைத் தேர்ந்தெடுக்கவும்.',
    s3BrowseBtn: 'மீட்புகளைப் பார்',
    s3DropoffHub: 'ஒப்படைக்கும் மையம்',
    s3BagReminderHot: 'நினைவூட்டல்: சூடான வெப்பப் பையை எடுத்து வாருங்கள்',
    s3BagReminderCold: 'நினைவூட்டல்: குளிர் வெப்பப் பையை எடுத்து வாருங்கள்',
    s4Title: 'நம்பிக்கைச் சங்கிலி ஒப்படைப்பு',
    s4StepPhoto: 'தட்டு புகைப்படம்',
    s4StepCondition: 'நிலை சோதனை',
    s4StepVerify: 'QR / PIN சரிபார்ப்பு',
    s4TrayPhoto: '15வி தட்டு புகைப்படம்',
    s4TrayPhotoSub: 'உணவு நிலைக்கான விரைவு ஆதாரம் — தட்டுகள் மட்டும், முகங்கள் இல்லை.',
    s4SnapSealed: 'மூடப்பட்ட தட்டுகளைப் படம் எடுக்கவும்',
    s4SealedVerified: 'மூடப்பட்ட தட்டுகள் உறுதிப்படுத்தப்பட்டன',
    s4ConditionTitle: 'விரைவு நிலை சோதனை',
    s4ConditionSub: 'பாதுகாப்பாக எடுத்துச் செல்ல 2 விரைவுத் தட்டுகள்.',
    s4SealedQ: 'மூடப்பட்டுள்ளதா?',
    s4YesSealed: 'ஆம், மூடப்பட்டுள்ளது',
    s4NoOpen: 'இல்லை / திறந்துள்ளது',
    s4TempQ: 'வெப்பம் பாதுகாப்பானதா?',
    s4Warm: 'சூடான',
    s4Ambient: 'சாதாரண',
    s4Chilled: 'குளிரான',
    s4TransferTitle: 'பொறுப்பை மாற்றுக',
    s4QrPinTitle: 'QR ஸ்கேன் அல்லது 4-இலக்க PIN உள்ளிடவும்',
    s4ScanQr: 'QR ஸ்கேன்',
    s4PinMode: '4-இலக்க PIN',
    s4NextCondition: 'அடுத்து: நிலை சோதனை',
    s4SkipCondition: 'தவிர்த்து நிலையைச் சரிபார்',
    s4NextQrPin: 'அடுத்து: QR / PIN ஒப்படைப்பு',
    s4CompleteCta: 'ஒப்படைப்பை உறுதி செய்',
    s4DeliveredTitle: 'வழங்கப்பட்டது!',
    s4OnTheWayTitle: 'சமையலறைக்குச் செல்கிறது',
    s4Synced: 'ஒத்திசைக்கப்பட்டது',
    s4OfflineReady: 'ஆஃப்லைன் தயார்',
    s4LiveSync: 'நேரடி ஒத்திசைவு',
    s4DropoffDest: 'ஒப்படைக்கும் இடம்',
    s4TrustRecord: 'நம்பிக்கைச் சங்கிலி பதிவு',
    kHomeHi: 'வணக்கம் பாத்திமா!',
    kHomeDesc:
      'சமையலறைகளுக்கு செயலி தேவையில்லை. AYU உங்கள் சாதாரண போனுக்கு SMS & குரல் செய்திகளை அனுப்பும்.',
    kHomeForecastTitle: 'மாலை 4:00 உணவு முன்னறிவிப்பு',
    kHomeForecastBody:
      'இன்று இரவு 7:15 மணிக்கு ~18–25 ஹலால் சாதம் & கறி உணவுகள் வர வாய்ப்புள்ளது. மாலை 6 மணி சமையலைத் திட்டமிடுங்கள்.',
    kHomeForecastLimit: 'மதிப்பீடு மட்டுமே — உறுதியளிக்கப்பட்டது அல்ல.',
    kHomeVerifiedTitle: 'இன்றைய உணவுகள் உறுதிப்படுத்தப்பட்டன!',
    kHomeDispatchTitle: 'தன்னார்வலர் வழியில் உள்ளார்!',
    kHomeDefaultTitle: 'ஒரே வார்த்தை SMS உறுதிப்படுத்தல்',
    kHomeVerifiedDesc: 'நன்றி! உங்கள் YES பதில் பகுதியின் தாக்கப் பதிவேட்டைப் புதுப்பித்தது.',
    kHomeDispatchDesc: 'மூடப்பட்ட தட்டுகள் வந்ததும் "YES 22" எனப் பதிலளிக்க SMS திறக்கவும்.',
    kHomeDefaultDesc:
      'தன்னார்வலர் உணவை எடுத்ததும் நேரடி SMS வரும். வந்ததும் "YES 22" எனப் பதிலளிக்கவும்.',
    kHomeOpenSmsBtn: 'SMS / WhatsApp செய்திகளைத் திற',
    kHomeDignityTitle: 'கண்ணியம் காக்கும் உத்தரவாதம்',
    kHomeDignityDesc:
      'குடும்பங்கள் பதிவு செய்யவோ புகைப்படங்களில் வரவோ தேவையில்லை. உங்கள் SMS எண்ணிக்கை மட்டுமே புதுப்பிக்கப்படும்.',
    s5Title: 'சமையலறை SMS செய்திகள்',
    s5NoAppNote: 'சாதாரண SMS / WhatsApp — செயலி தேவையில்லை',
    s5ReplyPlaceholder: 'உறுதிப்படுத்த YES 22 என தட்டச்சு செய்...',
    s5SendBtn: 'அனுப்பு',
    s5QuickReply: '1-தட்டு பதில்: YES 22',
    s5MissionUpdates: 'YES அனுப்பினால் இலக்கு புதுப்பிக்கப்படும்',
    s5NotePlaceholder: 'விருப்ப நன்றி குறிப்பு (உரை மட்டும், புகைப்படம் இல்லை)',
    s5PlayVoice: 'மும்மொழி குரல் குறிப்பைக் கேள்',
    s5PlayingVoice: 'குரல் முன்னறிவிப்பு ஒலிக்கிறது...',
    s5OpenImpact: 'தரிந்துவின் தாக்கப் பதிவேட்டைத் திற',
    s6Title: 'தாக்கப் பதிவேடு',
    s6PendingText: 'இன்றைய தாக்கத்தை உறுதிப்படுத்த பாத்திமாவின் SMS பதிலுக்கு ("YES 22") காத்திருக்கிறது.',
    s6OpenSms: 'சமையலறை SMS திற',
    s6StreakLabel: 'வாராந்திர மீட்பு தொடர்ச்சி',
    s6Weeks: 'வாரங்கள்',
    s6ActiveStreak: 'செயலில் உள்ள தொடர்ச்சி',
    s6RestAvailable: '1 ஓய்வு வாரம் உள்ளது',
    s6RestActive: 'ஓய்வு வாரம் செயலில் உள்ளது',
    s6RestAvailSub: 'மாதம் ஒரு பாதுகாக்கப்பட்ட விடுப்பு — அழுத்தம் இல்லை',
    s6RestActiveSub: 'இந்த வாரம் உங்கள் தொடர்ச்சி பாதுகாக்கப்பட்டுள்ளது',
    s6PrivateScore: 'தனிப்பட்ட நம்பகத்தன்மை மதிப்பெண்',
    s6PrivateTag: 'தனிப்பட்டது',
    s6UnlockedPerks: 'திறக்கப்பட்டது: வெப்பப் பை முன்னுரிமை & முன்கூட்டிய அணுகல்',
    s6VerifiedImpact: 'கண்ணியமான உறுதிப்படுத்தப்பட்ட தாக்கம்',
    s6Verified: 'சரிபார்க்கப்பட்டது',
    s6Preview: 'முன்னோட்டம்',
    s6MealsConfirmed: 'உறுதிப்படுத்தப்பட்ட உணவுகள்',
    s6FoodRescued: 'மீட்கப்பட்ட உணவு',
    s6VerifiedTime: 'சரிபார்க்கப்பட்ட நேரம்',
    s6BeforeClose: 'நேரம் முடிவதற்கு முன்',
    s6KitchenNote: 'சமையலறை குறிப்பு',
    s6NoPhotos: 'பெறுநர் புகைப்படங்கள் இல்லை',
    offlineBanner: 'சிக்னல் இல்லை — ஆஃப்லைன் நிலை',
    offlineQueued: 'ஒத்திசைவுக்கு சேமிக்கப்பட்டது',
    syncNow: 'இப்போது ஒத்திசை',
  },
};
