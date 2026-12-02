'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { LenisContext } from '@/context/LenisContext';

function nativeScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    if (typeof target === 'string') {
      const element = document.querySelector<HTMLElement>(target);
      if (!element) return;

      // Both paths honour scroll-margin-top on sections, which clears the sticky nav.
      if (lenisRef.current) {
        lenisRef.current.scrollTo(element);
      } else {
        element.scrollIntoView({ behavior: nativeScrollBehavior() });
      }
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: nativeScrollBehavior() });
    } else {
      target.scrollIntoView({ behavior: nativeScrollBehavior() });
    }
  }, []);

  const contextValue = useMemo(() => ({ scrollTo }), [scrollTo]);

  return (
    <LenisContext.Provider value={contextValue}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
