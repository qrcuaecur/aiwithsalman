'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize2, Pause, Play } from 'lucide-react';
import type { ProjectPreview } from '@/data/projects';
import { ScreenshotTabs } from './ScreenshotTabs';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

interface ProjectDemoViewportProps {
  preview: ProjectPreview;
  title: string;
  priority?: boolean;
  onExpand?: (index: number) => void;
  className?: string;
}

export function ProjectDemoViewport({
  preview,
  title,
  priority = false,
  onExpand,
  className,
}: ProjectDemoViewportProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [hovering, setHovering] = useState(false);
  const hasVideo = Boolean(preview.video);

  useEffect(() => {
    setPlaying(false);
  }, [prefersReducedMotion]);

  const startPlay = useCallback(async () => {
    if (prefersReducedMotion || !videoRef.current || !hasVideo) return;
    try {
      await videoRef.current.play();
      setPlaying(true);
    } catch {
      // autoplay blocked
    }
  }, [prefersReducedMotion, hasVideo]);

  const stopPlay = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    setPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (playing) stopPlay();
    else startPlay();
  }, [playing, startPlay, stopPlay]);

  const handleMouseEnter = () => {
    setHovering(true);
    if (!prefersReducedMotion) startPlay();
  };

  const handleMouseLeave = () => {
    setHovering(false);
    if (!prefersReducedMotion) stopPlay();
  };

  const handleTap = () => {
    if (prefersReducedMotion) return;
    togglePlay();
  };

  const showVideo = hasVideo && videoReady && playing && !prefersReducedMotion;

  return (
    <div className={cn('space-y-3', className)}>
      {preview.clips && preview.clips.length > 0 && (
        <ScreenshotTabs
          items={preview.clips.map((c) => ({
            src: c.src,
            alt: c.alt,
            caption: c.label,
          }))}
          priority={priority}
          onExpand={(index) => onExpand?.(index + 1)}
        />
      )}

      <div
        className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-cinematic-elevated cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleTap}
        role="button"
        tabIndex={0}
        aria-label={`${title} demo preview — ${playing ? 'pause' : 'play'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTap();
          }
        }}
      >
        <Image
          src={preview.poster}
          alt={`${title} preview`}
          fill
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          sizes="(max-width: 768px) 100vw, 50vw"
          className={cn(
            'object-cover object-top transition-opacity duration-300',
            showVideo ? 'opacity-0' : 'opacity-100',
          )}
        />

        {hasVideo && (
          <video
            ref={videoRef}
            src={preview.video}
            muted
            loop
            playsInline
            preload={priority ? 'metadata' : 'none'}
            onLoadedData={() => setVideoReady(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300',
              showVideo ? 'opacity-100' : 'opacity-0',
            )}
            aria-hidden="true"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinematic-bg/60 via-transparent to-transparent" />

        {/* Hover hint */}
        {!playing && !prefersReducedMotion && hasVideo && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="rounded-full border border-white/20 bg-cinematic-bg/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              {hovering ? 'Playing' : 'Hover to preview'}
            </span>
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          {hasVideo && !prefersReducedMotion && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              aria-label={playing ? 'Pause demo' : 'Play demo'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-2 sm:py-1.5 min-h-[40px] font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
            >
              {playing ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              {playing ? 'Pause' : 'Play'}
            </button>
          )}

          {onExpand && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand(0);
              }}
              aria-label="Expand demo fullscreen"
              className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-2 sm:py-1.5 min-h-[40px] font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
            >
              <Maximize2 size={12} aria-hidden="true" />
              Expand
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
