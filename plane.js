// The door to the playground: a paper plane resting on the hill's grass.
// Click it: it takes off to the right, goes round the sky, comes back in from the
// left and slices straight across the screen; the cut opens onto the playground's
// night village and the playground decodes its ASCII world out of that same cut (playground's game.js).
(() => {
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const URL_PLAYGROUND = local ? "http://localhost:5176/" : "https://rohitgentyal-playground.vercel.app/";
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // a paper dart seen from above, nose to the right, PAINTED like the hill (same seeded
  // brushwork idea as scene.js): the cloud's creams on the lit wing, sage-grey on the
  // shaded one, short strokes running along each wing, uneven paper edges, light dabs
  // on the lit edge, a soft shadow down the fold and a hand-drawn crease. Painted once,
  // large, into an image used by both the resting and the flying plane, so it stays
  // sharp at any size and costs nothing per frame.
  function paintDart(px) {
    const cv = document.createElement("canvas");
    cv.width = px; cv.height = Math.round(px * 0.6);
    const c = cv.getContext("2d");
    c.scale(px / 100, px / 100);
    let seed = 20261206;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const R = (a, b) => a + rnd() * (b - a);
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const NOSE = [99, 30], NOTCH = [17, 30];
    const TOP = [NOSE, [1.2, 1.2], NOTCH], BOT = [NOSE, NOTCH, [1.2, 58.8]];

    // an uneven paper edge: each side wanders a little inward, like a painted shape
    function rough(tri) {
      const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      const out = [];
      for (let i = 0; i < 3; i++) {
        const a = tri[i], b = tri[(i + 1) % 3], n = Math.max(6, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3));
        for (let j = 0; j < n; j++) {
          const t = j / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
          const k = j === 0 ? 0 : R(0, 0.022);
          out.push([x + (cx - x) * k, y + (cy - y) * k]);
        }
      }
      const p = new Path2D();
      out.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
      p.closePath();
      return p;
    }
    // a random point inside a triangle
    function inside(tri) {
      let u = rnd(), v = rnd();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }
      return [tri[0][0] + (tri[1][0] - tri[0][0]) * u + (tri[2][0] - tri[0][0]) * v, tri[0][1] + (tri[1][1] - tri[0][1]) * u + (tri[2][1] - tri[0][1]) * v];
    }
    // short, slightly bent strokes running along the wing, like the hill's brushwork
    function strokes(tri, n, colours, ang, len, wid, alpha) {
      for (let i = 0; i < n; i++) {
        const [x, y] = inside(tri), l = R(len[0], len[1]), a = ang + R(-0.12, 0.12);
        const dx = Math.cos(a) * l / 2, dy = Math.sin(a) * l / 2, bend = R(-0.9, 0.9);
        c.strokeStyle = pick(colours);
        c.globalAlpha = R(alpha[0], alpha[1]);
        c.lineWidth = R(wid[0], wid[1]);
        c.beginPath();
        c.moveTo(x - dx, y - dy);
        c.quadraticCurveTo(x - dy * bend * 0.2, y + dx * bend * 0.2, x + dx, y + dy);
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    c.lineCap = "round";
    const topA = Math.atan2(NOSE[1] - 1.2, NOSE[0] - 1.2), botA = Math.atan2(NOSE[1] - 58.8, NOSE[0] - 1.2);

    // the shaded lower wing
    const bot = rough(BOT);
    c.save(); c.clip(bot);
    const gb = c.createLinearGradient(0, 30, 0, 60);
    gb.addColorStop(0, "#dcdcc6"); gb.addColorStop(1, "#c5cfbf");
    c.fillStyle = gb; c.fillRect(0, 0, 100, 60);
    strokes(BOT, 150, ["#d2d6c2", "#c7cfba", "#bcc6b2", "#e0e0cb", "#cdd3c0"], botA, [6, 18], [0.7, 2], [0.35, 0.7]);
    // shadow pooling down the fold
    strokes([NOSE, NOTCH, [40, 38]], 70, ["#b3bfae", "#a9b7a6", "#bcc5b3"], 0, [8, 22], [0.6, 1.6], [0.3, 0.55]);
    // a darker rim along its far edge gives it form
    strokes([[1.2, 58.8], NOSE, [8, 55]], 40, ["#a8b4a2", "#b0bba9"], botA, [6, 16], [0.6, 1.2], [0.35, 0.6]);
    c.restore();

    // the lit upper wing
    const top = rough(TOP);
    c.save(); c.clip(top);
    const gt = c.createLinearGradient(0, 0, 0, 30);
    gt.addColorStop(0, "#fbf9e8"); gt.addColorStop(1, "#efe9cf");
    c.fillStyle = gt; c.fillRect(0, 0, 100, 60);
    strokes(TOP, 170, ["#fffdf2", "#f6f1d8", "#ece5c6", "#fbf6e2", "#e6dfbf"], topA, [6, 20], [0.7, 2.2], [0.35, 0.75]);
    // warm shade as the wing turns down into the fold
    strokes([NOSE, NOTCH, [30, 25]], 60, ["#e3dbbc", "#ddd5b4", "#e8e1c4"], 0, [8, 20], [0.6, 1.5], [0.3, 0.55]);
    // light catching the leading edge: brighter dabs right along it
    for (let i = 0; i < 26; i++) {
      const t = R(0.04, 0.92), x = 1.2 + (NOSE[0] - 1.2) * t, y = 1.2 + (NOSE[1] - 1.2) * t + R(0.6, 2.6);
      c.fillStyle = pick(["#fffef6", "#ffffff", "#fffbe9"]);
      c.globalAlpha = R(0.5, 0.95);
      c.beginPath(); c.ellipse(x, y, R(1.2, 3), R(0.5, 1.1), topA, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;
    c.restore();

    // the crease, drawn by hand: a thin wavering line from the notch to the nose
    c.strokeStyle = "#c2c0a3"; c.globalAlpha = 0.85; c.lineWidth = 0.55;
    c.beginPath(); c.moveTo(NOTCH[0], NOTCH[1]);
    for (let x = NOTCH[0] + 4; x <= NOSE[0]; x += 4) c.lineTo(x, 30 + R(-0.25, 0.25));
    c.stroke();
    // the inner folds on each wing, fainter
    c.globalAlpha = 0.5; c.lineWidth = 0.45;
    c.save(); c.clip(top); c.strokeStyle = "#d6d0b2"; c.beginPath(); c.moveTo(26, 12); c.lineTo(94, 29); c.stroke(); c.restore();
    c.save(); c.clip(bot); c.strokeStyle = "#aeb9a8"; c.beginPath(); c.moveTo(26, 48); c.lineTo(94, 31); c.stroke(); c.restore();
    c.globalAlpha = 1;
    return cv.toDataURL("image/png");
  }
  const ART = paintDart(Math.min(900, Math.max(560, Math.round(260 * (window.devicePixelRatio || 1) * 1.4))));
  const DART = `<img src="${ART}" alt="" draggable="false" decoding="sync">`;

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

  // the playground is a night village drawn in glyphs: what shows through the cut is
  // its dark, with faint grass strokes in the same 6×10 cells (playground's game.js)
  const NIGHT = (id) => `<pattern id="${id}" width="12" height="20" patternUnits="userSpaceOnUse">
    <rect width="12" height="20" fill="#05060a"/>
    <text x="3" y="8" font-family="ui-monospace, Consolas, monospace" font-size="9" fill="rgba(80,150,90,.38)">/</text>
    <text x="9" y="18" font-family="ui-monospace, Consolas, monospace" font-size="9" fill="rgba(80,150,90,.22)">|</text></pattern>`;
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
    const flatDart = DART;

    // the slit: the playground's night (its ASCII village, dark, faint grass strokes),
    // shown through a cut that opens across the screen; rift-pink edges on the cut
    const yL = H * 0.4, yR = H * 0.56;
    const layer = document.createElement("div");
    layer.className = "flight";
    layer.innerHTML = `
      <svg class="flight-slit" width="${W}" height="${H}">
        <defs>${NIGHT("pf-grid")}</defs>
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
        // until the playground's night fills the screen
        if (t >= OPEN_AT) {
          const o = (t - OPEN_AT) / T.open;
          // the hill goes dark around the cut and only the line is left, still lit: the
          // playground's loader picks up this same line, in the same place, and fills it
          if (o >= 1.05) { location.href = URL_PLAYGROUND + "#plane"; return; }
          if (!slit.dataset.black) { slit.dataset.black = "1"; slit.setAttribute("fill", "#020304"); slit.setAttribute("points", `0,0 ${W},0 ${W},${H} 0,${H}`); }
          slit.style.opacity = String(easeInOut(clamp(o, 0, 1)));
          cut.style.opacity = String(1 - 0.55 * clamp(o, 0, 1));
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  btn.addEventListener("click", fly);

  // ------------------------------------------------------------ home again
  // Back from the playground (#back): the hill opens with the playground's night
  // over it (html.from-play, from the first paint). The paper closes back into the cut,
  // right end first and left end last (the way in, backwards), the hill shows through,
  // and the plane glides in from the top left and settles on its spot on the grass.
  const root = document.documentElement;
  if (root.classList.contains("from-play")) {
    const W = innerWidth, H = innerHeight, yL = H * 0.4, yR = H * 0.56;
    const layer = document.createElement("div");
    layer.className = "flight";
    layer.innerHTML = `
      <svg class="flight-slit" width="${W}" height="${H}">
        <defs>${NIGHT("pb-grid")}</defs>
        <polygon fill="url(#pb-grid)" points="0,${-H} ${W},${-H} ${W},${2 * H} 0,${2 * H}"/><polyline class="edge e1"/><polyline class="edge e2"/>
        <line class="cut" x1="0" y1="${yL}" x2="${W}" y2="${yR}" style="opacity:0"/>
      </svg>
      <svg class="flight-trail" width="${W}" height="${H}"><polyline/></svg>
      <div class="flight-plane" style="visibility:hidden">${DART}</div>`;
    document.body.appendChild(layer);
    root.classList.remove("from-play"); // the svg paper has taken over from the css one
    btn.classList.add("gone");
    history.replaceState(null, "", location.pathname + location.search);
    const slit = layer.querySelector("polygon"), e1 = layer.querySelector(".e1"), e2 = layer.querySelector(".e2"), cut = layer.querySelector(".cut");
    const trail = layer.querySelector(".flight-trail polyline"), fp = layer.querySelector(".flight-plane");

    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      // where it lands: its spot on the grass, in screen coordinates
      const body = btn.querySelector(".plane-body"), br = body.getBoundingClientRect();
      const w0 = Math.max(btn.offsetWidth, 40), big = Math.round(w0 * 2.2), bigH = big * 0.6;
      fp.style.width = big + "px";
      const spot = [br.left + br.width / 2, br.top + br.height / 2];
      const PATH = [[-big, H * 0.14], [W * 0.2, H * 0.22], [spot[0] - W * 0.16, spot[1] - H * 0.16], [spot[0] - w0 * 0.6, spot[1] - 6], spot];
      const T_CLOSE = 820, PLANE_AT = 560, T_LAND = 1250;
      const t0 = performance.now();
      let pts = [];
      const head = (p) => {
        const a = spline(PATH, clamp(p - 0.003, 0, 1)), b = spline(PATH, clamp(p + 0.003, 0, 1));
        return Math.atan2(b[1] - a[1], b[0] - a[0]);
      };
      function frame(now) {
        const t = now - t0;
        // the paper closes into the cut: right end first, the left end last
        const c = clamp(t / T_CLOSE, 0, 1);
        const gl = (1 - easeInOut(clamp(c / 0.88, 0, 1))) * H * 1.1, gr = (1 - easeInOut(clamp((c - 0.12) / 0.88, 0, 1))) * H * 1.1;
        if (c < 1) {
          const top = `0,${(yL - gl).toFixed(1)} ${W},${(yR - gr).toFixed(1)}`, bot = `${W},${(yR + gr).toFixed(1)} 0,${(yL + gl).toFixed(1)}`;
          slit.setAttribute("points", top + " " + bot);
          e1.setAttribute("points", top); e2.setAttribute("points", bot);
        } else if (slit.isConnected) {
          slit.remove(); e1.remove(); e2.remove();
        }
        // the cut glints as it seals, then heals over
        cut.style.opacity = String(c < 0.75 ? 0 : c < 1 ? (c - 0.75) * 4 : Math.max(0, 1 - (t - T_CLOSE) / 380));
        // the plane glides home, slowing as it comes down, and lands level
        const lt = t - PLANE_AT;
        if (lt >= 0) {
          const k = clamp(lt / T_LAND, 0, 1), p = 1 - Math.pow(1 - k, 2.6);
          if (k < 1) {
            fp.style.visibility = "";
            const [x, y] = spline(PATH, p);
            const level = Math.pow(clamp((k - 0.6) / 0.4, 0, 1), 2);
            const ang = mix(head(p), -0.24, level) + Math.sin(now / 120) * 0.03 * (1 - k);
            const size = mix(w0 * 1.5, w0, p), s = size / big;
            fp.style.transform = `translate3d(${(x - big / 2).toFixed(2)}px, ${(y - bigH / 2).toFixed(2)}px, 0) rotate(${ang.toFixed(4)}rad) scale(${s.toFixed(4)}, ${(s * mix(1, 0.62, level)).toFixed(4)})`;
            pts.push(x.toFixed(1) + "," + y.toFixed(1));
            if (pts.length > 60) pts.shift();
            trail.setAttribute("points", pts.join(" "));
          } else {
            // touchdown: the real plane takes over on the grass and settles with a small dip
            layer.remove();
            btn.classList.remove("gone");
            btn.querySelector(".plane-body").animate(
              [{ translate: "0 0", rotate: "0deg" }, { translate: "0 3px", rotate: "6deg", offset: 0.35 }, { translate: "0 0", rotate: "0deg" }],
              { duration: 520, easing: "cubic-bezier(.3, .7, .4, 1)" });
            return;
          }
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };
    // start once the hill is painted (scene.js tells us where the plane lies); never wait long
    const ready = () => setTimeout(go, 160);
    if (window.hillPlane) ready(); else window.addEventListener("hillplane", ready, { once: true });
    setTimeout(go, 2500);
  }

  // coming back with the browser's Back button: the plane is on the grass again
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    flying = false;
    btn.classList.remove("gone"); btn.style.removeProperty("--dip");
    document.querySelectorAll(".flight").forEach((n) => n.remove());
  });
})();
