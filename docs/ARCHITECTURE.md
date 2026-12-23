# Architecture

## Offline brand kit

`docs/brand-kit/` is a standalone handoff for owners and branch staff. Copy the entire folder and open `index.html` in a browser. Its eight templates share `kit.css` and use relative paths to the unchanged logo artwork in `assets/`. It has no scripts, server, or network dependencies and is outside the website's Vite entry point and `public/` assets.

The original `Lety's Buko Pie brand kit.html` stays in the repository root. The [developer appendix](brand-kit-application.md) documents brand usage rules, proposed token changes, and verification steps for `letys-website` and `letys-ops`; neither app imports the offline kit.

## Brand logo asset

`public/logos/logo-primary-gold.svg` is a byte-for-byte copy of `docs/brand-kit/assets/logo-primary-gold.svg` (512×512, own gold field). It is served locally and rendered unfiltered, uncropped and square by `PageHeader` (48px) and `PageFooter` (48px, 56px from `sm`) through the `LOGO_PRIMARY_GOLD` constant in `src/lib/images.ts`. Legacy `public/logos/letys-logo.jpg`, the `letys-logo*` image sets and the `og:image` metadata stay in place; favicon, app icons and share image are separate work (see [brand kit application](brand-kit-application.md) §6).
