'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ExternalLink, Github } from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.7 }}
    >
      <GlassCard hover className="flex h-full flex-col overflow-hidden">
        <ProjectCover title={project.title} category={project.category} />

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold leading-tight text-white">{project.title}</h3>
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

          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="chip-mono py-1">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
            <button
              type="button"
              onClick={() => setExpanded((open) => !open)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer"
            >
              {expanded ? 'Less detail' : 'More detail'}
              <ChevronDown
                size={14}
                className={cn('transition-transform duration-200', expanded && 'rotate-180')}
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Live
                </a>
              )}
            </div>
          </div>

          {expanded && (
            <div className="mt-4 space-y-4 border-t border-white/8 pt-4">
              <div>
                <p className="section-label mb-1.5 text-[10px] text-cinematic-muted">Solution</p>
                <p className="text-sm leading-relaxed text-cinematic-text/80">{project.solution}</p>
              </div>
              <div className="rounded-xl border border-cinematic-orange/20 bg-cinematic-orange/5 p-3">
                <p className="section-label mb-1 text-[10px]">Impact</p>
                <p className="text-sm font-medium text-white">{project.impact}</p>
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-container py-24 sm:py-32">
      <SectionHeading
        label="Projects"
        title="Featured work"
        subtitle="Proven implementations across AI, automation, and backend engineering."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
