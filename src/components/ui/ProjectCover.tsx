'use client';

import type { ProjectCategory } from '@/data/projects';
import { cn } from '@/lib/utils';

const categoryGradients: Record<ProjectCategory, string> = {
  Automation:
    'from-cinematic-orange/40 via-cinematic-orange/10 to-cinematic-bg',
  Backend: 'from-cinematic-blue/40 via-cinematic-blue/10 to-cinematic-bg',
  'AI/ML': 'from-violet-500/30 via-cinematic-orange/15 to-cinematic-bg',
  'Full-Stack': 'from-cyan-500/25 via-cinematic-blue/10 to-cinematic-bg',
  'Data Science': 'from-emerald-500/25 via-cinematic-blue/10 to-cinematic-bg',
};

const categoryMarks: Record<ProjectCategory, string> = {
  Automation: 'AUTO',
  Backend: 'API',
  'AI/ML': 'ML',
  'Full-Stack': 'WEB',
  'Data Science': 'DATA',
};

interface ProjectCoverProps {
  title: string;
  category: ProjectCategory;
  className?: string;
}

export function ProjectCover({ title, category, className }: ProjectCoverProps) {
  return (
    <div
      className={cn(
        'relative h-40 w-full overflow-hidden border-b border-white/8 bg-gradient-to-br',
        categoryGradients[category],
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.06]" />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute bottom-4 left-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cinematic-orange/80">
          {category}
        </span>
        <p className="mt-1 max-w-[200px] font-display text-lg leading-tight text-white/90">
          {title.split(' ').slice(0, 2).join(' ')}
        </p>
      </div>
      <span className="absolute right-5 top-5 font-mono text-xs tracking-[0.2em] text-white/25">
        {categoryMarks[category]}
      </span>
    </div>
  );
}
