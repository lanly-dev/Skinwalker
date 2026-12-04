import sys, os
sys.path.insert(0, "/tmp/xlib")
os.environ["DISPLAY"] = ":99"
from Xlib import display, X
from PIL import Image

dpy = display.Display()
root = dpy.screen().root

def set_wallpaper(path):
    im = Image.open(path).convert("RGB")
    im = im.convert("RGBX")
    w, h = im.size
    pix = root.create_pixmap(w, h, dpy.screen().root_depth)
    gc = pix.create_gc()
    data = im.tobytes()
    strip = 32
    for y in range(0, h, strip):
        hh = min(strip, h - y)
        pix.put_image(gc, 0, y, w, hh, X.ZPixmap, dpy.screen().root_depth, 0, data[y * w * 4:(y + hh) * w * 4])
    root.change_attributes(background_pixmap=pix)
    root.clear_area()
    dpy.set_close_down_mode(1)  # RetainPermanent
    dpy.flush()
    print("wallpaper set", pix.id)

def find_window(title_part):
    best = None
    for c in root.query_tree().children:
        try:
            g = c.get_geometry()
        except Exception:
            continue
        if g.width > 100 and g.height > 100:
            if best is None or g.width * g.height > best[0]:
                best = (g.width * g.height, c)
    return best[1] if best else None

def move_window(win, x, y):
    win.configure(x=x, y=y)
    dpy.flush()
    g = win.get_geometry()
    print("window now at", g.x, g.y, g.width, g.height)

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "wallpaper": set_wallpaper(sys.argv[2])
    elif cmd == "move":
        w = find_window("Skinwalker")
        print("found:", w)
        if w: move_window(w, int(sys.argv[2]), int(sys.argv[3]))
    elif cmd == "where":
        w = find_window("Skinwalker")
        if w:
            g = w.get_geometry()
            print("at", g.x, g.y, g.width, g.height)
        else: print("not found")
