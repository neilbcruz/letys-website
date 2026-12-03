---
target: /
total_score: 29
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 1
target_identity: "file:/mnt/fast/github/letys-website/src/pages/HomePage.tsx"
target_fingerprint: "sha256:1a67a649d6056c36cd9263df9c3c9a08ab80ac6705f6b03d6d990975788d5343"
target_path: /mnt/fast/github/letys-website/src/pages/HomePage.tsx
timestamp: 2026-11-04T16-52-27Z
slug: src-pages-homepage-tsx
---
# Design Critique — `/` (home), fourth run

Method: dual-agent (A: CritiqueA4 · B: CritiqueB4). A: source + measurement-based inspection at 390/768/1440, light+dark, Tab walk, ESC/focus-return live test, Ottosson oklch→sRGB contrast math, worst-pixel hero compositing. B: CLI detector 0 findings; overlay 0 findings at 1365×768 and 390×844 (auto-scan + async re-scan, full-page scroll); positive control fired on a white-on-white h1 (1.0:1) and reverted clean. Parent re-measured all four A geometry claims — all confirmed (CTAs stacked same-x y452/528, 220×60 + 203×64; subtitle 405px/83px 3 lines; why CTAs 119×20; hero flush 522=522 at 390).

## Heuristic Scores (29/36, n/a: 7)
1. Visibility of System Status: 4 — live chip + active nav pill + labelled toggle
2. Match System / Real World: 4 — buko glossed inline; pasalubong framing; warm voice
3. User Control and Freedom: 3 — ESC/focus-return verified; no back-to-top on ~4,900px page
4. Consistency and Standards: 2.5 — CTA pair misheight (60/64) + stacking; three link dialects (parked)
5. Error Prevention: 3 — chip prevents wasted trips; hash deep-links resolve when feed up
6. Recognition vs Recall: 4 — all visible, labelled
7. Flexibility and Efficiency: n/a (Persuade)
8. Aesthetic and Minimalist: 3 — 1976 ×7, branch count ×4 (parked decision)
9. Error Recovery: 2.5 — feed-down silently drops hash, strands on "Failed to Load Inventory"
10. Help and Documentation: 4 — FAQ in nav; contextual help links

Trend: 22/32 -> 26/36 -> 29/36 -> 29/36 (held: prior fixes held; new P1 CTA regression + feed-down strand offset).

## Priority Issues
- [P1] Hero CTA pair stacks at 1440 + misheight (220×60 + 203×64 + 16 gap = 439 into 405px column; verified y 452 vs 528). Fix: equalize border-2 height, drop wrap at lg or widen column. -> polish HeroBanner
- [P2] Starved hero text column at lg (405px; subtitle 3 ragged nowrap-chunked lines; causes P1). Fix: ~440-480px text column, re-break subtitle. -> polish/layout HeroBanner
- [P2] Why-choose card CTAs 119×20px — WCAG 2.5.8 fail; hero chip 30px/branches link 32px clear 24 not 44. Fix: inline-flex min-h-[32px] dialect. -> polish PageBody
- [P3] Feed-down strands hash deep-links: /products#specialty resolves only vs feed categories; error page, hash dropped, no static fallback. Fix: resolve vs static catalog + "Showing Specialty Pies — feed unavailable." -> harden ProductsPage
- [P3] Hero content flush at 390 (link bottom 522 = hero bottom 522). Fix: pb-6 on content container. -> polish HeroBanner

## Persona Red Flags
- Sam: stock status 30px chip two taps deep; gold span 4.4-4.5:1 most glare-vulnerable.
- Riley: timeline dots announce "1/2/3" (aria-hidden them); 12 Tabs to hero CTAs; modal aria-controls dangles when closed.
- Jordan: Store Hours card shows only Main's hours; chip never names Main Store.

## Minor Observations
"Home" nav pill redundant; dark .status-chip global override fights authored classes (6.32:1 passes); textShadow triplicated inline; p base line-height fixed rem; parked items re-verified true (SEO title/foundingDate, footer placeholders, dt/dd inversion, card-zoom motion-reduce).

## Questions to Consider
Chip = nearest branch instead of Main (findNearestLocation exists)? Is silent feed-down failure acceptable on a stock-truth site? Would deleting two of the four 1976/fresh/branches surfaces persuade less?
