'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ExternalLink, Github, Check } from 'lucide-react';
import type { Project } from '@/data/projects';
import { GlassCard } from '@/components/ui/GlassCard';
import { SpotlightCard } from './SpotlightCard';
import { ProjectDemoViewport } from './ProjectDemoViewport';
import { MediaLightbox, type LightboxItem } from './MediaLightbox';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const statusColors: Record<Project['status'], string> = {
  Production: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  Prototype: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  Research: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  'Client Work': 'bg-cinematic-orange/15 text-cinematic-orange border-cinematic-orange/25',
};

function buildLightboxItems(project: Project): LightboxItem[] {
  const items: LightboxItem[] = [];

  if (project.preview.video) {
    items.push({
      kind: 'video',
      src: project.preview.video,
      alt: `${project.title} demo`,
      poster: project.preview.poster,
    });
  } else {
    items.push({
      kind: 'image',
      src: project.preview.poster,
      alt: `${project.title} preview`,
    });
  }

  project.preview.clips?.forEach((clip) => {
    items.push({
      kind: 'image',
      src: clip.src,
      alt: clip.alt,
      caption: clip.label,
    });
  });

  return items;
}

interface ProjectShowcaseCardProps {
  project: Project;
  index: number;
}

export function ProjectShowcaseCard({ project, index }: ProjectShowcaseCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const lightboxItems = useMemo(() => buildLightboxItems(project), [project]);

  return (
    <>
      <motion.article
        layout={!prefersReducedMotion}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: index * 0.06, duration: 0.7 }}
      >
        <SpotlightCard>
          <GlassCard hover tilt className="flex h-full flex-col overflow-hidden">
            {/* Media first */}
            <div className="p-3 sm:p-4">
              <ProjectDemoViewport
                preview={project.preview}
                title={project.title}
                liveUrl={project.liveUrl}
                priority={index === 0}
                onExpand={() => setLightboxOpen(true)}
              />
            </div>

            {/* Meta below */}
            <div className="flex flex-1 flex-col border-t border-white/8 p-5 sm:p-6">
              <div className="mb-2 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-orange/70">
                    {project.category}
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-semibold leading-tight text-white">
                    {project.title}
                  </h3>
                </div>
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

              <div className="mb-4 mobile-scroll-row sm:flex sm:flex-wrap sm:gap-1.5">
                {project.techStack.map((tech) => (
                  <span key={tech} className="chip-mono py-1 whitespace-nowrap">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cinematic-orange/40 bg-cinematic-orange/15 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-white transition-all duration-200 hover:border-cinematic-orange/60 hover:bg-cinematic-orange/25 hover:shadow-[0_0_20px_rgba(232,122,58,0.15)] cursor-pointer min-h-[44px]"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  View live site
                </a>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setExpanded((open) => !open)}
                    aria-expanded={expanded}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] px-1"
                  >
                    {expanded ? 'Less' : 'More detail'}
                    <ChevronDown
                      size={14}
                      className={cn('transition-transform duration-300', expanded && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>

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
                </div>
              </div>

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
                      <p className="text-sm leading-relaxed text-cinematic-text/85">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-orange">
                          Problem
                        </span>
                        <span className="mx-2 text-cinematic-muted">→</span>
                        {project.problem}
                      </p>

                      <div>
                        <p className="section-label mb-1.5 text-[10px] text-cinematic-muted">
                          Solution
                        </p>
                        <p className="text-sm leading-relaxed text-cinematic-text/80">
                          {project.solution}
                        </p>
                      </div>

                      <div>
                        <p className="section-label mb-2 text-[10px] text-cinematic-muted">
                          Key Features
                        </p>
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
        </SpotlightCard>
      </motion.article>

      <MediaLightbox
        items={lightboxItems}
        initialIndex={0}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
