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
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxItems = useMemo(() => buildLightboxItems(project), [project]);

  const openLightbox = (itemIndex: number) => {
    setLightboxIndex(itemIndex);
    setLightboxOpen(true);
  };

  return (
    <>
      <motion.article
        layout={!prefersReducedMotion}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: index * 0.06, duration: 0.7 }}
        className={cn(project.featured && 'lg:col-span-2')}
      >
        <SpotlightCard>
          <GlassCard hover tilt className="flex h-full flex-col overflow-hidden">
            <div className="border-b border-white/8 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-orange/80">
                  {project.category}
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cinematic-orange/30 bg-cinematic-orange/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-cinematic-orange transition-colors duration-200 hover:border-cinematic-orange/50 hover:bg-cinematic-orange/15 cursor-pointer min-h-[36px]"
                >
                  <ExternalLink size={12} aria-hidden="true" />
                  View live site
                </a>
              </div>

              <ProjectDemoViewport
                preview={project.preview}
                title={project.title}
                priority={index === 0}
                onExpand={openLightbox}
              />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-lg sm:text-xl font-semibold leading-tight text-white">
                  {project.title}
                </h3>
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
        initialIndex={lightboxIndex}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
