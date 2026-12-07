// The poems side's one way of drawing: everything is a signal received from Elsewhere, made of glyphs.
// SIGNAL.ascii(source, opts) reads a picture (a canvas or an image) cell by cell and prints it as monospace
// glyphs on a transparent canvas: dark cells stay empty, mid tones are dots and colons, the brightest cells
// become solid pixel blocks. Edges fray (cells drop out and stray glyphs scatter, like dust) and a few
// rectangles of the grid are pushed sideways out of place (grid displacement), so nothing reads as clean.
// SIGNAL.halftone(img, size) prints a small dot screen (the list's thumbnails). Seeded, so every visit is the same.
(() => {
  const RAMP = " .·:;-=+*x%#";
  const MONO = '"Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';
  const DPR = () => Math.min(2, devicePixelRatio || 1);

  // a small seeded random, so the stars, the dust and the broken blocks land in the same place every time
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
  }

  // reads the source down to one value per cell (0 dark … 1 bright)
  function sample(src, cols, rows, fit) {
    const c = document.createElement("canvas");
    c.width = cols; c.height = rows;
    const x = c.getContext("2d", { willReadFrequently: true });
    x.imageSmoothingQuality = "high";
    const sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
    if (fit) {
      // cover: fill the grid, cropped round a focus point (like object-fit: cover)
      const ar = cols / rows * fit.aspect;
      let w = sw, h = sw / ar;
      if (h > sh) { h = sh; w = sh * ar; }
      const fx = fit.x ?? 0.5, fy = fit.y ?? 0.5;
      x.drawImage(src, (sw - w) * fx, (sh - h) * fy, w, h, 0, 0, cols, rows);
    } else x.drawImage(src, 0, 0, cols, rows);
    const d = x.getImageData(0, 0, cols, rows).data;
    const v = new Float32Array(cols * rows);
    for (let i = 0; i < v.length; i++) {
      const a = d[i * 4 + 3] / 255;
      v[i] = ((d[i * 4] * 0.2126 + d[i * 4 + 1] * 0.7152 + d[i * 4 + 2] * 0.0722) / 255) * a;
    }
    return v;
  }

  // a painting's darks and lights stretched to the full range (2nd to 98th percentile), so a dark canvas
  // still comes through as a picture and not as a few stray dots
  function levels(v) {
    const sorted = Float32Array.from(v).sort();
    const lo = sorted[Math.floor(sorted.length * 0.02)], hi = sorted[Math.floor(sorted.length * 0.98)];
    const k = 1 / Math.max(0.05, hi - lo);
    for (let i = 0; i < v.length; i++) v[i] = Math.min(1, Math.max(0, (v[i] - lo) * k));
    return v;
  }

  // opts: w, h (CSS px), cell (px wide; rows are 1.6× taller), color ("r,g,b"), gamma, gain, floor (below it
  // a cell is empty), block (above it a cell is a solid pixel), fray (0–1, how much the edges crumble), shift (how many blocks slip sideways), seed,
  // fit ({ aspect, x, y } to crop a photo like cover), levels (stretch a dark painting to the full range),
  // invert (its darks become the light)
  function ascii(src, o) {
    const dpr = DPR();
    const cw = o.cell || 7, ch = Math.round(cw * 1.6);
    const cols = Math.ceil(o.w / cw), rows = Math.ceil(o.h / ch);
    const fit = o.fit ? { aspect: cw / ch, x: o.fit.x, y: o.fit.y } : null;
    const lum = o.levels ? levels(sample(src, cols, rows, fit)) : sample(src, cols, rows, fit);
    const rand = rng(o.seed || 7);

    // grid displacement: a few rectangles of cells read from somewhere to their side
    const blocks = [];
    for (let i = 0; i < (o.shift ?? 6); i++) {
      const bw = 3 + Math.floor(rand() * cols * 0.18), bh = 1 + Math.floor(rand() * 4);
      blocks.push({ x: Math.floor(rand() * cols), y: Math.floor(rand() * rows), w: bw, h: bh, d: Math.round((rand() - 0.5) * 2 * (2 + rand() * 9)) });
    }
    const at = (c, r) => {
      for (const b of blocks) if (c >= b.x && c < b.x + b.w && r >= b.y && r < b.y + b.h) { c += b.d; break; }
      if (c < 0 || c >= cols) return 0;
      return lum[r * cols + c];
    };

    // o.into: draw into an existing canvas (a figure redrawn every few frames), else a new one
    const out = o.into || document.createElement("canvas");
    out.width = Math.round(o.w * dpr); out.height = Math.round(o.h * dpr);
    const g = out.getContext("2d");
    g.scale(dpr, dpr);
    g.font = `500 ${Math.round(ch * 0.78)}px ${MONO}`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const rgb = o.color || "233,230,223";
    const gamma = o.gamma ?? 1, gain = o.gain ?? 1, floor = o.floor ?? 0.06, fray = o.fray ?? 0.5, block = o.block ?? 0.94;
    const top = RAMP.length - 1;
    // every cell's final value is kept (-1 where empty), so a scene can redraw single cells later (motion)
    const L = new Float32Array(cols * rows).fill(-1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let l = at(c, r);
        if (o.invert) l = 1 - l;
        l = Math.min(1, Math.pow(l, gamma) * gain);
        const n = rand();
        // the edges crumble: the fainter a cell, the likelier it drops out, or comes loose as a stray dot
        if (l < floor || n < (1 - l) * fray * 0.6) {
          if (l > floor * 0.4 && n > 0.985) { g.fillStyle = `rgba(${rgb},${(0.25 + rand() * 0.4).toFixed(2)})`; g.fillText("·", c * cw + cw / 2 + (rand() - 0.5) * cw * 3, r * ch + ch / 2 + (rand() - 0.5) * ch * 2); }
          continue;
        }
        L[r * cols + c] = l;
        const x = c * cw, y = r * ch;
        if (l > block) {
          // the brightest cells are solid pixel blocks, the way light clips on a screen
          g.fillStyle = `rgba(${rgb},${(0.7 + l * 0.3).toFixed(2)})`;
          g.fillRect(x + 0.5, y + 1, cw - 1, ch - 2);
        } else {
          g.fillStyle = `rgba(${rgb},${(0.3 + l * 0.7).toFixed(2)})`;
          g.fillText(RAMP[Math.max(1, Math.round(l * top))], x + cw / 2, y + ch / 2);
        }
      }
    }
    out.grid = { cols, rows, cw, ch, L, rgb, floor, block, top };
    return out;
  }

  // redraws one cell of an ascii canvas at a new value l (0–1); k nudges which glyph of the ramp it takes
  function cell(out, c, r, l, k = 0) {
    const G = out.grid, g = out.getContext("2d");
    const x = c * G.cw, y = r * G.ch;
    g.clearRect(x, y, G.cw, G.ch);
    if (l < G.floor) return;
    if (l > G.block) { g.fillStyle = `rgba(${G.rgb},${(0.7 + l * 0.3).toFixed(2)})`; g.fillRect(x + 0.5, y + 1, G.cw - 1, G.ch - 2); return; }
    g.fillStyle = `rgba(${G.rgb},${(0.3 + l * 0.7).toFixed(2)})`;
    g.fillText(RAMP[Math.max(1, Math.min(G.top, Math.round(l * G.top) + k))], x + G.cw / 2, y + G.ch / 2);
  }

  // a tiny dot screen: one round dot per cell, sized by how bright the picture is there
  function halftone(img, size, step = 3, invert = false) {
    const dpr = DPR();
    const cols = Math.ceil(size / step);
    const lum = levels(sample(img, cols, cols, { aspect: 1 }));
    const out = document.createElement("canvas");
    out.width = out.height = Math.round(size * dpr);
    const g = out.getContext("2d");
    g.scale(dpr, dpr);
    g.fillStyle = "#e9e6df";
    for (let r = 0; r < cols; r++) for (let c = 0; c < cols; c++) {
      let l = lum[r * cols + c];
      if (invert) l = 1 - l;
      const rad = Math.pow(l, 1.3) * step * 0.62;
      if (rad < 0.25) continue;
      g.beginPath();
      g.arc(c * step + step / 2, r * step + step / 2, rad, 0, Math.PI * 2);
      g.fill();
    }
    return out;
  }

  const ready = () => (document.fonts ? document.fonts.load(`500 12px "Geist Mono"`).catch(() => {}) : Promise.resolve());
  window.SIGNAL = { ascii, cell, halftone, rng, ready, MONO };
})();
