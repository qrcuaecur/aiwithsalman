'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ExternalLink, Github, Check } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project, ProjectCategory } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProjectCover } from '@/components/ui/ProjectCover';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const statusColors: Record<Project['status'], string> = {
  Production: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Prototype: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  Research: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  'Client Work': 'bg-cinematic-orange/15 text-cinematic-orange border-cinematic-orange/25',
};

const allCategories: ProjectCategory[] = ['Automation', 'Backend', 'AI/ML', 'Full-Stack', 'Data Science'];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.7 }}
    >
      <GlassCard hover tilt className="flex h-full flex-col overflow-hidden">
        <ProjectCover title={project.title} category={project.category} />

        <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="text-lg sm:text-xl font-semibold leading-tight text-white">{project.title}</h3>
            <span
              className={cn(
                'flex-shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide',
                statusColors[project.status],
              )}
            >
              {project.status}
            </span>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-cinematic-muted">
            {project.shortDescription}
          </p>

          <p className="mb-4 text-sm leading-relaxed text-cinematic-text/85">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-orange">
              Problem
            </span>
            <span className="mx-2 text-cinematic-muted">→</span>
            {project.problem}
          </p>

          {/* Tech stack - scrollable on mobile */}
          <div className="mb-4 mobile-scroll-row sm:flex sm:flex-wrap sm:gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="chip-mono py-1 whitespace-nowrap">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
            <button
              type="button"
              onClick={() => setExpanded((open) => !open)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] px-1"
            >
              {expanded ? 'Less detail' : 'More detail'}
              <ChevronDown
                size={14}
                className={cn('transition-transform duration-300', expanded && 'rotate-180')}
                aria-hidden="true"
              />
            </button>

            <div className="flex gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] px-1"
                >
                  <Github size={14} aria-hidden="true" />
                  GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live demo`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] px-1"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Live
                </a>
              )}
            </div>
          </div>

          {/* Animated expand/collapse */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-4 border-t border-white/8 pt-4">
                  <div>
                    <p className="section-label mb-1.5 text-[10px] text-cinematic-muted">Solution</p>
                    <p className="text-sm leading-relaxed text-cinematic-text/80">{project.solution}</p>
                  </div>

                  {/* Features with animated checkmarks */}
                  <div>
                    <p className="section-label mb-2 text-[10px] text-cinematic-muted">Key Features</p>
                    <ul className="space-y-1.5">
                      {project.features.map((feature, i) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08, duration: 0.3 }}
                          className="flex items-start gap-2 text-sm text-cinematic-text/80"
                        >
                          <Check
                            size={14}
                            className="mt-0.5 flex-shrink-0 text-cinematic-orange"
                            aria-hidden="true"
                          />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-cinematic-orange/20 bg-cinematic-orange/5 p-3">
                    <p className="section-label mb-1 text-[10px]">Impact</p>
                    <p className="text-sm font-medium text-white">{project.impact}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const prefersReducedMotion = usePrefersReducedMotion();

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  // Only show categories that have projects
  const availableCategories = allCategories.filter((cat) =>
    projects.some((p) => p.category === cat),
  );

  return (
    <section id="projects" className="section-container py-16 sm:py-24 lg:py-32">
      <SectionHeading
        label="Projects"
        title="Featured work"
        subtitle="Proven implementations across AI, automation, and backend engineering."
      />

      {/* Category filter pills — scrollable on mobile */}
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

      {/* Animated grid */}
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
              <ProjectCard project={project} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-cinematic-muted font-mono text-sm">No projects in this category yet.</p>
        </div>
      )}
    </section>
  );
}
