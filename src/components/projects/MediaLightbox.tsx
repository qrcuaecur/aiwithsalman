'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DemoMediaPlayer } from './DemoMediaPlayer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export type LightboxItem =
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'animated'; src: string; alt: string; poster?: string; mediaType?: 'gif' | 'webp' }
  | { kind: 'video'; src: string; alt: string; poster?: string };

interface MediaLightboxProps {
  items: LightboxItem[];
  initialIndex?: number;
  open: boolean;
  onClose: () => void;
  /** Accessible name for the dialog. */
  label?: string;
}

export function MediaLightbox({
  items,
  initialIndex = 0,
  open,
  onClose,
  label = 'Media viewer',
}: MediaLightboxProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(initialIndex);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);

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

    // Move focus into the dialog and hand it back to the trigger on close.
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    document.documentElement.classList.add('scroll-locked');
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open, items.length, onClose]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 60) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  if (!open || items.length === 0) return null;

  const current = items[index];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cinematic-bg/95 p-3 sm:p-4 backdrop-blur-md safe-bottom"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          data-lenis-prevent
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Close button - repositioned for mobile thumb reach */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-full border border-white/15 bg-cinematic-elevated p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-white transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer"
          >
            <X size={20} aria-hidden="true" />
          </button>

          {items.length > 1 && (
            <>
              {/* Desktop side arrows */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-cinematic-elevated p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-white transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer hidden sm:flex"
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
                className="absolute right-3 sm:right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-cinematic-elevated p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-white transition-colors duration-200 hover:border-cinematic-orange/40 cursor-pointer hidden sm:flex"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>

              {/* Mobile bottom controls */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-6 sm:hidden safe-bottom">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous image"
                  className="rounded-full border border-white/15 bg-cinematic-elevated p-3 min-w-[48px] min-h-[48px] flex items-center justify-center text-white"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <p className="font-mono text-xs text-cinematic-muted">
                  {index + 1} / {items.length}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next image"
                  className="rounded-full border border-white/15 bg-cinematic-elevated p-3 min-w-[48px] min-h-[48px] flex items-center justify-center text-white"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          <div
            className={cn(
              'relative w-full max-w-5xl',
              current.kind === 'animated' || current.kind === 'video' ? '' : 'aspect-video',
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
            ) : current.kind === 'video' ? (
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-cinematic-elevated">
                {current.poster && (
                  <Image
                    src={current.poster}
                    alt=""
                    fill
                    className="object-cover object-top"
                    aria-hidden="true"
                  />
                )}
                <video
                  key={current.src}
                  src={current.src}
                  poster={current.poster}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="relative z-[1] h-full w-full object-cover object-top bg-transparent"
                  aria-label={current.alt}
                />
              </div>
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

            {/* Desktop counter */}
            {!prefersReducedMotion && items.length > 1 && (
              <p className="mt-3 text-center font-mono text-xs text-cinematic-muted hidden sm:block">
                {index + 1} / {items.length}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
