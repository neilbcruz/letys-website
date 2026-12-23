# Brand kit application: token migration for letys-website and letys-ops

Status: website light palette and exact square logo implemented and locally verified on `interface-review-fixes`; Ops light palette and exact square logo implemented on local `brand-kit-rollout`, with logged-out and offline browser checks. Authenticated Ops screens were not browser-tested. Re-verified 2026-12-23 on the website: eslint, `tsc -b`, Vitest (37 tests) and `vite build` pass; `dist/assets/*.css` carries `#014723` and `#f9c301`; the built SVG is byte-identical to the kit asset. `pnpm build` regenerates `public/sitemap.xml` (lastmod dates only; restored after each build). Ops browser chrome (`theme-color`, manifest `theme_color`, boot splash spinner) set to Palm Green in two local commits on `brand-kit-rollout` (`23e9829`, `34261c6`; not pushed). The runtime `theme-color` injected by `SEOHead.tsx` is Palm Green `#014723` and the unused Create React App stub `public/index.html` is deleted (`30cebd1`, `91d95cc`). The objective icon defects in section 6 are fixed in the website tree; a headless Chromium smoke test of the clean build at commit `4ee6e96` showed the ICO link as the only icon link, no 4xx responses, and the square logo loaded in header and footer in light and dark mode (favicon and manifest requests were not observed). Nothing deployed. Source: `Lety's Buko Pie brand kit.html` (repo root), reviewed in `.impeccable/critique/2026-12-23T04-11-55Z__lety-s-buko-pie-brand-kit-html.md`. External review by GPT 6.2 Astra (run `del_mxzmgg33_fr0b`, verdict NEEDS REWORK) applied: hex made normative, Tailwind bridge copies and ops focus rules added, line refs and contrast numbers corrected. Logo and logo colors are fixed by the owner. Everything else is open to change until approved. Update 2026-12-24 (`5ad8c06` plus the icons commit on top, website tree): interface review fixes committed; favicon, app icons, shortcut icons, manifest screenshot and share image rendered from the kit SVG by `pnpm generate-icons` (section 6); headless Chromium against `vite preview` of the clean build showed one `theme-color` (`#014723`), one manifest link, 200 for every manifest file plus `favicon.ico` and `og-image.jpg`, one `main` with `#main-content` on `/`, `/products`, `/locations`, `/faq` and `/availability`, unknown paths landing on `/`, and no page errors beyond the absent local inventory API (`localhost:8789`). Product cards and the availability table were checked against a stub inventory API on `localhost:8789` (`fb8cc77`): 12 cards covering in-stock, low-stock and out-of-stock badges, the Signature badge only on buko pie items, and the store open/closed pills, in light and dark mode at 1280 and 390 px, with no page errors or horizontal overflow. `origin/main` (PR #12) is merged into the branch as `fb8cc77` and local `main` is fast-forwarded to it. Not deployed or pushed; the icons await the owner's review.

This document is the "token diff" step. It covers: the fixed palette, the decisions the kit left open, every brand-derived declaration in both repos (root variables, Tailwind bridge copies, dark theme), the component usages the rules require, and the verification for the change. It does not change any value by itself.

For owners and branch staff, open the [offline owner kit](brand-kit/index.html). This appendix is not part of the portable handoff.

## 1. Fixed palette (logo colors) and measured contrast

Hex values are normative. The OKLCH column is for orientation only: rounded OKLCH does not round-trip to the owner's hex (`oklch(35% 0.09 153)` renders as `#004722`, not `#014723`), so the tokens use hex literals, as the `--color-status-*` tokens already do.

| Name | Hex (normative) | OKLCH (approx) | Role |
| --- | --- | --- | --- |
| Palm Green | `#014723` | `oklch(35% 0.09 153)` | logo lettering, text, fills |
| Lety's Gold | `#F9C301` | `oklch(84% 0.17 88)` | logo field, print and story backgrounds |
| Young Buko | `#8FC337` | `oklch(75% 0.17 128)` | coconut gradient, small fills |
| Palm Green hover | `#1C5B35` | `oklch(42% 0.09 153)` | brand hover, gradient end (kit value) |
| Lety's Gold hover | `#E9B100` | `oklch(79% 0.16 86)` | accent hover, gradient end (kit value) |
| Deep amber | `#AA7E00` | `oklch(62% 0.13 85)` | focus rings and strokes, light theme |

Kit-only colors (not in the logo, changeable): Pie Crust `#8A4B14` (prices on cream), Cream `#FFF8E5` (print background; the site's `--color-surface-cream` is `#FFF7E2`, close enough, keep the site's).

Measured WCAG ratios (sRGB), used by every rule below:

| Pair | Ratio | Verdict |
| --- | --- | --- |
| Palm Green on Cream `#FFF8E5` | 10.28 | AA text |
| Palm Green on white | 10.90 | AA text |
| Palm Green on page `#F9F8F5` | 10.26 | AA text |
| Palm Green on site cream `#FFF7E2` | 10.20 | AA text |
| Old green `#004D13` on Cream | 9.57 | for comparison: Palm Green is slightly better as text |
| Palm Green on Lety's Gold | 6.66 | AA text |
| `--color-fg-on-brand` `#F9F8F5` on Palm Green | 10.26 | AA text |
| `--color-fg-default` `#171612` on Lety's Gold | 11.06 | AA text (same in dark mode: the pair does not depend on the card) |
| Lety's Gold on Cream | 1.54 | fails 3:1 non-text, fails 4.5:1 text |
| Lety's Gold on white | 1.64 | fails both |
| White on Lety's Gold | 1.64 | fails (kit rule "never white on gold" is correct) |
| Deep amber on page `#F9F8F5` | 3.47 | passes 3:1 non-text, fails text |
| Deep amber on white | 3.69 | passes 3:1 non-text |
| `--color-accent-fg` `#905E00` on site cream | 5.19 | AA text |
| `--color-accent-fg` `#905E00` on accent surface `#FFF1CC` | 4.94 | AA text (ops chips) |
| Palm Green on Young Buko | 5.20 | AA text |
| Cream on Young Buko | 1.98 | fails: never light text on Young Buko |
| Pie Crust on Cream | 6.40 | AA text |
| Pie Crust on Lety's Gold | 4.14 | AA large text only (24 px+, or 18.66 px bold; 3:1) |
| Dark: `#69BA7C` on page `#13110D` | 8.01 | AA text |
| Dark: `#F3F2ED` on card `#1D1A14` | 15.48 | AA text |
| Dark: gold fill `#E6AD00` with `#171612` text | 8.92 | AA text |
| Dark: Palm Green on page `#13110D` | 1.73 | fails: never Palm Green text in dark mode |

## 2. Decisions the kit left open (recommended)

D1. Gold is a field color, not a UI accent color. Lety's Gold is used for full-bleed areas (box, story, hero panels, badges with `--color-on-accent` dark text) and for print. It is never used for focus rings, borders, icons, or text on a light surface. Reason: 1.54:1 on cream fails WCAG 1.4.11 (3:1) and 1.4.3 (4.5:1). Today's gold already fails at 2.36:1, so this is not a regression; it is the rule the website already follows for focus rings. Usages this rule touches (grep of both repos, reviewed by GPT 6.2 Astra):
- Website: `src/pages/FaqPage.tsx:67` FAQ answer stripe `border-l-4 border-accent` (change to a deep amber or brand stroke); `src/index.css:292` badge `border-accent bg-accent text-on-accent` (drop the border, keep fill and text); `src/components/ui/HeroBanner.tsx:40-70` `text-accent` on the scrimmed hero (allowed: gold on a dark scrim). No `ring-accent`, no `border-brand-accent`.
- Ops: `src/features/schedule/components/SchedulePage.tsx:177` `ring-1 ring-inset ring-accent` (change to deep amber); `border-accent` at `src/features/cash/components/CashEventForm.tsx:120` (selected state, keep fill and text, drop or deepen the border), `src/features/preorders/components/PreorderForm.tsx:434`, `src/features/product-deliveries/components/ProductDeliveryForm.tsx:486`, `src/features/supplies/components/SupplierDeliveryForm.tsx:285` (the last three are `border-accent/30` on `bg-accent-surface`; replace with a neutral `border-stroke-default`, the surface already carries the meaning). Every exact `bg-accent` in ops pairs with `text-on-accent`; no `text-accent`. Neither repo uses `accent-hover` directly.

D2. Deep amber `#AA7E00` (`oklch(62% 0.13 85)`) carries focus rings and small gold strokes in the light theme, in both repos. Dark theme keeps the existing amber override (website `--focus-ring-color: var(--color-accent)` at `src/tokens.css:447, 543`; 3:1 on dark surfaces). The website already does this (`src/tokens.css:235`). The ops app does not: its `--focus-ring-color` is `var(--color-brand-accent)` = gold, 2.36:1 on cream (`letys-ops/src/styles/tokens.css:290`), and its focus rules read `--color-accent` directly, bypassing the ring token (`letys-ops/src/styles/index.css:63-76`, both the 3 px outline and the 20% halo). So the ops fix is two edits: the token to deep amber, and the two rules to `var(--focus-ring-color)` with the current amber kept under the dark selectors. Deep amber is the same hue family as gold (hues 85, 88 and 78 for warning fg), so it is not a new hue family under the ops color budget (`letys-ops/AGENTS.md:64`); the exception is limited to functional strokes, not decorative badges or identity chips. Record that in the ops color budget line and, if ops policy requires it for any color-budget change, in `letys-ops/docs/adr/`.

D3. The approved icon brief uses the existing coconut artwork as a secondary mark below 96 px, where the full lockup loses detail. Test the favicon at 16/32/48 px, the touch/app icons at 180/192/512 px, and the mark in a circular crop. Lead with the full logo in the website's 1200×630 share image. The full logo and exact logo colors stay unchanged. This is approval of the direction only, not of rendered assets or deployment.

D4. Dark mode keeps mint and amber. Logo colors appear in dark mode only inside the logo asset and hero imagery. UI text stays `--color-brand` `#69BA7C`, fills stay `#E6AD00`; Lety's Gold as a dark-mode fill is allowed only with `--color-on-accent` dark text (8.92:1). Palm Green text on a dark surface is forbidden (1.73:1). The dark hero stops intentionally keep the old green (`src/tokens.css:451, 547`; `letys-ops/src/styles/tokens.css:533, 650`): leave them.

D5. Fraunces stays website-only. Ops keeps Figtree for everything (`letys-ops/src/styles/tokens.css:160-161`).

## 3. Token migration, website (`letys-website/src/tokens.css`)

Every New value must be changed twice: the `:root` declaration and its copy in the `@theme` bridge (lines 264-279 for brand and hero, 386-391 for shadows). The bridge uses `@theme`, not `@theme inline`, so the literals are duplicated and the compiled utilities read the bridge copy.

| Token | `:root` line | Bridge line | Today | Proposed | Why |
| --- | --- | --- | --- | --- | --- |
| `--color-brand` | 26 | 266 | `oklch(35% 0.14 155)` `#004D13` | `#014723` **New** | Palm Green; 10.28:1 on cream (old 9.57) |
| `--color-brand-hover` | 27 | 267 | `oklch(42% 0.14 150)` `#00601C` | `#1C5B35` **New** (kit changed it without marking) | 8.09:1 on white |
| `--color-brand-muted` | 28 | 268 | `oklch(52% 0.15 148)` | Keep | olive tint, not logo green |
| `--color-brand-fill` | 29 | 269 | `oklch(35% 0.14 155)` | `#014723` **New** | follows brand |
| `--color-brand-fill-hover` | 30 | 270 | `oklch(42% 0.14 150)` | `#1C5B35` **New** | follows brand-hover |
| `--color-brand-surface` | 31 | 271 | `oklch(94% 0.04 145)` sage | Keep | tint |
| `--color-fg-on-brand` | 60 | | `oklch(98% 0.004 90)` `#F9F8F5` | Keep | 10.26:1 on Palm Green |
| `--color-accent` | 32 | 272 | `oklch(72% 0.18 85)` `#D79800` | `#F9C301` **New** | Lety's Gold; field only (D1) |
| `--color-accent-hover` | 33 | 273 | `oklch(78% 0.16 85)` `#E6AD00` | `#E9B100` **New** | 9.27:1 with on-accent |
| `--color-accent-fg` | 34 | 275 | `oklch(52% 0.15 85)` `#905E00` | Keep | gold-as-text, 5.19:1 on cream |
| `--color-accent-surface` | 274 | 274 | `oklch(96% 0.05 88)` `#FFF1CC` | Keep | tint |
| `--color-on-accent` | 35 | 276 | `oklch(20% 0.008 90)` `#171612` | Keep | 11.06:1 on Lety's Gold |
| `--focus-ring-color` | 235 | | `oklch(62% 0.13 85)` deep amber | Keep | D2 |
| `--color-hero-from` | 255 | 278 | `oklch(35% 0.14 155)` | `#014723` **New** | follows brand |
| `--color-hero-to` | 256 | 279 | `oklch(52% 0.15 148)` | Keep | olive |
| `--gradient-brand` | 238 | | `brand` to `brand-hover` | Keep (inherits New values) | |
| `--gradient-gold` | 243 | | `accent` to literal `oklch(78% 0.16 85)` | end becomes `var(--color-accent-hover)` **New** | literal is the old hover |
| `--shadow-brand-sm/md/lg` | 184-189 | 386-391 | `rgb(199 150 11 / 0.1-0.2)` | `rgb(249 195 1 / …)` **New** | light-only; system and explicit dark retain the old shadow tint |

Dark theme (`:root:not([data-theme="light"])` line 404, `[data-theme="dark"]` line 500): no change (D4). Verified values: `--color-brand` `#69BA7C`, `--color-brand-hover` `oklch(78% 0.11 150)`, `--color-brand-fill` `oklch(50% 0.15 150)`, `--color-accent` `#E6AD00`, `--color-accent-hover` `oklch(84% 0.14 85)`, `--color-accent-fg` `#EAB532`, `--focus-ring-color` `var(--color-accent)`.

Not touched: `--color-status-*` (identical in both repos, all pass AA), `--color-surface-*`, `--color-fg-*`, `--color-stroke-*`.

## 4. Token migration, ops app (`letys-ops/src/styles/tokens.css`)

Ops has primitives (lines 27-31) that the semantic tokens alias (lines 34-57), plus its own `@theme` bridge (lines 319-345 for brand, hero and legacy aliases, 452-457 for shadows) with the same duplicated literals.

| Token | Line(s) | Today | Proposed | Why |
| --- | --- | --- | --- | --- |
| `--color-forest` | 28 | `oklch(35% 0.14 155)` | `#014723` **New** | feeds `--color-brand`, `--color-brand-fill` (lines 41, 46) |
| `--color-gold` | 27 | `oklch(72% 0.18 85)` | `#F9C301` **New** | feeds `--color-accent`, `--color-brand-accent` (lines 35, 53) |
| `--color-fern` | 30 | `oklch(42% 0.14 150)` | `#1C5B35` **New** | feeds `--color-brand-hover`, `--color-brand-dark` |
| `--color-olive` | 29 | `oklch(52% 0.15 148)` | Keep | |
| `--color-moss` | 31 | `oklch(45% 0.1 125)` | Keep | |
| `--color-brand-fill-hover` | 49 | `oklch(42% 0.14 150)` literal | `#1C5B35` **New** | literal, not an alias |
| `--color-accent-hover` | 56 | `oklch(78% 0.16 85)` literal | `#E9B100` **New** | literal |
| `--color-accent-fg` | 57 | `oklch(52% 0.15 85)` | Keep | |
| `--color-on-accent` | 60, 331 | `oklch(20% 0.008 90)` | Keep | |
| `--focus-ring-color` | 290 | `var(--color-brand-accent)` gold, 2.36:1 on cream | `#AA7E00` deep amber **New** | D2; 3.47:1 on page |
| Bridge brand block | 321-335 | same literals as `:root` | same New values **New** | bridge copies of brand, hover, fill, accent, hero |
| `--color-secondary-1` | 340 | `oklch(42% 0.14 150)` literal | `#1C5B35` **New** | legacy alias hardcodes old fern |
| `--color-hero-from` | 310 | `oklch(35% 0.14 155)` | `#014723` **New** | follows brand |
| `--gradient-gold` | 298 | `accent` to literal `oklch(78% 0.16 85)` | end becomes `var(--color-accent-hover)` **New** | |
| `--shadow-brand-sm/md/lg` | 239, 452-457 | `rgb(199 150 11 / …)` | `rgb(249 195 1 / …)` **New** | cosmetic |
| `src/styles/index.css` focus rules | 63-76 | `outline: 3px solid var(--color-accent)` and 20% halo, twice | `var(--focus-ring-color)`; dark selectors keep amber **New** | D2; the token alone changes nothing here |

Dark theme (line 469 media query, line 591 `[data-theme="dark"]`): no change (D4).

Ops browser chrome: set 2026-12-23 to Palm Green `#014723` in three places in `letys-ops`: the `theme-color` in `index.html`, the manifest `theme_color` in `vite.config.ts`, and the light `border-top-color` of the boot splash spinner in `index.html` (a literal by design, the splash renders before tokens load). Two local commits on `brand-kit-rollout` (`23e9829`, then the spinner commit), not pushed, not deployed. `vite build` emits the new value in the generated manifest; not browser-checked.

Ops color budget (done in the same `brand-kit-rollout` commit): `letys-ops/AGENTS.md` carries the bullet "Functional amber: Deep amber is the gold family at lower lightness for focus rings and functional strokes only; not a new hue family." No `letys-ops/docs/adr/` entry was written; add one if ops policy requires it for color-budget changes.

## 5. Usage rules (corrected from the kit)

- Text on light: Palm Green (10.28:1 on cream), `--color-fg-default`, or `--color-accent-fg` for gold text (5.19:1). Never Lety's Gold text on white or cream.
- Text on fills: `--color-fg-on-brand` on Palm Green; `--color-on-accent` on Lety's Gold. Never white on gold, never light text on Young Buko, never `--color-fg-on-brand` on gold.
- Young Buko: fill only, with Palm Green text on it (5.20:1). Not a text color (2.09:1 on white).
- Pie Crust: prices and highlights on cream or white (6.40:1). On Lety's Gold only as large text (4.14:1, above 3:1).
- Focus rings and functional strokes: deep amber in the light theme in both repos; the dark theme keeps its amber override.

### Ops: brand, accent, and status

| Role | Use the existing ops tokens | Example |
| --- | --- | --- |
| Brand action | `--color-brand-fill` with `--color-fg-on-brand` | A **Save count** button. |
| Supporting accent | `--color-accent` with `--color-on-accent` | A **Today** badge that does not indicate a status. Use `--color-accent-fg` for amber text on a neutral surface instead. |
| Workflow status | `--color-status-success-bg` with `--color-status-success-fg` | A badge labeled **Count submitted**. Use the matching status pair and a visible label for warnings, errors, and info too. |

Brand green does not mean success, and brand gold does not mean warning. These are existing token roles, not changes to their live values.

## 6. Follow-ups before release

- Icon production is separate from the approved brief (D3). Fixed 2026-12-23 (website tree; runtime head smoke-tested at commit `4ee6e96`, see the status line): the favicon in `index.html` is declared as `image/x-icon` (the existing `/logos/favicon.ico` is an ICO); the 404 `apple-touch-icon` line in `index.html` and the three 404 icon links that `src/components/seo/SEOHead.tsx` injected on every page (`favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png`) are removed; the Create React App leftover `public/manifest.json` is deleted.
- Fixed 2026-12-24 (D3 icons and share image, website tree): `pnpm generate-icons` (`scripts/generate-icons.mjs`) renders every icon from the kit SVG. `public/favicon.ico` is the coconut mark alone on gold at 16/32/48 px (the full lockup turns to mush below 96 px); `android-chrome-192x192.png`, `android-chrome-512x512.png` and `apple-touch-icon.png` are the full logo; `android-chrome-maskable-192x192.png` and `android-chrome-maskable-512x512.png` scale the logo to 62% so a circular adaptive crop keeps every stroke; `icon-products.png` and `icon-locations.png` are the Lucide glyphs of those pages on gold; `og-image.jpg` is the full logo on gold at 1200×630 and is now the single `og:image` (`src/lib/seo.ts`, `src/components/seo/StructuredData.tsx`, `index.html`). `public/site.webmanifest` cites only existing files, with `theme_color` `#014723` and `background_color` `#FAFAF8`; `index.html` links the favicon, touch icon, manifest and theme-color statically and `SEOHead.tsx` injects none of them. The duplicate `public/logos/favicon.ico` and the Vite leftover `public/vite.svg` are deleted. `public/screenshot-wide.jpg` (1280×720, JPEG, 122 KB) is a Playwright capture of the built home page at commit `da1fcd9` plus this change, not produced by the script.
- Still open: D3 approves the direction only, so the rendered icons await the owner's review. `StructuredData.tsx` still builds `/images/<name>.jpg` URLs for product and location photos, but `public/images/` holds only Leaflet marker assets (the photos ship from `src/assets/images/webp/` under hashed names), so those structured-data image URLs 404.
- The offline owner kit is separate from both apps. Confirm branch hours, prices, label instructions, and the final QR destination before printing for customers.

## 7. Verification when the tokens change

1. Stale literals in the light declarations only (the dark hero keeps the old green on purpose):
   `grep -nE 'oklch\(35% 0\.14 155\)|oklch\(72% 0\.18 85\)|oklch\(42% 0\.14 150\)|199 150 11' src/tokens.css ../letys-ops/src/styles/tokens.css` should leave only intentional dark-theme values, including preserved hero stops, Ops primitives, and old shadow tints. Check unexpected matches against the pre-rollout baseline.
2. Compiled output carries the bridge copies: `grep -Eic '#014723|#F9C301' dist/assets/*.css` is non-zero in both repos after `pnpm build`, and computed light and dark values match the expected palette in Chromium. Raw compiled CSS may contain intentional dark literals and minified color syntax.
3. `pnpm lint` and `pnpm build` in both repos (eslint `design-tokens/no-hardcoded-colors` still passes; the kit hex values live only in tokens).
4. Contrast check of the rendered pairs (section 1 and section 5): text at 4.5:1 or better, large text 3:1, rings and strokes 3:1, in both themes. Script:

   ```python
   def lum(h):
       h = h.lstrip('#'); r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
       f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
       return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
   def ratio(a, b):
       la, lb = lum(a), lum(b); return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
   assert ratio('#014723', '#FFF8E5') > 10.2 and ratio('#F9C301', '#FFF8E5') < 1.6
   ```
5. Visual check of one brand button, one gold badge, one focus ring and the hero gradient in light and dark on both apps; in ops, tab through a form to confirm the ring is deep amber in light mode.

## 8. External review (GPT 6.2 Astra, run `del_mxzmgg33_fr0b`), formatting normalized

Reviewer: read-only source review of v1 of this document and both token files. Verdict: NEEDS REWORK. Every blocking and should-fix item is applied in the current version; the line numbers the review cites (`docs/brand-kit-application.md:NN`) point at v1 and no longer match. Status per item is marked in the list at the end of this section.

```text
NEEDS REWORK

## Blocking

- [Blocking] `letys-ops/src/styles/index.css:63-76`: Both focus outlines and halo read `--color-accent` directly. Changing `--focus-ring-color` alone fixes neither outline. → Wire consumers first; use deep amber in light mode and preserve current amber in both dark selectors. Ship before, or atomically with, lighter gold.
- [Blocking] `src/tokens.css:264-279,386-391`; `letys-ops/src/styles/tokens.css:319-345,452-457`: Both Tailwind bridges use `@theme`, not `@theme inline`. Brand, hover, fill, accent, hero and shadow literals are duplicated. Ops `--color-primary-1/2/3` follow semantic tokens; `--color-secondary-1` hardcodes old fern. → Inventory both copies; verify compiled utilities, not just root declarations.
- [Blocking] `docs/brand-kit-application.md:11-13,61-72`: Rounded OKLCH alternatives do not reproduce fixed logo colors. Converted to 8-bit sRGB with channel clipping, they give `#004722`, `#F8C20D`, `#8EC13A`; proposed accent hover gives `#E8B10C`, not `#E9B100`. → Make owner's hex values normative; specify one hover value across repos.
- [Blocking] `docs/brand-kit-application.md:45-47`: Consumer counts below exclude token declarations and `*-surface`/`*-fg` utilities. → Migrate strokes, not already-correct fill/text pairs.
  - **Website:** 0 `ring-accent`, 2 `border-accent`, 0 `border-brand-accent`. Replace FAQ stripe (`src/pages/FaqPage.tsx:67`); remove redundant badge border, retain `bg-accent text-on-accent` (`src/index.css:292`). One `text-accent`, on scrimmed hero, not light surface (`src/components/ui/HeroBanner.tsx:40-70`). Two focus outlines already use focus token (`src/index.css:92,116`).
  - **Ops:** 1 `ring-accent`, 4 `border-accent` (three `/30`), 0 `border-brand-accent`, 0 `text-accent`. Replace schedule ring and form borders; do not retain 30% opacity on meaningful boundaries (`letys-ops/src/features/schedule/components/SchedulePage.tsx:177`, `letys-ops/src/features/cash/components/CashEventForm.tsx:120`, `letys-ops/src/features/preorders/components/PreorderForm.tsx:434`). All three exact `bg-accent` uses pair with `text-on-accent`. Neither repo has unpaired exact fills or direct `accent-hover` consumers.

## Should fix

- [Major] `docs/brand-kit-application.md:41,51,67,71`: Dark amber/dark text measures **8.92:1**, not 8.55; fixed logo gold/dark text is **11.06:1**, independent of card. Palm Green/dark page is **1.73:1**. Actual on-brand token is `#F9F8F5` (**10.26:1**, not 10.43); accent-surface is `#FFF1CC`, not site cream (`src/tokens.css:60-62,274`). → Correct labels and numbers. Shared on-accent remains safe; never substitute light on-brand on gold.
- [Major] `docs/brand-kit-application.md:77-80,104,113,125-127`: "Both themes" deep amber contradicts website dark focus overrides. Shared shadows and changed gradient endpoints also change dark rendering; ops gradients start from unoverridden primitive aliases (`letys-ops/src/styles/tokens.css:293-301`). → Explicitly preserve or approve differences. Scope stale-literal grep to light declarations: dark hero intentionally retains old green (`src/tokens.css:451,547`; `letys-ops/src/styles/tokens.css:533,650`). Supply missing contrast script; allow 3:1 for specified large text.
- [Major] `letys-ops/AGENTS.md:64`; `letys-ops/src/styles/tokens.css:27,119,290`: Same family defensible: current gold/deep amber 85°, proposed gold 88°, warning foreground 78.1°. No new-family ADR required, but existing hue does not authorize decorative badges or identity colors. → Limit exception to focus/functional strokes; cite `letys-ops/docs/adr/` for policy changes.
- [Moderate] `docs/brand-kit-application.md:119`: Website manifest colors differ (`public/site.webmanifest:8`, `public/manifest.json:23`, `public/index.html:7`); actual `index.html:3-21` links neither manifest nor theme color. Ops generated manifest/browser chrome also disagree (`letys-ops/vite.config.ts:52`, `letys-ops/index.html:6`). → Specify active entry points and intended chrome colors.

## Nit

- [Low] `docs/brand-kit-application.md:78,91,100-102`: Website shadows span 184-189, alpha 10-20%. Ops brand-accent alias is line 35, not 34; hero/gradient/shadows start at 310/298/239. → Correct references.

## Verified correct

Remaining table declaration locations/current CSS values checked. Other 20 contrast rows match their **printed hex pairs** within 0.05; 2.36 on kit cream and 3.47 on page confirmed. Proposal pointer correctly placed (`docs/design-system-guidelines.md:52`). Read-only source review; rendered states not tested.
```

Status of each item in the current version:

| Item | Where applied |
| --- | --- |
| Ops focus rules bypass the ring token | Section 4, last table row; D2 |
| Bridge copies and ops `--color-secondary-1` literal | Sections 3 and 4, "Bridge line" column and `--color-secondary-1` row |
| Hex normative, one hover value | Section 1 intro and palette table |
| Consumer list per repo | D1 |
| Contrast numbers corrected (8.92, 10.26, 1.73, 11.06, `#FFF1CC`) | Section 1 table |
| Dark theme differences preserved and stated | D2, D4, section 3 dark paragraph, verification step 1 |
| Contrast script and 3:1 for large text | Verification step 4; Pie Crust on gold row |
| Ops hue family exception limited to functional strokes | D2; section 4 follow-up line |
| Manifest and browser chrome entry points | Section 4 "Ops browser chrome"; section 6 |
| Line reference nits | Sections 3 and 4 |

Not carried over: the review's rendered-state caveat still holds in part. Tokens have changed since the review; the browser coverage so far is the one in the status line (website local checks, Ops logged-out and offline only, no authenticated Ops screens).
