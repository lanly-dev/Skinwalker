const fs = require("fs");
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function main() {
  const list = await (await fetch("http://localhost:9222/json/list")).json();
  const page = list.find(t => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0; const pending = new Map();
  const send = (m, p = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result); } };
  await new Promise(r => ws.onopen = r);
  await send("Page.enable");
  const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 200)); return r.result.value; };
  const click = (sel) => ev(`document.querySelector(${JSON.stringify(sel)}).click()`);
  console.log("start:", await ev("document.querySelector('.skin').className"), await ev("innerWidth + 'x' + innerHeight"));
  await click("[aria-label='Change skin']"); await sleep(1500);
  // play Darkling from the board (row index 4)
  await ev("document.querySelectorAll('.sk-row')[4].click()"); await sleep(600);
  await click(".sk-tool-mini"); await sleep(1500);
  console.log("mini:", await ev("innerWidth + 'x' + innerHeight"), await ev("document.querySelector('.skin').className"));
  const t0 = Date.now(); const stamps = [];
  let n = 0;
  while (Date.now() - t0 < 9000) {
    const shot = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(`cap-skullx2/frames/f${String(n).padStart(3, "0")}.png`, Buffer.from(shot.data, "base64"));
    stamps.push((Date.now() - t0) / 1000);
    n++;
    await sleep(110);
  }
  fs.writeFileSync("cap-skullx2/frames.json", JSON.stringify(stamps));
  console.log("captured", n, "frames");
  await click(".sk-mini-restore"); await sleep(1500);
  await click(".sk-tool-skin"); await sleep(1500);
  await click(".fr-pin-skin"); await sleep(1500);
  console.log("restored:", await ev("innerWidth + 'x' + innerHeight"), await ev("document.querySelector('.skin').className"));
  ws.close(); process.exit(0);
}
main().catch(e => { console.error("FAIL", e); process.exit(1); });
