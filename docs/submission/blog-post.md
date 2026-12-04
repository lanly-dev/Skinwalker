# I built a music player that wears monsters (with Kiro)

*This post was written as part of the Kiroween 2026 hackathon.*

![Skinwalker icon](https://raw.githubusercontent.com/lanly-dev/Skinwalker/main/docs/submission/assets/icon-banner.png)

Remember Windows Media Player skins? The ones that turned your music player into a strange shaped thing floating on the desktop instead of a gray rectangle? For Kiroween's Costume Contest I wanted to bring that back, with one rule: the skin is a monster, and its body *is* the player. No decoration pasted onto a normal UI. Every fang, bolt and bone has a job.

The result is **Skinwalker**, a Windows music player with three monster skins.

[YOU: add a screenshot or GIF of Dracula playing here.]

## The monsters

- **Dracula** is the flagship. Press the medallion at his throat to play. Drag the blood line painted across his robe to seek, while six blood drops stretch and fall from it. His crossed hands are previous/next, and his cape is a live spectrum visualizer.
- **Frankenstein** plays and pauses with his right eye (the left one follows your cursor). His neck bolts skip tracks, the stitched scar seeks, and the gold watch in his fist sets the volume. The playlist scrolls on a little green monitor inside his mouth mask.
- **Skeleton** uses its pendant as play/pause, its jaw dances to the beat, and the playlist lives on a bone board.

You can change skins mid-song and the music doesn't stop. It just changes bodies. Every skin also has a mini mode; Dracula shrinks into a bat.

## How it's built

It's Electron, electron-vite and TypeScript with plain DOM and CSS, no UI framework. Audio runs through the Web Audio API, and the visualizers read a real `AnalyserNode`, so what you see is the actual signal, not a looping animation.

The part that makes it feel like a costume and not a web page is the window. It has no frame, and it's cut to the monster's outline:

1. Each skin is a single character painting. The backdrop is cut out so the image carries a real alpha channel.
2. Baked-in buttons are painted out of the art, and live controls are placed exactly over the painted anatomy.
3. At startup the app scans that same alpha channel into a list of rectangles and hands them to Electron's `setShape()`. Outside the monster, nothing is drawn and clicks fall straight through to your desktop.

## Building it with Kiro

Kiro wrote the app. I worked almost entirely in the Kiro IDE, and that's where most of the back-and-forth happened: me saying "this hand glow looks pasted on" and Kiro working out why and fixing it.

What made it work about three weeks of sessions was the stuff in the `.kiro/` folder:

- **Steering files** hold the rules that never change: what's in scope (no streaming, no accounts), the controls every skin must have, and conventions for CSS, audio and Electron. I didn't have to repeat "every skin needs a minimize button" every time.
- **Specs** for each feature: requirements, tasks and acceptance checks, written before the code for the later features. There are 23 now. I'll be honest that the earliest ones were written after the code they describe; the repo's `.kiro/INDEX.md` says which is which.
- **Hooks** run automatically: one reminds Kiro of the project rules at the start of every session, one typechecks on every save, and one scans for secrets, absolute paths and personal info whenever a commit comes up. That last one matters on a public repo.
- **`docs/AGENTS.md`**, a decisions-and-lessons log that Kiro reads first every session. Every hard-won fix went in there, so the same mistake didn't come back a week later.

I also used **Kiro Web** for a few long tasks. It runs in the cloud, so I could leave work going overnight without keeping my own machine on.

[YOU: one moment where Kiro changed how you worked, in your own words.]

## The bugs that fought back

A shaped, transparent window turns out to be full of surprises:

- **The art slid out of its own outline.** Dragging the window moved the painting a frame before the outline caught up, so the monster looked like it was peeling off. The fix drops the outline for the length of the drag and puts it back when you let go.
- **The window grew every time you moved it.** On a 150% display, each drag added a pixel or two, and since the art is sized to the window, the monster slowly got bigger. Pinning the size with `setBounds` and then calling `setSize` again finally held it.
- **The mini bat came out in stripes.** Its outline was measured at the full-size window but applied after the window shrank, so the wide wing rows were thrown away and only the head and tail survived. The outline now remembers the size it was measured at and is scaled to fit.
- **The bat lost its head.** The backdrop cut-out flooded in through a gap and erased the face, which is almost as dark as the background. It had to be rebuilt from the original art with the gaps sealed.
- **Buttons that said yes and did nothing.** Near the end I added previous/play/next buttons to the Windows taskbar preview. Every call returned success, and no buttons appeared. Kiro built a few tiny test windows to narrow it down: a plain one, a transparent one, a shaped one. They *all* showed buttons. The real cause was timing: the app set the buttons before its window was visible, Windows quietly dropped them, and every later call only "updated" buttons that never existed. One guard fixed it, and the lesson went straight into `AGENTS.md`.

## What I learned

- If the art can carry its own alpha channel, use it. Every traced outline I tried looked worse.
- Match the reference you love, not just its parts list. A from-scratch redraw of Dracula had all the right pieces and still looked flat next to the painted version.
- Writing lessons down where the agent reads them every session is the cheapest improvement I made.
- [YOU: what spec-driven work taught you compared with just chatting.]

## Try it

Skinwalker is free and open source under the MIT license. Windows installer: [v0.1.0 release](https://github.com/lanly-dev/Skinwalker/releases/tag/v0.1.0). Code, specs, steering and hooks: [github.com/lanly-dev/Skinwalker](https://github.com/lanly-dev/Skinwalker). Devpost entry: [devpost.com/software/skinwalker](https://devpost.com/software/skinwalker).
