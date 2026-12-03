import { Award } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad">
      <div className="section-container">
        <SectionHeading
          id="about-heading"
          label="About"
          title={profile.about.headline}
          subtitle={`${profile.name.legal}, working as ${profile.name.full}. ${profile.positioning}.`}
        />

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
          <div>
            <div className="space-y-5">
              {profile.about.paragraphs.map((paragraph, index) => (
                <Reveal
                  as="p"
                  key={paragraph}
                  delay={index * 0.06}
                  className="text-pretty text-base leading-relaxed text-cinematic-muted sm:text-lg"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
              {profile.about.highlights.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={index * 0.06}
                  className="border-t border-white/10 pt-5"
                >
                  <h3 className="font-display text-xl text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 border-t border-white/10 pt-6">
              <h3 className="font-display text-xl text-white">
                {profile.about.aiAssistedWorkflow.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cinematic-muted sm:text-base">
                {profile.about.aiAssistedWorkflow.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="AI-assisted engineering tools">
                {profile.about.aiAssistedWorkflow.tools.map((tool) => (
                  <li key={tool} className="chip-mono">
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal as="aside" className="lg:sticky lg:top-28">
            <dl className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 lg:grid-cols-1">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-cinematic-subtle">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-4xl text-white sm:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="card-surface mt-8 p-5">
              <div className="flex items-start gap-3">
                <Award
                  className="mt-0.5 flex-shrink-0 text-cinematic-orange"
                  size={20}
                  aria-hidden="true"
                />
                <div>
                  <p className="section-label text-[11px]">Certification</p>
                  <h3 className="mt-2 text-sm font-semibold text-white">
                    {profile.certification.title}: {profile.certification.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                    {profile.certification.description}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
