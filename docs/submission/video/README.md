# Demo video — how it was made

`Skinwalker-demo-combined.mp4` (2:13, 1920×1080) is the Kiroween 2026 demo.
It was assembled entirely with code — Python + ffmpeg scripts, no GUI editor.
The footage is the real app running; only the edit is scripted.

## Structure

| Time | Part |
| --- | --- |
| 0:00–0:50 | Card cut — hook, title, and the six monster/mini cards, with the idle waits trimmed out (every scene dissolve kept) |
| 0:50–2:08 | Desktop tour — a real screen recording with a live cursor, played at ~1.59× |
| 2:08–2:13 | End card — one grouped stack (title, credits, app icon) |

Music: one continuous, uncut track — Kevin MacLeod, "Baba Yaga" (CC BY 4.0).
No voiceover.

## The desktop tour

`drive9.js` drives the real app over CDP while `hand.py` moves the actual X
pointer with XTest (so the recording shows a real cursor), and ffmpeg's
x11grab records the desktop. Beats: play Darkling on Dracula, hover both
crossed hands, seek; switch to the Skeleton mid-song (the song keeps
playing), hover-parade across five controls (pendant, prev, next, volume,
mute); skull mini; Frankenstein — mouth playlist, eye pause, bolt next, and
a two-way volume drag on the pocket watch; heart mini; back to Dracula; bat
mini.

One composite: the skull mini's window never appears in the Linux screen
recorder (its pixels don't reach the framebuffer under Xvfb), so that
segment is the app's own captured surface (`cap-skullx2.js`) placed at the
window's exact position in `render_desktop2.py`, with the real cursor
pixels preserved over it.

## Files

- `build_final.py` — the final assembly (trims, speed, crossfade, music)
- `render_desktop2.py` — builds the desktop segment from the raw recording
- `drive9.js`, `hand.py`, `xutil.py`, `launch.sh` — the capture session
- `cap-skullx2.js` — captures the skull-mini surface frames
- `make_card2.py` — draws the end card

Earlier candidates (the 70 s card cut on its own, the narrated walkthrough)
were built with the same pipeline; the walkthrough was dropped.
