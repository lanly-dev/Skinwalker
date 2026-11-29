# Asset Optimization, Pass 5

**Status:** Complete (2026-11-29)
**Created:** 2026-11-29
**Owner:** Maintainer
**Implementation:** Kiro

## Baseline (`9d65385`)
New since pass 4: `dracula-cape-glow.png` (8,774 B), `frankenstein-mini-big-gear-wire.png` (183,841 B, replaced a lossy WebP in `d567af6`), `dracula-seek-whisper.webm` (66,542 B), `skeleton-seek-crack.mp3` (451,200 B). No unused assets.

Lossless WebP probe (pixel-identical, checked pixel by pixel):

| File | PNG | Lossless WebP |
|------|-----|---------------|
| `frankenstein-mini-big-gear-wire.png` | 183,841 B | 120,126 B (-35%) |
| `dracula-cape-glow.png` | 8,774 B | 3,978 B (-55%) |
| `skeleton-seek-thumb.png` | 4,243 B | 2,046 B (-52%) |

Combining: measured in pass 4 at about 2%; still not worth it.

## Requirements
- [x] R1: `frankenstein-mini-big-gear-wire` becomes a lossless WebP (pixel-identical, so the quality issue that led to the PNG cannot come back); import in `FrankensteinSkin.ts` updated.
- [x] R2: Not changed, with reasons:
  - `dracula-cape-glow.png`: its import is in `DraculaSkin.ts`, which has the maintainer's uncommitted edits; 4.8 KB is not worth mixing commits. Can be done later.
  - `skeleton-seek-thumb.png`: the maintainer's swappable image; stays PNG by name.
  - `skeleton-seek-crack.mp3` (451 KB, the largest asset after the plates): re-encoding to Opus like the whisper would need an encoder; none is installed (`ffmpeg`, `opusenc` absent).
- [x] R3: Typecheck and build pass.

## Results
- `frankenstein-mini-big-gear-wire` is now a lossless WebP: 183,841 B -> 120,126 B (-63.7 KB), pixel-identical to the PNG. The build emits it as a file. Typecheck and build pass.
