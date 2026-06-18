'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import { profile } from '@/data/profile';
import { PortraitFrame } from './PortraitFrame';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const CinematicLayer = dynamic(
  () => import('./CinematicLayer').then((m) => m.CinematicLayer),
  { ssr: false },
);

export function PortraitStage() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="portrait-stage relative hidden md:flex items-center justify-center w-full h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[520px] order-1 lg:order-2">
      {/* Ambient blurred portrait background */}
      <div
        className="ambient-portrait hero-animate-pending pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative h-[120%] w-[120%] hero-ambient-portrait">
          <Image
            src={profile.portrait}
            alt=""
            fill
            sizes="800px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>

      {/* Monitor-blue side glow */}
      <div
        className="pointer-events-none absolute -left-16 top-1/4 h-64 w-64 rounded-full bg-cinematic-blue/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Warm orange radial glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cinematic-orange/15 blur-3xl"
        aria-hidden="true"
      />

      {/* 3D particle layer */}
      {!prefersReducedMotion && <CinematicLayer />}

      {/* Main portrait frame */}
      <PortraitFrame />
    </div>
  );
}
