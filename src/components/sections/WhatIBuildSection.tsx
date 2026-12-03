import { Globe, Smartphone, Monitor, Bot } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const icons = {
  web: Globe,
  mobile: Smartphone,
  desktop: Monitor,
  'ai-automation': Bot,
} as const;

export function WhatIBuildSection() {
  return (
    <section id="what-i-build" aria-labelledby="what-i-build-heading" className="section-pad">
      <div className="section-container">
        <SectionHeading
          id="what-i-build-heading"
          label="What I build"
          title="Software across platforms"
          subtitle="End-to-end ownership of the model, the API, and the interface — on web, mobile, and desktop."
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {profile.whatIBuild.map((item, index) => {
            const Icon = icons[item.id as keyof typeof icons] ?? Globe;

            return (
              <Reveal
                as="li"
                key={item.id}
                delay={index * 0.05}
                className="border-t border-white/10 pt-5"
              >
                <Icon
                  className="text-cinematic-orange"
                  size={22}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cinematic-muted">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
