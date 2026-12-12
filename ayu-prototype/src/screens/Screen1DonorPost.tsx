import React, { useEffect, useRef, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Camera,
  CameraOff,
  Check,
  CheckCircle2,
  Clock,
  DoorOpen,
  KeyRound,
  Loader2,
  MessageSquareText,
  Mic,
  Minus,
  PackageCheck,
  Plus,
  PlusCircle,
  QrCode,
  Scissors,
  ShieldCheck,
  Square,
  Truck,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useAyuStore } from '../context/AyuStore';
import {
  type AllergenTag,
  type FoodCategory,
  type HalalStatus,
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
    shortenDonorDraftWindow,
    publishDonorListing,
    cancelDonorListing,
    setDonorTab,
    setRole,
    setScreen,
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

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const [generateWarning, setGenerateWarning] = useState<string | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [voiceElapsedSeconds, setVoiceElapsedSeconds] = useState(0);
  const [pendingInferredPhoto, setPendingInferredPhoto] = useState<ReturnType<
    typeof inferFromFilename
  > | null>(null);
  const [expandedQrId, setExpandedQrId] = useState<string | null>(null);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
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

  const freshness = calculateFreshnessWindow({
    category: draft.category,
    storage: draft.storage,
    elapsedMinutes: draft.elapsedMinutes,
    shortenedMinutes: draft.shortenedMinutes,
    clockOffsetMinutes: state.clockOffsetMinutes,
  });

  const bandStyles =
    freshness.band === 'safe'
      ? {
        bg: 'bg-safe-soft',
        border: 'border-safe/25',
        text: 'text-safe',
        bar: 'bg-safe',
        label: 'Safe window',
      }
      : freshness.band === 'warn'
        ? {
          bg: 'bg-warn-soft',
          border: 'border-warn/35',
          text: 'text-warn',
          bar: 'bg-warn',
          label: 'Urgent (<60m)',
        }
        : {
          bg: 'bg-danger-soft',
          border: 'border-danger/35',
          text: 'text-danger',
          bar: 'bg-danger',
          label: freshness.isExpired ? 'Closed (0m)' : 'Critical (<20m)',
        };

  const halalDone = draft.halalStatus !== 'unconfirmed' || draft.halalCertified;
  const canPublish =
    draft.freshnessGenerated && !freshness.isExpired && halalDone && draft.allergensConfirmed;

  const handleGenerateDescription = () => {
    if (isGeneratingDescription) return;
    if (!draft.photoCaptured && !draft.voiceTranscript) {
      setGenerateWarning('Please capture a tray photo or record a voice note first.');
      return;
    }
    setGenerateWarning(null);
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
          : `${draft.trayCount} covered trays of ${targetStorage === 'hot' ? 'hot ' : ''
          }${targetVariety} (${targetTitle}), held since ${draft.heldWarmSince}.`);

      const voiceExtra = draft.voiceTranscript?.trim();
      const finalDescription = voiceExtra
        ? `${baseLine} Voice details: ${voiceExtra}`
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
    }, 3000);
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
        setIsCameraOpen(true);
        return;
      } catch {
        // Fall back to native file/camera picker when camera permission is unavailable
      }
    }
    photoInputRef.current?.click();
  };

  const handleCaptureFromCamera = () => {
    const video = videoRef.current;
    if (!video) return;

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

    setGenerateWarning(null);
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
      setGenerateWarning(null);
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

      setGenerateWarning(null);
      updateDonorDraft({
        voiceTranscript: spoken || recordedFallback,
        voiceAudioName: null,
      });
      return;
    }

    // Start unlimited voice recording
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
    const current = draft.allergenTags?.length ? draft.allergenTags : (['unknown'] as AllergenTag[]);
    let next: AllergenTag[];

    if (tag === 'unknown' || tag === 'none') {
      next = [tag];
    } else {
      const specific = current.filter((x) => x !== 'none' && x !== 'unknown');
      const toggled = specific.includes(tag)
        ? specific.filter((x) => x !== tag)
        : [...specific, tag];
      // Deselecting all specific allergens falls back to Unknown (caution) so allergens are never blank
      next = toggled.length > 0 ? toggled : ['unknown'];
    }

    updateDonorDraft({
      allergenTags: next,
      allergensConfirmed: true,
    });
  };

  const storages: { id: StorageType; label: string; name: string; temp: string }[] = [
    {
      id: 'hot',
      label: t.storHot,
      name: t.storHot.replace(/\s*\([^)]*\)/, ''),
      temp: '>60°C',
    },
    {
      id: 'ambient',
      label: t.storAmbient,
      name: t.storAmbient.replace(/\s*\([^)]*\)/, ''),
      temp: '~29°C',
    },
    {
      id: 'chilled',
      label: t.storChilled,
      name: t.storChilled.replace(/\s*\([^)]*\)/, ''),
      temp: '<5°C',
    },
  ];

  const cookedIntervals = getDynamicCookedTimeIntervals(state.clockOffsetMinutes);
  const activeCookedInterval =
    cookedIntervals.find((item) => item.id === draft.cookedBucketId) ?? cookedIntervals[2];

  const donorListings = state.listings.filter((l) => l.isPrimaryDonor);

  const scrollViewportToTop = () => {
    const scrollParent = containerRef.current?.closest('main');
    if (scrollParent) {
      scrollParent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePublish = () => {
    const ok = publishDonorListing();
    if (ok) {
      setExpandedQrId(null);
      window.requestAnimationFrame(scrollViewportToTop);
    }
  };

  // TAB 2: PACKETS PROGRESS VIEW (Track all published surplus packs)
  if (state.donorTab === 'track') {
    return (
      <div ref={containerRef} className="p-4 space-y-4 pb-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-semibold text-ink leading-tight">My Surplus Packets</h1>
            <p className="text-xs text-ink-muted mt-0.5">{t.s1Subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDonorTab('post');
              window.requestAnimationFrame(scrollViewportToTop);
            }}
            className="min-h-[38px] px-3 rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            New pack
          </button>
        </div>

        {donorListings.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-3">
            <div className="w-11 h-11 rounded-full bg-safe-soft text-safe flex items-center justify-center mx-auto">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-ink">No active surplus packets yet</p>
              <p className="text-xs text-ink-muted leading-relaxed">
                Snap a tray photo on the Post tab to publish a Freshness Window and track rider
                pickup here.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDonorTab('post')}
              className="w-full min-h-[48px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Post Surplus Pack
            </button>
          </div>
        ) : (
          <div className="space-y-4">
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
                    bg: 'bg-safe-soft border-safe/30',
                    badge: 'bg-safe text-white',
                    badgeText: 'Delivered & Verified',
                    headline: 'Meals arrived safely at kitchen',
                    subline: `Confirmed by ${hubInfo.hub.contactName} (${hubInfo.hub.hubName}).`,
                  }
                  : status === 'picked_up'
                    ? {
                      bg: 'bg-safe-soft border-safe/30',
                      badge: 'bg-safe text-white',
                      badgeText: 'Picked Up · En Route',
                      headline: `${state.volunteer.name} is delivering to ${hubInfo.hub.area}`,
                      subline: `Handoff verified via ${listing.handoffMethod?.toUpperCase() ?? 'QR'
                        }. Awaiting kitchen SMS reply.`,
                    }
                    : status === 'claimed'
                      ? {
                        bg: 'bg-safe-soft border-safe/35',
                        badge: 'bg-safe text-white',
                        badgeText: 'Rider Confirmed',
                        headline: `${state.volunteer.name} (Scooter) is on the way`,
                        subline: `ETA ~8 mins to ${listing.pickupGate}. Keep trays sealed and ready.`,
                      }
                      : status === 'expired'
                        ? {
                          bg: 'bg-danger-soft border-danger/35',
                          badge: 'bg-danger text-white',
                          badgeText: 'Window Closed',
                          headline: 'Freshness window reached 0m',
                          subline: 'Auto-closed to protect recipient food safety.',
                        }
                        : {
                          bg: 'bg-safe-soft border-safe/30',
                          badge: 'bg-safe text-white',
                          badgeText: 'Window Live',
                          headline: 'Notifying nearby scooter riders',
                          subline:
                            'Live in Moratuwa–Nugegoda corridor. Expected pickup within 10–15 mins.',
                        };

              const timelineSteps = [
                { id: 1, label: 'Published', detail: `${listing.weightKg} kg · ~${listing.estimatedMeals} meals` },
                {
                  id: 2,
                  label: 'Rider Claimed',
                  detail: stepIndex >= 2 ? `${state.volunteer.name} · Scooter` : 'Matching rider...',
                },
                {
                  id: 3,
                  label: 'QR / PIN Handoff',
                  detail: stepIndex >= 3 ? 'Responsibility transferred' : `PIN ${listing.backupPin} ready`,
                },
                {
                  id: 4,
                  label: 'Safe Arrival Proof',
                  detail:
                    stepIndex >= 4
                      ? `${listing.confirmedMeals ?? listing.estimatedMeals} meals verified`
                      : hubInfo.hub.hubName,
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
                <article
                  key={listing.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden space-y-0"
                >
                  {/* Batch Status Header */}
                  <div className={`p-3.5 border-b space-y-2 ${statusConfig.bg}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${statusConfig.badge}`}>
                          {statusConfig.badgeText}
                        </span>
                        {donorListings.length > 1 && (
                          <span className="text-[11px] font-medium text-ink-muted countdown">
                            Pack #{donorListings.length - batchIdx}
                          </span>
                        )}
                      </div>
                      {status !== 'delivered' && (
                        <span className="text-xs font-bold text-ink countdown flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-safe" />
                          {liveFreshness.isExpired
                            ? '0m left'
                            : `${formatMinutesToClock(liveFreshness.remainingMinutes)} left`}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-sm font-semibold text-ink leading-snug">
                        {statusConfig.headline}
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5 leading-snug">
                        {statusConfig.subline}
                      </p>
                    </div>

                    {status !== 'delivered' && (
                      <div className="w-full h-1.5 rounded-full bg-white/85 overflow-hidden border border-black/10">
                        <div
                          className={`h-full transition-[width] duration-300 ${liveFreshness.band === 'safe'
                              ? 'bg-safe'
                              : liveFreshness.band === 'warn'
                                ? 'bg-warn'
                                : 'bg-danger'
                            }`}
                          style={{ width: `${liveFreshness.percentRemaining}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Batch Body */}
                  <div className="p-3.5 space-y-3">
                    {/* Dish & Door Summary */}
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-ink">
                        {listing.title} · <span className="countdown">{listing.weightKg} kg</span>
                      </p>
                      <p className="text-[11px] text-ink-muted flex items-start gap-1.5">
                        <DoorOpen className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{listing.pickupGate}</span>
                      </p>
                    </div>

                    {/* 4-Step Live Progress */}
                    <div className="space-y-2 pt-1 border-t border-slate-100">
                      {timelineSteps.map((step) => {
                        const done = step.id <= stepIndex;
                        const current = step.id === stepIndex && status !== 'delivered';
                        return (
                          <div key={step.id} className="flex items-start gap-2.5">
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-semibold ${done
                                  ? 'bg-safe text-white'
                                  : 'bg-slate-100 border border-slate-200 text-ink-muted'
                                }`}
                            >
                              {done ? <Check className="w-3 h-3" /> : step.id}
                            </span>
                            <div className="min-w-0 flex-1 flex items-baseline justify-between gap-2">
                              <span
                                className={`text-xs ${current
                                    ? 'font-semibold text-safe'
                                    : done
                                      ? 'font-medium text-ink'
                                      : 'text-ink-muted'
                                  }`}
                              >
                                {step.label}
                              </span>
                              <span className="text-[11px] text-ink-muted truncate">
                                {step.detail}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Delivered Safety Record */}
                    {status === 'delivered' && (
                      <div className="p-3 rounded-xl bg-safe-soft/70 border border-safe/20 space-y-2">
                        <div className="grid grid-cols-3 gap-1.5 text-center">
                          <div>
                            <p className="text-sm font-bold text-ink countdown">
                              {listing.confirmedMeals ?? listing.estimatedMeals}
                            </p>
                            <p className="text-[10px] text-ink-muted">Meals</p>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-ink countdown">
                              {listing.weightKg} kg
                            </p>
                            <p className="text-[10px] text-ink-muted">Rescued</p>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-safe countdown">
                              {listing.minutesBeforeCloseAtDelivery ?? 22}m
                            </p>
                            <p className="text-[10px] text-ink-muted">To spare</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDonorTab('messages')}
                          className="w-full min-h-[36px] rounded-lg bg-white border border-safe/25 text-xs font-semibold text-safe cursor-pointer"
                        >
                          View Kitchen SMS Proof →
                        </button>
                      </div>
                    )}

                    {/* Pickup PIN + Expandable QR (While Open or Claimed) */}
                    {(status === 'open' || status === 'claimed') && (
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <KeyRound className="w-4 h-4 text-safe shrink-0" />
                            <div>
                              <p className="text-[10px] text-ink-muted">Backup PIN</p>
                              <p className="text-sm font-bold text-ink countdown tracking-wider">
                                {listing.backupPin}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedQrId(qrOpen ? null : listing.id)}
                            className="min-h-[36px] px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-ink inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            {qrOpen ? 'Hide QR' : 'Show QR'}
                          </button>
                        </div>

                        {qrOpen && (
                          <div className="flex flex-col items-center gap-1.5 py-2">
                            <div className="p-2 bg-white rounded-xl border border-slate-200">
                              <QRCodeSVG value={qrPayload} size={128} level="M" />
                            </div>
                            <p className="text-[11px] text-ink-muted text-center">
                              Show QR or PIN {listing.backupPin} to {state.volunteer.name} at pickup
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      {status === 'open' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setRole('volunteer')}
                            className="flex-1 min-h-[44px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Truck className="w-3.5 h-3.5" />
                            Volunteer Feed
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => cancelDonorListing(listing.id)}
                            className="min-h-[44px] px-3 rounded-xl bg-white hover:bg-danger-soft border border-slate-200 text-xs font-semibold text-danger transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      )}

                      {status === 'claimed' && (
                        <button
                          type="button"
                          onClick={() => setScreen(4)}
                          className="w-full min-h-[44px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          Proceed to Trust-Chain Handoff
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {status === 'picked_up' && (
                        <button
                          type="button"
                          onClick={() => setRole('kitchen')}
                          className="w-full min-h-[44px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          View Kitchen SMS Confirmation
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // TAB 3: KITCHEN SMS & ARRIVAL RECEIPTS VIEW
  if (state.donorTab === 'messages') {
    const deliveredBatches = donorListings.filter((l) => l.status === 'delivered');

    return (
      <div ref={containerRef} className="p-4 space-y-4 pb-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-semibold text-ink leading-tight">
              Kitchen SMS &amp; Receipts
            </h1>
            <p className="text-xs text-ink-muted mt-0.5">
              Dignity-safe arrival confirmations (no recipient photos)
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted bg-white border border-slate-200 px-2 py-1 rounded-lg">
            <CameraOff className="w-3 h-3" />
            Text only
          </span>
        </div>

        {/* Verified Kitchen Notes from Delivered Batches */}
        {deliveredBatches.length > 0 && (
          <section className="space-y-2.5">
            <h2 className="text-xs font-semibold text-ink">Verified Arrival Notes</h2>
            {deliveredBatches.map((item) => {
              const hubInfo = selectActiveRecipientHub(
                item.minutesBeforeCloseAtDelivery ?? 22
              );
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3.5 border border-safe/30 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-safe flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {item.confirmedMeals ?? item.estimatedMeals} meals confirmed
                    </span>
                    <span className="text-[11px] text-ink-muted countdown">
                      {item.weightKg} kg · {item.minutesBeforeCloseAtDelivery ?? 22}m to spare
                    </span>
                  </div>
                  <p className="text-xs text-ink leading-relaxed">
                    "{item.kitchenNote ?? 'Warm trays arrived safely on time. Thank you!'}"
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    — {hubInfo.hub.contactName}, {hubInfo.hub.hubName}
                  </p>
                </div>
              );
            })}
          </section>
        )}

        {/* Live Partner Kitchen SMS Thread Preview */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <MessageSquareText className="w-4 h-4 text-safe" />
              Partner Kitchen SMS Feed
            </span>
            <span className="text-[11px] text-ink-muted countdown">
              {state.kitchenMessages.length} msg
              {state.kitchenMessages.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="space-y-2">
            {state.kitchenMessages.map((msg) => {
              const fromKitchen = msg.sender === 'fathima';
              return (
                <div
                  key={msg.id}
                  className={`p-2.5 rounded-xl border text-xs space-y-1 ${fromKitchen
                      ? 'bg-safe-soft/80 border-safe/25'
                      : 'bg-slate-50 border-slate-200'
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-ink">
                      {fromKitchen ? 'Fathima (Partner Kitchen)' : 'AYU Corridor Bot'}
                    </span>
                    <span className="text-[10px] text-ink-muted countdown">{msg.time}</span>
                  </div>
                  {msg.tag && (
                    <span className="inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-ink-muted">
                      {msg.tag}
                    </span>
                  )}
                  <p className="text-xs text-ink leading-relaxed">{msg.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Jump to Fathima's Interactive SMS Screen to Test Confirming */}
        <button
          type="button"
          onClick={() => setRole('kitchen')}
          className="w-full min-h-[48px] rounded-2xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          Open Partner Kitchen SMS Simulator (Screen 5)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // TAB 1: QUICK POST FORM (Upload food details)
  return (
    <div ref={containerRef} className="p-4 space-y-4 pb-6">
      {/* Quiet Screen Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-base font-semibold text-ink leading-tight">{t.s1Title}</h1>
          <p className="text-xs text-ink-muted mt-0.5">{t.s1Subtitle}</p>
        </div>
        <span className="text-xs font-medium text-ink-muted countdown bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
          {donorListings.length > 0 ? `Pack #${donorListings.length + 1}` : 'PIN 4821'}
        </span>
      </div>

      {/* 1. Live Camera Capture + WhatsApp-Style Circular Mic */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 space-y-2.5">
        <input
          ref={photoInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handlePhotoFileChange}
          className="hidden"
        />

        {isCameraOpen ? (
          <div className="rounded-xl overflow-hidden bg-slate-900 relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-48 object-cover"
            />
            <div className="p-2.5 bg-slate-900/90 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={stopCameraStream}
                className="min-h-[40px] px-3 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCaptureFromCamera}
                className="min-h-[40px] px-4 rounded-lg bg-safe hover:bg-emerald-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Capture photo
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {/* Left: Camera Viewfinder */}
            <button
              type="button"
              onClick={handleOpenCamera}
              className={`flex-1 min-h-[104px] rounded-xl border transition-colors relative overflow-hidden flex flex-col items-center justify-center p-2.5 text-center cursor-pointer ${draft.photoCaptured
                  ? 'border-safe/40 bg-safe-soft/50'
                  : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                }`}
            >
              {draft.photoDataUrl ? (
                <>
                  <img
                    src={draft.photoDataUrl}
                    alt="Captured surplus food tray"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="relative z-10 mt-auto w-full flex items-center justify-between gap-1 bg-slate-900/75 text-white px-2 py-1 rounded-lg text-[11px] font-medium">
                    <span className="truncate">AI-4 scanned</span>
                    <span className="shrink-0 underline">{t.s1ChangePhoto}</span>
                  </div>
                </>
              ) : draft.photoCaptured ? (
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-9 h-9 rounded-full bg-safe text-white flex items-center justify-center">
                    <UtensilsCrossed className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-ink leading-tight">
                    {draft.photoLabel}
                  </span>
                  <span className="text-[11px] font-medium text-safe underline">
                    {t.s1ChangePhoto}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 text-ink flex items-center justify-center">
                    <Camera className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-ink leading-snug">
                    {t.s1SnapPhoto}
                  </span>
                </div>
              )}
            </button>

            {/* Right: Clean WhatsApp-Style Circular Mic Button (Unlimited Duration) */}
            <div className="shrink-0 flex flex-col items-center justify-center gap-1.5 px-1">
              <button
                type="button"
                onClick={handleToggleVoiceRecord}
                aria-label={isRecordingVoice ? 'Stop voice recording' : 'Record voice details'}
                className={`w-14 h-14 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${isRecordingVoice
                    ? 'bg-danger text-white ring-4 ring-danger/20'
                    : 'bg-safe hover:bg-emerald-900 text-white'
                  }`}
              >
                {isRecordingVoice ? (
                  <Square className="w-5 h-5 fill-current" />
                ) : (
                  <Mic className="w-6 h-6" />
                )}
              </button>
              {isRecordingVoice && (
                <span className="text-[11px] font-semibold text-danger countdown">
                  {formatSecondsToMMSS(voiceElapsedSeconds)}
                </span>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 2. Editable Description, Category & Variety */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 space-y-3">
        {/* Editable Description (On-Demand Generate Button + 3s AI Generation State) */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <label htmlFor="donor-desc" className="block text-xs font-medium text-ink-muted">
              {t.s1DescriptionLabel}
            </label>
            {draft.description && !isGeneratingDescription && (
              <button
                type="button"
                onClick={handleGenerateDescription}
                className="text-[11px] font-semibold text-safe hover:underline cursor-pointer"
              >
                Regenerate
              </button>
            )}
          </div>

          {isGeneratingDescription ? (
            <div className="w-full min-h-[68px] rounded-xl border border-safe/30 bg-safe-soft/60 px-3 py-2.5 flex items-center gap-2.5">
              <Loader2 className="w-4 h-4 text-safe animate-spin shrink-0" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-safe">
                  Generating food description...
                </p>
                <p className="text-[11px] text-ink-muted">
                  AI-4 is reading your{' '}
                  {draft.photoCaptured && draft.voiceTranscript
                    ? 'photo and voice note'
                    : draft.voiceTranscript
                      ? 'voice note'
                      : 'tray photo'}
                </p>
              </div>
            </div>
          ) : !draft.description ? (
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleGenerateDescription}
                className="w-full min-h-[48px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-semibold px-3 py-2.5 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Generate description</span>
                {(draft.photoCaptured || draft.voiceTranscript) && (
                  <span className="text-[11px] font-medium text-emerald-200">
                    (
                    {draft.photoCaptured && draft.voiceTranscript
                      ? 'Photo + Voice'
                      : draft.photoCaptured
                        ? 'Photo ready'
                        : 'Voice ready'}
                    )
                  </span>
                )}
              </button>
              {generateWarning && (
                <p
                  role="alert"
                  className="text-xs font-medium text-warn bg-warn-soft/80 border border-warn/30 rounded-lg px-2.5 py-1.5"
                >
                  {generateWarning}
                </p>
              )}
            </div>
          ) : (
            <textarea
              id="donor-desc"
              rows={2}
              value={draft.description}
              onChange={(e) => updateDonorDraft({ description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-safe focus:outline-none px-3 py-2 text-xs text-ink leading-relaxed resize-none"
            />
          )}
        </div>

        {/* Trays Stepper + Computed kg/Meals */}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="leading-tight space-y-0.5">
            <p className="text-xs font-semibold text-ink countdown">~{draft.weightKg} kg</p>
            <p className="text-xs font-medium text-ink-muted countdown">~{draft.estimatedMeals} meals</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleTrayStep(-1)}
              disabled={draft.trayCount <= 1}
              aria-label="Decrease trays"
              className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-ink disabled:opacity-40 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold text-ink countdown min-w-[54px] text-center">
              {draft.trayCount} {draft.trayCount === 1 ? 'tray' : 'trays'}
            </span>
            <button
              type="button"
              onClick={() => handleTrayStep(1)}
              disabled={draft.trayCount >= 4}
              aria-label="Increase trays"
              className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-ink disabled:opacity-40 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Storage Condition & Cooked Time */}
        <div className="space-y-2">
          <span className="block text-xs font-medium text-ink-muted">{t.s1StorageTemp}</span>
          <div className="grid grid-cols-3 gap-1.5">
            {storages.map((stor) => {
              const active = draft.storage === stor.id;
              return (
                <button
                  key={stor.id}
                  type="button"
                  onClick={() => updateDonorDraft({ storage: stor.id })}
                  className={`min-h-[48px] px-1.5 py-1.5 rounded-xl border transition-colors flex flex-col items-center justify-center leading-tight cursor-pointer ${active
                      ? 'bg-ink text-white border-ink font-semibold'
                      : 'bg-slate-50 text-ink border-slate-200 hover:bg-slate-100 font-medium'
                    }`}
                >
                  <span className="text-xs">{stor.name}</span>
                  <span
                    className={`text-[11px] mt-0.5 countdown ${active ? 'text-slate-300' : 'text-ink-muted'
                      }`}
                  >
                    {stor.temp}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-ink-muted">{t.s1CookedTimeLabel}</span>
          <div className="grid grid-cols-2 gap-1.5">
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
                  className={`min-h-[42px] px-2.5 py-1.5 rounded-xl border text-xs font-medium countdown transition-colors cursor-pointer ${active
                      ? timeOpt.isConservativeEdge
                        ? 'bg-warn text-white border-warn font-semibold'
                        : 'bg-ink text-white border-ink font-semibold'
                      : 'bg-white text-ink border-slate-200 hover:bg-slate-50'
                    }`}
                >
                  {timeOpt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Required Donor Check (Mutually Consistent 2-Row Layout) */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">{t.s1RequiredCheckTitle}</span>
          <span className="text-[11px] font-medium text-ink-muted">{t.s1AiNeverGuesses}</span>
        </div>

        {/* Row 1: Dietary / Kitchen Status (Mutually Exclusive 2-Option Segmented Toggle) */}
        <div className="space-y-1">
          <span className="block text-[11px] font-medium text-ink-muted">Dietary / Kitchen</span>
          <div
            role="radiogroup"
            aria-label="Dietary or kitchen status"
            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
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
                  className={`min-h-[42px] px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${active
                      ? 'bg-white text-safe font-semibold shadow-xs ring-1 ring-safe/25'
                      : 'text-ink-muted hover:text-ink font-medium'
                    }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {opt.saved && (
                    <span
                      className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full shrink-0 ${active
                          ? 'bg-safe-soft text-safe'
                          : 'bg-slate-200/80 text-ink-muted'
                        }`}
                    >
                      Saved
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Allergens (Compact Multi-Select Chips with Safe 'Unknown' Default) */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-medium text-ink-muted">Allergens</span>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'unknown', label: t.s1UnknownOpt },
                { id: 'none', label: t.s1NoAllergensOpt },
                { id: 'dairy_coconut', label: t.s1DairyCoconutOpt },
                { id: 'nuts', label: 'Nuts' },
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
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-full border text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${active
                      ? isUnknown
                        ? 'bg-warn-soft border-warn text-warn font-semibold'
                        : 'bg-safe-soft border-safe text-safe font-semibold'
                      : 'bg-slate-50 border-slate-200 text-ink hover:bg-slate-100 font-medium'
                    }`}
                >
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AI-1 Freshness Window Card (Empty Template -> Populated via Generate Description) */}
      {isGeneratingDescription ? (
        <section className="rounded-2xl p-3.5 border border-safe/30 bg-safe-soft/50 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold flex items-center gap-1.5 text-safe">
              <Clock className="w-4 h-4" />
              {t.s1FreshnessWindow}
            </span>
            <span className="text-[11px] font-medium text-safe">Calculating...</span>
          </div>
          <div className="flex items-center gap-2.5 py-2">
            <Loader2 className="w-4 h-4 text-safe animate-spin shrink-0" />
            <p className="text-xs text-ink-muted">
              Estimating safe window from food type, storage &amp; cooked time...
            </p>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/85 overflow-hidden border border-black/10" />
          <p className="text-[11px] font-medium text-ink-muted flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-safe shrink-0" />
            {t.s1AiGuardrailNote}
          </p>
        </section>
      ) : !draft.freshnessGenerated ? (
        <section className="rounded-2xl p-3.5 border border-dashed border-slate-300 bg-white space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold flex items-center gap-1.5 text-ink-muted">
              <Clock className="w-4 h-4" />
              {t.s1FreshnessWindow}
            </span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-ink-muted">
              Waiting
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold countdown text-slate-300">-- safe</div>
            <span className="text-xs font-medium text-slate-400 countdown">--% left</span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200" />

          <p className="text-xs text-ink-muted">
            Capture a photo / voice note and tap <strong>Generate description</strong> above to
            calculate the safe freshness window.
          </p>

          <div className="flex items-center gap-2 opacity-50 pointer-events-none">
            <div className="flex-1 min-h-[48px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-ink-muted text-xs font-semibold flex items-center justify-center gap-1.5">
              <Scissors className="w-4 h-4 shrink-0" />
              <span>{t.s1ShortenBtn}</span>
            </div>
            <div className="min-h-[48px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-ink-muted text-xs font-semibold flex items-center justify-center countdown">
              {t.s1Shorten15Btn}
            </div>
          </div>

          <p className="text-[11px] font-medium text-ink-muted flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-safe shrink-0" />
            {t.s1AiGuardrailNote}
          </p>
        </section>
      ) : (
        <section className={`rounded-2xl p-3.5 border ${bandStyles.bg} ${bandStyles.border} space-y-2.5`}>
          <div className="flex items-center justify-between gap-2">
            <span className={`text-xs font-semibold flex items-center gap-1.5 ${bandStyles.text}`}>
              <Clock className="w-4 h-4" />
              {t.s1FreshnessWindow}
            </span>
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full text-white ${bandStyles.bar}`}>
              {bandStyles.label}
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <div className={`text-2xl font-bold countdown ${bandStyles.text}`}>
              {freshness.isExpired ? '0m' : `${formatMinutesToClock(freshness.remainingMinutes)} safe`}
            </div>
            <span className="text-xs font-medium text-ink-muted countdown">
              {freshness.percentRemaining}% left
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2.5 rounded-full bg-white/85 overflow-hidden border border-black/10">
            <div
              className={`h-full transition-[width,background-color] duration-300 ${bandStyles.bar}`}
              style={{ width: `${freshness.percentRemaining}%` }}
            />
          </div>

          <p className="text-xs text-ink-muted">
            Cooked {activeCookedInterval.label} · {storages.find((s) => s.id === draft.storage)?.label} ·{' '}
            {freshness.ruleSummary}
          </p>

          {/* Reduce-Only Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shortenDonorDraftWindow(30)}
              disabled={freshness.isExpired}
              className="flex-1 min-h-[48px] px-3 py-2 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 border border-slate-300 text-ink text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Scissors className="w-4 h-4 text-warn shrink-0" />
              <span>{t.s1ShortenBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => shortenDonorDraftWindow(15)}
              disabled={freshness.isExpired}
              className="min-h-[48px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-50 border border-slate-300 text-ink text-xs font-semibold countdown transition-colors cursor-pointer"
            >
              {t.s1Shorten15Btn}
            </button>
          </div>

          <p className="text-[11px] font-medium text-ink-muted flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-safe shrink-0" />
            {t.s1AiGuardrailNote}
          </p>
        </section>
      )}

      {/* 5. Primary Publish CTA or Safety Block */}
      {draft.freshnessGenerated && freshness.isExpired ? (
        <div className="p-3.5 rounded-2xl bg-danger text-white flex items-start gap-2.5">
          <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold">{t.s1BlockedExpired}</p>
            <p className="text-[11px] text-red-100 mt-0.5 leading-relaxed">
              Expired batches cannot be published. Adjust cooked time above if freshly prepared, or
              reset demo.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          {!canPublish && (
            <p className="text-xs font-medium text-warn text-center">
              {!draft.freshnessGenerated
                ? 'Capture a photo, generate the Freshness Window, and confirm Halal & Allergens to publish'
                : t.s1UnlockHint}
            </p>
          )}
          <button
            type="button"
            onClick={handlePublish}
            disabled={!canPublish}
            className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 disabled:bg-slate-300 disabled:text-slate-600 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5" />
            {t.s1PublishCta}
          </button>
        </div>
      )}
    </div>
  );
};
