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
    <div className="hero-content flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
      <div className="hero-tagline hero-animate-pending mb-4 sm:mb-6 flex items-center gap-2 justify-center lg:justify-start">
        <span className="inline-flex items-center gap-2 rounded-full border border-cinematic-orange/25 bg-cinematic-orange/5 px-3 sm:px-4 py-1.5 sm:py-2 font-mono text-[10px] sm:text-xs text-cinematic-orange">
          <span className="text-cinematic-muted">$</span>
          <span>ai --build production</span>
          {!prefersReducedMotion && (
            <span className="terminal-caret inline-block h-3.5 w-px bg-cinematic-orange" />
          )}
        </span>
      </div>

      <div className="hero-name mb-4 sm:mb-6 space-y-0">
        {([profile.name.first, profile.name.middle, profile.name.last] as const).map(
          (part, index) => (
            <h1
              key={part}
              className={`hero-name-line hero-animate-pending font-display text-4xl font-medium leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl ${
                index === 0 ? 'text-gradient-orange' : 'text-white'
              }`}
            >
              {part}
            </h1>
          ),
        )}
      </div>

      <p className="hero-subtitle hero-animate-pending mb-6 sm:mb-8 max-w-xl text-sm sm:text-base leading-relaxed text-cinematic-muted sm:text-lg mx-auto lg:mx-0 px-1 sm:px-0">
        {profile.subtitle}
      </p>

      <div className="hero-ctas hero-animate-pending mb-6 sm:mb-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:justify-center lg:justify-start px-1 sm:px-0">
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

      {/* Scrollable chips on mobile, wrapping on desktop */}
      <div className="hero-chips hero-animate-pending mobile-scroll-row sm:flex sm:flex-wrap sm:gap-2 sm:justify-center lg:justify-start">
        {profile.credibilityChips.map((chip) => (
          <span key={chip} className="chip-mono whitespace-nowrap">
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
