'use client';

import { createContext, useContext } from 'react';

type ScrollTarget = string | number | HTMLElement;

type LenisContextValue = {
  scrollTo: (target: ScrollTarget) => void;
};

export const LenisContext = createContext<LenisContextValue | null>(null);

export function useLenisScroll() {
  const ctx = useContext(LenisContext);

  return (target: ScrollTarget) => {
    if (ctx) {
      ctx.scrollTo(target);
      return;
    }

    if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }

    target.scrollIntoView({ behavior: 'smooth' });
  };
}
