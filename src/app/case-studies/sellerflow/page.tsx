import { Metadata } from 'next';
import { SellerFlowCaseStudy } from '@/components/ui/SellerFlowCaseStudy';
import { Nav } from '@/components/ui/Nav';
import { Footer } from '@/components/ui/Footer';

export const metadata: Metadata = {
  title: 'SellerFlow — Case Study',
  description: 'Detailed case study of SellerFlow: a multi-tenant business management platform built with Next.js, NestJS, PostgreSQL, and Docker.',
  openGraph: {
    title: 'SellerFlow — Case Study | Oussama FARAH',
    description: 'Multi-tenant business management platform for Moroccan SMEs.',
    type: 'article',
  },
};

export default function SellerFlowPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--accent)] text-[var(--bg-primary)] rounded">
        Skip to main content
      </a>
      <Nav />
      <main id="main">
        <SellerFlowCaseStudy />
      </main>
      <Footer />
    </div>
  );
}