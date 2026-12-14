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

Push to `main`. **Settings → Pages** should use **GitHub Actions** (`.github/workflows/pages.yml`). Custom domain: `kiwiuxdesign.com`.