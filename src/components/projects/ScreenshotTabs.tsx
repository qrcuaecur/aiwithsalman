'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ScreenshotTabsProps {
  items: { src: string; alt: string; caption: string }[];
  className?: string;
  priority?: boolean;
  onExpand?: (index: number) => void;
}

export function ScreenshotTabs({
  items,
  className,
  priority = false,
  onExpand,
}: ScreenshotTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') goTo(activeIndex + 1);
      if (event.key === 'ArrowLeft') goTo(activeIndex - 1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goTo]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goTo(activeIndex + 1);
      } else {
        goTo(activeIndex - 1);
      }
    }
  };

  const active = items[activeIndex];

  return (
    <div className={cn('space-y-3', className)}>
      {/* Horizontal scroll tabs on mobile */}
      <div
        role="tablist"
        aria-label="Screenshot gallery"
        className="mobile-scroll-row sm:flex sm:flex-wrap sm:gap-2"
      >
        {items.map((item, index) => (
          <button
            key={item.caption}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-200 cursor-pointer whitespace-nowrap min-h-[36px]',
              index === activeIndex
                ? 'border-cinematic-orange/40 bg-cinematic-orange/10 text-white'
                : 'border-white/10 bg-white/[0.04] text-cinematic-muted hover:border-white/20 hover:text-white',
            )}
          >
            {item.caption}
          </button>
        ))}
      </div>

      <button
        type="button"
        role="tabpanel"
        aria-label={`${active.caption} screenshot — click to expand`}
        onClick={() => onExpand?.(activeIndex)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-cinematic-elevated cursor-pointer transition-colors duration-200 hover:border-cinematic-orange/30"
      >
        {items.map((item, index) => (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            fill
            priority={priority && index === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className={cn(
              'object-cover object-top transition-opacity duration-300',
              index === activeIndex ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-cinematic-bg/70 to-transparent px-4 py-3 text-left">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-orange">
            {active.caption}
          </p>
        </div>

        {/* Dot indicators for mobile */}
        {items.length > 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 sm:hidden">
            {items.map((_, i) => (
              <span
                key={i}
                className={cn(
                  'h-1.5 w-1.5 rounded-full transition-colors duration-200',
                  i === activeIndex ? 'bg-cinematic-orange' : 'bg-white/25',
                )}
              />
            ))}
          </div>
        )}
      </button>
    </div>
  );
}
