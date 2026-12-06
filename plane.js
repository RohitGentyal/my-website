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

  // a paper dart seen from above, nose to the right; the lower wing a shade darker
  const DART = `<svg viewBox="0 0 100 60" aria-hidden="true">
    <path class="w1" d="M100 30 0 0 16 30Z"/><path class="w2" d="M100 30 0 60 16 30Z"/>
    <path class="crease" d="M16 30H100M100 30 22 4M100 30 22 56"/></svg>`;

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
  // cubic bezier point and direction
  const bez = (a, b, c, d, t) => {
    const u = 1 - t;
    return [
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]
    ];
  };
  const dir = (a, b, c, d, t) => {
    const u = 1 - t;
    const dx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]);
    const dy = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]);
    return Math.atan2(dy, dx);
  };
  const easeIn = (t) => t * t * (0.6 + 0.4 * t);
  const easeOut = (t) => 1 - Math.pow(1 - t, 2.4);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let flying = false;
  function fly() {
    if (flying) return;
    if (reduce) { location.href = URL_PLAYGROUND; return; }
    flying = true;
    const W = innerWidth, H = innerHeight;
    const r = btn.querySelector(".plane-body").getBoundingClientRect();
    const w0 = r.width, h0 = w0 * 0.6;
    const start = [r.left + r.width / 2, r.top + r.height / 2];

    const layer = document.createElement("div");
    layer.className = "flight";
    layer.innerHTML = `<div class="flight-plane">${DART}</div><div class="flight-sheet"></div>`;
    document.body.appendChild(layer);
    const fp = layer.firstChild, sheet = layer.lastChild;
    fp.style.width = w0 + "px";
    btn.classList.add("gone");

    // A: a hop off the grass, then away to the right, climbing out of the top corner
    const A = [start, [start[0] + 40, start[1] - 70], [W * 0.82, H * 0.12], [W + w0 * 2, -h0]];
    // C: back in from the left, swinging down to the middle, nose level at the end
    const C = [[-w0 * 3, H * 0.18], [W * 0.18, H * 0.02], [W * 0.22, H * 0.5], [W / 2, H / 2]];
    const endScale = (W * 0.5) / w0;
    const T_A = 950, T_GAP = 380, T_C = 1150, T_D = 620;
    const t0 = performance.now();

    function pose(x, y, ang, sc) {
      fp.style.transform = `translate(${x - w0 / 2}px, ${y - h0 / 2}px) rotate(${ang}rad) scale(${sc})`;
    }
    function frame(now) {
      const t = now - t0;
      if (t < T_A) {
        const k = easeIn(t / T_A);
        const [x, y] = bez(...A, k);
        // it lifts nose-first, then follows its own line
        const ang = dir(...A, Math.max(k, 0.02));
        pose(x, y, ang, 1 + 0.25 * k);
      } else if (t < T_A + T_GAP) {
        fp.style.visibility = "hidden";
      } else if (t < T_A + T_GAP + T_C) {
        fp.style.visibility = "";
        const k = easeOut((t - T_A - T_GAP) / T_C);
        const [x, y] = bez(...C, k);
        const ang = dir(...C, Math.min(k, 0.995)) * (1 - k * k);
        pose(x, y, ang, 1.4 + (endScale - 1.4) * easeInOut(k));
      } else if (t < T_A + T_GAP + T_C + T_D) {
        // D: it unfolds flat into one sheet of paper, the size of the screen
        const k = easeInOut((t - T_A - T_GAP - T_C) / T_D);
        if (fp.style.visibility !== "hidden") { fp.style.visibility = "hidden"; sheet.style.visibility = "visible"; }
        const pw = W * 0.5, ph = pw * 0.6, x0 = W / 2 - pw / 2, y0 = H / 2 - ph / 2;
        const from = [[x0 + pw, y0 + ph / 2], [x0, y0], [x0 + pw * 0.16, y0 + ph / 2], [x0, y0 + ph], [x0 + pw, y0 + ph / 2]];
        const to = [[W, 0], [0, 0], [0, H / 2], [0, H], [W, H]];
        sheet.style.clipPath = "polygon(" + from.map((p, i) => `${(p[0] + (to[i][0] - p[0]) * k).toFixed(1)}px ${(p[1] + (to[i][1] - p[1]) * k).toFixed(1)}px`).join(",") + ")";
        sheet.style.setProperty("--crease", k.toFixed(3));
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
    btn.classList.remove("gone");
    document.querySelectorAll(".flight").forEach((n) => n.remove());
  });
})();
