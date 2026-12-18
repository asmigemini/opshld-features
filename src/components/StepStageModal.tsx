import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, PlayCircle, X } from 'lucide-react';
import { ACCENT_STYLE_MAP, type RoadmapStep } from '../data/roadmapSteps';
import { StepPlaygrounds, type PlaygroundSharedState } from './StepPlaygrounds';
import { VideoWalkthroughSlot } from './VideoWalkthroughSlot';

interface StepStageModalProps {
  step: RoadmapStep | null;
  selectedFeatureIdx: number;
  onSelectFeature: (idx: number) => void;
  onStepDelta: (delta: number) => void;
  onClose: () => void;
  sharedPlaygroundState: PlaygroundSharedState;
}

export function StepStageModal({
  step,
  selectedFeatureIdx,
  onSelectFeature,
  onStepDelta,
  onClose,
  sharedPlaygroundState,
}: StepStageModalProps) {
  useEffect(() => {
    if (!step) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onStepDelta(-1);
      } else if (e.key === 'ArrowRight') {
        onStepDelta(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step, onClose, onStepDelta]);

  if (!step) return null;

  const feature = step.features[selectedFeatureIdx] ?? step.features[0];
  const accentStyles = ACCENT_STYLE_MAP[step.accent];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stage-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 md:p-6 bg-background/90 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-5xl rounded-2xl bg-surface border-2 border-primary/50 shadow-2xl overflow-hidden flex flex-col my-auto">
        {/* Stage Top HUD */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`px-3 py-1 rounded-md ${accentStyles.containerBg} ${accentStyles.containerText} font-mono text-xs font-medium whitespace-nowrap shrink-0`}
            >
              STEP {step.num}
            </span>
            <div className="min-w-0">
              <span className="block font-mono text-xs text-outline">{step.act}</span>
              <h3
                id="stage-title"
                className="font-headline text-[22px] leading-[28px] tracking-[-0.3px] font-semibold text-on-surface truncate"
              >
                {step.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStepDelta(-1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface border border-outline-variant font-label text-xs font-medium text-on-surface hover:border-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Prev Step</span>
            </button>
            <button
              type="button"
              onClick={() => onStepDelta(1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface border border-outline-variant font-label text-xs font-medium text-on-surface hover:border-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="hidden sm:inline">Next Step</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enlarged step"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Stage Body: Left Feature Skill List + Right Interactive & Video Area */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Features inside this Step */}
          <div className="lg:col-span-5 space-y-2">
            <p className="font-body text-[13px] leading-[18px] text-on-surface-variant mb-3">
              {step.purpose}
            </p>
            <span className="block font-mono text-xs font-medium text-tertiary tracking-wide">
              SELECT FEATURE TO INSPECT
            </span>
            <div className="space-y-2">
              {step.features.map((f, i) => {
                const active = i === selectedFeatureIdx;
                return (
                  <button
                    key={f.slug}
                    type="button"
                    onClick={() => onSelectFeature(i)}
                    className={`w-full text-left p-2.5 rounded-lg border transition-colors duration-150 flex items-center justify-between gap-2 cursor-pointer ${
                      active
                        ? 'bg-primary-container border-primary text-on-surface'
                        : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:border-outline'
                    }`}
                  >
                    <span className="font-label text-xs font-medium">{f.name}</span>
                    <PlayCircle className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Feature Video Walkthrough Slot + Interactive Module Playground */}
          <div className="lg:col-span-7 space-y-4">
            <VideoWalkthroughSlot step={step} feature={feature} />

            {/* Interactive Frontend Playground for this Step */}
            <div className="rounded-xl bg-surface-container-low border border-outline-variant p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label text-xs font-semibold text-primary">
                  Interactive Step Playground
                </span>
                <span className="font-mono text-xs text-outline">Frontend Demo State</span>
              </div>
              <StepPlaygrounds stepId={step.id} shared={sharedPlaygroundState} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
