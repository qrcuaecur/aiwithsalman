'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';
import { useLenisScroll } from '@/context/LenisContext';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#github', label: 'GitHub' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

const sectionIds = ['hero', ...navLinks.map((link) => link.href.slice(1))];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const scrollTo = useLenisScroll();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      // Small delay to let menu close animation start
      setTimeout(() => scrollTo(href), 100);
    },
    [scrollTo],
  );

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-30 transition-all duration-500 safe-top',
        scrolled
          ? 'border-b border-white/8 bg-cinematic-bg/80 backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <nav
        className="section-container flex h-14 sm:h-16 lg:h-20 items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="font-display text-lg font-medium text-white transition-colors hover:text-cinematic-orange"
        >
          {profile.name.full.split(' ')[0]}
          <span className="font-mono text-cinematic-orange">.</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <li key={link.href} className="relative">
                <button
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer',
                    isActive
                      ? 'text-white'
                      : 'text-cinematic-muted hover:bg-white/5 hover:text-white',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-cinematic-orange/25 bg-cinematic-orange/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="lg:hidden rounded-lg p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-cinematic-muted transition-colors hover:text-white cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Animated mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 top-14 sm:top-16 bg-cinematic-bg/60 backdrop-blur-sm z-20"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden border-t border-white/8 bg-cinematic-bg/95 backdrop-blur-xl relative z-30"
            >
              <ul className="section-container flex flex-col gap-1 py-4 safe-bottom">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.href.slice(1);

                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(link.href)}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'w-full rounded-xl px-4 py-3.5 min-h-[48px] text-left font-mono text-sm uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer flex items-center gap-3',
                          isActive
                            ? 'bg-cinematic-orange/10 text-white border border-cinematic-orange/20'
                            : 'text-cinematic-muted hover:bg-white/5 hover:text-white',
                        )}
                      >
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-cinematic-orange flex-shrink-0" />
                        )}
                        {link.label}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
