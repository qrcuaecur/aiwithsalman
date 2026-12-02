import { HeroContent } from './HeroContent';
import { HeroPortrait } from './HeroPortrait';

/**
 * Desktop (md and up): full-viewport hero, copy on the left, portrait on a
 * dark-to-gray panel filling the right half.
 * Mobile: copy first, then the portrait in its own full-bleed panel.
 */
export function HeroIntro() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col overflow-hidden bg-cinematic-bg md:block md:min-h-[max(100svh,40rem)]"
    >
      <div className="section-container relative z-10 md:flex md:min-h-[max(100svh,40rem)] md:items-center">
        <HeroContent />
      </div>
      <HeroPortrait />
    </section>
  );
}
