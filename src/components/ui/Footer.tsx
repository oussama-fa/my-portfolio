'use client';

import { GitBranch, Link, Mail, Rss } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Footer() {
  const [year, setYear] = useState(2025);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[var(--border)] py-12 px-4" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[var(--fg-muted)] text-sm">
            © {year} Oussama FARAH · Built with Next.js, Tailwind, and craft
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/oussama-fa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
              aria-label="GitHub"
            >
              <GitBranch className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/oussamafarah"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
              aria-label="LinkedIn"
            >
              <Link className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="mailto:oussama05farah@gmail.com"
              className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="/rss.xml"
              className="text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
              aria-label="RSS Feed"
            >
              <Rss className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}