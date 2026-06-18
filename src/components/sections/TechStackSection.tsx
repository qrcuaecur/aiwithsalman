'use client';

import { techStackGroups } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function TechStackSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="tech-stack" className="section-surface py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          label="Technical Stack"
          title="Tools & technologies"
          subtitle="The languages, frameworks, and platforms I use to build intelligent production systems."
          align="center"
        />

        <div className="mx-auto grid max-w-5xl gap-8">
          {Object.entries(techStackGroups).map(([group, items], groupIndex) => (
            <motion.div
              key={group}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.08, duration: 0.5 }}
            >
              <p className="section-label mb-4 text-center text-[10px] text-cinematic-muted">
                {group}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {items.map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="chip-mono px-4 py-2 text-sm"
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: groupIndex * 0.08 + i * 0.03, duration: 0.35 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
