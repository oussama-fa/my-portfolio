# Oussama FARAH — Portfolio

A modern, terminal-inspired portfolio website built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**. Features a distinctive command-line aesthetic with smooth animations, dark/light theme switching, and a fully responsive design.

**Live Demo:** [oufarah.me](https://oufarah.me) *(deploy on Vercel to get your URL)*

---

## ✨ Features

- **Terminal Hero** — Interactive command-line introduction with animated typing effect
- **Project Showcase** — Filterable project cards with tags, tech stacks, and live/demo links
- **Case Studies** — In-depth project breakdowns (e.g., [SellerFlow](/case-studies/sellerflow) — an all-in-one business platform)
- **Game Development Section** — Dedicated area for game dev projects with cartridge-style cards
- **Deep Dives** — Technical article previews linking to detailed write-ups
- **Timeline** — Education & experience history with expandable details
- **Contact Form** — Functional form with validation (configured for Formspree/EmailJS)
- **Theme Toggle** — Dark/Light mode with system preference detection and localStorage persistence
- **Accessible** — Semantic HTML, skip links, ARIA labels, focus management
- **SEO Ready** — Metadata, Open Graph tags, sitemap generation via `next-sitemap`

---

## 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| **Framework** | Next.js 16 (App Router), React 19 |
| **Styling** | Tailwind CSS 4, CSS Variables, `tw-animate-css` |
| **UI Components** | shadcn/ui patterns (Radix UI primitives), `@base-ui/react` |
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
│   │   ├── case-studies/   # Case study pages (dynamic routes)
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
│   │   │   └── timeline.ts # Timeline data (education/experience)
│   │   └── utils.ts        # Utility functions (cn, etc.)
│   └── providers/          # React context providers
│       └── ThemeProvider.tsx
├── .env.example            # Environment variable template
├── components.json         # shadcn/ui config
├── eslint.config.mjs       # ESLint flat config
├── next.config.ts          # Next.js configuration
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

# Preview production build locally
npm run start
```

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
| `FORMSPREE_ENDPOINT` | Formspree form ID for contact form | No |
| `EMAILJS_SERVICE_ID` | EmailJS service ID (alternative) | No |
| `EMAILJS_TEMPLATE_ID` | EmailJS template ID | No |
| `EMAILJS_PUBLIC_KEY` | EmailJS public key | No |

### Theming

Colors are defined as CSS variables in `src/app/globals.css`. The design uses a two-layer token system:

- **Primitive tokens** — Raw color values (`--color-slate-900`, `--color-emerald-500`, etc.)
- **Semantic tokens** — Meaningful aliases (`--bg-primary`, `--fg-primary`, `--accent`, `--border`, etc.)

Switch between dark/light mode via the theme toggle; preference persists in `localStorage`.

### Adding Projects

Edit `src/components/ui/ProjectFilter.tsx` — add entries to the `projects` array:

```typescript
{
  id: 'my-project',
  title: 'Project Name',
  description: 'Short description...',
  longDescription: 'Detailed description for modal...',
  tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  techStack: ['React', 'Node.js', 'Docker'],
  githubUrl: 'https://github.com/...',
  liveUrl: 'https://...',
  imageUrl: '/images/project-thumb.png',
  featured: true,
  category: 'fullstack', // 'fullstack' | 'game-dev' | 'systems' | 'tools'
}
```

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
   - Custom domain: `oufarah.dev` (add your domain)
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
   - Add `NEXT_PUBLIC_SITE_URL` = `https://oufarah.dev`

4. **Deploy:**
   - Push to `main` branch
   - GitHub Actions will automatically build and deploy

### Vercel (Alternative)

1. Push to GitHub/GitLab/Bitbucket
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Add environment variables from `.env.example`
4. Deploy — automatic builds on push to main

### Docker

```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
# Build & run
docker build -t my-portfolio .
docker run -p 3000:3000 my-portfolio
```

> Enable `output: 'standalone'` in `next.config.ts` for Docker deployment. For GitHub Pages, `output: 'export'` is used instead.

---

## 📝 License

MIT License — feel free to use this as a template for your own portfolio. Attribution appreciated but not required.

---

## 🙋 Author

**Oussama FARAH**  
Software Engineering Student @ 1337 (42 Network)  
- GitHub: [@oufarah](https://github.com/oufarah)
- LinkedIn: [oufarah](https://linkedin.com/in/oufarah)
- Portfolio: [oufarah](https://oufarah.me)
- Email: oussama.farah@1337.ma

---

*Built with Next.js, Tailwind CSS, and a lot of ☕*