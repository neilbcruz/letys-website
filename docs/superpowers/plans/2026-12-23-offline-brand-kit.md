# Lety's offline brand kit implementation plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans. Steps use checkboxes for tracking.

**Goal:** Ship one offline owner guide with eight working template links, plus clear ops guidance in the existing developer appendix.

**Architecture:** Use static, script-free HTML with one shared stylesheet and local assets under `docs/brand-kit/`. Each template is its own page so it can be opened or printed alone. Keep the developer appendix and original export outside the portable folder.

**Tech stack:** HTML, CSS, unchanged SVG artwork, Chromium/Playwright for verification.

**Spec:** [`docs/superpowers/specs/2026-12-23-offline-brand-kit-design.md`](../specs/2026-12-23-offline-brand-kit-design.md).

## Global constraints

- No changes to the original export, live site or ops code, deployed assets, or token values. Do not stage or commit the existing staged deletion.
- Preserve the logo and exact logo colors. Copy original artwork without editing the SVG bytes. If distributing the bundled fonts, include their license notices; otherwise use fallbacks and disclose the difference.
- No external requests, dependencies, build step, or invented prices, holiday hours, packaging copy, or QR destinations.
- The coconut brief is approved, not an asset production or favicon repair task.

## Review focus

- Offline handoff: check a copy of only `docs/brand-kit/`, not the checkout. Confirm all eight links and all local assets load with HTTP(S) blocked.
- Small and magnified viewports: test 320 px, desktop, 200% browser zoom, and visible keyboard focus.
- Print clipping: check all four branch rows and holiday blocks, eight prices, the square label fields, and the one QR slot in PDF proofs.
- Unapproved content: confirm no example values can be mistaken for published operational facts and there is no scannable placeholder QR.
- Brand drift: compare extracted artwork with the bundle source and check the foreground/fill pairings; keep status meaning independent of color.

## 1. Build the owner folder and template pages

**New files:** `docs/brand-kit/index.html`, `docs/brand-kit/kit.css`, local artwork under `docs/brand-kit/assets/`, and these files under `docs/brand-kit/templates/`:

| File | Required content |
| --- | --- |
| `price-board.html` | A4, eight blank item/price rows |
| `box-label.html` | Square artwork with blank product, date, and storage; proof is not a production dieline |
| `social-post.html` | Original 4:5 composition: headline, photo slot, detail, logo |
| `christmas-greeting.html` | Original greeting hierarchy with logo and editable-source copy slot |
| `holiday-hours.html` | Four named branch blocks with blank date and hours |
| `product-and-price.html` | Photo slot, name, detail, and blank price |
| `branches.html` | Four named branch rows and one labeled QR/destination slot |
| `story.html` | Original 9:16 composition with room for top and bottom platform chrome |

- [x] Record the original export's checksum. Inspect its eight boards and extract unchanged logo variants; do not copy the export's page-replacement script into the successor. Confirm names against `src/data/locations.ts` and non-template facts against `PRODUCT.md`.
- [x] Prepare a Chromium verification script outside the deliverable. It must check that `index.html` links to the eight exact template paths, all open from a copied folder, each has a title and heading, artwork images load, no page issues an HTTP(S) request, and no tested page has horizontal overflow at 320 px. Run it before the pages exist to confirm it catches a missing handoff.
- [x] Build the entry page in the order: logo use, color pairings, all eight templates. Use one viewport meta tag, plain text links, and visible focus. Explain that print layouts need approved content before distribution and the entire folder must travel together.
- [x] Build the eight pages and shared CSS. Keep blank print fields distinguishable in grayscale. Print each page independently, with navigation and screen instructions hidden, margins intact and rows grouped. Keep the box label square; use the A4 output as a proof, not a specified cut size. Don't add an editor or generate a QR.
- [x] Run the Chromium check again. Print `price-board.html`, `box-label.html`, `holiday-hours.html`, and `branches.html` to A4 PDFs and inspect the whole page at intended size. Confirm page count, no split or clipped fields, no navigation, and exactly one QR slot. Check the keyboard and 200% zoom, and inspect the retained 4:5 and 9:16 compositions at desktop and mobile sizes.

## 2. Update the developer appendix and verify scope

**Files:** `docs/brand-kit-application.md`, plus a short `docs/ARCHITECTURE.md` entry for the non-deployed owner folder if the repo has no architecture index.

- [x] Trace existing brand and status aliases in `src/tokens.css` and `../letys-ops/src/styles/tokens.css` before naming them. Add an ops usage subsection distinguishing brand fill, supporting accent, and independently labeled status, with one practical example of each. Link the owner kit from the appendix, not the other way around.
- [x] Record the approved coconut brief without claiming assets or live wiring. Correct the old favicon note: `public/logos/favicon.ico` exists and `index.html` declares it as `image/svg+xml`; leave the declaration alone. Restore the visual-check step to section 7 before the external review, preserving the review text.
- [x] Run the Impeccable detector once after final HTML/CSS edits, and report any manual-only findings or tool limitations. Verify the original checksum, check paths and local links, and run `git diff --check` plus applicable repo lint, type checks, and build. Report pre-existing failures separately. If syntax and browser checks are the only checks applicable to the documentation, record why. No commit or deploy without separate authorization.
