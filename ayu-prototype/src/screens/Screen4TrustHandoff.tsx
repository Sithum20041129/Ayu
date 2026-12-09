import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  KeyRound,
  QrCode,
  ShieldCheck,
  Thermometer,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { calculateFreshnessWindow, selectActiveRecipientHub } from '../engine/aiRules';

export const Screen4TrustHandoff: React.FC = () => {
  const { state, completeHandoff, setRole } = useAyuStore();
  const t = I18N[state.lang];

  const activeListing =
    state.listings.find((l) => l.id === state.activeClaimId) ||
    state.listings.find((l) => l.id === state.handoffCompletedId) ||
    state.listings.find((l) => l.id === state.donorPublishedId) ||
    state.listings[0];

  const [trayPhotoCaptured, setTrayPhotoCaptured] = useState(
    Boolean(activeListing?.trayPhotoCaptured)
  );
  const [sealedOk, setSealedOk] = useState<boolean>(activeListing?.conditionSealed ?? true);
  const [tempOk, setTempOk] = useState<boolean>(activeListing?.conditionTempOk ?? true);
  const [method, setMethod] = useState<'qr' | 'pin'>(state.offlineMode ? 'pin' : 'qr');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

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

  const freshness = calculateFreshnessWindow({
    category: activeListing.category,
    storage: activeListing.storage,
    elapsedMinutes: activeListing.elapsedMinutes,
    shortenedMinutes: activeListing.shortenedMinutes,
    clockOffsetMinutes: state.clockOffsetMinutes,
    baseRemainingOverride: activeListing.baseRemainingOverride,
  });

  const hubRoute = selectActiveRecipientHub(freshness.remainingMinutes);

  const qrPayload = JSON.stringify({
    app: 'AYU-NEXUS-2026',
    id: activeListing.id,
    donor: activeListing.donorName,
    kg: activeListing.weightKg,
    pin: activeListing.backupPin,
    hub: hubRoute.hub.hubName,
  });

  const handleConfirm = () => {
    setPinError(null);
    if (method === 'pin' && pinInput.trim() !== activeListing.backupPin) {
      setPinError(`PIN mismatch. Use donor backup PIN: ${activeListing.backupPin}`);
      return;
    }
    completeHandoff({
      trayPhotoCaptured,
      conditionSealed: sealedOk,
      conditionTempOk: tempOk,
      method,
    });
  };

  return (
    <div className="p-3.5 space-y-3.5 pb-6">
      {/* Header + Offline Sync Status Pill */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-lg font-extrabold text-ink leading-tight">{t.s4Title}</h1>
          <p className="text-xs font-medium text-ink-muted">
            {activeListing.businessName} · {activeListing.weightKg} kg
          </p>
        </div>

        <span
          className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-1 rounded-full border ${
            state.offlineMode
              ? 'bg-amber-100 text-amber-900 border-amber-300'
              : 'bg-safe-soft text-safe border-safe/20'
          }`}
        >
          {state.offlineMode ? (
            <>
              <WifiOff className="w-3 h-3" />
              Offline Queue
            </>
          ) : (
            <>
              <Wifi className="w-3 h-3" />
              Live Sync
            </>
          )}
        </span>
      </div>

      {/* Handoff Completed Banner */}
      {isCompleted && (
        <div className="p-3.5 rounded-2xl bg-safe-soft border border-safe/30 space-y-2.5">
          <div className="flex items-center gap-2 text-safe font-extrabold text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Handoff Verified{' '}
              {activeListing.handoffSyncedOffline
                ? '(Cached Offline · Ready to Sync)'
                : '(Trust-Chain Recorded)'}
            </span>
          </div>
          <p className="text-xs text-ink-muted leading-snug">
            Dispatch alert sent to <strong className="text-ink">{hubRoute.hub.hubName}</strong>.
            Next step: Fathima confirms arrival via SMS (no app required).
          </p>
          <button
            type="button"
            onClick={() => setRole('kitchen')}
            className="w-full min-h-[48px] rounded-xl bg-safe hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            Open Fathima's Kitchen SMS (Screen 5)
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 1: 15s Tray Photo Capture */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-ink flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-safe" />
            1. {t.s4TrayPhoto}
          </span>
          {trayPhotoCaptured && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-safe-soft text-safe">
              Captured · 7:14 pm
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setTrayPhotoCaptured(true)}
          className={`w-full min-h-[56px] rounded-xl border-2 border-dashed flex items-center justify-center gap-2 text-xs font-bold transition cursor-pointer ${
            trayPhotoCaptured
              ? 'bg-safe-soft/70 border-safe text-safe'
              : 'bg-slate-50 border-slate-300 text-ink hover:bg-slate-100'
          }`}
        >
          {trayPhotoCaptured ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              3 Sealed Steel Trays Verified (No Faces / Zero PII)
            </>
          ) : (
            <>
              <Camera className="w-4 h-4" />
              Tap to Capture Quick Tray Photo (15s)
            </>
          )}
        </button>
      </section>

      {/* Step 2: 2-Tap Condition Check */}
      <section className="bg-white rounded-2xl p-3 border border-slate-200 shadow-xs space-y-2.5">
        <span className="text-xs font-extrabold text-ink flex items-center gap-1.5">
          <Thermometer className="w-4 h-4 text-safe" />
          2. 2-Tap Condition Check
        </span>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSealedOk((v) => !v)}
            className={`min-h-[48px] px-3 py-2 rounded-xl border text-xs font-extrabold transition flex items-center justify-center gap-1.5 cursor-pointer ${
              sealedOk
                ? 'bg-safe text-white border-safe'
                : 'bg-danger-soft text-danger border-danger/30'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            {t.s4SealedQ} {sealedOk ? 'YES' : 'NO'}
          </button>

          <button
            type="button"
            onClick={() => setTempOk((v) => !v)}
            className={`min-h-[48px] px-3 py-2 rounded-xl border text-xs font-extrabold transition flex items-center justify-center gap-1.5 cursor-pointer ${
              tempOk
                ? 'bg-safe text-white border-safe'
                : 'bg-danger-soft text-danger border-danger/30'
            }`}
          >
            <Thermometer className="w-4 h-4" />
            {t.s4TempQ} {tempOk ? 'YES' : 'NO'}
          </button>
        </div>
      </section>

      {/* Step 3: Scannable QR Code + 4-Digit Backup PIN (Works Offline) */}
      <section className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-ink">{t.s4QrPinTitle}</span>
        </div>

        {/* Mode Toggle: QR vs 4-Digit PIN */}
        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setMethod('qr')}
            className={`min-h-[40px] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              method === 'qr' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted'
            }`}
          >
            <QrCode className="w-4 h-4" />
            Scan QR
          </button>
          <button
            type="button"
            onClick={() => setMethod('pin')}
            className={`min-h-[40px] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
              method === 'pin' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted'
            }`}
          >
            <KeyRound className="w-4 h-4" />
            4-Digit PIN
          </button>
        </div>

        {method === 'qr' ? (
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="p-3 bg-white rounded-2xl border-2 border-slate-200 shadow-xs">
              <QRCodeSVG value={qrPayload} size={144} level="M" />
            </div>
            <p className="text-[11px] font-semibold text-ink-muted text-center">
              Donor Nimal scans or shows QR · Backup PIN:{' '}
              <strong className="text-ink countdown">{activeListing.backupPin}</strong>
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-ink-muted">Works 100% offline:</span>
              <button
                type="button"
                onClick={() => {
                  setPinInput(activeListing.backupPin);
                  setPinError(null);
                }}
                className="text-safe font-bold underline cursor-pointer"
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
              className="w-full min-h-[48px] text-center text-xl font-extrabold tracking-[0.4em] countdown rounded-xl border-2 border-slate-300 focus:border-safe focus:outline-none bg-slate-50"
            />
            {pinError && <p className="text-xs font-bold text-danger">{pinError}</p>}
          </div>
        )}

        {/* Confirm CTA */}
        <button
          type="button"
          onClick={handleConfirm}
          disabled={!sealedOk || !tempOk}
          className="w-full min-h-[52px] rounded-2xl bg-safe hover:bg-emerald-900 disabled:bg-slate-400 text-white font-extrabold text-sm shadow-md transition cursor-pointer"
        >
          {state.offlineMode ? 'Save Offline Handoff & Dispatch' : t.s4CompleteCta}
        </button>

        {(!sealedOk || !tempOk) && (
          <p className="text-[11px] font-semibold text-danger text-center">
            Both safety checks (Sealed & Safe Temp) must be YES to complete handoff.
          </p>
        )}
      </section>
    </div>
  );
};
