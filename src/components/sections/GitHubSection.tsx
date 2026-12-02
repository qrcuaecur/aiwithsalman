'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

const GITHUB_USERNAME = profile.githubHandle;
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`;

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsResponse {
  contributions: ContributionDay[];
  total: Record<string, number>;
}

const levelColors = [
  'bg-white/[0.06]',
  'bg-cinematic-orange/25',
  'bg-cinematic-orange/45',
  'bg-cinematic-orange/70',
  'bg-cinematic-orange',
];

function buildWeekGrid(contributions: ContributionDay[]) {
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  contributions.forEach((day, index) => {
    if (index === 0) {
      const dayOfWeek = new Date(`${day.date}T00:00:00`).getDay();
      currentWeek = Array.from({ length: dayOfWeek }, () => ({
        date: '',
        count: 0,
        level: 0,
      }));
    }

    currentWeek.push(day);

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return weeks;
}

function ContributionHeatmap({ contributions }: { contributions: ContributionDay[] }) {
  const weeks = useMemo(() => buildWeekGrid(contributions), [contributions]);

  return (
    <div
      className="flex gap-[3px] overflow-x-auto pb-2"
      style={{ scrollbarWidth: 'none' }}
      role="img"
      aria-label="GitHub contribution activity heatmap for the last twelve months"
      tabIndex={0}
    >
      {weeks.map((week, weekIndex) => (
        <div key={weekIndex} className="flex flex-col gap-[3px]">
          {week.map((day, dayIndex) => (
            <div
              key={day.date || `empty-${weekIndex}-${dayIndex}`}
              title={day.date ? `${day.count} contributions on ${day.date}` : undefined}
              className={`h-2.5 w-2.5 rounded-sm ${levelColors[day.level] ?? levelColors[0]}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function HeatmapSkeleton() {
  return (
    <div className="flex gap-[3px] overflow-hidden" aria-hidden="true">
      {Array.from({ length: 53 }).map((_, weekIndex) => (
        <div key={weekIndex} className="flex flex-col gap-[3px]">
          {Array.from({ length: 7 }).map((__, dayIndex) => (
            <div
              key={dayIndex}
              className="h-2.5 w-2.5 animate-pulse rounded-sm bg-white/[0.06]"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function getLastYearContributions(contributions: ContributionDay[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cutoff = new Date(today);
  cutoff.setFullYear(cutoff.getFullYear() - 1);

  return contributions
    .filter((day) => {
      const date = new Date(`${day.date}T00:00:00`);
      return date >= cutoff && date <= today;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function GitHubSection() {
  const [contributions, setContributions] = useState<ContributionDay[] | null>(null);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchContributions() {
      try {
        const response = await fetch(CONTRIBUTIONS_API);
        if (!response.ok) throw new Error('Failed to fetch contributions');

        const data = (await response.json()) as ContributionsResponse;
        if (cancelled) return;

        const lastYear = getLastYearContributions(data.contributions);
        const total = lastYear.reduce((sum, day) => sum + day.count, 0);

        setContributions(lastYear);
        setTotalContributions(total);
        setLoadFailed(false);
      } catch {
        if (!cancelled) {
          setLoadFailed(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchContributions();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="github" aria-labelledby="github-heading" className="section-surface section-pad">
      <div className="section-container">
        <SectionHeading
          id="github-heading"
          label="GitHub"
          title="Code in the open"
          subtitle="The projects on this page link to their public repositories. This is where the code lives."
        />

        <Reveal className="card-surface overflow-hidden">
          <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="min-w-0 border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cinematic-subtle">
                  Contribution activity
                </h3>
                {totalContributions !== null && (
                  <p className="font-mono text-xs text-cinematic-muted">
                    {totalContributions.toLocaleString('en-US')} contributions, last 12 months
                  </p>
                )}
              </div>

              {loading && <HeatmapSkeleton />}
              {!loading && contributions && contributions.length > 0 && !loadFailed && (
                <ContributionHeatmap contributions={contributions} />
              )}
              {!loading && (loadFailed || !contributions?.length) && (
                <p className="text-sm text-cinematic-muted">
                  Contribution data could not be loaded right now. The profile on GitHub has the
                  current activity.
                </p>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Github className="text-white" size={28} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">@{GITHUB_USERNAME}</p>
                  <p className="text-sm text-cinematic-muted">{profile.name.full} on GitHub</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-cinematic-muted">
                FastAPI backends, RAG and agent-evaluation projects, and the Next.js applications
                shown above.
              </p>

              <Button
                variant="primary"
                href={profile.github}
                external
                ariaLabel="Explore GitHub profile (opens in a new tab)"
                className="mt-7 self-start"
              >
                Explore GitHub
                <ArrowUpRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
