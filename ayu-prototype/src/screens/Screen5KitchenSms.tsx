import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CameraOff,
  CheckCheck,
  MessageSquare,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Truck,
  Volume2,
} from 'lucide-react';
import { SunClockIllustration } from '../components/Illustrations';
import { StepGuideCard } from '../components/StepGuideCard';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';
import { calculateFreshnessWindow, selectActiveRecipientHub } from '../engine/aiRules';

export const Screen5KitchenSms: React.FC = () => {
  const {
    state,
    submitKitchenReply,
    setScreen,
    setKitchenTab,
    toggleGuideMode,
    nextGuideStep,
    prevGuideStep,
  } = useAyuStore();
  const t = I18N[state.lang];

  const [replyText, setReplyText] = useState('');
  const [optionalNote, setOptionalNote] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  const isConfirmed = Boolean(state.kitchenConfirmedId);
  const hasDispatch = state.kitchenMessages.some(
    (m) => m.tag === 'CONFIRMED DISPATCH' || m.tag === 'REROUTED'
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleVoiceNote = (msgId: string, text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (playingVoiceId === msgId) {
      setPlayingVoiceId(null);
      return;
    }
    setPlayingVoiceId(msgId);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = state.lang === 'si' ? 'si-LK' : state.lang === 'ta' ? 'ta-IN' : 'en-US';
      utterance.onend = () => setPlayingVoiceId(null);
      utterance.onerror = () => setPlayingVoiceId(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Derive active hub dynamically so stress re-routes update header & card automatically
  const activeListing =
    state.listings.find((l) => l.id === state.handoffCompletedId) ||
    state.listings.find((l) => l.id === state.activeClaimId) ||
    state.listings.find((l) => l.id === state.kitchenConfirmedId) ||
    state.listings.find((l) => l.status === 'picked_up' || l.status === 'delivered') ||
    state.listings.find((l) => l.id === state.donorPublishedId);

  const expectedMeals = activeListing?.estimatedMeals ?? 22;
  const canConfirmReceipt = Boolean(
    hasDispatch ||
      isConfirmed ||
      activeListing?.status === 'picked_up' ||
      activeListing?.status === 'delivered'
  );

  const activeRemainingMinutes = activeListing
    ? calculateFreshnessWindow({
        category: activeListing.category,
        storage: activeListing.storage,
        elapsedMinutes: activeListing.elapsedMinutes,
        shortenedMinutes: activeListing.shortenedMinutes,
        clockOffsetMinutes: state.clockOffsetMinutes,
        baseRemainingOverride: activeListing.baseRemainingOverride,
      }).remainingMinutes
    : 60;

  const { hub: activeHub, isRerouted } = selectActiveRecipientHub(activeRemainingMinutes);

  // =========================================================================
  // KITCHEN HOME VIEW (Friendly "No App Needed" Overview)
  // =========================================================================
  const isGuided = state.guideMode;
  const guideStep = Math.min(2, Math.max(1, state.guideStepByScreen[5] ?? 1));

  if (state.kitchenTab === 'home') {
    return (
      <div className="px-4 pt-1 pb-7 space-y-4 animate-hs-in">
        {isGuided && (
          <StepGuideCard
            roleLabel="Kitchen"
            step={1}
            totalSteps={1}
            instruction={
              isConfirmed
                ? 'Meals are already verified! Open SMS messages to check details.'
                : 'Tap "Open SMS Messages" below to confirm the food delivery.'
            }
            onShowAll={toggleGuideMode}
          />
        )}

        {/* Warm Welcome Hero */}
        <section className="rounded-3xl p-5 bg-hs-green-soft flex items-center gap-3.5">
          <SunClockIllustration className="w-20 h-20 shrink-0 animate-hs-float" />
          <div className="space-y-1 min-w-0">
            <h1 className="text-xl font-black text-hs-teal leading-tight">{t.kHomeHi}</h1>
            <p className="text-xs font-semibold text-hs-charcoal/85 leading-relaxed">
              {t.kHomeDesc}
            </p>
          </div>
        </section>

        {/* 4:00 PM AI-3 Forecast Card */}
        {!isGuided && (
        <section className="rounded-3xl p-4 bg-hs-lavender space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-hs-teal">
              <Sparkles className="w-4 h-4 text-hs-lavender-dark" />
              {t.kHomeForecastTitle}
            </span>
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/80 text-hs-lavender-dark shrink-0">
              {t.dHomeForecastTag}
            </span>
          </div>
          <p className="text-xs font-semibold text-hs-charcoal leading-relaxed">
            {t.kHomeForecastBody}
          </p>
          <p className="text-[11px] font-medium text-hs-muted flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-hs-teal shrink-0" />
            {t.kHomeForecastLimit}
          </p>
        </section>
        )}

        {/* Live Dispatch / Confirmation Action Card */}
        <section className="hs-card p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-hs-yellow-soft text-hs-teal">
              {activeHub.hubName}
            </span>
            {isRerouted && (
              <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-danger-soft text-danger">
                Re-routed · {activeHub.distanceFromNugegodaKm} km
              </span>
            )}
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-hs-cream-light text-hs-coral flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-hs-teal leading-snug">
                {isConfirmed
                  ? t.kHomeVerifiedTitle
                  : hasDispatch
                  ? t.kHomeDispatchTitle
                  : t.kHomeDefaultTitle}
              </h2>
              <p className="text-xs text-hs-muted mt-0.5 leading-relaxed">
                {isConfirmed
                  ? t.kHomeVerifiedDesc
                  : hasDispatch
                  ? t.kHomeDispatchDesc
                  : t.kHomeDefaultDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setKitchenTab('sms')}
            className="w-full min-h-[54px] rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-sm font-extrabold shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            {t.kHomeOpenSmsBtn}
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        {/* Dignity & Privacy Guarantee */}
        {!isGuided && (
        <section className="rounded-3xl p-4 bg-white shadow-xs flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-hs-green-soft text-hs-teal flex items-center justify-center shrink-0">
            <CameraOff className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-extrabold text-hs-teal">{t.kHomeDignityTitle}</p>
            <p className="text-[11px] font-medium text-hs-muted leading-relaxed">
              {t.kHomeDignityDesc}
            </p>
          </div>
        </section>
        )}
      </div>
    );
  }

  const handleSend = (overrideText?: string) => {
    const payload = (overrideText ?? replyText).trim();
    if (!payload) return;
    const res = submitKitchenReply(payload, optionalNote);
    setFeedback({ ok: res.accepted, text: res.message });
    if (res.accepted) {
      setReplyText('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-hs-cream/70 animate-hs-in">
      {/* Friendly Deep Teal Chat Header */}
      <div className="bg-hs-teal text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0 rounded-t-3xl mx-2 mt-1 shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full bg-hs-yellow text-hs-teal font-display font-black text-xs flex items-center justify-center shrink-0">
            AYU
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-extrabold leading-tight truncate">
              {t.s5Title} · {activeHub.contactName}
            </h1>
            <p className="text-[11px] text-hs-green truncate">
              {activeHub.hubName}
              {isRerouted ? ' (Re-routed nearer)' : ''}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-white/15 shrink-0">
          SMS / WA
        </span>
      </div>

      {/* Zero-App Friendly Notice */}
      <div className="mx-2 px-3.5 py-2 bg-hs-yellow-soft text-hs-teal text-[11px] font-bold flex items-center gap-2 shrink-0 rounded-b-2xl">
        <MessageSquare className="w-3.5 h-3.5 text-hs-coral shrink-0" />
        <span>{t.s5NoAppNote}</span>
      </div>

      {isGuided && (
        <div className="px-3.5 pt-2.5 shrink-0">
          <StepGuideCard
            roleLabel="Kitchen"
            sticky={false}
            step={isConfirmed ? 2 : guideStep}
            totalSteps={2}
            instruction={
              isConfirmed
                ? 'Confirmed! Tap "Open Impact Summary" below to see verified meals.'
                : !canConfirmReceipt
                ? 'No rider pickup dispatched yet. Have the Volunteer confirm pickup first.'
                : guideStep === 1
                ? 'Read the food arrival text below (or tap Play to listen), then tap "Next".'
                : `Tap "Quick Reply: YES ${expectedMeals}" below (or type YES and the meal count) to confirm.`
            }
            onBack={!isConfirmed && guideStep > 1 ? () => prevGuideStep(5) : undefined}
            onNext={
              !isConfirmed && canConfirmReceipt && guideStep < 2
                ? () => nextGuideStep(5, 2)
                : undefined
            }
            onShowAll={toggleGuideMode}
          />
        </div>
      )}

      {/* Chat Messages */}
      <div className="flex-1 px-3.5 py-3 space-y-3 overflow-y-auto phone-scroll">
        {state.kitchenMessages.map((msg) => {
          const isFathima = msg.sender === 'fathima';
          return (
            <div key={msg.id} className={`flex ${isFathima ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[88%] rounded-3xl px-4 py-3 shadow-xs space-y-2 ${
                  isFathima
                    ? 'bg-hs-green-soft text-hs-teal rounded-tr-md'
                    : 'bg-white text-hs-charcoal rounded-tl-md'
                }`}
              >
                {msg.tag && (
                  <span
                    className={`inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      msg.tag === 'ESTIMATED'
                        ? 'bg-hs-yellow-soft text-hs-teal'
                        : msg.tag === 'REROUTED'
                        ? 'bg-hs-peach-soft text-danger'
                        : msg.tag === 'VERIFIED'
                        ? 'bg-hs-green-soft text-hs-teal'
                        : 'bg-hs-lavender text-hs-lavender-dark'
                    }`}
                  >
                    {msg.tag}
                  </span>
                )}

                <p className="text-xs font-medium leading-relaxed">{msg.text}</p>

                {/* Simulated Voice Note for Low-Literacy / Hands-Free Kitchen Staff */}
                {msg.hasVoiceNote && (
                  <button
                    type="button"
                    onClick={() => toggleVoiceNote(msg.id, msg.text)}
                    className="w-full min-h-[44px] px-3 py-2 rounded-2xl bg-hs-cream-light hover:bg-hs-cream flex items-center gap-2.5 text-left transition cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-full bg-hs-coral text-white flex items-center justify-center shrink-0">
                      {playingVoiceId === msg.id ? (
                        <Volume2 className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-hs-teal">
                        {playingVoiceId === msg.id ? t.s5PlayingVoice : t.s5PlayVoice}
                      </div>
                      <div className="text-[10px] font-semibold text-hs-muted">
                        {msg.voiceDuration}
                      </div>
                    </div>
                  </button>
                )}

                <div className="flex items-center justify-end gap-1 text-[10px] font-semibold text-hs-muted">
                  <span>{msg.time}</span>
                  {isFathima && <CheckCheck className="w-3.5 h-3.5 text-hs-teal" />}
                </div>
              </div>
            </div>
          );
        })}

        {/* Verified CTA to jump to Screen 6 */}
        {isConfirmed && (
          <div className="p-4 rounded-3xl bg-hs-teal text-white space-y-3 shadow-sm animate-hs-in">
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4 text-hs-yellow shrink-0" />
              Verified Impact Unlocked (Zero Recipient Photos)
            </div>
            <button
              type="button"
              onClick={() => setScreen(6)}
              className="w-full min-h-[46px] rounded-full bg-hs-yellow hover:bg-hs-yellow-soft text-hs-teal text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              {t.s5OpenImpact}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Friendly Interactive Reply Composer */}
      {(!isGuided || guideStep === 2 || isConfirmed) && (
      <div className="bg-white rounded-t-3xl px-3.5 pt-3 pb-3.5 shadow-[0_-4px_20px_-6px_rgba(23,76,79,0.08)] space-y-2.5 shrink-0">
        {!canConfirmReceipt ? (
          <div className="space-y-2.5 py-1 text-center">
            <p className="text-xs font-bold text-hs-muted">
              Waiting for a rider to confirm pickup before replying YES.
            </p>
            <button
              type="button"
              onClick={() => setScreen(2)}
              className="w-full min-h-[46px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
            >
              Open Volunteer Nearby Feed
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            {feedback && (
              <p
                className={`text-xs font-bold px-3.5 py-2 rounded-2xl ${
                  feedback.ok
                    ? 'bg-hs-green-soft text-hs-teal'
                    : 'bg-hs-peach-soft text-danger'
                }`}
              >
                {feedback.text}
              </p>
            )}

            {/* Quick-Reply Chip */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleSend(`YES ${expectedMeals}`)}
                className="min-h-[38px] px-4 py-1.5 rounded-full bg-hs-coral hover:bg-hs-coral-dark text-white text-xs font-extrabold shadow-xs transition active:scale-95 cursor-pointer"
              >
                Quick Reply: YES {expectedMeals}
              </button>
              <span className="text-[11px] font-bold text-hs-muted">{t.s5MissionUpdates}</span>
            </div>

            <input
              type="text"
              value={optionalNote}
              onChange={(e) => setOptionalNote(e.target.value)}
              placeholder={t.s5NotePlaceholder}
              className="w-full min-h-[40px] px-3.5 rounded-2xl bg-hs-cream-light text-xs font-medium text-hs-charcoal focus:outline-none focus:ring-2 focus:ring-hs-teal/25"
            />

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSend();
                }}
                placeholder={`Type YES ${expectedMeals} to confirm...`}
                className="flex-1 min-h-[48px] px-4 rounded-full bg-hs-cream-light text-xs font-bold text-hs-teal focus:outline-none focus:ring-2 focus:ring-hs-teal/30"
              />
              <button
                type="button"
                onClick={() => handleSend()}
                className="min-w-[48px] min-h-[48px] rounded-full bg-hs-teal hover:bg-hs-teal-dark text-white flex items-center justify-center shadow-xs transition active:scale-95 cursor-pointer"
                aria-label={t.s5SendBtn}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>
      )}
    </div>
  );
};
