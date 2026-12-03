'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';
import { useLenisScroll } from '@/context/LenisContext';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const;

const MENU_ID = 'mobile-menu';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>('hero');
  const scrollTo = useLenisScroll();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Only hand focus back to the toggle when the menu was dismissed, not when a link was followed.
  const restoreFocusRef = useRef(false);

  const closeMenu = useCallback((restoreFocus: boolean) => {
    restoreFocusRef.current = restoreFocus;
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which section is in view. Sections that are not in the nav clear the indicator.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Menu side effects: scroll lock, focus placement, Escape, focus trap, breakpoint change.
  useEffect(() => {
    const root = document.documentElement;

    if (!menuOpen) {
      root.classList.remove('scroll-locked');
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        toggleRef.current?.focus();
      }
      return;
    }

    root.classList.add('scroll-locked');
    // Wait a frame so the panel is visible and no longer inert before focusing into it.
    const focusFrame = requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;

      const links = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a') ?? []);
      const focusable = [toggleRef.current, ...links].filter(
        (element): element is HTMLElement => element !== null,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;
      const inside = current !== null && focusable.includes(current);

      if (event.shiftKey && (!inside || current === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || current === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = () => {
      if (desktop.matches) closeMenu(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
      root.classList.remove('scroll-locked');
    };
  }, [menuOpen, closeMenu]);

  const handleNavigate = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      // Let modified clicks (new tab, etc.) behave natively.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      closeMenu(false);

      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        // Move keyboard focus with the scroll so the next Tab continues from the section.
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }

      window.history.replaceState(null, '', href);
      scrollTo(href);
    },
    [closeMenu, scrollTo],
  );

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        'intro-fade safe-top fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300',
        solid
          ? 'border-white/10 bg-cinematic-bg/90 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <nav
        className="section-container flex h-16 items-center justify-between md:h-20"
        aria-label="Primary"
      >
        <a
          href="#hero"
          onClick={(event) => handleNavigate(event, '#hero')}
          aria-label={`${profile.name.full}, back to top`}
          className="-ml-1 inline-flex min-h-[44px] items-center px-1 font-display text-[1.375rem] font-medium leading-none text-white"
        >
          {profile.name.brand}
          <span className="text-cinematic-orange" aria-hidden="true">
            .
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex lg:gap-3">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => handleNavigate(event, link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative inline-flex min-h-[44px] items-center px-3 font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-200',
                    isActive ? 'text-white' : 'text-white/75 hover:text-white',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 bottom-2 h-px bg-cinematic-orange"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2.5 flex h-11 w-11 items-center justify-center text-white md:hidden"
          onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls={MENU_ID}
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span
              className={cn(
                'hamburger-bar top-0',
                menuOpen && 'translate-y-[6.25px] rotate-45',
              )}
            />
            <span
              className={cn('hamburger-bar top-[6.25px]', menuOpen && 'scale-x-0 opacity-0')}
            />
            <span
              className={cn(
                'hamburger-bar top-[12.5px]',
                menuOpen && '-translate-y-[6.25px] -rotate-45',
              )}
            />
          </span>
        </button>
      </nav>

      <div
        id={MENU_ID}
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        inert={!menuOpen}
        data-lenis-prevent
        className={cn(
          'absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-cinematic-bg md:hidden',
          // Visible immediately on open; hidden only after the fade-out has finished.
          menuOpen
            ? 'visible opacity-100 [transition:opacity_300ms_cubic-bezier(0.22,1,0.36,1)]'
            : 'invisible opacity-0 [transition:opacity_200ms_ease,visibility_0s_linear_200ms]',
        )}
      >
        <ul className="section-container safe-bottom flex flex-col pt-4">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <li
                key={link.href}
                className={cn(
                  'border-b border-white/10 transition-[opacity,transform] duration-300 ease-out-quart',
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
                )}
                style={{ transitionDelay: menuOpen ? `${60 + index * 40}ms` : '0ms' }}
              >
                <a
                  href={link.href}
                  onClick={(event) => handleNavigate(event, link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex min-h-[60px] items-center justify-between font-display text-2xl',
                    isActive ? 'text-white' : 'text-cinematic-muted',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-cinematic-orange"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="section-container mt-8 flex flex-col gap-2 pb-10 font-mono text-xs uppercase tracking-[0.18em] text-cinematic-subtle">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-[44px] items-center normal-case tracking-normal text-cinematic-muted"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </header>
  );
}
