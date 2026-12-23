# Architecture

## Offline brand kit

`docs/brand-kit/` is a standalone handoff for owners and branch staff. Copy the entire folder and open `index.html` in a browser. Its eight templates share `kit.css` and use relative paths to the unchanged logo artwork in `assets/`. It has no scripts, server, or network dependencies and is outside the website's Vite entry point and `public/` assets.

The original `Lety's Buko Pie brand kit.html` stays in the repository root. The [developer appendix](brand-kit-application.md) documents brand usage rules, proposed token changes, and verification steps for `letys-website` and `letys-ops`; neither app imports the offline kit.

## Brand logo asset

`public/logos/logo-primary-gold.svg` is a byte-for-byte copy of `docs/brand-kit/assets/logo-primary-gold.svg` (512×512, own gold field). It is served locally and rendered unfiltered, uncropped and square by `PageHeader` (48px) and `PageFooter` (48px, 56px from `sm`) through the `LOGO_PRIMARY_GOLD` constant in `src/lib/images.ts`. `pnpm generate-icons` (`scripts/generate-icons.mjs`) renders every raster icon from that SVG: `public/favicon.ico` (16/32/48, the coconut mark alone on gold), the `android-chrome-*.png` set (full logo for `any`, logo at 62% on gold for `maskable`), `apple-touch-icon.png`, the two manifest shortcut icons (Lucide glyphs on gold) and the 1200×630 `public/og-image.jpg`. `index.html` links the favicon, touch icon, manifest and theme-color statically; `SEOHead` injects none of them. Legacy `public/logos/letys-logo.jpg` and the `letys-logo*` image sets stay in place.
