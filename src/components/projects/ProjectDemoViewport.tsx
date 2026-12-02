'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize2, Pause, Play } from 'lucide-react';
import type { Project } from '@/data/projects';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

interface ProjectDemoViewportProps {
  project: Project;
  priority?: boolean;
  onExpand?: () => void;
  className?: string;
}

/** Address shown in the frame bar: the live host, or the repository path. */
function frameAddress(project: Project) {
  const url = project.liveUrl ?? project.githubUrl;
  if (!url) return project.title;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    return project.liveUrl ? host : `${host}${parsed.pathname.replace(/\/$/, '')}`;
  } catch {
    return url;
  }
}

const controlClass =
  'inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-cinematic-bg/90 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:border-white/50';

export function ProjectDemoViewport({
  project,
  priority = false,
  onExpand,
  className,
}: ProjectDemoViewportProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [canHover, setCanHover] = useState(false);

  const { preview, outline, title } = project;
  const hasVideo = Boolean(preview?.video);

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover)').matches);
  }, []);

  const startPlay = useCallback(async () => {
    if (!videoRef.current || !hasVideo) return;
    try {
      await videoRef.current.play();
      setPlaying(true);
    } catch {
      // Playback was blocked; the poster stays visible.
    }
  }, [hasVideo]);

  const stopPlay = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    setPlaying(false);
  }, []);

  // Hover preview is a mouse convenience only; the Play button covers keyboard and touch.
  const hoverPlays = canHover && !prefersReducedMotion && hasVideo;
  const showVideo = hasVideo && videoReady && playing;

  return (
    <div className={cn('browser-frame', className)}>
      <div className="browser-frame-bar">
        <div className="browser-frame-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-frame-url">{frameAddress(project)}</div>
      </div>

      {preview ? (
        <div
          className="group/viewport relative aspect-video w-full overflow-hidden bg-cinematic-elevated"
          onMouseEnter={hoverPlays ? startPlay : undefined}
          onMouseLeave={hoverPlays ? stopPlay : undefined}
        >
          <Image
            src={preview.poster}
            alt={`${title} screenshot`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
            className={cn(
              'object-cover object-top transition-opacity duration-500',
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
              preload="none"
              onLoadedData={() => setVideoReady(true)}
              className={cn(
                'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500',
                showVideo ? 'opacity-100' : 'opacity-0',
              )}
              aria-hidden="true"
              tabIndex={-1}
            />
          )}

          <div
            className={cn(
              'absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 transition-opacity duration-300',
              // Always visible on touch screens; revealed on hover or keyboard focus elsewhere.
              'opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/viewport:opacity-100 [@media(hover:hover)]:group-focus-within/viewport:opacity-100',
            )}
          >
            {hasVideo ? (
              <button
                type="button"
                onClick={playing ? stopPlay : startPlay}
                aria-label={playing ? `Pause ${title} walkthrough` : `Play ${title} walkthrough`}
                className={controlClass}
              >
                {playing ? (
                  <Pause size={14} aria-hidden="true" />
                ) : (
                  <Play size={14} aria-hidden="true" />
                )}
                {playing ? 'Pause' : 'Play'}
              </button>
            ) : (
              <span />
            )}

            {onExpand && (
              <button
                type="button"
                onClick={onExpand}
                aria-label={`Open ${title} media viewer`}
                className={controlClass}
              >
                <Maximize2 size={14} aria-hidden="true" />
                Expand
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex aspect-video w-full flex-col justify-center overflow-hidden bg-cinematic-elevated px-5 py-4 sm:px-7">
          {outline && (
            <>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cinematic-subtle">
                {outline.heading}
              </p>
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 font-mono text-xs text-cinematic-muted sm:grid-cols-2 sm:text-[13px]">
                {outline.items.map((item, index) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="text-cinematic-orange" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
