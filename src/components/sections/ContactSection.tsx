import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-surface section-pad border-b-0"
    >
      <div className="section-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="section-label mb-4">Contact</p>
          <h2
            id="contact-heading"
            className="text-balance font-display text-4xl font-medium leading-[1.05] text-white sm:text-5xl lg:text-6xl"
          >
            {profile.contact.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-cinematic-muted lg:text-lg">
            {profile.contact.subtext}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button variant="primary" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" />
              Let&apos;s Work Together
            </Button>
            <Button
              variant="secondary"
              href={profile.github}
              external
              ariaLabel="GitHub profile (opens in a new tab)"
            >
              <Github size={18} aria-hidden="true" />
              GitHub
            </Button>
            <Button
              variant="secondary"
              href={profile.linkedin}
              external
              ariaLabel="LinkedIn profile (opens in a new tab)"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </Button>
          </div>

          <p className="mt-8 break-words font-mono text-sm text-cinematic-muted">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-cinematic-orange"
            >
              {profile.email}
            </a>
          </p>
          <p className="font-mono text-xs text-cinematic-subtle">
            I typically respond within 24 hours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
