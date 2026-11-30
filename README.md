# aragoncodes.github.io

Personal website of Kevin Aragon: case studies, experience and contact details, in English (`/`) and German (`/de/`).

## Stack

- React and TypeScript, built with Vite.
- Both pages are prerendered to static HTML at build time (`scripts/prerender.mjs`) and hydrated in the browser.
- Diagrams are written in Mermaid (`src/diagrams.ts`) and rendered on the client; the library is loaded on demand.
- No analytics, no external fonts, no cookies.

## Develop

```sh
npm install
npm run dev      # dev server
npm run build    # type-check, build and prerender into dist/
npm run preview  # serve dist/ locally
```

## Content

All text lives in `src/content.ts` (one object per language).

## Deploy

`.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on every push to `master`. The repository's Pages source must be set to "GitHub Actions" (Settings → Pages) for this to take effect.
