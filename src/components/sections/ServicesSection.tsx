'use client';

import { serviceSteps, serviceAreas } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function ServicesSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="services" className="section-container py-16 sm:py-24 lg:py-32">
      <SectionHeading
        label="Services"
        title="How I work"
        subtitle="A proven process for building automation solutions that deliver measurable business value."
      />

      {/* Steps with connecting line on mobile */}
      <div className="mb-8 sm:mb-12 relative">
        {/* Vertical connecting line on mobile */}
        <div className="absolute left-7 top-0 bottom-0 w-px bg-cinematic-orange/20 sm:hidden" aria-hidden="true" />

        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceSteps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative"
            >
              <GlassCard hover className="h-full p-5 sm:p-6 cursor-pointer">
                <div className="flex items-start gap-4 sm:block">
                  {/* Step number - circle on mobile for connecting line */}
                  <div className="sm:mb-3">
                    <p className="font-display text-2xl sm:text-3xl text-cinematic-orange/60 relative z-10 bg-cinematic-surface sm:bg-transparent rounded-full w-10 h-10 sm:w-auto sm:h-auto flex items-center justify-center sm:block">
                      {step.number}
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-1.5 sm:mb-2 text-base font-semibold text-white">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-cinematic-muted">{step.description}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <GlassCard className="p-5 sm:p-6 lg:p-8">
        <h3 className="section-label mb-4 text-cinematic-muted">Service Areas</h3>
        <ul className="grid gap-2.5 sm:gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area, i) => (
            <motion.li
              key={area}
              className="flex items-center gap-2 text-sm text-cinematic-text/80"
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cinematic-orange" />
              {area}
            </motion.li>
          ))}
        </ul>
      </GlassCard>
    </section>
  );
}
