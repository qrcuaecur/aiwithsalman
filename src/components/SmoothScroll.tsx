'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { LenisContext } from '@/context/LenisContext';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement) => {
      if (typeof target === 'string') {
        const element = document.querySelector(target);
        if (!element) return;

        if (lenisRef.current) {
          lenisRef.current.scrollTo(element as HTMLElement, { offset: -88 });
        } else {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target);
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [],
  );

  const contextValue = useMemo(() => ({ scrollTo }), [scrollTo]);

  return (
    <LenisContext.Provider value={contextValue}>
      <div className="noise-overlay" aria-hidden="true" />
      {children}
    </LenisContext.Provider>
  );
}
