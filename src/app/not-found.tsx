import { Metadata } from 'next';
import Link from 'next/link';
import { Terminal } from 'lucide-react';

export const metadata: Metadata = {
  title: '404 — Not Found',
  description: 'Page not found',
  robots: 'noindex',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <Terminal className="h-16 w-16 mx-auto text-[var(--accent)] mb-4" aria-hidden="true" />
          <h1 className="font-heading text-6xl md:text-8xl font-semibold text-[var(--fg-primary)] mb-2">
            404
          </h1>
          <p className="text-[var(--fg-secondary)] text-lg mb-8">
            segfault: page not found
          </p>
        </div>

        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-6 font-mono text-sm text-[var(--fg-muted)]">
          <pre className="text-left">
{`$ curl -I https://my-portfolio-oussama05farah-5777.vercel.app/this-page
HTTP/1.1 404 Not Found
Content-Type: text/html

$ _`}
          </pre>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[var(--accent)] text-[var(--bg-primary)] font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/#projects"
            className="px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--fg-primary)] font-semibold hover:border-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-all"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}