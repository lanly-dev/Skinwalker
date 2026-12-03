# Demo Video Script: "The Skins Rise" (target 2:30-2:45, hard limit 3:00)

Rules: public on YouTube, shows the real app running on the device it was built for (Windows), no copyrighted music, no third-party trademarks. Do not show or say "Windows Media Player", Microsoft, Winamp or any real product, and draw the "old skins" as invented generic shapes. Use only the bundled tracks. Do not show your desktop, username, file paths or other windows.

Judge guidance (2026-11 email): show the app working in the first 10-15 seconds, show Kiro on screen (a spec, a hook or steering), cut all waiting, no live typing, one strong example per feature, on-screen text to land points.

What may be generated: the STORY scenes and the narration voice. Every APP shot must be a real screen recording of Skinwalker. Disclose the AI-generated scenes and voice in the Devpost submission.

[YOU: record, upload, set to public.]

## Script

Bracketed lines are what's on screen; everything else is the voice-over. About 2:30 at a calm narration pace.

*[APP: Dark background. Dracula floats alone. Click the medallion. Music starts, his eyes flare red, the cape spectrum jumps. Let 3 seconds of music play first.]*

This is Skinwalker. A music player that wears monsters.

*[STORY: an early-2000s desktop at night, strange shaped player skins drifting across it.]*

Long ago, music players had skins. Strange shapes that lived on your desktop: chrome, glowing eyes, curves where no window should have curves. Then, one by one, the skins died. Players turned into flat gray rectangles, and the old skins were buried and forgotten.

*[STORY: moonlit graveyard, tombstones shaped like the old skins. Lightning. The soil cracks open.]*

But on Halloween night, something dug its way back out. A skinwalker. It doesn't have a body of its own. It wears whatever it finds.

*[APP: Dracula. Drag the blood line, drops stretch and fall. Click a crossed hand, the track changes. Reveal the tool row.]*

First, it found the Count. Now his medallion plays the music. His blood line is the seek bar; drag it, and the blood follows. His crossed hands turn to the next song, and his cape moves with every beat.

*[APP: mid-song, change skin. Frankenstein appears. The music never stops. Mouth-mask playlist, neck bolt skips, watch volume.]*

Then it slipped into a body stitched together from dead parts, just like itself. And the song didn't stop. It only changed bodies. His eye plays and pauses. The playlist glows inside his mask. A neck bolt skips the track, and the watch in his fist turns up the volume.

*[APP: change skin again. The Skeleton. The pendant pauses and resumes, the jaw dances.]*

Last, it found nothing but bones. But bones still keep time. The pendant plays, the jaw sings along, and the board it holds carries every song.

*[APP: quick cuts. Dracula shrinks to a bat, the skull, the stitched heart. Hover the taskbar icon, press next.]*

And when you need them small, they shrink down and follow you home.

*[KIRO: the project open in the Kiro IDE: `.kiro/specs/taskbar-thumbnail-controls.md`, then `.kiro/steering/skinwalker-project.md`, then the `security-check` hook firing. Cuts, no typing. On-screen text: "Built with Kiro: specs · steering · hooks".]*

Raising the dead took the right tools. I built Skinwalker with Kiro. Specs described what every body part had to do. Steering kept the rules, so no monster ever forgot a button. And hooks stood guard over every commit. [YOU: one line in your own words about building with Kiro.]

*[STORY: the graveyard at dawn, one empty open grave, glowing music notes drifting out. Title card: SKINWALKER, github.com/lanly-dev/Skinwalker, "Free and open source. Make your own monster."]*

The skins are back from the dead. And this time, they brought monsters.

Skinwalker. The media player that wears monsters.

## Clips to record

| File | Shows | Who records |
|------|-------|-------------|
| `dracula-play.mp4` | Medallion press, music starts, eyes and cape react | Kiro can capture from the app |
| `dracula-controls.mp4` | Blood line drag with falling drops, hand skips a track, tool row | Kiro can capture from the app |
| `switch-frankenstein.mp4` | Skin change mid-song, mouth playlist, bolt skip, watch volume | Kiro can capture from the app |
| `switch-skeleton.mp4` | Skin change, pendant pause/resume, jaw visualizer | Kiro can capture from the app |
| `minis.mp4` | Bat, skull, heart minis; taskbar preview next button | Kiro for the minis; taskbar hover by you |
| `kiro.mp4` | Spec, steering file, hook firing in the Kiro IDE | You |

## Prompt for a video-making agent

Attach the clips above and paste:

```
Make a 16:9 1080p MP4 demo video, 2:30 to 2:45 long (hard limit: under 3:00), for "Skinwalker", a Windows music player whose skins are monsters (Dracula, Frankenstein, Skeleton) and whose body parts are the controls. It's a Kiroween 2026 hackathon entry.

HARD RULES
- Every shot of the app must come from the screen recordings I provide. Do not generate, redraw, mock up or "enhance" the app. You may trim, crop, zoom slowly (Ken Burns), and speed up waiting.
- Only the story scenes (marked STORY) may be AI-generated.
- No third-party trademarks or logos anywhere: do not show or say "Windows Media Player", Microsoft, Winamp or any real product. Old skins must be invented, generic shapes.
- No copyrighted music. Use only the audio from my recordings (the app's own bundled tracks) as the soundtrack, ducked under the narration.
- No real desktop, usernames, file paths or other windows visible. If any appear in my clips, crop or blur them.
- Show the app working within the first 10 seconds.

STYLE FOR STORY SCENES
Dark gothic digital painting, rich shadows, moonlit blue and blood-red accents, soft volumetric light, cinematic. No text, no logos, no real software interfaces.

NARRATION VOICE
Deep, warm male storyteller, like a late-night horror radio host telling a campfire tale. Slow, calm, short pauses between paragraphs, playful menace, never shouting.

SCRIPT (narration in quotes; shots in brackets; files are my attachments)

[APP: dracula-play.mp4. Dracula on a dark background, medallion clicked, music starts, eyes glow, cape spectrum moves. Let 3 seconds of music play before the voice.]
"This is Skinwalker. A music player that wears monsters."

[STORY: an early-2000s computer desktop at night; strange, organic, shaped music-player skins float on it: chrome blobs, curved alien-like shells with glowing eye-like speakers, swirling orbs. Invented designs, playful and alive.]
"Long ago, music players had skins. Strange shapes that lived on your desktop: chrome, glowing eyes, curves where no window should have curves."

[STORY: the shaped skins crack and fade to gray, replaced by plain flat gray rectangles; transition to a misty moonlit graveyard with tombstones shaped like the old curved skins.]
"Then, one by one, the skins died. Players turned into flat gray rectangles, and the old skins were buried and forgotten."

[STORY: Halloween night in that graveyard, lightning, the soil cracks open and a shadowy shape-shifter with glowing amber eyes claws out, its outline flickering between a caped vampire, a stitched giant and a skeleton.]
"But on Halloween night, something dug its way back out. A skinwalker. It doesn't have a body of its own. It wears whatever it finds."

[APP: dracula-controls.mp4. Blood line dragged, drops fall; crossed hand clicked, track changes; tool row revealed.]
"First, it found the Count. Now his medallion plays the music. His blood line is the seek bar; drag it, and the blood follows. His crossed hands turn to the next song, and his cape moves with every beat."

[APP: switch-frankenstein.mp4. Skin changes mid-song, music keeps playing; mouth-mask playlist, neck bolt skips, watch volume.]
"Then it slipped into a body stitched together from dead parts, just like itself. And the song didn't stop. It only changed bodies. His eye plays and pauses. The playlist glows inside his mask. A neck bolt skips the track, and the watch in his fist turns up the volume."

[APP: switch-skeleton.mp4. Skeleton appears; pendant pauses and resumes; jaw visualizer dances.]
"Last, it found nothing but bones. But bones still keep time. The pendant plays, the jaw sings along, and the board it holds carries every song."

[APP: minis.mp4. Quick cuts: Dracula becomes a bat, the skull, the stitched heart; taskbar hover with the next button pressed.]
"And when you need them small, they shrink down and follow you home."

[APP: kiro.mp4. The project open in the Kiro IDE: a spec file, the steering file, a hook firing. Add on-screen text: "Built with Kiro: specs · steering · hooks".]
"Raising the dead took the right tools. I built Skinwalker with Kiro. Specs described what every body part had to do. Steering kept the rules, so no monster ever forgot a button. And hooks stood guard over every commit."

[STORY: the graveyard at dawn, mist lifting, one empty open grave with faint glowing music notes drifting out. Then title card over it: "SKINWALKER", below it "github.com/lanly-dev/Skinwalker", and "Free and open source. Make your own monster."]
"The skins are back from the dead. And this time, they brought monsters. Skinwalker. The media player that wears monsters."

EDITING
Jump cuts, no dead air, no loading screens. Fade between STORY and APP shots. Final title card holds 4 seconds. Export MP4, H.264, 1080p, 30 fps.
```

## Checklist before upload

- Video under 3:00, public on YouTube.
- Audio is only the bundled tracks plus narration. Credit Kevin MacLeod (incompetech.com, CC BY 4.0) in the YouTube description if "Baba Yaga", "Darkling" or "Thief in the Night" is heard.
- No trademarks, logos or real product skins in any frame; regenerate any story frame that resembles one.
- No personal info on screen.
- Devpost disclosures mention the AI-generated story scenes and narration voice.
