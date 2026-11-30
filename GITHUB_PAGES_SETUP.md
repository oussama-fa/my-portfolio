# GitHub Pages Deployment Setup

This guide walks through deploying this portfolio to GitHub Pages with a custom domain (oufarah.dev) using GitHub Education benefits.

## Prerequisites

- GitHub account with GitHub Education benefits (free custom domain)
- Domain registered (oufarah.dev) or subdomain access
- Repository pushed to GitHub

## Step 1: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under **Build and deployment** → **Source**, select **GitHub Actions**
4. Under **Custom domain**, enter: `oufarah.dev`
5. Check **Enforce HTTPS** (may take a few minutes to become available after DNS propagates)

## Step 2: Configure DNS Records

Add these DNS records at your domain registrar (Namecheap, GoDaddy, Cloudflare, etc.):

### For apex domain (oufarah.dev):
| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | 185.199.108.153 | Auto |
| A | @ | 185.199.109.153 | Auto |
| A | @ | 185.199.110.153 | Auto |
| A | @ | 185.199.111.153 | Auto |

### For www subdomain (www.oufarah.dev):
| Type | Name | Value | TTL |
|------|------|-------|-----|
| CNAME | www | oufarah.github.io | Auto |

> **Note:** Replace `oufarah.github.io` with `<your-username>.github.io` if your GitHub username is different.

## Step 3: Add Environment Variables (Optional but Recommended)

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **Variables** tab → **New repository variable**
3. Add:
   - Name: `NEXT_PUBLIC_SITE_URL`
   - Value: `https://oufarah.dev`

This ensures sitemaps, Open Graph tags, and canonical URLs use your custom domain.

## Step 4: Deploy

Push to the `main` branch:

```bash
git add .
git commit -m "Configure GitHub Pages deployment"
git push origin main
```

The GitHub Action will:
1. Install dependencies
2. Build the static site (`npm run build`)
3. Upload the `out/` folder as an artifact
4. Deploy to GitHub Pages

Check the **Actions** tab to monitor deployment progress.

## Step 5: Verify Deployment

Once the workflow completes:
- Visit `https://oufarah.dev` — your portfolio should be live
- Check that HTTPS is enforced (padlock icon in browser)
- Verify sitemap at `https://oufarah.dev/sitemap.xml`

## Troubleshooting

### Build fails with "PPR cannot be enabled in export mode"
Ensure `next.config.ts` has:
```typescript
// cacheComponents: false (or commented out)
// partialPrefetching: false (or commented out)
output: 'export',
images: { unoptimized: true },
trailingSlash: true,
```

### 404 on refresh / deep links
GitHub Pages doesn't support client-side routing for SPAs. This project uses static export (`output: 'export'`), so all routes are pre-rendered as HTML files. Ensure `trailingSlash: true` is set.

### Custom domain not working
1. Verify DNS records propagated: `dig oufarah.dev A` and `dig www.oufarah.dev CNAME`
2. Check GitHub Pages settings — custom domain should show a green checkmark
3. Wait up to 24 hours for DNS propagation

### Sitemap shows wrong URLs
Ensure `NEXT_PUBLIC_SITE_URL` variable is set in GitHub Actions variables, or the workflow will auto-detect from the repository.

## GitHub Education Benefits

As a student, you get:
- ✅ Free custom domain on GitHub Pages
- ✅ Free private repositories
- ✅ GitHub Copilot free
- ✅ GitHub Actions minutes included

Apply at: https://education.github.com/pack

## Useful Commands

```bash
# Local preview of production build
npm run build && npx serve out

# Check DNS propagation
dig oufarah.dev A
dig www.oufarah.dev CNAME

# Force rebuild (empty commit)
git commit --allow-empty -m "Trigger rebuild" && git push
```

## Files Created/Modified

| File | Purpose |
|------|---------|
| `.github/workflows/deploy.yml` | GitHub Actions workflow |
| `next.config.ts` | Static export config |
| `public/CNAME` | Custom domain (oufarah.dev) |
| `public/.nojekyll` | Disable Jekyll processing |
| `GITHUB_PAGES_SETUP.md` | This guide |