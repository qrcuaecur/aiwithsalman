import { serviceAreas, serviceSteps } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad">
      <div className="section-container">
        <SectionHeading
          id="services-heading"
          label="Services"
          title="How I work"
          subtitle="Four steps, from the first conversation to a system that is deployed and documented."
        />

        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {serviceSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 0.06}
              className="border-t border-white/10 pt-5"
            >
              <p className="font-display text-4xl text-cinematic-orange" aria-hidden="true">
                {step.number}
              </p>
              <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="card-surface mt-14 p-6 sm:p-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cinematic-subtle">
            Service areas
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 text-sm text-cinematic-text">
                <span
                  className="h-1 w-1 flex-shrink-0 rounded-full bg-cinematic-orange"
                  aria-hidden="true"
                />
                {area}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
