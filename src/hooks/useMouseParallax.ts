'use client';

import { useCallback, useEffect, useRef } from 'react';

interface MouseParallaxOptions {
  strength?: number;
  enabled?: boolean;
}

export function useMouseParallax<T extends HTMLElement>(
  options: MouseParallaxOptions = {},
) {
  const { strength = 0.04, enabled = true } = options;
  const ref = useRef<T>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | undefined>(undefined);

  const animate = useCallback(() => {
    current.current.x += (target.current.x - current.current.x) * 0.08;
    current.current.y += (target.current.y - current.current.y) * 0.08;

    if (ref.current) {
      ref.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
    }

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      target.current.x = (e.clientX - centerX) * strength;
      target.current.y = (e.clientY - centerY) * strength;
    };

    rafId.current = requestAnimationFrame(animate);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [animate, enabled, strength]);

  return ref;
}
