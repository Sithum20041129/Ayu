import React from 'react';
import { ArrowLeft, ArrowRight, EyeOff } from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';

interface StepGuideCardProps {
  roleLabel: string;
  step: number;
  totalSteps: number;
  instruction: string;
  hint?: string;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  onShowAll?: () => void;
  sticky?: boolean;
}

export const StepGuideCard: React.FC<StepGuideCardProps> = ({
  roleLabel,
  step,
  totalSteps,
  instruction,
  hint,
  onBack,
  onNext,
  nextLabel,
  nextDisabled = false,
  onShowAll,
  sticky = true,
}) => {
  const { state } = useAyuStore();
  const t = I18N[state.lang];
  const resolvedNextLabel = nextLabel ?? t.guideNextBtn;

  return (
    <section
      className={`${
        sticky ? 'sticky top-1.5 z-20' : ''
      } rounded-3xl bg-hs-teal text-white p-4 shadow-md space-y-2.5 animate-hs-in`}
      aria-label="Step-by-step guide"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-hs-yellow text-hs-teal text-[10px] font-extrabold uppercase tracking-wide">
          {roleLabel}
          {totalSteps > 1 ? ` · ${t.stepWord} ${step} ${t.ofWord} ${totalSteps}` : ''}
        </span>

        {onShowAll && (
          <button
            type="button"
            onClick={onShowAll}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-hs-yellow hover:text-white transition cursor-pointer"
          >
            <EyeOff className="w-3 h-3" />
            {t.guideHideBtn}
          </button>
        )}
      </div>

      {totalSteps > 1 && (
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: totalSteps }, (_, idx) => {
            const num = idx + 1;
            return (
              <span
                key={num}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  num <= step ? 'bg-hs-yellow' : 'bg-white/20'
                }`}
              />
            );
          })}
        </div>
      )}

      <p className="text-sm font-extrabold leading-snug text-white">{instruction}</p>

      {hint && <p className="text-xs font-medium text-white/80 leading-snug">{hint}</p>}

      {(onBack || onNext) && (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.backBtn}
            </button>
          ) : (
            <span />
          )}

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              disabled={nextDisabled}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition active:scale-95 ${
                nextDisabled
                  ? 'bg-white/15 text-white/45 cursor-not-allowed'
                  : 'bg-hs-yellow hover:bg-hs-yellow-soft text-hs-teal cursor-pointer'
              }`}
            >
              {resolvedNextLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
};
