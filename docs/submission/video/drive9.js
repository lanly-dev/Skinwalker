// Skinwalker DESKTOP take: real X cursor via the hand daemon (XTest),
// CDP used only to probe geometry/state. One continuous session.
const fs = require("fs");
const net = require("net");
const { execSync } = require("child_process");
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const T0 = Date.now();
const marks = [];
const MARKS_PATH = "./desktop-marks9.json";
const mark = (name) => { const t = (Date.now() - T0) / 1000; marks.push({ t: +t.toFixed(2), name }); try { fs.writeFileSync(MARKS_PATH, JSON.stringify({ t0epoch: T0 / 1000, marks }, null, 1)); } catch {} console.log("MARK", name, t.toFixed(2)); };

// ---------- hand daemon ----------
const hand = net.createConnection("/tmp/hand.sock");
let handBuf = ""; const handWaiters = [];
hand.on("data", (d) => {
  handBuf += d.toString();
  let i;
  while ((i = handBuf.indexOf("\n")) >= 0) {
    const line = handBuf.slice(0, i); handBuf = handBuf.slice(i + 1);
    const w = handWaiters.shift(); if (w) w(JSON.parse(line));
  }
});
const cmd = (o) => new Promise(res => { handWaiters.push(res); hand.write(JSON.stringify(o) + "\n"); });

// ---------- window origin (screen coords of page 0,0) ----------
function origin() {
  const out = execSync("python3 ./xutil.py where").toString();
  const m = out.match(/at (\d+) (\d+) (\d+) (\d+)/);
  if (!m) throw new Error("window not found: " + out);
  return { x: +m[1], y: +m[2], w: +m[3], h: +m[4] };
}
let ORG = origin();
console.log("origin", ORG);
const S = (px, py) => ({ x: ORG.x + px, y: ORG.y + py });

// ---------- CDP (probe only) ----------
let ws, msgId = 0; const pending = new Map();
async function cdpConnect() {
  const list = await (await fetch("http://localhost:9222/json/list")).json();
  const page = list.find(t => t.type === "page");
  ws = new WebSocket(page.webSocketDebuggerUrl);
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); } };
  await new Promise(r => ws.onopen = r);
}
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++msgId; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result.value; };
const rectOf = (sel, idx = 0) => ev(`(() => { const els = document.querySelectorAll(${JSON.stringify(sel)}); const el = els[${idx}]; if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; })()`);
const rectOfLabel = (txt) => ev(`(() => { const el = [...document.querySelectorAll('button, [role="button"]')].find(b => (b.getAttribute('aria-label') || '').includes(${JSON.stringify(txt)})); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; })()`);
const size = () => ev(`innerWidth + 'x' + innerHeight`);
async function waitSize(pred, label, timeout = 9000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) { const s = await size(); if (pred(s)) { console.log("size ok:", s, label); return s; } await sleep(250); }
  throw new Error("waitSize timeout: " + label + " last=" + (await size()));
}

// ---------- input via hand ----------
async function glidePage(px, py, dur = 0.55) { const s = S(px, py); await cmd({ cmd: "glide", x: s.x, y: s.y, dur }); }
async function clickPage(px, py, dur = 0.55) { await glidePage(px, py, dur); await sleep(120); await cmd({ cmd: "click" }); }
async function clickRect(r, dur = 0.55) { await clickPage(r.cx, r.cy, dur); }
async function dragPage(x1, y1, x2, y2, dur = 0.8) {
  await glidePage(x1, y1, 0.5); await sleep(100);
  await cmd({ cmd: "down" }); await sleep(90);
  const s = S(x2, y2); await cmd({ cmd: "glide", x: s.x, y: s.y, dur });
  await sleep(90); await cmd({ cmd: "up" });
}


async function restoreFromMini() {
  const before = await size();
  let r = await rectOfLabel("Back to the full player");
  if (!r) r = await rectOf('[class*="mini-restore"]');
  if (!r) { const s = before.split("x").map(Number); r = { cx: s[0] / 2, cy: s[1] / 2 }; }
  for (let attempt = 0; attempt < 3; attempt++) {
    await clickRect(r, 0.4);
    await sleep(1100);
    if ((await size()) !== before) return;
  }
  // last resort: synthetic click while the visible cursor sits on the button
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: r.cx, y: r.cy });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: r.cx, y: r.cy, button: "left", clickCount: 1 });
  await sleep(80);
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: r.cx, y: r.cy, button: "left", clickCount: 1 });
  await sleep(1100);
}

async function main() {
  await new Promise(r => hand.on("connect", r));
  await cdpConnect();
  console.log("start size:", await size());
  // park the cursor on the desktop, bottom-right of the window
  await cmd({ cmd: "warp", x: 1245, y: 905 });
  mark("start");
  await sleep(1200);

  // --- Dracula ---
  let r = await rectOfLabel("Darkling") || await rectOf(".dr-track", 4);
  await clickRect(r); mark("play-darkling");
  await sleep(6000);
  r = (await rectOfLabel("Pause")) || { cx: 240, cy: 271 };
  await clickRect(r); mark("pause");
  await sleep(1300);
  r = (await rectOfLabel("Play")) || { cx: 240, cy: 271 };
  await clickRect(r); mark("resume");
  await sleep(2000);
  r = await rectOf(".dr-seek");
  await dragPage(r.x + 12, r.cy, r.x + r.w * 0.75, r.cy, 0.8); mark("seek");
  await sleep(3000);
  // hover the crossed hands (prev / next) so their hover states show
  const dw = (await size()).split("x").map(Number)[0];
  const dx = (dw - 480) / 2;
  r = (await rectOfLabel("Next track")) || { cx: 329 + dx, cy: 567 };
  await glidePage(r.cx, r.cy, 0.55); mark("hover-next-hand");
  await sleep(1300);
  r = (await rectOfLabel("Previous track")) || { cx: 141 + dx, cy: 559 };
  await glidePage(r.cx, r.cy, 0.55); mark("hover-prev-hand");
  await sleep(1300);
  r = (await rectOfLabel("Change skin")) || { cx: 210, cy: 487 };
  await clickRect(r); mark("to-skeleton");
  await waitSize(s => s === "960x640", "skeleton");
  ORG = origin(); console.log("origin", ORG);
  await sleep(1500);

  // --- Skeleton ---
  await clickPage(480, 300); mark("sk-pause");
  await sleep(1300);
  await clickPage(480, 300); mark("sk-resume");
  await sleep(1500);
  r = await rectOf(".sk-row", 2);
  await clickRect(r); mark("sk-widow");
  await sleep(4500);
  // hover parade across five Skeleton controls
  const parade = [[".sk-pendant", 480, 300], [".sk-prev", 0, 0], [".sk-next", 0, 0], [".sk-volume", 0, 0], [".sk-mute", 0, 0]];
  for (const [sel, fx, fy] of parade) {
    const rr = (await rectOf(sel)) || (fx ? { cx: fx, cy: fy } : null);
    if (!rr) continue;
    await glidePage(rr.cx, rr.cy, 0.45);
    await sleep(750);
  }
  mark("hover-parade");
  r = await rectOf(".sk-tool-mini");
  await clickRect(r); mark("skull-mini");
  await waitSize(s => s === "272x281", "skull mini");
  ORG = origin(); console.log("origin", ORG);
  await sleep(3500);
  await restoreFromMini();
  await waitSize(s => s === "960x640", "skeleton back");
  ORG = origin(); console.log("origin", ORG);
  await sleep(800);
  r = await rectOf(".sk-tool-skin");
  await clickRect(r); mark("to-frank");
  await waitSize(s => s !== "960x640" && s !== "272x281", "frank size");
  ORG = origin(); console.log("origin", ORG);
  await sleep(1500);

  // --- Frankenstein ---
  r = await rectOf(".fr-mouth-row", 0);
  await clickRect(r); mark("fr-play");
  await sleep(3500);
  r = await rectOf(".fr-play");
  await clickRect(r); mark("fr-pause");
  await sleep(1300);
  await clickRect(r); mark("fr-resume");
  await sleep(1500);
  r = await rectOf(".fr-bolt.fr-next");
  await clickRect(r); mark("fr-next");
  await sleep(3500);
  r = await rectOf(".fr-watch");
  await glidePage(r.cx, r.cy, 0.55); mark("hover-watch");
  await sleep(1100);
  await cmd({ cmd: "down" }); await sleep(90); mark("fr-vol");
  { const s1 = S(r.cx + 80, r.cy); await cmd({ cmd: "glide", x: s1.x, y: s1.y, dur: 1.0 }); }
  await sleep(350);
  { const s2 = S(r.cx + 45, r.cy); await cmd({ cmd: "glide", x: s2.x, y: s2.y, dur: 0.5 }); }
  await sleep(120); await cmd({ cmd: "up" });
  await sleep(2500);
  r = await rectOf(".fr-pin-mini");
  await clickRect(r); mark("heart-mini");
  await waitSize(s => { const [w, h] = s.split("x").map(Number); return w < 400 && h < 400; }, "heart mini");
  ORG = origin(); console.log("origin", ORG);
  await sleep(3500);
  await restoreFromMini();
  await waitSize(s => { const [w, h] = s.split("x").map(Number); return w > 400; }, "frank back");
  ORG = origin(); console.log("origin", ORG);
  await sleep(800);
  r = await rectOf(".fr-pin-skin");
  await clickRect(r); mark("to-dracula");
  await waitSize(s => s.endsWith("x720"), "dracula back");
  ORG = origin(); console.log("origin", ORG);
  await sleep(1500);

  // --- Bat mini + close ---
  r = (await rectOfLabel("Mini bat player")) || { cx: 266, cy: 487 };
  await clickRect(r); mark("bat-mini");
  await waitSize(s => { const [w, h] = s.split("x").map(Number); return w < 400 && h < 400; }, "bat mini");
  ORG = origin(); console.log("origin", ORG);
  await sleep(3500);
  await restoreFromMini();
  await waitSize(s => s.endsWith("x720"), "dracula final");
  ORG = origin(); console.log("origin", ORG);
  await sleep(1500);
  // glide out of the window and rest on the desktop
  await cmd({ cmd: "glide", x: 1560, y: 880, dur: 0.9 });
  mark("end");
  await sleep(1500);

  fs.writeFileSync("./desktop-marks9.json",
    JSON.stringify({ t0epoch: T0 / 1000, marks }, null, 1));
  console.log("DONE");
  ws.close(); hand.end();
  process.exit(0);
}
main().catch(e => { console.error("FAIL", e); try { fs.writeFileSync("./desktop-marks9.json", JSON.stringify({ t0epoch: T0 / 1000, marks, error: String(e) }, null, 1)); } catch {} process.exit(1); });
