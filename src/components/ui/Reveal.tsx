'use client';

import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in seconds, for small staggers inside a group. */
  delay?: number;
  as?: 'div' | 'li' | 'article' | 'aside' | 'p';
}

/** Shared scroll reveal: one short fade and rise, played once. */
export const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
export const REVEAL_DURATION = 0.6;

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: REVEAL_DURATION, delay, ease: REVEAL_EASE }}
    >
      {children}
    </Tag>
  );
}
