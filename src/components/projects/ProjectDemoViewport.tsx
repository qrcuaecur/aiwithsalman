'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize2, Pause, Play } from 'lucide-react';
import type { ProjectPreview } from '@/data/projects';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

interface ProjectDemoViewportProps {
  preview: ProjectPreview;
  title: string;
  liveUrl: string;
  priority?: boolean;
  onExpand?: () => void;
  className?: string;
}

function hostnameFromUrl(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function ProjectDemoViewport({
  preview,
  title,
  liveUrl,
  priority = false,
  onExpand,
  className,
}: ProjectDemoViewportProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const hasVideo = Boolean(preview.video);

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches);
  }, []);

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
    if (!isTouch && !prefersReducedMotion) startPlay();
  };

  const handleMouseLeave = () => {
    if (!isTouch && !prefersReducedMotion) stopPlay();
  };

  const handleTap = () => {
    if (prefersReducedMotion || !hasVideo) return;
    togglePlay();
  };

  const showVideo = hasVideo && videoReady && playing && !prefersReducedMotion;
  const hostname = hostnameFromUrl(liveUrl);

  return (
    <div className={cn('browser-frame', className)}>
      <div className="browser-frame-bar">
        <div className="browser-frame-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-frame-url">{hostname}</div>
      </div>

      <div
        className="group relative aspect-video w-full overflow-hidden bg-cinematic-elevated cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleTap}
        role="button"
        tabIndex={0}
        aria-label={`${title} demo — ${playing ? 'pause' : 'hover or tap to play'}`}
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
            'object-cover object-top transition-opacity duration-500',
            showVideo ? 'opacity-0' : 'opacity-100',
          )}
        />

        {hasVideo && !prefersReducedMotion && (
          <video
            ref={videoRef}
            src={preview.video}
            muted
            loop
            playsInline
            preload={priority ? 'metadata' : 'none'}
            onLoadedData={() => setVideoReady(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500',
              showVideo ? 'opacity-100' : 'opacity-0',
            )}
            aria-hidden="true"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinematic-bg/50 via-transparent to-transparent" />

        {/* Subtle play glyph — visible on hover when idle */}
        {hasVideo && !prefersReducedMotion && !playing && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-cinematic-bg/60 backdrop-blur-sm">
              <Play size={18} className="ml-0.5 text-white" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Controls — hover/tap only */}
        {hasVideo && !prefersReducedMotion && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              aria-label={playing ? 'Pause demo' : 'Play demo'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
            >
              {playing ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              {playing ? 'Pause' : 'Play'}
            </button>

            {onExpand && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand();
                }}
                aria-label="Expand demo fullscreen"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
              >
                <Maximize2 size={12} aria-hidden="true" />
                Expand
              </button>
            )}
          </div>
        )}

        {/* Mobile: always show expand when playing */}
        {isTouch && onExpand && playing && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
            aria-label="Expand demo fullscreen"
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm cursor-pointer"
          >
            <Maximize2 size={12} aria-hidden="true" />
            Expand
          </button>
        )}
      </div>
    </div>
  );
}
