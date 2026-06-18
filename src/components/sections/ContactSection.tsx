'use client';

import { Mail, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useLenisScroll } from '@/context/LenisContext';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function ContactSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const scrollTo = useLenisScroll();

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinematic-orange/8 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="section-container relative">
        <SectionHeading
          label="Contact"
          title={profile.contact.headline}
          subtitle={profile.contact.subtext}
          align="center"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <GlassCard className="mx-auto max-w-2xl p-6 sm:p-8 lg:p-10">
            {/* Buttons: stacked on mobile, row on desktop */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <MagneticButton
                variant="primary"
                href={`mailto:${profile.email}`}
                external
                ariaLabel="Send email"
              >
                <Mail size={16} aria-hidden="true" />
                Email Me
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                href={profile.github}
                external
                ariaLabel="Visit GitHub profile"
              >
                <Github size={16} aria-hidden="true" />
                GitHub
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                href={profile.linkedin}
                external
                ariaLabel="Visit LinkedIn profile"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </MagneticButton>
            </div>

            <div className="border-t border-white/8 pt-5 sm:pt-6 text-center">
              <p className="font-mono text-sm text-cinematic-orange break-all sm:break-normal">{profile.email}</p>
              <p className="mt-2 font-mono text-xs text-cinematic-muted">
                I typically respond within 24 hours.
              </p>
            </div>
          </GlassCard>
        </motion.div>

        <footer className="mt-12 sm:mt-16 text-center safe-bottom">
          <nav aria-label="Footer navigation" className="mb-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
            {[
              { href: '#automation-lab', label: 'Automation Lab' },
              { href: '#tech-stack', label: 'Tech Stack' },
            ].map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="font-mono text-xs uppercase tracking-[0.12em] text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] flex items-center"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <p className="text-sm text-cinematic-muted">
            © {new Date().getFullYear()} {profile.name.full}. AI Automation Engineer.
          </p>
        </footer>
      </div>
    </section>
  );
}
