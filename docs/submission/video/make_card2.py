import subprocess, sys
from PIL import Image, ImageDraw, ImageFont

W = "."
PIRATA = f"{W}/pirata-one.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANSB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
GOLD = (233, 201, 115); KICK = (196, 158, 94); RED = (154, 44, 44)
WHITE = (238, 238, 238); MUTE = (178, 178, 178)

bg = Image.open(f"{W}/reorder/demo-background.png").convert("RGB").resize((1920, 1080))
d = ImageDraw.Draw(bg)
CX = 960

def centered(text, y, font, fill, tracking=0):
    if tracking:
        widths = [d.textlength(ch, font=font) for ch in text]
        total = sum(widths) + tracking * (len(text) - 1)
        x = CX - total / 2
        for ch, w in zip(text, widths):
            d.text((x, y), ch, font=font, fill=fill)
            x += w + tracking
    else:
        w = d.textlength(text, font=font)
        d.text((CX - w / 2, y), text, font=font, fill=fill)

def fit_font(path, text, size, max_w):
    while size > 10:
        f = ImageFont.truetype(path, size)
        if d.textlength(text, font=f) <= max_w: return f
        size -= 2
    return ImageFont.truetype(path, 10)

# ---- one grouped body, centered on screen ----
title_f = fit_font(PIRATA, "SKINWALKER", 110, 900)
centered("SKINWALKER", 194, title_f, GOLD)
tw = d.textlength("SKINWALKER", font=title_f)
d.rectangle([CX - tw / 2, 330, CX + tw / 2, 336], fill=RED)
centered("Three monsters. One music player.", 360, ImageFont.truetype(SANS, 34), WHITE)
centered("github.com/lanly-dev/Skinwalker", 416, ImageFont.truetype(SANSB, 30), GOLD)
centered("OPEN SOURCE · MIT", 470, ImageFont.truetype(SANSB, 23), KICK, tracking=6)
centered('Music: Kevin MacLeod — "Baba Yaga" (incompetech.com), CC BY 4.0', 538,
         ImageFont.truetype(SANS, 21), MUTE)
centered("Seek sounds: Pixabay Content License · Art and code by the Skinwalker project", 572,
         ImageFont.truetype(SANS, 21), MUTE)
centered("Recorded from the running desktop app", 606, ImageFont.truetype(SANS, 21), MUTE)
icon = Image.open("../skinwalker-live/resources/icon.png").convert("RGBA").resize((150, 153))
bg.paste(icon, (960 - 75, 668), icon)
bg.save(f"{W}/card2.png")

r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-loop", "1", "-i", f"{W}/card2.png",
                    "-t", "5", "-r", "30", "-vf", "fade=t=in:st=0:d=0.6,format=yuv420p",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", f"{W}/card2.mp4"],
                   capture_output=True, text=True)
if r.returncode != 0:
    print(r.stderr[-800:]); sys.exit(1)
print("card2 done")
