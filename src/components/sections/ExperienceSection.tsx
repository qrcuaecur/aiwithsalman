import { experienceItems } from '@/data/experience';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-pad">
      <div className="section-container">
        <SectionHeading
          id="experience-heading"
          label="Experience"
          title="Professional experience"
          subtitle="Roles spanning AI engineering, model evaluation, freelance delivery, and applied ML training."
        />

        <ol className="space-y-0 border-b border-white/10">
          {experienceItems.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              delay={index * 0.04}
              className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10 lg:py-10"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cinematic-subtle">
                  {item.start} — {item.end}
                </p>
                <h3 className="mt-3 font-display text-2xl text-white">{item.company}</h3>
                <p className="mt-1 text-sm text-cinematic-orange">{item.role}</p>
              </div>

              <ul className="space-y-3">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm leading-relaxed text-cinematic-muted"
                  >
                    <span
                      className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-cinematic-orange"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
