'use client';

import { profile } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useLenisScroll } from '@/context/LenisContext';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { ArrowRight, Github, Mail } from 'lucide-react';

interface HeroContentProps {
  onScrollToProjects?: () => void;
  onScrollToContact?: () => void;
}

export function HeroContent({ onScrollToProjects, onScrollToContact }: HeroContentProps) {
  const scrollTo = useLenisScroll();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="hero-content flex flex-col justify-center">
      <div className="hero-tagline hero-animate-pending mb-6 flex items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-cinematic-orange/25 bg-cinematic-orange/5 px-4 py-2 font-mono text-xs text-cinematic-orange">
          <span className="text-cinematic-muted">$</span>
          <span>ai --build production</span>
          {!prefersReducedMotion && (
            <span className="terminal-caret inline-block h-3.5 w-px bg-cinematic-orange" />
          )}
        </span>
      </div>

      <div className="hero-name mb-6 space-y-0">
        {([profile.name.first, profile.name.middle, profile.name.last] as const).map(
          (part, index) => (
            <h1
              key={part}
              className={`hero-name-line hero-animate-pending font-display text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl ${
                index === 0 ? 'text-gradient-orange' : 'text-white'
              }`}
            >
              {part}
            </h1>
          ),
        )}
      </div>

      <p className="hero-subtitle hero-animate-pending mb-8 max-w-xl text-base leading-relaxed text-cinematic-muted sm:text-lg">
        {profile.subtitle}
      </p>

      <div className="hero-ctas hero-animate-pending mb-8 flex flex-wrap gap-3">
        <MagneticButton
          variant="primary"
          onClick={onScrollToProjects ?? (() => scrollTo('#projects'))}
          ariaLabel="View projects"
        >
          View Projects
          <ArrowRight size={16} aria-hidden="true" />
        </MagneticButton>
        <MagneticButton
          variant="secondary"
          href={profile.github}
          external
          ariaLabel="Explore GitHub profile"
        >
          <Github size={16} aria-hidden="true" />
          Explore GitHub
        </MagneticButton>
        <MagneticButton
          variant="ghost"
          onClick={onScrollToContact ?? (() => scrollTo('#contact'))}
          ariaLabel="Contact me"
        >
          <Mail size={16} aria-hidden="true" />
          Contact Me
        </MagneticButton>
      </div>

      <div className="hero-chips hero-animate-pending flex flex-wrap gap-2">
        {profile.credibilityChips.map((chip) => (
          <span key={chip} className="chip-mono">
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
