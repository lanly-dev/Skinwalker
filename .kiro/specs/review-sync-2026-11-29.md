# Review and Docs Sync, 2026-11-29

**Status:** In Progress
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
- [ ] R1: Delete the two root WAVs.
- [ ] R2: One private `loadSample()` in `AudioEngine` serves both sample loaders; one exported `logPlayError()` serves all three skins. No behaviour change.
- [ ] R3: README, AGENTS, INDEX, audit, Kiro write-up and blog draft match the code; the audio sample sources get a `[MAINTAINER: ...]` marker, not an invented source.
- [ ] R4: Typecheck and build pass.

## Results
