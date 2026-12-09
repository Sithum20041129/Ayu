import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCheck,
  MessageSquare,
  Play,
  Send,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { PRIMARY_HUB } from '../data/corridorData';
import { I18N } from '../data/i18n';

export const Screen5KitchenSms: React.FC = () => {
  const { state, submitKitchenReply, setScreen } = useAyuStore();
  const t = I18N[state.lang];

  const [replyText, setReplyText] = useState('');
  const [optionalNote, setOptionalNote] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  const isConfirmed = Boolean(state.kitchenConfirmedId);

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
    <div className="flex flex-col h-full bg-[#ECE5DD]">
      {/* WhatsApp / SMS Thread Header */}
      <div className="bg-[#075E54] text-white px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-full bg-emerald-200 text-[#075E54] font-extrabold text-sm flex items-center justify-center shrink-0">
            AYU
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-extrabold leading-tight truncate">
              {t.s5Title} · {PRIMARY_HUB.contactName}
            </h1>
            <p className="text-[11px] text-emerald-100 truncate">{PRIMARY_HUB.hubName}</p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/15 shrink-0">
          SMS / WA
        </span>
      </div>

      {/* Zero-App Notice */}
      <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-[11px] font-semibold text-amber-900 flex items-center gap-1.5 shrink-0">
        <MessageSquare className="w-3.5 h-3.5 shrink-0" />
        <span>{t.s5NoAppNote}</span>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-3 space-y-2.5 overflow-y-auto">
        {state.kitchenMessages.map((msg) => {
          const isFathima = msg.sender === 'fathima';
          return (
            <div
              key={msg.id}
              className={`flex ${isFathima ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3 py-2 shadow-xs space-y-1.5 ${
                  isFathima
                    ? 'bg-[#DCF8C6] text-ink rounded-tr-sm'
                    : 'bg-white text-ink rounded-tl-sm border border-slate-200/80'
                }`}
              >
                {msg.tag && (
                  <span
                    className={`inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                      msg.tag === 'AI-3 ESTIMATED'
                        ? 'bg-amber-100 text-amber-900'
                        : msg.tag === 'REROUTED'
                        ? 'bg-red-100 text-red-900'
                        : msg.tag === 'VERIFIED'
                        ? 'bg-safe-soft text-safe'
                        : 'bg-sky-100 text-sky-900'
                    }`}
                  >
                    {msg.tag}
                  </span>
                )}

                <p className="text-xs leading-relaxed">{msg.text}</p>

                {/* Simulated Voice Note for Low-Literacy / Hands-Free Kitchen Staff */}
                {msg.hasVoiceNote && (
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingVoiceId((cur) => (cur === msg.id ? null : msg.id))
                    }
                    className="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center gap-2 text-left transition cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-safe text-white flex items-center justify-center shrink-0">
                      {playingVoiceId === msg.id ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ml-0.5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold text-ink">
                        {playingVoiceId === msg.id
                          ? 'Playing voice forecast...'
                          : 'Play Trilingual Voice Note'}
                      </div>
                      <div className="text-[10px] text-ink-muted">{msg.voiceDuration}</div>
                    </div>
                  </button>
                )}

                <div className="flex items-center justify-end gap-1 text-[10px] text-slate-500">
                  <span>{msg.time}</span>
                  {isFathima && <CheckCheck className="w-3.5 h-3.5 text-sky-600" />}
                </div>
              </div>
            </div>
          );
        })}

        {/* Verified CTA to jump to Screen 6 */}
        {isConfirmed && (
          <div className="p-3 rounded-2xl bg-safe text-white space-y-2 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4 text-emerald-200" />
              Verified Impact Unlocked (Zero Recipient Photos)
            </div>
            <button
              type="button"
              onClick={() => setScreen(6)}
              className="w-full min-h-[44px] rounded-xl bg-white text-safe text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Open Tharindu's Impact Ledger (Screen 6)
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Reply Composer */}
      <div className="bg-white border-t border-slate-300 p-2.5 space-y-2 shrink-0">
        {feedback && (
          <p
            className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg ${
              feedback.ok ? 'bg-safe-soft text-safe' : 'bg-danger-soft text-danger'
            }`}
          >
            {feedback.text}
          </p>
        )}

        {/* Quick-Reply Chip + Opt-in Text-Only Kitchen Note */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleSend('YES 22')}
            className="min-h-[36px] px-3 py-1 rounded-full bg-safe-soft hover:bg-emerald-100 border border-safe/30 text-safe text-xs font-extrabold cursor-pointer"
          >
            1-Tap Reply: YES 22
          </button>
          <span className="text-[10px] text-ink-muted font-medium">
            M-2 Mission updates on YES
          </span>
        </div>

        <input
          type="text"
          value={optionalNote}
          onChange={(e) => setOptionalNote(e.target.value)}
          placeholder="Optional text-only thank-you note (no photos)"
          className="w-full min-h-[38px] px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-ink focus:outline-none focus:border-safe"
        />

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder={t.s5ReplyPlaceholder}
            className="flex-1 min-h-[48px] px-3.5 rounded-full bg-slate-100 border border-slate-300 text-xs font-semibold text-ink focus:outline-none focus:border-safe"
          />
          <button
            type="button"
            onClick={() => handleSend()}
            className="min-w-[48px] min-h-[48px] rounded-full bg-[#075E54] hover:bg-emerald-900 text-white flex items-center justify-center shadow-xs transition cursor-pointer"
            aria-label={t.s5SendBtn}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
