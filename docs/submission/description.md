# Devpost Description (draft)

**Category:** Costume Contest
**Bonus prizes to claim:** Bonus Blog, Social Blitz. Best Demo needs nothing extra.
[MAINTAINER: confirm. Best Student, Startup, Ghost of Kiroween Past and Kiro Crew only if their conditions are true.]
**Repo:** https://github.com/lanly-dev/Skinwalker (MIT)
**App URL:** https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0 (Windows installer; from source: `npm install && npm run dev`)

## Skinwalker

**In one line:** a free, open-source Windows music player that wears a monster. Dracula, Frankenstein or a Skeleton is the whole window, and their body parts are the buttons: press Dracula's medallion to play, drag his blood line to seek, and watch his cape pulse with the music.

**Who it's for:** anyone who wants their local music collection to have some personality, and builders who want to make their own skin. A skin is one TypeScript module plus its art, registered in `src/renderer/skins/index.ts`.

**Built with Kiro:** spec-driven changes (`.kiro/specs/`), steering files that hold the project rules (`.kiro/steering/`), agent hooks that run on session start, on save and before commits (`.kiro/hooks/`), and a workflow (`.kiro/workflows/`). Details below and in `.kiro/INDEX.md`.

Skinwalker is a Windows desktop media player where the skin is a monster and its anatomy is the interface. The window has no title bar. It is cut to the silhouette of the character, so the desktop shows through everywhere the monster is not.

### What it does
- Plays local audio: "Open folder" loads every audio file in a folder and its subfolders, sorted by name, replacing the playlist. Seek, volume, and previous/next.
- Ships six demo tracks: three synthesized WAVs and three Kevin MacLeod MP3s (CC BY 4.0).
- Draws a live visualizer from the Web Audio API `AnalyserNode`, not a canned animation.
- Three skins (anatomy mapped to controls, from the skin source files):

| Skin | Anatomy to control |
|------|--------------------|
| Dracula | medallion: play/pause. Cape: visualizer. Blood line: seek, painted from the plate art with six animated drops. Jeweled minus/plus: volume. Crossed hands: previous/next. Hover tool row: close, minimize, open folder, change skin, mini bat. |
| Frankenstein | forehead EQ: visualizer. Right eye: play/pause (the left eye follows the pointer). Neck bolts: previous/next. Stitched scar: seek. Gold watch: volume, tap to mute. Brass jacket pins: open folder, close, minimize, mini, change skin. Playlist: scrolled inside the mouth mask's monitor. |
| Skeleton | pendant: play/pause. Jaw: visualizer. Bone board: playlist. Blood line: seek. Left bone arm: volume, speaker: mute. Bone plaques: previous/next. Right bone icons: mini, change skin, open folder, minimize, close. |

On first launch the app opens on Dracula; after that it reopens on the last skin used. Every skin has a "Change skin" control, and the order wraps: Dracula, Skeleton, Frankenstein, Dracula. Every skin also has a mini version, and every skin has a minimize button.
- On Windows, hovering the taskbar icon shows previous, play/pause and next buttons on the preview.

### Platform
Built and tested on Windows. [MAINTAINER: Linux and macOS are untested; say so or leave them out.]

### Built with
Devpost "Built With" tags: `kiro`, `electron`, `electron-vite`, `typescript`, `web-audio-api`, `html`, `css`.
Kiro features used: specs, steering, agent hooks, workflows. See the Kiro usage write-up.

### Disclosures
- [MAINTAINER: Dracula and Skeleton plates were derived from art on an earlier web version of this player ("Boba web build"). State who made it and who owns it. If it is yours, say it is pre-existing work reused here.]
- [MAINTAINER: character art was AI-generated. Name the tool.]
- Music: "Baba Yaga", "Darkling", "Thief in the Night" by Kevin MacLeod (incompetech.com), CC BY 4.0.
- Three demo WAVs were synthesized by `scripts/generate-demo-tracks.js`, an algorithm inspired by the same web build.
- Specs for this repo were mostly written after the code. See `.kiro/INDEX.md`.

### Install
Windows: download `skinwalker.Setup.0.1.0.exe` from https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0. The installer is unsigned, so SmartScreen may warn. From source: `npm install`, then `npm run dev`.