# Noble Browser — Official Website

Static, privacy-first launch website for **Noble Browser** (*"A fresh engine for a quieter web."*), built with **Astro**, **TypeScript**, self-hosted **Manrope** (`@fontsource-variable/manrope`), scoped **CSS**, and restrained **GSAP** progressive enhancement.

## Commands

```bash
npm ci
npm run check
npm run lint
npm run format:check
npm run verify:assets
npm run verify:release
npm run build
npm run test:e2e
```

## Deployment

- Static output is generated in `dist/`.
- Configured for **GitHub Pages** (`.github/workflows/deploy.yml`) and **Cloudflare Pages / Netlify** (`public/_headers`).
- See [docs/QA.md](docs/QA.md), [docs/ASSETS.md](docs/ASSETS.md), and [docs/RELEASE-VERIFICATION.md](docs/RELEASE-VERIFICATION.md).
