'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import type { DemoMedia, PinnedRepo } from '@/data/github-pinned';
import { GlassCard } from '@/components/ui/GlassCard';
import { SpotlightCard } from './SpotlightCard';
import { DemoMediaPlayer } from './DemoMediaPlayer';
import { ScreenshotTabs } from './ScreenshotTabs';
import { MediaLightbox, type LightboxItem } from './MediaLightbox';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/utils';

const categoryColors: Record<PinnedRepo['category'], string> = {
  'AI/ML': 'bg-cinematic-blue/15 text-cinematic-blue border-cinematic-blue/25',
  RAG: 'bg-cinematic-orange/15 text-cinematic-orange border-cinematic-orange/25',
  Evals: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
  Automation: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  'Full-Stack': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
};

function buildLightboxItems(demo: DemoMedia): LightboxItem[] {
  switch (demo.type) {
    case 'gallery':
      return [
        ...demo.items.map((item) => ({
          kind: 'image' as const,
          src: item.src,
          alt: item.alt,
          caption: item.caption,
        })),
        ...(demo.animatedSrc
          ? [
              {
                kind: 'animated' as const,
                src: demo.animatedSrc,
                alt: demo.animatedAlt ?? 'Product demo',
                mediaType: 'gif' as const,
              },
            ]
          : []),
      ];
    case 'carousel':
      return demo.items.map((item) => ({
        kind: 'image' as const,
        src: item.src,
        alt: item.alt,
        caption: item.caption,
      }));
    case 'gif':
      return [{ kind: 'animated', src: demo.src, alt: demo.alt, mediaType: 'gif' }];
    case 'webp':
      return [
        {
          kind: 'animated',
          src: demo.src,
          alt: demo.alt,
          poster: demo.poster,
          mediaType: 'webp',
        },
      ];
    case 'image':
      return [{ kind: 'image', src: demo.src, alt: demo.alt, caption: demo.caption }];
  }
}

function DemoPanel({
  demo,
  priority,
  onOpenLightbox,
}: {
  demo: DemoMedia;
  priority?: boolean;
  onOpenLightbox: (index: number) => void;
}) {
  switch (demo.type) {
    case 'gallery':
      return (
        <div className="space-y-4">
          <ScreenshotTabs
            items={demo.items}
            priority={priority}
            onExpand={onOpenLightbox}
          />
          {demo.animatedSrc && (
            <DemoMediaPlayer
              src={demo.animatedSrc}
              alt={demo.animatedAlt ?? 'Product demo'}
              mediaType="gif"
              priority={priority}
              onExpand={() => onOpenLightbox(demo.items.length)}
            />
          )}
        </div>
      );
    case 'carousel':
      return (
        <ScreenshotTabs
          items={demo.items.map((item) => ({
            src: item.src,
            alt: item.alt,
            caption: item.caption ?? item.alt,
          }))}
          priority={priority}
          onExpand={onOpenLightbox}
        />
      );
    case 'gif':
      return (
        <DemoMediaPlayer
          src={demo.src}
          alt={demo.alt}
          mediaType="gif"
          priority={priority}
          onExpand={() => onOpenLightbox(0)}
        />
      );
    case 'webp':
      return (
        <DemoMediaPlayer
          src={demo.src}
          alt={demo.alt}
          poster={demo.poster}
          mediaType="webp"
          priority={priority}
          onExpand={() => onOpenLightbox(0)}
        />
      );
    case 'image':
      return (
        <button
          type="button"
          onClick={() => onOpenLightbox(0)}
          aria-label={`${demo.alt} — click to expand`}
          className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-cinematic-elevated cursor-pointer transition-colors duration-200 hover:border-cinematic-orange/30"
        >
          <Image
            src={demo.src}
            alt={demo.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
          />
          {demo.caption && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-cinematic-bg/70 to-transparent px-4 py-3 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cinematic-orange">
                {demo.caption}
              </p>
            </div>
          )}
        </button>
      );
  }
}

interface PinnedRepoCardProps {
  repo: PinnedRepo;
  index: number;
}

export function PinnedRepoCard({ repo, index }: PinnedRepoCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxItems = useMemo(() => buildLightboxItems(repo.demo), [repo.demo]);

  const openLightbox = (itemIndex: number) => {
    setLightboxIndex(itemIndex);
    setLightboxOpen(true);
  };

  return (
    <>
      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: index * 0.06, duration: 0.7 }}
        className={cn(repo.featured && 'lg:col-span-2')}
      >
        <SpotlightCard>
          <GlassCard hover tilt className="flex h-full flex-col overflow-hidden">
          <div className="border-b border-white/8 p-3 sm:p-4 lg:p-5">
            <DemoPanel
              demo={repo.demo}
              priority={index === 0}
              onOpenLightbox={openLightbox}
            />
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
            <div className="mb-3 flex items-start justify-between gap-3">
              <h3 className="text-lg sm:text-xl font-semibold leading-tight text-white">{repo.name}</h3>
              <span
                className={cn(
                  'flex-shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide',
                  categoryColors[repo.category],
                )}
              >
                {repo.category}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-cinematic-muted">{repo.description}</p>

            <ul className="mb-4 space-y-2">
              {repo.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2 text-sm leading-relaxed text-cinematic-text/85"
                >
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-cinematic-orange" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mb-4 mobile-scroll-row sm:flex sm:flex-wrap sm:gap-1.5">
              {repo.techStack.map((tech) => (
                <span key={tech} className="chip-mono py-1 whitespace-nowrap">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex gap-4 border-t border-white/8 pt-4">
              <a
                href={repo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${repo.name} on GitHub`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] px-1"
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
              {repo.liveUrl && (
                <a
                  href={repo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${repo.name} live demo`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cinematic-muted transition-colors duration-200 hover:text-white cursor-pointer min-h-[44px] px-1"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Live
                </a>
              )}
            </div>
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
