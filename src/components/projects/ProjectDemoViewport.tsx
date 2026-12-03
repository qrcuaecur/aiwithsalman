'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Loader2, Maximize2, Pause, Play } from 'lucide-react';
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
  const rootRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [painted, setPainted] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(priority);

  const { preview, outline, title } = project;
  const hasVideo = Boolean(preview?.video);

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover)').matches);
  }, []);

  // Warm the video once the card is near the viewport so hover is not a cold start.
  useEffect(() => {
    if (!hasVideo || prefersReducedMotion || shouldLoad) return;
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasVideo, prefersReducedMotion, shouldLoad]);

  const startPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    setShouldLoad(true);
    setBuffering(true);

    try {
      if (video.readyState < 2) {
        video.load();
        await new Promise<void>((resolve, reject) => {
          const onReady = () => {
            cleanup();
            resolve();
          };
          const onError = () => {
            cleanup();
            reject(new Error('Video failed to load'));
          };
          const cleanup = () => {
            video.removeEventListener('loadeddata', onReady);
            video.removeEventListener('error', onError);
          };
          video.addEventListener('loadeddata', onReady, { once: true });
          video.addEventListener('error', onError, { once: true });
        });
      }

      await video.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setPainted(false);
      setBuffering(false);
    }
  }, [hasVideo]);

  const stopPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    // Keep the last painted frame under the poster fade — do not seek to 0
    // (early frames of raw captures were often blank white).
    setPlaying(false);
    setPainted(false);
    setBuffering(false);
  }, []);

  const hoverPlays = canHover && !prefersReducedMotion && hasVideo;
  // Never reveal the video layer until a real frame has painted.
  const showVideo = hasVideo && playing && painted;

  return (
    <div ref={rootRef} className={cn('browser-frame', className)}>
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
              'object-cover object-top transition-opacity duration-300',
              showVideo ? 'opacity-0' : 'opacity-100',
            )}
          />

          {hasVideo && shouldLoad && !prefersReducedMotion && (
            <video
              ref={videoRef}
              src={preview.video}
              poster={preview.poster}
              muted
              loop
              playsInline
              preload={priority ? 'auto' : 'metadata'}
              onPlaying={() => {
                setPainted(true);
                setBuffering(false);
              }}
              onWaiting={() => setBuffering(true)}
              className={cn(
                'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300',
                showVideo ? 'opacity-100' : 'opacity-0',
              )}
              aria-hidden="true"
              tabIndex={-1}
            />
          )}

          {buffering && !showVideo && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-cinematic-bg/20">
              <Loader2
                size={22}
                className="animate-spin text-white"
                aria-hidden="true"
              />
              <span className="sr-only">Loading preview</span>
            </div>
          )}

          <div
            className={cn(
              'absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 transition-opacity duration-300',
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
