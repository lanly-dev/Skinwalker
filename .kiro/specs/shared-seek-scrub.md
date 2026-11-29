# Shared Seek Scrub

**Status:** Implemented; in-app check pending
**Created:** 2026-11-29
**Owner:** Maintainer
**Implementation:** Kiro

## Duplicate found (`9d72388`)
A function-level scan of the three skins finds no identical functions beyond
a three-line `onPlaylistUpdate()`. A line-run scan finds one real duplicate:
the seek scrub state machine in `DraculaSkin.ts` and `SkeletonSkin.ts`, about
55 lines each, identical except for the sound it plays and how it repaints:
- `pointerdown` pauses a playing track and remembers it was playing;
- `pointerup` without movement resumes, otherwise commits on `change` or one tick later;
- `pointercancel` commits;
- `input` marks the drag, measures the step since the last value, decides whether the drag is audible;
- `change` commits (pointer) or seeks directly (keyboard).

Frankenstein's scar seek is a different, SVG pointer drag and is not part of this.

## Requirements
- [x] R1: New `src/renderer/seekScrub.ts` with `installSeekScrub(seek, player, onInput)`. It owns the state and returns `{ seeking, scrubbing }` getters. `onInput(value, delta, audible)` lets each skin play its own sound and repaint.
- [x] R2: Dracula (whisper, speed divisor 45) and Skeleton (bone crack, divisor 40, repaint via `paintSeekUi`) use it; their `seeking` / `scrubbing` fields become getters over it. Behaviour unchanged.
- [x] R3: The maintainer's uncommitted edits in `DraculaSkin.ts` stay in the working tree and are not committed with this change.
- [x] R4: Typecheck and build pass.

## Results
- `src/renderer/seekScrub.ts` (99 lines incl. comments) replaces two copies of the scrub; the skins lose 140 lines and gain 20. Dracula keeps `seeking` and `scrubbing` getters (both read elsewhere), Skeleton only `seeking`. One small difference: Dracula's first-step baseline was 0 and is now the slider's current value, as Skeleton already did; it only matters for a keyboard step before any pointer press. Typecheck and build pass. Not exercised in the running app.
- The maintainer's uncommitted `DraculaSkin.ts` edits (a Pixabay link comment) were kept in the working tree; the commit was staged from the committed version plus this change only.
