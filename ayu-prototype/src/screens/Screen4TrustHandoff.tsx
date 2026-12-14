import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  KeyRound,
  MessageSquareText,
  Phone,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  Sun,
  Truck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ImpactCelebrationIllustration, SafetyShieldIllustration } from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { StepProgress } from '../components/StepProgress';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import {
  calculateFreshnessWindow,
  formatClockTime,
  formatMinutesToClock,
  getCorridorClockMinutes,
  selectActiveRecipientHub,
} from '../engine/aiRules';

type TempState = 'warm' | 'chilled' | 'ambient';

export const Screen4TrustHandoff: React.FC = () => {
  const { state, completeHandoff, syncOfflineQueueNow, setScreen, toggleGuideMode } =
    useAyuStore();
  const t = I18N[state.lang];

  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeListing =
    state.listings.find((l) => l.id === state.activeClaimId) ||
    state.listings.find((l) => l.id === state.handoffCompletedId) ||
    state.listings.find((l) => l.status === 'picked_up');

  const [handoffStep, setHandoffStep] = useState<number>(1);
  const [prevActiveId, setPrevActiveId] = useState<string | null>(activeListing?.id ?? null);
  const currentActiveId = activeListing?.id ?? null;
  if (currentActiveId !== prevActiveId) {
    setPrevActiveId(currentActiveId);
    setHandoffStep(1);
  }
  const [trayPhotoCaptured, setTrayPhotoCaptured] = useState(
    Boolean(activeListing?.trayPhotoCaptured)
  );
  const [sealedOk, setSealedOk] = useState<boolean>(activeListing?.conditionSealed ?? true);
  const [tempState, setTempState] = useState<TempState>(
    activeListing?.storage === 'chilled'
      ? 'chilled'
      : activeListing?.storage === 'ambient'
      ? 'ambient'
      : 'warm'
  );
  const [method, setMethod] = useState<'qr' | 'pin'>(state.offlineMode ? 'pin' : 'qr');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [showReceiptDetails, setShowReceiptDetails] = useState(false);

  if (!activeListing) {
    return (
      <div className="px-4 pt-3 pb-7 space-y-4 animate-hs-in">
        {state.guideMode && (
          <StepGuideCard
            roleLabel={t.roleRider}
            step={1}
            totalSteps={1}
            instruction={t.guideS4Empty}
            onShowAll={toggleGuideMode}
          />
        )}
        <div className="hs-card p-6 text-center space-y-4">
          <SafetyShieldIllustration className="w-20 h-20 mx-auto" />
          <div className="space-y-1.5">
            <h1 className="text-lg font-black text-hs-teal">{t.s4EmptyTitle}</h1>
            <p className="text-xs text-hs-muted leading-relaxed max-w-[260px] mx-auto">
              {t.s4EmptyDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setScreen(2)}
            className="w-full min-h-[52px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-xs transition active:scale-[0.98] cursor-pointer"
          >
            {t.s4FindNearbyBtn}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const isCompleted =
    state.handoffCompletedId === activeListing.id ||
    activeListing.status === 'picked_up' ||
    activeListing.status === 'delivered';

  const isDelivered = activeListing.status === 'delivered';

  const freshness = calculateFreshnessWindow({
    category: activeListing.category,
    storage: activeListing.storage,
    elapsedMinutes: activeListing.elapsedMinutes,
    shortenedMinutes: activeListing.shortenedMinutes,
    clockOffsetMinutes: state.clockOffsetMinutes,
    baseRemainingOverride: activeListing.baseRemainingOverride,
  });

  const hubRoute = selectActiveRecipientHub(freshness.remainingMinutes);
  const handoffTimeLabel = formatClockTime(getCorridorClockMinutes(state.clockOffsetMinutes));

  const qrPayload = JSON.stringify({
    app: 'AYU-NEXUS-2026',
    id: activeListing.id,
    donor: activeListing.donorName,
    kg: activeListing.weightKg,
    pin: activeListing.backupPin,
    hub: hubRoute.hub.hubName,
  });

  const scrollViewportToTop = () => {
    const scrollParent = containerRef.current?.closest('main');
    if (scrollParent) {
      scrollParent.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goStep = (next: number) => {
    setHandoffStep(next);
    window.requestAnimationFrame(scrollViewportToTop);
  };

  const handleConfirm = () => {
    setPinError(null);
    if (method === 'pin' && pinInput.trim() !== activeListing.backupPin) {
      setPinError(`PIN mismatch. Use donor backup PIN: ${activeListing.backupPin}`);
      return;
    }
    completeHandoff({
      trayPhotoCaptured,
      conditionSealed: sealedOk,
      conditionTempOk: true,
      conditionTempLabel: tempState,
      method,
    });
    window.requestAnimationFrame(scrollViewportToTop);
  };

  // =========================================================================
  // AFTER-HANDOFF VIEW: EN ROUTE / DELIVERY COMPLETED
  // =========================================================================
  if (isCompleted) {
    const bandColor =
      freshness.band === 'safe'
        ? 'bg-hs-teal'
        : freshness.band === 'warn'
        ? 'bg-hs-coral'
        : 'bg-danger';

    return (
      <div ref={containerRef} className="px-4 pt-2 pb-7 space-y-4 animate-hs-in">
        {state.guideMode && (
          <StepGuideCard
            roleLabel={t.roleRider}
            step={1}
            totalSteps={1}
            instruction={
              isDelivered
                ? t.guideS4Delivered
                : `${t.guideS4ConfirmedPrefix} ${hubRoute.hub.contactName}.`
            }
            onShowAll={toggleGuideMode}
          />
        )}

        {/* Header + Sync Pill */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <ImpactCelebrationIllustration className="w-14 h-14 shrink-0 animate-hs-float" />
            <div className="min-w-0">
              <h1 className="text-xl font-black text-hs-teal leading-tight">
                {isDelivered ? t.s4DeliveredTitle : t.s4OnTheWayTitle}
              </h1>
              <p className="text-xs font-semibold text-hs-muted truncate mt-0.5">
                {activeListing.businessName} · {activeListing.weightKg} kg
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full ${
              activeListing.handoffSyncedOffline || state.offlineMode
                ? 'bg-hs-yellow-soft text-hs-teal'
                : 'bg-hs-green-soft text-hs-teal'
            }`}
          >
            {activeListing.handoffSyncedOffline || state.offlineMode ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-hs-coral" />
                Offline
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-hs-teal" />
                {t.s4Synced}
              </>
            )}
          </span>
        </div>

        {/* Hero Status Card */}
        <section className="rounded-3xl p-4 bg-hs-green-soft space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-hs-teal">
              <CheckCircle2 className="w-4 h-4 text-hs-coral shrink-0" />
              {isDelivered
                ? 'Kitchen Confirmed Arrival'
                : activeListing.handoffSyncedOffline
                ? 'Handoff Saved Offline'
                : 'Handoff Verified'}
            </span>
            <span className="text-xs font-black text-hs-teal countdown inline-flex items-center gap-1 bg-white/80 px-2.5 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-hs-coral" />
              {formatMinutesToClock(freshness.remainingMinutes)} left
            </span>
          </div>

          <p className="text-xs font-medium text-hs-charcoal leading-relaxed">
            {isDelivered
              ? `${activeListing.confirmedMeals ?? activeListing.estimatedMeals} meals verified by ${hubRoute.hub.contactName}. Your Impact Ledger and streak are updated!`
              : `Transferred from ${activeListing.donorName} at ${handoffTimeLabel} via ${
                  activeListing.handoffMethod?.toUpperCase() ?? 'QR'
                }. SMS dispatch sent to ${hubRoute.hub.contactName}.`}
          </p>

          {!isDelivered && (
            <div className="w-full h-2.5 rounded-full bg-white/85 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-[width] duration-300 ${bandColor}`}
                style={{ width: `${freshness.percentRemaining}%` }}
              />
            </div>
          )}

          {activeListing.handoffSyncedOffline && (
            <button
              type="button"
              onClick={syncOfflineQueueNow}
              className="w-full min-h-[42px] rounded-full bg-white hover:bg-hs-cream-light text-hs-teal text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-hs-coral" />
              Restore Signal &amp; Sync Now
            </button>
          )}
        </section>

        {/* Auto Re-route Alert */}
        {hubRoute.isRerouted && !isDelivered && (
          <div className="p-4 rounded-3xl bg-hs-peach-soft flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-hs-coral shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs font-extrabold text-hs-coral">Auto Re-Routed Nearer</p>
              <p className="text-xs font-medium text-hs-charcoal leading-snug">{hubRoute.reason}</p>
            </div>
          </div>
        )}

        {/* Drop-Off Destination Card */}
        <section className="hs-card p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-hs-teal flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-hs-coral" />
              {t.s4DropoffDest}
            </span>
            <span className="text-[11px] font-extrabold text-hs-muted bg-hs-cream-light px-2.5 py-0.5 rounded-full countdown">
              {hubRoute.hub.distanceFromNugegodaKm} km · ~12m
            </span>
          </div>

          <div>
            <h2 className="text-base font-black text-hs-teal leading-snug">
              {hubRoute.hub.hubName}
            </h2>
            <p className="text-xs font-semibold text-hs-muted mt-0.5">
              {hubRoute.hub.area} · Deliver {activeListing.weightKg} kg (~
              {activeListing.estimatedMeals} meals)
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-hs-cream">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-full bg-hs-cream-light text-hs-teal flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-hs-teal truncate">
                  {hubRoute.hub.contactName}
                </p>
                <p className="text-[11px] font-semibold text-hs-muted countdown">
                  {hubRoute.hub.phone}
                </p>
              </div>
            </div>
            <a
              href={`tel:${hubRoute.hub.phone.replace(/\s+/g, '')}`}
              aria-label={`Call ${hubRoute.hub.contactName}`}
              className="w-10 h-10 rounded-full bg-hs-green-soft hover:bg-hs-green text-hs-teal flex items-center justify-center shrink-0 transition"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          <div className="p-3.5 rounded-2xl bg-hs-cream-light text-xs font-medium text-hs-charcoal flex items-start gap-2.5 leading-relaxed">
            <MessageSquareText className="w-4 h-4 text-hs-coral shrink-0 mt-0.5" />
            <span>
              {isDelivered
                ? `${hubRoute.hub.contactName} confirmed receipt via SMS. No recipient photos taken.`
                : `At arrival, ${hubRoute.hub.contactName} replies "YES ${activeListing.estimatedMeals}" via SMS (no app needed) to verify your rescue.`}
            </span>
          </div>
        </section>

        {/* Expandable Trust-Chain Timestamp Receipt */}
        <section className="hs-card overflow-hidden">
          <button
            type="button"
            onClick={() => setShowReceiptDetails((v) => !v)}
            className="w-full px-4 py-3.5 text-left flex items-center justify-between text-xs font-extrabold text-hs-teal hover:bg-hs-cream-light/60 transition cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-hs-coral" />
              {t.s4TrustRecord}
            </span>
            <span className="text-[11px] font-bold text-hs-muted">
              {showReceiptDetails ? 'Hide' : 'View'}
            </span>
          </button>

          {showReceiptDetails && (
            <div className="px-4 pb-4 pt-2 border-t border-hs-cream space-y-2 text-xs text-hs-charcoal">
              <p className="flex items-center gap-2">
                <Check className="w-4 h-4 text-hs-teal shrink-0" />
                <span>
                  Method: {activeListing.handoffMethod?.toUpperCase() ?? 'QR'} · Backup PIN{' '}
                  <strong className="text-hs-teal countdown">{activeListing.backupPin}</strong>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-4 h-4 text-hs-teal shrink-0" />
                <span>
                  Condition: Sealed ({activeListing.conditionSealed ? 'Yes' : 'No'}) · Temp (
                  {activeListing.conditionTempLabel ?? tempState})
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-4 h-4 text-hs-teal shrink-0" />
                <span>
                  Tray photo: {activeListing.trayPhotoCaptured ? 'Captured (trays only)' : 'Skipped'}
                </span>
              </p>
            </div>
          )}
        </section>

        {/* Next Step CTA */}
        {isDelivered ? (
          <button
            type="button"
            onClick={() => setScreen(6)}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.98] cursor-pointer"
          >
            <Award className="w-5 h-5" />
            View My Impact Ledger
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="space-y-2.5">
            <div className="p-3.5 rounded-2xl bg-hs-cream text-xs font-medium text-hs-muted text-center">
              Waiting for {hubRoute.hub.contactName} to confirm arrival via Kitchen SMS.
            </div>
            <button
              type="button"
              onClick={() => setScreen(6)}
              className="w-full min-h-[54px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.98] cursor-pointer"
            >
              <Award className="w-5 h-5" />
              View My Impact Ledger
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // PRE-HANDOFF 3-STEP HEADSPACE WIZARD
  // =========================================================================
  const handoffGuideInstructions: Record<number, string> = {
    1: trayPhotoCaptured ? t.guideS4Step1Ready : t.guideS4Step1Prompt,
    2: t.guideS4Step2,
    3: t.guideS4Step3,
  };

  return (
    <div ref={containerRef} className="px-4 pt-1 pb-7 space-y-5">
      {state.guideMode && (
        <StepGuideCard
          roleLabel={t.roleRider}
          step={handoffStep}
          totalSteps={3}
          instruction={handoffGuideInstructions[handoffStep] ?? ''}
          onShowAll={toggleGuideMode}
        />
      )}

      <StepProgress
        currentStep={handoffStep}
        totalSteps={3}
        stepTitle={[t.s4StepPhoto, t.s4StepCondition, t.s4StepVerify][handoffStep - 1]}
        onBack={() => goStep(Math.max(1, handoffStep - 1))}
        onStepClick={(s) => goStep(s)}
        maxReachableStep={3}
      />

      {/* Compact Context Pill */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-full bg-white shadow-xs">
        <span className="text-xs font-extrabold text-hs-teal truncate">
          {activeListing.businessName} · {activeListing.weightKg} kg
        </span>
        <span
          className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
            state.offlineMode
              ? 'bg-hs-yellow-soft text-hs-teal'
              : 'bg-hs-green-soft text-hs-teal'
          }`}
        >
          {state.offlineMode ? (
            <>
              <WifiOff className="w-3 h-3 text-hs-coral" />
              {t.s4OfflineReady}
            </>
          ) : (
            <>
              <Wifi className="w-3 h-3 text-hs-teal" />
              {t.s4LiveSync}
            </>
          )}
        </span>
      </div>

      {/* ==================== STEP 1: 15s TRAY PHOTO ==================== */}
      {handoffStep === 1 && (
        <div key="h-step-1" className="space-y-4 animate-hs-in">
          <div className="flex items-center gap-3">
            <SafetyShieldIllustration className="w-16 h-16 shrink-0" />
            <div>
              <h1 className="text-xl font-black text-hs-teal leading-tight">{t.s4TrayPhoto}</h1>
              <p className="text-xs font-medium text-hs-muted mt-0.5">{t.s4TrayPhotoSub}</p>
            </div>
          </div>

          <section className="hs-card p-5 space-y-3">
            <button
              type="button"
              onClick={() => setTrayPhotoCaptured(true)}
              className={`w-full min-h-[140px] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-2.5 px-4 text-center transition active:scale-[0.99] cursor-pointer ${
                trayPhotoCaptured
                  ? 'bg-hs-green-soft border-hs-teal/30 text-hs-teal'
                  : 'bg-hs-cream-light border-hs-peach text-hs-teal hover:bg-hs-peach-soft/60'
              }`}
            >
              {trayPhotoCaptured ? (
                <>
                  <div className="w-12 h-12 rounded-full bg-hs-teal text-hs-yellow flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-extrabold">{t.s4SealedVerified}</span>
                  <span className="text-xs font-semibold text-hs-muted countdown">
                    {handoffTimeLabel} · Trays only
                  </span>
                </>
              ) : (
                <>
                  <div className="w-14 h-14 rounded-full bg-white text-hs-coral flex items-center justify-center shadow-sm">
                    <Camera className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-extrabold">{t.s4SnapSealed}</span>
                  <span className="text-xs text-hs-muted">~15s</span>
                </>
              )}
            </button>
          </section>

          <button
            type="button"
            onClick={() => goStep(2)}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{trayPhotoCaptured ? t.s4NextCondition : t.s4SkipCondition}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==================== STEP 2: CONDITION CHECK ==================== */}
      {handoffStep === 2 && (
        <div key="h-step-2" className="space-y-4 animate-hs-in">
          <div>
            <h1 className="text-xl font-black text-hs-teal leading-tight">
              {t.s4ConditionTitle}
            </h1>
            <p className="text-xs font-medium text-hs-muted mt-0.5">
              {t.s4ConditionSub}
            </p>
          </div>

          <section className="hs-card p-5 space-y-5">
            {/* Sealed? */}
            <div className="space-y-2.5">
              <span className="block text-sm font-extrabold text-hs-teal">{t.s4SealedQ}</span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSealedOk(true)}
                  className={`min-h-[52px] rounded-2xl text-sm font-extrabold transition active:scale-95 cursor-pointer ${
                    sealedOk
                      ? 'bg-hs-teal text-white shadow-xs'
                      : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
                  }`}
                >
                  {t.s4YesSealed}
                </button>
                <button
                  type="button"
                  onClick={() => setSealedOk(false)}
                  className={`min-h-[52px] rounded-2xl text-sm font-extrabold transition active:scale-95 cursor-pointer ${
                    !sealedOk
                      ? 'bg-danger text-white shadow-xs'
                      : 'bg-hs-cream-light text-hs-teal hover:bg-hs-cream'
                  }`}
                >
                  {t.s4NoOpen}
                </button>
              </div>
              {!sealedOk && (
                <p className="text-xs font-bold text-danger bg-hs-peach-soft px-3.5 py-2 rounded-2xl">
                  Trays must be sealed to safely complete handoff.
                </p>
              )}
            </div>

            {/* Temperature */}
            <div className="space-y-2.5">
              <span className="block text-sm font-extrabold text-hs-teal">{t.s4TempQ}</span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: 'warm',
                      label: t.s4Warm,
                      icon: <Flame className="w-5 h-5" />,
                      activeCls: 'bg-hs-coral text-white',
                    },
                    {
                      id: 'ambient',
                      label: t.s4Ambient,
                      icon: <Sun className="w-5 h-5" />,
                      activeCls: 'bg-hs-yellow text-hs-teal',
                    },
                    {
                      id: 'chilled',
                      label: t.s4Chilled,
                      icon: <Snowflake className="w-5 h-5" />,
                      activeCls: 'bg-hs-teal text-white',
                    },
                  ] as { id: TempState; label: string; icon: React.ReactNode; activeCls: string }[]
                ).map((opt) => {
                  const active = tempState === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTempState(opt.id)}
                      className={`min-h-[72px] rounded-2xl flex flex-col items-center justify-center gap-1 text-xs font-extrabold transition active:scale-95 cursor-pointer ${
                        active ? `${opt.activeCls} shadow-xs` : 'bg-hs-cream-light text-hs-teal'
                      }`}
                    >
                      {opt.icon}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <button
            type="button"
            disabled={!sealedOk}
            onClick={() => goStep(3)}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark disabled:opacity-45 text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.s4NextQrPin}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==================== STEP 3: QR / PIN VERIFICATION ==================== */}
      {handoffStep === 3 && (
        <div key="h-step-3" className="space-y-4 animate-hs-in">
          <div>
            <h1 className="text-xl font-black text-hs-teal leading-tight">
              {t.s4TransferTitle}
            </h1>
            <p className="text-xs font-medium text-hs-muted mt-0.5">
              {t.s4QrPinTitle}
            </p>
          </div>

          <section className="hs-card p-5 space-y-4">
            {/* Rounded Pill Mode Toggle */}
            <div className="grid grid-cols-2 gap-1.5 bg-hs-cream-light p-1.5 rounded-full">
              <button
                type="button"
                onClick={() => setMethod('qr')}
                className={`min-h-[42px] rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  method === 'qr' ? 'bg-hs-teal text-white shadow-xs' : 'text-hs-muted'
                }`}
              >
                <QrCode className="w-4 h-4" />
                {t.s4ScanQr}
              </button>
              <button
                type="button"
                onClick={() => setMethod('pin')}
                className={`min-h-[42px] rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  method === 'pin' ? 'bg-hs-teal text-white shadow-xs' : 'text-hs-muted'
                }`}
              >
                <KeyRound className="w-4 h-4" />
                {t.s4PinMode}
              </button>
            </div>

            {method === 'qr' ? (
              <div className="flex flex-col items-center gap-3 py-2">
                <div className="p-4 bg-hs-cream-light rounded-3xl">
                  <div className="p-3 bg-white rounded-2xl shadow-xs">
                    <QRCodeSVG value={qrPayload} size={152} level="M" fgColor="#14532D" />
                  </div>
                </div>
                <p className="text-xs font-semibold text-hs-muted text-center">
                  Backup PIN:{' '}
                  <strong className="text-hs-teal font-black countdown">
                    {activeListing.backupPin}
                  </strong>{' '}
                  · Donor scans to verify handoff
                </p>
              </div>
            ) : (
              <div className="space-y-3 py-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-hs-muted">Works 100% offline:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput(activeListing.backupPin);
                      setPinError(null);
                    }}
                    className="text-hs-coral font-extrabold underline cursor-pointer"
                  >
                    Auto-fill {activeListing.backupPin}
                  </button>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
                    setPinError(null);
                  }}
                  placeholder={activeListing.backupPin}
                  className="w-full min-h-[58px] text-center text-2xl font-black tracking-[0.45em] countdown rounded-2xl bg-hs-cream-light border-2 border-transparent focus:border-hs-teal focus:bg-white focus:outline-none text-hs-teal transition"
                />
                {pinError && (
                  <p className="text-xs font-bold text-danger text-center">{pinError}</p>
                )}
              </div>
            )}
          </section>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={!sealedOk}
            className="w-full min-h-[56px] rounded-full bg-hs-teal hover:bg-hs-teal-dark disabled:opacity-45 text-white font-extrabold text-base shadow-md flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5 text-hs-yellow" />
            {state.offlineMode ? 'Save Offline Handoff & Dispatch' : t.s4CompleteCta}
          </button>
        </div>
      )}
    </div>
  );
};
