import { ArrowDown, Maximize2 } from 'lucide-react';
import { ACCENT_STYLE_MAP, ROADMAP_STEPS, type RoadmapStep } from '../data/roadmapSteps';
import { StepIcon } from './StepIcon';

interface RoadmapTracksProps {
  exploredSteps: Set<number>;
  onOpenStep: (index: number) => void;
}

function RoadmapNodeCard({
  step,
  index,
  explored,
  onOpenStep,
}: {
  step: RoadmapStep;
  index: number;
  explored: boolean;
  onOpenStep: (index: number) => void;
}) {
  const isLeft = index % 2 === 0;
  const styles = ACCENT_STYLE_MAP[step.accent];

  return (
    <div className={`relative flex items-center gap-4 ${isLeft ? 'md:pr-24' : 'md:pl-24'}`}>
      <button
        type="button"
        onClick={() => onOpenStep(index)}
        className={`group w-full text-left rounded-2xl bg-surface border ${
          explored ? styles.border : 'border-outline-variant'
        } p-4 ${styles.hoverBorder} hover:scale-[1.01] transition-all duration-150 ease-state-change flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer`}
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-surface-container border border-outline-variant flex flex-col items-center justify-center shrink-0">
            <span className={`font-mono text-xs font-medium leading-[15px] tabular-nums ${styles.text}`}>
              {step.num}
            </span>
            <StepIcon name={step.icon} className="w-[18px] h-[18px] text-on-surface mt-0.5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <h3 className="font-title text-[15px] leading-[21px] font-semibold tracking-[-0.1px] text-on-surface">
                {step.title}
              </h3>
              {explored && (
                <span className="text-xs font-mono text-success whitespace-nowrap shrink-0">
                  · Explored
                </span>
              )}
            </div>
            <p className="font-body text-[13px] leading-[18px] text-on-surface-variant">
              {step.quest}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-block font-mono text-xs text-outline whitespace-nowrap tabular-nums">
            {step.features.length} Features
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${styles.containerBg} ${styles.containerText} font-label text-xs font-semibold tracking-[0.3px] whitespace-nowrap shrink-0`}
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Enlarge</span>
          </span>
        </div>
      </button>
    </div>
  );
}

export function RoadmapTracks({ exploredSteps, onOpenStep }: RoadmapTracksProps) {
  const opshldSteps = ROADMAP_STEPS.slice(0, 7);
  const cloudshiftSteps = ROADMAP_STEPS.slice(7);

  return (
    <>
      {/* ACT I: OPSHLD ROADMAP TRACK (STEPS 01 - 07) */}
      <section id="act-opshld" className="py-8 md:py-16 border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-xs font-medium text-primary tracking-wide">
                ACT I · MULTI-CLOUD INTELLIGENCE
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] tracking-[-0.5px] font-bold text-on-surface mt-1">
                OPSHLD Roadmap (Steps 01 – 07)
              </h2>
            </div>
            <span className="font-mono text-xs text-outline">Click any step to enlarge</span>
          </div>

          <div className="relative space-y-6">
            {opshldSteps.map((step, i) => (
              <RoadmapNodeCard
                key={step.id}
                step={step}
                index={i}
                explored={exploredSteps.has(i)}
                onOpenStep={onOpenStep}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM BRIDGE CONNECTOR */}
      <div className="bg-surface-container-low border-b border-outline-variant py-4">
        <div className="max-w-5xl mx-auto px-4 md:px-8 flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-primary/40" />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-tertiary/50 text-tertiary font-mono text-xs font-medium whitespace-nowrap shrink-0">
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
            <span>OPSHLD INSIGHTS FEED CLOUDSHIFT MIGRATION</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="h-px flex-1 bg-secondary/40" />
        </div>
      </div>

      {/* ACT II: CLOUDSHIFT ROADMAP TRACK (STEPS 08 - 12) */}
      <section id="act-cloudshift" className="py-8 md:py-16 bg-surface-dim">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-xs font-medium text-secondary tracking-wide">
                ACT II · INTELLIGENT CLOUD MIGRATION
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] tracking-[-0.5px] font-bold text-on-surface mt-1">
                CLOUDSHIFT Roadmap (Steps 08 – 12)
              </h2>
            </div>
            <span className="font-mono text-xs text-outline">Click any step to enlarge</span>
          </div>

          <div className="relative space-y-6">
            {cloudshiftSteps.map((step, i) => {
              const globalIndex = i + 7;
              return (
                <RoadmapNodeCard
                  key={step.id}
                  step={step}
                  index={globalIndex}
                  explored={exploredSteps.has(globalIndex)}
                  onOpenStep={onOpenStep}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
