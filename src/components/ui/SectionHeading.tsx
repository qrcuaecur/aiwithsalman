'use client';

import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      className={`mb-8 sm:mb-12 lg:mb-16 max-w-3xl ${alignClass}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && <p className="section-label mb-2 sm:mb-3">{label}</p>}
      <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.1] sm:leading-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-cinematic-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
