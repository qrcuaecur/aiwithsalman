'use client';

import { useEffect, useMemo, useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const GITHUB_USERNAME = 'salmanjoyiaa';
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
  'bg-white/[0.04]',
  'bg-cinematic-orange/20',
  'bg-cinematic-orange/35',
  'bg-cinematic-orange/55',
  'bg-cinematic-orange/80',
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
      className="flex gap-[3px] overflow-x-auto pb-2 scrollbar-none"
      style={{ scrollbarWidth: 'none' }}
      role="img"
      aria-label="GitHub contribution activity heatmap for the last year"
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
  const prefersReducedMotion = usePrefersReducedMotion();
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
    <section id="github" className="section-surface py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading
          label="Open Source"
          title="GitHub presence"
          subtitle="Explore my code, experiments, and open-source contributions."
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <GlassCard className="overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="border-b border-white/8 p-5 sm:p-8 lg:border-b-0 lg:border-r overflow-hidden">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="section-label text-[10px] text-cinematic-muted">
                    Contribution activity
                  </p>
                  {totalContributions !== null && (
                    <p className="font-mono text-xs text-cinematic-muted">
                      {totalContributions.toLocaleString()} in the last year
                    </p>
                  )}
                </div>

                {loading && <HeatmapSkeleton />}
                {!loading && contributions && contributions.length > 0 && !loadFailed && (
                  <ContributionHeatmap contributions={contributions} />
                )}
                {!loading && (loadFailed || !contributions?.length) && (
                  <p className="text-sm text-cinematic-muted">
                    Contribution data is temporarily unavailable. Visit the profile for the latest
                    activity.
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-center p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Github className="text-white" size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{GITHUB_USERNAME}</p>
                    <p className="text-sm text-cinematic-muted">GitHub Profile</p>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-cinematic-muted">
                  AI automation projects, FastAPI backends, ML experiments, and workflow automation
                  tools. Open to collaboration on intelligent systems and automation-driven products.
                </p>

                <MagneticButton
                  variant="primary"
                  href={profile.github}
                  external
                  ariaLabel="Explore GitHub profile"
                >
                  <Github size={16} aria-hidden="true" />
                  Explore my code
                  <ExternalLink size={14} aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
