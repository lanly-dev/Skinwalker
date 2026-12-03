# Skinwalker

> A media player where the skin is a living Halloween monster.

Kiroween 2026 — **Costume Contest** entry.

Every body part is meant to do real work. The table below lists the anatomy-to-control mapping per skin, taken from the skin source files.

---

## Skins

| Monster | Status | Anatomy |
|---------|--------|---------|
| 🧛 Dracula | flagship | medallion → play/pause · cape → visualizer · blood line → seek · jeweled minus/plus → volume · crossed hands → prev/next · tool row (on hover) → close / minimize / open folder / change skin / mini bat |
| ⚡ Frankenstein | functional | forehead EQ → visualizer · left eye → cursor-tracking readout · right eye → play/pause · MK-style mouth mask → playlist monitor · neck bolts → prev/next · stitched scar → seek · gold watch → volume, tap or ϟ → mute · brass jacket pins → open folder / close / minimize / mini / change skin |
| 💀 Skeleton | functional | pendant → play/pause · jaw → visualizer · bone board → playlist · blood line → seek · left bone arm → volume, speaker → mute · bone plaques → prev/next · right bone icons → mini / change skin / open folder / minimize / close · mini card → 620×622 face, play / restore / close, mouth EQ |

---

## Stack

- **Electron 45** — frameless, transparent window (the monster IS the chrome)
- **electron-vite** — Vite HMR for main + preload + renderer
- **TypeScript** — strict, no UI framework
- **Web Audio API** — real `AnalyserNode` drives the visualizer; no fake animation loops

---

## Getting started

```bash
npm install
npm run dev        # Electron app with HMR
```

### Build

```bash
npm run build      # compile to out/
npm run package    # electron-builder installer → dist/
```

### Typecheck

```bash
npm run typecheck
```

---

## Project layout

```
src/
├── main/           # Electron main process (window, IPC, file dialog)
├── preload/        # Context bridge → window.skinwalker API
└── renderer/       # All UI
    ├── audio/      # AudioEngine (Web Audio API wrapper)
    ├── player/     # Player state + playlist logic
    └── skins/      # Skin interface + one file per monster
        └── index.ts  ← register new skins here
public/
└── tracks/         # Bundled royalty-free demo tracks (add .mp3 files here)
resources/          # App icon and native assets
.kiro/              # Kiro specs, steering, hooks, workflows, docs
```

---

## Demo tracks

Six demo tracks are included in `public/tracks/`:

**Synthetic (procedurally generated):**
- **Nocturne In Blood** (54s, WAV) — dark ambient drone, synthesized by `scripts/generate-demo-tracks.js`
- **Coffin Dream** (58s, WAV) — eerie atmospheric soundscape
- **Widow's Kiss** (51s, WAV) — haunting ambient composition

**Royalty-free music (Incompetech, CC BY 4.0):**
- **Baba Yaga** (MP3) — dark orchestral theme
- **Darkling** (MP3) — eerie ambient
- **Thief in the Night** (MP3) — suspenseful atmospheric

Regenerate synthetic tracks: `npm run generate-tracks`

See `public/tracks/README.md` for sources, attribution, and technical details.

---

## Adding a new skin

1. Create `src/renderer/skins/YourMonsterSkin.ts` implementing the `Skin` interface.
2. Map every monster body part to a real player control — no pure decoration.
3. Register it in `src/renderer/skins/index.ts`.

---

## License

MIT — see [LICENSE](LICENSE).

---

*Built with [Kiro](https://kiro.dev) for [Kiroween 2026](https://kiro.dev/kiroween).*
