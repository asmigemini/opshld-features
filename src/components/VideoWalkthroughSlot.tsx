import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Upload } from 'lucide-react';
import type { RoadmapFeature, RoadmapStep } from '../data/roadmapSteps';

interface VideoWalkthroughSlotProps {
  step: RoadmapStep;
  feature: RoadmapFeature;
}

export function VideoWalkthroughSlot({ step, feature }: VideoWalkthroughSlotProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [customVideoUrls, setCustomVideoUrls] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const attachedUrl = customVideoUrls[feature.slug];

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
  }, [feature.slug]);

  useEffect(() => {
    if (attachedUrl || !isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 1.5;
      });
    }, 150);
    return () => window.clearInterval(interval);
  }, [isPlaying, attachedUrl]);

  const handleTogglePlay = () => {
    if (attachedUrl && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (progress >= 100) {
      setProgress(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleAttachVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomVideoUrls((prev) => ({
      ...prev,
      [feature.slug]: objectUrl,
    }));
    setIsPlaying(false);
    setProgress(0);
  };

  const handleClearVideo = () => {
    const url = customVideoUrls[feature.slug];
    if (url) {
      URL.revokeObjectURL(url);
    }
    setCustomVideoUrls((prev) => {
      const next = { ...prev };
      delete next[feature.slug];
      return next;
    });
    setIsPlaying(false);
    setProgress(0);
  };

  const totalSeconds = 18;
  const elapsedSeconds = Math.round((progress / 100) * totalSeconds);
  const formattedElapsed = `00:${String(elapsedSeconds).padStart(2, '0')}`;

  return (
    <div className="rounded-xl bg-surface-dim border border-outline-variant overflow-hidden">
      <div className="px-4 py-2 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-3">
        <span className="font-label text-[13px] font-semibold text-on-surface truncate">
          {feature.name}
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-xs text-tertiary whitespace-nowrap">
            slot: {feature.slug}.mp4
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/webm"
            onChange={handleAttachVideo}
            className="hidden"
          />
          {attachedUrl ? (
            <button
              type="button"
              onClick={handleClearVideo}
              className="inline-flex items-center gap-1 text-xs font-label text-outline hover:text-on-surface transition-colors whitespace-nowrap cursor-pointer"
              title="Revert to interactive walkthrough slot"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Slot</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1 text-xs font-label text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap cursor-pointer"
              title="Attach MP4 or WebM recording"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Attach MP4</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative aspect-video flex flex-col items-center justify-center p-4 text-center bg-surface-container-lowest overflow-hidden">
        {attachedUrl ? (
          <video
            ref={videoRef}
            src={attachedUrl}
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-contain rounded"
          />
        ) : (
          <>
            {/* Subtle animated walkthrough preview when playing */}
            {isPlaying && (
              <div className="absolute inset-0 pointer-events-none opacity-25 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between text-xs font-mono text-primary">
                  <span>{step.act}</span>
                  <span>STEP {step.num}</span>
                </div>
                <div className="grid grid-cols-3 gap-3 my-auto">
                  <div className="h-16 rounded-lg bg-surface-container border border-primary/30 p-2 text-left">
                    <div className="h-2 w-12 rounded bg-primary/50 mb-2" />
                    <div className="h-3 w-20 rounded bg-on-surface/20" />
                  </div>
                  <div className="h-16 rounded-lg bg-surface-container border border-secondary/30 p-2 text-left">
                    <div className="h-2 w-14 rounded bg-secondary/50 mb-2" />
                    <div className="h-3 w-16 rounded bg-on-surface/20" />
                  </div>
                  <div className="h-16 rounded-lg bg-surface-container border border-tertiary/30 p-2 text-left">
                    <div className="h-2 w-10 rounded bg-tertiary/50 mb-2" />
                    <div className="h-3 w-24 rounded bg-on-surface/20" />
                  </div>
                </div>
                <div className="h-1" />
              </div>
            )}

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause walkthrough preview' : 'Play walkthrough preview'}
              className="relative z-10 w-14 h-14 rounded-full bg-tertiary-container border border-tertiary/50 text-tertiary flex items-center justify-center mb-3 hover:scale-105 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
              )}
            </button>

            <span className="relative z-10 font-title text-[15px] font-semibold text-on-surface mb-1">
              {isPlaying
                ? 'Demo Video Slot Active (Attach MP4/WebM Recording)'
                : 'Interface Video Walkthrough Slot'}
            </span>
            <span className="relative z-10 font-body text-[13px] text-on-surface-variant max-w-md">
              {feature.desc}
            </span>

            {/* Bottom scrubber bar */}
            <div className="absolute inset-x-0 bottom-0 px-4 py-2 bg-surface/85 border-t border-outline-variant/60 flex items-center gap-3">
              <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                {formattedElapsed} / 00:{totalSeconds}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="Walkthrough timeline"
                className="flex-1 accent-tertiary h-1 bg-surface-container-high rounded-lg cursor-pointer"
              />
              <span className="font-mono text-[11px] text-tertiary">
                {isPlaying ? 'Playing' : progress > 0 && progress < 100 ? 'Paused' : 'Ready'}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
