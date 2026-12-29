# Oussama FARAH — Portfolio

A modern, terminal-inspired portfolio website built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**. Features a distinctive command-line aesthetic with smooth animations, dark/light theme switching, and a fully responsive design.

**Live Demo:** [my-portfolio-oussama05farah-5777.vercel.app](https://my-portfolio-oussama05farah-5777.vercel.app)

---

## ✨ Features

- **Terminal Hero** — Interactive command-line introduction with animated typing effect
- **Project Showcase** — Filterable project cards with tags, tech stacks, and live/demo links
- **Case Studies** — In-depth project breakdowns (e.g., [SellerFlow](/case-studies/sellerflow) — an all-in-one business platform)
- **Game Development Section** — Dedicated area for game dev projects with cartridge-style cards
- **Deep Dives** — Technical article previews linking to detailed write-ups
- **Timeline** — Education & experience history with expandable details
- **Contact Form** — Functional form with validation and spam protection (Formspree)
- **Theme Toggle** — Dark/Light mode with system preference detection and localStorage persistence
- **Accessible** — Semantic HTML, skip links, ARIA labels, focus management
- **SEO Ready** — Metadata, Open Graph tags, sitemap generation via `next-sitemap`

---

## 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | Next.js 16 (App Router), React 19 |
| **Styling** | Tailwind CSS 4, CSS Variables, `tw-animate-css` |
| **UI Components** | shadcn/ui patterns (Base UI primitives), `@base-ui/react` |
| **Animation** | Motion (Framer Motion) |
| **Icons** | Lucide React |
| **Utilities** | `clsx`, `tailwind-merge`, `class-variance-authority` |
| **Linting** | ESLint 9, `eslint-config-next` |
| **TypeScript** | Strict mode, path aliases (`@/*`) |
| **Deployment** | Vercel (recommended), Docker-ready |

---

## 📁 Project Structure

```
my-portfolio/
├── public/                 # Static assets (favicon, images, etc.)
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── case-studies/   # Case study pages
│   │   │   └── sellerflow/
│   │   ├── globals.css     # Global styles + CSS variables (theming)
│   │   ├── layout.tsx      # Root layout with providers
│   │   ├── page.tsx        # Homepage composition
│   │   └── not-found.tsx   # 404 page
│   ├── components/
│   │   └── ui/             # Reusable UI components
│   │       ├── AboutSection.tsx
│   │       ├── ContactForm.tsx
│   │       ├── DeepDiveCard.tsx
│   │       ├── DeepDivesSection.tsx
│   │       ├── Footer.tsx
│   │       ├── GameCartridge.tsx
│   │       ├── GameDevSection.tsx
│   │       ├── Nav.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── ProjectFilter.tsx
│   │       ├── SellerFlowCaseStudy.tsx
│   │       ├── TerminalHero.tsx
│   │       ├── ThemeToggle.tsx
│   │       ├── Timeline.tsx
│   │       └── ...shadcn/ui primitives (accordion, button, card, etc.)
│   ├── hooks/              # Custom React hooks
│   ├── lib/
│   │   ├── data/
│   │   │   ├── timeline.ts       # Timeline data (education/experience)
│   │   │   ├── projects.ts       # Project showcase data
│   │   │   ├── gameProjects.ts   # Game dev section data
│   │   │   └── deepDives.ts      # Deep dive articles
│   │   └── utils.ts        # Utility functions (cn, etc.)
│   └── providers/          # React context providers
│       └── ThemeProvider.tsx
├── .env.example            # Environment variable template
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages deployment
├── components.json         # shadcn/ui config
├── Dockerfile              # Multi-stage static build + nginx
├── nginx.conf              # nginx routing/404 config
├── eslint.config.mjs       # ESLint flat config
├── next.config.ts          # Next.js configuration (static export)
├── next-sitemap.config.js  # Sitemap generation config
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** 10+ / **pnpm** 9+ / **yarn** 4+ / **bun** 1+

### Installation

```bash
# Clone the repository
git clone https://github.com/oufarah/my-portfolio.git
cd my-portfolio

# Install dependencies
npm install
# or: pnpm install / yarn install / bun install
```

### Development

```bash
# Start dev server with Turbopack
npm run dev

# Open http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally (static export)
npx serve out
```

`next start` is not supported with `output: 'export'` (static export). Serve the
generated `out/` directory with any static file server instead.

### Linting

```bash
# Run ESLint
npm run lint
```

---

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SITE_URL` | Production URL (for sitemap, OG tags) | Yes (prod) |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree form endpoint for the contact form | No (falls back to a bundled endpoint) |

### Theming

Colors are defined as CSS variables in `src/app/globals.css`. The design uses a two-layer token system:

- **Primitive tokens** — Raw color values (`--color-slate-900`, `--color-emerald-500`, etc.)
- **Semantic tokens** — Meaningful aliases (`--bg-primary`, `--fg-primary`, `--accent`, `--border`, etc.)

Switch between dark/light mode via the theme toggle; preference persists in `localStorage`.

### Adding Projects

Edit `src/lib/data/projects.ts` — add an entry to the `projects` array:

```typescript
{
  id: 'my-project',
  name: 'Project Name',
  description: 'Short description used by the card.',
  longDescription: 'Detailed description shown in the case study/modal.',
  category: 'fullstack', // 'fullstack' | 'systems' | 'graphics' | 'network' | 'devops'
  stack: ['React', 'Node.js', 'Docker'],
  myContributions: ['What you built', 'Impact'],
  whatILearned: ['Lesson 1', 'Lesson 2'],
  githubUrl: 'https://github.com/...',
  demoUrl: undefined, // optional live demo
  videoUrl: undefined, // optional gameplay video
  thumbnail: '/images/project-thumb.svg',
  featured: true,
}
```

Group related modules by setting `isGroup: true` and adding `subProjects` (each with a `name`, `description`, and `githubUrl`).

### Adding Case Studies

1. Create a new folder under `src/app/case-studies/your-project/`
2. Add `page.tsx` with your case study content
3. Link it from the homepage case studies section (`src/app/page.tsx`)

---

## 🧩 Key Components

| Component | Purpose |
|-----------|---------|
| `TerminalHero` | Animated terminal-style intro with command history |
| `ProjectFilter` | Filterable grid of project cards with category tabs |
| `GameDevSection` | Cartridge-styled cards for game projects |
| `DeepDivesSection` | Article previews with "Read more" links |
| `Timeline` | Expandable education/experience timeline |
| `ContactForm` | Validated form with honeypot spam protection |
| `ThemeToggle` | Dark/light/system theme switcher |
| `Nav` / `Footer` | Sticky nav with smooth scroll, social links |

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`<main>`, `<nav>`, `<section>`, `<footer>`)
- Skip-to-content link (visible on focus)
- ARIA labels on interactive elements
- Focus-visible outlines for keyboard navigation
- Color contrast ratios meeting WCAG AA
- Reduced motion support via `prefers-reduced-motion`

---

## 📦 Deployment

### GitHub Pages (Recommended for GitHub Education)

This project is configured for deployment to GitHub Pages with a custom domain.

1. **Enable GitHub Pages:**
   - Go to your repository Settings → Pages
   - Source: "GitHub Actions"
   - Custom domain: `my-portfolio-oussama05farah-5777.vercel.app` (add your domain)
   - Enforce HTTPS: ✅

2. **Configure DNS for your custom domain:**
   - Add these DNS records to your domain provider:
     ```
     Type: A, Name: @, Value: 185.199.108.153
     Type: A, Name: @, Value: 185.199.109.153
     Type: A, Name: @, Value: 185.199.110.153
     Type: A, Name: @, Value: 185.199.111.153
     Type: CNAME, Name: www, Value: oufarah.github.io
     ```

3. **Add Environment Variables (Optional):**
   - Go to Settings → Secrets and variables → Actions → Variables
   - Add `NEXT_PUBLIC_SITE_URL` = `https://my-portfolio-oussama05farah-5777.vercel.app`

4. **Deploy:**
   - Push to `main` branch
   - GitHub Actions will automatically build and deploy

### Vercel (Alternative)

1. Push to GitHub/GitLab/Bitbucket
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Add environment variables from `.env.example`
4. Deploy — automatic builds on push to main

### Docker

The project uses a multi-stage Dockerfile that builds the static export and serves
it with nginx (including custom 404 handling):

```bash
# Build & run
docker build -t my-portfolio .
docker run -p 8080:80 my-portfolio
# Open http://localhost:8080
```

`next.config.ts` uses `output: 'export'`, so there is no Node server at runtime;
the Dockerfile serves the generated `out/` directory with nginx. For Vercel or a
Node server, remove `output: 'export'` and switch the Dockerfile back to the
standalone output.

---

## 📝 License

MIT License — feel free to use this as a template for your own portfolio. Attribution appreciated but not required.

---

## 🙋 Author

**Oussama FARAH**  
Software Engineering Student @ 1337 (42 Network)  
- GitHub: [@oufarah](https://github.com/oufarah)
- LinkedIn: [oufarah](https://linkedin.com/in/oufarah)
- Portfolio: [my-portfolio-oussama05farah-5777.vercel.app](https://my-portfolio-oussama05farah-5777.vercel.app)
- Email: oussama.farah@1337.ma

---

*Built with Next.js, Tailwind CSS, and a lot of ☕*