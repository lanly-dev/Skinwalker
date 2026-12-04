<p align="center">
  <img src="resources/icon.png" alt="Skinwalker icon: a shaggy monster clutching a play button" width="160">
</p>

<h1 align="center">Skinwalker 🎃</h1>

<p align="center">A Halloween-themed media player where the monster's anatomy IS the interface — Kiroween 2026 Costume Contest entry.</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/Electron-45.6.1-47848F.svg" alt="Electron">
  <img src="https://img.shields.io/badge/TypeScript-7.0.2-3178C6.svg" alt="TypeScript">
</p>

## Demo

[Watch the demo video on YouTube](https://www.youtube.com/watch?v=0KCbA77_VT8) · [Devpost entry](https://devpost.com/software/skinwalker) · [Build story on AWS Builder Center](https://builder.aws.com/content/3MtcXLCd7oYwEiXqsYu70RhJpaz/i-built-a-music-player-that-wears-monsters-with-kiro)

## Download

Windows 10/11 (x64): get the [v0.1.0 release](https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0). Pick `skinwalker.Setup.0.1.0.exe` to install, or `skinwalker-portable-0.1.0.exe` to run without installing. Both are unsigned, so if SmartScreen appears, click **More info**, then **Run anyway**. Built and tested on Windows only.

## Screenshots

<table>
  <tr>
    <th width="33%">Dracula</th>
    <th width="33%">Skeleton</th>
    <th width="33%">Frankenstein</th>
  </tr>
  <tr>
    <td align="center" valign="middle"><img src="docs/screenshots/dracula.png" alt="Dracula skin" width="240"></td>
    <td align="center" valign="middle"><img src="docs/screenshots/skeleton.png" alt="Skeleton skin" width="240"></td>
    <td align="center" valign="middle"><img src="docs/screenshots/frankenstein.png" alt="Frankenstein skin" width="240"></td>
  </tr>
  <tr>
    <td align="center" valign="middle"><img src="docs/screenshots/dracula-mini.png" alt="Dracula mini bat" width="150"></td>
    <td align="center" valign="middle"><img src="docs/screenshots/skeleton-mini.png" alt="Skeleton mini skull" width="150"></td>
    <td align="center" valign="middle"><img src="docs/screenshots/frankenstein-mini.png" alt="Frankenstein mini heart" width="150"></td>
  </tr>
</table>

## What Is This?

Skinwalker is an Electron desktop media player where **the skin is a living Halloween monster**. Every body part is a working control:

- 🌀 **Cape / jaw / skull** → Audio visualizer (varies by skin; see `docs/README.md` for the per-skin anatomy table)
- 🩸 **Blood line** → Seek bar (Dracula paints the line from the plate artwork, with six animated drops)
- ❤️ **Medallion / pendant / eye** → Play/pause (Dracula / Skeleton / Frankenstein)
- 🦴 **Hands / bones / bolts** → Previous/Next track
- 🧛 **Monster body** → Window chrome (frameless, transparent)

## Features

- **3 Monster Skins:** Dracula (flagship), Skeleton, Frankenstein. Each carries a "Change skin" control (Dracula's hover tool row, Skeleton's right bone icons, Frankenstein's brass skin pin), so you can cycle through all three; the order wraps back to Dracula. The app reopens on the last skin used.
- **Audio:** playback through the Web Audio API. "Open folder" loads every audio file in a folder and its subfolders, sorted by name, and replaces the playlist; durations are read from file headers. The three bundled WAV demo tracks were synthesized offline by `npm run generate-tracks`.
- **Taskbar controls (Windows):** hovering the taskbar icon shows previous, play/pause and next buttons on the preview.
- **Real-Time Visualizer:** Driven by Web Audio API AnalyserNode
- **Seek sounds:** scrubbing Dracula's blood line plays a short whisper (reversed when dragging backward); scrubbing the Skeleton's seek plays a bone crunch.
- **Animated blood drops:** Dracula's blood line has six painted drops that stretch, snap and fall (CSS animation).
- **Shaped Window:** the window is clipped to the monster silhouette with `setShape` (code path runs on Windows and Linux, skipped on macOS). Verified on Windows; Linux is UNVERIFIED.
- **Bundled Tracks:** 6 demo tracks: 3 synthesized WAVs and 3 Kevin MacLeod MP3s (CC BY 4.0)

## Quick Start

If `npm run dev` fails with "Electron uninstall", the Electron binary was not downloaded. Run `node node_modules/electron/install.js` once, then `npm run dev` again. The dev server listens on port 5500 (set in `electron.vite.config.ts`) because Vite's default 5173 can fall inside a Windows reserved port range.


```bash
# Install dependencies
npm install

# Development mode (hot reload)
npm run dev

# Build for production
npm run build

# Package the Windows installer
npm run package

# Package the portable exe (after npm run build)
npx electron-builder --win portable
```

## Project Structure

```
skinwalker/
├── .kiro/              # Kiro workflows, steering, hooks, specs
├── docs/               # Project documentation
├── public/tracks/      # Bundled demo audio files
├── reference/          # Design references (gitignored)
├── resources/          # App icons and native assets
├── scripts/            # Build and utility scripts
├── src/
│   ├── main/          # Electron main process
│   ├── preload/       # IPC bridge (contextBridge)
│   └── renderer/      # UI, player, audio engine, skins
└── out/               # Build output (gitignored)
```

## Tech Stack

- **Electron 45.6.1** — Desktop app framework
- **TypeScript 7.0.2** — Type-safe development
- **Vite 8** (via electron-vite 6.0) — Fast builds and HMR
- **Web Audio API** — Audio playback and visualizer
- **Vanilla DOM** — No UI framework, pure TypeScript + CSS

## Documentation

- **[AGENTS.md](docs/AGENTS.md)** — Project history, decisions, lessons learned
- **[.kiro/specs/](/.kiro/specs/)** — Feature specifications
- **[.kiro/steering/](/.kiro/steering/)** — Development guides and conventions

## Kiroween 2026

This is a **Costume Contest** entry for Kiroween 2026, developed with Kiro as part of a mixed-tooling workflow — see **Kiro Usage** below for the honest breakdown.

- **Devpost:** [devpost.com/software/skinwalker](https://devpost.com/software/skinwalker)
- **Category:** Costume Contest (spooky UI where every element does functional work)
- **Deadline:** Friday, December 4, 2026, 2:00 PM PT
- **Requirements:** new project, MIT license, `.kiro/` folder committed

### Kiro Usage

- ✅ Specs in `.kiro/specs/` (23) give each feature its requirements, tasks and acceptance checks; `.kiro/INDEX.md` lists which came before their code
- ✅ Steering files in `.kiro/steering/` guide CSS, audio, and Electron conventions across the project
- ✅ Hooks in `.kiro/hooks/` automate TypeScript checks, spec-first reminders, and security/privacy checks
- ✅ A workflow in `.kiro/workflows/` structures new-skin feature development
- ✅ Kiro IDE for nearly all of the work; Kiro Web for a few long tasks that ran overnight in the cloud
- Disclosure: the core player and skin system were built with mixed tooling, with Kiro steering and hooks in the loop. Spec-driven development applies where specs exist, and newer feature work is done spec-first in Kiro. The `/.kiro` contents are the real working files, not a retroactive trail.

## License

MIT — See [LICENSE](LICENSE) file for details.

## Credits

- **Seek sound samples:** ["strange whispers"](https://pixabay.com/sound-effects/horror-strange-whispers-415245) by u_5hx6qi66bg (`src/renderer/assets/dracula-seek-whisper.webm`, re-encoded to Opus) and ["Bones_crunch_human_bone_4"](https://pixabay.com/sound-effects/horror-bones-crunch-human-bone-4-60367/) by Bonniefan2004 (Freesound), via freesound_community (`src/renderer/assets/skeleton-seek-crack.mp3`) — both from Pixabay under the Pixabay Content License.
- **Demo Music:** "Baba Yaga", "Darkling" and "Thief in the Night" by Kevin MacLeod (incompetech.com), licensed under CC BY 4.0
- **Font:** Pirata One by Rodrigo Fuenzalida and Nicolas Massi, SIL Open Font License 1.1 (licence: `src/renderer/assets/fonts/OFL.txt`)
- **Character art:** AI-generated and refined through many edits across several AI image services, then cut to alpha and layered for the app.
- **Demo track synthesis:** `scripts/generate-demo-tracks.js`, written for this project.
- **Built With:** Kiro (steering, hooks, workflow, and spec-guided feature work) alongside other development tools
