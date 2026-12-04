import sys, os, json, socket, time, threading
sys.path.insert(0, "/tmp/xlib")
os.environ["DISPLAY"] = ":99"
from Xlib import display, X
from Xlib.ext import xtest

SOCK = "/tmp/hand.sock"
dpy = display.Display()
root = dpy.screen().root
p = root.query_pointer()
cur = [p.root_x, p.root_y]
lock = threading.Lock()

def motion(x, y):
    xtest.fake_input(dpy, X.MotionNotify, detail=0, x=int(x), y=int(y))
    dpy.flush()
    cur[0], cur[1] = int(x), int(y)

def glide(x, y, dur):
    x0, y0 = cur
    steps = max(2, int(dur / 0.008))
    for i in range(1, steps + 1):
        t = i / steps
        e = t * t * (3 - 2 * t)  # smoothstep
        motion(x0 + (x - x0) * e, y0 + (y - y0) * e)
        time.sleep(0.008)

def button(down):
    xtest.fake_input(dpy, X.ButtonPress if down else X.ButtonRelease, detail=1)
    dpy.flush()

def handle(cmd):
    c = cmd.get("cmd")
    if c == "warp":
        motion(cmd["x"], cmd["y"])
    elif c == "glide":
        glide(cmd["x"], cmd["y"], cmd.get("dur", 0.55))
    elif c == "click":
        button(True); time.sleep(0.07); button(False)
    elif c == "down":
        button(True)
    elif c == "up":
        button(False)
    elif c == "pos":
        return {"x": cur[0], "y": cur[1]}
    return {"ok": True}

try: os.unlink(SOCK)
except FileNotFoundError: pass
srv = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
srv.bind(SOCK); srv.listen(1)
print("hand daemon listening", flush=True)
conn, _ = srv.accept()
buf = b""
while True:
    data = conn.recv(4096)
    if not data: break
    buf += data
    while b"\n" in buf:
        line, buf = buf.split(b"\n", 1)
        if not line.strip(): continue
        with lock:
            try: res = handle(json.loads(line))
            except Exception as e: res = {"error": str(e)}
        conn.sendall((json.dumps(res) + "\n").encode())
conn.close()
