# Lety's offline brand kit design

## Purpose

Give owners and branch staff one offline entry page for choosing logo variants and finding reusable layouts. Keep implementation guidance for `letys-website` and `letys-ops` in `docs/brand-kit-application.md`, outside the owner handoff. This does not change either app.

## Approaches

- **Approved: offline folder with one entry page.** Keep the original HTML export untouched. Share the successor as a folder or zip. Relative links, shared styles, and local artwork make the pages easier to update and check.
- **Alternative: one self-contained successor.** Easier to forward, but requires an extra packaging step and is harder to inspect or edit. Do not repackage the original.

## Owner handoff

- Put the entry page at `docs/brand-kit/index.html`. Lead with when to use each logo variant, usable color pairings, and a short list of all eight layouts. Keep token tables and review notes in the developer appendix.
- Use the original artwork without recoloring or redrawing it. Retain the recognizable compositions of the social post, Christmas greeting, product and price card, and story. Keep the story's safe zones.
- Make print-ready layouts for branches and holiday hours with four branch slots each, an A4 price board with room for six to eight items, and a square box label with product, date, and storage fields. Reserve one QR slot on the branches sheet, next to a plain destination label. No fake QR code. Do not present draft prices, holiday hours, packaging copy, or destinations as approved. The print layouts are blank fill-in templates until staff supply approved content.
- Confirm four branch names against `src/data/locations.ts`. If the owner guide uses founding copy, use 1976 and Los Baños, Laguna from `PRODUCT.md`.

## Developer appendix and approved icon brief

- Document that green and gold support identity and emphasis. On ops surfaces, use each fill's matching foreground, keep semantic status colors separate, and include text labels for statuses. Keep the migration proposal and review intact; do not change either app's tokens.
- The approved direction is an existing-artwork coconut secondary mark for favicon sizes 16/32/48 px, touch/app sizes 180/192/512 px, and circular crops. The website's 1200×630 share image leads with the full logo. Preserve the full logo and exact logo colors. This is a design brief, not production assets or live wiring.

## Proof

Open a copy of the owner folder offline in Chromium. Follow all eight template links. Check at 320 px and desktop, keyboard focus, and 200% zoom; check that print proofs preserve rows, label fields, and margins without navigation. Do not claim QR scanning or physical print approval without those checks.
