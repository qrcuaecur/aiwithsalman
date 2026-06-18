'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DemoMediaPlayer } from './DemoMediaPlayer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

export type LightboxItem =
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'animated'; src: string; alt: string; poster?: string; mediaType?: 'gif' | 'webp' };

interface MediaLightboxProps {
  items: LightboxItem[];
  initialIndex?: number;
  open: boolean;
  onClose: () => void;
}

export function MediaLightbox({ items, initialIndex = 0, open, onClose }: MediaLightboxProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length);
      if (event.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, items.length, onClose]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  if (!open || items.length === 0) return null;

  const current = items[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-cinematic-bg/95 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Media lightbox"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-cinematic-elevated p-2 text-white transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
      >
        <X size={20} aria-hidden="true" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-cinematic-elevated p-2 text-white transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-cinematic-elevated p-2 text-white transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      )}

      <div
        className={cn(
          'relative w-full max-w-5xl',
          current.kind === 'animated' ? '' : 'aspect-video',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {current.kind === 'animated' ? (
          <DemoMediaPlayer
            src={current.src}
            alt={current.alt}
            poster={current.poster}
            mediaType={current.mediaType ?? 'gif'}
            priority
          />
        ) : (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain bg-cinematic-elevated"
              priority
            />
            {current.caption && (
              <p className="absolute bottom-0 inset-x-0 bg-cinematic-bg/80 px-4 py-2 text-center font-mono text-xs uppercase tracking-[0.15em] text-cinematic-muted">
                {current.caption}
              </p>
            )}
          </div>
        )}

        {!prefersReducedMotion && items.length > 1 && (
          <p className="mt-3 text-center font-mono text-xs text-cinematic-muted">
            {index + 1} / {items.length}
          </p>
        )}
      </div>
    </div>
  );
}
