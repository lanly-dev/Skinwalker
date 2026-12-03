# Devpost Description (draft)

**Category:** Costume Contest
**Bonus prizes to claim:** Bonus Blog, Social Blitz. Best Demo needs nothing extra.
[MAINTAINER: confirm. Best Student, Startup, Ghost of Kiroween Past and Kiro Crew only if their conditions are true.]
**Repo:** https://github.com/lanly-dev/Skinwalker (MIT)
**App URL:** https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0 (Windows installer and portable exe; from source: `npm install && npm run dev`)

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
No pre-existing code or work. Everything was created during the Kiroween submission period.
- Art: the Dracula, Frankenstein and Skeleton art was AI-generated and refined through numerous edits across several AI image services. A separate AI agent was used during the contest to build a throwaway web prototype for generating and laying out that art. Its code was not carried over; the Electron app, audio engine, player and all three skins were written in Kiro. The plates were then edited for the app: backdrops cut to alpha, baked-in buttons painted out, parts separated into control layers.
- Demo video: the story scenes and the narration voice are AI-generated. Every shot of the app is a real screen recording.
- Music: "Baba Yaga", "Darkling", "Thief in the Night" by Kevin MacLeod (incompetech.com), CC BY 4.0.
- Sound effects: "strange whispers" by u_5hx6qi66bg and "Bones_crunch_human_bone_4" by Bonniefan2004 (via freesound_community), from Pixabay under the Pixabay Content License.
- Font: Pirata One by Rodrigo Fuenzalida and Nicolas Massi, SIL Open Font License 1.1.
- Specs: most were written after the code they describe. See `.kiro/INDEX.md`.
### Install
Windows: from https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0 download `skinwalker.Setup.0.1.0.exe` (installer) or `skinwalker-portable-0.1.0.exe` (no install). Both are unsigned, so SmartScreen may warn: click More info, then Run anyway. From source: `npm install`, then `npm run dev`.