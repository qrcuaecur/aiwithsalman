'use client';

import Image from 'next/image';
import { profile } from '@/data/profile';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface PortraitFrameProps {
  className?: string;
}

export function PortraitFrame({ className = '' }: PortraitFrameProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const parallaxRef = useMouseParallax<HTMLDivElement>({
    strength: 0.025,
    enabled: !prefersReducedMotion,
  });

  return (
    <div
      ref={parallaxRef}
      className={`portrait-frame hero-animate-pending relative ${prefersReducedMotion ? '' : 'animate-float'} ${className}`}
    >
      {/* Warm glow behind portrait */}
      <div
        className="absolute -inset-8 rounded-3xl bg-cinematic-orange/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Glass frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-sm shadow-[0_32px_64px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
        {/* Holographic edge lighting */}
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(232,122,58,0.15) 0%, transparent 40%, transparent 60%, rgba(74,125,255,0.12) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Light sweep */}
        {!prefersReducedMotion && (
          <div
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
            aria-hidden="true"
          >
            <div className="absolute inset-y-0 w-1/3 animate-light-sweep bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        )}

        {/* Portrait image */}
        <div className="relative aspect-[3/4] w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[380px] xl:max-w-[420px]">
          <Image
            src={profile.portrait}
            alt={`${profile.name.full} — professional portrait`}
            fill
            priority
            sizes="(max-width: 768px) 280px, 420px"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* Reflection layer */}
      <div
        className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-3/4 -translate-x-1/2 opacity-20"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to bottom, rgba(232,122,58,0.3), transparent)',
          filter: 'blur(12px)',
        }}
      />
    </div>
  );
}
