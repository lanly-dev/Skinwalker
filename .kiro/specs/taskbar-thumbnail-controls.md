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
- `src/main/thumbar.ts`: draws 32x32 BGRA bitmaps (prev, play, pause, next) with `nativeImage.createFromBitmap`, and exposes `installThumbar(win)` and `setThumbarPlaying(win, playing)`. Buttons call `win.webContents.send('media:command', 'prev' | 'toggle' | 'next')`.
- `ipcMain.on('media:playing', ...)` in `src/main/index.ts` updates the middle button. `setThumbarButtons` is re-applied once the window shows (the taskbar button exists only then).
- Preload exposes `onMediaCommand(cb)` and `reportPlaying(bool)`.
- `src/renderer/taskbarControls.ts`: subscribes to commands and calls the `Player`; reports `audio.isPlaying` to main when it changes (250 ms check, since the engine emits no play-state event).

## Tasks
- [x] T1: `src/main/thumbar.ts`.
- [x] T2: IPC wiring in `src/main/index.ts` and `src/preload/index.ts`.
- [x] T3: `src/renderer/taskbarControls.ts`, installed from `src/renderer/main.ts`; type for `window.skinwalker`.

## Acceptance Criteria
- `npm run typecheck` and `npm run build` pass.
- On Windows, hover the taskbar icon: three buttons appear; each works; the middle one flips between play and pause as playback changes (also when changed from the skin).

## Implementation Notes
2026-11-29: implemented as designed. `npm run typecheck` and `npm run build` pass. 2026-11-30: maintainer confirmed the buttons show on the Windows taskbar preview. First run showed none: the renderer reports its play state before the window is shown, so `setThumbarButtons` ran on a hidden window; Windows dropped that add and Electron only sent updates afterwards. Fix: `media:playing` updates the toolbar only once `win.isVisible()`; `ready-to-show` applies it, plus a retry 1.5 s later. Isolation tests (frameless transparent window, `setShape`, setting right at show) all showed buttons. R2, R3 (button actions, glyph flip) and R4 (other platforms) not separately checked. [MAINTAINER: tick R2 to R4 once checked.]
