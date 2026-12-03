import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { HeroIntro } from '@/components/hero/HeroIntro';
import { AboutSection } from '@/components/sections/AboutSection';
import { WhatIBuildSection } from '@/components/sections/WhatIBuildSection';
import { ExpertiseSection } from '@/components/sections/ExpertiseSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AutomationLabSection } from '@/components/sections/AutomationLabSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { GitHubSection } from '@/components/sections/GitHubSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <HeroIntro />
        <AboutSection />
        <WhatIBuildSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ServicesSection />
        <ExperienceSection />
        <AutomationLabSection />
        <TechStackSection />
        <GitHubSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
