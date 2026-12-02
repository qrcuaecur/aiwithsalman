'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { INITIAL_PROJECT_COUNT, projects } from '@/data/projects';
import type { ProjectCategory } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectShowcaseCard } from '@/components/projects/ProjectShowcaseCard';
import { useLenisScroll } from '@/context/LenisContext';
import { cn } from '@/lib/utils';

type Filter = ProjectCategory | 'all';

const categoryOrder: ProjectCategory[] = ['AI Engineering', 'Full-Stack'];
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...categoryOrder
    .filter((category) => projects.some((project) => project.category === category))
    .map((category) => ({ value: category, label: category })),
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);
  const scrollTo = useLenisScroll();

  const matching =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  // The "show all" control only applies to the unfiltered list.
  const canCollapse = activeFilter === 'all' && matching.length > INITIAL_PROJECT_COUNT;
  const visible = canCollapse && !showAll ? matching.slice(0, INITIAL_PROJECT_COUNT) : matching;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-pad">
      <div className="section-container">
        <SectionHeading
          id="projects-heading"
          label="Projects"
          title="Selected work"
          subtitle="Live products and open-source builds. Each card lists what is implemented, the stack, and where to find the code."
        />

        <div
          className="mobile-scroll-row -mx-1 mb-8 px-1 py-1 sm:mb-10 sm:flex-wrap"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={isActive}
                className={cn(
                  'min-h-[44px] whitespace-nowrap rounded-full border px-5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-200',
                  isActive
                    ? 'border-cinematic-orange text-white'
                    : 'border-white/15 text-cinematic-muted hover:border-white/40 hover:text-white',
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {visible.map((project, index) => (
            <Reveal as="li" key={project.id} delay={(index % 2) * 0.06}>
              <ProjectShowcaseCard project={project} />
            </Reveal>
          ))}
        </ul>

        {canCollapse && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => {
                if (showAll) scrollTo('#projects');
                setShowAll((value) => !value);
              }}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-medium text-cinematic-text transition-colors duration-200 hover:border-white/60 hover:bg-white/5"
            >
              {showAll ? 'Show fewer projects' : `Show all ${matching.length} projects`}
              <ChevronDown
                size={16}
                className={cn(
                  'transition-transform duration-300 ease-out-quart',
                  showAll && 'rotate-180',
                )}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
