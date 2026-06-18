'use client';

import {
  Brain,
  Server,
  Workflow,
  BarChart3,
  Layout,
  Cloud,
} from 'lucide-react';
import { expertiseCategories } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const iconMap = {
  brain: Brain,
  server: Server,
  workflow: Workflow,
  chart: BarChart3,
  layout: Layout,
  cloud: Cloud,
} as const;

export function ExpertiseSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="expertise" className="section-surface py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          label="Expertise"
          title="Systems I design and build"
          subtitle="Focus areas across AI, backend engineering, automation, and modern web development."
        />

        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {expertiseCategories.map((category, i) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap] ?? Brain;
            const accent = i % 2 === 0 ? 'orange' : 'blue';

            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassCard
                  hover
                  className={cn(
                    'group h-full cursor-pointer p-6 sm:p-7',
                    accent === 'blue' &&
                      'hover:border-cinematic-blue/25 hover:shadow-[0_0_40px_rgba(74,125,255,0.08)]',
                  )}
                >
                  <div
                    className={cn(
                      'mb-4 flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-200',
                      accent === 'orange'
                        ? 'border-cinematic-orange/20 bg-cinematic-orange/10 group-hover:bg-cinematic-orange/15'
                        : 'border-cinematic-blue/20 bg-cinematic-blue/10 group-hover:bg-cinematic-blue/15',
                    )}
                  >
                    <Icon
                      className={
                        accent === 'orange' ? 'text-cinematic-orange' : 'text-cinematic-blue'
                      }
                      size={24}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{category.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-cinematic-muted">
                    {category.description}
                  </p>
                  <div>
                    <p className="section-label mb-2 text-[10px] text-cinematic-muted">
                      Focus Areas
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {category.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-cinematic-muted transition-colors duration-200 group-hover:border-white/15"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
