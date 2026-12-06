// The door to the playground: a paper plane resting on the hill's grass.
// Click it: it takes off to the right, goes round the sky, comes back in from the
// left growing until it fills the screen, unfolds flat into one sheet of paper and
// the playground opens; there that sheet tears down the middle (playground's play.js).
(() => {
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const URL_PLAYGROUND = local ? "http://localhost:5176/" : "https://rohitgentyal-playground.vercel.app/";
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // a paper dart seen from above, nose to the right, painted like the hill: the cloud's
  // creams and shades, soft brushy edges (a slight displacement), a few light dabs
  // along the lit edge, no outline anywhere
  const DART = `<svg viewBox="0 0 100 60" aria-hidden="true">
    <defs>
      <linearGradient id="pl-lit" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fbfaea"/><stop offset="1" stop-color="#f0ecd2"/></linearGradient>
      <linearGradient id="pl-shade" x1="0" y1="0" x2=".15" y2="1"><stop offset="0" stop-color="#e3e3cc"/><stop offset="1" stop-color="#c9d3c4"/></linearGradient>
      <filter id="pl-brush" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="7"/>
        <feDisplacementMap in="SourceGraphic" scale="2.6"/>
      </filter>
    </defs>
    <g filter="url(#pl-brush)">
      <path d="M100 30 0 0 16 30Z" fill="url(#pl-lit)"/>
      <path d="M100 30 0 60 16 30Z" fill="url(#pl-shade)"/>
      <path d="M16 30 100 30 30 37Z" fill="#b9c6b6" opacity=".55"/>
      <path d="M100 30 22 4" stroke="#d8d6bc" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
      <path d="M8 4 40 13M46 15 70 22" stroke="#fffdf2" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>
      <path d="M100 30 22 56" stroke="#b5c0b0" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
    </g></svg>`;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "plane";
  btn.setAttribute("aria-label", "Open my playground: things I built with AI tools");
  btn.innerHTML = `<span class="plane-shadow"></span><span class="plane-body">${DART}</span><span class="plane-tag" aria-hidden="true">Playground</span>`;
  btn.hidden = true;
  hero.appendChild(btn);

  function place() {
    const p = window.hillPlane;
    if (!p) return;
    btn.style.left = p.x + "px";
    btn.style.top = p.y + "px";
    btn.style.setProperty("--s", p.s.toFixed(3));
    btn.hidden = false;
  }
  window.addEventListener("hillplane", place);
  place();

  // ------------------------------------------------------------ flight
  // Catmull-Rom through waypoints: smooth, and the plane's heading follows the line
  const spline = (P, t) => {
    const n = P.length - 1, f = Math.min(t, 0.9999) * n, i = Math.floor(f), u = f - i;
    const p0 = P[Math.max(i - 1, 0)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(i + 2, n)];
    const c = (a, b, c2, d) => 0.5 * (2 * b + (-a + c2) * u + (2 * a - 5 * b + 4 * c2 - d) * u * u + (-a + 3 * b - 3 * c2 + d) * u * u * u);
    return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])];
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mix = (a, b, k) => a + (b - a) * k;
  const easeIn = (t) => t * t * (0.55 + 0.45 * t);
  const easeOut = (t) => 1 - Math.pow(1 - t, 2.2);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const angDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

  let flying = false;
  function fly() {
    if (flying) return;
    if (reduce) { location.href = URL_PLAYGROUND; return; }
    flying = true;
    const W = innerWidth, H = innerHeight;
    const body = btn.querySelector(".plane-body");
    const r = body.getBoundingClientRect();
    const w0 = Math.max(btn.offsetWidth, 40), h0 = w0 * 0.6;
    const start = [r.left + r.width / 2, r.top + r.height / 2];

    const layer = document.createElement("div");
    layer.className = "flight";
    layer.innerHTML = `<svg class="flight-trail" width="${W}" height="${H}"><polyline/></svg><div class="flight-plane">${DART.replace(/pl-/g, "pf-")}</div><div class="flight-sheet"><b></b><i></i></div>`;
    document.body.appendChild(layer);
    const disp = layer.querySelector("feDisplacementMap"); const trail = layer.querySelector("polyline"), fp = layer.querySelector(".flight-plane"), sheet = layer.querySelector(".flight-sheet");
    fp.style.width = w0 + "px";

    // the route: out, climbing to the top right; then round the back of the sky and in
    // from the left in a wide swoop, dipping low before rising to the middle
    const OUT = [start, [start[0] + W * 0.08, start[1] - H * 0.16], [W * 0.62, H * 0.2], [W * 0.86, H * 0.06], [W + w0 * 3, -H * 0.06]];
    const BACK = [[-w0 * 5, H * 0.1], [W * 0.14, H * 0.2], [W * 0.3, H * 0.62], [W * 0.42, H * 0.58], [W * 0.5, H * 0.5]];
    const endScale = (W * 0.5) / w0;
    const T = { wind: 260, out: 1050, away: 420, back: 1500, hang: 240, open: 720 };
    const at = {}; let acc = 0;
    for (const k of Object.keys(T)) { at[k] = acc; acc += T[k]; }
    const t0 = performance.now();
    let prev = null, heading = -0.5, roll = 0, pts = [];

    function pose(x, y, ang, sc, sy) {
      fp.style.transform = `translate(${x - w0 / 2}px, ${y - h0 / 2}px) rotate(${ang}rad) scale(${sc}, ${sc * sy})`;
      // the brushy edge keeps the same size on screen however big the plane gets
      disp.setAttribute("scale", (2.6 / Math.max(sc, 1)).toFixed(3));
    }
    function steer(x, y, sc, wobble) {
      // heading follows the motion, eased so it never snaps; banking = how hard it turns
      if (prev) {
        const dx = x - prev[0], dy = y - prev[1];
        if (Math.hypot(dx, dy) > 0.5) {
          const want = Math.atan2(dy, dx), d = angDiff(heading, want);
          heading += d * 0.35;
          roll = mix(roll, clamp(d * 9, -1.1, 1.1), 0.2);
        }
      }
      prev = [x, y];
      pose(x, y, heading + wobble, sc, Math.cos(roll) * 0.75 + 0.25);
      // a dotted pencil line behind it, the last moments of its path
      pts.push(x.toFixed(1) + "," + y.toFixed(1));
      if (pts.length > 70) pts.shift();
      trail.setAttribute("points", pts.join(" "));
    }

    function frame(now) {
      const t = now - t0;
      if (t < at.out) {
        // wind-up: it dips nose-down into the grass for a breath before it goes
        const k = t / T.wind, dip = Math.sin(k * Math.PI);
        btn.style.setProperty("--dip", dip.toFixed(3));
      } else if (t < at.away) {
        if (!btn.classList.contains("gone")) btn.classList.add("gone");
        const k = (t - at.out) / T.out;
        const [x, y] = spline(OUT, easeIn(k));
        steer(x, y, 1 + 0.35 * k, Math.sin(t / 90) * 0.04 * (1 - k));
      } else if (t < at.back) {
        fp.style.visibility = "hidden"; pts = []; prev = null; trail.setAttribute("points", "");
      } else if (t < at.hang) {
        fp.style.visibility = "";
        const k = (t - at.back) / T.back, e = easeOut(k);
        const [x, y] = spline(BACK, e);
        if (!prev) { prev = spline(BACK, 0); heading = 0.2; }
        // it swells as it nears, and levels its nose for the last stretch
        steer(x, y, mix(1.3, endScale, easeInOut(k)), Math.sin(t / 130) * 0.03 * (1 - k));
        // the last stretch: it levels out and stops banking, so it arrives flat and square
        const settle = clamp((k - 0.7) / 0.3, 0, 1);
        if (settle > 0) { heading *= 1 - settle * settle; roll *= 1 - settle; pose(x, y, heading, mix(1.3, endScale, easeInOut(k)), Math.cos(roll) * 0.75 + 0.25); }
        trail.style.opacity = String(1 - k);
      } else if (t < at.open) {
        // it hangs for a breath, nose lifting a little, as paper does before it drops
        const k = (t - at.hang) / T.hang;
        heading = mix(heading, -0.05 * Math.sin(k * Math.PI), 0.3);
        roll = mix(roll, 0, 0.3);
        pose(W / 2, H / 2 - 4 * Math.sin(k * Math.PI), heading, endScale, Math.cos(roll) * 0.75 + 0.25);
      } else if (t < at.open + T.open) {
        // it unfolds: first the wings open out into a kite, then the nose folds open
        // and the paper lies flat across the whole screen
        const k = (t - at.open) / T.open;
        if (fp.style.visibility !== "hidden") { fp.style.visibility = "hidden"; sheet.style.visibility = "visible"; layer.querySelector(".flight-trail").remove(); }
        const pw = W * 0.5, ph = pw * 0.6, x0 = W / 2 - pw / 2, y0 = H / 2 - ph / 2;
        const dart = [[x0 + pw, y0 + ph / 2], [x0, y0], [x0 + pw * 0.16, y0 + ph / 2], [x0, y0 + ph], [x0 + pw, y0 + ph / 2]];
        const kite = [[x0 + pw * 1.04, y0 + ph * 0.14], [x0 - pw * 0.06, y0 - ph * 0.22], [x0 + pw * 0.05, y0 + ph * 0.5], [x0 - pw * 0.06, y0 + ph * 1.22], [x0 + pw * 1.04, y0 + ph * 0.86]];
        const flat = [[W, 0], [0, 0], [0, H / 2], [0, H], [W, H]];
        const a = k < 0.45 ? dart : kite, b = k < 0.45 ? kite : flat;
        const q = k < 0.45 ? easeInOut(k / 0.45) : easeOut((k - 0.45) / 0.55);
        sheet.style.clipPath = "polygon(" + a.map((p, i) => `${mix(p[0], b[i][0], q).toFixed(1)}px ${mix(p[1], b[i][1], q).toFixed(1)}px`).join(",") + ")";
        // the paper catches the light as it flattens
        sheet.style.setProperty("--flat", k.toFixed(3));
      } else {
        sheet.style.clipPath = "none";
        location.href = URL_PLAYGROUND + "#plane";
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  btn.addEventListener("click", fly);

  // coming back with the browser's Back button: the plane is on the grass again
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    flying = false;
    btn.classList.remove("gone"); btn.style.removeProperty("--dip");
    document.querySelectorAll(".flight").forEach((n) => n.remove());
  });
})();
