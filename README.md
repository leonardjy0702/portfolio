# Joseph Leonard — Portfolio

Astro + React site (homepage) with static portfolio/case-study pages in `public/`.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:8000`. Static subpages (e.g. `casestudy-amb.html`) are served from `public/`.

## Build

```powershell
npm run build
npm run preview
```

Production output goes to `dist/` (gitignored). GitHub Actions builds on push to `main` and publishes to GitHub Pages.

## Customize

- Homepage sections and copy: `src/components/`, `src/data/portfolioData.ts`
- AI chat knowledge base: `src/data/aiKnowledge.ts`
- Legacy portfolio/case-study HTML: `public/*.html` and `public/css/site.css`

## Deploy

Push to `main`. That automatically:

1. Builds the Astro site
2. Deploys to **GitHub Pages** (`.github/workflows/pages.yml`) — live site while DNS points here
3. Syncs `dist/` to **Hostinger** via FTP (`.github/workflows/hostinger.yml`) — hosting filesystem backup / ready if DNS switches back

**GitHub Secrets** (Settings → Secrets and variables → Actions) required for Hostinger:

| Secret | Example |
|--------|---------|
| `FTP_SERVER` | Hostinger FTP host/IP |
| `FTP_USERNAME` | FTP username |
| `FTP_PASSWORD` | FTP password |
| `FTP_SERVER_DIR` | `domains/kiwiuxdesign.com/public_html/` |

Custom domain: `kiwiuxdesign.com` (currently on GitHub Pages DNS).

Optional local one-shot (same env var names): `npm run deploy:hostinger`