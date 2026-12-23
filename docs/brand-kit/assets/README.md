# Artwork files

Four logo variants, extracted byte-for-byte from the owner export
`Lety's Buko Pie brand kit.html` (SHA-256
`4543ed93a21725f61741e505ae07f89b144f7ff3dceee4384891fa34eb319ee6`).
The SVGs were decoded from the embedded JSON bundle without running the export's scripts. None of the logo files was redrawn, recolored, stretched or cropped.

| File | Use | Bundle entry | SHA-256 |
|---|---|---|---|
| `logo-primary-gold.svg` | Gold square, green lettering. Default everywhere. | `6ebccebb-a581-40a9-8425-83d15d3a31a3` | `a9087d47f13c9b81f09812168bc8fc76da937034294fd0bc213c757e5c416296` |
| `logo-light.svg` | No background, green lettering. White, cream or gold surfaces. | `6ece0966-694e-4afd-8d77-72b6774094ac` | `bae1309c3031d95b34f444f84b2de9b8903ce3ac4b959032797136ef0aa3e71c` |
| `logo-reversed-gold.svg` | Gold lettering. Palm Green or dark backgrounds. | `d83c4a0b-cbc8-4815-8f1d-de3cf4fd8f9b` | `4b52f0e39206233d80c31580be3d75e23e46ef8750d940b98b63a6d4f8b42ed7` |
| `logo-one-color-green.svg` | Green lettering and coconut outline. Stamps, receipts, single-color printing. | `c1c0d88a-ef82-4cd4-be66-12f2a21d5dbb` | `31ff9f2c3a88e63ff951d30680f489f7a008fd3821e745034b8b54ba29eb3626` |

All four use `viewBox="0 0 512 512"` and scale to any size.

## Fonts

The export bundles a Figtree web font and loads Fraunces from an external
host. Neither font file is shipped in this kit. The templates use the
fallback stacks declared in `../kit.css` (a serif display face for
headlines, the system sans for body text). To match the export exactly,
drop licensed `fraunces-*.woff2` and `figtree-*.woff2` files into this
folder next to their license notices and add `@font-face` rules to
`../kit.css`.
