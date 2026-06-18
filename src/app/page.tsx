import { Navigation } from '@/components/Navigation';
import { HeroIntro } from '@/components/hero/HeroIntro';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExpertiseSection } from '@/components/sections/ExpertiseSection';
import { PinnedGitHubSection } from '@/components/projects/PinnedGitHubSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AutomationLabSection } from '@/components/sections/AutomationLabSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { GitHubSection } from '@/components/sections/GitHubSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <HeroIntro />
        <AboutSection />
        <ExpertiseSection />
        <PinnedGitHubSection />
        <ProjectsSection />
        <AutomationLabSection />
        <TechStackSection />
        <GitHubSection />
        <ServicesSection />
        <ContactSection />
      </main>
    </>
  );
}
