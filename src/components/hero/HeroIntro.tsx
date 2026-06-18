'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { HeroContent } from './HeroContent';
import { PortraitStage } from './PortraitStage';
import { ScrollIndicator } from './ScrollIndicator';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

gsap.registerPlugin(useGSAP);

export function HeroIntro() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            '.hero-bg-gradient',
            '.ambient-portrait',
            '.portrait-frame',
            '.hero-tagline',
            '.hero-name-line',
            '.hero-subtitle',
            '.hero-ctas',
            '.hero-chips',
            '.scroll-indicator',
          ],
          { opacity: 1, y: 0, scale: 1 },
        );
        return;
      }

      gsap.set(
        [
          '.hero-bg-gradient',
          '.ambient-portrait',
          '.portrait-frame',
          '.hero-tagline',
          '.hero-name-line',
          '.hero-subtitle',
          '.hero-ctas',
          '.hero-chips',
          '.scroll-indicator',
        ],
        { opacity: 0 },
      );

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('.hero-bg-gradient', { opacity: 0 }, { opacity: 1, duration: 1.2 })
        .fromTo(
          '.ambient-portrait',
          { opacity: 0, scale: 1.1 },
          { opacity: 1, scale: 1, duration: 1.4 },
          '-=0.8',
        )
        .fromTo(
          '.portrait-frame',
          { opacity: 0, scale: 0.92, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1.2 },
          '-=0.6',
        )
        .fromTo(
          '.hero-tagline',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4',
        )
        .fromTo(
          '.hero-name-line',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
          '-=0.5',
        )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4',
        )
        .fromTo(
          '.hero-ctas',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.3',
        )
        .fromTo(
          '.hero-chips',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.2',
        )
        .fromTo(
          '.scroll-indicator',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.1',
        );
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex min-h-dvh items-center overflow-hidden bg-cinematic-bg"
      aria-label="Hero introduction"
    >
      {/* Background gradients */}
      <div
        className="hero-bg-gradient hero-animate-pending pointer-events-none absolute inset-0 bg-hero-gradient"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-[0.04]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-cinematic-bg"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 grid min-h-dvh items-center gap-8 py-20 sm:py-24 lg:grid-cols-2 lg:gap-12">
        {/* On mobile: content first, portrait hidden or after */}
        <HeroContent />
        <PortraitStage />
      </div>

      <ScrollIndicator targetId="#about" />
    </section>
  );
}
