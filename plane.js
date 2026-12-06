// The door to the playground: a paper plane resting on the hill's grass.
// Click it: it takes off to the right, goes round the sky, comes back in from the
// left and slices straight across the screen; the cut opens onto the playground's
// graph paper and the playground opens on that same paper (playground's play.js).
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
    const r = btn.querySelector(".plane-body").getBoundingClientRect();
    const w0 = Math.max(btn.offsetWidth, 40);
    const start = [r.left + r.width / 2, r.top + r.height / 2];
    // the flying plane is drawn at its biggest size and only ever scaled down, so it
    // stays sharp; no filters on it while it flies, so every frame is cheap
    const big = Math.round(w0 * 2.2), bigH = big * 0.6;
    const flatDart = DART.replace(/ filter="url\(#pl-brush\)"/, "").replace(/pl-/g, "pf-");

    // the slit: the playground's own graph paper (same colours and grid as its page),
    // shown through a cut that opens across the screen; crisp dark edges on the cut
    const yL = H * 0.4, yR = H * 0.56;
    const layer = document.createElement("div");
    layer.className = "flight";
    layer.innerHTML = `
      <svg class="flight-slit" width="${W}" height="${H}">
        <defs><pattern id="pf-grid" width="28" height="28" patternUnits="userSpaceOnUse" x="-1" y="-1">
          <rect width="28" height="28" fill="#f3efe4"/><path d="M0 0H28M0 0V28" stroke="rgba(52,86,160,.085)" stroke-width="2"/></pattern></defs>
        <polygon fill="url(#pf-grid)"/><polyline class="edge e1"/><polyline class="edge e2"/>
        <line class="cut" x1="0" y1="${yL}" x2="0" y2="${yL}"/>
      </svg>
      <svg class="flight-trail" width="${W}" height="${H}"><polyline/></svg>
      <div class="flight-plane">${flatDart}</div>`;
    document.body.appendChild(layer);
    const trail = layer.querySelector(".flight-trail polyline"), fp = layer.querySelector(".flight-plane");
    const slit = layer.querySelector(".flight-slit polygon"), e1 = layer.querySelector(".e1"), e2 = layer.querySelector(".e2"), cut = layer.querySelector(".cut");
    fp.style.width = big + "px";
    fp.style.visibility = "hidden"; // hidden until its first pose, or it shows unplaced in the top-left corner

    // the route out: climbing to the top right and away. Back in: straight and fast
    // from the left, a blade's line across the middle of the screen
    const OUT = [start, [start[0] + W * 0.08, start[1] - H * 0.16], [W * 0.62, H * 0.2], [W * 0.86, H * 0.06], [W + big, -H * 0.1]];
    const SLICE = [[-big, yL - (yR - yL) * (big / W)], [0, yL], [W * 0.5, (yL + yR) / 2], [W, yR], [W + big * 1.5, yR + (yR - yL) * (big * 1.5 / W)]];
    const T = { wind: 260, out: 1100, away: 420, slice: 720, open: 760 };
    const at = {}; let acc = 0;
    for (const k of Object.keys(T)) { at[k] = acc; acc += T[k]; }
    const OPEN_AT = at.slice + T.slice * 0.72; // the cut starts to open before the plane is out
    const t0 = performance.now();
    let roll = 0, last = t0, pts = [];

    // heading straight from the path's own direction, banking from how sharply it
    // bends: both come from the curve itself, so nothing shudders when a frame is late
    const head = (P, p) => {
      const a = spline(P, clamp(p - 0.003, 0, 1)), b = spline(P, clamp(p + 0.003, 0, 1));
      return Math.atan2(b[1] - a[1], b[0] - a[0]);
    };
    function pose(x, y, ang, size, sy) {
      const k = size / big;
      fp.style.transform = `translate3d(${(x - big / 2).toFixed(2)}px, ${(y - bigH / 2).toFixed(2)}px, 0) rotate(${ang.toFixed(4)}rad) scale(${k.toFixed(4)}, ${(k * sy).toFixed(4)})`;
    }
    function along(P, p, size, dt, flutter) {
      const [x, y] = spline(P, p);
      const bend = angDiff(head(P, clamp(p - 0.04, 0, 1)), head(P, clamp(p + 0.04, 0, 1)));
      roll += (clamp(bend * 1.8, -1, 1) - roll) * (1 - Math.exp(-dt / 110));
      pose(x, y, head(P, p) + flutter, size, 1 - 0.5 * Math.abs(Math.sin(roll)));
      return [x, y];
    }
    const yAt = (x) => yL + (yR - yL) * (x / W);

    function frame(now) {
      const t = now - t0, dt = Math.min(now - last, 50);
      last = now;
      if (t < at.out) {
        // wind-up: it dips nose-down into the grass for a breath before it goes
        btn.style.setProperty("--dip", Math.sin((t / T.wind) * Math.PI).toFixed(3));
      } else if (t < at.away) {
        if (!btn.classList.contains("gone")) { btn.classList.add("gone"); btn.style.removeProperty("--dip"); }
        const k = (t - at.out) / T.out;
        const [x, y] = along(OUT, easeIn(k), mix(w0, w0 * 1.4, k), dt, Math.sin(t / 110) * 0.035 * (1 - k));
        fp.style.visibility = "";
        // a dotted pencil line behind it, the last moments of its path
        pts.push(x.toFixed(1) + "," + y.toFixed(1));
        if (pts.length > 70) pts.shift();
        trail.setAttribute("points", pts.join(" "));
      } else if (t < at.slice) {
        fp.style.visibility = "hidden";
        trail.style.opacity = String(1 - (t - at.away) / T.away);
      } else {
        // the slice: fast, nearly level, leaving a bright cut behind its tail
        const k = Math.min((t - at.slice) / T.slice, 1);
        if (k < 1) {
          fp.style.visibility = "";
          const [x] = along(SLICE, 0.04 + 0.92 * (k * (0.75 + 0.25 * k)), big, dt, 0);
          const cx = clamp(x - big * 0.45, 0, W);
          cut.setAttribute("x2", cx.toFixed(1)); cut.setAttribute("y2", yAt(cx).toFixed(1));
        } else {
          fp.style.visibility = "hidden";
          cut.setAttribute("x2", W); cut.setAttribute("y2", yR);
        }
        // then the cut opens, the left end first (it was cut first), wider and wider
        // until the playground's paper fills the screen
        if (t >= OPEN_AT) {
          const o = (t - OPEN_AT) / T.open;
          if (o >= 1.12) { location.href = URL_PLAYGROUND + "#plane"; return; }
          const gl = easeInOut(clamp(o, 0, 1)) * H * 1.1, gr = easeInOut(clamp((o - 0.12) / 0.88, 0, 1)) * H * 1.1;
          const top = `0,${(yL - gl).toFixed(1)} ${W},${(yR - gr).toFixed(1)}`, bot = `${W},${(yR + gr).toFixed(1)} 0,${(yL + gl).toFixed(1)}`;
          slit.setAttribute("points", top + " " + bot);
          e1.setAttribute("points", top); e2.setAttribute("points", bot);
          cut.style.opacity = String(1 - clamp(o * 3, 0, 1));
        }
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
