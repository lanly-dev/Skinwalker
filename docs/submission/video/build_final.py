"""Final assembly of Skinwalker-demo-combined.mp4 (2:13) — the submitted demo.

Run from the video workspace. Inputs (built by the other scripts here):
  - Skinwalker-demo-final2.mp4  the card cut (in the files folder)
  - desktop2-video.mp4          desktop tour segment (render_desktop2.py)
  - card2.mp4                   end card (make_card2.py)
  - tracks/baba-yaga.mp3        the continuous music bed (from the app repo)

Steps: trim the card cut's inactive heads (keeping every scene dissolve),
speed the desktop tour to ~1.59x, crossfade skull -> desktop, append the
end card, lay the music uncut underneath.
"""
import subprocess, sys

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print("FAILED:", " ".join(cmd[:6]), "...\n", r.stderr[-1200:]); sys.exit(1)
    return r

def dur(path):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
               "-of", "csv", path]).stdout.strip()
    return float(out.split(",")[1])

# 1. card cut, trimmed (segments kept from the card cut, in seconds)
KEEP = [(0, 3.6), (4.6, 7.3), (12.3, 18.7), (19.5, 25.1),
        (26.9, 42.6), (43.6, 45.2), (49.0, 61.5), (62.3, 64.2)]
fc = []
for i, (a, b) in enumerate(KEEP):
    fc.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}]")
fc.append("".join(f"[v{i}]" for i in range(len(KEEP))) + f"concat=n={len(KEEP)}:v=1[v]")
run(["ffmpeg", "-y", "-v", "error", "-i", "Skinwalker-demo-final2.mp4",
     "-filter_complex", ";".join(fc), "-map", "[v]", "-r", "30",
     "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
     "-pix_fmt", "yuv420p", "part1.mp4"])

# 2. desktop tour at ~1.59x
run(["ffmpeg", "-y", "-v", "error", "-i", "desktop2-video.mp4", "-vf",
     "setpts=PTS/1.5891,format=yuv420p", "-r", "30", "-c:v", "libx264",
     "-preset", "veryfast", "-crf", "16", "desktop-fast.mp4"])

# 3. crossfade into the desktop part, then the end card
p1 = dur("part1.mp4")
run(["ffmpeg", "-y", "-v", "error", "-i", "part1.mp4", "-i", "desktop-fast.mp4",
     "-i", "card2.mp4", "-filter_complex",
     f"[0:v][1:v]xfade=transition=fade:duration=0.6:offset={p1 - 0.6:.2f}[x];"
     "[x][2:v]concat=n=2:v=1[v]",
     "-map", "[v]", "-r", "30", "-c:v", "libx264", "-preset", "veryfast",
     "-crf", "16", "-pix_fmt", "yuv420p", "combined-v.mp4"])

# 4. one continuous music track, faded at the end card
total = dur("combined-v.mp4")
run(["ffmpeg", "-y", "-v", "error", "-i", "combined-v.mp4", "-i", "tracks/baba-yaga.mp3",
     "-filter_complex", f"[1:a]volume=0.9,afade=t=out:st={total - 4.1:.2f}:d=4[a]",
     "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
     "-t", f"{total:.3f}", "Skinwalker-demo-combined.mp4"])
print("done:", total, "s")
