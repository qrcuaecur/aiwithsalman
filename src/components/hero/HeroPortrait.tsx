'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { profile } from '@/data/profile';

/** Maximum pointer-parallax travel in pixels. Kept small on purpose. */
const PARALLAX_RANGE = 6;

export function HeroPortrait() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    // Parallax only for mouse users on desktop layouts who have not asked for less motion.
    const eligible = window.matchMedia(
      '(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)',
    );

    const onMove = (event: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      const dx = event.clientX / window.innerWidth - 0.5;
      const dy = event.clientY / window.innerHeight - 0.5;
      x.set(-dx * PARALLAX_RANGE * 2);
      y.set(-dy * PARALLAX_RANGE);
    };

    const sync = () => {
      window.removeEventListener('pointermove', onMove);
      if (eligible.matches) {
        window.addEventListener('pointermove', onMove, { passive: true });
      } else {
        x.set(0);
        y.set(0);
      }
    };

    sync();
    eligible.addEventListener('change', sync);

    return () => {
      eligible.removeEventListener('change', sync);
      window.removeEventListener('pointermove', onMove);
    };
  }, [x, y]);

  const { src, width, height, alt } = profile.portrait;

  return (
    <div className="pointer-events-none relative md:absolute md:inset-y-0 md:right-0 md:w-1/2">
      <div
        className="hero-panel-mobile intro-fade absolute inset-0 md:hidden"
        style={{ '--intro-step': '300ms' } as React.CSSProperties}
        aria-hidden="true"
      />
      <div
        className="hero-panel intro-fade absolute inset-0 hidden md:block"
        aria-hidden="true"
      />

      <div
        className="intro-portrait relative mx-auto w-[min(100%,27rem)] md:absolute md:-bottom-2 md:-right-2 md:mx-0 md:h-[min(92svh,78vw)] md:w-auto"
        style={{ '--intro-step': '420ms' } as React.CSSProperties}
      >
        <motion.div className="md:h-full" style={{ x: springX, y: springY }}>
          <Image
            src={src}
            width={width}
            height={height}
            alt={alt}
            priority
            quality={90}
            sizes="(min-width: 768px) 60vw, 100vw"
            draggable={false}
            className="portrait-mask h-auto w-full select-none md:h-full md:w-auto md:max-w-none"
          />
        </motion.div>
      </div>
    </div>
  );
}
