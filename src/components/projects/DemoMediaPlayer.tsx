'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { Maximize2, Pause, Play } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

interface DemoMediaPlayerProps {
  src: string;
  alt: string;
  poster?: string;
  mediaType?: 'gif' | 'webp';
  className?: string;
  priority?: boolean;
  onExpand?: () => void;
}

export function DemoMediaPlayer({
  src,
  alt,
  poster,
  mediaType = 'gif',
  className,
  priority = false,
  onExpand,
}: DemoMediaPlayerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(!prefersReducedMotion);
  const [gifKey, setGifKey] = useState(0);
  useEffect(() => {
    setPlaying(!prefersReducedMotion);
  }, [prefersReducedMotion]);

  const togglePlay = useCallback(() => {
    if (prefersReducedMotion) return;

    if (playing) {
      setPlaying(false);
    } else {
      setGifKey((k) => k + 1);
      setPlaying(true);
    }
  }, [playing, prefersReducedMotion]);

  const baseSrc = src.split('?')[0];
  const posterSrc = poster?.split('?')[0];
  const showAnimated =
    !prefersReducedMotion &&
    playing &&
    (mediaType === 'webp' || mediaType === 'gif');
  const imageSrc =
    showAnimated && mediaType === 'gif'
      ? `${baseSrc}?v=${gifKey}`
      : posterSrc ?? (prefersReducedMotion || !playing ? posterSrc : baseSrc);

  return (
    <div
      className={cn(
        'group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-cinematic-elevated',
        className,
      )}
    >
      {mediaType === 'webp' && showAnimated ? (
        <video
          src={baseSrc}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-top"
          aria-label={alt}
        />
      ) : imageSrc ? (
        <Image
          src={imageSrc.split('?')[0]}
          alt={alt}
          fill
          unoptimized={mediaType === 'gif'}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-opacity duration-300"
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-cinematic-elevated">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-muted">
            Demo paused
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinematic-bg/60 via-transparent to-transparent" />

      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause demo' : 'Play demo'}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-2 sm:py-1.5 min-h-[40px] font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
          >
            {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
            {playing ? 'Pause' : 'Play'}
          </button>
        )}

        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            aria-label="Expand demo fullscreen"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cinematic-bg/80 px-3 py-2 sm:py-1.5 min-h-[40px] font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
          >
            <Maximize2 size={12} aria-hidden="true" />
            Expand
          </button>
        )}
      </div>
    </div>
  );
}
