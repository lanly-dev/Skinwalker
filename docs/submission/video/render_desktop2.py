import subprocess, json, sys
import numpy as np
from PIL import Image

W = "."
RAW = f"{W}/desktop-raw9.mp4"
PATCH = (824, 399, 272, 281)
SEG = (56.63, 61.88)          # output-timeline skull composite window
BASE_DUR = 124.9
FPS = 30

def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        print("FAILED:", " ".join(cmd[:6]), "...\n", r.stderr[-1500:]); sys.exit(1)
    return r

# ---------- 1. base: open at video 5.0, cut the skull-restore dead time ----------
run(["ffmpeg", "-y", "-v", "error", "-i", RAW, "-filter_complex",
     "[0:v]trim=5.0:65.7,setpts=PTS-STARTPTS[a];[0:v]trim=75.9:140.1,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1[v]",
     "-map", "[v]", "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
     "-pix_fmt", "yuv420p", f"{W}/base2.mp4"])
print("base2 done")

# ---------- 2. skull composite ----------
px, py, pw, ph = PATCH
seg_dur = SEG[1] - SEG[0]
stamps = json.load(open(f"{W}/cap-skullx2/frames.json"))
skull_imgs = []
for i in range(len(stamps)):
    im = Image.open(f"{W}/cap-skullx2/frames/f{i:03d}.png").convert("RGBA")
    skull_imgs.append(np.asarray(im).astype(np.float32))
print("skull frames:", len(skull_imgs))

def extract_frames():
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", str(SEG[0]), "-i", f"{W}/base2.mp4",
                          "-t", str(seg_dur), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         stdout=subprocess.PIPE)
    while True:
        buf = p.stdout.read(1920 * 1080 * 3)
        if len(buf) < 1920 * 1080 * 3: break
        yield np.frombuffer(buf, dtype=np.uint8).reshape(1080, 1920, 3).copy()
    p.wait()

ref = None
for fr in extract_frames():
    patch = fr[py:py + ph, px:px + pw].astype(np.int16)
    ref = patch if ref is None else np.minimum(ref, patch)
print("ref computed")

enc = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                        "-s", "1920x1080", "-r", "30", "-i", "-", "-c:v", "libx264",
                        "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", f"{W}/seg2.mp4"],
                       stdin=subprocess.PIPE)
for i, fr in enumerate(extract_frames()):
    t = i / FPS
    si = min(range(len(stamps)), key=lambda j: abs(stamps[j] - t))
    sk = skull_imgs[si]
    base_patch = fr[py:py + ph, px:px + pw].astype(np.float32)
    alpha = sk[:, :, 3:4] / 255.0
    comp = sk[:, :, :3] * alpha + base_patch * (1 - alpha)
    diff = fr[py:py + ph, px:px + pw].astype(np.int16) - ref
    mask = (np.abs(diff) > 45).any(axis=2)
    mask |= np.roll(mask, 1, 0) | np.roll(mask, -1, 0) | np.roll(mask, 1, 1) | np.roll(mask, -1, 1)
    comp[mask] = base_patch[mask]
    fr[py:py + ph, px:px + pw] = np.clip(comp, 0, 255).astype(np.uint8)
    enc.stdin.write(fr.tobytes())
enc.stdin.close(); enc.wait()
print("seg2 done")

# ---------- 3. join pre + seg + post (fade out at the end) ----------
fade_st = BASE_DUR - SEG[1] - 0.7
run(["ffmpeg", "-y", "-v", "error", "-i", f"{W}/base2.mp4", "-i", f"{W}/seg2.mp4", "-filter_complex",
     f"[0:v]trim=0:{SEG[0]},setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];"
     f"[0:v]trim={SEG[1]}:{BASE_DUR},setpts=PTS-STARTPTS,fade=t=out:st={fade_st:.2f}:d=0.7[c];"
     "[a][b][c]concat=n=3:v=1[v]",
     "-map", "[v]", "-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
     "-pix_fmt", "yuv420p", f"{W}/desktop2-video.mp4"])
print("desktop2 video done")

# ---------- 4. audio: bed + narration (runs 5 s long, under the end card) ----------
sched = {"d01": 0.6, "d02": 10.5, "d03": 16.4, "d04": 29.8, "d05": 39.4,
         "d06": 55.9, "d07": 70.7, "d08": 86.3, "d09": 96.4, "d10": 105.4}
cmd = ["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1",
       "-i", "../skinwalker-live/public/tracks/baba-yaga.mp3"]
for k in sched: cmd += ["-i", f"{W}/vod/{k}.mp3"]
fc = ["[0:a]volume=0.10,afade=t=out:st=125.9:d=4[bed]"]
for i, (k, st) in enumerate(sched.items(), 1):
    ms = int(st * 1000)
    fc.append(f"[{i}:a]adelay={ms}|{ms}[v{i}]")
fc.append("[bed]" + "".join(f"[v{i}]" for i in range(1, len(sched) + 1)) +
          f"amix=inputs={len(sched) + 1}:normalize=0[a]")
cmd += ["-filter_complex", ";".join(fc), "-map", "[a]", "-t", "129.9", "-c:a", "aac", "-b:a", "192k",
        f"{W}/desktop2-audio.m4a"]
run(cmd)
print("desktop2 audio done")
r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv", f"{W}/desktop2-video.mp4"])
print("VIDEO DUR:", r.stdout.strip())
