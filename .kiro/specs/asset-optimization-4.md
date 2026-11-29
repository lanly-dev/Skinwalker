# Asset Optimization, Pass 4 (and whether to combine)

**Status:** Complete (2026-11-28); in-app check pending
**Created:** 2026-11-28
**Owner:** Maintainer
**Implementation:** Kiro

## Question: combine assets into sprite sheets?
Measured at `6826cf3` by packing groups into one WebP each (same q92
encoder for both sides):

| Group | Separate | One sprite | Change |
|-------|----------|------------|--------|
| 5 Skeleton tool icons | 118,560 B | 115,678 B | -2.4% |
| Dracula hand glows | 13,940 B | 13,658 B | -2.0% |

That is the real gain from combining: about 2%. Groups that looked like
-25% to -52% only did so because their files were also being re-encoded,
which is separate from combining. The app loads assets from local disk
(inside the asar), so there is no per-request network cost to save either.
Combining would mean rewriting every `background-position` and image box.
**Decision: do not combine.**

## Findings
1. **Bug:** Vite inlines assets under 4 KB as `data:` URLs at build time.
   The renderer CSP is `default-src 'self'` with no `img-src`, so `data:`
   images are refused. The production build inlines `skeleton-eye-pair.webp`
   and `skeleton-row-skull.webp` (used as `<img src>` in `SkeletonSkin.ts`),
   so in the packaged app those images are expected to be blocked. Dev serves
   files, so it looks fine there. (Deduced from the CSP and the built JS;
   not observed in the packaged app.) The Frankenstein mini imports already
   work around this with `?no-inline`.
2. Unused: `frankenstein-mini-gear-bed.webp`, `frankenstein-mini-gear-wire.webp` (no references).
3. Six new Frankenstein mini layers are stored far above their q92 size with a mean RGB difference under 2 of 255 at q92.

## Requirements
- [x] R1: `assetsInlineLimit: 0` in the renderer build config, so no image is ever inlined; the built JS and CSS contain no `data:image`.
- [x] R2: Delete the two unused files.
- [x] R3: Re-encode at q92, exact alpha (alpha max diff 0): `frankenstein-mini-big-gear`, `-big-gear-bed`, `-big-gear-wire`, `-close-face`, `-compass-bed`, `-gear`. Leave `-compass-needle` (diff 3.66) and `frankenstein-mini` (q92 is larger).
- [x] R4: Typecheck and build pass.

## Results
- `electron.vite.config.ts`: `assetsInlineLimit: 0`. After `npm run build` the renderer JS and CSS contain 0 `data:image` URLs (2 before), and `skeleton-eye-pair` and `skeleton-row-skull` are emitted as files.
- Deleted the two unused Frankenstein mini files (9,816 B).
- Six Frankenstein mini layers re-encoded once: 195,028 B -> 67,502 B (-127.5 KB, -65%). Alpha max diff 0; mean RGB diff 0.46 to 1.79 of 255.
- Source assets: about 1,320 KB at `6826cf3` -> 1,182 KB.
- Typecheck and build pass.
- The `?no-inline` suffixes on the Frankenstein mini imports are now redundant but harmless; left as they are.
- [MAINTAINER: run `npm run package` and check the Skeleton eyes and playlist row skulls show in the packaged app.]