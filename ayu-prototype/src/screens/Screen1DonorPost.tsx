import React, { useEffect, useRef, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Award,
  Camera,
  CameraOff,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  DoorOpen,
  Flame,
  KeyRound,
  MessageSquareText,
  Mic,
  Minus,
  PackageCheck,
  Plus,
  PlusCircle,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Square,
  Sun,
  Truck,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  FoodTrayIllustration,
  SafetyShieldIllustration,
  SunClockIllustration,
} from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { StepProgress } from '../components/StepProgress';
import { useAyuStore } from '../context/AyuStore';
import {
  type AllergenTag,
  CATEGORY_VARIETIES,
  type DonorCapturePreset,
  type FoodCategory,
  type HalalStatus,
  PRIMARY_DONOR_PRESETS,
  type StorageType,
} from '../data/corridorData';
import { I18N } from '../data/i18n';
import {
  calculateFreshnessWindow,
  formatMinutesToClock,
  formatSecondsToMMSS,
  getDynamicCookedTimeIntervals,
  selectActiveRecipientHub,
} from '../engine/aiRules';

function inferFromFilename(name: string): {
  category: FoodCategory;
  variety: string;
  title: string;
  storage: StorageType;
  description: string;
} {
  const lower = name.toLowerCase();
  if (/(bun|bread|paan|bakery|pastry|cake|roll|short)/.test(lower)) {
    return {
      category: 'dry_bakery',
      variety: 'Roast Paan & Buns',
      title: 'Roast Paan & Soft Tea Buns',
      storage: 'ambient',
      description:
        '3 sealed boxes of same-day roast paan and bakery buns, clean and ready for pickup.',
    };
  }
  if (/(sambol|hopper|milk|curd|kiribath|dairy)/.test(lower)) {
    return {
      category: 'dairy_sambol',
      variety: 'Pol Sambol & Hoppers',
      title: 'String Hoppers & Pol Sambol',
      storage: 'ambient',
      description:
        '3 covered trays of string hoppers with fresh coconut pol sambol, kept covered.',
    };
  }
  if (/(red|rathu|kakulu)/.test(lower)) {
    return {
      category: 'cooked_rice_curry',
      variety: 'Rathu Kakulu',
      title: 'Rathu Kakulu Rice & Curry',
      storage: 'hot',
      description:
        '3 covered trays of hot Rathu Kakulu rice with dhal & chicken curry, packed at closing.',
    };
  }
  return {
    category: 'cooked_rice_curry',
    variety: 'Samba',
    title: 'Samba Rice & Dhal/Chicken Curry',
    storage: 'hot',
    description:
      '3 covered trays of hot Samba rice with dhal & chicken curry, packed at closing.',
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: (ev: {
    results: ArrayLike<{ isFinal?: boolean; 0: { transcript: string } }>;
  }) => void;
  start: () => void;
  stop: () => void;
}

export const Screen1DonorPost: React.FC = () => {
  const {
    state,
    updateDonorDraft,
    setDonorDraftWindow,
    setListingPickupWindow,
    publishDonorListing,
    cancelDonorListing,
    setDonorTab,
    setKitchenTab,
    setRole,
    setScreen,
    toggleGuideMode,
  } = useAyuStore();

  const t = I18N[state.lang];
  const draft = state.donorDraft;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const voiceTimerRef = useRef<number | null>(null);
  const genTimerRef = useRef<number | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const capturedSpeechRef = useRef<string>('');

  const [step, setStep] = useState<number>(1);
  const [highestStepReached, setHighestStepReached] = useState<number>(1);
  const [prevShortened, setPrevShortened] = useState<number>(draft.shortenedMinutes);
  if (draft.shortenedMinutes !== prevShortened) {
    setPrevShortened(draft.shortenedMinutes);
    if (draft.shortenedMinutes > 0 && draft.freshnessGenerated && state.donorTab === 'post') {
      setStep(4);
      setHighestStepReached(4);
    }
  }
  const [prevFreshnessGenerated, setPrevFreshnessGenerated] = useState<boolean>(
    draft.freshnessGenerated
  );
  if (draft.freshnessGenerated !== prevFreshnessGenerated) {
    setPrevFreshnessGenerated(draft.freshnessGenerated);
    if (!draft.freshnessGenerated && !draft.photoCaptured && !draft.voiceTranscript) {
      setStep(1);
      setHighestStepReached(1);
    }
  }
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const [stepWarning, setStepWarning] = useState<string | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceElapsedSeconds, setVoiceElapsedSeconds] = useState(0);
  const [pendingInferredPhoto, setPendingInferredPhoto] = useState<ReturnType<
    typeof inferFromFilename
  > | null>(null);
  const [expandedPacketId, setExpandedPacketId] = useState<string | null>(null);
  const [expandedQrId, setExpandedQrId] = useState<string | null>(null);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
    setIsCameraReady(false);
  };

  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) window.clearInterval(voiceTimerRef.current);
      if (genTimerRef.current) window.clearTimeout(genTimerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  useEffect(() => {
    if (isCameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {
        // ignore autoplay rejections
      });
    }
  }, [isCameraOpen]);

  const scrollViewportToTop = () => {
    const scrollParent = containerRef.current?.closest('main');
    if (scrollParent) {
      scrollParent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToStep = (nextStep: number) => {
    setStepWarning(null);
    setStep(nextStep);
    setHighestStepReached((prev) => Math.max(prev, nextStep));
    window.requestAnimationFrame(scrollViewportToTop);
  };

  const freshness = calculateFreshnessWindow({
    category: draft.category,
    storage: draft.storage,
    elapsedMinutes: draft.elapsedMinutes,
    shortenedMinutes: draft.shortenedMinutes,
    clockOffsetMinutes: state.clockOffsetMinutes,
    baseRemainingOverride: draft.baseRemainingOverride,
  });

  const bandStyles =
    freshness.band === 'safe'
      ? {
          bg: 'bg-hs-green-soft',
          accent: 'bg-hs-teal',
          badgeBg: 'bg-hs-teal text-white',
          text: 'text-hs-teal',
          label: 'Safe window',
        }
      : freshness.band === 'warn'
      ? {
          bg: 'bg-hs-yellow-soft',
          accent: 'bg-hs-coral',
          badgeBg: 'bg-hs-coral text-white',
          text: 'text-warn',
          label: 'Urgent (<60m)',
        }
      : {
          bg: 'bg-hs-peach-soft',
          accent: 'bg-danger',
          badgeBg: 'bg-danger text-white',
          text: 'text-danger',
          label: freshness.isExpired ? 'Closed (0m)' : 'Critical (<20m)',
        };

  const halalDone = draft.halalStatus !== 'unconfirmed' || draft.halalCertified;
  const canPublish =
    draft.freshnessGenerated && !freshness.isExpired && halalDone && draft.allergensConfirmed;

  const runAiGeneration = (advanceToStep2: boolean) => {
    if (isGeneratingDescription) return;
    if (!draft.photoCaptured && !draft.voiceTranscript) {
      setStepWarning('Snap a tray photo, record a voice note, or tap a quick sample below.');
      return;
    }
    setStepWarning(null);
    if (genTimerRef.current) window.clearTimeout(genTimerRef.current);

    setIsGeneratingDescription(true);
    genTimerRef.current = window.setTimeout(() => {
      const inferred = pendingInferredPhoto;
      const targetCategory = inferred?.category ?? draft.category;
      const targetVariety = inferred?.variety ?? draft.variety;
      const targetTitle = inferred?.title ?? draft.title;
      const targetStorage = inferred?.storage ?? draft.storage;

      const baseLine =
        inferred?.description ??
        (state.lang === 'si'
          ? `${draft.trayCount} තැටි — ${targetVariety} බත් සහ ව්‍යංජන, ${draft.heldWarmSince} සිට උණුසුම්ව පියන් වසා තබා ඇත.`
          : `${draft.trayCount} covered trays of ${
              targetStorage === 'hot' ? 'hot ' : ''
            }${targetVariety} (${targetTitle}), held since ${draft.heldWarmSince}.`);

      const voiceExtra = draft.voiceTranscript?.trim();
      const finalDescription =
        voiceExtra && !baseLine.includes(voiceExtra)
          ? `${baseLine} Note: ${voiceExtra}`
          : baseLine;

      updateDonorDraft({
        category: targetCategory,
        variety: targetVariety,
        title: targetTitle,
        storage: targetStorage,
        description: finalDescription,
        freshnessGenerated: true,
        shortenedMinutes: 0,
      });
      setIsGeneratingDescription(false);
      if (advanceToStep2) {
        goToStep(2);
      }
    }, 1200);
  };

  const handleApplySamplePreset = (preset: DonorCapturePreset) => {
    setStepWarning(null);
    setPendingInferredPhoto({
      category: preset.category,
      variety: preset.variety,
      title: preset.title,
      storage: preset.storage,
      description: preset.description,
    });
    updateDonorDraft({
      activePresetId: preset.id,
      photoCaptured: true,
      photoDataUrl: null,
      photoLabel: preset.shortLabel,
      voiceTranscript: preset.transcript ?? null,
      category: preset.category,
      variety: preset.variety,
      title: preset.title,
      storage: preset.storage,
      trayCount: preset.trayCount,
      weightKg: preset.weightKg,
      estimatedMeals: preset.estimatedMeals,
      elapsedMinutes: preset.elapsedMinutes,
      heldWarmSince: preset.heldWarmSince,
      description: preset.description,
      freshnessGenerated: true,
      shortenedMinutes: 0,
    });
  };

  const handleOpenCamera = async () => {
    if (isCameraOpen) return;
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
        streamRef.current = stream;
        setIsCameraReady(false);
        setIsCameraOpen(true);
        return;
      } catch {
        // Fall back to file/camera picker
      }
    }
    photoInputRef.current?.click();
  };

  const handleCaptureFromCamera = () => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || video.videoWidth === 0) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCameraStream();

    setPendingInferredPhoto({
      category: 'cooked_rice_curry',
      variety: 'Samba',
      title: 'Samba Rice & Dhal/Chicken Curry',
      storage: 'hot',
      description:
        '3 covered trays of hot Samba rice with dhal & chicken curry, freshly packed at closing.',
    });

    setStepWarning(null);
    updateDonorDraft({
      photoCaptured: true,
      photoDataUrl: dataUrl,
      photoLabel: 'Captured tray photo',
      activePresetId: null,
    });
  };

  const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : null;
      setPendingInferredPhoto(inferFromFilename(file.name));
      setStepWarning(null);
      updateDonorDraft({
        photoCaptured: true,
        photoDataUrl: dataUrl,
        photoLabel: file.name,
        activePresetId: null,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleToggleVoiceRecord = () => {
    if (isRecordingVoice) {
      if (voiceTimerRef.current) {
        window.clearInterval(voiceTimerRef.current);
        voiceTimerRef.current = null;
      }
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
      setIsRecordingVoice(false);

      const spoken = capturedSpeechRef.current.trim();
      const recordedFallback =
        state.lang === 'si'
          ? 'පියන් වසා ඇති තැටි, සම්බා බත් සහ පරිප්පු කුකුළු මස්.'
          : 'Packed warm with separate sealed gravy lids, ready for pickup.';

      setStepWarning(null);
      updateDonorDraft({
        voiceTranscript: spoken || recordedFallback,
        voiceAudioName: null,
      });
      return;
    }

    capturedSpeechRef.current = '';
    setVoiceElapsedSeconds(0);
    setIsRecordingVoice(true);

    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = state.lang === 'si' ? 'si-LK' : state.lang === 'ta' ? 'ta-LK' : 'en-US';
        rec.continuous = true;
        rec.interimResults = false;
        rec.onresult = (ev) => {
          const parts: string[] = [];
          for (let i = 0; i < ev.results.length; i += 1) {
            const text = ev.results[i]?.[0]?.transcript;
            if (text) parts.push(text.trim());
          }
          if (parts.length > 0) {
            capturedSpeechRef.current = parts.join(' ');
          }
        };
        rec.start();
        recognitionRef.current = rec;
      } catch {
        recognitionRef.current = null;
      }
    }

    voiceTimerRef.current = window.setInterval(() => {
      setVoiceElapsedSeconds((prev) => prev + 1);
    }, 1000);
  };

  const handleTrayStep = (delta: number) => {
    const nextTrays = Math.min(4, Math.max(1, draft.trayCount + delta));
    const nextKg = Number((nextTrays * 3.05).toFixed(1));
    const nextMeals = Math.round(nextTrays * 7.3);
    const updatedDesc = draft.description.replace(
      /^\d+\s+(covered\s+)?(trays|boxes)/i,
      `${nextTrays} $1$2`
    );
    updateDonorDraft({
      trayCount: nextTrays,
      weightKg: nextKg,
      estimatedMeals: nextMeals,
      description: updatedDesc,
    });
  };

  const handleHalalSelect = (status: HalalStatus) => {
    updateDonorDraft({
      halalStatus: status,
      halalCertified: status === 'halal',
    });
  };

  const handleToggleAllergen = (tag: AllergenTag) => {
    const current = draft.allergenTags?.length
      ? draft.allergenTags
      : (['unknown'] as AllergenTag[]);
    let next: AllergenTag[];

    if (tag === 'unknown' || tag === 'none') {
      next = [tag];
    } else {
      const specific = current.filter((x) => x !== 'none' && x !== 'unknown');
      const toggled = specific.includes(tag)
        ? specific.filter((x) => x !== tag)
        : [...specific, tag];
      next = toggled.length > 0 ? toggled : ['unknown'];
    }

    updateDonorDraft({
      allergenTags: next,
      allergensConfirmed: true,
    });
  };

  const storages: {
    id: StorageType;
    name: string;
    temp: string;
    icon: React.ReactNode;
    activeBg: string;
  }[] = [
    {
      id: 'hot',
      name: t.storHot.replace(/\s*\([^)]*\)/, ''),
      temp: '>60°C',
      icon: <Flame className="w-5 h-5" />,
      activeBg: 'bg-hs-coral text-white',
    },
    {
      id: 'ambient',
      name: t.storAmbient.replace(/\s*\([^)]*\)/, ''),
      temp: '~29°C',
      icon: <Sun className="w-5 h-5" />,
      activeBg: 'bg-hs-yellow text-hs-teal',
    },
    {
      id: 'chilled',
      name: t.storChilled.replace(/\s*\([^)]*\)/, ''),
      temp: '<5°C',
      icon: <Snowflake className="w-5 h-5" />,
      activeBg: 'bg-hs-teal text-white',
    },
  ];

  const cookedIntervals = getDynamicCookedTimeIntervals(state.clockOffsetMinutes);
  const activeCookedInterval =
    cookedIntervals.find((item) => item.id === draft.cookedBucketId) ?? cookedIntervals[2];

  const donorListings = state.listings.filter((l) => l.isPrimaryDonor);

  const handleClearPhoto = () => {
    setPendingInferredPhoto(null);
    updateDonorDraft({
      photoCaptured: false,
      photoDataUrl: null,
      photoLabel: null,
      activePresetId: null,
    });
  };

  const handlePublish = () => {
    const ok = publishDonorListing();
    if (ok) {
      setStep(1);
      setHighestStepReached(1);
      setExpandedQrId(null);
      window.requestAnimationFrame(scrollViewportToTop);
    }
  };

  // =========================================================================
  // TAB 0: FRIENDLY DONOR HOME PAGE (Simple overview for first-time users)
  // =========================================================================
  if (state.donorTab === 'home') {
    const activeCount = donorListings.filter(
      (l) => l.status === 'open' || l.status === 'claimed' || l.status === 'picked_up'
    ).length;
    const deliveredCount = donorListings.filter((l) => l.status === 'delivered').length;
    const totalSharedMeals =
      142 +
      donorListings
        .filter((l) => l.status === 'delivered')
        .reduce((sum, l) => sum + (l.confirmedMeals ?? l.estimatedMeals), 0);

    return (
      <div ref={containerRef} className="px-4 pt-1 pb-7 space-y-4 animate-hs-in">
        {state.guideMode && (
          <StepGuideCard
            roleLabel={t.roleDonor}
            step={1}
            totalSteps={1}
            instruction={t.guideDonorHome}
            onShowAll={toggleGuideMode}
          />
        )}

        {/* Warm Welcome Hero */}
        <section className="rounded-3xl p-5 bg-hs-yellow-soft flex items-center gap-3.5">
          <FoodTrayIllustration className="w-20 h-20 shrink-0 animate-hs-float" />
          <div className="space-y-1 min-w-0">
            <h1 className="text-xl font-black text-hs-teal leading-tight">{t.dHomeHi}</h1>
            <p className="text-xs font-semibold text-hs-charcoal/85 leading-relaxed">
              {t.dHomeDesc}
            </p>
          </div>
        </section>

        {/* Primary Action Card: Share Surplus Food */}
        <section className="hs-card p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-hs-peach-soft text-hs-coral">
              {t.dHomeBadge}
            </span>
            <span className="text-[11px] font-bold text-hs-muted truncate">Nugegoda</span>
          </div>
          <div>
            <h2 className="text-lg font-black text-hs-teal leading-snug">
              {t.dHomeCtaTitle}
            </h2>
            <p className="text-xs text-hs-muted mt-1 leading-relaxed">
              {t.dHomeCtaDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setHighestStepReached(1);
              setDonorTab('post');
              window.requestAnimationFrame(scrollViewportToTop);
            }}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <PlusCircle className="w-5 h-5" />
            {t.dHomeCtaBtn}
          </button>
        </section>

        {/* AI-3 Gentle Surplus Forecast (Simulated AI with honest limit) */}
        <section className="rounded-3xl p-4 bg-hs-lavender space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-hs-teal">
              <Sparkles className="w-4 h-4 text-hs-lavender-dark" />
              {t.dHomeForecastTitle}
            </span>
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/80 text-hs-lavender-dark shrink-0">
              {t.dHomeForecastTag}
            </span>
          </div>
          <p className="text-xs font-semibold text-hs-charcoal leading-relaxed">
            {t.dHomeForecastBody}
          </p>
          <p className="text-[11px] font-medium text-hs-muted flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-hs-teal shrink-0" />
            {t.dHomeForecastLimit}
          </p>
        </section>

        {/* Tonight's Packets Quick Link */}
        <button
          type="button"
          onClick={() => setDonorTab('track')}
          className="w-full hs-card-sm p-4 flex items-center justify-between gap-3 text-left hover:bg-white/80 transition active:scale-[0.99] cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-hs-green-soft text-hs-teal flex items-center justify-center shrink-0">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-hs-teal leading-tight">
                {donorListings.length === 0
                  ? t.dHomeNoPacks
                  : `${donorListings.length} ${t.dHomePacksTonight}`}
              </p>
              <p className="text-xs font-medium text-hs-muted mt-0.5 truncate">
                {activeCount > 0 || deliveredCount > 0 ? t.s1PacketsHint : t.dHomeTrackHint}
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-hs-coral shrink-0" />
        </button>

        {/* Verified Safe Donor Record (Donor Gamification) */}
        <section className="rounded-3xl p-4 bg-hs-green-soft flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-hs-teal text-hs-yellow flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-hs-teal">{t.dHomeBadgeTitle}</p>
              <p className="text-[11px] font-semibold text-hs-charcoal/80 countdown">
                {totalSharedMeals} {t.dHomeBadgeSub}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDonorTab('messages')}
            className="shrink-0 px-3 py-1.5 rounded-full bg-white text-hs-teal text-[11px] font-extrabold shadow-xs cursor-pointer"
          >
            {t.navReceipts}
          </button>
        </section>
      </div>
    );
  }

  // =========================================================================
  // TAB 2: BRIEF & EXPANDABLE PACKETS TRACKING VIEW
  // =========================================================================
  if (state.donorTab === 'track') {
    return (
      <div ref={containerRef} className="px-4 pt-2 pb-7 space-y-4 animate-hs-in">
        {state.guideMode && (
          <StepGuideCard
            roleLabel={t.roleDonor}
            step={1}
            totalSteps={1}
            instruction={
              donorListings.length === 0 ? t.guideDonorTrackEmpty : t.guideDonorTrackLive
            }
            nextLabel={
              donorListings.length > 0
                ? t.guideDonorTrackNextVolunteer
                : t.guideDonorTrackNextPost
            }
            onNext={() => {
              if (donorListings.length > 0) {
                setRole('volunteer');
                setScreen(2);
              } else {
                setStep(1);
                setHighestStepReached(1);
                setDonorTab('post');
              }
            }}
            onShowAll={toggleGuideMode}
          />
        )}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-extrabold text-hs-teal leading-tight">
              {t.s1PacketsTitle}
            </h1>
            <p className="text-xs font-medium text-hs-muted mt-0.5">
              {donorListings.length > 0 ? t.s1PacketsHint : t.s1Subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setHighestStepReached(1);
              setDonorTab('post');
              window.requestAnimationFrame(scrollViewportToTop);
            }}
            className="min-h-[40px] px-4 rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition active:scale-95 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            {t.s1NewBtn}
          </button>
        </div>

        {donorListings.length === 0 ? (
          <div className="hs-card p-6 text-center space-y-4">
            <FoodTrayIllustration className="w-24 h-24 mx-auto animate-hs-float" />
            <div className="space-y-1.5">
              <h2 className="text-lg font-extrabold text-hs-teal">{t.s1EmptyTitle}</h2>
              <p className="text-xs text-hs-muted leading-relaxed max-w-[260px] mx-auto">
                {t.s1EmptyDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setDonorTab('post');
              }}
              className="w-full min-h-[52px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.98] cursor-pointer"
            >
              <PlusCircle className="w-5 h-5" />
              {t.dHomeCtaBtn}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {donorListings.map((listing, batchIdx) => {
              const liveFreshness = calculateFreshnessWindow({
                category: listing.category,
                storage: listing.storage,
                elapsedMinutes: listing.elapsedMinutes,
                shortenedMinutes: listing.shortenedMinutes,
                clockOffsetMinutes: state.clockOffsetMinutes,
                baseRemainingOverride: listing.baseRemainingOverride,
              });
              const hubInfo = selectActiveRecipientHub(liveFreshness.remainingMinutes);
              const status = listing.status;
              const isExpanded = expandedPacketId === listing.id;

              const stepIndex =
                status === 'delivered'
                  ? 4
                  : status === 'picked_up'
                  ? 3
                  : status === 'claimed'
                  ? 2
                  : 1;

              const statusConfig =
                status === 'delivered'
                  ? {
                      headerBg: 'bg-hs-green-soft',
                      badge: 'bg-hs-teal text-white',
                      badgeText: 'Delivered',
                      headline: 'Meals arrived safely!',
                      subline: `Confirmed by ${hubInfo.hub.contactName} (${hubInfo.hub.hubName}).`,
                    }
                  : status === 'picked_up'
                  ? {
                      headerBg: 'bg-hs-lavender',
                      badge: 'bg-hs-teal text-white',
                      badgeText: 'On the Way',
                      headline: `${state.volunteer.name} is heading to ${hubInfo.hub.area}`,
                      subline: `Verified via ${listing.handoffMethod?.toUpperCase() ?? 'QR'}. Waiting for kitchen SMS.`,
                    }
                  : status === 'claimed'
                  ? {
                      headerBg: 'bg-hs-yellow-soft',
                      badge: 'bg-hs-coral text-white',
                      badgeText: 'Rider Coming',
                      headline: `${state.volunteer.name} is coming to pick up`,
                      subline: `ETA ~8 mins to ${listing.pickupGate}. Keep trays sealed.`,
                    }
                  : status === 'expired'
                  ? {
                      headerBg: 'bg-hs-peach-soft',
                      badge: 'bg-danger text-white',
                      badgeText: 'Closed',
                      headline: 'Freshness window reached 0m',
                      subline: 'Auto-closed to keep recipients safe.',
                    }
                  : {
                      headerBg: 'bg-hs-green-soft',
                      badge: 'bg-hs-teal text-white',
                      badgeText: 'Window Live',
                      headline: 'Looking for a nearby rider',
                      subline: 'Visible in Moratuwa–Nugegoda corridor. Usually picked up in 10–15m.',
                    };

              const timelineSteps = [
                {
                  id: 1,
                  label: 'Published',
                  detail: `${listing.weightKg} kg · ~${listing.estimatedMeals} meals`,
                },
                {
                  id: 2,
                  label: 'Rider Claimed',
                  detail: stepIndex >= 2 ? `${state.volunteer.name} · Scooter` : 'Matching...',
                },
                {
                  id: 3,
                  label: 'QR / PIN Handoff',
                  detail: stepIndex >= 3 ? 'Transferred safely' : `PIN ${listing.backupPin}`,
                },
                {
                  id: 4,
                  label: 'Safe Arrival Proof',
                  detail:
                    stepIndex >= 4
                      ? `${listing.confirmedMeals ?? listing.estimatedMeals} meals verified`
                      : hubInfo.hub.area,
                },
              ];

              const qrPayload = JSON.stringify({
                app: 'AYU-NEXUS-2026',
                id: listing.id,
                donor: listing.donorName,
                kg: listing.weightKg,
                pin: listing.backupPin,
                hub: hubInfo.hub.hubName,
              });

              const qrOpen = expandedQrId === listing.id;

              return (
                <article key={listing.id} className="hs-card overflow-hidden">
                  {/* Brief Always-Visible Summary Header (Tap to Expand) */}
                  <button
                    type="button"
                    onClick={() => setExpandedPacketId(isExpanded ? null : listing.id)}
                    aria-expanded={isExpanded}
                    className={`w-full p-4 text-left space-y-2.5 transition cursor-pointer ${
                      isExpanded ? statusConfig.headerBg : 'bg-white hover:bg-hs-cream-light/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0 ${statusConfig.badge}`}
                        >
                          {statusConfig.badgeText}
                        </span>
                        {donorListings.length > 1 && (
                          <span className="text-[11px] font-bold text-hs-muted countdown">
                            Pack #{donorListings.length - batchIdx}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {status !== 'delivered' && (
                          <span className="text-xs font-extrabold text-hs-teal countdown inline-flex items-center gap-1 bg-hs-cream-light px-2.5 py-0.5 rounded-full">
                            <Clock className="w-3 h-3 text-hs-coral" />
                            {liveFreshness.isExpired
                              ? '0m'
                              : formatMinutesToClock(liveFreshness.remainingMinutes)}
                          </span>
                        )}
                        <span className="w-7 h-7 rounded-full bg-hs-cream-light text-hs-teal flex items-center justify-center">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-sm font-extrabold text-hs-teal leading-snug truncate">
                        {listing.title}
                      </h2>
                      <p className="text-xs font-medium text-hs-muted mt-0.5 countdown">
                        {listing.weightKg} kg · ~{listing.estimatedMeals} meals ·{' '}
                        {statusConfig.headline}
                      </p>
                    </div>

                    {status !== 'delivered' && (
                      <div className="w-full h-1.5 rounded-full bg-hs-cream overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${
                            liveFreshness.band === 'safe'
                              ? 'bg-hs-teal'
                              : liveFreshness.band === 'warn'
                              ? 'bg-hs-coral'
                              : 'bg-danger'
                          }`}
                          style={{ width: `${liveFreshness.percentRemaining}%` }}
                        />
                      </div>
                    )}
                  </button>

                  {/* Expanded Details Body */}
                  {isExpanded && (
                    <div className="p-4 pt-3 space-y-4 border-t border-hs-cream animate-hs-in">
                      <p className="text-xs text-hs-muted flex items-start gap-1.5">
                        <DoorOpen className="w-4 h-4 text-hs-coral shrink-0 mt-0.5" />
                        <span>{listing.pickupGate}</span>
                      </p>

                      {/* 4-Step Progress */}
                      <div className="space-y-2.5 pt-2 border-t border-hs-cream">
                        {timelineSteps.map((s) => {
                          const done = s.id <= stepIndex;
                          const current = s.id === stepIndex && status !== 'delivered';
                          return (
                            <div key={s.id} className="flex items-center gap-3">
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[11px] font-extrabold ${
                                  done
                                    ? 'bg-hs-teal text-white'
                                    : 'bg-hs-cream text-hs-muted'
                                }`}
                              >
                                {done ? <Check className="w-3.5 h-3.5" /> : s.id}
                              </span>
                              <div className="min-w-0 flex-1 flex items-baseline justify-between gap-2">
                                <span
                                  className={`text-xs ${
                                    current
                                      ? 'font-extrabold text-hs-coral'
                                      : done
                                      ? 'font-bold text-hs-teal'
                                      : 'text-hs-muted'
                                  }`}
                                >
                                  {s.label}
                                </span>
                                <span className="text-[11px] font-semibold text-hs-muted truncate">
                                  {s.detail}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Delivered Safety Summary */}
                      {status === 'delivered' && (
                        <div className="p-3.5 rounded-2xl bg-hs-green-soft space-y-3">
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="bg-white rounded-xl py-2 px-1">
                              <p className="text-base font-black text-hs-teal countdown">
                                {listing.confirmedMeals ?? listing.estimatedMeals}
                              </p>
                              <p className="text-[10px] font-bold text-hs-muted">Meals</p>
                            </div>
                            <div className="bg-white rounded-xl py-2 px-1">
                              <p className="text-base font-black text-hs-teal countdown">
                                {listing.weightKg} kg
                              </p>
                              <p className="text-[10px] font-bold text-hs-muted">Rescued</p>
                            </div>
                            <div className="bg-white rounded-xl py-2 px-1">
                              <p className="text-base font-black text-hs-coral countdown">
                                {listing.minutesBeforeCloseAtDelivery ?? 22}m
                              </p>
                              <p className="text-[10px] font-bold text-hs-muted">To spare</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setDonorTab('messages')}
                            className="w-full min-h-[42px] rounded-full bg-white text-hs-teal text-xs font-extrabold shadow-xs hover:bg-hs-cream-light transition cursor-pointer"
                          >
                            View Kitchen Arrival Note →
                          </button>
                        </div>
                      )}

                      {/* Pickup PIN + Expandable QR */}
                      {(status === 'open' || status === 'claimed') && (
                        <div className="space-y-2.5">
                          <div className="p-3 rounded-2xl bg-hs-cream-light flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className="w-9 h-9 rounded-full bg-hs-yellow text-hs-teal flex items-center justify-center shrink-0">
                                <KeyRound className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-hs-muted uppercase">
                                  Backup PIN
                                </p>
                                <p className="text-base font-black text-hs-teal countdown tracking-wider">
                                  {listing.backupPin}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setExpandedQrId(qrOpen ? null : listing.id)}
                              className="min-h-[38px] px-3.5 rounded-full bg-white hover:bg-hs-cream text-hs-teal text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                            >
                              <QrCode className="w-4 h-4 text-hs-coral" />
                              {qrOpen ? 'Hide QR' : 'Show QR'}
                            </button>
                          </div>

                          {qrOpen && (
                            <div className="flex flex-col items-center gap-2 py-3 bg-hs-cream-light rounded-2xl">
                              <div className="p-3 bg-white rounded-2xl shadow-xs">
                                <QRCodeSVG value={qrPayload} size={136} level="M" fgColor="#14532D" />
                              </div>
                              <p className="text-xs font-medium text-hs-muted text-center px-4">
                                Show QR or PIN <strong>{listing.backupPin}</strong> to{' '}
                                {state.volunteer.name} at pickup
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Manual Safe Pickup Window Adjustment (Open / Claimed) */}
                      {(status === 'open' || status === 'claimed') && (
                        <div className="p-3 rounded-xl bg-hs-cream flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-hs-teal">Safe pickup window</p>
                            <p className="text-[11px] text-hs-muted countdown">
                              {liveFreshness.isExpired
                                ? 'Expired (0m)'
                                : `${formatMinutesToClock(liveFreshness.remainingMinutes)} remaining`}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setListingPickupWindow(
                                  listing.id,
                                  Math.max(15, liveFreshness.remainingMinutes - 15)
                                )
                              }
                              disabled={liveFreshness.remainingMinutes <= 15}
                              aria-label="Decrease safe pickup window by 15 minutes"
                              className="w-8 h-8 rounded-full bg-white border border-black/10 hover:bg-black/5 disabled:opacity-40 text-hs-teal flex items-center justify-center transition active:scale-95 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setListingPickupWindow(
                                  listing.id,
                                  Math.min(480, liveFreshness.remainingMinutes + 15)
                                )
                              }
                              disabled={liveFreshness.remainingMinutes >= 480}
                              aria-label="Increase safe pickup window by 15 minutes"
                              className="w-8 h-8 rounded-full bg-white border border-black/10 hover:bg-black/5 disabled:opacity-40 text-hs-teal flex items-center justify-center transition active:scale-95 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-1">
                        {status === 'open' && (
                          <>
                            <button
                              type="button"
                              onClick={() => setScreen(2)}
                              className="flex-1 min-h-[46px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
                            >
                              <Truck className="w-4 h-4" />
                              Volunteer Feed
                              <ArrowRight className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => cancelDonorListing(listing.id)}
                              className="min-h-[46px] px-4 rounded-full bg-hs-peach-soft hover:bg-hs-peach/40 text-danger text-xs font-extrabold transition cursor-pointer"
                            >
                              Cancel
                            </button>
                          </>
                        )}

                        {status === 'claimed' && (
                          <button
                            type="button"
                            onClick={() => setScreen(4)}
                            className="w-full min-h-[46px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
                          >
                            <QrCode className="w-4 h-4" />
                            Go to QR / PIN Handoff
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}

                        {status === 'picked_up' && (
                          <button
                            type="button"
                            onClick={() => setKitchenTab('sms')}
                            className="w-full min-h-[46px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
                          >
                            View Kitchen SMS Confirmation
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // TAB 3: KITCHEN SMS & ARRIVAL RECEIPTS VIEW
  // =========================================================================
  if (state.donorTab === 'messages') {
    const deliveredBatches = donorListings.filter((l) => l.status === 'delivered');

    return (
      <div ref={containerRef} className="px-4 pt-2 pb-7 space-y-5 animate-hs-in">
        {state.guideMode && (
          <StepGuideCard
            roleLabel={t.roleDonor}
            step={1}
            totalSteps={1}
            instruction={t.guideDonorMessages}
            onShowAll={toggleGuideMode}
          />
        )}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-xl font-extrabold text-hs-teal leading-tight">
              {t.s1ReceiptsTitle}
            </h1>
            <p className="text-xs font-medium text-hs-muted mt-0.5">
              {t.s1ReceiptsSub}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-hs-teal bg-hs-lavender px-3 py-1 rounded-full shrink-0">
            <CameraOff className="w-3.5 h-3.5" />
            {t.s1TextOnly}
          </span>
        </div>

        {deliveredBatches.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xs font-extrabold text-hs-muted uppercase tracking-wider">
              {t.s1VerifiedNotes}
            </h2>
            {deliveredBatches.map((item) => {
              const hubInfo = selectActiveRecipientHub(
                item.minutesBeforeCloseAtDelivery ?? 22
              );
              return (
                <div key={item.id} className="hs-card p-4 bg-hs-green-soft space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-hs-coral" />
                      {item.confirmedMeals ?? item.estimatedMeals} meals confirmed
                    </span>
                    <span className="text-[11px] font-bold text-hs-teal/80 countdown bg-white/80 px-2.5 py-0.5 rounded-full">
                      {item.weightKg} kg · {item.minutesBeforeCloseAtDelivery ?? 22}m spare
                    </span>
                  </div>
                  <p className="text-sm font-medium text-hs-teal leading-relaxed">
                    &ldquo;{item.kitchenNote ?? 'Warm trays arrived safely on time. Thank you!'}&rdquo;
                  </p>
                  <p className="text-xs font-bold text-hs-muted">
                    — {hubInfo.hub.contactName}, {hubInfo.hub.hubName}
                  </p>
                </div>
              );
            })}
          </section>
        )}

        <section className="hs-card p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-hs-teal flex items-center gap-2">
              <MessageSquareText className="w-4 h-4 text-hs-coral" />
              Partner Kitchen SMS
            </span>
            <span className="text-[11px] font-bold text-hs-muted bg-hs-cream-light px-2.5 py-0.5 rounded-full countdown">
              {state.kitchenMessages.length} msg{state.kitchenMessages.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="space-y-2.5">
            {state.kitchenMessages.map((msg) => {
              const fromKitchen = msg.sender === 'fathima';
              return (
                <div
                  key={msg.id}
                  className={`p-3.5 rounded-2xl text-xs space-y-1.5 ${
                    fromKitchen ? 'bg-hs-green-soft' : 'bg-hs-cream-light'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-hs-teal">
                      {fromKitchen ? 'Fathima (Partner Kitchen)' : 'AYU Helper'}
                    </span>
                    <span className="text-[10px] font-semibold text-hs-muted countdown">
                      {msg.time}
                    </span>
                  </div>
                  {msg.tag && (
                    <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white text-hs-teal">
                      {msg.tag}
                    </span>
                  )}
                  <p className="text-xs text-hs-charcoal leading-relaxed">{msg.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={() => setKitchenTab('sms')}
          className="w-full min-h-[52px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.98] cursor-pointer"
        >
          {t.s1OpenKitchenSms}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // =========================================================================
  // TAB 1: HEADSPACE-STYLE 4-STEP GUIDED DONOR POST WIZARD
  // =========================================================================
  const maxReachable = Math.max(
    highestStepReached,
    draft.photoCaptured || draft.voiceTranscript ? 2 : 1
  );

  const hasRealPhoto = Boolean(draft.photoDataUrl);

  const donorWizardInstructions: Record<number, { instruction: string; hint?: string }> = {
    1: {
      instruction: hasRealPhoto ? t.guideDonorStep1Ready : t.guideDonorStep1Prompt,
      hint: hasRealPhoto ? undefined : t.guideDonorStep1Hint,
    },
    2: {
      instruction: t.guideDonorStep2,
    },
    3: {
      instruction: t.guideDonorStep3,
    },
    4: {
      instruction: t.guideDonorStep4,
    },
  };

  const foodCategories: { id: FoodCategory; label: string }[] = [
    { id: 'cooked_rice_curry', label: t.catRiceCurry },
    { id: 'dairy_sambol', label: t.catDairySambol },
    { id: 'dry_bakery', label: t.catDryBakery },
  ];

  const handleCategoryChange = (catId: FoodCategory) => {
    const defaultVariety = CATEGORY_VARIETIES[catId][0];
    const nextStorage: StorageType =
      catId === 'cooked_rice_curry' ? 'hot' : catId === 'dry_bakery' ? 'ambient' : draft.storage;
    updateDonorDraft({
      category: catId,
      variety: defaultVariety?.label ?? draft.variety,
      title: defaultVariety?.titlePrefix ?? draft.title,
      storage: nextStorage,
    });
  };

  return (
    <div ref={containerRef} className="px-4 pt-1 pb-7 space-y-5">
      {state.guideMode && (
        <StepGuideCard
          roleLabel={t.roleDonor}
          step={step}
          totalSteps={4}
          instruction={donorWizardInstructions[step]?.instruction ?? ''}
          hint={donorWizardInstructions[step]?.hint}
          onShowAll={toggleGuideMode}
        />
      )}

      {/* Hidden native photo/camera file input */}
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handlePhotoFileChange}
        className="hidden"
      />

      {/* Step-by-Step Progress Bar */}
      <StepProgress
        currentStep={step}
        totalSteps={4}
        stepTitle={[t.stepSnapSpeak, t.stepFoodDetails, t.stepSafetyCheck, t.stepFreshness][step - 1]}
        onBack={() => goToStep(Math.max(1, step - 1))}
        onStepClick={(s) => goToStep(s)}
        maxReachableStep={maxReachable}
      />

      {/* ==================== STEP 1: SNAP OR SPEAK ==================== */}
      {step === 1 && (
        <div key="step-1" className="space-y-4 animate-hs-in">
          {/* Warm Welcome Banner */}
          <div className="flex items-center gap-3 pt-1">
            <FoodTrayIllustration className="w-20 h-20 shrink-0 animate-hs-float" />
            <div className="space-y-1">
              <h1 className="text-xl font-black text-hs-teal leading-tight">
                {t.s1Title}
              </h1>
              <p className="text-xs font-medium text-hs-muted leading-snug">
                {t.s1Subtitle} · Share tonight&apos;s trays in under a minute.
              </p>
            </div>
          </div>

          {/* Camera & Voice Capture Card */}
          <section className="hs-card p-4 space-y-4">
            {isCameraOpen ? (
              <div className="rounded-2xl overflow-hidden bg-hs-teal relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  onLoadedData={() => setIsCameraReady(true)}
                  className="w-full h-52 object-cover"
                />
                <div className="p-3 bg-hs-teal flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={stopCameraStream}
                    className="min-h-[42px] px-4 rounded-full bg-white/15 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCaptureFromCamera}
                    disabled={!isCameraReady}
                    className="min-h-[42px] px-5 rounded-full bg-hs-yellow disabled:opacity-50 text-hs-teal text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    {isCameraReady ? t.s1SnapPhotoBtn : t.s1StartingCamera}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Large Friendly Camera Area */}
                <button
                  type="button"
                  onClick={handleOpenCamera}
                  className={`w-full min-h-[138px] rounded-3xl transition-all relative overflow-hidden flex flex-col items-center justify-center p-4 text-center cursor-pointer active:scale-[0.99] ${
                    draft.photoCaptured
                      ? 'bg-hs-green-soft border-2 border-hs-teal/25'
                      : 'bg-hs-cream-light border-2 border-dashed border-hs-peach hover:bg-hs-peach-soft/60'
                  }`}
                >
                  {draft.photoDataUrl ? (
                    <>
                      <img
                        src={draft.photoDataUrl}
                        alt="Captured surplus food tray"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="relative z-10 mt-auto w-full flex items-center justify-between gap-2 bg-hs-teal/90 backdrop-blur-xs text-white px-3.5 py-2 rounded-full text-xs font-bold">
                        <span className="truncate flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-hs-yellow shrink-0" />
                          {t.s1PhotoReady}
                        </span>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="underline">{t.s1ChangePhoto}</span>
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleClearPhoto();
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.stopPropagation();
                                handleClearPhoto();
                              }
                            }}
                            className="underline text-hs-yellow"
                          >
                            {t.s1RemovePhoto}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : draft.photoCaptured ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-hs-teal text-hs-yellow flex items-center justify-center shadow-xs">
                        <UtensilsCrossed className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-extrabold text-hs-teal leading-tight">
                        {draft.photoLabel}
                      </span>
                      <span className="text-xs font-bold text-hs-coral underline">
                        {t.s1ChangePhoto}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-full bg-white text-hs-coral flex items-center justify-center shadow-sm">
                        <Camera className="w-7 h-7" />
                      </div>
                      <span className="text-sm font-extrabold text-hs-teal">
                        {t.s1SnapPhoto}
                      </span>
                      <span className="text-[11px] font-medium text-hs-muted">
                        {t.s1CameraHint}
                      </span>
                    </div>
                  )}
                </button>

                {/* Friendly Voice Note Pill Card */}
                <div className="p-3 rounded-2xl bg-hs-lavender/70 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1 pl-1">
                    <p className="text-xs font-extrabold text-hs-teal">
                      {isRecordingVoice ? t.s1ListeningVoice : t.s1HoldVoice}
                    </p>
                    <p className="text-[11px] text-hs-muted truncate mt-0.5">
                      {isRecordingVoice
                        ? `${formatSecondsToMMSS(voiceElapsedSeconds)}`
                        : draft.voiceTranscript
                        ? draft.voiceTranscript
                        : t.s1VoiceHint}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleVoiceRecord}
                    aria-label={isRecordingVoice ? 'Stop voice recording' : 'Record voice details'}
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm transition active:scale-95 cursor-pointer ${
                      isRecordingVoice
                        ? 'bg-danger text-white ring-4 ring-danger/25 animate-pulse'
                        : 'bg-hs-coral hover:bg-hs-coral-dark text-white'
                    }`}
                  >
                    {isRecordingVoice ? (
                      <Square className="w-4 h-4 fill-current" />
                    ) : (
                      <Mic className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* 1-Tap Quick Demo Samples (Hidden once a real photo is taken so users don't overwrite it) */}
            {!hasRealPhoto && (
            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-extrabold text-hs-muted uppercase tracking-wider">
                {t.s1SampleLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PRIMARY_DONOR_PRESETS.map((preset) => {
                  const active = draft.activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplySamplePreset(preset)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition active:scale-95 cursor-pointer ${
                        active
                          ? 'bg-hs-teal text-white shadow-xs'
                          : 'bg-hs-cream hover:bg-hs-yellow-soft text-hs-teal'
                      }`}
                    >
                      {preset.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
            )}
          </section>

          {/* AI Breathing Loader or Warning */}
          {isGeneratingDescription && (
            <div className="hs-card p-4 bg-hs-lavender flex items-center gap-3.5 animate-hs-in">
              <div className="w-11 h-11 rounded-full bg-hs-yellow flex items-center justify-center shrink-0 animate-hs-breathe">
                <Sparkles className="w-5 h-5 text-hs-teal" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-hs-teal">Reading your tray...</p>
                <p className="text-xs text-hs-muted">
                  Preparing your dish details &amp; safe time estimate...
                </p>
              </div>
            </div>
          )}

          {stepWarning && (
            <p
              role="alert"
              className="text-xs font-bold text-warn bg-hs-yellow-soft rounded-2xl px-4 py-3 text-center"
            >
              {stepWarning}
            </p>
          )}

          {/* Primary Continue Button */}
          <button
            type="button"
            disabled={isGeneratingDescription}
            onClick={() => {
              if (draft.freshnessGenerated && draft.description) {
                goToStep(2);
              } else {
                runAiGeneration(true);
              }
            }}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark disabled:opacity-60 text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{isGeneratingDescription ? t.btnPreparing : t.btnContinueDetails}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==================== STEP 2: FOOD DETAILS ==================== */}
      {step === 2 && (
        <div key="step-2" className="space-y-4 animate-hs-in">
          <div>
            <h1 className="text-xl font-black text-hs-teal leading-tight">
              {t.s1DetailsTitle}
            </h1>
            <p className="text-xs font-medium text-hs-muted mt-1">
              {t.s1DetailsSub}
            </p>
          </div>

          {/* Food Type & Dish Name (Always editable so camera guess can be fixed) */}
          <section className="hs-card p-4 space-y-3">
            <div className="space-y-2">
              <span className="block text-xs font-extrabold text-hs-teal">{t.s1FoodType}</span>
              <div className="grid grid-cols-3 gap-1.5">
                {foodCategories.map((cat) => {
                  const active = draft.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`min-h-[40px] px-2 py-1.5 rounded-2xl text-[11px] font-extrabold transition active:scale-95 cursor-pointer ${
                        active
                          ? 'bg-hs-teal text-white shadow-xs'
                          : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="donor-title" className="block text-xs font-extrabold text-hs-teal">
                {t.s1DishNameLabel}
              </label>
              <input
                id="donor-title"
                type="text"
                value={draft.title}
                onChange={(e) => updateDonorDraft({ title: e.target.value })}
                className="w-full min-h-[42px] rounded-2xl bg-hs-cream-light focus:bg-white border-2 border-transparent focus:border-hs-teal/30 focus:outline-none px-3.5 text-xs font-bold text-hs-teal transition"
              />
            </div>
          </section>

          {/* AI Auto-Filled Description */}
          <section className="hs-card p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-hs-teal">
                {t.s1DescriptionLabel}
              </span>
              <button
                type="button"
                onClick={() => runAiGeneration(false)}
                className="text-xs font-extrabold text-hs-coral hover:underline cursor-pointer"
              >
                {t.s1Regenerate}
              </button>
            </div>
            <textarea
              id="donor-desc"
              rows={2}
              value={draft.description}
              onChange={(e) => updateDonorDraft({ description: e.target.value })}
              className="w-full rounded-2xl bg-hs-cream-light focus:bg-white border-2 border-transparent focus:border-hs-teal/30 focus:outline-none px-3.5 py-2.5 text-xs font-medium text-hs-charcoal leading-relaxed resize-none transition"
            />
          </section>

          {/* Friendly Trays Stepper */}
          <section className="hs-card p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold text-hs-muted uppercase tracking-wider">
                {t.s1TraysLabel}
              </p>
              <p className="text-base font-black text-hs-teal countdown mt-0.5">
                ~{draft.weightKg} kg · ~{draft.estimatedMeals} meals
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleTrayStep(-1)}
                disabled={draft.trayCount <= 1}
                aria-label="Decrease trays"
                className="w-10 h-10 rounded-full bg-hs-cream hover:bg-hs-yellow-soft text-hs-teal flex items-center justify-center disabled:opacity-35 transition active:scale-90 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-lg font-black text-hs-teal countdown min-w-[28px] text-center">
                {draft.trayCount}
              </span>
              <button
                type="button"
                onClick={() => handleTrayStep(1)}
                disabled={draft.trayCount >= 4}
                aria-label="Increase trays"
                className="w-10 h-10 rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white flex items-center justify-center disabled:opacity-35 transition active:scale-90 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Storage Condition (3 Big Friendly Cards) */}
          <section className="hs-card p-4 space-y-2.5">
            <span className="block text-xs font-extrabold text-hs-teal">{t.s1StorageTemp}</span>
            <div className="grid grid-cols-3 gap-2">
              {storages.map((stor) => {
                const active = draft.storage === stor.id;
                return (
                  <button
                    key={stor.id}
                    type="button"
                    onClick={() => updateDonorDraft({ storage: stor.id })}
                    className={`min-h-[76px] p-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer ${
                      active
                        ? `${stor.activeBg} shadow-sm`
                        : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
                    }`}
                  >
                    {stor.icon}
                    <span className="text-xs font-extrabold leading-tight">{stor.name}</span>
                    <span
                      className={`text-[10px] font-bold countdown ${
                        active ? 'opacity-90' : 'text-hs-muted'
                      }`}
                    >
                      {stor.temp}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Cooked Time (4 Rounded Pills) */}
          <section className="hs-card p-4 space-y-2.5">
            <span className="block text-xs font-extrabold text-hs-teal">
              {t.s1CookedTimeLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {cookedIntervals.map((timeOpt) => {
                const active = activeCookedInterval.id === timeOpt.id;
                return (
                  <button
                    key={timeOpt.id}
                    type="button"
                    onClick={() =>
                      updateDonorDraft({
                        cookedBucketId: timeOpt.id,
                        heldWarmSince: timeOpt.label,
                        elapsedMinutes: timeOpt.elapsedMinutes,
                        shortenedMinutes: 0,
                      })
                    }
                    className={`min-h-[44px] px-3 py-2 rounded-2xl text-xs font-extrabold countdown transition-all active:scale-95 cursor-pointer ${
                      active
                        ? timeOpt.isConservativeEdge
                          ? 'bg-hs-coral text-white shadow-xs'
                          : 'bg-hs-teal text-white shadow-xs'
                        : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
                    }`}
                  >
                    {timeOpt.label}
                  </button>
                );
              })}
            </div>
          </section>

          <button
            type="button"
            onClick={() => goToStep(3)}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.btnNextSafety}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==================== STEP 3: SAFETY CHECK ==================== */}
      {step === 3 && (
        <div key="step-3" className="space-y-4 animate-hs-in">
          <div className="flex items-center gap-3 pt-1">
            <SafetyShieldIllustration className="w-16 h-16 shrink-0" />
            <div className="space-y-0.5">
              <h1 className="text-xl font-black text-hs-teal leading-tight">
                {t.s1RequiredCheckTitle}
              </h1>
              <p className="text-xs font-medium text-hs-muted leading-snug">
                {t.s1SafetySub}
              </p>
            </div>
          </div>

          {/* Dietary / Kitchen Segmented Pill Toggle */}
          <section className="hs-card p-4 space-y-3">
            <span className="block text-xs font-extrabold text-hs-teal">
              {t.s1DietaryLabel}
            </span>
            <div
              role="radiogroup"
              aria-label="Dietary or kitchen status"
              className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-hs-cream-light"
            >
              {(
                [
                  { id: 'halal', label: t.s1HalalOpt, saved: true },
                  { id: 'non_halal', label: t.s1NonHalalOpt, saved: false },
                ] as { id: HalalStatus; label: string; saved: boolean }[]
              ).map((opt) => {
                const active =
                  (draft.halalStatus === 'unconfirmed' ? 'halal' : draft.halalStatus) === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleHalalSelect(opt.id)}
                    className={`min-h-[46px] px-3 py-2 rounded-full text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-hs-teal text-white font-extrabold shadow-xs'
                        : 'text-hs-muted hover:text-hs-teal font-bold'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {opt.saved && (
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                          active
                            ? 'bg-hs-yellow text-hs-teal'
                            : 'bg-hs-cream text-hs-muted'
                        }`}
                      >
                        {t.s1SavedTag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Allergens Multi-Select Friendly Pills */}
          <section className="hs-card p-4 space-y-3">
            <div>
              <span className="block text-xs font-extrabold text-hs-teal">{t.s1AllergensLabel}</span>
              <p className="text-[11px] text-hs-muted mt-0.5">
                {t.s1AllergensHint}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'unknown', label: t.s1UnknownOpt },
                  { id: 'none', label: t.s1NoAllergensOpt },
                  { id: 'dairy_coconut', label: t.s1DairyCoconutOpt },
                  { id: 'nuts', label: t.s1NutsOpt },
                ] as { id: AllergenTag; label: string }[]
              ).map((opt) => {
                const activeTags = draft.allergenTags?.length ? draft.allergenTags : ['unknown'];
                const active = activeTags.includes(opt.id);
                const isUnknown = opt.id === 'unknown';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleToggleAllergen(opt.id)}
                    className={`min-h-[42px] px-3.5 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                      active
                        ? isUnknown
                          ? 'bg-hs-yellow text-hs-teal shadow-xs'
                          : 'bg-hs-teal text-white shadow-xs'
                        : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <button
            type="button"
            onClick={() => {
              if (!draft.freshnessGenerated) {
                updateDonorDraft({ freshnessGenerated: true });
              }
              goToStep(4);
            }}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.btnSeeWindow}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==================== STEP 4: FRESHNESS WINDOW & PUBLISH ==================== */}
      {step === 4 && (
        <div key="step-4" className="space-y-4 animate-hs-in">
          <div className="flex items-center gap-3 pt-1">
            <SunClockIllustration className="w-16 h-16 shrink-0 animate-hs-float" />
            <div>
              <h1 className="text-xl font-black text-hs-teal leading-tight">
                {t.s1ReadyTitle}
              </h1>
              <p className="text-xs font-medium text-hs-muted mt-0.5">
                {t.s1ReadySub}
              </p>
            </div>
          </div>

          {/* Hero Freshness Window Card */}
          <section className={`rounded-3xl p-5 space-y-4 shadow-xs ${bandStyles.bg}`}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-hs-coral" />
                {t.s1FreshnessWindow}
              </span>
              <span
                className={`text-[11px] font-extrabold px-3 py-1 rounded-full ${bandStyles.badgeBg}`}
              >
                {bandStyles.label}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <div className={`text-3xl font-black font-display countdown ${bandStyles.text}`}>
                {freshness.isExpired
                  ? '0m left'
                  : `${formatMinutesToClock(freshness.remainingMinutes)} safe`}
              </div>
              <span className="text-xs font-extrabold text-hs-teal/80 countdown bg-white/75 px-2.5 py-1 rounded-full">
                {freshness.percentRemaining}% left
              </span>
            </div>

            {/* Smooth Rounded Progress Bar */}
            <div className="w-full h-3 rounded-full bg-white/80 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-[width,background-color] duration-300 ${bandStyles.accent}`}
                style={{ width: `${freshness.percentRemaining}%` }}
              />
            </div>

            <p className="text-xs font-semibold text-hs-charcoal/85 leading-relaxed">
              Cooked <strong>{activeCookedInterval.label}</strong> ·{' '}
              {storages.find((s) => s.id === draft.storage)?.name} · {freshness.ruleSummary}
            </p>

            {/* Manual Safe Pickup Window Controls */}
            <div className="pt-2 border-t border-black/10 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-hs-teal">
                  Adjust safe pickup window
                </span>
                {(draft.baseRemainingOverride !== undefined || draft.shortenedMinutes > 0) && (
                  <button
                    type="button"
                    onClick={() => setDonorDraftWindow(null)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-hs-muted hover:text-hs-teal transition cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset to AI
                  </button>
                )}
              </div>

              {/* -15m / Current / +15m Stepper */}
              <div className="flex items-center justify-between gap-2 bg-white rounded-xl p-2 border border-black/10">
                <button
                  type="button"
                  onClick={() => setDonorDraftWindow(Math.max(15, freshness.remainingMinutes - 15))}
                  disabled={freshness.remainingMinutes <= 15}
                  className="min-h-[38px] px-3 rounded-lg bg-hs-cream hover:bg-black/10 disabled:opacity-40 text-hs-teal text-xs font-bold inline-flex items-center gap-1 transition active:scale-95 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                  15m
                </button>
                <span className="text-sm font-extrabold text-hs-teal countdown">
                  {freshness.isExpired ? '0m' : formatMinutesToClock(freshness.remainingMinutes)}
                </span>
                <button
                  type="button"
                  onClick={() => setDonorDraftWindow(Math.min(480, freshness.remainingMinutes + 15))}
                  disabled={freshness.remainingMinutes >= 480}
                  className="min-h-[38px] px-3 rounded-lg bg-hs-cream hover:bg-black/10 disabled:opacity-40 text-hs-teal text-xs font-bold inline-flex items-center gap-1 transition active:scale-95 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  15m
                </button>
              </div>

              {/* Smooth Range Slider */}
              <input
                type="range"
                min={15}
                max={480}
                step={15}
                value={Math.max(15, Math.min(480, freshness.remainingMinutes))}
                onChange={(e) => setDonorDraftWindow(Number(e.target.value))}
                aria-label="Safe pickup time window in minutes"
                className="w-full accent-black cursor-pointer"
              />

              {/* Quick Presets */}
              <div className="grid grid-cols-5 gap-1.5">
                {[60, 120, 180, 240, 360].map((mins) => {
                  const selected = freshness.remainingMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDonorDraftWindow(mins)}
                      className={`py-1.5 rounded-lg text-[11px] font-bold countdown transition cursor-pointer ${
                        selected
                          ? 'bg-black text-white'
                          : 'bg-white text-hs-teal border border-black/10 hover:bg-black/5'
                      }`}
                    >
                      {mins / 60}h
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] font-medium text-hs-muted flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-hs-teal shrink-0" />
              {draft.baseRemainingOverride !== undefined
                ? 'Manual donor window set. You can reset to the AI estimate anytime.'
                : t.s1AiGuardrailNote}
            </p>
          </section>

          {/* Compact Summary Pill */}
          <div className="hs-card-sm p-3.5 flex items-center justify-between gap-2 text-xs">
            <div className="min-w-0">
              <p className="font-extrabold text-hs-teal truncate">{draft.title}</p>
              <p className="text-hs-muted countdown">
                {draft.trayCount} trays · ~{draft.weightKg} kg · ~{draft.estimatedMeals} meals
              </p>
            </div>
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="shrink-0 px-3 py-1.5 rounded-full bg-hs-cream text-hs-teal text-[11px] font-extrabold cursor-pointer"
            >
              {t.s1Edit}
            </button>
          </div>

          {/* Publish CTA or Safety Cutoff Block */}
          {freshness.isExpired ? (
            <div className="p-4 rounded-3xl bg-danger text-white flex items-start gap-3 shadow-sm">
              <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5 text-hs-yellow" />
              <div className="space-y-1">
                <p className="text-sm font-extrabold">{t.s1BlockedExpired}</p>
                <p className="text-xs text-white/90 leading-relaxed">
                  Expired batches cannot be published. Go back to Step 2 if freshly prepared, or
                  reset demo.
                </p>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handlePublish}
              disabled={!canPublish}
              className="w-full min-h-[56px] rounded-full bg-hs-teal hover:bg-hs-teal-dark disabled:opacity-45 text-white font-extrabold text-base shadow-md flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5 text-hs-yellow" />
              {t.s1PublishCta}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
