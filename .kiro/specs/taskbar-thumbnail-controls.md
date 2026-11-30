# Taskbar Thumbnail Controls Specification
**Status:** Complete (Windows)
**Created:** 2026-11-29
**Owner:** Maintainer
**Implementation:** Kiro

## Overview
On Windows, hovering the app's taskbar icon shows a thumbnail preview. Electron can attach a toolbar of up to 7 buttons to it (`BrowserWindow.setThumbarButtons`). Add three: previous, play/pause, next.

## Requirements
- [x] R1: Hovering the taskbar preview on Windows shows three buttons: previous, play/pause, next.
- [ ] R2: Each button runs the same `Player` action as the skin controls (`prev()`, `togglePlayPause()`, `next()`).
- [ ] R3: The middle button shows a pause glyph while audio plays and a play glyph otherwise.
- [ ] R4: Other platforms are unaffected (the API is Windows only; it is skipped elsewhere).
- [x] R5: No new dependency and no image files; icons are drawn in code.

## Design
- `src/main/thumbar.ts`: draws 32x32 BGRA glyphs (prev, play, pause, next) once with `nativeImage.createFromBitmap` and exports `setThumbar(win, playing)`, which (re)applies the three buttons; a no-op off Windows. Buttons send `media:command` (`'prev' | 'toggle' | 'next'`, type `MediaCommand`) to the renderer.
- `src/main/index.ts`: `ready-to-show` sets a `thumbReady` flag and applies the toolbar, then once more 1.5 s later. `media:playing` updates the middle button only once `thumbReady` is set (not `isVisible()`, which is false while minimized).
- Preload exposes `onMediaCommand(cb)` and `reportPlaying(bool)`.
- `src/renderer/taskbarControls.ts`: maps commands to `Player.prev()` / `togglePlayPause()` / `next()`; checks `audio.isPlaying` every 250 ms and reports only changes. Polling was kept over engine events because `play()` and `seek()` call `stop()` first, which would flicker the glyph.

## Tasks
- [x] T1: `src/main/thumbar.ts`.
- [x] T2: IPC wiring in `src/main/index.ts` and `src/preload/index.ts`.
- [x] T3: `src/renderer/taskbarControls.ts`, installed from `src/renderer/main.ts`; type for `window.skinwalker`.

## Acceptance Criteria
- `npm run typecheck` and `npm run build` pass.
- On Windows, hover the taskbar icon: three buttons appear; each works; the middle one flips between play and pause as playback changes (also when changed from the skin).

## Implementation Notes
2026-11-29: implemented as designed. `npm run typecheck` and `npm run build` pass. 2026-11-30: maintainer confirmed the buttons show on the Windows taskbar preview. First run showed none: the renderer reports its play state before the window is shown, so `setThumbarButtons` ran on a hidden window; Windows dropped that add and Electron only sent updates afterwards. Fix: `media:playing` updates the toolbar only once `win.isVisible()`; `ready-to-show` applies it, plus a retry 1.5 s later. Isolation tests (frameless transparent window, `setShape`, setting right at show) all showed buttons. R2, R3 (button actions, glyph flip) and R4 (other platforms) not separately checked. Review pass 2026-11-30: the visibility guard moved from `isVisible()` to a `thumbReady` flag so the glyph still updates while minimized; `MediaCommand` is shared with the preload. [MAINTAINER: tick R2 to R4 once checked, including play/pause from the preview while minimized.]
