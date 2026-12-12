import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useAyuStore } from '../context/AyuStore';
import { I18N } from '../data/i18n';

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  stepTitle?: string;
  onBack?: () => void;
  onStepClick?: (step: number) => void;
  maxReachableStep?: number;
}

export const StepProgress: React.FC<StepProgressProps> = ({
  currentStep,
  totalSteps,
  stepTitle,
  onBack,
  onStepClick,
  maxReachableStep = totalSteps,
}) => {
  const { state } = useAyuStore();
  const t = I18N[state.lang];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        {onBack && currentStep > 1 ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 -ml-1 rounded-full bg-white text-hs-teal text-xs font-bold shadow-xs hover:bg-hs-cream transition active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            {t.backBtn}
          </button>
        ) : (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-hs-yellow-soft text-hs-teal text-[11px] font-extrabold tracking-wide">
            {t.stepWord} {currentStep} {t.ofWord} {totalSteps}
          </span>
        )}

        {stepTitle && (
          <span className="text-xs font-bold text-hs-muted truncate">{stepTitle}</span>
        )}

        {onBack && currentStep > 1 && (
          <span className="text-[11px] font-extrabold text-hs-muted countdown">
            {currentStep}/{totalSteps}
          </span>
        )}
      </div>

      {/* Headspace-style Segmented Pill Progress Bar */}
      <div className="flex items-center gap-1.5" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={totalSteps}>
        {Array.from({ length: totalSteps }, (_, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;
          const clickable = Boolean(onStepClick && stepNum <= maxReachableStep);

          return (
            <button
              key={stepNum}
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick?.(stepNum)}
              aria-label={`Go to step ${stepNum}`}
              className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'bg-hs-coral'
                  : isCompleted
                  ? 'bg-hs-teal'
                  : 'bg-hs-teal/15'
              } ${clickable ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
            />
          );
        })}
      </div>
    </div>
  );
};
