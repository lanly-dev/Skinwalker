# Devpost Submission (paste-ready)

Every Devpost field, in form order. Copy the text inside each block. Keep this file as the backup: if Devpost loses a field, paste it again from here.

Remaining `[YOU: ...]` markers are yours to write in your own words or delete before submitting.

---

## 1. Project overview

**Project name:** SkinWalker

**Elevator pitch** (171 characters, max 200):

```
Our Kiroween costume: a Windows Media Player dressed as Dracula, Frankenstein and a Skeleton, where every spooky part works. Medallion plays, blood line seeks, bones skip.
```

Alternative (170 characters):

```
A Costume Contest entry where the costume is the interface: a Windows Media Player wears Dracula, Frankenstein and a Skeleton, and every spooky part is a working control.
```

---

## 2. Project details

### About the project (Project Story)

Devpost strips HTML, so the centered icon is a wide transparent banner image.

```markdown
![Skinwalker icon](https://raw.githubusercontent.com/lanly-dev/Skinwalker/main/docs/submission/assets/icon-banner.png)

**Skinwalker: the media player that wears monsters.**

## Inspiration
Windows Media Player skins: the era when a music player could be a strange shaped thing on your desktop instead of a gray rectangle. Kiroween's Costume Contest asks for a haunting interface where the spooky parts do real work, so the idea followed: the skin is a monster, and its body is the player. Every fang, bolt and bone has a job. The app icon says it in one picture: a monster that has grabbed the play button and isn't giving it back.

## What it does
Skinwalker is a Windows music player with three monster skins. The window has no frame and is cut to the monster's silhouette, so your desktop shows through everywhere the monster isn't.

- **Dracula:** press the medallion at his throat to play, drag the painted blood line to seek (six blood drops stretch and fall from it), tap the crossed hands for previous/next. The cape is a live spectrum visualizer.
- **Frankenstein:** his right eye plays and pauses, his neck bolts skip tracks, the stitched scar seeks, and the gold watch sets volume. The playlist scrolls on a green monitor inside his mouth mask.
- **Skeleton:** the pendant plays and pauses, the jaw dances to the beat, the bone board holds the playlist, and bone plaques skip tracks.

Change skins mid-song and the music never stops; it just changes bodies. Every skin also has a mini version (Dracula shrinks to a bat). Open a folder to play everything in it, subfolders included. The app remembers your last skin, and hovering its taskbar icon gives you previous, play/pause and next buttons. Six demo tracks are bundled, so it plays the moment it opens.

## How we built it
- **Stack:** Electron, electron-vite and TypeScript with vanilla DOM and CSS, no UI framework. Audio runs on the Web Audio API, and the visualizers read a real `AnalyserNode`, not a canned animation.
- **Art:** each skin is one character painting. I cut the backdrop out to a real alpha channel, painted the baked-in buttons out of it, and placed live controls exactly over the painted anatomy. The OS window is then shaped from that same alpha mask, so clicks outside the monster fall through to the desktop.
- **Kiro:** Kiro wrote the app, almost entirely in the **Kiro IDE**. I used **Kiro Web** for a few long tasks: it runs in the cloud, so work kept going overnight without my machine staying on.
  - **Specs** (`.kiro/specs/`, 23 of them) define each feature's requirements, tasks and acceptance checks.
  - **Steering files** (`.kiro/steering/`) hold the project rules: scope, the controls every skin must have, and CSS, audio and Electron conventions.
  - **Agent hooks** (`.kiro/hooks/`) remind Kiro of the rules at session start, run the typecheck on save, and scan for secrets and absolute paths before every commit.
  - **A workflow** (`.kiro/workflows/`) covers adding a new skin.
  - **Project memory:** `docs/AGENTS.md` is the log of decisions and lessons Kiro reads first each session.
  - [YOU: one moment where Kiro changed how you worked.]

## Challenges we ran into
- **Dragging a shaped window:** the silhouette stayed put while the art slid out of it. The fix lifts the window shape for the length of the drag and puts it back when you let go.
- **High-DPI growth:** moving the window on a 150% display made it grow a few pixels on every drag. Pinning the size with `setBounds` followed by `setSize` stopped it.
- **The mini bat came out in stripes:** its outline was measured at the full-size window and applied after the window had shrunk, so the wide wing rows were thrown away. The outline now records the size it was measured at and is scaled to fit.
- **The bat lost its head:** the backdrop cut-out flooded through a gap and erased the face, which is nearly as dark as the background. I rebuilt it from the original art with the gaps sealed.
- **Hands that clicked on empty robe:** a rectangle around a diagonal hand is mostly cloth. The buttons are now clipped to the hand's own outline.
- **Taskbar buttons that never showed:** every call reported success. It turned out the first call happened before the window was visible, and Windows silently dropped it.

## Accomplishments that we're proud of
- There are no fake controls: every painted part you can see does something.
- The song keeps playing through a change of body.
- Dracula's seek bar is the painting's own blood line, re-cut from the art.
- The whole build is in `.kiro/`, along with an honest index of what had a spec and what didn't.
- [YOU: the moment or detail you're proudest of.]

## What we learned
- If the art can carry its own alpha channel, use it. A traced outline always looks worse.
- Match the approved reference's proportions, not just its parts list. A from-scratch redraw looked flat next to the painted art.
- Writing lessons into `docs/AGENTS.md` meant Kiro stopped repeating mistakes between sessions.
- [YOU: what spec-driven work with Kiro taught you compared with vibe coding.]

## What's next for SkinWalker
- A "make your own monster" guide, so anyone can add a skin: one TypeScript module plus its art.
- More monsters.
- In-character messages, for example Dracula telling you the coffin is empty when you open a folder with no music.
- macOS and Linux builds. Today it's built and tested on Windows only.

## Try it
Download the Windows installer or the portable exe from the [v0.1.0 release](https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0). They're unsigned, so if SmartScreen appears, click **More info**, then **Run anyway**. The source is at [github.com/lanly-dev/Skinwalker](https://github.com/lanly-dev/Skinwalker) under the MIT license.

## Credits
- Art: AI-generated and refined through numerous edits across several AI image services, then cut and layered for the app. A separate AI agent built a throwaway web prototype during the contest for generating and laying out the art; the app itself was written in Kiro.
- Music: "Baba Yaga", "Darkling" and "Thief in the Night" by Kevin MacLeod (incompetech.com), CC BY 4.0.
- Sound effects: "strange whispers" by u_5hx6qi66bg and "Bones_crunch_human_bone_4" by Bonniefan2004 (via freesound_community), from Pixabay under the Pixabay Content License.
- Font: Pirata One by Rodrigo Fuenzalida and Nicolas Massi, SIL Open Font License 1.1.
- Thanks to the Kiro team for the extra credits that kept the monsters alive to the finish.
```

### Built with (5 tags)

```
kiro, electron, typescript, web-audio-api, css3
```

### "Try it out" links

```
https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0
https://github.com/lanly-dev/Skinwalker
```

### Image gallery

Screenshots in `docs/screenshots/`: `dracula.png`, `skeleton.png`, `frankenstein.png` and the three `-mini.png` files. Skeleton is 3:2 already; the portrait skins get side bars on Devpost.

### Demo video URL

```
[YOU: YouTube link, set to Public]
```

---

## 3. Additional info

### Category

Costume Contest

### Bonus prizes

Bonus Blog, Social Blitz. Best Demo needs nothing extra. Do not claim Best Student; claim Startup, Ghost of Kiroween Past or Kiro Crew only if their conditions are true.

- **Blog post URL:** [YOU: Builder Center article (or dev.to/Medium) URL]
- **Social post URL:** [YOU: post that starts with `#KiroweenHackathon26`]

### Testing instructions or credentials

```
No account, login or API key is needed. Everything runs locally.

1. On Windows 10/11 (x64), go to https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0 and download skinwalker.Setup.0.1.0.exe (installer) or skinwalker-portable-0.1.0.exe (runs without installing). Both are unsigned, so if SmartScreen appears, click More info, then Run anyway.
2. The app opens on Dracula with six demo tracks. Press the medallion at his throat to play, drag the blood line to seek, and click the crossed hands for previous/next.
3. Hover the top of the window to show Dracula's tool row: close, minimize, open folder, change skin, mini bat. "Change skin" cycles Dracula, Skeleton, Frankenstein, and the song keeps playing.
4. Optional: "Open folder" plays every audio file in a folder and its subfolders. Hover the taskbar icon for previous/play/next buttons.

From source: npm install, then npm run dev (needs Node.js).
```

### How the project meets the main technology requirement (Kiro)

```
Skinwalker was built with Kiro, almost entirely in the Kiro IDE, with a little Kiro Web for long tasks that ran overnight in the cloud. Kiro wrote the app's code: the Electron main process, the preload bridge, the Web Audio engine, the player logic and all three monster skins. Other tools were used only to prepare art assets. The evidence is in the public repo:

- Specs: 23 files in .kiro/specs/, each with requirements, tasks and acceptance checks. Recent features started from a spec before any code, for example remember-last-skin.md, shared-seek-scrub.md and taskbar-thumbnail-controls.md. Early specs were written after the code they describe; .kiro/INDEX.md says honestly which specs came first.
- Steering: 8 files in .kiro/steering/. They hold the project scope and standing rules, the controls every skin must have, and CSS, audio and Electron conventions. Kiro applies them automatically, so every skin keeps the same required controls.
- Agent hooks: 3 hooks in .kiro/hooks/. One reminds Kiro of the rules at session start, one runs the TypeScript typecheck on every save, and one scans for secrets, absolute paths and personal info whenever a commit or push is mentioned.
- Workflow: .kiro/workflows/new-skin-feature.workflow.json covers adding a new skin.
- Project memory: docs/AGENTS.md is the decisions-and-lessons log Kiro reads at the start of every session.

Example: for the Windows taskbar buttons, Kiro wrote the spec, implemented the feature, then debugged why the buttons didn't appear. It built small test windows to rule out the transparent frame and the shaped outline, found that the buttons were being set before the window was visible, fixed that, and recorded the lesson in docs/AGENTS.md.
```

### Pre-existing code or work

```
No pre-existing code or work. Everything was created during the Kiroween submission period.

Outside tools used during the contest:
- Art: the Dracula, Frankenstein and Skeleton art was AI-generated and refined through numerous edits across several AI image services. A separate AI agent was used to build a throwaway web prototype for generating and laying out that art. Its code was not carried over. The Electron app, audio engine, player and all three skins were written in Kiro.
- The plates were then edited for the app: backdrops cut to alpha, baked-in buttons painted out, and parts separated into control layers.
- Demo video: the story scenes and the narration voice are AI-generated.

Third-party assets (licensed, credited in README.md):
- Music: "Baba Yaga", "Darkling", "Thief in the Night" by Kevin MacLeod (incompetech.com), CC BY 4.0.
- Sound effects: "strange whispers" by u_5hx6qi66bg and "Bones_crunch_human_bone_4" by Bonniefan2004 (via freesound_community), from Pixabay under the Pixabay Content License.
- Font: Pirata One by Rodrigo Fuenzalida and Nicolas Massi, SIL Open Font License 1.1.
```

Check before submitting: keep "Its code was not carried over" only if it is true. If the demo video's app shots are animated from the artwork rather than recorded from the running app, say so here too (and see the risk noted in `docs/submission/demo-script.md`).

---

## GitHub About box (repo settings, not Devpost)

- **Description:** A Windows music player that wears monsters: Dracula, Frankenstein and a Skeleton, where every body part is a control. Built with Kiro for the Kiroween 2026 hackathon.
- **Website:** https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0
- **Topics:** kiro kiroween kiroween-2026 hackathon halloween music-player media-player skins electron typescript web-audio-api audio-visualizer desktop-app windows open-source
