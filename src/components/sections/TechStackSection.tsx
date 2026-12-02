import { techStackGroups } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="section-pad"
    >
      <div className="section-container">
        <SectionHeading
          id="tech-stack-heading"
          label="Tech Stack"
          title="Tools at a glance"
          subtitle="The same stack as above, grouped for quick scanning, plus the workflow-automation tools."
        />

        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {techStackGroups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={(index % 3) * 0.06}
              className="border-t border-white/10 pt-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cinematic-subtle">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-cinematic-text">
                    <span
                      className="h-1 w-1 flex-shrink-0 rounded-full bg-cinematic-orange"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
