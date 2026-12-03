import { Brain, Layout, Monitor, Server, Workflow } from 'lucide-react';
import { expertiseCategories, type ExpertiseIcon } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const iconMap: Record<ExpertiseIcon, typeof Brain> = {
  brain: Brain,
  server: Server,
  layout: Layout,
  monitor: Monitor,
  workflow: Workflow,
};

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="section-surface section-pad"
    >
      <div className="section-container">
        <SectionHeading
          id="expertise-heading"
          label="Expertise"
          title="What I work with"
          subtitle="Five areas, from the model layer through the API to the interface and the tooling around them."
        />

        <ul className="border-b border-white/10">
          {expertiseCategories.map((category, index) => {
            const Icon = iconMap[category.icon];

            return (
              <Reveal
                as="li"
                key={category.id}
                delay={index * 0.04}
                className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-[4rem_minmax(0,16rem)_minmax(0,1fr)] md:gap-8 lg:py-10"
              >
                <div className="flex items-center gap-3 md:block">
                  <span className="font-mono text-xs text-cinematic-subtle">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon
                    className="text-cinematic-orange md:mt-3"
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="font-display text-2xl text-white">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                    {category.description}
                  </p>
                </div>

                <ul
                  className="flex flex-wrap content-start gap-2"
                  aria-label={`${category.title} skills`}
                >
                  {category.skills.map((skill) => (
                    <li key={skill} className="chip-mono">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
