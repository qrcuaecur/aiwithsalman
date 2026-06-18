'use client';

import { pinnedRepos } from '@/data/github-pinned';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PinnedRepoCard } from './PinnedRepoCard';

export function PinnedGitHubSection() {
  return (
    <section id="pinned-github" className="section-surface py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          label="Pinned on GitHub"
          title="Open-source demos"
          subtitle="Interactive walkthroughs synced from README assets — play GIFs, browse screenshots, and explore the repos recruiters pin first."
        />

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
          {pinnedRepos.map((repo, index) => (
            <PinnedRepoCard key={repo.id} repo={repo} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
