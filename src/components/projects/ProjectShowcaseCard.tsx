'use client';

import { useId, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Github } from 'lucide-react';
import type { Project } from '@/data/projects';
import { ProjectDemoViewport } from './ProjectDemoViewport';
import { MediaLightbox, type LightboxItem } from './MediaLightbox';
import { cn } from '@/lib/utils';

/** Features listed on the card before "More detail" is opened. */
const VISIBLE_FEATURES = 3;

function buildLightboxItems(project: Project): LightboxItem[] {
  const { preview, title } = project;
  if (!preview) return [];

  const items: LightboxItem[] = [];

  if (preview.video) {
    items.push({
      kind: 'video',
      src: preview.video,
      alt: `${title} walkthrough`,
      poster: preview.poster,
    });
  }

  if (preview.animated) {
    items.push({
      kind: 'animated',
      src: preview.animated,
      alt: `${title} animated walkthrough`,
      poster: preview.poster,
      mediaType: 'gif',
    });
  }

  if (preview.clips?.length) {
    preview.clips.forEach((clip) => {
      items.push({ kind: 'image', src: clip.src, alt: clip.alt, caption: clip.label });
    });
  } else if (!preview.video && !preview.animated) {
    items.push({ kind: 'image', src: preview.poster, alt: `${title} screenshot` });
  }

  return items;
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="space-y-2">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5 text-sm text-cinematic-muted">
          <Check
            size={15}
            className="mt-0.5 flex-shrink-0 text-cinematic-orange"
            aria-hidden="true"
          />
          {feature}
        </li>
      ))}
    </ul>
  );
}

interface ProjectShowcaseCardProps {
  project: Project;
  priority?: boolean;
}

const linkClass =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors duration-200';

export function ProjectShowcaseCard({ project, priority = false }: ProjectShowcaseCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const detailId = useId();

  const lightboxItems = useMemo(() => buildLightboxItems(project), [project]);
  const visibleFeatures = project.features.slice(0, VISIBLE_FEATURES);
  const remainingFeatures = project.features.slice(VISIBLE_FEATURES);

  return (
    <>
      <article className="card-surface-hover flex h-full flex-col overflow-hidden">
        <div className="p-3 sm:p-4">
          <ProjectDemoViewport
            project={project}
            priority={priority}
            onExpand={lightboxItems.length > 0 ? () => setLightboxOpen(true) : undefined}
          />
        </div>

        <div className="flex flex-1 flex-col px-5 pb-6 pt-2 sm:px-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cinematic-subtle">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  project.status === 'Live' ? 'bg-cinematic-orange' : 'bg-white/40',
                )}
                aria-hidden="true"
              />
              {project.status}
            </span>
          </p>

          <h3 className="mt-2 font-display text-2xl leading-tight text-white">{project.title}</h3>

          <ul
            className="mt-3 flex flex-wrap gap-1.5"
            aria-label={`${project.title} platforms`}
          >
            {project.platforms.map((platform) => (
              <li
                key={platform}
                className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cinematic-subtle"
              >
                {platform}
              </li>
            ))}
          </ul>

          <p className="mt-3 text-sm leading-relaxed text-cinematic-muted">
            {project.shortDescription}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
            {project.techStack.map((tech) => (
              <li key={tech} className="chip-mono">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cinematic-subtle">
              Key functionality
            </h4>
            <FeatureList features={visibleFeatures} />
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={detailId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-2">
                  {remainingFeatures.length > 0 && <FeatureList features={remainingFeatures} />}

                  <div className="border-t border-white/10 pt-4">
                    <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cinematic-subtle">
                      Problem
                    </h4>
                    <p className="text-sm leading-relaxed text-cinematic-muted">
                      {project.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cinematic-subtle">
                      Approach
                    </h4>
                    <p className="text-sm leading-relaxed text-cinematic-muted">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site (opens in a new tab)`}
                className={cn(
                  linkClass,
                  'border-cinematic-orange bg-cinematic-orange font-semibold text-cinematic-bg hover:border-cinematic-orange-soft hover:bg-cinematic-orange-soft',
                )}
              >
                Live site
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}

            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source on GitHub (opens in a new tab)`}
                className={cn(
                  linkClass,
                  'border-white/25 text-cinematic-text hover:border-white/60 hover:bg-white/5',
                )}
              >
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            )}

            {project.links.mobileBuild && (
              <a
                href={project.links.mobileBuild}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} mobile companion on GitHub (opens in a new tab)`}
                className={cn(
                  linkClass,
                  'border-white/25 text-cinematic-text hover:border-white/60 hover:bg-white/5',
                )}
              >
                Mobile repo
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setExpanded((open) => !open)}
              aria-expanded={expanded}
              aria-controls={expanded ? detailId : undefined}
              className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 px-1 font-mono text-xs uppercase tracking-[0.14em] text-cinematic-muted transition-colors duration-200 hover:text-white"
            >
              {expanded ? 'Less detail' : 'More detail'}
              <ChevronDown
                size={14}
                className={cn(
                  'transition-transform duration-300 ease-out-quart',
                  expanded && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </article>

      <MediaLightbox
        items={lightboxItems}
        initialIndex={0}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        label={`${project.title} media`}
      />
    </>
  );
}
