# Website and Ops Brand Rollout Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development. GLM 5.4 implements each app; GLM 5.3 Flash reviews each diff and its evidence. Steps use checkbox syntax.

**Goal:** Apply the approved light-theme palette and exact kit SVG artwork to the website and ops UI.

**Architecture:** Keep each app’s semantic tokens and Tailwind bridge. Ship the same untouched brand-kit SVG in each app’s existing public logo directory, with no runtime dependency on the docs folder or sibling repo.

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Vitest, Chromium.

**Spec:** [Brand kit application](../../brand-kit-application.md), sections 2–7, plus the approved decision to replace in-app legacy logos with the kit SVG. Favicon, app icons and share-image production remain separate.

## Global Constraints

- Light theme: Palm Green `#014723`, green hover `#1C5B35`, Lety’s Gold `#F9C301`, gold hover `#E9B100`. Gold fill pairs with dark on-accent text. Use a contrasting ink or stroke for functional borders and focus, not the gold fill.
- Preserve existing dark UI palette, semantic status colors and labels, fonts, copy and navigation. Keep the logo artwork and colors unchanged, including at render time. Use `docs/brand-kit/assets/logo-primary-gold.svg`, a 512×512 square with its own gold field, for both themes; do not crop it, stretch it or apply color filters.
- Website: work against the current `interface-review-fixes` tree, preserving existing staged and unstaged changes in shared files. Ops: create an isolated local branch/worktree from local `main` after verifying HEAD and repo instructions. Do not change the original ops checkout. No stage, commit, push, deploy, new dependency, or remote environment access.

## Review Focus

1. Tailwind utilities and CSS aliases both resolve to the new light palette, without unexpected changes in explicit or system dark mode.
2. Gold-selected controls retain keyboard focus visibility. Normal text reaches 4.5:1, large text and essential strokes/focus reach 3:1 against their rendered backgrounds.
3. Website square mark stays legible without expanding the fixed header, overlapping content or breaking navigation at 320px, desktop or 200% zoom.
4. Ops auth, production header and navigation show the full mark, not a clipped circle; no auth behavior changes.
5. Byte identity survives the build; the app serves the SVG locally with no fallback to the old image and no changes to favicon or OG metadata.

## Task 1: Website

- [ ] Capture the relevant worktree and staged baselines; run a local Chromium check asserting the palette and SVG URL before edits and record the expected failures. Capture computed dark brand, accent and hero colors before edits.
- [ ] In `src/tokens.css`, change light root and bridge values per appendix §3, including the light hero origin and gradient stops. Scope any shadow change to light mode if needed to preserve rendered dark colors. In `src/pages/FaqPage.tsx`, use an accessible semantic stroke instead of gold for the answer stripe. In `src/index.css`, remove the redundant gold badge border without changing box size. Trace remaining accent uses by role; keep readable accent text on sufficiently dark surfaces.
- [ ] Copy the exact primary SVG to `public/logos/logo-primary-gold.svg`. In `src/components/layout/PageHeader.tsx` and `src/components/layout/PageFooter.tsx`, use that URL with square dimensions, contained sizing and existing accessible names. Keep the header height budget; remove old logo filters and plate-only styles if no longer used. Remove only newly unused `LETYS_LOGO` and `LETYS_LOGO2` references from `src/lib/images.ts` where safe; leave legacy files and metadata in place. Update `docs/ARCHITECTURE.md` for asset provenance.
- [ ] Re-run Chromium checks, including home at top and scrolled, mobile menu, FAQ stripe, badge, Tab focus, explicit light/dark and system dark. Compare the dark baseline. Check `cmp` on asset and build output. Run website lint, `tsc -b`, Vitest and build; keep generated sitemap churn out of the diff. If the package runner attempts a reinstall, use installed bin equivalents where available and report any checks that cannot run.

## Task 2: Ops

- [ ] From the isolated ops worktree, read its `AGENTS.md` and capture baseline in the logged-out shell. Use existing local fixtures for protected views where supported, with no production data. Check the old light values and focus, plus computed dark brand, accent and hero before editing.
- [ ] In `src/styles/tokens.css`, update the light primitives, semantic declarations, bridge and light-only dependent values per appendix §4. Use deep amber `#AA7E00` for light focus and the existing amber in both dark selectors. In `src/styles/index.css`, wire both focus styles (outline and halo) to `--focus-ring-color`. Keep an outline when forced colors removes shadows. Update the schedule’s functional accent ring, the selected cash event border, and decorative tinted-form borders per appendix §2; keep selected semantics and status tokens. Record the functional amber exception to the ops color budget without adding a hue family.
- [ ] Copy the exact primary SVG to `public/logos/logo-primary-gold.svg`. Replace display JPG sources in `src/App.tsx`, `src/features/auth/components/{AccessCodeGate,ConfirmIdentity,LoginForm}.tsx`, and `src/layout/{AppShell,ManagementSidebar}.tsx`; keep square containment, replacing only clipping shapes if needed. Leave legacy JPG and metadata. Record asset provenance in ops `docs/ARCHITECTURE.md`.
- [ ] Re-run Chromium checks for SVG loading, shell sizing and focus on neutral and gold-selected controls in both themes. Compare dark baseline and check unchanged workflow labels/colors. Check `cmp` on asset and built output. Run ops lint (TypeScript), unit and local integration tests, and build. If authenticated views cannot run using existing local fixtures, report the missing browser coverage, not a pass.

## Completion gate

- [ ] GLM 5.3 Flash checks the spec and diff for each repo, including existing website changes. Capture browser screenshots and computed contrast, confirm the website staged diff is unchanged and ops `main` is untouched, and update the appendix rollout status only for verified work. Report separate repo results and remaining asset work.
