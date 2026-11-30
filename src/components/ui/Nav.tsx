'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { useThemeContext } from '@/providers/ThemeProvider';

const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#game-dev', label: 'Game Dev' },
  { href: '#deep-dives', label: 'Deep Dives' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#contact', label: 'Contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCaseStudiesPage, setIsCaseStudiesPage] = useState(false);
  const { scrollY } = useScroll();
  const { theme } = useThemeContext();

  useEffect(() => {
    setIsCaseStudiesPage(window.location.pathname.startsWith('/case-studies'));
  }, []);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setScrolled(latest > 20);
    });
    return unsubscribe;
  }, [scrollY]);

  // Use theme-aware background colors
  const navBgDark = useTransform(scrollY, [0, 50], ['rgba(10,10,10,0)', 'rgba(10,10,10,0.9)']);
  const navBgLight = useTransform(scrollY, [0, 50], ['rgba(250,250,249,0)', 'rgba(245,245,244,0.9)']);
  const navBg = theme === 'dark' ? navBgDark : navBgLight;

  const handleAnchorClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.startsWith('#') ? href.slice(1) : href;
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, '', href);
    }
    setMobileOpen(false);
  };

  return (
    <motion.nav
      className={cn(
        'fixed top-4 left-1/2 -translate-x-1/2 z-50',
        'rounded-2xl border border-[var(--border)] px-6 py-3',
        'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        scrolled && 'top-2 px-8 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.4)]',
        'bg-[var(--bg-secondary)]/90 backdrop-blur-md'
      )}
      style={{ background: isCaseStudiesPage ? 'var(--bg-secondary)' : navBg }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-6">
        {isCaseStudiesPage ? (
          // Back button on case studies page
          <motion.button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--accent-subtle)] transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span className="text-sm font-medium hidden sm:inline">Back</span>
          </motion.button>
        ) : (
          // Home link on main page
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              history.pushState(null, '', '#');
            }}
            className="font-heading font-semibold text-lg text-[var(--fg-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer flex items-center gap-2"
            aria-label="Go to top"
          >
            <Home className="h-5 w-5" aria-hidden="true" />
            <span>oufarah</span>
          </motion.button>
        )}

        {!isCaseStudiesPage && (
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <motion.button
                key={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="text-sm font-medium text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer bg-transparent border-none px-2 py-1"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {link.label}
              </motion.button>
            ))}
          </div>
        )}

        <ThemeToggle />

        <button
          className="md:hidden p-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] hover:bg-[var(--accent-subtle)] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {!isCaseStudiesPage && (
        <motion.div
          id="mobile-menu"
          className="md:hidden overflow-hidden border-t border-[var(--border)] pt-4 mt-4"
          initial={false}
          animate={{ height: mobileOpen ? 'auto' : 0, opacity: mobileOpen ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ opacity: mobileOpen ? 1 : 0 }}
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="px-3 py-2 rounded-lg text-[var(--fg-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer text-left bg-transparent border-none"
              >
                {link.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}