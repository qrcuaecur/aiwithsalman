import { automationLabItems } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function AutomationLabSection() {
  return (
    <section id="automation-lab" aria-labelledby="automation-lab-heading" className="section-surface section-pad">
      <div className="section-container">
        <SectionHeading
          id="automation-lab-heading"
          label="Automation Lab"
          title="What I build"
          subtitle="The kinds of systems that recur across my projects, described by what they actually do."
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automationLabItems.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              delay={(index % 3) * 0.06}
              className="card-surface flex h-full flex-col p-6"
            >
              <p className="font-mono text-xs text-cinematic-subtle">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 font-display text-xl text-white">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-cinematic-muted">
                {item.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Related tools">
                {item.tags.map((tag) => (
                  <li key={tag} className="chip-mono">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
