import { useCallback, useEffect, useState } from 'react';
import { Gamepad2, Map as MapIcon, Play, Rocket } from 'lucide-react';
import { RoadmapTracks } from './components/RoadmapTracks';
import { StepStageModal } from './components/StepStageModal';
import type { CloudAccountsState } from './components/StepPlaygrounds';
import { ROADMAP_STEPS } from './data/roadmapSteps';

const STORAGE_KEY = 'opshld_cloudshift_explored_steps';

export default function App() {
  const [exploredSteps, setExploredSteps] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return new Set<number>(parsed.filter((n): n is number => typeof n === 'number'));
        }
      }
    } catch {
      // Fallback to Step 01 explored by default
    }
    return new Set([0]);
  });

  const [activeStepIdx, setActiveStepIdx] = useState<number | null>(null);
  const [selectedFeatureIdx, setSelectedFeatureIdx] = useState<number>(0);

  const [accounts, setAccounts] = useState<CloudAccountsState>({
    AWS: true,
    GCP: true,
    Azure: false,
    Linode: false,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(exploredSteps)));
    } catch {
      // Ignore storage write errors
    }
  }, [exploredSteps]);

  const openStepModal = useCallback((idx: number) => {
    setActiveStepIdx(idx);
    setSelectedFeatureIdx(0);
    setExploredSteps((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  }, []);

  const closeStepModal = useCallback(() => {
    setActiveStepIdx(null);
  }, []);

  const handleStepDelta = useCallback(
    (delta: number) => {
      if (activeStepIdx === null) return;
      const next = (activeStepIdx + delta + ROADMAP_STEPS.length) % ROADMAP_STEPS.length;
      openStepModal(next);
    },
    [activeStepIdx, openStepModal]
  );

  const handleToggleAccount = useCallback((provider: keyof CloudAccountsState) => {
    setAccounts((prev) => ({
      ...prev,
      [provider]: !prev[provider],
    }));
  }, []);

  const progressPct = Math.round((exploredSteps.size / ROADMAP_STEPS.length) * 100);
  const activeStep = activeStepIdx !== null ? ROADMAP_STEPS[activeStepIdx] : null;

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Game HUD Top Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded shrink-0"
          >
            <div className="w-8 h-8 rounded-md bg-primary-container border border-primary/40 flex items-center justify-center text-primary">
              <MapIcon className="w-[18px] h-[18px]" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-title text-[15px] font-semibold text-on-surface">Opshld</span>
              <span className="text-outline" aria-hidden="true">
                +
              </span>
              <span className="font-title text-[15px] font-semibold text-secondary">
                CloudShift
              </span>
            </div>
          </a>

          {/* Discovery Progress HUD */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-outline whitespace-nowrap">
                ROADMAP PROGRESS
              </span>
              <div className="w-36 h-2 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
                <div
                  className="h-full bg-tertiary rounded-full transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono text-xs text-tertiary tabular-nums whitespace-nowrap">
                {exploredSteps.size} / {ROADMAP_STEPS.length}
              </span>
            </div>
          </div>

          <nav aria-label="Roadmap acts" className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href="#act-opshld"
              className="px-2.5 py-1 rounded-md bg-primary-container border border-primary/30 text-on-primary-container font-label text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Act I: Opshld
            </a>
            <a
              href="#act-cloudshift"
              className="px-2.5 py-1 rounded-md bg-secondary-container border border-secondary/30 text-on-secondary-container font-label text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Act II: CloudShift
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* HERO: Quest Briefing */}
        <section className="bg-surface-dim border-b border-outline-variant">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container border border-tertiary/40 mb-2">
                  <Gamepad2 className="w-4 h-4 text-tertiary" aria-hidden="true" />
                  <span className="font-label text-xs font-semibold tracking-[0.3px] text-on-tertiary-container">
                    12-Step Interactive Cloud Roadmap · Video-Ready
                  </span>
                </div>
                <h1 className="font-display text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-0.9px] font-bold text-on-surface text-balance mb-2">
                  One Ecosystem. Complete Cloud Intelligence.
                </h1>
                <p className="font-body text-[16px] leading-[24px] text-on-surface-variant">
                  Follow the 12-step roadmap from initial cloud connection to live migration
                  execution. Click any step node to enlarge it into an interactive game stage with
                  live controls and a 16:9 video walkthrough slot.
                </p>
              </div>

              {/* Quick Launch / Resume CTA */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openStepModal(0)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary font-label text-[13px] font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-5 h-5" aria-hidden="true" />
                  <span>Start Roadmap (Step 01)</span>
                </button>
                <button
                  type="button"
                  onClick={() => openStepModal(7)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-secondary-container border border-secondary/40 text-on-secondary-container font-label text-[13px] font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Rocket className="w-5 h-5" aria-hidden="true" />
                  <span>Jump to CloudShift (Step 08)</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <RoadmapTracks exploredSteps={exploredSteps} onOpenStep={openStepModal} />
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-body text-[13px] text-on-surface-variant">
            Opshld + CloudShift Interactive Game Roadmap
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setExploredSteps(new Set([0]))}
              className="font-mono text-xs text-outline hover:text-on-surface transition-colors cursor-pointer"
            >
              Reset Progress
            </button>
            <span className="font-mono text-xs text-outline">
              Click any step to enlarge
            </span>
          </div>
        </div>
      </footer>

      <StepStageModal
        step={activeStep}
        selectedFeatureIdx={selectedFeatureIdx}
        onSelectFeature={setSelectedFeatureIdx}
        onStepDelta={handleStepDelta}
        onClose={closeStepModal}
        sharedPlaygroundState={{
          accounts,
          onToggleAccount: handleToggleAccount,
        }}
      />
    </div>
  );
}
