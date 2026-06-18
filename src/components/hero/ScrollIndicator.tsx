'use client';

import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { useLenisScroll } from '@/context/LenisContext';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface ScrollIndicatorProps {
  targetId?: string;
}

export function ScrollIndicator({ targetId = '#about' }: ScrollIndicatorProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const scrollTo = useLenisScroll();

  return (
    <motion.button
      type="button"
      onClick={() => scrollTo(targetId)}
      aria-label="Scroll to about section"
      className="scroll-indicator hero-animate-pending absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cinematic-muted transition-colors duration-200 hover:text-cinematic-text cursor-pointer min-[900px]:flex max-[700px]:hidden"
      animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="section-label text-[10px] text-cinematic-muted">Scroll</span>
      <ChevronDown size={20} aria-hidden="true" />
    </motion.button>
  );
}
