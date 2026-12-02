'use client';

import { ArrowRight, Github } from 'lucide-react';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/Button';
import { useLenisScroll } from '@/context/LenisContext';

/** Stagger position within the hero entrance, in milliseconds. */
function step(ms: number) {
  return { '--intro-step': `${ms}ms` } as React.CSSProperties;
}

export function HeroContent() {
  const scrollTo = useLenisScroll();

  return (
    <div className="flex flex-col pb-10 pt-28 sm:pt-32 md:w-1/2 md:py-28 md:pr-10">
      <p className="intro-item section-label mb-5 sm:mb-6" style={step(0)}>
        {profile.availability}
      </p>

      <h1
        id="hero-heading"
        className="font-display text-[clamp(3.25rem,17vw,5.5rem)] font-medium uppercase leading-[0.92] tracking-[-0.01em] md:text-[clamp(3.25rem,8.2vw,9.5rem)]"
      >
        <span className="intro-item block text-white" style={step(80)}>
          {profile.name.first}
        </span>{' '}
        <span className="intro-item block text-cinematic-orange" style={step(160)}>
          {profile.name.last}
        </span>
      </h1>

      <p
        className="intro-item mt-6 max-w-[34rem] text-pretty text-base leading-relaxed text-cinematic-muted sm:text-lg lg:mt-8"
        style={step(260)}
      >
        {profile.subtitle}
      </p>

      <div
        className="intro-item mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10"
        style={step(340)}
      >
        <Button
          variant="primary"
          href="#projects"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('#projects');
          }}
          className="w-full sm:w-auto"
        >
          View Projects
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform duration-200 ease-out-quart group-hover:translate-x-0.5"
          />
        </Button>
        <Button
          variant="secondary"
          href={profile.github}
          external
          ariaLabel="Explore GitHub (opens in a new tab)"
          className="w-full sm:w-auto"
        >
          <Github size={18} aria-hidden="true" />
          Explore GitHub
        </Button>
      </div>
    </div>
  );
}
