# Review and Docs Sync, 2026-11-29

**Status:** Complete (2026-11-29)
**Created:** 2026-11-29
**Owner:** Maintainer
**Implementation:** Kiro

## Overview
Review of the 46 commits since the last docs sync (`ec9fe38`) up to `2271f2c`,
then bring README, `docs/AGENTS.md`, steering, `.kiro/INDEX.md`, the audit and
submission drafts in line with the code.

## Review findings (from source, `2271f2c`)
- Typecheck and build pass. The build contains no `data:` URLs (CSP-safe). No `console.log`, `TODO`, `any` in `src/`.
- **Unused files:** `dracula-seek-whisper-forward.wav` and `dracula-seek-whisper-reversed.wav` at the repo root, 2.0 MB each, no references. The shipped sample is `src/renderer/assets/dracula-seek-whisper.webm`.
- **Duplicate code:** `AudioEngine.loadSeekWhisper()` and `loadSeekCrack()` repeat the same load-once-and-decode pattern; `logPlayError()` is identical in all three skins.
- **Undocumented third-party audio:** `dracula-seek-whisper.webm` and `skeleton-seek-crack.mp3` have no source or licence anywhere in the repo.
- **Stale docs:** README still asks for `OFL.txt` (added in `ae47f11`); audit row 17 says it is missing; `.kiro/INDEX.md` lacks 8 specs; README features do not mention Open folder or the seek sounds; `docs/AGENTS.md` has no entry for the seek whisper, the seek crack or the cape glow.

## Requirements
- [x] R1: Delete the two root WAVs.
- [x] R2: One private `loadSample()` in `AudioEngine` serves both sample loaders; one exported `logPlayError()` serves all three skins. No behaviour change.
- [x] R3: README, AGENTS, INDEX, audit, Kiro write-up and blog draft match the code; the audio sample sources get a `[MAINTAINER: ...]` marker, not an invented source.
- [x] R4: Typecheck and build pass.

## Results
- Code (`c444ea4`): two root WAVs deleted (4.2 MB); `AudioEngine.loadSample()` now backs `loadSeekWhisper()` and `loadSeekCrack()`; `logPlayError()` is exported once from `Player.ts`. 25 lines added, 25 removed. Typecheck and build pass. Not exercised in the running app.
- Docs: README features (Open folder, seek sounds), credits (OFL path, sample-source marker); INDEX gains 9 specs and the 2026-11-27 to 29 no-spec list; AGENTS gains the seek-sound and sync entries; audit row 17 updated, rows 35 (sample provenance, UNVERIFIED) and 36 (no `data:` URLs, PASS) added; spec counts in the Kiro write-up and blog draft now say twenty.
- Left as they are: the `?no-inline` import suffixes in `FrankensteinSkin.ts` (redundant since `assetsInlineLimit: 0`, harmless) and `onPlaylistUpdate()`, which is identical only in Dracula and Skeleton and is a three-line skin hook.