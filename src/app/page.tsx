import { Metadata } from 'next';
import { TerminalHero } from '@/components/ui/TerminalHero';
import { AboutSection } from '@/components/ui/AboutSection';
import { ProjectFilter } from '@/components/ui/ProjectFilter';
import { GameDevSection } from '@/components/ui/GameDevSection';
import { DeepDivesSection } from '@/components/ui/DeepDivesSection';
import { Timeline } from '@/components/ui/Timeline';
import { ContactForm } from '@/components/ui/ContactForm';
import { Nav } from '@/components/ui/Nav';
import { Footer } from '@/components/ui/Footer';
import { timeline } from '@/lib/data/timeline';

export const metadata: Metadata = {
  title: 'Oussama FARAH — Software Engineer',
  description: 'Software engineering student at 1337 (42 Network). Systems programming, game development, full-stack web applications.',
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)]">
      {/* Skip link for accessibility */}
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--accent)] text-[var(--bg-primary)] rounded">
        Skip to main content
      </a>

      {/* Navigation */}
      <Nav />

      {/* Main Content */}
      <main id="main">
        {/* Hero */}
        <TerminalHero />

        {/* About Section */}
        <AboutSection />

        {/* Section Divider */}
        <div className="section-divider" aria-hidden="true" />

        {/* Projects */}
        <ProjectFilter />

        {/* Section Divider */}
        <div className="section-divider" aria-hidden="true" />

        {/* Case Studies */}
        <section id="case-studies" className="py-24 px-4" aria-labelledby="case-studies-heading">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm">
              <span className="relative px-2">02</span>
              <span className="relative px-2">Case Studies</span>
            </div>
            <h2 id="case-studies-heading" className="font-heading text-4xl md:text-5xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
              Case Studies
            </h2>
            <p className="text-[var(--fg-secondary)] text-lg mb-8 max-w-2xl mx-auto">
              Detailed breakdowns of significant projects with architecture, decisions, and outcomes.
            </p>
            <a
              href="/case-studies/sellerflow"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-[var(--bg-primary)] font-semibold hover:bg-[var(--accent-hover)] transition-colors"
            >
              SellerFlow — All-in-One Business Platform
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </section>

        {/* Section Divider */}
        <div className="section-divider" aria-hidden="true" />

        {/* Game Dev */}
        <GameDevSection />

        {/* Section Divider */}
        <div className="section-divider" aria-hidden="true" />

        {/* Deep Dives */}
        <DeepDivesSection />

        {/* Section Divider */}
        <div className="section-divider" aria-hidden="true" />

        {/* Timeline */}
        <Timeline entries={timeline} />

        {/* Section Divider */}
        <div className="section-divider" aria-hidden="true" />

        {/* Contact */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}