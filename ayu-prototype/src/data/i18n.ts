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
  // Additional localized UI labels
  s1DishNameLabel: string;
  s1RemovePhoto: string;
  s1SnapPhotoBtn: string;
  s1StartingCamera: string;
  s3QuickHold: string;
  s4EmptyTitle: string;
  s4EmptyDesc: string;
  s4FindNearbyBtn: string;
  s5WaitingRider: string;
  s5OpenNearbyFeed: string;
  s5QuickReplyPrefix: string;
  s5VerifiedBanner: string;
  s5ReroutedNearer: string;
  // Step Guide Mode (Trilingual)
  guideHideBtn: string;
  guideNextBtn: string;
  guideRoleSummary: string;
  guideDonorHome: string;
  guideDonorTrackEmpty: string;
  guideDonorTrackLive: string;
  guideDonorTrackNextVolunteer: string;
  guideDonorTrackNextPost: string;
  guideDonorMessages: string;
  guideDonorStep1Ready: string;
  guideDonorStep1Prompt: string;
  guideDonorStep1Hint: string;
  guideDonorStep2: string;
  guideDonorStep3: string;
  guideDonorStep4: string;
  guideVolHomeClaim: string;
  guideVolHomeTransit: string;
  guideVolHomeDefault: string;
  guideVolFeedClaim: string;
  guideVolFeedTransit: string;
  guideVolFeedDefault: string;
  guideS3Empty: string;
  guideS3Brief: string;
  guideS4Empty: string;
  guideS4Delivered: string;
  guideS4ConfirmedPrefix: string;
  guideS4Step1Ready: string;
  guideS4Step1Prompt: string;
  guideS4Step2: string;
  guideS4Step3: string;
  guideKitchenHomeConfirmed: string;
  guideKitchenHomeDefault: string;
  guideKitchenSmsConfirmed: string;
  guideKitchenSmsWaiting: string;
  guideKitchenSmsReady: string;
  guideSummaryVerified: string;
  guideSummaryPending: string;
}

export const I18N: Record<Lang, CopyDict> = {
  en: {
    appTagline: 'Save Fresh Food On Time',
    roleDonor: 'Donor',
    roleRider: 'Rider',
    roleKitchen: 'Kitchen',
    navHome: 'Home',
    navShare: 'Post',
    navPackets: 'My Posts',
    navReceipts: 'Notes',
    navRescues: 'Nearby',
    navActive: 'Pickup',
    navImpact: 'Impact',
    navSmsThread: 'Messages',
    backBtn: 'Back',
    stepWord: 'Step',
    ofWord: 'of',
    settingsTitle: 'Settings',
    settingsLang: 'Language / භාෂාව / மொழி',
    settingsDesignedTitle: 'Built for Everyone',
    settingsDesigned1: 'Works on small phones, slow data, and offline with a 4-digit PIN.',
    settingsDesigned2: 'Kitchens only use normal SMS — no app or photos needed.',
    settingsHonestTitle: 'How This Demo Works',
    settingsHonestBody:
      'This demo uses sample Colombo data. Safety time can only be reduced for food safety, never extended.',
    dHomeHi: 'Hi Nimal!',
    dHomeDesc:
      'Share leftover food trays before closing. Nearby riders pick them up while still fresh.',
    dHomeBadge: '4 Easy Steps · ~40s',
    dHomeCtaTitle: 'Have extra food tonight?',
    dHomeCtaDesc:
      'Take a photo or speak in Sinhala, Tamil, or English. AYU sets a safe pickup time for you.',
    dHomeCtaBtn: 'Post Extra Food',
    dHomeForecastTitle: 'Tuesday Food Estimate',
    dHomeForecastTag: 'Estimate',
    dHomeForecastBody:
      'Tuesdays usually have 8–10 kg of rice & curry around 9 pm. Partner kitchens got an early heads-up at 4 pm.',
    dHomeForecastLimit: 'Estimate only — nothing is posted until you confirm.',
    dHomeNoPacks: 'No food posted tonight yet',
    dHomePacksTonight: 'food post(s) tonight',
    dHomeTrackHint: 'Check pickup status, QR codes & PIN here',
    dHomeBadgeTitle: 'Safe Food Donor',
    dHomeBadgeSub: 'meals shared on time',
    stepSnapSpeak: 'Photo or Voice',
    stepFoodDetails: 'Food Details',
    stepSafetyCheck: 'Safety Check',
    stepFreshness: 'Pickup Time',
    s1Title: 'Post Extra Food',
    s1Subtitle: 'Nimal · Nugegoda Rice & Curry House',
    s1SnapPhoto: 'Tap to take photo',
    s1CameraHint: 'Automatically reads the food',
    s1PhotoReady: 'Photo ready',
    s1ChangePhoto: 'Retake',
    s1HoldVoice: 'Voice note (5s)',
    s1VoiceHint: 'Speak in Sinhala, Tamil, or English',
    s1ListeningVoice: 'Listening...',
    s1UploadAudio: 'Upload audio',
    s1SampleLabel: 'Or use a quick sample:',
    s1AiFilledTitle: 'Auto-Filled',
    s1TapToEdit: 'Tap to edit',
    s1DescriptionLabel: 'Food details',
    s1DetailsTitle: 'Check food details',
    s1DetailsSub: 'Tap anything to change it — this sets the safe pickup time.',
    s1ReadyTitle: 'Ready to post?',
    s1ReadySub: 'Check how long the food stays safe before posting.',
    s1SafetySub: 'You must confirm this — AYU never guesses safety info.',
    s1DietaryLabel: 'Kitchen Type',
    s1AllergensLabel: 'Allergies',
    s1AllergensHint: 'Select any allergies inside, or leave "Not sure" selected.',
    s1SavedTag: 'Saved',
    s1Regenerate: 'Refresh',
    s1Edit: 'Edit',
    btnContinueDetails: 'Next: Food Details',
    btnPreparing: 'Preparing details...',
    btnNextSafety: 'Next: Safety Check',
    btnSeeWindow: 'Next: Pickup Time',
    s1FoodType: 'Food type',
    s1VarietyLabel: 'Choose type',
    s1RiceVarietyLabel: 'Choose rice type',
    s1TraysLabel: 'Trays',
    s1StorageTemp: 'How is it stored?',
    s1CookedTimeLabel: 'When was it cooked?',
    s1RequiredCheckTitle: 'Required Safety Check',
    s1AiNeverGuesses: 'You must pick this',
    s1HalalOpt: 'Halal',
    s1NonHalalOpt: 'Non-Halal',
    s1DairyCoconutOpt: 'Milk / Coconut',
    s1NutsOpt: 'Contains Nuts',
    s1NoAllergensOpt: 'No allergies',
    s1UnknownOpt: 'Not sure (careful)',
    s1FreshnessWindow: 'Safe Pickup Time',
    s1ShortenBtn: 'Not sure? Reduce (-30m)',
    s1Shorten15Btn: '-15m',
    s1AiGuardrailNote: 'Safe time can only be shortened, never extended.',
    s1PublishCta: 'Post Food',
    s1UnlockHint: 'Confirm Halal status and allergy info above first',
    s1PublishedBadge: 'Food is now live for riders',
    s1SwitchVolunteer: "Open Tharindu's Rider Feed",
    s1BlockedExpired: 'Time ran out — unsafe to post (0m left)',
    s1PacketsTitle: 'Your Food Posts',
    s1PacketsHint: 'Tap a post to see pickup status, QR & PIN',
    s1NewBtn: 'New',
    s1EmptyTitle: 'No food posted yet',
    s1EmptyDesc:
      'Post leftover trays in 4 easy steps. Nearby riders can see and pick them up right away.',
    s1ReceiptsTitle: 'Kitchen Notes',
    s1ReceiptsSub: 'Text-only updates · no photos of people',
    s1TextOnly: 'Text only',
    s1VerifiedNotes: 'Confirmed Delivery Notes',
    s1OpenKitchenSms: 'Open Kitchen SMS',
    catRiceCurry: 'Rice & Curry',
    catDairySambol: 'Milk / Sambol',
    catDryBakery: 'Bakery / Bread',
    storHot: 'Hot (>60°C)',
    storChilled: 'Cold (<5°C)',
    storAmbient: 'Room temp (29°C)',
    vHomeHi: 'Hi Tharindu!',
    vHomeDesc: 'Pick up nearby extra food on your scooter while it is still fresh.',
    vHomeActiveHold: 'On Hold',
    vHomePenaltyFree: 'Free to cancel',
    vHomeContinueBrief: 'Continue to Pickup Details',
    vHomeDeliveryOnScooter: 'Food On Your Scooter',
    vHomeViewRoute: 'View Route',
    vHomeBrowseTitle: 'Ready to pick up food?',
    vHomeBrowseDesc:
      'Shows food under 12 kg with at least 20 mins left, closest first.',
    vHomeBrowseBtn: 'Find Nearby Food',
    vHomeMissionSub:
      'Together we unlock a kitchen gas refill and 2 thermal bags for riders.',
    vHomeStreakLabel: 'Weekly Streak',
    vHomeRestReady: '1 rest week left',
    vHomePrivateLabel: 'My Score',
    vHomeColdBagUnlocked: 'Cold-bag unlocked',
    s2Title: 'Nearby Food',
    s2MissionLabel: 'Weekly Area Goal',
    s2RankedHeader: 'Best Pickups for Scooter',
    s2ClaimBtn: 'Hold for 10 mins',
    s2ActiveHoldBtn: 'Pickup Already Held',
    s2ColdBagBadge: 'Hot/Cold Bag',
    s2WindowLeft: 'left',
    s2FiltersTitle: 'Scooter Filters',
    s2ColdBagOnly: 'Hot/Cold Bag pickups only',
    s2NoMatchesTitle: 'No matching food right now',
    s3Title: 'Food Held for You',
    s3BriefTitle: 'Pickup Details',
    s3HoldTimerLabel: 'Time left (free to cancel)',
    s3ReleaseFree: 'Cancel Hold',
    s3UnlockedBrief: 'Pickup Address & Phone',
    s3FoodChecksTitle: '4 Food Safety Checks',
    s3ArrivedCta: 'I Arrived at Pickup',
    s3EmptyTitle: 'No food on hold yet',
    s3EmptyDesc:
      'Pick a food post from Nearby to hold it for 10 minutes and see the exact door and phone number.',
    s3BrowseBtn: 'Find Nearby Food',
    s3DropoffHub: 'Deliver to',
    s3BagReminderHot: 'Bring a warm thermal bag',
    s3BagReminderCold: 'Bring a cold insulated bag',
    s4Title: 'Pickup Check',
    s4StepPhoto: 'Tray Photo',
    s4StepCondition: 'Food Check',
    s4StepVerify: 'QR / PIN',
    s4TrayPhoto: 'Take Food Tray Photo',
    s4TrayPhotoSub: 'Quick photo of the food boxes only — no faces.',
    s4SnapSealed: 'Tap to take photo of sealed trays',
    s4SealedVerified: 'Tray photo saved',
    s4ConditionTitle: 'Check Food Condition',
    s4ConditionSub: 'Tap below to confirm the boxes are sealed and safe.',
    s4SealedQ: 'Are boxes sealed?',
    s4YesSealed: 'Yes, Sealed',
    s4NoOpen: 'No / Open',
    s4TempQ: 'How is the food temperature?',
    s4Warm: 'Warm',
    s4Ambient: 'Room temp',
    s4Chilled: 'Cold',
    s4TransferTitle: 'Confirm Handoff',
    s4QrPinTitle: 'Scan QR or Enter 4-Digit PIN',
    s4ScanQr: 'Scan QR',
    s4PinMode: '4-Digit PIN',
    s4NextCondition: 'Next: Food Check',
    s4SkipCondition: 'Skip & Check Food',
    s4NextQrPin: 'Next: QR / PIN',
    s4CompleteCta: 'Confirm Pickup',
    s4DeliveredTitle: 'Delivered!',
    s4OnTheWayTitle: 'On the Way',
    s4Synced: 'Saved',
    s4OfflineReady: 'Offline mode',
    s4LiveSync: 'Online',
    s4DropoffDest: 'Drop-Off Kitchen',
    s4TrustRecord: 'Pickup Record',
    kHomeHi: 'Hello Fathima!',
    kHomeDesc:
      'Kitchens do not need an app. AYU sends simple SMS and voice messages to your normal phone.',
    kHomeForecastTitle: '4:00 PM Food Estimate',
    kHomeForecastBody:
      'About 18–25 Halal rice & curry meals may arrive around 7:15 pm to help you plan cooking.',
    kHomeForecastLimit: 'Estimate only — not confirmed until a rider picks it up.',
    kHomeVerifiedTitle: 'Tonight’s meals confirmed!',
    kHomeDispatchTitle: 'Rider is on the way!',
    kHomeDefaultTitle: 'Reply by SMS to confirm',
    kHomeVerifiedDesc: 'Thank you! Your YES reply confirmed the meal count.',
    kHomeDispatchDesc: 'Open Messages and reply "YES 22" when the food arrives.',
    kHomeDefaultDesc:
      'When a rider picks up food, we text you. Just reply "YES 22" when it arrives.',
    kHomeOpenSmsBtn: 'Open SMS Messages',
    kHomeDignityTitle: 'Privacy First',
    kHomeDignityDesc:
      'People receiving food never sign up or appear in photos. Only your SMS count is saved.',
    s5Title: 'Kitchen SMS',
    s5NoAppNote: 'Works with regular SMS / WhatsApp — no app needed',
    s5ReplyPlaceholder: 'Type YES 22 to confirm...',
    s5SendBtn: 'Send',
    s5QuickReply: 'Quick Reply: YES 22',
    s5MissionUpdates: 'Updates meal count on YES',
    s5NotePlaceholder: 'Optional thank-you note (text only, no photos)',
    s5PlayVoice: 'Play Voice Message',
    s5PlayingVoice: 'Playing message...',
    s5OpenImpact: 'Open Impact Summary',
    s6Title: 'My Impact',
    s6PendingText: 'Waiting for Fathima to reply "YES 22" by SMS to confirm tonight’s meals.',
    s6OpenSms: 'Open Kitchen SMS',
    s6StreakLabel: 'Weekly Streak',
    s6Weeks: 'Weeks',
    s6ActiveStreak: 'Active streak',
    s6RestAvailable: '1 Rest Week Available',
    s6RestActive: 'Rest Week Active',
    s6RestAvailSub: 'Skip one week per month without losing your streak',
    s6RestActiveSub: 'Your streak is protected this week',
    s6PrivateScore: 'Private Score',
    s6PrivateTag: 'Private',
    s6UnlockedPerks: 'Unlocked: Priority pickups & early alerts',
    s6VerifiedImpact: 'Verified Meals Shared',
    s6Verified: 'Confirmed',
    s6Preview: 'Preview',
    s6MealsConfirmed: 'Meals Confirmed',
    s6FoodRescued: 'Food Saved',
    s6VerifiedTime: 'Time Spent',
    s6BeforeClose: 'Time Left at Delivery',
    s6KitchenNote: 'Kitchen Thank-You Note',
    s6NoPhotos: 'No photos taken',
    offlineBanner: 'No Signal — Offline Mode On',
    offlineQueued: 'Saved on phone to send later',
    syncNow: 'Send Now',
    s1DishNameLabel: 'Dish name',
    s1RemovePhoto: 'Remove',
    s1SnapPhotoBtn: 'Snap Photo',
    s1StartingCamera: 'Starting camera...',
    s3QuickHold: 'Quick Hold',
    s4EmptyTitle: 'No pickup in progress',
    s4EmptyDesc: 'Pick a food post from Nearby first so we know which trays you are picking up.',
    s4FindNearbyBtn: 'Find Nearby Food',
    s5WaitingRider: 'Waiting for a rider to confirm pickup before replying YES.',
    s5OpenNearbyFeed: 'Open Volunteer Nearby Feed',
    s5QuickReplyPrefix: 'Quick Reply:',
    s5VerifiedBanner: 'Verified Impact Unlocked (No Recipient Photos)',
    s5ReroutedNearer: 'Re-routed nearer',
    guideHideBtn: 'Hide guide',
    guideNextBtn: 'Next',
    guideRoleSummary: 'Summary',
    guideDonorHome: 'Tap "Post Extra Food" below to share food in 4 easy steps.',
    guideDonorTrackEmpty: 'No food posted yet. Tap "Post Food" below to start.',
    guideDonorTrackLive: 'Your food is live! Tap "Switch to Volunteer" below to pick it up as a rider.',
    guideDonorTrackNextVolunteer: 'Switch to Volunteer',
    guideDonorTrackNextPost: 'Post Food',
    guideDonorMessages: 'Read thank-you messages from partner kitchens here.',
    guideDonorStep1Ready: 'Photo saved! Tap "Next: Food Details" below.',
    guideDonorStep1Prompt: 'Take a photo (or record a voice note), then tap "Next: Food Details" below.',
    guideDonorStep1Hint: 'No camera? Tap one of the quick sample buttons below.',
    guideDonorStep2: 'Check the food type, dish name, trays, and time below, then tap "Next: Safety Check".',
    guideDonorStep3: 'Choose Halal status and food allergies below, then tap "Next: Pickup Time".',
    guideDonorStep4: 'Check the safe pickup time below, then tap "Post Food".',
    guideVolHomeClaim: 'You have a pickup on hold. Tap "Continue to Pickup Details" below.',
    guideVolHomeTransit: 'Food is on your scooter. Tap "Open Kitchen SMS" below to finish.',
    guideVolHomeDefault: 'Tap "Find Nearby Food" below to pick up extra food near you.',
    guideVolFeedClaim: 'You already hold a pickup. Tap "Continue to Pickup Details" below.',
    guideVolFeedTransit: 'Food is on your scooter. Tap "Open Kitchen SMS" below.',
    guideVolFeedDefault: 'Pick one food post below and tap "Hold for 10 mins".',
    guideS3Empty: 'No pickup claimed yet. Tap "Find Nearby Food" below to pick one.',
    guideS3Brief: 'Check pickup details and safety checks below, then tap "I Arrived at Pickup".',
    guideS4Empty: 'No pickup selected yet. Tap "Find Nearby Food" below to pick one first.',
    guideS4Delivered: 'Delivery verified! Tap "View My Impact" below.',
    guideS4ConfirmedPrefix: 'Pickup confirmed! Open Kitchen SMS below to confirm arrival with',
    guideS4Step1Ready: 'Photo saved! Tap "Next: Food Check" below.',
    guideS4Step1Prompt: 'Take a quick photo of the sealed trays (or tap "Skip & Check Food" below).',
    guideS4Step2: 'Confirm boxes are sealed and pick the food temperature, then tap "Next: QR / PIN".',
    guideS4Step3: 'Show the QR code or enter the 4-digit PIN, then tap "Confirm Pickup".',
    guideKitchenHomeConfirmed: 'Meals are already verified! Open SMS messages to check details.',
    guideKitchenHomeDefault: 'Tap "Open SMS Messages" below to confirm the food delivery.',
    guideKitchenSmsConfirmed: 'Confirmed! Tap "Open Impact Summary" below to see verified meals.',
    guideKitchenSmsWaiting: 'No rider pickup dispatched yet. Tap below to pick up food as a Volunteer first.',
    guideKitchenSmsReady: 'Read or listen to the dispatch text, then tap "Quick Reply" below to confirm arrival.',
    guideSummaryVerified: 'All done! Here are the verified meals and kitchen thank-you note.',
    guideSummaryPending: 'Waiting for the kitchen to reply YES. Tap "Open Kitchen SMS" below.',
  },

  si: {
    appTagline: 'නැවුම් ආහාර නියමිත වේලාවට බෙදාහැරීම',
    roleDonor: 'දායක',
    roleRider: 'සහයක',
    roleKitchen: 'මුළුතැන්ගෙය',
    navHome: 'මුල් පිටුව',
    navShare: 'බෙදන්න',
    navPackets: 'පැකට්',
    navReceipts: 'ලදුපත්',
    navRescues: 'බෙදාහැරීම්',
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
    dHomeForecastTag: 'අනුමානය',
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
    s1ReadySub: 'පළ කිරීමට පෙර ආහාර නැවුම්ව පවතින කාලය පරීක්ෂා කරන්න.',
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
    s1FreshnessWindow: 'නැවුම් කාලසීමාව',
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
    vHomeBrowseTitle: 'ඉක්මන් ආහාර බෙදාහැරීමකට සූදානම්ද?',
    vHomeBrowseDesc:
      'කි.ග්‍රෑ. 12 ට අඩු, අවම මිනි. 20ක් ඉතිරි ළඟම සහ හදිසිම පැකට් පමණක් පෙන්වයි.',
    vHomeBrowseBtn: 'ළඟම බෙදාහැරීම් බලන්න',
    vHomeMissionSub:
      'එක්ව ළඟා වූ විට මුළුතැන්ගෙයට ගෑස් සිලින්ඩරයක් සහ සහයකයන්ට තාප බෑග් 2ක් ලැබේ.',
    vHomeStreakLabel: 'සතිපතා රේඛාව',
    vHomeRestReady: 'විවේක සතියක් සූදානම්',
    vHomePrivateLabel: 'මගේ ලකුණු',
    vHomeColdBagUnlocked: 'තාප බෑග් ප්‍රමුඛතාව',
    s2Title: 'ඔබ අසල ආහාර බෙදාහැරීම්',
    s2MissionLabel: 'ප්‍රදේශයේ ඉලක්කය',
    s2RankedHeader: 'ස්කූටරයට සුදුසුම පැකට්',
    s2ClaimBtn: 'මිනි. 10කට වෙන් කරන්න',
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
      'දඩ රහිත මිනිත්තු 10ක වෙන්කිරීමක් අරඹා දොරටුව සහ දුරකථන අංකය බැලීමට ආහාර බෙදාහැරීමක් තෝරන්න.',
    s3BrowseBtn: 'බෙදාහැරීම් බලන්න',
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
    s6StreakLabel: 'සතිපතා බෙදාහැරීමේ රේඛාව',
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
    s6FoodRescued: 'සුරැකි ආහාර',
    s6VerifiedTime: 'තහවුරු කළ කාලය',
    s6BeforeClose: 'කාලය අවසන් වීමට පෙර',
    s6KitchenNote: 'මුළුතැන්ගෙයි සටහන',
    s6NoPhotos: 'ලබන්නන්ගේ ඡායාරූප නැත',
    offlineBanner: 'සංඥා නැත — නොබැඳි ප්‍රකාරය සක්‍රීයයි',
    offlineQueued: 'සමමුහුර්ත කිරීමට සුරැකිණි',
    syncNow: 'දැන් සමමුහුර්ත කරන්න',
    s1DishNameLabel: 'ආහාරයේ නම',
    s1RemovePhoto: 'ඉවත් කරන්න',
    s1SnapPhotoBtn: 'ඡායාරූපය ගන්න',
    s1StartingCamera: 'කැමරාව ආරම්භ වෙමින්...',
    s3QuickHold: 'ඉක්මන් වෙන්කිරීම',
    s4EmptyTitle: 'සක්‍රීය ලබාගැනීමක් නැත',
    s4EmptyDesc: 'ඔබ ලබාගන්නා තැටි තෝරාගැනීමට පළමුව ළඟම බෙදාහැරීම් වෙතින් එකක් තෝරන්න.',
    s4FindNearbyBtn: 'ළඟම බෙදාහැරීම් බලන්න',
    s5WaitingRider: 'YES පිළිතුරු දීමට පෙර සහයකයා ආහාර ලබාගැනීම තහවුරු කරන තෙක් රැඳී සිටී.',
    s5OpenNearbyFeed: 'සහයක පුවරුව විවෘත කරන්න',
    s5QuickReplyPrefix: '1-ටැප් පිළිතුර:',
    s5VerifiedBanner: 'තහවුරු කළ බලපෑම සක්‍රීයයි (ලබන්නන්ගේ ඡායාරූප නැත)',
    s5ReroutedNearer: 'ළඟම මධ්‍යස්ථානයට යොමු කෙරිණි',
    guideHideBtn: 'මඟපෙන්වීම සඟවන්න',
    guideNextBtn: 'ඊළඟ',
    guideRoleSummary: 'සාරාංශය',
    guideDonorHome: 'පහසු පියවර 4කින් ඉතිරි ආහාර බෙදාගැනීමට පහත බොත්තම තට්ටු කරන්න.',
    guideDonorTrackEmpty: 'තවම ආහාර පළ කර නැත. ආරම්භ කිරීමට පහත "ආහාර පළ කරන්න" තට්ටු කරන්න.',
    guideDonorTrackLive: 'ඔබේ ආහාර පළ විය! සහයකයෙකු ලෙස ලබාගැනීමට පහත බොත්තම තට්ටු කරන්න.',
    guideDonorTrackNextVolunteer: 'සහයක පුවරුවට යන්න',
    guideDonorTrackNextPost: 'ආහාර පළ කරන්න',
    guideDonorMessages: 'හවුල්කාර මුළුතැන්ගෙවල් වලින් ලැබුණු ස්තූති පණිවිඩ මෙහි කියවන්න.',
    guideDonorStep1Ready: 'ඡායාරූපය සුරැකිණි! පහත "විස්තර වෙත යන්න" තට්ටු කරන්න.',
    guideDonorStep1Prompt: 'ඡායාරූපයක් ගන්න (හෝ හඬ සටහනක් තබන්න), පසුව "විස්තර වෙත යන්න" තට්ටු කරන්න.',
    guideDonorStep1Hint: 'කැමරාවක් නැද්ද? පහත 1-ටැප් නියැදියක් තට්ටු කරන්න.',
    guideDonorStep2: 'ආහාර වර්ගය, නම, තැටි ගණන සහ වේලාව පරීක්ෂා කර "ඊළඟ: ආරක්ෂිත පරීක්ෂාව" තට්ටු කරන්න.',
    guideDonorStep3: 'හලාල් තත්ත්වය සහ අසාත්මිකතා තෝරා "නැවුම් කාලසීමාව බලන්න" තට්ටු කරන්න.',
    guideDonorStep4: 'නැවුම් කාලසීමාව පරීක්ෂා කර "කාලසීමාව පළ කරන්න" තට්ටු කරන්න.',
    guideVolHomeClaim: 'ඔබට සක්‍රීය වෙන්කිරීමක් ඇත. පහත "ලබාගැනීමේ විස්තර වෙත යන්න" තට්ටු කරන්න.',
    guideVolHomeTransit: 'ආහාර ඔබේ ස්කූටරයේ ඇත. අවසන් කිරීමට පහත "මුළුතැන්ගෙයි SMS" විවෘත කරන්න.',
    guideVolHomeDefault: 'ළඟම ඇති ආහාර ලබාගැනීමට පහත "ළඟම බෙදාහැරීම් බලන්න" තට්ටු කරන්න.',
    guideVolFeedClaim: 'ඔබ දැනටමත් පැකට්ටුවක් වෙන්කර ඇත. පහත "ලබාගැනීමේ විස්තර වෙත යන්න" තට්ටු කරන්න.',
    guideVolFeedTransit: 'ආහාර ඔබේ ස්කූටරයේ ඇත. පහත "මුළුතැන්ගෙයි SMS" විවෘත කරන්න.',
    guideVolFeedDefault: 'පහත පැකට්ටුවක් තෝරා "මිනි. 10කට වෙන් කරන්න" තට්ටු කරන්න.',
    guideS3Empty: 'තවම පැකට්ටුවක් වෙන්කර නැත. පහත "බෙදාහැරීම් බලන්න" තට්ටු කරන්න.',
    guideS3Brief: 'ලබාගැනීමේ විස්තර සහ ආරක්ෂිත පරීක්ෂාවන් බලා "ලබාගැනීමේ ස්ථානයට පැමිණියා" තට්ටු කරන්න.',
    guideS4Empty: 'ලබාගැනීමක් තෝරා නැත. පළමුව පහත "ළඟම බෙදාහැරීම් බලන්න" තට්ටු කරන්න.',
    guideS4Delivered: 'භාරදීම තහවුරුයි! පහත "බලපෑම බලන්න" තට්ටු කරන්න.',
    guideS4ConfirmedPrefix: 'ලබාගැනීම තහවුරුයි! ලැබීම තහවුරු කිරීමට පහත මුළුතැන්ගෙයි SMS විවෘත කරන්න:',
    guideS4Step1Ready: 'ඡායාරූපය සුරැකිණි! පහත "ඊළඟ: තත්ත්ව පරීක්ෂාව" තට්ටු කරන්න.',
    guideS4Step1Prompt: 'මුද්‍රා තැබූ තැටිවල ඡායාරූපයක් ගන්න (හෝ "මඟහැර තත්ත්වය බලන්න" තට්ටු කරන්න).',
    guideS4Step2: 'තැටි මුද්‍රා තබා ඇති බව සහ උෂ්ණත්වය තහවුරු කර "ඊළඟ: QR / PIN භාරදීම" තට්ටු කරන්න.',
    guideS4Step3: 'QR කේතය පෙන්වන්න හෝ අංක 4 PIN ඇතුළත් කර "භාරදීම තහවුරු කරන්න" තට්ටු කරන්න.',
    guideKitchenHomeConfirmed: 'අද රාත්‍රී ආහාර දැනටමත් තහවුරුයි! විස්තර බැලීමට SMS විවෘත කරන්න.',
    guideKitchenHomeDefault: 'ආහාර ලැබීම තහවුරු කිරීමට පහත "SMS පණිවිඩ විවෘත කරන්න" තට්ටු කරන්න.',
    guideKitchenSmsConfirmed: 'තහවුරුයි! තහවුරු කළ බලපෑම බැලීමට පහත බොත්තම තට්ටු කරන්න.',
    guideKitchenSmsWaiting: 'තවම සහයකයෙකු ආහාර ලබාගෙන නැත. පළමුව සහයක පුවරුවෙන් ආහාර ලබාගන්න.',
    guideKitchenSmsReady: 'පණිවිඩය කියවන්න හෝ අසන්න, පසුව ලැබීම තහවුරු කිරීමට පහත "1-ටැප් පිළිතුර" තට්ටු කරන්න.',
    guideSummaryVerified: 'සම්පූර්ණයි! තහවුරු කළ ආහාර වේල් සහ මුළුතැන්ගෙයි ස්තූති සටහන මෙහි දැක්වේ.',
    guideSummaryPending: 'මුළුතැන්ගෙයින් YES පිළිතුර බලාපොරොත්තුවෙන්. පහත "මුළුතැන්ගෙයි SMS විවෘත කරන්න" තට්ටු කරන්න.',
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
    dHomeForecastTag: 'மதிப்பீடு',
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
    s1ReadySub: 'பகிர்வதற்கு முன் உணவு எவ்வளவு நேரம் புத்துணர்ச்சியாக இருக்கும் என்பதைப் பார்க்கவும்.',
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
    s1FreshnessWindow: 'புத்துணர்ச்சி நேரம்',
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
      '12 கிலோவுக்குக் கீழ் மற்றும் குறைந்தது 20 நிமிடம் உள்ள அருகிலுள்ள பொதிகளை மட்டுமே காட்டும்.',
    vHomeBrowseBtn: 'அருகிலுள்ள மீட்புகளைப் பார்',
    vHomeMissionSub:
      'ஒன்றாக இணைந்து சமையலறை எரிவாயு & 2 வெப்பப் பைகளைத் திறப்போம்.',
    vHomeStreakLabel: 'வாராந்திர தொடர்ச்சி',
    vHomeRestReady: '1 ஓய்வு வாரம் தயார்',
    vHomePrivateLabel: 'என் மதிப்பெண்',
    vHomeColdBagUnlocked: 'வெப்பப் பை திறக்கப்பட்டது',
    s2Title: 'அருகிலுள்ள மீட்புகள்',
    s2MissionLabel: 'சமூக இலக்கு',
    s2RankedHeader: 'ஸ்கூட்டருக்கான சிறந்த பொதிகள்',
    s2ClaimBtn: '10 நிமிடத்திற்கு முன்பதிவு',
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
    s1DishNameLabel: 'உணவின் பெயர்',
    s1RemovePhoto: 'அகற்று',
    s1SnapPhotoBtn: 'படம் எடு',
    s1StartingCamera: 'கேமரா தொடங்குகிறது...',
    s3QuickHold: 'விரைவு முன்பதிவு',
    s4EmptyTitle: 'செயலில் எடுப்பு இல்லை',
    s4EmptyDesc: 'நீங்கள் எடுக்கும் தட்டுகளைத் தேர்ந்தெடுக்க முதலில் அருகிலுள்ள மீட்புகளில் ஒன்றைத் தேர்ந்தெடுக்கவும்.',
    s4FindNearbyBtn: 'அருகிலுள்ள மீட்புகளைப் பார்',
    s5WaitingRider: 'YES எனப் பதிலளிப்பதற்கு முன் தன்னார்வலர் எடுப்பை உறுதிசெய்ய காத்திருக்கிறது.',
    s5OpenNearbyFeed: 'தன்னார்வலர் பட்டியலைத் திற',
    s5QuickReplyPrefix: '1-தட்டு பதில்:',
    s5VerifiedBanner: 'சரிபார்க்கப்பட்ட தாக்கம் திறக்கப்பட்டது (புகைப்படங்கள் இல்லை)',
    s5ReroutedNearer: 'அருகிலுள்ள மையத்திற்கு மாற்றப்பட்டது',
    guideHideBtn: 'வழிகாட்டியை மறை',
    guideNextBtn: 'அடுத்து',
    guideRoleSummary: 'சுருக்கம்',
    guideDonorHome: '4 எளிய படிகளில் உணவைப் பகிர கீழே உள்ள பொத்தானைத் தட்டவும்.',
    guideDonorTrackEmpty: 'இன்னும் உணவு பதிவிடப்படவில்லை. தொடங்க கீழே உள்ள "உணவு பதிவிடு" என்பதைத் தட்டவும்.',
    guideDonorTrackLive: 'உங்கள் உணவு நேரலையில் உள்ளது! தன்னார்வலராக எடுக்க கீழே தட்டவும்.',
    guideDonorTrackNextVolunteer: 'தன்னார்வலராக மாறு',
    guideDonorTrackNextPost: 'உணவு பதிவிடு',
    guideDonorMessages: 'சமையலறைகளிலிருந்து வந்த நன்றிச் செய்திகளை இங்கே படியுங்கள்.',
    guideDonorStep1Ready: 'புகைப்படம் சேமிக்கப்பட்டது! கீழே "விவரங்களுக்குச் செல்" என்பதைத் தட்டவும்.',
    guideDonorStep1Prompt: 'புகைப்படம் எடுக்கவும் (அல்லது குரல் குறிப்பு), பிறகு "விவரங்களுக்குச் செல்" என்பதைத் தட்டவும்.',
    guideDonorStep1Hint: 'கேமரா இல்லையா? கீழே உள்ள 1-தட்டு மாதிரிகளில் ஒன்றைத் தட்டவும்.',
    guideDonorStep2: 'உணவு வகை, பெயர், தட்டுகள் மற்றும் நேரத்தைச் சரிபார்த்து "அடுத்து: பாதுகாப்பு சோதனை" என்பதைத் தட்டவும்.',
    guideDonorStep3: 'ஹலால் நிலை மற்றும் ஒவ்வாமைகளைத் தேர்ந்தெடுத்து "புத்துணர்ச்சி நேரத்தைப் பார்" என்பதைத் தட்டவும்.',
    guideDonorStep4: 'பாதுகாப்பான எடுப்பு நேரத்தைச் சரிபார்த்து "நேரத்தை வெளியிடு" என்பதைத் தட்டவும்.',
    guideVolHomeClaim: 'செயலில் உள்ள முன்பதிவு உள்ளது. கீழே "எடுப்பு விவரத்திற்குச் செல்" என்பதைத் தட்டவும்.',
    guideVolHomeTransit: 'உணவு உங்கள் ஸ்கூட்டரில் உள்ளது. முடிக்க "சமையலறை SMS" திறக்கவும்.',
    guideVolHomeDefault: 'அருகிலுள்ள உணவை மீட்க கீழே "அருகிலுள்ள மீட்புகளைப் பார்" என்பதைத் தட்டவும்.',
    guideVolFeedClaim: 'நீங்கள் ஏற்கனவே ஒரு முன்பதிவை வைத்துள்ளீர்கள். கீழே "எடுப்பு விவரத்திற்குச் செல்" தட்டவும்.',
    guideVolFeedTransit: 'உணவு உங்கள் ஸ்கூட்டரில் உள்ளது. கீழே "சமையலறை SMS" திறக்கவும்.',
    guideVolFeedDefault: 'கீழே ஒரு உணவுப் பதிவைத் தேர்ந்தெடுத்து "10 நிமிடத்திற்கு முன்பதிவு" தட்டவும்.',
    guideS3Empty: 'எந்த முன்பதிவும் இல்லை. ஒன்றைத் தேர்ந்தெடுக்க "மீட்புகளைப் பார்" தட்டவும்.',
    guideS3Brief: 'எடுப்பு விவரம் & பாதுகாப்பு சோதனைகளைப் பார்த்து "எடுப்பு இடத்தை அடைந்தேன்" தட்டவும்.',
    guideS4Empty: 'எந்த எடுப்பும் தேர்ந்தெடுக்கப்படவில்லை. முதலில் "அருகிலுள்ள மீட்புகளைப் பார்" தட்டவும்.',
    guideS4Delivered: 'வழங்கல் உறுதிப்படுத்தப்பட்டது! கீழே "தாக்கத்தைப் பார்" தட்டவும்.',
    guideS4ConfirmedPrefix: 'எடுப்பு உறுதிப்படுத்தப்பட்டது! வருகையை உறுதிசெய்ய கீழே சமையலறை SMS திறக்கவும்:',
    guideS4Step1Ready: 'புகைப்படம் சேமிக்கப்பட்டது! கீழே "அடுத்து: நிலை சோதனை" தட்டவும்.',
    guideS4Step1Prompt: 'மூடப்பட்ட தட்டுகளின் புகைப்படம் எடுக்கவும் (அல்லது "தவிர்த்து நிலையைச் சரிபார்" தட்டவும்).',
    guideS4Step2: 'பெட்டிகள் மூடப்பட்டதையும் வெப்பத்தையும் உறுதிசெய்து "அடுத்து: QR / PIN ஒப்படைப்பு" தட்டவும்.',
    guideS4Step3: 'QR குறியீட்டைக் காட்டவும் அல்லது 4-இலக்க PIN உள்ளிட்டு "ஒப்படைப்பை உறுதி செய்" தட்டவும்.',
    guideKitchenHomeConfirmed: 'இன்றைய உணவுகள் ஏற்கனவே உறுதிப்படுத்தப்பட்டன! விவரங்களுக்கு SMS திறக்கவும்.',
    guideKitchenHomeDefault: 'உணவு வருகையை உறுதிப்படுத்த கீழே "SMS செய்திகளைத் திற" தட்டவும்.',
    guideKitchenSmsConfirmed: 'உறுதிப்படுத்தப்பட்டது! சரிபார்க்கப்பட்ட தாக்கத்தைப் பார்க்க கீழே தட்டவும்.',
    guideKitchenSmsWaiting: 'இன்னும் தன்னார்வலர் உணவை எடுக்கவில்லை. முதலில் தன்னார்வலர் பட்டியலைத் திறக்கவும்.',
    guideKitchenSmsReady: 'செய்தியைப் படியுங்கள் அல்லது கேளுங்கள், பிறகு கீழே "1-தட்டு பதில்" தட்டவும்.',
    guideSummaryVerified: 'முடிந்தது! சரிபார்க்கப்பட்ட உணவுகள் மற்றும் சமையலறை நன்றி குறிப்பு இங்கே உள்ளது.',
    guideSummaryPending: 'சமையலறையின் YES பதிலுக்குக் காத்திருக்கிறது. கீழே "சமையலறை SMS திற" தட்டவும்.',
  },
};
