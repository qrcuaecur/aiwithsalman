import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  id,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'mb-10 max-w-3xl sm:mb-14 lg:mb-16',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
      )}
    >
      {label && <p className="section-label mb-3 sm:mb-4">{label}</p>}
      <h2
        id={id}
        className="text-balance font-display text-3xl font-medium leading-[1.1] text-white sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-cinematic-muted lg:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
