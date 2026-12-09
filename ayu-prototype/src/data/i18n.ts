export type Lang = 'en' | 'si' | 'ta';

export const LANG_LABELS: Record<Lang, string> = {
  en: 'EN',
  si: 'සිං',
  ta: 'தமி',
};

export interface CopyDict {
  appTagline: string;
  // Screen 1 - Donor
  s1Title: string;
  s1Subtitle: string;
  s1QuickCapture: string;
  s1FoodType: string;
  s1StorageTemp: string;
  s1WeightMeals: string;
  s1FreshnessWindow: string;
  s1ShortenBtn: string;
  s1AiGuardrailNote: string;
  s1HalalCheck: string;
  s1AllergenCheck: string;
  s1PublishCta: string;
  s1PublishedBadge: string;
  s1BlockedExpired: string;
  // Food categories
  catRiceCurry: string;
  catDairySambol: string;
  catDryBakery: string;
  // Storage
  storHot: string;
  storChilled: string;
  storAmbient: string;
  // Screen 2 - Volunteer Feed
  s2Title: string;
  s2MissionLabel: string;
  s2RankedHeader: string;
  s2ClaimBtn: string;
  s2ColdBagBadge: string;
  s2WindowLeft: string;
  // Screen 3 - Soft-Claim
  s3Title: string;
  s3HoldTimerLabel: string;
  s3ReleaseFree: string;
  s3UnlockedBrief: string;
  s3FoodChecksTitle: string;
  s3ArrivedCta: string;
  // Screen 4 - Handoff
  s4Title: string;
  s4TrayPhoto: string;
  s4SealedQ: string;
  s4TempQ: string;
  s4QrPinTitle: string;
  s4CompleteCta: string;
  // Screen 5 - Kitchen SMS
  s5Title: string;
  s5NoAppNote: string;
  s5ReplyPlaceholder: string;
  s5SendBtn: string;
  // Screen 6 - Impact Ledger
  s6Title: string;
  s6StreakLabel: string;
  s6PrivateScore: string;
  s6VerifiedImpact: string;
  // Offline
  offlineBanner: string;
  offlineQueued: string;
  syncNow: string;
}

export const I18N: Record<Lang, CopyDict> = {
  en: {
    appTagline: 'Freshness Window Food Rescue',
    s1Title: 'Post Surplus Window',
    s1Subtitle: 'Nimal · Nugegoda Rice & Curry House',
    s1QuickCapture: '1-Tap AI Capture (Photo / 5s Voice)',
    s1FoodType: 'Food Category',
    s1StorageTemp: 'Storage Condition',
    s1WeightMeals: 'Weight & Meals',
    s1FreshnessWindow: 'AI-1 Freshness Window',
    s1ShortenBtn: 'Not sure? Shorten window (-30m)',
    s1AiGuardrailNote: 'Safety rule: AI can only shorten, never extend a window.',
    s1HalalCheck: 'Donor-confirmed: Halal-certified kitchen & separate utensils',
    s1AllergenCheck: 'Donor-confirmed: Allergens declared (dairy/coconut/nuts checked)',
    s1PublishCta: 'Publish Window',
    s1PublishedBadge: 'Window Live on Corridor Feed',
    s1BlockedExpired: 'Window Closed — Unsafe to Publish (0 min left)',
    catRiceCurry: 'Cooked Rice & Curry',
    catDairySambol: 'Dairy / Coconut Sambol',
    catDryBakery: 'Dry Bakery',
    storHot: 'Hot (>60°C)',
    storChilled: 'Chilled (<5°C)',
    storAmbient: 'Ambient (30°C)',
    s2Title: 'Active Rescue Windows',
    s2MissionLabel: 'Neighbourhood Mission',
    s2RankedHeader: 'AI-2 Top Matches for Scooter',
    s2ClaimBtn: 'Soft-Claim (10m Hold)',
    s2ColdBagBadge: 'Cold/Hot Bag',
    s2WindowLeft: 'left',
    s3Title: 'Soft-Claim Active',
    s3HoldTimerLabel: 'Penalty-free hold timer',
    s3ReleaseFree: 'Release Free',
    s3UnlockedBrief: 'Unlocked Pickup Brief',
    s3FoodChecksTitle: 'Donor 4-Point Food Safety Checks',
    s3ArrivedCta: 'Arrived at Pickup',
    s4Title: 'Trust-Chain Handoff',
    s4TrayPhoto: '15s Tray Photo Capture',
    s4SealedQ: 'Trays Sealed?',
    s4TempQ: 'Safe Temp?',
    s4QrPinTitle: 'Scan QR or Enter 4-Digit Backup PIN',
    s4CompleteCta: 'Confirm Handoff & Dispatch',
    s5Title: 'Partner Kitchen SMS',
    s5NoAppNote: 'Works on basic SMS / WhatsApp — no app install needed',
    s5ReplyPlaceholder: 'Type YES 22 to confirm...',
    s5SendBtn: 'Send',
    s6Title: 'Impact Ledger',
    s6StreakLabel: 'Weekly Rescue Streak',
    s6PrivateScore: 'Private Reliability Score',
    s6VerifiedImpact: 'Dignity-Safe Verified Impact',
    offlineBanner: 'Signal Lost — Offline Mode Active',
    offlineQueued: 'Queued locally for sync',
    syncNow: 'Sync Now',
  },
  si: {
    appTagline: 'නැවුම් කාලසීමා ආහාර ගලවාගැනීම',
    s1Title: 'අතිරික්ත ආහාර පළ කරන්න',
    s1Subtitle: 'නිමල් · නුගේගොඩ බත් සහ ව්‍යංජන නිවස',
    s1QuickCapture: 'එක්-තට්ටු AI ග්‍රහණය (ඡායාරූප / තත්.5 හඬ)',
    s1FoodType: 'ආහාර වර්ගය',
    s1StorageTemp: 'ගබඩා තත්ත්වය',
    s1WeightMeals: 'බර සහ ආහාර වේල්',
    s1FreshnessWindow: 'AI-1 නැවුම් කාලසීමාව',
    s1ShortenBtn: 'සැකයිද? කාලය අඩු කරන්න (-30m)',
    s1AiGuardrailNote: 'ආරක්ෂක නීතිය: AI හට කාලය අඩු කළ හැකි මුත් දිගු කළ නොහැක.',
    s1HalalCheck: 'දායකයා තහවුරු කළ: හලාල් සහතික කළ මුළුතැන්ගෙය',
    s1AllergenCheck: 'දායකයා තහවුරු කළ: අසාත්මිකතා ද්‍රව්‍ය සඳහන් කර ඇත',
    s1PublishCta: 'කාලසීමාව පළ කරන්න',
    s1PublishedBadge: 'කාලසීමාව සජීවීව පළ විය',
    s1BlockedExpired: 'කාලය අවසන් — පළ කිරීම අවහිර කර ඇත (මිනි. 0)',
    catRiceCurry: 'පිසූ බත් සහ ව්‍යංජන',
    catDairySambol: 'කිරි / පොල් සම්බෝල',
    catDryBakery: 'වියළි බේකරි ආහාර',
    storHot: 'උණුසුම් (>60°C)',
    storChilled: 'ශීත කළ (<5°C)',
    storAmbient: 'සාමාන්‍ය (30°C)',
    s2Title: 'සක්‍රීය ගලවාගැනීම්',
    s2MissionLabel: 'ප්‍රදේශයේ ඉලක්කය',
    s2RankedHeader: 'AI-2 ස්කූටරයට සුදුසුම ගැලපීම්',
    s2ClaimBtn: 'තාවකාලිකව වෙන් කරන්න (10m)',
    s2ColdBagBadge: 'තාප බෑගය',
    s2WindowLeft: 'ඉතිරි',
    s3Title: 'තාවකාලික වෙන්කිරීම සක්‍රීයයි',
    s3HoldTimerLabel: 'දඩ රහිත වෙන්කිරීමේ කාලය',
    s3ReleaseFree: 'නිදහස් කරන්න',
    s3UnlockedBrief: 'විවෘත වූ ලබාගැනීමේ විස්තර',
    s3FoodChecksTitle: 'දායකයාගේ ආහාර සුරක්ෂිතතා පරීක්ෂාවන් 4',
    s3ArrivedCta: 'ලබාගැනීමේ ස්ථානයට පැමිණියා',
    s4Title: 'විශ්වාසනීය භාරදීම (QR/PIN)',
    s4TrayPhoto: 'තත්. 15 තැටි ඡායාරූපය',
    s4SealedQ: 'මුද්‍රා තබා ඇත්ද?',
    s4TempQ: 'උෂ්ණත්වය සුදුසුද?',
    s4QrPinTitle: 'QR ස්කෑන් කරන්න හෝ අංක 4 PIN යොදන්න',
    s4CompleteCta: 'භාරදීම තහවුරු කරන්න',
    s5Title: 'මුළුතැන්ගෙයි SMS පණිවිඩ',
    s5NoAppNote: 'සාමාන්‍ය SMS / WhatsApp — යෙදුමක් අවශ්‍ය නැත',
    s5ReplyPlaceholder: 'තහවුරු කිරීමට YES 22 ටයිප් කරන්න...',
    s5SendBtn: 'යවන්න',
    s6Title: 'බලපෑම් ලෙජරය',
    s6StreakLabel: 'සතිපතා ගලවාගැනීමේ රේඛාව',
    s6PrivateScore: 'පුද්ගලික විශ්වසනීයත්ව ලකුණු',
    s6VerifiedImpact: 'ගෞරවාන්විත තහවුරු කළ බලපෑම',
    offlineBanner: 'සංඥා නැත — නොබැඳි ප්‍රකාරය සක්‍රීයයි',
    offlineQueued: 'සමමුහුර්ත කිරීමට සුරැකිණි',
    syncNow: 'දැන් සමමුහුර්ත කරන්න',
  },
  ta: {
    appTagline: 'புத்துணர்ச்சி நேர உணவு மீட்பு',
    s1Title: 'மிகை உணவை பதிவிடவும்',
    s1Subtitle: 'நிமல் · நுகேகொட சாதம் & கறி உணவகம்',
    s1QuickCapture: '1-தட்டு AI பதிவு (புகைப்படம் / 5வி குரல்)',
    s1FoodType: 'உணவு வகை',
    s1StorageTemp: 'சேமிப்பு நிலை',
    s1WeightMeals: 'எடை & உணவுப் பங்குகள்',
    s1FreshnessWindow: 'AI-1 புத்துணர்ச்சி நேரம்',
    s1ShortenBtn: 'சந்தேகமா? நேரத்தைக் குறைக்கவும் (-30m)',
    s1AiGuardrailNote: 'பாதுகாப்பு விதி: AI நேரத்தைக் குறைக்க மட்டுமே முடியும், நீட்டிக்க முடியாது.',
    s1HalalCheck: 'நன்கொடையாளர் உறுதி: ஹலால் சான்றளிக்கப்பட்ட சமையலறை',
    s1AllergenCheck: 'நன்கொடையாளர் உறுதி: ஒவ்வாமை பொருட்கள் சரிபார்க்கப்பட்டன',
    s1PublishCta: 'நேரத்தை வெளியிடு',
    s1PublishedBadge: 'பட்டியலில் நேரலையில் உள்ளது',
    s1BlockedExpired: 'நேரம் முடிந்தது — வெளியிட முடியாது (0 நிமிடம்)',
    catRiceCurry: 'சமைத்த சாதம் & கறி',
    catDairySambol: 'பால் / தேங்காய் சம்பல்',
    catDryBakery: 'உலர் பேக்கரி',
    storHot: 'சூடான (>60°C)',
    storChilled: 'குளிரூட்டப்பட்ட (<5°C)',
    storAmbient: 'அறை வெப்பம் (30°C)',
    s2Title: 'செயலில் உள்ள மீட்புகள்',
    s2MissionLabel: 'அண்டை இலக்கு',
    s2RankedHeader: 'AI-2 ஸ்கூட்டருக்கான சிறந்தவை',
    s2ClaimBtn: 'தற்காலிக முன்பதிவு (10m)',
    s2ColdBagBadge: 'வெப்பப் பை',
    s2WindowLeft: 'மீதம்',
    s3Title: 'தற்காலிக முன்பதிவு செயலில்',
    s3HoldTimerLabel: 'அபராதமில்லா முன்பதிவு நேரம்',
    s3ReleaseFree: 'விடுவிக்கவும்',
    s3UnlockedBrief: 'திறக்கப்பட்ட எடுப்பு விவரம்',
    s3FoodChecksTitle: 'நன்கொடையாளரின் 4 உணவுப் பாதுகாப்பு சோதனைகள்',
    s3ArrivedCta: 'எடுப்பு இடத்தை அடைந்தேன்',
    s4Title: 'நம்பிக்கைச் சங்கிலி ஒப்படைப்பு',
    s4TrayPhoto: '15வி தட்டு புகைப்படம்',
    s4SealedQ: 'மூடப்பட்டுள்ளதா?',
    s4TempQ: 'வெப்பம் பாதுகாப்பானதா?',
    s4QrPinTitle: 'QR ஸ்கேன் அல்லது 4-இலக்க PIN உள்ளிடவும்',
    s4CompleteCta: 'ஒப்படைப்பை உறுதி செய்',
    s5Title: 'சமையலறை SMS செய்திகள்',
    s5NoAppNote: 'சாதாரண SMS / WhatsApp — செயலி தேவையில்லை',
    s5ReplyPlaceholder: 'உறுதிப்படுத்த YES 22 என தட்டச்சு செய்...',
    s5SendBtn: 'அனுப்பு',
    s6Title: 'தாக்கப் பதிவேடு',
    s6StreakLabel: 'வாராந்திர மீட்பு தொடர்ச்சி',
    s6PrivateScore: 'தனிப்பட்ட நம்பகத்தன்மை மதிப்பெண்',
    s6VerifiedImpact: 'கண்ணியமான உறுதிப்படுத்தப்பட்ட தாக்கம்',
    offlineBanner: 'சிக்னல் இல்லை — ஆஃப்லைன் நிலை',
    offlineQueued: 'ஒத்திசைவுக்கு சேமிக்கப்பட்டது',
    syncNow: 'இப்போது ஒத்திசை',
  },
};
