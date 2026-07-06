'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '@/data/projects';
import type { ProjectCategory } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectShowcaseCard } from '@/components/projects/ProjectShowcaseCard';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const allCategories: ProjectCategory[] = [
  'Automation',
  'Backend',
  'AI/ML',
  'Full-Stack',
  'Data Science',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const prefersReducedMotion = usePrefersReducedMotion();

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const availableCategories = allCategories.filter((cat) =>
    projects.some((p) => p.category === cat),
  );

  return (
    <section id="projects" className="section-surface py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          label="Projects"
          title="Production builds"
          subtitle="Shipped client sites — hover any preview to watch the walkthrough."
        />

        <div className="mb-8 sm:mb-10 mobile-scroll-row sm:flex sm:flex-wrap sm:gap-2">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={cn(
              'rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all duration-300 cursor-pointer whitespace-nowrap min-h-[40px]',
              activeFilter === 'all'
                ? 'border-cinematic-orange/40 bg-cinematic-orange/15 text-white shadow-[0_0_16px_rgba(232,122,58,0.15)]'
                : 'border-white/10 bg-white/[0.04] text-cinematic-muted hover:border-white/20 hover:text-white',
            )}
          >
            All
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={cn(
                'rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all duration-300 cursor-pointer whitespace-nowrap min-h-[40px]',
                activeFilter === cat
                  ? 'border-cinematic-orange/40 bg-cinematic-orange/15 text-white shadow-[0_0_16px_rgba(232,122,58,0.15)]'
                  : 'border-white/10 bg-white/[0.04] text-cinematic-muted hover:border-white/20 hover:text-white',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout={!prefersReducedMotion}
          className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <ProjectShowcaseCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-cinematic-muted font-mono text-sm">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
