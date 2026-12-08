// Guard against layers drifting apart at different zoom levels / display scales.
// (2026-12-08: the GPU shadows were scaled by devicePixelRatio, so at 80% zoom they floated up into the sky
// and at 125% they slid onto the path. Run this after touching any canvas, shader or sizing code.)
//
// Renders the hill (index.html) at 1440×900 CSS px with devicePixelRatio 0.67, 0.8, 0.9, 1, 1.25, 1.5 and 2,
// by day and at night, with reduced motion (no sway, drift or bees), shrinks every shot to the same small size
// and compares it with the 100% shot. A layer that drifts makes a big difference; plain resolution changes don't.
// Needs a local server: the my-website-local preview (:5177), or set BASE.
// Run: node tools/check-scale.js            (exits 1 and names the bad scales if any fail)
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");
const BASE = process.env.BASE || "http://localhost:5177/";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const SCALES = [0.67, 0.8, 0.9, 1, 1.25, 1.5, 2];
const LIMIT = 1.6; // % of pixels allowed to differ strongly (summed RGB difference over 60) from the 100% shot
const W = 1440, H = 900, SW = 360, SH = 225;
const PORT = 9300 + Math.floor(Math.random() * 300);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(CHROME, ["--headless=new", "--hide-scrollbars", `--remote-debugging-port=${PORT}`, `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), "scale-"))}`, "about:blank"], { stdio: "ignore" });

(async () => {
  let url;
  for (let i = 0; i < 50 && !url; i++) { try { url = (await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()).webSocketDebuggerUrl; } catch { await wait(200); } }
  const ws = new WebSocket(url); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pending = new Map(), listeners = [];
  ws.onmessage = (m) => { const msg = JSON.parse(m.data); if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(msg.error.message)) : res(msg.result); } else listeners.forEach((f) => f(msg)); };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId: s } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Page.enable", {}, s);
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, s);
  const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, s)).result.value;

  // shrink a shot to SW×SH and hand back its pixels (done in the page, so no image library is needed)
  const shrink = (b64) => evaluate(`(async () => {
    const i = new Image(); i.src = "data:image/png;base64,${b64}"; await i.decode();
    const c = document.createElement("canvas"); c.width = ${SW}; c.height = ${SH};
    const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(i, 0, 0, ${SW}, ${SH});
    return Array.from(g.getImageData(0, 0, ${SW}, ${SH}).data);
  })()`);

  const shoot = async (dpr, theme) => {
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: dpr, mobile: false }, s);
    await send("Page.addScriptToEvaluateOnNewDocument", { source: `try { localStorage.setItem("theme", "${theme}"); sessionStorage.setItem("greeted", "1"); } catch (e) {}` }, s);
    const loaded = new Promise((res) => listeners.push((m) => m.method === "Page.loadEventFired" && m.sessionId === s && res()));
    await send("Page.navigate", { url: BASE }, s);
    await loaded;
    await wait(4500); // fonts, the scene paint and the loader
    const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: W, height: H, scale: 1 } }, s);
    return shot.data;
  };

  const bad = [];
  for (const theme of ["day", "night"]) {
    const ref = await shrink(await shoot(1, theme));
    for (const dpr of SCALES) {
      if (dpr === 1) continue;
      const px = await shrink(await shoot(dpr, theme));
      let big = 0;
      for (let i = 0; i < px.length; i += 4) if (Math.abs(px[i] - ref[i]) + Math.abs(px[i + 1] - ref[i + 1]) + Math.abs(px[i + 2] - ref[i + 2]) > 60) big++;
      const d = (100 * big) / (px.length / 4), ok = d <= LIMIT;
      console.log(`${ok ? "ok  " : "FAIL"} ${theme.padEnd(5)} ${String(Math.round(dpr * 100)).padStart(3)}%  ${d.toFixed(2)}% of pixels differ`);
      if (!ok) bad.push(`${theme} ${Math.round(dpr * 100)}%`);
    }
  }
  ws.close(); chrome.kill();
  if (bad.length) { console.log("\nLayers drift at: " + bad.join(", ")); process.exit(1); }
  console.log("\nEvery scale matches 100%.");
  process.exit(0);
})().catch((e) => { console.error(e); chrome.kill(); process.exit(2); });
