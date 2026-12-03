'use client';

import { profile } from '@/data/profile';
import { useLenisScroll } from '@/context/LenisContext';

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#what-i-build', label: 'What I Build' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#automation-lab', label: 'Automation Lab' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Footer() {
  const scrollTo = useLenisScroll();

  return (
    <footer className="safe-bottom border-t border-white/10 bg-cinematic-bg">
      <div className="section-container flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl text-white">
            {profile.name.brand}
            <span className="text-cinematic-orange" aria-hidden="true">
              .
            </span>
          </p>
          <p className="mt-2 text-sm text-cinematic-subtle">
            © {new Date().getFullYear()} {profile.name.full}. {profile.role}.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="-mx-2 flex flex-wrap gap-x-1 gap-y-0">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    window.history.replaceState(null, '', link.href);
                    scrollTo(link.href);
                  }}
                  className="inline-flex min-h-[44px] items-center px-2 font-mono text-xs uppercase tracking-[0.14em] text-cinematic-muted transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
