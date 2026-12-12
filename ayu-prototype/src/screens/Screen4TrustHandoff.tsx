import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  KeyRound,
  MessageSquareText,
  Navigation,
  Phone,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Truck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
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
  const { state, completeHandoff, syncOfflineQueueNow, setRole, setScreen } = useAyuStore();
  const t = I18N[state.lang];

  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeListing =
    state.listings.find((l) => l.id === state.activeClaimId) ||
    state.listings.find((l) => l.id === state.handoffCompletedId) ||
    state.listings.find((l) => l.status === 'picked_up') ||
    state.listings.find((l) => l.id === state.donorPublishedId) ||
    state.listings[0];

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
      <div className="p-4 text-center text-xs text-ink-muted">
        No rescue listing available for handoff.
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
      method,
    });
    window.requestAnimationFrame(scrollViewportToTop);
  };

  // Dedicated Volunteer After-Handoff View (En Route to Partner Kitchen / Delivered)
  if (isCompleted) {
    const bandColor =
      freshness.band === 'safe'
        ? 'bg-safe'
        : freshness.band === 'warn'
        ? 'bg-warn'
        : 'bg-danger';

    return (
      <div ref={containerRef} className="p-4 space-y-4 pb-6">
        {/* Header + Sync Pill */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-base font-semibold text-ink leading-tight">
              {isDelivered ? 'Delivery Completed' : 'En Route to Kitchen'}
            </h1>
            <p className="text-xs text-ink-muted mt-0.5">
              {activeListing.businessName} · {activeListing.weightKg} kg
            </p>
          </div>
          <span
            className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
              activeListing.handoffSyncedOffline || state.offlineMode
                ? 'bg-warn-soft text-warn border-warn/30'
                : 'bg-safe-soft text-safe border-safe/20'
            }`}
          >
            {activeListing.handoffSyncedOffline || state.offlineMode ? (
              <>
                <WifiOff className="w-3 h-3" />
                Saved offline
              </>
            ) : (
              <>
                <Wifi className="w-3 h-3" />
                Synced
              </>
            )}
          </span>
        </div>

        {/* Hero Status Confirmation Card */}
        <section className="rounded-2xl p-3.5 bg-safe-soft border border-safe/30 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-safe">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {isDelivered
                ? 'Kitchen Confirmed Arrival'
                : activeListing.handoffSyncedOffline
                ? 'Handoff Cached Locally'
                : 'Handoff Verified & Dispatched'}
            </span>
            <span className="text-xs font-bold text-ink countdown flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-safe" />
              {formatMinutesToClock(freshness.remainingMinutes)} left
            </span>
          </div>

          <p className="text-xs text-ink-muted leading-relaxed">
            {isDelivered
              ? `${activeListing.confirmedMeals ?? activeListing.estimatedMeals} meals verified by ${hubRoute.hub.contactName}. Your Impact Ledger and streak have been updated.`
              : `Responsibility transferred from ${activeListing.donorName} at ${handoffTimeLabel} via ${
                  activeListing.handoffMethod?.toUpperCase() ?? 'QR'
                }. SMS dispatch alert sent to ${hubRoute.hub.contactName}.`}
          </p>

          {!isDelivered && (
            <div className="w-full h-2 rounded-full bg-white/85 overflow-hidden border border-black/10">
              <div
                className={`h-full transition-[width] duration-300 ${bandColor}`}
                style={{ width: `${freshness.percentRemaining}%` }}
              />
            </div>
          )}

          {activeListing.handoffSyncedOffline && (
            <button
              type="button"
              onClick={syncOfflineQueueNow}
              className="w-full min-h-[40px] rounded-xl bg-white hover:bg-slate-50 border border-safe/30 text-safe text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Restore Signal &amp; Sync Handoff Now
            </button>
          )}
        </section>

        {/* Auto Re-route Alert if Active */}
        {hubRoute.isRerouted && !isDelivered && (
          <div className="p-3 rounded-2xl bg-warn-soft border border-warn/40 text-warn flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs font-semibold">Auto Re-Routed to Nearer Kitchen</p>
              <p className="text-[11px] text-ink leading-snug">{hubRoute.reason}</p>
            </div>
          </div>
        )}

        {/* Drop-Off Destination Card (Stage 6: Deliver) */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-safe" />
              Drop-Off Destination
            </span>
            <span className="text-[11px] font-medium text-ink-muted countdown">
              {hubRoute.hub.distanceFromNugegodaKm} km · ~12 min
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-ink leading-snug">{hubRoute.hub.hubName}</h2>
            <p className="text-xs text-ink-muted">
              {hubRoute.hub.area} · Deliver {activeListing.weightKg} kg (~
              {activeListing.estimatedMeals} meals)
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2.5 min-w-0">
              <Phone className="w-4 h-4 text-ink-muted shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink truncate">
                  Kitchen Contact: {hubRoute.hub.contactName}
                </p>
                <p className="text-[11px] text-ink-muted countdown">{hubRoute.hub.phone}</p>
              </div>
            </div>
            <a
              href={`tel:${hubRoute.hub.phone.replace(/\s+/g, '')}`}
              aria-label={`Call ${hubRoute.hub.contactName}`}
              className="w-10 h-10 rounded-xl bg-safe-soft hover:bg-emerald-100 border border-safe/25 text-safe flex items-center justify-center shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          {/* Step Guide for Drop-Off */}
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-ink-muted flex items-start gap-2 leading-relaxed">
            <MessageSquareText className="w-4 h-4 text-safe shrink-0 mt-0.5" />
            <span>
              {isDelivered
                ? `${hubRoute.hub.contactName} confirmed receipt via SMS. No recipient photos taken.`
                : `At arrival, ${hubRoute.hub.contactName} replies "YES ${activeListing.estimatedMeals}" via SMS (no app needed) to verify your rescue.`}
            </span>
          </div>
        </section>

        {/* Expandable Trust-Chain Timestamp Receipt */}
        <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowReceiptDetails((v) => !v)}
            className="w-full px-3.5 py-2.5 text-left flex items-center justify-between text-xs font-semibold text-ink hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-safe" />
              Trust-Chain Pickup Record
            </span>
            <span className="text-[11px] font-medium text-ink-muted">
              {showReceiptDetails ? 'Hide' : 'View'}
            </span>
          </button>

          {showReceiptDetails && (
            <div className="px-3.5 pb-3 pt-2 border-t border-slate-100 space-y-1.5 text-xs text-ink-muted">
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-safe shrink-0" />
                <span>
                  Method: {activeListing.handoffMethod?.toUpperCase() ?? 'QR'} · Backup PIN{' '}
                  <strong className="text-ink countdown">{activeListing.backupPin}</strong>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-safe shrink-0" />
                <span>
                  Condition: Sealed ({activeListing.conditionSealed ? 'Yes' : 'No'}) · Temp (
                  {tempState})
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-safe shrink-0" />
                <span>
                  Tray photo: {activeListing.trayPhotoCaptured ? 'Captured (Zero PII)' : 'Skipped'}
                </span>
              </p>
            </div>
          )}
        </section>

        {/* Primary Next-Step CTA */}
        {isDelivered ? (
          <button
            type="button"
            onClick={() => setScreen(6)}
            className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Award className="w-4 h-4" />
            View My Impact Ledger (Screen 6)
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setRole('kitchen')}
            className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
            Open {hubRoute.hub.contactName}'s Kitchen SMS (Screen 5)
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  // Pre-Handoff Verification Form (Matches R1 Wireframe Screen 4)
  return (
    <div ref={containerRef} className="p-4 space-y-4 pb-6">
      {/* Header + Offline Sync Status Pill */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-base font-semibold text-ink leading-tight">{t.s4Title}</h1>
          <p className="text-xs text-ink-muted mt-0.5">
            {activeListing.businessName} · {activeListing.weightKg} kg
          </p>
        </div>

        <span
          className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
            state.offlineMode
              ? 'bg-warn-soft text-warn border-warn/30'
              : 'bg-safe-soft text-safe border-safe/20'
          }`}
        >
          {state.offlineMode ? (
            <>
              <WifiOff className="w-3 h-3" />
              Saved locally
            </>
          ) : (
            <>
              <Wifi className="w-3 h-3" />
              Live sync
            </>
          )}
        </span>
      </div>

      {/* Step 1: 15s Quick Tray Photo */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">1. {t.s4TrayPhoto}</span>
          {trayPhotoCaptured && (
            <span className="text-[11px] font-medium text-safe countdown">
              Captured · {handoffTimeLabel}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setTrayPhotoCaptured(true)}
          className={`w-full min-h-[60px] rounded-xl border border-dashed flex items-center justify-center gap-2 px-3 text-xs font-medium transition-colors cursor-pointer ${
            trayPhotoCaptured
              ? 'bg-safe-soft/70 border-safe text-safe font-semibold'
              : 'bg-slate-50 border-slate-300 text-ink hover:bg-slate-100'
          }`}
        >
          {trayPhotoCaptured ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Sealed trays verified (No faces · Zero PII)</span>
            </>
          ) : (
            <>
              <Camera className="w-4 h-4 shrink-0" />
              <span>Snap open/sealed tray photo (15s)</span>
            </>
          )}
        </button>
      </section>

      {/* Step 2: Quick Condition Check (2 taps — Matches R1 Wireframe) */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-3">
        <span className="block text-xs font-semibold text-ink">2. Quick Condition Check</span>

        {/* Sealed? Yes / No */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-ink-muted">{t.s4SealedQ}</span>
          <div className="grid grid-cols-2 gap-1.5 w-44">
            <button
              type="button"
              onClick={() => setSealedOk(true)}
              className={`min-h-[42px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                sealedOk
                  ? 'bg-safe text-white border-safe'
                  : 'bg-slate-50 text-ink border-slate-200 hover:bg-slate-100'
              }`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setSealedOk(false)}
              className={`min-h-[42px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                !sealedOk
                  ? 'bg-danger text-white border-danger'
                  : 'bg-slate-50 text-ink border-slate-200 hover:bg-slate-100'
              }`}
            >
              No
            </button>
          </div>
        </div>

        {/* Temp? Warm / Chilled / Ambient */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-ink-muted">{t.s4TempQ}</span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'warm', label: 'Warm' },
                { id: 'chilled', label: 'Chilled' },
                { id: 'ambient', label: 'Ambient' },
              ] as { id: TempState; label: string }[]
            ).map((opt) => {
              const active = tempState === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTempState(opt.id)}
                  className={`min-h-[42px] rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-ink text-white border-ink'
                      : 'bg-slate-50 text-ink border-slate-200 hover:bg-slate-100 font-medium'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Step 3: Timestamped QR / 4-Digit Backup PIN Handoff */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-3">
        <span className="block text-xs font-semibold text-ink">3. {t.s4QrPinTitle}</span>

        {/* Mode Toggle: QR vs 4-Digit PIN */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setMethod('qr')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              method === 'qr' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted'
            }`}
          >
            <QrCode className="w-4 h-4" />
            Scan QR
          </button>
          <button
            type="button"
            onClick={() => setMethod('pin')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              method === 'pin' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            4-Digit PIN
          </button>
        </div>

        {method === 'qr' ? (
          <div className="flex flex-col items-center gap-2 py-1.5">
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <QRCodeSVG value={qrPayload} size={140} level="M" />
            </div>
            <p className="text-xs text-ink-muted text-center">
              Backup PIN:{' '}
              <strong className="text-ink font-bold countdown">{activeListing.backupPin}</strong> ·
              Donor scans to transfer responsibility
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ink-muted">Works 100% offline:</span>
              <button
                type="button"
                onClick={() => {
                  setPinInput(activeListing.backupPin);
                  setPinError(null);
                }}
                className="text-safe font-semibold underline cursor-pointer"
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
              placeholder={`Enter ${activeListing.backupPin}`}
              className="w-full min-h-[48px] text-center text-xl font-bold tracking-[0.4em] countdown rounded-xl border border-slate-300 focus:border-safe focus:outline-none bg-slate-50"
            />
            {pinError && <p className="text-xs font-medium text-danger">{pinError}</p>}
          </div>
        )}

        {/* Confirm CTA */}
        <button
          type="button"
          onClick={handleConfirm}
          disabled={!sealedOk}
          className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 disabled:bg-slate-300 disabled:text-slate-600 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          {state.offlineMode ? 'Save Offline Handoff & Dispatch' : t.s4CompleteCta}
        </button>

        {!sealedOk && (
          <p className="text-xs font-medium text-danger text-center">
            Trays must be sealed to safely complete handoff.
          </p>
        )}
      </section>
    </div>
  );
};
