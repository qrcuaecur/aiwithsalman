import { serviceCards, serviceSteps } from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad">
      <div className="section-container">
        <SectionHeading
          id="services-heading"
          label="Services"
          title="How I can help"
          subtitle="Concrete delivery areas — who each is for, what ships, and which integrations are typical."
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map((card, index) => (
            <Reveal
              as="li"
              key={card.id}
              delay={index * 0.04}
              className="card-surface flex h-full flex-col p-6"
            >
              <h3 className="font-display text-xl text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cinematic-muted">
                <span className="font-medium text-cinematic-text">For: </span>
                {card.forWho}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                <span className="font-medium text-cinematic-text">Delivers: </span>
                {card.delivers}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                <span className="font-medium text-cinematic-text">Integrations: </span>
                {card.integrations}
              </p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20">
          <SectionHeading
            id="services-process-heading"
            label="Process"
            title="How I work"
            subtitle="Four steps, from the first conversation to a system that is deployed and documented."
          />
        </div>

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
      </div>
    </section>
  );
}
