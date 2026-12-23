---
target: Lety's Buko Pie brand kit.html
total_score: 16
max_score: 28
na_heuristics: 1,3,9
p0_count: 1
p1_count: 2
target_identity: "file:/mnt/data/github/letys-website/Lety's Buko Pie brand kit.html"
target_fingerprint: "sha256:4543ed93a21725f61741e505ae07f89b144f7ff3dceee4384891fa34eb319ee6"
target_path: /mnt/data/github/letys-website/Lety's Buko Pie brand kit.html
timestamp: 2026-12-23T04-11-55Z
slug: lety-s-buko-pie-brand-kit-html
---
# Brand kit critique: `Lety's Buko Pie brand kit.html`

Method: dual-agent (A: `del_mxzlwynk_1zzg` · B: `del_mxzlwynk_o959`)

Scope: the 2.1 MB bundle unpacked to 9 pages (brand kit + 8 print/social templates), rendered headless at native sizes, every token claim checked against `letys-website/src/tokens.css` and `letys-ops/src/styles/tokens.css`. Logo and logo colors are fixed by the owner; everything else is open.

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | n/a | static document |
| 2 | Match with real world | 3 | Taglish counter voice lands; minus for CSS custom-property names in an owner-facing page |
| 3 | User control and freedom | n/a | no actions |
| 4 | Consistency and standards | 2 | 3-row branch template vs 4 real branches; QR rule but no QR in any template; 96 px logo minimum vs a 16 px favicon |
| 5 | Error prevention | 2 | Do/Don't rules are measured; no favicon, circular-crop, dark-mode-logo or ops-ADR guardrails |
| 6 | Recognition rather than recall | 2 | owners must map Palm Green → `--color-brand` → `#014723` across sections; 5 of 8 templates are not reachable from the main page |
| 7 | Flexibility and efficiency | 2 | placeholders only, no filled example; devs get 4 token names, no diff for the 9 derived tokens |
| 8 | Aesthetic and minimalist | 3 | restrained palette, clear type; ~490 px dead foot, empty Cream swatch, orphan swatches |
| 9 | Error recovery | n/a | no actions |
| 10 | Help and documentation | 2 | is documentation, but no print/export specs, file map, dark-mode or Operate-mode guidance |
| | **Total** | **16/28** (3 n/a) | Poor band. Score reflects coverage gaps, not taste: the palette, voice and logo pack are sound. |

## Design Specificity Verdict

Voice-authored, layout-interchangeable. What is specific to Lety's: the fixed logo, the named palette (Young Buko, Pie Crust), the voice ("May mainit pa!", "Pasalubong? Lety's na.", "Saan kami?"). What is generic: Fraunces + Figtree, green/gold, ruled lists, beige photo slots. Nothing encodes buko pie's world (lattice crust, woven box, 1976 Los Baños, 6 AM bake, 2 to 3 day refrigerated life, walk-in only) or the product's job: steering a visit (hours, map, stock). Swap the logo and it serves any provincial bakery.

Deterministic scan (`impeccable detect` on the 9 unpacked pages): 10 findings, 0 contrast or overflow failures. All 10 are false positives or brand-intended: `overused-font` x8 (Fraunces is the kit's specified headline face), `em-dash-overuse` advisory (19 matches are the `--` in `--color-*` token names, 0 real em dashes), `monotonous-spacing` on 06 (the 24 px gaps of one 4-row hours list). Scanning the original bundle finds only the bundler loader chip (`#999999` on `#faf9f5`, 2.7:1); kit markup is a JSON string inside `<script type="__bundler/template">`, so the kit must be scanned unpacked. Browser overlays: skipped, no visible browser session in this run; headless Playwright rendered all 10 pages with zero console errors, fonts loaded as real variable weights (no faux bold).

## Overall Impression

A solid, honest foundation that stops one step short of being usable. The logo vectors and the voice are keepers. What is missing is the last mile: a mark for the 16 to 48 px sizes the site already needs, a complete token diff for both repos, templates that match the business's own facts, and a page the owners can actually read on a phone.

## What's Working

1. Vector logo pack is a real upgrade. Production asset is a 1350x1360 JPEG; the kit ships four clean 512-viewBox SVG traces (outlined paths, no `<image>`, gradient coconut preserved) matching `letys-website/public/logos/letys-logo.jpg` byte-for-byte in lettering.
2. Numbers are honest. Every OKLCH to hex conversion checks out (`#004D13`, `#D79800`, `#905E00`, `#AA7E00`, all 7 neutrals, all 4 status pairs, all 6 dark-mode values). Contrast claims match measurement: green on gold 6.66, green on cream 10.28, gold on white 1.64, gold on cream 1.54.
3. Voice has a stated enemy. Banning "Indulge in our premium artisanal coconut experience" is the right call; "One idea per post" fits a phone, mid-trip audience.

## Priority Issues

[P0] No small-size mark, no favicon/PWA/social icon system.
Why: "at least 96 px on screen" forbids what the site needs today. At 96 px the full lockup is legible; at 48 px the apostrophe and coconut stem blur and the one-color variant's coconut outline breaks. Meanwhile `letys-website/index.html:8` declares `favicon.ico` as `image/svg+xml` at `/logos/favicon.ico` (does not exist), `public/manifest.json` cites `logo192.png`/`logo512.png` (missing), `site.webmanifest` cites `android-chrome-192/512.png` (missing) with `theme_color` `#7C3AED` (violet), and no OG image exists. Circular avatar crop: unaddressed.
Fix: add a Mark variant (coconut alone or the "L"); ship favicon 16/32/48, apple-touch 180, PWA 192/512, OG 1200x630, circular-avatar spec. Rule becomes "Full logo at 96 px or more; below that use the Mark." Set `theme_color` to Palm Green.

[P1] Token migration incomplete; silent on non-text contrast and dark mode.
Why: the kit marks 4 tokens New (and quietly changes `--color-brand-hover` to `#1C5B35` without marking it). The website derives 9 more from the old green: `--color-brand-muted`, `--color-brand-fill(-hover)`, `--color-brand-surface`, `--color-accent-surface`, `--color-hero-from/to`, `--gradient-brand`, `--gradient-gold`, `--shadow-brand-*` `rgb(199 150 11)` (`letys-website/src/tokens.css:28-31, 184-196, 238-256`). Changing `--color-brand` alone leaves button fills and the hero on `#004D13`. Lety's Gold as a UI fill on cream is 1.54:1, worse than today's 2.36:1, failing WCAG 1.4.11 (3:1) for borders and focus rings; the kit does not say so. Dark mode shows mint `#69BA7C` and amber `#E6AD00` and never says whether the fixed logo colors may appear there.
Fix: full old to new table for every brand-derived token, both themes, both repos. Rule: gold only as a field (box, story, full bleed) or as a badge with dark text and a deep-amber border; deep amber `#AA7E00` (3.48:1 on cream) carries focus rings and strokes. Dark policy: logo colors on logo and hero only; UI keeps mint/amber.

[P1] Templates ignore the product's own facts.
Why: `08-branches` has 3 rows; `PRODUCT.md` says 4 branches (Main Store Anos, Anos Shell, Agapita, Pansol). `06-holiday-hours` puts `[Branch name]` under one table (4 branches need 4 headed blocks). `02-price-board-a4` leaves about 40% of the sheet empty with 4 rows, no branch, hours, "Frozen Buko Pie not at Pansol" note or effective date. `03-box-label-square` omits product, quantity, baked-on date, "Keep refrigerated, good 2 to 3 days". QR rule (2.5 cm / 150 px) exists; zero templates contain a QR.
Fix: 4-row branches with map link or QR each; holiday hours as 4 blocks; price board with the real menu and a "Walk-in only, baked fresh daily" footer; box label adds product, quantity, date, storage; one QR slot on box label and branches.

[P2] Two audiences in one scroll; the kit page is unreadable on a phone.
Why: the page says "for the owners to approve", yet about 45% of its height is a 30-swatch table of `--color-brand-hover` names. There are zero `<a>` on the main page, so owners see 3 "In use" cards and never reach the other 5 templates. The head has no `<meta viewport>`: on a real phone Chromium lays it out at 980 px and scales to 0.398, so the 17 px body renders at about 6.8 effective px. The owners are phone-first.
Fix: add `<meta name="viewport" content="width=device-width, initial-scale=1">`. Split an Owner page (logo, palette, rules, voice, gallery of all 8 templates) from a Dev appendix (token diff), or collapse the token grid behind `<details>`.

[P2] Operate-mode guidance is one sentence and partly wrong.
Why: `letys-ops/AGENTS.md:64` reserves hue for forest green and status, and requires an ADR for any new hue family. Deep amber `#AA7E00` (hue 84), gold (hue 79) and warning fg `#92660A` (hue 78) share a family, so amber borders in ops read as warnings. The kit lists `--focus-ring-color #AA7E00` as current for "both repos"; ops actually has `var(--color-brand-accent)` = `#D79800` (`letys-ops/src/styles/tokens.css:290`), a 2.36:1 ring on cream.
Fix: a dedicated ops section: focus ring to deep amber (mark New), gold only on `bg-accent-surface` with `text-accent-fg`, Fraunces stays out, ADR note for deep amber as a border hue.

## Persona Red Flags

- Owner reviewing on a phone: 980 px shrunken layout, 6.8 px body text, then a wall of CSS token names. Will approve without reading.
- Walk-in customer seeing a shared link: no favicon, no OG image, `theme_color` violet. Brand is invisible in the tab and in the preview card.
- Staff on the ops app: gold focus ring at 2.36:1 and amber borders that compete with warning chips.

## Minor Observations

- Cream swatch is an outlined empty box; the other four are filled. Reads unfinished. The 5-swatch row wraps and leaves Cream alone on its own line; the 7-neutral grid orphans `--color-fg-muted`.
- "Don't put Pie Crust text on gold" is stricter than WCAG: 4.14:1 passes AA for large text (24 px+ or 18.66 px bold). Say "large text only".
- A4 template has no `@page`, bleed or safe-margin guidance; home printers shrink it.
- Story 9:16 headline starts at about y=270 of 1920 (top safe-zone edge); content is 49 px taller than its box so the logo sits 291 px from the bottom instead of 340.
- Both Figtree weights and both Fraunces weights point at the same variable woff2 (wght 300 to 900 and 100 to 900), so 400/700 and 600/700 are real; fine, but Fraunces SOFT/WONK axes are unused. Say so.
- Every template's headline is Fraunces 700 and every list is rules + Figtree 36 to 42 px. Consistent, also monotonous across 8 assets.

## Questions to Consider

1. If UI gold must clear 3:1 on cream, is Lety's Gold a fill color at all, or only a field color (box, story, full bleed) with deep amber carrying every small UI accent?
2. The brand lives in a 16 px tab and a round avatar. Which single glyph owns that space: the coconut or the "L"? The owners should pick one, in writing.

## Run Notes

- Target slug: `lety-s-buko-pie-brand-kit-html`. No ignore list (`.impeccable/critique/ignore.md` absent). First critique for this target (prior 4 are for `src/pages/HomePage.tsx`).
- Assessment independence: A (oracle) reviewed rendered screenshots and repo tokens without detector output; B (researcher) ran the detector and browser evidence only. Findings merged here.
- CLI detector: exit 2 on unpacked markup, 10 findings, all false positives or brand-intended; original bundle sees no kit markup.
- Browser visibility: headless only; overlay skipped (no visible browser session).
- Live-server overlay: not started. Local static server on :8765 stopped after the run.
- Temp cleanup: `/tmp/brandkit/*` removed after persistence; bundle and repo untouched.
- Snapshot: this file.
