'use client';

import { Moon, Sun } from 'lucide-react';
import { useThemeContext } from '@/providers/ThemeProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useThemeContext();
  const reducedMotion = useReducedMotion();

  if (!mounted) {
    return (
      <button
        className="relative h-10 w-10 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)]"
        aria-label="Theme toggle"
        disabled
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Sun className="h-5 w-5 text-[var(--fg-muted)]" aria-hidden="true" />
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'relative h-10 w-10 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border)]',
        'hover:bg-[var(--accent-subtle)] transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]',
        'flex items-center justify-center'
      )}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={theme === 'dark'}
    >
      <AnimatePresence mode="wait">
        {theme === 'dark' ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.8 }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute"
          >
            <Sun className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.8 }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute"
          >
            <Moon className="h-5 w-5 text-[var(--fg-secondary)]" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}