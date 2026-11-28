# AGENTS.md — Skinwalker

Kiroween 2026 entry — **Costume Contest**. Read this file first in every session on this project.

## Status
- Name **Skinwalker** — CONFIRMED 2026-11-08. (Proposed 2026-11-06; collision check run 2026-11-06 — CLEAR: no repo by that name in the `lanly-dev` namespace (66 repos checked) and no media player by that name found. Watch-outs noted and accepted: the word is used elsewhere, including horror games / Skinwalker Ranch, and it is a Navajo figure with a taboo around casual use. Trademark registers and domain availability were not checked.)
- Repo `lanly-dev/skinwalker` — **PUBLIC** (required for Kiroween submission). Electron app built in Kiro; first commit + Electron migration landed 2026-11-08.
- Deadline for the whole hackathon: **Fri Dec 4, 2026, 2:00 PM PT**. Credit request (shared 4,000-credit pool, one code per entrant) due **Dec 1, 12:00 PM PT**.

## What this is
A media player where the skin is a living Halloween monster. Media player skins (Winamp / Windows Media Player era) are the interface: swapping skins swaps monsters, and the monster's body parts are the working controls — the skin enhances function, which is exactly what Costume Contest judges score.

## Category fit
Costume Contest: a haunting UI that is polished/unforgettable AND where the spooky elements do functional work. Every monster element must be a control or a readout, never decoration pasted on a normal player.

## Hard rules (Kiroween)
- New project, built during the window, core implementation built by **Kiro, spec-first**: spec committed in `/.kiro` before implementation code.
- `/.kiro` at repo root (specs, steering, hooks), never gitignored. MIT license file visible at repo top.
- Other agents (Claude etc.) may plan, prototype throwaway code, write docs, and prep assets. They may not write the core app — that is Kiro's job, and the `/.kiro` history must honestly show it. Any carried-over code gets a one-line disclosure on Devpost.
- Kiro credit budget for this entry: **~900** of the shared 4,000. Explore elsewhere, execute in Kiro.
- **No absolute paths (standing rule, 2026-11-07).** Nothing that leaves this machine — code, comments, specs, docs, commit messages, READMEs, screenshots, Devpost text — may contain an absolute local path (no `/home/<user>/...`, no `~/workspace/...`, no `C:\Users\...`). Reference files by repo-relative path only (e.g. `src/renderer/main.ts`, `/.kiro/specs/...`). The local directory layout is private and must never leak into the public repo or the submission.

## Kiroween 2026 — official compliance requirements (extracted from Devpost, 2026-11-11)

Sources: the hackathon overview, the Official Rules, and the Resources tab at kiroween.devpost.com. If anything in this file conflicts with the Official Rules, the Official Rules win. Rules may be amended during the window — re-verify before submitting.

**Re-verified 2026-11-20** against the live Official Rules page (kiroween.devpost.com/rules): dates, repo requirements, submission package, judging criteria and bonus prize conditions match this section. One addition: the app URL field is satisfied by the public GitHub repo plus a built installer; no release is published yet (see docs/submission/AUDIT.md).

### Dates (all Pacific Time)
- **Submission Period: Oct 30, 2026, 9:00 AM – Fri Dec 4, 2026, 2:00 PM.** No extensions; late submissions are not accepted.
- **Judging Period: Dec 16, 2026 – Jan 29, 2027.** The project must remain available **free of charge and without any restriction** for judge testing until the Judging Period ends; failure to provide access when requested may result in disqualification.
- Winners announced on or around Feb 3, 2027.

### Eligibility / entry shape
- Teams of at most 3. An individual may make multiple submissions, but each must be **unique and substantially different** from the entrant's others (not reskins or splits) — determined at Sponsor/Devpost discretion.
- One **main category** per submission; bonus prizes may stack on it. A project can win **one Overall OR one Category prize, plus any number of Bonus prizes**.
- All submission materials must be in English, or include an English translation.

### Project requirements (hard)
- A **working software application built using Kiro** (IDE, CLI, Web, and/or Kiro Crew). *"Insufficient use of Kiro will result in disqualification at the Judges' sole discretion."*
- **New projects only** — built during the Submission Period. Frameworks, libraries, and starter templates are allowed; **any other pre-existing code or work incorporated into the project must be disclosed** in the submission.
- **Functionality:** the project must be capable of being successfully installed and run consistently on the platform it is intended for, and must function as depicted in the video and text description.
- Third-party SDKs, APIs, and data may be used only when the entrant is authorized and complies with their terms/licenses.
- The submission must be the entrant's original work, solely owned, and must not violate any third party's IP or other rights.

### Repository requirements (hard)
- **Public GitHub repo** (NOT GitLab or BitBucket) containing **all** source code, assets, and instructions required for the project to be functional.
- An **open-source license file**, detectable and visible at the top of the repo page (About section).
- **`/.kiro` directory at the root of the project**, showing usage of specs, hooks, and steering. **Do NOT add the `/.kiro` directory or sub-folders to `.gitignore`, as this could disqualify the submission.**
- **Skeleton Crew only — N/A for this entry (Costume Contest, single app):** the repo must contain **2 separate repo folders for the 2 separate applications** (a Skeleton Crew category requirement; it does not apply to Skinwalker).

### Submission package (all items required)
- The category selected, plus any bonus prizes being claimed.
- **URL to the working app.** Any login credentials judges need go in the Devpost submission form (private, shown to judges only).
- **Text description** explaining the features and functionality of the project.
- **Demo video:** under **3 minutes** (judges are not required to watch beyond 3), uploaded to **YouTube and public**, showing the project working **on the device it was built for**, with **no third-party trademarks, copyrighted music, or other copyrighted material** unless the entrant has permission.
- **A write-up on how Kiro was used**, covering as applicable: Kiro IDE vs CLI vs Web vs Crew (and how they differed); custom agents; agent hooks (which workflows were automated and how they helped); spec-driven development (how specs were structured, and how it compared to vibe coding); steering docs; MCP; property-based testing; Kiro powers.

### How judging works (compliance → score)
- **Stage 1 is pass/fail:** the project reasonably fits the theme and reasonably applies the required tools.
- Judging **may use expert panels, peer review, and/or automated AI-driven analysis** of submissions — write the repo and `/.kiro` so a machine reader finds the evidence (real specs mapped to features, steering, hooks).
- **Stage 2:** five equally weighted criteria, **10 points each** — Potential Impact / Technological Implementation (how thoroughly, skillfully, and variously Kiro was used) / Design / Innovation / Presentation.

### Bonus prizes (exact requirements)
- **Bonus Blog Prize** — 2,000 Kiro credits, 100 winners, awarded to the **100 highest-scoring** qualifying submissions: a **public blog post about Kiro and the project on a third-party blog platform**, published **during the Submission Period**, that **mentions it is part of the Kiroween 2026 hackathon**; post URL added to the submission form.
- **Social Blitz Prize** — 3-month Kiro Pro+, 5 winners: a post on any social platform **during the Submission Period** that **starts with `#KiroweenHackathon26`**, shares your favorite thing about Kiro and how it changed how you approach development; URL added to the submission form. The Kiro team judges content quality — **original thoughts vs AI writing**, insights/learnings, and asset quality.
- **Best Demo** — $1,000, no extra steps: highest Presentation score among submissions in the **top 10% of overall scores**.
- **Best Student Project** — **NOT eligible for this entrant** (every team member must be a student). Do not claim it.
- **Best Startup / Best Ghost of Kiroween Past / Best Kiro Crew App** — claim only if their specific conditions are genuinely met (startup founder + LinkedIn + startup website / registered for Kiroween 2025 and verified / a separate public Kiro Crew app repo on GitHub).

### Credits
- The 4,000 free Kiro credits are a **one-time grant, one per entrant** (already obtained for these entries; ID verification via Didit was required). Request deadline Dec 1, 2026, 12:00 PM PT; **codes must be redeemed by Dec 4, 2026**; **redeemed credits expire Dec 31, 2026, 11:59 PM PT**.

### Code-level reminders for any agent working in this repo
- Never gitignore `/.kiro`; commit specs, steering, and hooks as the real work happens — they are judging evidence.
- Disclose any pre-existing or incorporated code in the submission text; keep third-party assets licensed and attributed in the repo.
- No unlicensed copyrighted material (music, trademarks, assets) in the shipped app or the demo video.
- The app must install and run on its intended platform exactly as the video and description depict — no vaporware features.
- Keep the project free and unrestricted for judges through Jan 29, 2027.

## Stack — DECIDED 2026-11-08
- **Electron 33 at decision time, now 45.3.0 (see Recent Improvements) + electron-vite + TypeScript** (no UI framework — vanilla DOM + SVG).
- Renderer: Vite-bundled, strict TypeScript, Web Audio API (`AnalyserNode` for visualizer).
- Main process: frameless transparent window; IPC for drag, window controls, native file dialog.
- Preload: locked-down `contextBridge` — `window.skinwalker` API only.
- Build output: `out/` (gitignored). Packaged installers: `dist/` (gitignored).
- Key paths:
  - `src/main/index.ts` — Electron main process
  - `src/preload/index.ts` — context bridge
  - `src/renderer/` — all UI code (audio engine, player logic, skins)
  - `src/renderer/skins/index.ts` — skin registry (add new skins here)
  - `resources/` — app icon and other native assets
  - `public/tracks/` — bundled royalty-free demo tracks (added 2026-11-10; see Open decisions)

## Scope v1
- **Electron desktop app**; local audio files via native OS file picker + bundled royalty-free demo tracks.
- Core player: play / pause / seek / volume, playlist, next / prev.
- **Three monster skins** (Dracula flagship, Skeleton, Frankenstein; registry order in `src/renderer/skins/index.ts`) — the app boots `SKINS[0]` (Dracula). **Updated 2026-11-21:** Dracula's hover tool row has a "next skin" button (`Player.nextSkin()`, commit `4598551`) that cycles the registry. **Updated 2026-11-23:** Skeleton's bone plaque and Frankenstein's brass skin pin also cycle the registry, so every skin can reach the next one and the order wraps; `.kiro/specs/skin-required-controls.md` T4 and T5 closed with it (T3 closed 2026-11-24 with Frankenstein's minimize pin). **Updated 2026-11-23:** the app reopens on the last used skin (`src/renderer/lastSkin.ts`, `.kiro/specs/remember-last-skin.md`) and falls back to `SKINS[0]`.
- Per skin, functional anatomy: e.g. mouth or eyes as the live visualizer (Web Audio AnalyserNode), claw / tongue / vine as the seek bar, skin-themed play/pause and volume organs.
- One skin is the design flagship (Dracula) — polish it hardest; Frankenstein can be simpler but must be a fully functional skin, not a color swap.
- Frameless, transparent window — the monster body IS the window chrome. No OS titlebar.

## Non-goals (scope caps — do not cross without explicit approval)
- **No spectrogram / file-quality analysis.** That is SpectreGram, the sibling Resurrection entry. A simple live visualizer is fine; analysis features would blur the two entries and endanger the "substantially different" rule.
- No streaming-service logins, no accounts, no backend, no uploads.
- Demo and demo-video audio: royalty-free / own tracks only (copyrighted music in the video is a rules violation).
- No auto-updater, no in-app store, no telemetry.

## Acceptance checks (must all pass before "done")
- [ ] Load a track, play it — audio never interrupts.
- [ ] Every visible control in every skin actually works (seek, volume, playlist).
- [ ] Visualizer is driven by the real audio signal, not a fake animation loop.
- [ ] Frameless window drags, minimizes, maximizes, and closes correctly.
- [ ] Native file picker adds local tracks to playlist without restart.
- [ ] `npm run build` produces a working installer or portable binary.
- [ ] App runs from a clean install on Windows with no extra dependencies.

## Packaging checklist
- [ ] Packaged installer / portable binary (electron-builder), public repo + MIT license + `/.kiro`.
- [ ] Demo video < 3 min, public YouTube: play a track → close-up of the skin where the anatomy IS the control.
- [ ] Devpost text description + Kiro-usage write-up (specs vs vibe coding, hooks, steering used).
- [ ] Blog post about the build (Bonus Blog prize) + one social post starting with `#KiroweenHackathon26` (Social Blitz).

## Decisions
- **Name: Skinwalker — CONFIRMED 2026-11-08** (collision check CLEAR 2026-11-06, watch-outs accepted; see Status).
- **Stack: Electron 33 + electron-vite + TypeScript, vanilla DOM — DECIDED 2026-11-08.**
- **Flagship skin: Dracula — DECIDED 2026-11-08.** Anatomy map: eyes → play/pause, cape → visualizer, blood drip → seek, medallion → volume, fangs → prev/next.
- **All 3 skins confirmed — DECIDED 2026-11-08:** Dracula (flagship), Frankenstein, Skeleton. Werewolf and Swamp Thing removed.
- **Style revamp — 2026-11-08:** per-skin themes in `src/renderer/style.css` (presentation-only; no selector, class, or wiring changes — anatomy controls untouched). Started as a moonlit/ember werewolf theme; reworked the same day for the Dracula/Frankenstein/Swamp Thing lineup.
- **Inline SVG art + swap-state fix — 2026-11-09:** SVG anatomy on the existing class hooks in all 3 skins (Dracula: hairline, eyes, cape wings, fangs, medallion; Frankenstein: forehead stitches, eyes, bolts; Swamp Thing: tendrils, eyes, leaves). Also fixed two skin-swap bugs found in review: `Player.mountSkin` now re-fires `onTrackChange` after mount (title/highlight survive swaps), and volume is player-owned (`currentVolume`) so swaps no longer reset it to 80%.
- **Character-as-frame — 2026-11-09 (Lan's design call):** skins are full character silhouettes, never rectangular cards — the monster's body is the frame, and the frameless transparent window shows the desktop outside it. Reference renders live in the local sync's `design-refs/` (not committed).
- **Image frame + separated mechanism — 2026-11-09 (Lan's direction, supersedes the hand-drawn SVG silhouette for Dracula):** the approved artwork itself is the frame. A text-free edit of the reference ships as `src/renderer/assets/dracula-frame.webp`, clipped to the character outline via CSS `clip-path`; each painted element is a live overlay control — eyes = play/pause hotspot + playing glow, blood line = seek (transparent track, drip thumb), medallion = volume (drag / wheel / arrow keys; a gold orbit dot circles it to show the value), cape interior = live visualizer over a settling panel, fangs = prev/next hotspots, real title + playlist rendered over the art. Hotspot coordinates were verified by compositing the control boxes over the plate. Lesson earned the same day: match the approved reference's proportions, not just its ingredient list — a from-scratch SVG redraw read as "lame" next to the generated art.
- **Separated element layers — 2026-11-09:** the plate's eyes, medallion and fangs are now real transparent layers (`src/renderer/assets/dracula-*.png`, full-canvas so they stack pixel-exact), extracted by color segmentation (SAM was attempted first; the PyTorch download is proxy-blocked in the build sandbox, and for flat art the color masks are crisper anyway). The medallion is erased from the shipped plate (stretch-inpaint) so the extracted layer genuinely rotates with volume; eye layers pulse via CSS filter while playing; fang layers glow when their hotspot is hovered/pressed. Layers recombine over the cleaned plate pixel-identical to the original art (verified by composite).
- **True transparency — 2026-11-09:** the plate's baked-in dark backdrop survived the hand-traced CSS `clip-path` as a faint square around the character (Lan spotted it on Windows). Fix: the backdrop is flood-filled out of the plate itself (the gold trim is a closed boundary; backdrop = neutral grey connected to the image borders), so `dracula-frame.webp` now carries a real alpha channel and the `clip-path` is gone. Verified by compositing the plate on white and bright teal — clean character edge, no rectangle. Lesson: never approximate an outline with a polygon when the art can carry its own alpha.
- **Skin #4: Skeleton Trio — 2026-11-09 (Lan's pick, one skin with three skeletons):** three skeletons shoulder-to-shoulder as one frame; all six eye sockets (mint / cyan / violet) are one separated layer + one wide play/pause hotspot; the CENTER skeleton carries the jaw visualizer, ribcage seek and spine volume (same vertical mechanism as solo Skeleton); the raised outer hands at the top corners are prev/next. **Revised to BUSTS the same day (Lan: "no need the whole body"):** three big busts cropped at mid-torso — skulls and sockets much larger, seek across the center ribs, spine volume on the short vertebra stub below the ribs, playlist across the lower ribs. The full-body version exists only in git history (`ccd82196`). **Then revised to LANDSCAPE the same day (Lan's pick):** the Trio is a wide 16:9 plate and it is the first skin to own the window shape: `Skin.windowSize` (Trio declares 1024×576; every other skin defaults to portrait 480×720) is applied by `Player.mountSkin` through the `window:set-size` IPC (main unmaximizes, resizes, centers). **Final plate (Lan pointed at the portrait-bust art: "make this one in landscape"; hands removed on his call 2026-11-10):** the big-skulled bust trio recomposed wide with NO hands anywhere — the arms are single hanging bones at the far edges and those bones are prev/next. The seek line spans all three ribcages again (its CSS glow band is mask-clipped to the three cage columns so it never floats over the gaps), center skeleton carries jaw viz + spine volume, side skulls complete the play/pause row, playlist across the lower center ribs. The smaller holding-hands landscape plate and the first bust-landscape plate (waving hands) were both replaced. **Superseded the same evening (Lan: "it suppose similar to this, and below will have a board that holded by 2 hands"): the BOARD plate** — back to the tight overlapping trio (center skull high, side skulls low, no bodies), and below them a wide dark board held by two bony hands: the board's glowing top edge is the seek, the board face is the playlist (title on its top strip), the gripping hands are prev/next, and volume runs down the board's right edge (the vertical drag mechanism, ending at the baked dot). Pipeline note: the near-black board is backdrop-dark, so the flood fill protects its rectangle or it eats the board. Note: rib-gap pockets sealed by overlapping bodies stay as dark backing inside the cages — reads as shadow, accepted.
- **Push repair — 2026-11-10:** the no-hands Trio push was built on a stale local sync and briefly reverted the 2026-11-10/11 work in `style.css` / this file (web-parity Dracula, window shape, plate sizing). Repaired the same session by rebuilding both files on top of the live versions with only the Trio delta reapplied, and verified the remote diff. Lesson (again): re-sync and diff every pushed file against live main at push time, especially after time away from the repo.

- **All three skins image-frame — 2026-11-09:** Frankenstein and Skeleton got the full Dracula treatment — generated character art (text-free on the first pass this time), backdrop flood-filled to alpha, element layers separated by color segmentation. Frankenstein: forehead EQ = visualizer panel, eyes = play/pause (layers pulse), neck bolts = prev/next, chest scar = seek, brass dial in the hand = volume (dial erased from the plate via a palm-gradient fill and the layer rotates; two erase lessons — a horizontal-stretch inpaint smears when neighbours aren't uniform, and any erase zone must sit inside the flood-fill's protected region or the fill eats it). Skeleton: eye sockets = play/pause, jaw gap = visualizer, ribcage line = seek, spine = VERTICAL volume (drag up/down; a glow fill + dot travel the vertebrae), bony hands = prev/next; the gaps between its bones are genuinely see-through, and the baked seek line's stubs outside the ribcage were alpha-clipped. All hotspot geometry verified by compositing the CSS boxes over the plates; the dial rotation was verified ghost-free.

- **Dracula player mechanics — 2026-11-10 (web-version parity):** the Boba web build of the player is the behaviour reference for Dracula, and `DraculaSkin` now matches it: eye sockets bloom from real RMS energy (no fake CSS pulse), the seek paints on `input` and commits on `change` so scrubbing no longer restarts the buffer per pixel, a red `--progress` fill sits over the painted blood line with an animated drip curtain and a `00:00 / -00:00` readout, the cape draws a 48-bar crimson→violet spectrum with gold caps and attack/release smoothing, and playlist rows are `01. title • mm:ss` with durations probed per track. Fixed en route: `src/renderer/main.ts` pointed at nonexistent `demo-01..03.mp3`; the six bundled tracks are wired instead. `electron.vite.config.ts` now sets the renderer `publicDir` to the project `public/` — it had defaulted to `src/renderer/public`, so no bundled track was ever served in dev or copied into `out/renderer`. Local playback now goes through a new `audio:read` IPC (`window.skinwalker.readAudioFile`) because Chromium refuses `fetch()` on `file://`, which had made picked files unplayable. Verified in the dev-server renderer: play → position advances, seek to 50% → `00:27 / -00:26`, volume wheel → 85% + orbit dot turns, next → Coffin Dream still playing, console clean.

- **Dracula play control moved to the medallion — 2026-11-10 (web-version parity, Lan's correction):** in the Boba web build the medallion is `#play` and the eyes are `pointer-events: none` readouts, so the skin now matches: medallion = play/pause (pulses while playing), eyes = energy readout only (no hotspot), and volume moved to the speaker icons painted at each end of the blood line (click / wheel / arrow keys, a gold level bar under each icon). The old eyes-hotspot + medallion-as-volume mapping is retired.

- **Dracula plate replaced with the web build's artwork — 2026-11-10 (Lan's correction: "there are subtle different skin that use in web, could you check again?"):** the Boba web build renders a *different* Dracula — jeweled play-triangle medallion at the throat, plain slit eyes, empty maroon cape, baked title/blood-line/playlist. Its stage image was extracted from the reference copy of the web page (1024×1536 JPEG) and cut to alpha: the exact-neutral charcoal backdrop is flood-filled from the borders, then the near-black JPEG dust within 4px of that cut is removed so the dotted gold trim keeps a clean edge. Shipped as `src/renderer/assets/dracula-frame.webp`; the plate is full-bleed (`position: fixed`, `100vw`/`100vh`) because the window is 2:3 like the web stage. Live UI uses the web build's own percentages: eyes 16.3%, medallion 44%/29%, chest panel 27%/38%, blood line 27.2%/43.35%, cape spectrum 18%/49.5% (64×22%), fangs 72%, playlist 33%/81.4%. Baked panels are covered by live panels, exactly as in the web build, and the visualizer is the web's mirrored 48-bar spectrum (crimson→violet, gold caps). Volume has no web equivalent, so it lives on two speaker glyphs drawn at the blood line's ends, their glow showing the level. Lesson: the old `.dr-body` drop-shadow filter painted a halo around the new plate — a transparent plate must carry `filter: none`.

- **The skin drags the window — 2026-11-10 (superseded the same day by the pointer-driven drag in `src/renderer/skinDrag.ts` — native drag regions cannot follow a silhouette):** every skin surface is now `-webkit-app-region: drag` chrome, so the monster's body is literally the titlebar (the window is frameless anyway). Interactive elements opt back out with `no-drag` — buttons, inputs, lists and any `[role="button" | "slider" | "group"]` generically, and the portrait skins' anatomy controls also carry their own. The stripped titlebar region stays for the window buttons.

- **Aura behind the plate — 2026-11-10:** the web plate's alpha edge carries JPEG grit, so three layers sit behind it: a blurred dark copy (`blur(14px) brightness(.45) saturate(1.35)`) as the halo, a tighter `blur(2px)` copy as a fine contour, and the plate itself with a warm `drop-shadow` pair. The grit now reads as an intentional glow instead of a ragged cut. The layers are `pointer-events: none`, so the plate stays the drag surface.

- **Window shaped to the skin — 2026-11-10:** the OS window is no longer a plain rectangle on Windows/Linux. `src/renderer/windowShape.ts` loads the active skin's plate, builds a mask (painted alpha > 24 plus its blurred aura at > 8, so the glow is not sliced off), merges it into scanline rects and sends them over `window:set-shape` to `win.setShape()` — outside them nothing is drawn and the desktop receives the clicks. The skin drag moved from `-webkit-app-region` to a pointer handler in `src/renderer/skinDrag.ts` that hit-tests the same alpha, so the window only moves when you grab painted pixels. Falls back to a rectangular window on macOS, when `setShape` is unavailable, or with `SKINWALKER_SHAPE=0`.

- **Drag lifts the window shape — 2026-11-11:** with the OS region applied, moving the window through `window:drag` made the plate smear against its own outline (Lan: the silhouette stayed put while the art slid out of it). A native `-webkit-app-region` drag was tried as the smooth path and did not start at all on the shaped window, so the pointer drag in `src/renderer/skinDrag.ts` stays and instead lifts the region for the duration of the move: `clearShapeForDrag()` on pointerdown, `restoreShape()` on pointerup/cancel, and one `window:drag` per animation frame instead of one per pointer event. A plain transparent rectangle moves as one piece; the silhouette returns the moment the drag ends. The move also pins the window size for the duration of the drag (`window:drag-start` / `drag-end`), and re-applies it after every move (`setSize`): on a 150% display, measured in a scratch Electron window, `setPosition` grew the window 40px per drag and `setBounds` with a pinned size still managed 2px per drag, while `setBounds` + trailing `setSize` held 480×720 across drags (electron#9477, #40566). The plate is window-sized, so any of that growth scaled the whole monster up. Main still drops/re-applies the region on `will-move`/`moved` for native moves (the titlebar).

- **Plates size to the window, not to a filtered wrapper — 2026-11-11:** Frankenstein, Skeleton and Skeleton Trio rendered with a zero-height body after the image-frame pass. Cause: each skin's wrapper carries `filter: drop-shadow(...)`, and a filtered ancestor becomes the containing block for its positioned descendants — while the wrapper itself has no height (every child is absolute), so `.fr-body` / `.sk-body` / `.tr-body` with `inset: 0` resolved against a 0px-tall box. Dracula only escaped because its block sets `filter: none` and `position: fixed`. Fix: the wrappers stay `filter: none`, the drop-shadow moves onto the plate body, and all three bodies are `position: fixed; inset: 0; width: 100vw; height: 100vh`, which also overrides the stale card-era `width: min(440px, 96vw); margin: 0 auto`. Verified in the built renderer: 480×720 bodies for the portrait skins and 1024×576 for the Trio, every control inside its body, plate aspect equal to window aspect, and shape-mask coverage 72.6% / 75.3% / 63.5% / 68%.

- **Card-era CSS removed — 2026-11-11:** the pre-image-frame blocks (Dracula/Frankenstein/Skeleton cards, the inline-SVG art sheet, Dracula's SVG silhouette) were still in `style.css`, and several of their declarations still won on live elements — the image-frame blocks only override the properties they declare. Cleanup rule: find declarations the live rule lacks (title weight/glow, the divider under the artist, the mono time font, playlist borders and row layout, the 10px inset the fang hotspots were tuned against, the faint socket rim on `.dr-eye`), fold them into the live rule, then delete the block. 422 lines removed (1719 → 1338; 54.8 → 38.5 kB); `npm run build` passes and Dracula/Frankenstein render the same as their pre-cleanup captures. One deliberate drop: `.dr-eye`'s card-era 2px rim and inset shadow — invisible under `mix-blend-mode: screen`.

- **Lineup cut — 2026-11-11 (Lan's call):** Skeleton + Skeleton Trio removed (skin files, CSS blocks, plate assets), and the skin-switcher toggle is gone too — no mid-playback swapping. Dracula is the launch skin; Frankenstein stays registered but unreachable until a selector returns. Scope is two skins, no swap.

- **Skeleton re-cut on the updated web art (2026-11-23, the reference page changed):**
the Boba page now serves a new stage JPEG — same 1534x1025 frame, glow-rimmed bones, a horizontal
volume bar on the left arm, a five-icon row on the right arm — plus a separate 620x622 mini-card crop
and a 1774x887 icon sprite. `skeleton-frame.webp` is re-cut from that JPEG: corner-median backdrop
matte, holes filled, glow kept through an unpremultiplied 0.6px feather, panel rects forced opaque, and
the painted volume bar / blood line / teeth-line EQ and the demo playlist rows scrubbed to the local tone so
the live controls are the only ones visible. Live geometry is the page's own DOM: board 30.7%/8.3% 38.5x24 (opaque panel inset
to 31%/8.7% 37.7x23.2 so the painted rim survives), eyes 47.2%/52% at 38.4%, jaw 47.25%/50.2% 5.8x1.3
(24 bars, single cyan, white caps), pendant 47.6%/61.7% 5.5x7.6, volume 20%/57.3% 13.5x1.5 rotated 6
degrees with a `--level` fill, mute 16.14%/55.27%, title 34.8%/69.8% 30.4x6.4, artist 38%/76.55%
24x2.45, seek 34.8%/79.9% 30.7x2.2, times 34.5%/82.7% 31.5x2.2, prev/next 34.7%/56.2% at 85.4%, tools
65.2-80.8% at 54.2-56.6% (skull -> mini, half-mask -> change skin, coffin -> add files, bar -> minimize,
X -> close). The mini card crop is retargeted to background-size 667% / position 50% 43.5%: the old offset
framed the baked fifth playlist row ("TOMB OF THORNS") across the crown, so the skull now fills the window
with the board's bone edge as its top frame. The muted speaker gets a 1.5px minimum slash with a white-hot
rim, because the 0.16cqw hairline vanished at the 560px minimum window. The painted speaker is now a real control: it mutes to 0 and restores the level it was muted
from, with a neon slash while muted. Verified by measuring every live element against the page at
1534x1025 (all within 0.05%) and rendering the skin's own CSS over the new plate at that size; native
window behaviour was not exercised.

- **Skeleton tool row cleared (2026-11-23, same day, after Lan: "the button image look really bad"):** the five
right-arm tools are the supplied 1774x887 sprite's own crops as RGBA webp (`skeleton-tool-*.webp`, flood-fill matte
from the sprite's pure-black corners so dark interiors such as the coffin wood stay opaque, then unpremultiplied).
The previous crops had been written as opaque RGB, so each tool was a black tile on the bone strip. Buttons are now
4.35%x6.5% centred on the plate's painted row (66.8/70.7/75.1/79.0/83.6% centres), so the icons read at control
size. The painted row is gone from the plate: flood the strip interior out from its centre over non-bone pixels,
seal the cream-coloured painted icons as holes (flooding alone leaves them as islands), repaint with the strip's
owner per-row median shading and feather 2px — the bone rim, its highlight and the plate alpha are untouched.
A CSS shade element (`.sk-tools-bed`, two linear-gradient masks with `mask-composite: intersect`) was tried first
and removed: the composite rendered as a hard-edged slab in the app, so the art is cleaned instead of veiled.
Verified from a 1:1 capture of the running Electron window (1442x960 client at 1.5 DPI): five icons, no double
image, no rectangle, nothing clipped. Hover/focus states were not exercised.
**Row aligned (2026-11-24, Lan: "fix the 5 buttons alignment, and the speaker icon"):** the five equal 4.35%x6.5%
boxes (`object-fit: contain`) gave every icon a different rendered width and height (the wide bone bar was half the
height of the others) and their tops wandered (55.38/54.9/54.12/54.51/54.12%), so the row read as a clump. Each
button now takes its icon's own aspect at one common height (5.45%, the bar 3.38%), the gaps between the five are
equal (5.3px at a 960px window), and their centres sit on the painted strip's own axis — measured off the plate's
pill interior, it rises 4.7° to the right (centres 55.9/55.4/55.0/55.5/53.9% tops). The mute speaker is no longer
placed on a level line beside the volume channel: its centre rides the channel's 6° axis at the track's left end
(54.07% top, 3.5%x5.45%) and its glyph paths were redrawn a touch larger and rounder. Checked again from the same
1:1 capture: even gaps, one optical height, glyph centred on the tilt.

- **Skeleton returns — the web build's neon plate (2026-11-11, Lan's pick):**
the lineup cut is partly reversed: `SkeletonSkin` is back, rebuilt from the Boba
web build (`SKINWALKER PLAYER • v1.0 SKELETON`) instead of the old portrait bust.
The stage art was embedded as a base64 JPEG in the page; its near-black backdrop
(0,8,15) is flood-filled to alpha with a 2px fringe pass, and the plate ships as
`src/renderer/assets/skeleton-frame.webp` (1536×1024, 64% coverage; plate and the percentages in this
paragraph superseded 2026-11-23 — see the entry above). Every live
element keeps the web build's own stage percentages: bone board 30.5%/7.4%
39×17 (playlist), pendant 45.6%/58.3% (play/pause, breathes while playing), jaw
canvas 45.8%/43.7% 7.8×7.2 (20 mirrored bars, colour blocks of seven), seek
28.5%/80.4% 43.2×2.3, times 29%/82.6%, title block 30.1%/69.9% 40.5×10,
prev/next 29%/58% at 85.7%, vertical volume on the left bone 16.25%/43.7%
2.25×21.9, eye glows 45.3%/51.8% at 32.9%. The skin owns a 3:2 window
(960×640) — the first skin since the Trio to set `windowSize`. **Shape-mask check:** every live panel (board, title block, seek, times, pendant, volume, jaw) sits 100% inside the painted silhouette at the mask's half resolution, and the plate has no enclosed transparent pockets — the rib gaps are connected to the image border, so they stay click-through — which means `windowShape.ts` needed no change for this skin. Deliberate
call: the four painted icons on the right bone column get no hotspots (three
were dead "coming soon" stubs on the web) — painted detail, not controls. With
no switcher, `SKINS[0]` is what launches, so Skeleton boots first and Dracula
and Frankenstein stay registered behind it.

- **Dracula rebuilt on the updated web build (2026-11-11, Lan's new link):** the reference page
changed — a new 2:3 plate (velvet robe, crossed hands, baked speaker glyphs at the blood line's
ends), new stage percentages, a tool row revealed on hover and a mini bat player. The plate and
the bat were alpha-cut with a border-seeded flood fill; the robe reaches the bottom frame edge,
so the bottom border is excluded from the seeds — seeding it starts the fill inside the figure
and the robe dissolves into speckles. Live geometry is the web build's own: title 27%/43.5%
46×5.5, seek 27.2%/49.6% 45.6×5.2, medallion 44%/34.1% 12×7, spectrum zone 19%/55% 62×17,
hands 13%/57% at 72% 30×11, tracklist 36%/88% 28×5.7, eyes 42.5%/16.3% 5.8×1.8; all sizes run
in `cqw` so the UI scales with the window as it does on the web. New controls: the hover tool
row (close, minimize, add files, next skin, mini bat — the web's dead "change skin" stub is wired
to a real registry cycle instead, same rule as the Skeleton icons: no visible control is a no-op)
and the mini bat, which shrinks the window to 380×380 and
re-shapes the OS region to the bat; `window:set-size` now accepts an optional minimum size,
because main's portrait floor (380×560) would otherwise clamp the square bat. Volume keeps its
web-build position on the painted speakers (now jeweled minus/plus crops, 2026-11-22), with the value in the tooltip / aria-label after the level bar was removed on request. Dracula is
`SKINS[0]` again so the updated skin actually launches; there was still no switcher at that time (see the 2026-11-21 update in Scope v1). Tool
hover lights the ornament itself, never a button box: the 500% sprite is an opaque black tile, so
an outline, box-shadow or drop-shadow on the button paints its square — instead the icon
brightens in place and a screened, blurred copy of the same slice fades in behind it (black
screens to nothing), so only the icon's own gold haloes; keyboard focus adds a hairline ring on
top of that glow. The crossed hands follow the same rule: hover brightens the plate itself through
`dracula-hand-glow-left.webp` / `dracula-hand-glow-right.webp`, each hand's feathered silhouette
used as an alpha mask (not painted on top: a second gold hand read as a pasted layer, slightly off
the art). The copy is exactly the hotspot box, with the plate re-laid to stage size (31% × 3.2258 =
100%, 12% × 8.3333 = 100%), so the light is the painting's own pixels, in register by construction.
The hotspots were re-centred on the measured paint, nails included (left 15.0–44.0% × 72.3–83.0%,
right 54.2–83.1% × 74.5–83.1%): prev 14%/71.7%, next 53.2%/72.8%, both 31% × 12% — the old 13% /
57% boxes clipped the right hand's wrist and hovered empty robe. **The hit area is the hand, not
the box (2026-11-21):** a rectangle over a crossed, diagonal hand always keeps a band of robe —
10–15px a side at 480×720, roughly two thirds of the box — where hover lights the hand and a click
changes track from empty cloth. That dead band is what read as a mis-offset hotspot. The buttons
themselves carry `clip-path: polygon(...)`, traced from the same alpha mask (per-row extents,
dilated 2px): the hit shape is 36% / 33% of each box, and all four corners of the old rectangle now
report `.dr-stage` under `elementFromPoint`, so hover, cursor and click can only land on painted
hand. Hover does not travel through a `pointer-events: none` box (a pseudo-element hit reported
`auto` but left `:hover` false), so the button keeps its own events and the clip does the shaping;
a frame recorder in the harness saw `:hover` true and the glow reach 0.85 from a click on the
hand. The focus outline is clipped to the same silhouette, so keyboard focus shows as the hand at
full glow instead of a rectangle.
The two masks are cut per side; they are lit differently and are not mirrors.

**The folder tool adds files again (2026-11-21):** the tool-row coffin and the floating pill both
run `openLocalFiles`, and both looked like they only opened a folder. Two causes. First, the
title was built with a bare `decodeURIComponent(url.split('/').pop())` — a filename with a
literal `%` (`100%.mp3`) throws `URIError` there, so the whole selection was dropped after the
dialog closed and the playlist never changed. Titles now decode best-effort, and the path→URL
step moved to `pathToFileURL` in the main process, so spaces, `%` and `#` survive the trip to
`audio:read`. Second, the picker's filter listed only five extensions and Windows hides
non-matching files, so a music folder showed nothing but subfolders: the filter now covers the
common audio formats and carries an "All files" escape hatch, and the dialog opens at the OS
Music folder instead of Downloads. New rows are also scrolled into view by `onPlaylistUpdate` —
all three track boards are shorter than the playlist, so appended files used to land below the
visible rows, which read as "not added" even when the track was there.

**The mini bat had no head (2026-11-21):** the bat plate's alpha shapes the mini window, and its
cut-out flood fill had run in through the gap above the crown and eaten the head — the fur is
nearly as dark as the backdrop, so the whole face was transparent and the desktop showed straight
through the middle of the bat; the plate read as a winged collar with glowing eyes. Rebuilt from
the original 1254×1254 artwork the plate was cut from: close the narrow channels (30px disk), fill
the enclosed interior, and take the colours from the source, which still has the face, medallion
and fur under the cut. Two repairs were tried and dropped first — restoring alpha where the
source luminance is above the backdrop (the fur is as dark as the shadow, so the body turned
translucent) and smearing the nearest fur colour into the pockets (it read as a grey halo). The
mini window is now solid: 0 enclosed transparent pixels, 30.7% opaque. `reference/dracula-web/
fix-bat.py` reproduces it and `dracula-bat-original.webp` keeps the pre-repair plate.

Shape the silhouette at the size the window is *becoming* (2026-11-21): the mini player showed the
bat's crown and bottom ornament with the desktop between them. The plate was fine — the OS region
was not. `enterMini()` sent `setWindowSize` and called `applySkinShape` in the same tick, so the
rects were sampled from the 480×720 stage viewport and sent while the window was still that size;
by the time Windows applied them the window was 380×380, so every wide row (the wings) fell
outside the window and was silently dropped, while the narrow head and tail rects survived —
horizontal bands with the desktop showing between them. Restarting never helped because the
cause was the drop rule, not stale state. The rects now carry the viewport they were sampled
from (`setWindowShape(rects, from)`), and the main process scales them to the window's content
size and clamps each one instead of discarding it; the mini/restore path also reshapes after the
resize lands, and `applySkinShape` resamples (twice max) if the viewport changed mid-sample.
Verified on the real window: renderer 382×380, region 119 rects covering the bat and its aura;
a 100px square sampled from a 764×760 viewport came out as `50,50,100,100` at 382×380, and
restoring built the stage's 163-rect region. GDI `CopyFromScreen`/`BitBlt` cannot capture
per-pixel-alpha layered windows on Win11, so verify the region with `GetWindowRgn`/
`GetRegionData`, not a desktop grab.

The seekbar is the plate's own painted blood line (2026-11-22): the web build cuts a 323x50
crop at (282,794) into a 460x50 strip, keeps only red pixels as alpha, then paints it twice —
dim for the unplayed track and a bright copy clipped to `--progress` — with six painted drops
at the lowest drips. The Electron skin uses the same recipe
(`reference/dracula-web/blood-line.py` -> `src/renderer/assets/dracula-blood-line.webp` (PNG until 2026-11-26)), inset
4.6cqw between the painted speakers; the drop anchors are taken from the generator and the
times sit just below the strip so they stay legible over its drips. Each of the six anchors also drips: a thread stretches from the painted tip and snaps (`dr-thread-stretch` on `.dr-blood-drop::before`) while the bead swells and falls (`dr-painted-fall` on `::after`), staggered per drop by duration and negative delay.

The title and seek panels are transparent (2026-11-22): both used to paint an opaque `#0c080e`
box (the web build's own panel) because the artwork has the title, artist, blood line, drips,
playhead and both time readouts baked into it. `reference/dracula-web/hem-natural.py` now paints
those baked pixels out before the hem, then `.dr-track-info` and `.dr-seek-region` render on bare
cloth, so the cape shows straight through. Mask recipe: local contrast (luminance minus a sigma-9
blur) inside the title band (x 316-708, y 680-731) and the artist band (x 372-644, y 726-760);
`r - max(g, b) > 45` plus bright local contrast inside the seek band (x 274-754, y 788-842);
dilate 5x5 and TELEA at radius 4. The gold cape trim stays under the saturation threshold and the
painted speakers sit above the seek band, so both survive; the whole plate is also saved as
`reference/dracula-web/dracula-frame-clean.png` for inspection. Keep `blood-line.py` reading
`dracula-frame-original.webp`: the strip is cut from the art's own painted line, which the cleaned
plate no longer contains. Residual risk: the fill is a smear, invisible at the 2.13x downscale
the plate renders at, but re-check `plate-panels-clean.png` after any mask-band change.

The medallion is lit, not outlined, and its pause state is the same medallion (2026-11-22): the pointer
used to draw a 2px gold outline and a box-shadow halo around the throat jewel, and while playing a dark
disc with an inset gold ring covered the baked play triangle -- both read as a second button stuck on
the painting. Hover now uses the tool row's technique: `.dr-medallion::after` lays the whole plate
against the 12% x 7% button (833.333% x 1428.571%, offset -366.667% / -487.143%), brightens it
(`brightness(1.55) saturate(1.1)`) and feather-masks it to an oval around the throat, so only the
medallion's own gold lights up; pointer hover has no outline, and keyboard focus keeps the shared 1px
hairline. Playing breathes the same light (opacity 0.1-0.3) instead of the old red box-shadow pulse.
The pause state is the medallion itself: `reference/dracula-web/medallion-face.py` crops the 122x107
button box from the plate, isolates the baked triangle as the bright blob containing the face centre
(threshold 82, 9px dilation, TELEA radius 5), inpaints it, and writes
`src/renderer/assets/dracula-medallion-face.webp`; CSS shows that crop over the face behind a feathered
ellipse and draws the two bars in the triangle's sampled material (#e3a362, #f7d7a0 highlight), centred on
the painted face (button fractions 47.4% x 48.3%, measured from the face's inner ring) rather than on the
button box, which sits a couple of pixels right and low of the face. The mini bat keeps the dark disc glyph, because a plate crop would be wrong
over the bat. Verified on the running renderer in paused / hover / playing-hover / playing-rest captures.


- **Generic title bar removed (2026-11-22, maintainer's call):** the shared minimize / maximize / close strip (`#titlebar`, `renderWindowControls()` in `src/renderer/main.ts`) flashed in the window corner whenever a drag lifted the OS shape. Hiding it during drags was tried three ways (hide on drag, a 4px drag threshold plus a delayed reveal, hide two frames before lifting the shape) and the maintainer chose to remove it instead. Maximize is gone with it. Window buttons now live only on each skin (`.kiro/specs/skin-required-controls.md`). The 4px drag threshold in `src/renderer/skinDrag.ts` stays, so a plain click never touches the window.
- **Dev server on port 5500 (2026-11-22):** `npm run dev` failed with `listen EACCES ::1:5173`. Windows had reserved TCP 5106-5205 (`netsh interface ipv4 show excludedportrange protocol=tcp`), which covers Vite's default. `electron.vite.config.ts` pins `renderer.server.port` to 5500. Reserved ranges can move after a reboot or a WSL/Docker update; change the port if it happens again.
- **Frankenstein playlist moved into the mouth mask (2026-11-24, commits `0e1b21b`, `0100a68`, `504b6b1`):** the blank mouth is now an MK-style riveted half mask (SVG in `src/renderer/skins/FrankensteinSkin.ts`) whose steel grille frames a phosphor-green playlist monitor (`.fr-mouth-list`). The separate tracks board behind the jacket pin was removed, so the monitor is the only copy of the list and its rows are focusable (`tabindex="0"`). The freed pin became minimize, which closed the last gap in `.kiro/specs/skin-required-controls.md`.
- **Frankenstein eyes are the plate's own orbs (2026-11-24, maintainer: "it looks like popout since it is not tuck inside the eye socket"):** both eyes were CSS shapes laid over the painted sockets (a cream sclera on the left, a bright disc with a border and glow on the right), and both overhung the art's 122×98 orb onto the socket rim. `frankenstein-eye.webp` is now a crop of the left orb at its exact bbox (art 443–566 × 545–643) with its baked play glyph diffused out (Jacobi fill on a 4px-dilated mask; no visible patch at 1×), used as the background of `.fr-eye` at that orb's own box; the right socket borrows nothing, it has its own crop (`frankenstein-eye-right.webp`, art 719–841 × 545–643, its baked pause bars diffused out the same way) behind `.fr-play`. The living iris and the play/pause glyph are the only live parts, and each crop lands pixel-for-pixel in its socket. The blink lid now clips to an ellipse over the orb instead of a rectangle.
- **Frankenstein stage shortened, hand lifted (2026-11-24, maintainer: "move up the hand to reduce the height of the player skin"):** the fist with the gold watch sat against the bottom of the 1280×1920 plate, so the player could not get shorter without cutting it. `frankenstein-frame.webp` is now 1280×1760: the bottom 160px are cropped and rows 1424–1920 are composited 160px higher (x 400–920 — flat jacket on every row that lands, so the join measured pixel-identical), and the art's below-hem band (rows 1860–1920, wrist only) is restored at 1700 — the jacket keeps its flat bottom edge 22px above the window and the wrist still runs past it, as in the 2:3 plate, instead of ending flush with the torso. That lift also covers the art's baked dummy chest label, so `.fr-chest-blank` is deleted. The stage is 480×660 (mini 320×440, `windowSize` now declared so `mountSkin` sizes the window on mount); every vertical percentage in the Frankenstein CSS block was rescaled by 1920/1760 to hold its previous pixel position, the watch moved with the hand (top 78.84%), and the scar SVG's viewBox is 1280×1760. Verified in Chromium at 480×660: body 480×660, mask 211.2×131, screen 64.5 tall with five 10.5px rows, watch at 199.2/520.3 on the lifted ball, pins on their old pixels. The Electron window, shape and mini paths were not exercised, and the preview's saved screenshot came back as a pre-resize frame, so this check is measurement-based.
- **Frankenstein seek bead is live, not baked (2026-11-24, maintainer: "it kinda overlap the base image art? remove the base image, and make the green button like the art size"):** the plate still carried the reference build's painted green bead near the end of the stitched scar, so the seek's own thumb put a second bead at the start and the two read as duplicates (and the live one was 30 art px across against the painted bead's 48). The painted bead and its glow (r 46 around 857.5,1107) are inpainted out of `frankenstein-frame.webp` — the thread through it is masked and then re-stitched along the seek path's own cubic (`M358 1174 C540 1134 751 1139 924 1090`, which matches the painted thread to within a pixel) using a cross-section sampled from the art, so the stitched line stays unbroken (superseded by the scar layer below: the plate now carries no scar at all). `.fr-scar-thumb` is now that bead's size and colour (r 23 in the 1280×1760 viewBox = 46 art px, fill #78fd79, no outline, the glow drawn by drop-shadow), and the plate is re-encoded at quality 92 so it stays ~100 kB. Verified in Chromium at 480×660 against the plate: one bead at the live position, no painted one left, unbroken thread, the patch invisible at 1×. The Electron window, playback states and the seek drag itself were not exercised.
- **Frankenstein scar is its own layer (2026-11-24, maintainer: "how about the underline art, and make it as a layer instead", then "there is missing stick where the old orb that you remove"):** the thread and its suture ticks were baked into `frankenstein-frame.webp`, so the whole 575×116 band (art 354,1083–929,1199) is lifted into `frankenstein-scar.webp` on transparency and the plate underneath is inpainted clean (TELEA r4 over the tan thread component dilated 3; layer alpha `clip(|orig-clean|max/30,0,1) × dilate(main,4)`, colour unmixed as `(orig - clean(1-a))/a`, so layer-over-plate reproduces the art to ≤4 levels everywhere except the bead). `.fr-scar-art` sits at 27.6562% / 61.5341% / 44.9219% / 6.5909% and the seek draws no base line any more: `.fr-scar-route` is deleted and `buildScar()` measures `.fr-scar-hit` (the same `d`). Removing the painted bead had left the thread 5px thin and ~1px high for art 812–900, which read at 1× as a missing piece of thread exactly where the bead used to be, so that stretch is repainted in the layer along the art’s own line (`y = 1117 − 0.22(x−805)`, r 3.6, #8e7a74, stitches kept in front); the thread now measures 7px on the art’s centre line end to end, and a band diff against `art.png` leaves only the removed bead. Verified in Chromium at 480×660: the layer rect is exactly 0.375× the crop, 0% and forced 50% show the live bead on the layer’s thread, and the whole scar matches the art crop in the render. The painted bead had also covered one of the scar’s stitch bars: a copy of the art 748.5 stitch (30×78 px with its antialiased fringe) is stamped at art 849 on the thread line in the layer, so the last stretch runs 793.9 → 849 → 929 at the scar’s ~50px pitch instead of the 135px bare run the bead left. The Electron window, playback states and the seek drag itself were not exercised.
- **Frankenstein left eye white (2026-11-25, maintainer: "make the left eye background white instead of green, and fix the rectangle glow on the right eye", then "restored the right eye"):** the left orb's bright disc was the plate's painted screen, so `frankenstein-eye.webp` repaints it as a warm white sclera (mask = green dominance × luminance, radial shading, the plate's dark socket rim and its green bevel kept); the live iris now sits on white. The right eye is the plate as painted: the screen crop, the 9.6094% × 5.625% box at 56.1719% / 30.9659% and the hover brightness are all back to their committed form after a round-orb rework was rejected and reverted, so the right button keeps its painted screen silhouette. Verified in Chromium at 480×660 on the built renderer: the left eye reads as white sclera + green iris, the right eye as the plate's own screen with the live glyph, hover brightening the crop as before. Captures were taken with the blink paused (an unpaused capture caught the lid mid-blink). Not exercised: the Electron window, the mini skin.
- **Frankenstein neck bolts light their own chevrons on hover (2026-11-25, maintainer: "no need hover border for previous and next track, make the arrow glow/color change instead"):** prev/next are transparent buttons over the plate’s painted bolt heads, and their only hover cue was a 1px outline plus a green box glow — a border drawn around the head. `:hover` no longer draws it (`:focus-visible` keeps the shared hairline, as `.fr-play` does), and each button carries `.fr-bolt-arrow`, an SVG chevron on the plate’s own carved glyph (prev `M50.5 61.5 L23.7 89.6 L48 117.5` in a 90×179 bolt-space viewBox, next `M37 61.5 L62.3 89.8 L40 117.5` in 89×179 — bolt-local, fitted to the dark groove on each head (apex y 89.6/89.8, arms ending y 61.5/117.5, cosine of the 43° lean gives a ~12px stroke; IoU 0.80/0.815 against the carved mask)). It fades in as #a9ff98 with a 12-unit round stroke and a two-step drop-shadow glow; the button’s box glow went too (maintainer: "I mean the chervon"), so the chevron itself is the whole hover cue and nothing is drawn around the head. The first cut used the path in art pixels inside that 179-unit viewBox, so the chevron rendered below the SVG and was clipped — nothing lit up (maintainer: "the chevron doesn't lightup or change color"); every coordinate is now bolt-local. The stroke was fitted to the carved mask on each head (IoU 0.80 / 0.815 at a 12px stroke) and then checked live in the built renderer: hovering the left bolt lights a green `‹` inside the head (no outline, no box glow), while the un-hovered right bolt keeps its grey `›`. The hover state itself was not rendered live (the preview window was not being drawn) and the mini / Electron window paths were not exercised.
- **Frankenstein play/pause glyph is white and glows (2026-11-25, maintainer: "make the play/pause button white and glow brighter"):** the live glyph was `#9bff96` and had no glow of its own, so the only "glow" was the whole socket's `filter: brightness(1.18)` on hover. The triangle and both capsule pause bars are now `#ffffff`, and the glow lives on the glyph: a soft white + pale-green `drop-shadow` halo at rest, and a three-step (3/10/20px) white-to-green halo on `:hover` / `:focus-visible`, transitioned over 0.2s. The socket crop and the button's hover brightness are unchanged, so the rectangle glow removed earlier does not come back. Checked with `npm run build`; the halo itself was not rendered in a browser.
- **Frankenstein names the playing track above its seek line (2026-11-27, maintainer: "put back the track info above the seekbar", then "move the seekbar lower and but 2 rows of track info", then "lower"):** commit `4dcc197` removed the chest readout and left the mouth monitor as the only place the current track was named. A live `.fr-now` block now fills the dark chest band below the mask's chin as two stacked rows — title over artist, centred, each ellipsised — fed by `onTrackChange`, so it also survives a mid-playback skin swap. The whole seek group (stitched art layer, progress bead, hit path and the times) is dropped 4% of the stage height by a `transform` on `.fr-scar`, which keeps the bead locked to the stitches while opening the band; that is the floor, because the fist starts at y≈472 of the 660 stage and the lowest stitch tip of the art crop already ends at ≈470, so a fifth percent would draw tan stitches across the fingertips. Verified in the renderer preview at 480×660 (real track data in both rows, sheet and bead on the stitched line, stitch tips clear of the fist), `npm run typecheck` and `npm run build` pass. The Electron window, playback states and the seek drag itself were not exercised.
- **Frankenstein chest rows drift when they outgrow the band (2026-11-28, maintainer: "has the ping pong effect bust slow for the long title/info track"):** a title or artist wider than the 44% chest column was cut with an ellipsis, which hides the end of a long name. `FrankensteinSkin.fitRow()` now measures each row while it is still clipped (`scrollWidth − clientWidth`) and, on track change, gives both rows one shared duration — 30px a second of visible glide, clamped 3.6–14s — with a per-row `--slide` and the skeleton readouts' ping-pong shape: `fr-slide` holds 10% at each end, moves the 80% between with Dracula's `cubic-bezier(0.45, 0, 0.25, 1)` soft landing, and eases back and forth. Sliding rows give up `max-width` and the ellipsis and are clipped by `.fr-now` instead, so the words travel whole; `prefers-reduced-motion` keeps this one drift, as it already does for the skeleton readouts, because a clipped title cannot be read at all. Verified in the renderer preview at 480×660 by forcing an over-long title and artist onto the two rows and driving `fr-slide` frame by frame (0 → −79/−87px at the end hold, tail landing on the band's right edge, no spill outside `.fr-now`) with the host's `prefers-reduced-motion: reduce` active, so the exception rule is the one driving it; the class was applied by hand because every bundled title fits, so `fitRow()` itself was only covered by `npm run typecheck` and `npm run build` (both pass). The maintainer then hit the drift stopping short of the last word — "the ping pong effect doesn't show the end of the title": `--slide` is in px while the band is 44% of the stage, and the rows were only measured on `onTrackChange`, so a stage that changed size afterwards (the launch window is sized after the first track mounts; mini mode and a dragged window edge do the same) kept a travel measured for the old band and `.fr-now`'s right edge cut the tail. That block is now `FrankensteinSkin.fitRows()`, which also runs 150ms after a window `resize`. Checked in the built renderer at 480×660 by putting the old long demo title on the chest and dispatching a `resize`, which drove the real path (`is-marquee`, `--slide: -115px` on a 318px line in the 211px band, `--slide-dur: 2.40s`): the drift starts at the band's left edge and the tail lands 8.2px inside its right edge, so the last word is on screen at the end hold. Slowed on 2026-11-28 (maintainer: "The chest-row ping pong still runs at about 60px/s with a 2.4s floor, which reads fast for a long title"): the duration now comes from `DRIFT_SPEED = 30` and `DRIFT_GLIDE = 0.8` (the 10% holds at each end), so a 115px trip takes 4.79s instead of being forced through by the old 2.4s floor, and the easing is Dracula's `cubic-bezier` rather than `ease-in-out`. The Electron window's own startup resize, the mini stage and real playback were not exercised.
- **Frankenstein mini player is the stitched hand (2026-11-28, maintainer: "use this as mini version for frankenstein"):** mini mode used to shrink the full 480×660 stage to 320×440, so every control scaled down with it. The supplied plate is now the whole mini window: `src/renderer/assets/frankenstein-mini.webp` (1305×1600) is shown at 300×368 (its own ratio), `.fr-body` is hidden while `.fr-mini` is up, and `enterMini()` / `exitMini()` reshape the OS window from the hand's alpha instead of the bust plate. The mini keeps the skin's anatomy-as-UI rule with three painted hotspots, placed from the art's own percentages: the black X bolt on the aorta closes (9% × 7.34% at 46.6% / 12.03%), the compass needle on the left ventricle restores the full player (18% × 14.68% at 20.8% / 37.56%) and the big play dial plays / pauses (its box is fitted to the dial's painted rim — see the highlight entries below). Hover and focus warm a rim light on the painted plate's edge, and the play dial lights that same rim in the skin's green while playing, with no outer halo (the first pass used a filled green glow; see the highlight entry below). `.fr-mini` is a sibling of `.fr-body` rather than a child, because `.fr-body` carries `role="group"` and `skinDrag.ts` ignores pointers inside a group — this way a drag on the painted palm still moves the window. `npm run typecheck` and `npm run build` pass, and the painted glyph centres were measured from the image before placing the boxes; the running mini window (shape mask, drag, hover, playback halo) was not exercised.
- **Frankenstein's full plate drags again (2026-11-28, maintainer: "Frankenstein's full-size window can't be dragged anywhere because .fr-body has role=group and skinDrag.ts ignores pointers inside a group"):** `skinDrag.ts` returned for any pointer inside `[role="group"]`, and `.fr-body` is a labelled group for assistive tech, so the whole 480×660 plate was a dead zone. The group skip now applies only outside a plate that opts in with `data-window-drag`; `.fr-body` carries that attribute, so the painted body is the drag handle again while `role="group"` and `aria-label="Frankenstein media player"` stay for screen readers. Controls keep priority: the shared selector still rejects buttons, inputs, lists and `role=button/slider/dialog`, and the handler now also stops when a control has already called `preventDefault()` on the pointerdown. That second guard is what keeps the stitched scar a seek control — `.fr-scar-hit` prevents the default before the document listener runs, so its 145px stroke seeks instead of starting a window move. Nested groups inside the opted-in plate no longer block drags on non-control pixels (the mask art and screen are the monster's face), while the playlist `ol` and its row buttons stay excluded. `npm run typecheck` and `npm run build` pass. Verified in the built renderer at 480×660 with synthetic pointer sequences and a stubbed `window.skinwalker`: a drag starting on `.fr-body` reached `beginWindowDrag`, `dragWindow` and `endWindowDrag` once each; the same gesture starting on the scar called none of them and moved the seek value 0 → 595; a pointerdown on the play button started no drag; Dracula's `.dr-zone` (a `role="group"` with no opt-in) still started none. The real Electron window move, shape lift and screen-reader announcement were not exercised.
- **Frankenstein mini highlights catch the plate rims, not its face (2026-11-28, maintainer: "ok fix the highlight on the buttons"):** the first mini pass copied Dracula's filled plus-lighter halo, which on these larger brass plates flooded the whole face — the play dial and its black triangle turned yellow-green, and the close and compass plates lost their painted shading. Hover / focus now draw only a soft warm-gold ring: a radial gradient with a clear centre that fades to nothing at its own edge, so it needs no rounded clip and the X, needle and triangle keep the art's contrast. The play box was widened from 21% to the dial's full 26% face (78px at the 300×368 mini, at 48% / 46.5%) so the rim and the playing halo land on the painted edge instead of across the tick ring; its click area now matches the dial. Checked with offscreen Electron captures at 300×368 (normal vs forced hover vs playing): the three glyph centres are pixel-identical between normal and hover (mean diff 0), the change peaks on the rims, and the playing halo now sits outside the dial (since replaced by a playing rim, see below); `npm run build` passes. The real window's shape/drag and actual playback were not exercised.
- **Frankenstein mini rims are fitted to the painted plates (2026-11-28, maintainer: "Replace the green outer halo on the mini play button while playing with a rim light on the dial's painted edge, so it matches the new hover treatment and never floats over the surrounding art. Keep the gold hover rim.", then "the hover light still not onpoint"):** the playing cue was `box-shadow: 0 0 10px 4px rgba(141, 248, 121, 0.32)` on the play box — a glow whose blur fell up to 14px outside the dial and onto the palm — and the hover ring was a broad gradient (`inset: -3%`, clear to 64%, peak 0.46 at 95%) drawn on boxes placed from the glyph centres: close was 9% wide against the plate's 11% and about 8px left of it, and the play ring peaked inside the dial's face. Both states now share one `::after`, recoloured through a `--fr-rim` RGB triplet — green while `.playing`, warm gold on `:hover` / `:focus-visible`, with the gold rule last so it wins at equal specificity. The box is the plate's own circle, fitted to the baked dark outline with a least-squares circle fit: close r 71.5px at 53.77% / 16.41%, compass r 118.8px at 29.85% / 44.81%, play r 172.3px at 62.21% / 57.58% (1305×1600), i.e. 10.96% × 8.94%, 18.21% × 14.85% and 26.41% × 21.54%. The pseudo is `inset: 0` with a 50% radius and stops 0 at 80%, 0.08 at 88%, 0.42 at 93%, 0.6 at 97% and 0 at 100%, so the band peaks just inside the rim and is clipped at the plate's edge; no light can reach the art behind it. Verified in offscreen Electron at 300×368 with real `sendInputEvent` hovers: the hover-minus-rest centroid sits within 1px of each plate centre (0.97 / 0.40 / 0.50px), 95% of the added light ends at 16.6 / 39.2 / 27.4px against fitted radii 16.44 / 39.61 / 27.31, nothing more than 1px outside a box changes at all (max diff 0), and playing plus hover resolves `--fr-rim` to `255, 184, 86` at opacity 1. `npm run typecheck` and `npm run build` pass. The real shaped window and actual playback were not exercised.
- **Frankenstein's scar seek rides the stitches at every window size (2026-11-28, maintainer: "let fix the seekbar on main skin for frankenstein"):** `.fr-scar-svg` kept the SVG default `preserveAspectRatio="xMidYMid meet"`, so the progress path, bead and 145-unit hit band were letterboxed at a fixed 0.375 scale while `.fr-scar-art` and the plate stretched to the stage percentages. At the shipped 480×660 the two agreed; on a taller stage the seek stayed centred at that scale and left the art, so the bead and the clickable band sat up to 28.7px above the stitched layer and over the body instead. The svg now uses `preserveAspectRatio="none"`, matching the art and plate. Verified in the built renderer at 480×931: every path sample sits 3.7–48.2px inside the 61.4px art box (before: 2.8 to −28.7px) and `elementFromPoint` on the painted stitches resolves to `.fr-scar-hit` at the left, middle and right of the line (before: `.fr-body`, i.e. a window drag). At 480×660 the geometry is unchanged. The drag path was re-checked in the built renderer at 481×662 with dispatched pointer events: 200 / 400 / 700 / 900 at four pointer positions along the line, the bead at the matching path point to 0.0px each time, and `elementFromPoint` on the stitched line returns `.fr-scar-hit`; real offscreen `sendInputEvent` moves are coalesced by the headless compositor, so the intermediate values only appear at the next flush. `npm run typecheck` and `npm run build` pass. The real Electron window was not exercised.
- **Frankenstein mini gear and close X turn only while a track plays (2026-11-28, maintainer: "Only the small gear spins; the X crop becomes a crisp static face for the close button", "Stay exactly where it is, in front of the gear", then "Make the mini gear turn only while a track is playing and slow to a stop when paused", then "make the cross button rotate when playing"):** the mini hand's small brass gear (98×96 at 346,960 on the 1305×1600 art) was baked into `frankenstein-mini.webp`, so it could not turn. Four plate-derived layers now sit above the plate — the bed/gear/wire at that crop's percentages, the X face at the close plate's bbox: `frankenstein-mini-gear-bed.webp` (the same crop with the gear inpainted out, so the painted gear's static teeth never ghost through the turning gear's gaps), `frankenstein-mini-gear.webp` (the supplied 1:1 crop, turned by `FrankensteinSkin.driveGear()`: a 360°/7s turn that eases up while a track plays and coasts to rest after a pause), `frankenstein-mini-gear-wire.webp` (the green wire keyed out of the plate crop on transparency and feathered, static above the gear), and `frankenstein-mini-close-face.webp` (the supplied X crop at 635,217, 102×100, turned on the gear's angle so the X spins inside the close plate's rim). The buttons stay above all four and are the only hit targets: all four images are `pointer-events: none`, so the mini palm keeps its drag. The turn is scripted rather than a CSS animation, so the global `prefers-reduced-motion` kill does not reach it; it is the only motion besides the chest marquee and is gated by playback — at rest whenever nothing plays. The bed's corners and rim are untouched plate pixels, so its seam is invisible; at 0° the bed/gear/wire stack at 300×368 differs from the plate by 0.043 levels on average (54 px above 24 levels, only on the feathered wire edge). Verified in the dev renderer with `.fr-mini` pinned to 300×368: gear/bed/wire boxes at 79.53 / 220.79 / 22.52 × 22.07 (26.5134% / 60% / 7.5096% / 6%), X face at 145.97 / 49.91 / 23.45 × 23 (48.6590% / 13.5625% / 7.8161% / 6.25%), all four images complete at 98×96 / 102×100, `elementFromPoint` at the X centre hits `.fr-mini-close` and at the gear centre `.fr-mini`, and the layer stack was previewed from its PNGs at 300×368 and 8×. The same percentages were then swept by resizing the window itself to 240×294, 300×368, 320×392, 360×442, 480×660, 300×500 and 500×300: gear/bed/wire stayed the same box and all three centres stayed coincident (≤0.01px), the X face matched its crop fractions (≤0.01px), the gear's rotation origin stayed at the box centre, and the plate background stayed 100% × 100%; the stack therefore holds at any window size, including the wrong-aspect cases. The playback gate was measured in an invisible 60fps Electron window (offscreen rendering ran rAF at 2fps and stretched the coast beyond recognition), with the audio state mocked through the real `AudioEngine.isPlaying` getter because headless Chromium cannot start playback: neither the gear nor the X face held an inline transform while paused; both advanced 25.88° in 500ms while playing (~52°/s against the 51.4°/s target) with byte-identical transforms at every sample, then coasted 19.82° over 500ms, 12.30° over the next 500ms and 16.89° over the next 2.6s, settling at `rotate(118.38deg)` (0.12° over the final 400ms). The close button's own box stayed fixed at 144.21 / 47.69 / 26.67 × 26.68 while the X face turned inside it. The real shaped window, drag and actual audio playback were not exercised.
- **Frankenstein mini play dial wears a thin fourfold spectrum ring (2026-11-28, maintainer: "make the vertical bar around the playing button face inside like visualizer and also rotate it", then "I want bar visualizsor that warp around inside the play button's circle, and it is point to inside toward center, the bars are thing and only show up when playing, and you could duplicate more bar if short of length - maybe try 4 to make it symmetrical", then "no the bars is like dark with 65% opaqe maybe as another layer on top of the button", then "more bars, and height change a lot with audio track and no need to have a another image on top"):** the play dial's painted outer ticks stay plate art; there is no extra bed image. While a track plays, the existing 170px `frankenstein-mini-dial-face.webp` covers the baked triangle and the two dark pause bars remain, and a transparent 344×344 canvas over the original dial draws the spectrum: 64 thin (9 art-px, 2× the 4.5) dark radial bars at 85% opacity (the pause glyph's ink, #1c1710), outer ends fixed at r160 just inside the rim and tips pointing inward, lengths 3–65 art px from eight low-to-mid bands (bins 2 / 16 / 30 / 44 / 58 / 72 / 86 / 100). The bars are four identical mirrored groups of sixteen (one per 90°) from those eight bands, so the ring stays fourfold symmetrical, and the whole pattern turns with the gear angle. The level is `min(1, pow(raw, 0.6) × 1.35)` with 0.45 smoothing, so quiet and loud tracks move the heights a lot. The canvas and pause face are opacity 0 while paused; the baked triangle and painted ticks show, and the bars therefore appear only while playing. `npm run typecheck` and `npm run build` pass. Verified in an invisible 60fps Electron window at 300×368 with the audio state and a two-level track mocked: paused gives layer opacity 0 and 0 dark canvas pixels; a quiet track gives opacity 1, 64 bar runs at r158.5, and dark counts 0 / 0 / 0 / 44 / 224 / 327 / 302 at r100 / 110 / 120 / 130 / 140 / 150 / 158.5; the loud version fills the inner radii with 236 / 286 / 318 / 335 / 351 / 333 / 303 at the same radii (5205 → 12393 dark pixels, so the height swing is large), while the brightest bar pixel stays rgba(28, 23, 15, 166) and no green pixels are drawn. The 90° profile comparison at r140 leaves 54/720 quiet and 95/720 loud samples different, all on bar edges because the canvas pixel grid is not rotationally symmetric. The canvas hash changed between gear angles 29.05° and 73.51°, so the ring turns; pausing returns the canvas to 0 dark pixels and resuming redraws it. The extra bed image was removed, so the painted outer ticks remain under the bars; the live ring was not visually captured. After that probe the stroke was widened to 9 art px (2× the 4.5) and its opacity raised from 65% to 85% (+20 points) on the same day; those probe numbers (3 art-px counts and alpha 166) are from the earlier 3 art-px/65% pass, while the 64-bar count, lengths, symmetry, height curve and play-only gating stand. The real shaped window, drag and actual playback were not exercised.
- **Dracula title drift ends inside the cape's lit opening (2026-11-28, maintainer: "The end of a long title is still cut in Dracula: the drifting row now starts inset from the panel's left edge, but the travel is still measured from the full panel width, so the tail lands past the right edge and the last word is clipped"):** the row was inset at the start but `fitRow()` still derived `--slide-to` as `panelW − scrollWidth − fade`, which put the tail exactly on the mask's first transparent stop (91.5% of the 46%-wide panel), so the last glyph's overhang and text shadow landed in the fade, and the line width came from the row's clipped layout (`max-width: 96%`) rather than the layout the drift runs in. `fitRow()` now adds `is-marquee` for one layout, measures the released row with `getBoundingClientRect` (rounded up), and insets both ends by `round(panelW × EDGE_FADE) + EDGE_LEAD` — 8.5% of the panel plus 6px — so travel is `lineW + 2 × inset − panelW` and the tail ends 6px inside the opaque band. Verified in the built renderer at 480×720 with a 53-character title (319px line in the 221px panel) and a 49-character artist: at the end hold the title head sits at 11.3% of the panel and its tail at 88.4% — 25.5px inside the panel's right edge, 6.9px inside the 91.5% mask stop and 12.2px inside the painted opening — with nothing past the crop (artist 11.3% → 88.7%), and the end-hold capture shows "…Midnight Count" complete to the last letter. `npm run typecheck` and `npm run build` pass. The Electron window, the mini stage and real playback were not exercised.
- **Skeleton blue experiment reverted (2026-11-25/26):** three spec-first passes unified the Skeleton blues (`#0af6ff`), then moved them to `#008cff`, then brightened to `#40a9ff`, including the plate and icons. The maintainer judged it a bad call; all three were reverted (`c9721d8`) back to the original mixed cyans. `.kiro/specs/skeleton-one-blue.md` keeps the record. Open idea, not started: a glossier outline on the neon elements.
- **Skeleton polish (2026-11-25/26, maintainer commits):** seek thumb is the maintainer's bone image (`src/renderer/assets/skeleton-seek-thumb.png`, swappable); readouts use a marquee and the bundled Pirata One font; eye sockets use an image layer with a low-band beat bloom; prev/next plaques glow; mini card play/pause are SVG glyphs. `AudioEngine.hasPlayed` (commit `9de2e28`) latches the first playback for the session so the post-play look survives a skin remount.
- **Asset pass 2 (2026-11-26):** four PNGs to lossless WebP and two Skeleton plates re-encoded at quality 92; assets 1,250 KB -> 992 KB. See `.kiro/specs/asset-optimization-2.md`. Open licence gap: `assets/fonts/OFL.txt` is cited in `style.css` but missing.
## Recent Improvements (2026-11-08)

- **Frankenstein rebuilt on its reference web build (2026-11-23):** the plate, the dial crop and every live position now come from the reference build's own 1280×1920 art and DOM percentages — a forehead 9×5 block equalizer, a left eye whose iris follows the pointer (idle drift after 4.5 s, 8 s blink), the right eye as play/pause, neck bolts, a stitched scar seek drawn on the reference's SVG path (painted while dragging, committed on release, so the buffer no longer restarts per pixel), a gold watch dial with tap/ϟ mute, and five brass jacket pins (folder, close, ☰ Tracks, mini, next skin). The ☰ Tracks board lifts the OS window region while open (`liftShape()` / `restoreShape()` in `src/renderer/windowShape.ts`), because a panel wider than the silhouette would otherwise be clipped by the window shape; `src/renderer/skinDrag.ts` ignores pointerdowns while a dialog is open. `role="img"` on the body became `role="group"` — the old role had hidden every control from assistive tech. The plate already carried a real alpha channel (59.3% coverage, 0 enclosed transparent pockets), so nothing was flood-filled, and the old separated eye/dial layers were deleted. Verified by rendering the skin's own CSS over the plate at 480×720 in Chromium and measuring each control against the reference percentages (all within 0.1%); the Electron window, audio, shape and mini paths were not exercised.
- **Dracula eye bloom strengthened (2026-11-22):** the socket readout now has a warm ember core and a soft red halo (layered `box-shadow` + 0.32cqw blur) with a subtle energy scale (`--eye`, 1.06→1.20). The RMS gain rose from 5 to 6.5 with a 0.2 floor; paused eyes sit at 0.15. A stronger pass was dialled back after review — this is the middle setting. Verified on the running renderer at 8x while a track played: the sockets go from embers to a full bloom and settle back on pause. The glow is still driven by the real waveform, never a CSS pulse.
- **Dracula volume reworked into jeweled minus/plus (2026-11-22):** the two baked orange speakers were inpainted out of `src/renderer/assets/dracula-frame.webp` (TELEA, radius 4, elliptical masks kept clear of the gold trim), so the ends of the blood line are clean velvet. The volume buttons now carry transparent WebP crops of the supplied ornate gold crosses — remapped to a brighter yellow-gold ramp while the rubies stay red (the wide minus lowers, the tall plus raises) — centered on the blood line (glyph centers y≈362.9 at 482×720); the value lives in the tooltip / aria-label (the gold bar beneath was removed on request). Buttons measure 20.2×22.2px; glyphs 20.2×5.6 and 16.4×16.4. Click / wheel / arrow-key handlers are unchanged. Verified on the running renderer at 5x/8x: no orange bleed, no seek-thumb overlap at 0/100%, hover glows warm gold.
- **Dracula playlist laid bare (2026-11-22):** the soft glass card is gone — the list has no background, shadow, or border and sits directly on the cape. To keep the baked artwork from double-printing, the plate's baked three-row tracklist is cleaned out of `src/renderer/assets/dracula-frame.webp` by `reference/dracula-web/clean-tracklist.py` (mask the baked glyphs, 5x5 dilation x4, TELEA inpaint; residual detector 0). Geometry stays 36%/86.2%, 28x8 CSS at 482x720: five rows (`01.`-`05.`) visible, the sixth reachable by wheel/keys, scrollbar hidden. Hover is one effect only: the row text brightens and glows (no outline or box); keyboard focus keeps a hairline for access. Verified on the running renderer at 1x/4x: no baked text, five rows at rest, `scrollTop` 0 -> 10 reveals `06. Thief in the Night`.
- **Dracula tool row resized and reordered (2026-11-22):** the five hover buttons grew from 8.5x10 to 10.55x12.2 cqw (grid 4.25x10 -> 5.27x12.2 cqw, gaps 0.55/0.4). Add-files sits left, minimize centre, close right, matching the DOM/tab order (folder, minimize, close; skin and bat below); the earlier row had close left and folder right. The row still fits the 17%-high cape zone at 482x720, ending just above the crossed hands.
- **Blood effects (CORRECTED 2026-11-20, updated 2026-11-21):** an earlier entry here claimed 101+ blood elements. Only a 21-drip curtain ever existed in committed code, and `git log -S` finds no splatter or trail code in any commit. Commit `2b0aef7` (2026-11-21) replaced the curtain with a painted blood line (`src/renderer/assets/dracula-blood-line.webp` (PNG until 2026-11-26)) and six animated drops (`DROP_X`, `buildDrops()` in `src/renderer/skins/DraculaSkin.ts`).
- **Complete Kiro infrastructure:** Full `.kiro/` folder created with specs (4 files as of 2026-11-21), steering files (8 files including auto-load guides), hooks (3), workflows (1 template), and comprehensive documentation explaining all Kiro concepts.
- **Code optimization:** Removed 5 unused Dracula assets (eye-left/right, fang-left/right, medallion), added CSS variables for blood colors to `:root`, verified all code is in active use. CSS: 35.74 KB, TypeScript: 0 errors.
- **Dependencies upgraded:** Electron 33→45.3.0, TypeScript 5→7.0.2, Vite 2→8.3.8, electron-vite 2→6.0.0, electron-builder 24→26.18.0, @electron-toolkit packages to latest. Build output: -116 packages (-25%), 343 total packages, all builds passing.
- **File structure reorganization:** Created `docs/` folder for documentation, moved AGENTS.md there, created professional README.md at root, PROJECT-STRUCTURE.md guide, organized .kiro/ with separate docs/ and specs/ subfolders.
- **Kiro methodology documentation:** Created `understanding-kiro.md` (500+ lines explaining specs, steering, hooks, workflows) and `QUICK-REFERENCE.md` (1-page cheat sheet). Project now exemplifies spec-first development for Kiroween judging.

## Open decisions
1. ~~Demo tracks~~ — RESOLVED 2026-11-10: six royalty-free tracks live in `public/tracks/` (3 synthesized + 3 Incompetech) and are wired in `src/renderer/main.ts`.

## How we work
Plan → Work → Assess → Compound. When a session earns a lesson (a bug's real cause, a workflow that works), write it into this file the moment it is earned. When a decision above is made, update the Open decisions section in the same session — undecided items stay visibly undecided, never silently assumed.


## Lessons Earned (Session 2026-11-08)

### Security & Privacy (Critical Standing Rule)
**NEVER commit absolute paths or secrets to the public repo:**
- **Absolute Paths:** No `C:\Users\`, `/home/`, `~/workspace/` anywhere (code, docs, specs, commits, screenshots, Devpost)
- **Secrets:** No API keys, tokens, passwords, credentials, private keys
- **Personal Info:** No usernames (your OS login name), machine names, email addresses, internal network paths
- **Always use repo-relative paths:** `src/main.ts`, `.kiro/specs/feature.md`, `docs/AGENTS.md`

**Pre-commit checklist:**
```bash
git diff --cached | grep -i "c:\\\|/home/\|users/"  # Check for paths
git diff --cached | grep -i "password\|secret\|token"  # Check for secrets
git diff --name-only --cached  # Review every file
```

This is a **KIROWEEN STANDING RULE** (privacy and professionalism).

### Procedural Blood Generation
When building complex visual effects like the blood-drip curtain, procedural generation in code (TypeScript function returning HTML strings) beats static HTML:
- **Flexibility:** Single function call with parameters controls density, size distribution
- **Maintainability:** One function to update, not 100+ elements in markup
- **Performance:** Generates once at mount, not parsed on every page load
- **Scalability:** Easy to add variations (trails, splatter, pools) without bloating files

### CSS Variable Organization
When effects use multiple shades of the same hue, define them as CSS variables in `:root`:
```css
--blood-dark: #7c121d;
--blood-bright: #d83c3b;
--blood-orange: #e04846;
```
**Benefits:** Color adjustments in one place, easier theme variants, consistent palette enforcement.

### Dependency Upgrade Strategy
When upgrading major versions across multiple packages:
1. **Check compatibility:** Run `npm outdated` to see available versions
2. **Update package.json manually:** Gives full control over version choices
3. **Install and verify:** `npm install` then `npm run typecheck` and `npm run build`
4. **Test incrementally:** Don't upgrade everything at once if one package breaks
5. **Document rationale:** Note which packages maxed out at specific versions

### Kiro Infrastructure Organization
When building a Kiroween entry, organize `.kiro/` clearly from the start:
- **`.kiro/specs/`** — Technical specifications for features (spec-first requirement)
- **`.kiro/docs/`** — Summaries, reports, non-spec documentation
- **`.kiro/steering/`** — Context files that guide Kiro sessions
- **`.kiro/hooks/`** — Automation triggers (JSON files)
- **`.kiro/workflows/`** — Multi-step workflow definitions

Keep root-level docs/ separate for user-facing documentation (README, PROJECT-STRUCTURE).

### File Structure Best Practices
When a project matures, organize for two audiences:
- **Root level:** User-facing (README, LICENSE, package.json)
- **docs/ folder:** Project documentation (AGENTS.md, structure guides)
- **src/ folder:** Implementation code
- **.kiro/ folder:** Kiro methodology artifacts (never gitignored for Kiroween)

This separation makes the repo professional and submission-ready.

### Stale Sync Prevention (Reinforced Lesson)
**Always re-sync before pushing**, especially after time away:
```bash
git pull --rebase
git diff origin/main <changed-file>  # For every file
```
Stale local state can revert recent work. Verify every changed file against remote main at push time.

### Docs that cite files outside the repo (2026-11-21, updated 2026-11-22)
Some entries above cite `reference/dracula-web/*` scripts and images (`blood-line.py`, `hem-natural.py`, `medallion-face.py`, `fix-bat.py`, `dracula-frame-clean.png`, `dracula-frame-original.webp`). `reference/**` is gitignored, so those files are not in the public repo. The shipped plates in `src/renderer/assets/` are the results; the scripts that produced them are local only. A judge cannot reproduce the art pipeline from the repo. [MAINTAINER: either commit the scripts (if their sources and licenses are clean) or keep this note.]