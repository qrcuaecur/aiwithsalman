import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  variant?: ButtonVariant;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
}

/*
 * Primary uses near-black text: white on #FF7A1A is only 2.6:1, which fails
 * WCAG AA, while #0B0B0F on the same orange is above 7:1.
 */
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-cinematic-orange text-cinematic-bg font-semibold border border-cinematic-orange hover:bg-cinematic-orange-soft hover:border-cinematic-orange-soft',
  secondary:
    'bg-transparent text-cinematic-text font-medium border border-white/30 hover:border-white/60 hover:bg-white/5',
  ghost:
    'bg-transparent text-cinematic-muted font-medium border border-transparent hover:text-cinematic-text',
};

const baseStyles =
  'group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm tracking-wide transition-[background-color,border-color,color,transform] duration-200 ease-out-quart active:scale-[0.98]';

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  ariaLabel,
  external,
}: ButtonProps) {
  const classes = cn(baseStyles, variantStyles[variant], className);

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}
