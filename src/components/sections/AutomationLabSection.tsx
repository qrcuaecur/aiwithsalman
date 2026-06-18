'use client';

import { automationLabItems } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function AutomationLabSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="automation-lab" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cinematic-orange/5 via-transparent to-cinematic-blue/5"
        aria-hidden="true"
      />

      <div className="section-container relative">
        <SectionHeading
          label="AI Automation Lab"
          title="What I build"
          subtitle="Intelligent systems that automate workflows, integrate APIs, and deliver production-ready AI products."
          align="center"
        />

        <div className="relative mb-12 hidden md:block" aria-hidden="true">
          <svg
            className="h-[60px] w-full"
            viewBox="0 0 800 60"
            preserveAspectRatio="none"
            fill="none"
          >
            {prefersReducedMotion ? (
              <>
                <path
                  d="M 0 30 Q 200 10 400 30 T 800 30"
                  stroke="rgba(232,122,58,0.3)"
                  strokeWidth="1"
                />
                {[0, 200, 400, 600, 800].map((x) => (
                  <circle key={x} cx={x} cy={30} r={4} fill="rgba(232,122,58,0.6)" />
                ))}
              </>
            ) : (
              <>
                <motion.path
                  d="M 0 30 Q 200 10 400 30 T 800 30"
                  stroke="rgba(232,122,58,0.3)"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                />
                {[0, 200, 400, 600, 800].map((x, i) => (
                  <motion.circle
                    key={x}
                    cx={x}
                    cy={30}
                    r={4}
                    fill="rgba(232,122,58,0.6)"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2, duration: 0.5 }}
                  />
                ))}
              </>
            )}
          </svg>
        </div>

        <div className="mb-8 flex justify-center gap-2 md:hidden" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-cinematic-orange/50"
            />
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automationLabItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.6 }}
            >
              <GlassCard hover className="group relative h-full overflow-hidden p-6 cursor-pointer">
                <div
                  className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-cinematic-orange/5 blur-2xl transition-colors duration-200 group-hover:bg-cinematic-orange/10"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p className="section-label mb-3 text-[10px] text-cinematic-muted">
                    Capability {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mb-2 text-base font-semibold text-white">{item.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-cinematic-muted">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cinematic-orange/20 bg-cinematic-orange/5 px-2.5 py-1 font-mono text-xs text-cinematic-orange/80 transition-colors duration-200 group-hover:border-cinematic-orange/35"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
