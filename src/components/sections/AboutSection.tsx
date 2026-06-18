'use client';

import { Award } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { RevealText } from '@/components/ui/RevealText';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function AboutSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="about" className="section-container py-16 sm:py-24 lg:py-32">
      <SectionHeading
        label="About"
        title={profile.about.headline}
        subtitle="AI automation engineer, backend developer, and researcher building production-ready intelligent systems."
      />

      <div className="mb-8 sm:mb-10 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3">
        {profile.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <GlassCard className="p-5 text-center sm:text-left">
              <p className="font-display text-3xl text-gradient-orange">{stat.value}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-cinematic-muted">
                {stat.label}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 sm:gap-12 lg:grid-cols-[1fr_280px] lg:gap-16 items-start">
        <div className="space-y-6">
          {profile.about.paragraphs.map((paragraph, i) => (
            <RevealText
              key={i}
              text={paragraph}
              className="text-base sm:text-lg text-cinematic-muted leading-relaxed"
              delay={i * 0.1}
            />
          ))}

          <div className="grid gap-3 sm:gap-4 pt-4 sm:grid-cols-2">
            {profile.about.highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <GlassCard hover className="h-full p-5 sm:p-6 cursor-pointer">
                  <h3 className="mb-2 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-cinematic-muted">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-start gap-3">
              <Award
                className="mt-0.5 flex-shrink-0 text-cinematic-orange"
                size={22}
                aria-hidden="true"
              />
              <div>
                <p className="section-label mb-2 text-[10px]">Certification</p>
                <h3 className="text-sm font-semibold text-white">
                  {profile.certification.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-cinematic-muted">
                  {profile.certification.description}
                </p>
                <p className="mt-3 font-mono text-xs text-cinematic-orange">
                  {profile.certification.status}
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.aside>
      </div>
    </section>
  );
}
