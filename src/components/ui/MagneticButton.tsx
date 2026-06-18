'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import Link from 'next/link';

type MagneticButtonVariant = 'primary' | 'secondary' | 'ghost';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: MagneticButtonVariant;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
}

const variantStyles: Record<MagneticButtonVariant, string> = {
  primary:
    'bg-cinematic-orange/90 text-white border border-cinematic-orange/50 hover:bg-cinematic-orange hover:border-cinematic-orange shadow-[0_0_32px_rgba(232,122,58,0.25)]',
  secondary:
    'bg-white/5 text-cinematic-text border border-white/15 hover:bg-white/10 hover:border-white/25',
  ghost:
    'bg-transparent text-cinematic-muted border border-transparent hover:text-cinematic-text hover:border-white/10',
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  ariaLabel,
  external,
}: MagneticButtonProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isTouch, setIsTouch] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  // Detect touch device
  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches);
  }, []);

  const disableMagnetic = prefersReducedMotion || isTouch;

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full px-5 sm:px-6 py-3 min-h-[44px] text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer active:scale-[0.97] ${variantStyles[variant]} ${className}`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (disableMagnetic || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;

    x.set(offsetX * 0.12);
    y.set(offsetY * 0.12);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const motionProps = {
    ref: ref as React.Ref<HTMLAnchorElement & HTMLButtonElement>,
    style: disableMagnetic ? undefined : { x: springX, y: springY },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    whileTap: disableMagnetic ? { scale: 0.97 } : { scale: 0.98 },
    className: baseClass,
  };

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          {...motionProps}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <Link href={href} aria-label={ariaLabel} className={baseClass}>
        <motion.span
          style={disableMagnetic ? undefined : { x: springX, y: springY, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button type="button" onClick={onClick} aria-label={ariaLabel} {...motionProps}>
      {children}
    </motion.button>
  );
}
