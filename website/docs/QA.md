# Noble Website — QA Report

## Automated Checks
- `npm run check` (`astro check`)
- `npm run lint` (`eslint .`)
- `npm run verify:assets`
- `npm run verify:release`
- `npm run build`
- `npm run test:e2e` (Playwright: Chromium, Firefox, WebKit, Pixel 7 Mobile + `@axe-core/playwright`)

## Open Release Gates (Owner Signoff Required Before Public DNS Launch)
1. Confirm final production domain (`site` / canonical URL in `astro.config.mjs`).
2. Confirm hosting provider (Cloudflare Pages recommended for full `_headers` CSP enforcement; GitHub Pages workflow included in `.github/workflows/deploy.yml`).
3. Confirm release APK signing certificate fingerprint if publishing SHA-256 checksum on page.
