'use client';

import { motion } from 'motion/react';
import { GitBranch, ExternalLink, ChevronRight, CheckCircle, Code, Database, Server, Shield, Globe, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

const techStack = {
  frontend: ['Next.js 15 (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'Recharts', 'Zod', 'Lucide React'],
  backend: ['NestJS 12 (Express)', 'TypeScript', 'class-validator', 'JWT (HTTP-only cookies)', 'bcrypt', 'Nodemailer'],
  database: ['PostgreSQL 16', 'TypeORM'],
  ai: ['Groq SDK (LLM API)', 'Streaming responses', 'Rate limiting'],
  security: ['Nginx + ModSecurity (OWASP CRS)', 'HashiCorp Vault', 'HTTPS/TLS'],
  devops: ['Docker', 'Docker Compose', 'Health checks', 'Automated DB backups', 'Make'],
  testing: ['Vitest', 'Supertest', 'ESLint', 'oxlint', 'Prettier', 'GitBranch Actions'],
};

const myContributions = [
  {
    icon: Database,
    title: 'Database Design & Multi-tenancy',
    items: [
      'Designed PostgreSQL schema for organizations, users, products, categories, stock movements, sales, purchases, expenses, accounting entries',
      'Implemented row-level security (RLS) policies for organization-level data isolation',
      'Created TypeORM entities and migrations with proper indexing and constraints',
      'Optimistic locking on stock movements using version columns to prevent race conditions'
    ]
  },
  {
    icon: Server,
    title: 'Backend API (NestJS)',
    items: [
      'Implemented REST endpoints for inventory CRUD, sales processing, cash register sessions, purchase orders',
      'Class-validator DTOs for request validation with custom decorators',
      'JWT authentication with HTTP-only cookies, refresh token rotation',
      'Role-based access control (admin, manager, cashier, accountant) with guards',
      'TypeORM repositories with custom query methods for complex business logic'
    ]
  },
  {
    icon: Code,
    title: 'Frontend (Next.js 15 + React 19)',
    items: [
      'Built POS interface: cart, payment flow, receipt generation, cash register open/close',
      'Organization dashboard with real-time metrics and charts (Recharts)',
      'Product/inventory management with advanced search, filters, pagination',
      'User administration: profiles, avatars, roles, online status, friend system',
      'shadcn/ui components with Zod validation and React Hook Form'
    ]
  },
  {
    icon: Shield,
    title: 'Authentication & Security',
    items: [
      'Email/password with bcrypt hashing and salting',
      'OAuth2 integration: Google and 42 Intra',
      'JWT in HTTP-only secure cookies with CSRF protection',
      'Rate limiting on auth endpoints and API routes'
    ]
  },
  {
    icon: Layers,
    title: 'DevOps & Infrastructure',
    items: [
      'Docker Compose orchestration: Nginx, Next.js, NestJS, PostgreSQL, Vault',
      'Nginx reverse proxy with TLS termination (self-signed certs for dev)',
      'Health checks for all services with dependency ordering',
      'Automated database backups via cron in dedicated container',
      'Secrets management via HashiCorp Vault, .env.example only in repo'
    ]
  },
  {
    icon: Globe,
    title: 'Internationalization & API',
    items: [
      'i18n with next-intl: English, French, Spanish',
      'Language switcher in UI, RTL-ready structure',
      'Public REST API with API keys, rate limiting, OpenAPI documentation',
      '5+ documented endpoints for external integrations'
    ]
  },
];

const architectureFeatures = [
  { icon: Shield, title: 'WAF Protection', desc: 'ModSecurity with OWASP Core Rule Set at edge' },
  { icon: Database, title: 'PostgreSQL 16', desc: 'Primary database with RLS for multi-tenancy' },
  { icon: Server, title: 'NestJS Backend', desc: 'REST API with TypeORM, JWT auth, RBAC' },
  { icon: Code, title: 'Next.js Frontend', desc: 'App Router, Server Components, shadcn/ui' },
  { icon: Layers, title: 'HashiCorp Vault', desc: 'Secrets management for API keys, credentials' },
  { icon: Globe, title: 'Groq LLM API', desc: 'Streaming AI assistant with rate limiting' },
];

const outcomes = [
  'Delivered 25/14 required modules (major + minor) exceeding minimum requirements',
  'Production-ready Docker deployment with single command: <code>make up</code>',
  'All mandatory requirements covered: frontend, backend, database, auth, API, multi-user, privacy policy, terms',
  'Code quality enforced: ESLint + oxlint + Prettier, Vitest unit tests, Supertest integration tests',
  'Git workflow: feature branches, pull requests, commits from all 5 team members',
];

export function SellerFlowCaseStudy() {
  return (
    <article className="py-20 px-4" aria-labelledby="sellerflow-heading">
      <div className="max-w-5xl mx-auto space-y-20">
        {/* Hero */}
        <header className="text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm">
            <span className="px-2 py-0.5 rounded bg-[var(--accent-subtle)]">Team of 5</span>
            <span className="px-2 py-0.5 rounded bg-[var(--accent-subtle)]">ft_transcendence capstone</span>
            <span className="px-2 py-0.5 rounded bg-[var(--accent-subtle)]">1337 Khouribga</span>
          </div>
          <h1 id="sellerflow-heading" className="font-heading text-4xl md:text-6xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
            SellerFlow
          </h1>
          <p className="text-[var(--fg-secondary)] text-xl max-w-3xl mx-auto leading-relaxed">
            All-in-one business management platform for small shops and SMEs in Morocco.
            Unifies POS, inventory, purchasing, expenses, and accounting in one multi-tenant application.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-[var(--fg-secondary)]">
              <span className="font-medium text-[var(--fg-primary)]">My Role:</span> Full-Stack Engineer
            </span>
            <span className="flex items-center gap-1 text-[var(--fg-secondary)]">
              <span className="font-medium text-[var(--fg-primary)]">Stack:</span> Next.js · NestJS · PostgreSQL · TypeORM · Docker · Tailwind · shadcn/ui
            </span>
          </div>
        </header>

        {/* Problem */}
        <section>
          <h2 className="font-heading text-3xl font-semibold text-[var(--fg-primary)] mb-4">Problem</h2>
          <div className="prose prose-invert max-w-none text-[var(--fg-secondary)] leading-relaxed">
            <p>
              Many small businesses in Morocco still track inventory, sales, and expenses on paper,
              in Excel files, or with several separate tools. This leads to stock errors, lost sales,
              and owners who don&apos;t really know if they are making money.
            </p>
            <p>
              <strong>Business owners</strong> want a clear view of sales, stock, expenses and profit,
              plus control over who does what.
              <strong>Employees / cashiers</strong> need a fast, simple interface to sell, open and close
              the caisse, and record purchases.
              <strong>Accountants / managers</strong> need reports, exports and accounting views.
              <strong>External tools</strong> (e-commerce sites, scripts) need to read or update products
              and stock through an API.
            </p>
          </div>
        </section>

        {/* My Contributions */}
        <section>
          <h2 className="font-heading text-3xl font-semibold text-[var(--fg-primary)] mb-4">My Contributions</h2>
          <p className="text-[var(--fg-secondary)] mb-8">
            This was a <strong>team of 5</strong> (ayameur, sbaghdad, yael-ma, oufarah, nbougrin).
            The contributions below reflect <strong>my personal work</strong> on the project.
          </p>

          <div className="space-y-6">
            {myContributions.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[var(--accent-subtle)] text-[var(--accent)] flex-shrink-0">
                    <section.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-semibold text-[var(--fg-primary)] mb-3">
                      {section.title}
                    </h3>
                    <ul className="space-y-2" role="list">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex gap-3 text-[var(--fg-secondary)] leading-relaxed">
                          <span className="text-[var(--accent)] font-mono mt-0.5 flex-shrink-0" aria-hidden="true">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section>
          <h2 className="font-heading text-3xl font-semibold text-[var(--fg-primary)] mb-4">Architecture</h2>

          {/* Architecture Diagram */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 mb-8 overflow-x-auto">
            <pre className="font-mono text-sm text-[var(--fg-secondary)] leading-relaxed">
{`┌─────────────┐     ┌──────────────────────┐     ┌─────────────┐
│   Browser   │────▶│ Nginx + ModSecurity  │────▶│  Next.js    │
│  (Client)   │     │  (WAF, TLS, Proxy)   │     │  (Frontend) │
└─────────────┘     └──────────┬───────────┘     └──────┬──────┘
                               │                        │
                               ▼                        ▼
                        ┌─────────────┐           ┌─────────────┐
                        │  NestJS     │◀─────────▶│ PostgreSQL  │
                        │  (Backend)  │  TypeORM  │  (Primary)  │
                        └──────┬──────┘           └──────┬──────┘
                               │                        │
                               ▼                        ▼
                        ┌─────────────┐           ┌─────────────┐
                        │   Vault     │           │   Groq      │
                        │  (Secrets)  │           │  (LLM API)  │
                        └─────────────┘           └─────────────┘

All services run in Docker containers on a private network.
Only the reverse proxy (port 443) is exposed externally.
Secrets live in Vault; repository contains only .env.example.`}
            </pre>
          </div>

          {/* Architecture Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {architectureFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-5"
              >
                <div className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] w-fit mb-3">
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h4 className="font-heading text-lg font-semibold text-[var(--fg-primary)] mb-1">
                  {feature.title}
                </h4>
                <p className="text-[var(--fg-secondary)] text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <h2 className="font-heading text-3xl font-semibold text-[var(--fg-primary)] mb-4">Tech Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(techStack).map(([category, technologies], catIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: catIndex * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl p-5"
              >
                <h4 className="font-heading text-lg font-semibold text-[var(--fg-primary)] mb-3 flex items-center gap-2">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--fg-secondary)] border border-[var(--border)]">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Outcomes */}
        <section>
          <h2 className="font-heading text-3xl font-semibold text-[var(--fg-primary)] mb-4">Outcome</h2>
          <ul className="space-y-3" role="list">
            {outcomes.map((outcome, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-3 text-[var(--fg-secondary)] leading-relaxed"
              >
                <CheckCircle className="h-5 w-5 text-[var(--success)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span dangerouslySetInnerHTML={{ __html: outcome }} />
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Links */}
        <section className="pt-8 border-t border-[var(--border)]">
          <h2 className="font-heading text-3xl font-semibold text-[var(--fg-primary)] mb-4">Resources</h2>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/oussama-fa/SellerFlow"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-[var(--bg-primary)] font-semibold hover:bg-[var(--accent-hover)] transition-colors"
            >
              <GitBranch className="h-5 w-5" aria-hidden="true" />
              View Repository
            </a>
            <a
              href="/assets/SellerFlow_Proposal.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--fg-primary)] font-semibold hover:border-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-all"
            >
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
              Proposal PDF
            </a>
          </div>

          <p className="mt-6 text-sm text-[var(--fg-muted)]">
            <strong>Honesty note:</strong> Technologies listed in the proposal (e.g., Recharts, Groq SDK, Vitest, ModSecurity, Vault)
            were team decisions. I implemented the components documented above. The repository is private (academic project)
            but available for review upon request.
          </p>
        </section>
      </div>
    </article>
  );
}