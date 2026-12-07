// Rohit's poems. Add one by putting an object in POEMS, newest first:
//   { slug: "mansion", title: "Mansion", cover: "doors", art: [one image name or null per stanza],
//     lines: ["first line", "second line", "", "a new stanza"] }
// poems.html lists every poem (a dot screen of its cover, its title, its first line); a click opens it on
// poem.html#<slug>, where it opens on its title and its art is received behind it as glyphs (signal.js).
// Images live in assets/poems/<slug>/. An empty string in lines leaves a stanza break. No numbers; a
// `date` is optional. While POEMS is empty the page says so, plainly.
// The hero above them (UNMAPPED) is drawn in code: impossible things in glyphs, with readouts that can't measure them.
const POEMS = [
  {
    slug: "folded",
    title: "Folded",
    // the picture on its card: the flowers (old masters, public domain, from Wikimedia Commons)
    cover: "vase",
    // one picture per section (assets/poems/folded), faint behind the words; null leaves bare paper:
    // I–II Jan van Huysum's flowers (the handkerchief, the thorns, the flower), III Watts' Hope (blindfolded),
    // IV bare (she lets go), V Fuseli's Nightmare (the nights grew teeth), VI bare (the sneeze, the letter),
    // VII–VIII Fournier's Funeral of Shelley (the pyre, the father), IX bare (one drop), X Millais' Ophelia
    // (buried under flowers), XI–XII bare (she came; the handkerchief)
    art: ["vase", "vase", "hope", null, "nightmare", null, "pyre", "pyre", null, "ophelia", null, null],
    lines: [
    "I always carried a handkerchief.",
    "Ironed. Folded into a small square.",
    "Left pocket.",
    "Every single day.",
    "",
    "In case.",
    "",
    "That was my whole life.",
    "In case.",
    "✦",
    "I lived like a guest in my own body.",
    "Tiptoed through it.",
    "Apologised to doors.",
    "Swallowed every sentence that might stain the carpet.",
    "",
    "I knew where every thorn on the road was.",
    "Memorised them",
    "like the names of men who wanted me dead.",
    "",
    "Nobody warns you about the flower.",
    "",
    "Nobody tells you",
    "the softest thing you’ll ever touch",
    "will open you",
    "from the inside,",
    "where there’s no blood to show anyone,",
    "where no one believes you",
    "when you say",
    "it hurts.",
    "✦",
    "They said I went blind for her.",
    "They were being kind.",
    "",
    "I tied her over my eyes myself.",
    "Knotted her tight at the back of my head",
    "and walked into walls",
    "smiling",
    "for years.",
    "",
    "And she,",
    "with her two perfect eyes,",
    "looked straight through me",
    "like I was a window",
    "she was waiting to see someone else through.",
    "✦",
    "She let go of my hand fast.",
    "The way you drop something hot.",
    "",
    "I didn’t understand it then.",
    "I do now.",
    "",
    "She knew a blind man",
    "can’t see someone leave.",
    "She knew I’d stand there",
    "hand still open,",
    "still warm,",
    "talking to the air",
    "for hours.",
    "",
    "I did.",
    "God, I did.",
    "✦",
    "After that, the nights grew teeth.",
    "",
    "People asked, what’s wrong.",
    "Nothing.",
    "",
    "Nothing.",
    "Such a small word.",
    "A whole house burning inside it.",
    "",
    "Dread doesn’t make smoke.",
    "It doesn’t need wood.",
    "It eats you one quiet room at a time,",
    "and it waits for you to wake up",
    "so you can watch.",
    "",
    "A pyre has mercy.",
    "It only burns the dead.",
    "Dread burns the living,",
    "and always leaves enough of you",
    "for tomorrow.",
    "✦",
    "Then one ordinary Tuesday,",
    "between one breath and the next,",
    "death came.",
    "",
    "Not thunder.",
    "Not war.",
    "",
    "A sneeze.",
    "Small. Sudden. Almost stupid.",
    "",
    "And the handkerchief",
    "stayed in my pocket.",
    "Folded.",
    "Ironed.",
    "Ready.",
    "",
    "A white flag",
    "I never got to raise.",
    "",
    "Next to it, a letter.",
    "For her.",
    "I carried it out every morning for eleven months.",
    "Carried it back every night,",
    "heavier.",
    "",
    "It never left the pocket either.",
    "✦",
    "The cremation ground was full.",
    "For once in my life,",
    "I had an audience.",
    "",
    "The ones who liked me",
    "posted my face next to a candle",
    "and went home",
    "and salted their dinner.",
    "",
    "The ones who loved me",
    "couldn’t stand up straight.",
    "",
    "The ones who left",
    "checked their phones.",
    "",
    "The ones who cried",
    "were the ones who’d spent their whole lives",
    "holding their breath",
    "in case I disappeared.",
    "",
    "I disappeared.",
    "✦",
    "Listen.",
    "The one burning never cries.",
    "I was there.",
    "I was the calmest thing in that place.",
    "No rent. No unread messages.",
    "No waiting.",
    "For the first time,",
    "nothing in me was on fire",
    "except me.",
    "",
    "The one who cries",
    "is the one holding the flame.",
    "",
    "My father’s hands were shaking",
    "like he was striking a match",
    "in a storm only he could feel.",
    "The wood was wet.",
    "It wouldn’t catch.",
    "He had to keep trying.",
    "",
    "A man",
    "had to keep trying",
    "to set his son on fire.",
    "✦",
    "And then",
    "one drop",
    "left his eye.",
    "Just one.",
    "",
    "Do you know how close",
    "dread is to dead?",
    "",
    "One letter.",
    "",
    "It fell from his face",
    "like a tear,",
    "and what was left",
    "of everything he ever feared",
    "",
    "was me.",
    "✦",
    "Someone laid flowers on my chest.",
    "So many.",
    "Soft. Heavy.",
    "",
    "All my life I was careful with thorns.",
    "",
    "And in the end",
    "they buried me",
    "under the only thing",
    "that ever really cut me.",
    "✦",
    "She came.",
    "",
    "Stood at the very back,",
    "where the smoke thins out.",
    "",
    "And for the first time",
    "in all those years,",
    "her eyes held nothing",
    "but me.",
    "",
    "And for the first time,",
    "I couldn’t see a thing.",
    "✦",
    "The handkerchief is still in my pocket.",
    "Folded.",
    "Four quiet corners.",
    "Nobody ever thought to take it out.",
    "",
    "I was ready for everything.",
    "",
    "Except a sneeze.",
    ],
  },
  {
    slug: "garden",
    title: "Garden",
    // the picture on its card: the garden in full bloom, every flower, every person
    cover: "colosseum",
    // a walk through the garden behind the words (assets/poems/garden): I the garden overflowing,
    // II the cut-back arches, III bare paper (the garden dying, the prayer), IV the arches again, gate open
    art: ["colosseum", "arches", null, "arches"],
    lines: [
    "There is a garden outside my house",
    "that I keep forgetting is mine.",
    "Things grow there without asking me,",
    "old wishes, half-finished prayers,",
    "names I haven’t said in years,",
    "little pieces of people I thought I’d forgotten.",
    "Some mornings I want to fill it with everything.",
    "Every flower. Every color. Every person.",
    "I want to give someone a place here,",
    "not just a bench to sit on,",
    "but a tree with their name underneath it,",
    "somewhere they can come back to",
    "without having to knock.",
    "And then I remember",
    "how quickly things grow roots,",
    "how difficult it is to move something",
    "once you’ve decided it belongs to you.",
    "",
    "So I cut things back.",
    "Not because I don’t like the flowers.",
    "Because I like them too much.",
    "I tell myself I’m keeping the garden manageable.",
    "I leave certain corners untouched.",
    "I let some things bloom only halfway.",
    "There are days I want to pick every flower",
    "and make a life out of all of it.",
    "There are days I don’t even want to look.",
    "I can stand in the same garden",
    "and somehow feel both,",
    "I deserve all of this,",
    "and what makes you think any of it is for you?",
    "Neither thought sounds strange anymore.",
    "They’ve both been here long enough",
    "to know where I keep the water.",
    "",
    "Sometimes I wonder if I only pray",
    "when the garden is dying.",
    "I don’t visit God when the roses are doing well.",
    "I remember Him when something bends,",
    "when something doesn’t bloom,",
    "when I need rain immediately.",
    "And I hate that about myself.",
    "I wouldn’t want someone to love me like that,",
    "to come only when the soil is dry,",
    "to leave when everything starts growing again.",
    "Maybe that’s why I hesitate",
    "when someone comes close.",
    "I want to give them everything I have grown.",
    "I want to say,",
    "take it, it’s yours, I kept it alive for you.",
    "But somewhere behind me",
    "there is always a voice asking",
    "what happens when they take the flowers",
    "and don’t stay for the garden.",
    "",
    "Still, I keep planting.",
    "That’s the part I don’t understand.",
    "After every season,",
    "after every thing I swore I wouldn’t grow again,",
    "I find my hands in the soil.",
    "Slower now.",
    "Not happier, exactly.",
    "Just less afraid of the quiet.",
    "Maybe the garden was never supposed to give me everything.",
    "Maybe it was only supposed to teach me",
    "that wanting is not the same as needing,",
    "that losing one flower doesn’t mean the ground failed,",
    "that letting something grow beside you",
    "doesn’t mean it has to belong to you forever.",
    "So I leave the gate unlocked tonight.",
    "Not because I’m expecting anyone.",
    "Just because I don’t want to spend another season",
    "standing inside,",
    "watching the garden through the window,",
    "telling myself it would have been beautiful",
    "if I had only let myself live in it.",
    ],
  },
  {
    slug: "mansion",
    title: "Mansion",
    // the picture on its card: the first room of the house
    cover: "doors",
    // the last line leaves a lamp on: a warm light comes up behind it once it has dried in
    light: true,
    // a walk through the house behind the words, one faded artwork per stanza (assets/poems/mansion);
    // null leaves that stanza on bare paper (the room with no windows)
    art: ["doors", "gallery", null, "icarus", "lamp"],
    lines: [
    "I think there is a house inside me.",
    "Not a metaphor I chose,",
    "just something I noticed after spending too much time",
    "walking through the same rooms",
    "and calling them different names.",
    "There is a room for the things I want,",
    "another for the things I think I am allowed to want,",
    "and somehow they never seem to be the same room.",
    "I move between them quietly,",
    "like I am visiting someone who might wake up.",
    "Sometimes I find myself holding the handle of a door",
    "for a long time,",
    "not opening it,",
    "not leaving either.",
    "",
    "There are people in this house",
    "who don’t know they live here.",
    "A laugh I remember at the wrong hour.",
    "A voice I can still hear saying my name.",
    "Someone’s shoulder beside mine.",
    "A conversation that meant nothing at the time",
    "and somehow became furniture.",
    "I keep these things.",
    "I don’t know why.",
    "Maybe because some people leave so naturally",
    "that you only realize they were important",
    "when you find their absence",
    "has taken up an entire room.",
    "I have wanted to tell people,",
    "stay, I’ve made space for you,",
    "but the words always sound larger",
    "once they leave the mouth.",
    "So I say something smaller.",
    "Something ordinary.",
    "Something that can survive",
    "if they decide to go.",
    "",
    "There is also a room I built myself.",
    "No windows.",
    "One chair.",
    "A lock on the inside.",
    "I go there when everything outside",
    "starts asking too many questions.",
    "It is quiet in there.",
    "Almost comforting.",
    "I can become detached without having to explain it.",
    "I can want someone badly",
    "and still convince myself I never needed them.",
    "I can look at love and calculate",
    "how much of myself I would have to lose",
    "before it became dangerous.",
    "Sometimes I think I deserve everything.",
    "Sometimes I can’t understand",
    "why anything would choose me.",
    "Both thoughts can live in the same room.",
    "That’s the strange part.",
    "Neither one has to win.",
    "",
    "And then there is the room I avoid most.",
    "The one where I keep God.",
    "I only seem to remember the door",
    "when I need something.",
    "A little help.",
    "A little mercy.",
    "A reason for something to make sense.",
    "Then I wonder if I have become",
    "the kind of person I would resent,",
    "someone who knocks only when they need warmth.",
    "Maybe that’s why I understand leaving.",
    "Maybe that’s why I fear being needed",
    "more than I fear being alone.",
    "I want to love people enough",
    "to keep every version of them,",
    "the beautiful parts,",
    "the difficult parts,",
    "the parts they hide when nobody is looking.",
    "I want to say, you’re mine,",
    "not like possession,",
    "more like there is a place for you here.",
    "And still,",
    "there is no one standing outside my door",
    "saying the same thing to me.",
    "",
    "So I walk the halls.",
    "I straighten things that were never out of place.",
    "I repaint walls that were only dirty because I kept touching them.",
    "I tell myself this is what growing up looks like.",
    "That everyone has rooms like these.",
    "That everyone locks something away.",
    "That wanting less is easier",
    "and needing less is safer",
    "and maybe safety is enough.",
    "Then, somewhere between sleep and morning,",
    "I hear the front door in my head.",
    "For a second,",
    "I think someone has come home.",
    "I don’t check.",
    "I already know there is no one there.",
    "Still, I leave the light on.",
    ],
  },
];


(() => {
  const now = new Date();
  document.getElementById("yr").textContent = now.getFullYear();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reading = document.body.dataset.view === "read";
  const list = document.getElementById("poems");
  const pad = (n, k = 2) => String(Math.round(n)).padStart(k, "0");
  const minutes = (poem) => Math.max(1, Math.round(poem.lines.join(" ").split(/\s+/).filter(Boolean).length / 180));
  const load = (src) => new Promise((res, rej) => { const i = new Image(); i.decoding = "async"; i.onload = () => res(i); i.onerror = rej; i.src = src; });

  if (!reading) elsewhere();
  if (!POEMS.length) {
    const e = document.createElement("div");
    e.className = "empty";
    e.innerHTML = "<p>Nothing here yet.</p><p>Some things take longer to say.</p>";
    list.appendChild(e);
    return;
  }
  if (reading) read(); else cards();

  // ---- poems.html: the poems as a list of received signals, one row each between hairlines: a small dot
  // screen of its cover, its title, its first line, how long it takes to read. Hover: the row lifts out of the
  // dark, an arrow slips out, and a small "[ read ]" tag trails the cursor (fine pointers)
  function cards() {
    list.classList.add("index");
    let peek = null, px = 0, py = 0, tx = 0, ty = 0, pr = 0;
    if (fine) {
      peek = document.createElement("div");
      peek.className = "peek";
      peek.setAttribute("aria-hidden", "true");
      peek.innerHTML = "<span>[ read ]</span>";
      document.body.appendChild(peek);
    }
    const trail = () => {
      pr = 0;
      tx += (px - tx) * (calm ? 1 : 0.18);
      ty += (py - ty) * (calm ? 1 : 0.18);
      peek.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
      if (Math.abs(px - tx) > 0.3 || Math.abs(py - ty) > 0.3) pr = requestAnimationFrame(trail);
    };
    SIGNAL.ready().then(() => POEMS.forEach((poem, n) => {
      const a = document.createElement("a");
      a.className = "row";
      a.href = `poem.html#${poem.slug}`;
      const mins = minutes(poem);
      const first = poem.lines.find((l) => l.trim()) || "";
      a.innerHTML = `
        <span class="thumb" style="view-transition-name: cover-${poem.slug}"></span>
        <span class="text"><span class="name">${poem.title}</span><span class="first">${first}</span></span>
        <span class="kind">${pad(mins)} min<span class="arrow" aria-hidden="true">↗</span></span>`;
      a.setAttribute("aria-label", `${poem.title}. Read the poem, about ${mins} minute${mins > 1 ? "s" : ""}.`);
      // the cover, printed as a dot screen, like a picture picked up from far away
      if (poem.cover) load(`assets/poems/${poem.slug}/${poem.cover}.webp`).then((img) => {
        a.querySelector(".thumb").appendChild(SIGNAL.halftone(img, 56, 2.6));
      }).catch(() => {});
      if (peek) {
        a.addEventListener("pointerenter", (e) => {
          px = tx = e.clientX; py = ty = e.clientY;
          peek.style.translate = `${tx}px ${ty}px`;
          peek.classList.add("on");
        });
        a.addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; if (!pr) pr = requestAnimationFrame(trail); });
        a.addEventListener("pointerleave", () => peek.classList.remove("on"));
      }
      list.appendChild(a);
    }));
    addEventListener("scroll", () => peek && peek.classList.remove("on"), { passive: true });
  }

  // ---- poem.html#<slug>: one poem, opening on its title, its art received behind it as glyphs
  function read() {
    const poem = POEMS.find((p) => p.slug === location.hash.slice(1)) || POEMS[0];
    document.title = `${poem.title} — Rohit`;
    render(poem);
    SIGNAL.ready().then(() => journey(poem));
  }

  function render(poem) {
    const a = document.createElement("article");
    a.className = "poem";
    // a poem comes through a part at a time (its head, each stanza, its date), each as it comes into view
    const put = (box, el, i) => { el.style.setProperty("--i", i); box.appendChild(el); return el; };
    const part = (tag, cls) => { const d = document.createElement(tag); d.className = "dry " + cls; return d; };

    // the poem opens on its own screen: a small readout, the title, a hairline
    const head = part("header", "poem-head");
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.innerHTML = `<span>a poem</span><span>${pad(minutes(poem))} min</span>`;
    put(head, meta, 0);
    const h = document.createElement("h1");
    h.textContent = poem.title;
    put(head, h, 1);
    const rule = document.createElement("div");
    rule.className = "rule";
    rule.setAttribute("aria-hidden", "true");
    put(head, rule, 2);
    a.appendChild(head);

    // stanzas, split at the empty lines. A poem with "✦" lines has two kinds of break: "✦" opens a new
    // section (a mark between them) and an empty line is only a pause (a plain gap)
    const sections = poem.lines.includes("✦");
    const stanzas = [[]];
    poem.lines.forEach((l) => {
      const last = stanzas[stanzas.length - 1];
      if (l.trim() && l !== "✦") last.push(l);
      else if (last.length) { const next = []; next.soft = sections && l !== "✦"; stanzas.push(next); }
    });
    const body = document.createElement("div");
    body.className = "lines";
    stanzas.forEach((st, n) => {
      const box = part("p", "stanza" + (st.soft ? " soft" : ""));
      st.forEach((l, i) => {
        const s = document.createElement("span");
        s.textContent = l;
        if (poem.light && n === stanzas.length - 1 && i === st.length - 1) s.className = "light";
        put(box, s, i);
      });
      body.appendChild(box);
    });
    a.appendChild(body);

    if (poem.date) {
      const end = part("footer", "poem-end");
      const t = document.createElement("time");
      t.dateTime = poem.date;
      t.textContent = new Date(poem.date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      put(end, t, 0);
      a.appendChild(end);
    }
    list.appendChild(a);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    list.querySelectorAll(".dry").forEach((p) => io.observe(p));
  }

  // ---- the journey: behind a poem with `art`, each part has its painting received as glyphs on the dark.
  // It surfaces as its part comes up, is fullest while it is read, and sinks away as the next arrives; each
  // drifts slower than the page and slowly pushes in (parallax). Only opacity and transform move.
  function journey(poem) {
    if (!poem.art) return;
    const rooms = [];
    const parts = [];
    list.querySelectorAll(".stanza").forEach((st) => {
      if (st.classList.contains("soft") && parts.length) parts[parts.length - 1][1] = st;
      else parts.push([st, st]);
    });
    const opening = list.querySelector(".poem-head");
    poem.art.forEach((name, n) => {
      if (!name || !parts[n]) return;
      const last = rooms[rooms.length - 1];
      if (last && last.name === name && last.n === n - 1) { last.el = parts[n][1]; last.n = n; return; }
      rooms.push({ name, n, el: parts[n][1], from: n === 0 ? opening : parts[n][0] });
    });
    if (!rooms.length) return;
    const layer = document.createElement("div");
    layer.className = "journey";
    layer.setAttribute("aria-hidden", "true");
    document.body.prepend(layer);
    // where each painting's subject sits, so a crop keeps it (Hope's blindfolded head)
    const FOCUS = { hope: { x: 0.5, y: 0.18 } };
    let W = 0;
    const paint = () => {
      W = innerWidth;
      const w = innerWidth, h = Math.round(innerHeight * 1.16);
      const cell = w < 760 ? 5 : 7;
      rooms.forEach((r, n) => {
        if (!r.src) return;
        const c = SIGNAL.ascii(r.src, { w, h, cell, levels: true, gamma: 1.1, gain: 1.05, floor: 0.1, fray: 0.5, shift: 7, block: 0.995, seed: 11 + n * 7, fit: FOCUS[r.name] || { x: 0.5, y: 0.5 } });
        c.className = "room room-" + r.name;
        if (r.c) { c.style.cssText = r.c.style.cssText; r.c.replaceWith(c); } else layer.appendChild(c);
        if (r.name === poem.cover) c.style.viewTransitionName = `cover-${poem.slug}`;
        r.c = c;
      });
      go();
    };
    rooms.forEach((r) => { r.o = -1; r.p = 0; });
    Promise.all(rooms.map((r, n) => load(`assets/poems/${poem.slug}/${r.name}.webp`).then((img) => { r.src = img; }).catch(() => {}))).then(paint);
    addEventListener("resize", () => { if (Math.abs(innerWidth - W) > 40) { clearTimeout(paint.t); paint.t = setTimeout(paint, 250); } });

    const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    let jr = 0;
    const step = () => {
      jr = 0;
      const vh = innerHeight;
      let moving = false;
      rooms.forEach((r) => {
        if (!r.c) return;
        const top = r.from.getBoundingClientRect().top, bottom = r.el.getBoundingClientRect().bottom;
        const o = Math.min(ease((vh * 0.95 - top) / (vh * 0.45)), ease((bottom - vh * 0.05) / (vh * 0.4)));
        const p = Math.min(1, Math.max(0, (vh - top) / (vh + bottom - top)));
        const k = calm ? 1 : 0.08;
        if (r.o < 0) { r.o = o; r.p = p; }
        r.o += (o - r.o) * k;
        r.p += (p - r.p) * k;
        if (Math.abs(o - r.o) > 0.002 || Math.abs(p - r.p) > 0.0005) moving = true;
        if (r.peak == null) r.peak = parseFloat(getComputedStyle(r.c).getPropertyValue("--peak")) || 0.5;
        r.c.style.opacity = (r.o * r.peak).toFixed(3);
        r.c.style.visibility = r.o < 0.004 ? "hidden" : "visible";
        if (!calm) r.c.style.transform = `translate3d(0, ${((0.5 - r.p) * 9).toFixed(2)}vh, 0) scale(${(1.1 - r.p * 0.08).toFixed(4)})`;
      });
      if (moving) jr = requestAnimationFrame(step);
    };
    const go = () => { if (!jr) jr = requestAnimationFrame(step); };
    addEventListener("scroll", go, { passive: true });
    addEventListener("resize", go);
  }

  // ---- poems.html, the hero: UNMAPPED (was ELSEWHERE), where nothing has to make sense, the way space doesn't. Gravity and
  // scale are optional: the land hangs from the top of the sky with a tree growing down out of it, a small moon
  // has a ladder leaning on it that reaches down to nothing, a staircase climbs out of the dark and stops in
  // mid-air, light falls upward, and a butterfly of light is bigger than the moon (the only colour). The
  // instruments still try: tracking boxes read out coordinates and a measurement that can't be one.
  // All drawn in code, printed as glyphs by signal.js. Still: no parallax here (my ask, 2026-12-07).
  function elsewhere() {
    const hero = document.getElementById("gate");
    const L = {};
    hero.querySelectorAll(".gl").forEach((el) => { L[el.dataset.layer] = el; });

    function scene() {
      const W = hero.clientWidth, H = hero.clientHeight;
      const phone = W < 760;
      const rand = SIGNAL.rng(20261207);
      const cell = phone ? 4 : 5;
      const src = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, w, h); return [c, g]; };
      const put = (el, c) => { el.querySelectorAll("canvas.ascii, .bfly").forEach((n) => n.remove()); el.prepend(c); c.className = "ascii"; };
      // where things are
      const P = phone ? {
        moon: [W * 0.8, H * 0.25, H * 0.034], ladder: [W * 0.93, H * 0.4],
        tree: W * 0.2, stairs: null,
        bfly: [W * 0.5, H * 0.46, W * 0.5],
      } : {
        moon: [W * 0.2, H * 0.4, H * 0.055], ladder: [W * 0.12, H * 0.64],
        tree: W * 0.37, stairs: [W * 0.4, H * 0.88, W * 0.53, H * 0.48, 12],
        bfly: [W * 0.7, H * 0.43, Math.min(H * 0.54, W * 0.36)],
      };

      // stars, everywhere, including below the land
      {
        const dpr = Math.min(2, devicePixelRatio || 1);
        const c = document.createElement("canvas");
        c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
        const g = c.getContext("2d");
        g.scale(dpr, dpr);
        g.font = `400 9px ${SIGNAL.MONO}`;
        for (let i = 0, n = Math.round(W * H / 2400); i < n; i++) {
          const x = rand() * W, y = rand() * H, b = Math.pow(rand(), 3);
          g.fillStyle = `rgba(233,230,223,${(0.12 + b * 0.75).toFixed(2)})`;
          if (b > 0.82) g.fillText("+", x, y); else g.fillRect(x, y, b > 0.4 ? 1.5 : 1, b > 0.4 ? 1.5 : 1);
        }
        put(L.stars, c);
      }

      // the impossible things, in white glyphs
      const [c, g] = src(W, H);
      g.globalCompositeOperation = "lighter";
      g.lineCap = "round";

      // light that falls upward: thin curtains rising out of the dark, brightest where they begin
      for (let i = 0; i < (phone ? 12 : 26); i++) {
        const x = rand() * W, y0 = H * (0.82 + rand() * 0.2), len = H * (0.18 + rand() * 0.42), w = 1 + rand() * (phone ? 5 : 9);
        const lg = g.createLinearGradient(0, y0, 0, y0 - len);
        lg.addColorStop(0, `rgba(255,255,255,${(0.12 + rand() * 0.22).toFixed(2)})`); lg.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = lg;
        g.fillRect(x, y0 - len, w, len);
      }

      // the land, hanging from the top of the sky: dunes upside down, lit along their lower edges
      const crest = (k, x) => H * (phone ? 0.15 : 0.21) - k * H * 0.032 + Math.sin(x / W * (1.4 + k * 0.6) * Math.PI + k * 2.1) * H * (0.03 + k * 0.006) + Math.sin(x / W * 6.1 + k) * H * 0.01;
      for (let k = 3; k >= 0; k--) {
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "#000";
        g.beginPath(); g.moveTo(0, 0);
        for (let x = 0; x <= W; x += 8) g.lineTo(x, crest(k, x));
        g.lineTo(W, 0); g.closePath(); g.fill();
        g.globalCompositeOperation = "lighter";
        g.lineWidth = Math.max(2, H * 0.005);
        const lit = 0.9 + (3 - k) * 0.1;
        for (let j = 0; j < 12; j++) {
          g.strokeStyle = `rgba(255,255,255,${(lit * 0.5 * Math.exp(-j / 2.8)).toFixed(3)})`;
          g.beginPath();
          for (let x = 0; x <= W; x += 8) { const y = crest(k, x) - j * H * 0.005; x ? g.lineTo(x, y) : g.moveTo(x, y); }
          g.stroke();
        }
      }
      // a tree growing down out of it
      {
        const tx = P.tree, ty = crest(0, P.tree) - 2, th = H * 0.1;
        g.strokeStyle = "rgba(255,255,255,1)"; g.lineWidth = Math.max(3, th * 0.09);
        g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + th * 0.08, ty + th * 0.5, tx - th * 0.04, ty + th); g.stroke();
        for (let i = 0; i < 420; i++) {
          const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * th * 0.55;
          const x = tx - th * 0.04 + Math.cos(a) * r * 1.2, y = ty + th * 1.35 + Math.sin(a) * r * 0.8;
          g.fillStyle = `rgba(255,255,255,${(0.35 + rand() * 0.55).toFixed(2)})`;
          g.fillRect(x, y, 3.5, 3.5);
        }
      }

      // a small moon, lit from the side, with a ladder leaning on it that reaches down to nothing
      {
        const [mx, my, mr] = P.moon;
        const rg = g.createRadialGradient(mx - mr * 0.45, my - mr * 0.4, mr * 0.1, mx, my, mr * 1.05);
        rg.addColorStop(0, "rgba(255,255,255,.95)"); rg.addColorStop(0.7, "rgba(255,255,255,.55)"); rg.addColorStop(1, "rgba(255,255,255,.12)");
        g.fillStyle = rg; g.beginPath(); g.arc(mx, my, mr, 0, Math.PI * 2); g.fill();
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "rgba(0,0,0,.35)";
        [[0.3, 0.2, 0.22], [-0.25, 0.35, 0.14], [0.1, -0.35, 0.12]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(mx + dx * mr, my + dy * mr, r * mr, 0, Math.PI * 2); g.fill(); });
        g.globalCompositeOperation = "lighter";
        const [lx, ly] = P.ladder;
        const top = [mx - mr * 0.55, my + mr * 0.7];
        const along = [lx - top[0], ly - top[1]], len = Math.hypot(...along), nx = -along[1] / len, ny = along[0] / len, gap = mr * 0.42;
        const rail = (s) => {
          const lg = g.createLinearGradient(top[0], top[1], lx, ly);
          lg.addColorStop(0, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,.05)");
          g.strokeStyle = lg; g.lineWidth = Math.max(4, mr * 0.12);
          g.beginPath(); g.moveTo(top[0] + nx * gap * s, top[1] + ny * gap * s); g.lineTo(lx + nx * gap * s, ly + ny * gap * s); g.stroke();
        };
        rail(-0.5); rail(0.5);
        for (let t = 0.06; t < 0.92; t += 0.09) {
          const x = top[0] + along[0] * t, y = top[1] + along[1] * t;
          g.strokeStyle = `rgba(255,255,255,${(0.95 * (1 - t * 0.85)).toFixed(2)})`;
          g.beginPath(); g.moveTo(x - nx * gap * 0.5, y - ny * gap * 0.5); g.lineTo(x + nx * gap * 0.5, y + ny * gap * 0.5); g.stroke();
        }
      }

      // a staircase climbing out of the dark and stopping in mid-air (not on phones: no room above the words)
      if (P.stairs) {
        const [x0, y0, x1, y1, n] = P.stairs;
        const sw = (x1 - x0) / n, sh = (y0 - y1) / n;
        for (let i = 0; i < n; i++) {
          const x = x0 + i * sw, y = y0 - (i + 1) * sh, a = 0.8 * (1 - i / n) + 0.25;
          g.fillStyle = `rgba(255,255,255,${(a * 0.42).toFixed(3)})`;
          g.fillRect(x, y, sw * 2.2, sh);
          g.fillStyle = `rgba(255,255,255,${Math.min(1, a * 1.3).toFixed(3)})`;
          g.fillRect(x, y, sw * 2.2, Math.max(4, sh * 0.28));
        }
      }
      put(L.sky, SIGNAL.ascii(c, { w: W, h: H, cell, gamma: 0.9, gain: 1.1, floor: 0.05, fray: 0.5, shift: 9, seed: 57, block: 0.985 }));

      // the butterfly of light, bigger than the moon: blue wings, a white body
      const [bx, by, bs] = P.bfly;
      {
        const n = Math.round(bs);
        const [bc, bg] = src(n, n);
        butterfly(bg, n);
        const o = { w: n, h: n, cell: phone ? 3 : 4, fray: 0.4, shift: 4 };
        const wings = SIGNAL.ascii(bc, { ...o, color: "158,197,255", gamma: 0.75, gain: 1.2, floor: 0.06, block: 0.999, seed: 91 });
        const core = SIGNAL.ascii(bc, { ...o, color: "246,250,255", gamma: 2.4, gain: 1.15, floor: 0.32, block: 0.9, fray: 0.2, shift: 0, seed: 92 });
        const wrap = document.createElement("div");
        wrap.className = "bfly";
        Object.assign(wrap.style, { left: `${48 + bx - n / 2}px`, top: `${by - n / 2}px`, width: `${n}px`, height: `${n}px` });
        wrap.append(wings, core);
        L.sky.appendChild(wrap);
      }

      // near dust: a few big out-of-focus specks
      {
        const dpr = Math.min(2, devicePixelRatio || 1);
        const d = document.createElement("canvas");
        d.width = Math.round(W * dpr); d.height = Math.round(H * dpr);
        const dg = d.getContext("2d");
        dg.scale(dpr, dpr);
        for (let i = 0; i < (phone ? 12 : 22); i++) {
          const x = rand() * W, y = H * (0.25 + rand() * 0.75), r = 1 + rand() * 3.5;
          const rg = dg.createRadialGradient(x, y, 0, x, y, r * 3);
          rg.addColorStop(0, `rgba(233,230,223,${(0.18 + rand() * 0.3).toFixed(2)})`); rg.addColorStop(1, "rgba(233,230,223,0)");
          dg.fillStyle = rg; dg.beginPath(); dg.arc(x, y, r * 3, 0, Math.PI * 2); dg.fill();
        }
        put(L.near, d);
      }

      // the instruments, trying anyway: a box on each thing, its coordinates, and a measurement that can't be one
      const tag = (x, y, w, h, say, cls = "") => {
        const l = x - w / 2, t = y - h / 2;
        return `<g class="box ${cls}"><rect x="${l.toFixed(1)}" y="${t.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6"/>` +
          (say ? `<text x="${l.toFixed(1)}" y="${(t - 20).toFixed(1)}">x: ${pad(x, 4)} y: ${pad(y, 4)}<tspan x="${l.toFixed(1)}" dy="13">${say}</tspan></text>` : "") + "</g>";
      };
      const [mx, my, mr] = P.moon, [sx0, sy0, sx1, sy1] = P.stairs || [];
      const treeY = crest(0, P.tree) + H * 0.125;
      // the butterfly's dust, still hanging where it flew
      let dust = "";
      for (let i = 0; i < 40; i++) {
        const t = rand(), x = bx - bs * (0.3 + t * 0.9) + (rand() - 0.5) * 30, y = by + Math.sin(t * 5) * bs * 0.18 + bs * 0.12 + (rand() - 0.5) * 30;
        dust += `<circle class="dust" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.5 + rand() * 1.3).toFixed(2)}" opacity="${((1 - t) * (0.3 + rand() * 0.6)).toFixed(2)}"/>`;
      }
      L.sky.querySelector(".hud")?.remove();
      L.sky.insertAdjacentHTML("beforeend", `<svg class="hud" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${dust}` +
        tag(bx, by, bs * 0.8, bs * 0.72, "size: bigger than the moon", "accent") +
        tag(bx + bs * 0.2, by - bs * 0.36, bs * 0.12, bs * 0.12, "", "accent") +
        tag(mx, my, mr * 2.8, mr * 2.8, "distance: two sleeps") +
        tag(P.tree - H * 0.004, treeY, H * (phone ? 0.11 : 0.16), H * (phone ? 0.12 : 0.17), "gravity: optional") +
        (phone ? "" : tag(sx1 + (sx1 - sx0) * 0.05, sy1 + H * 0.04, W * 0.07, H * 0.11, "leads: up, mostly")) +
        "</svg>");
    }

    // a butterfly of light, seen a little from the side: the near wings full, the far ones foreshortened,
    // each wing bright at the body and fading to its edge, dark veins through it, a lit rim, a glowing body
    function butterfly(g, s) {
      const u = s / 100;
      g.save();
      g.translate(s * 0.5, s * 0.56);
      g.rotate(-0.38);
      g.lineCap = "round"; g.lineJoin = "round";
      const wing = (side, k) => {
        const X = (v) => side * k * v * u, Y = (v) => v * u;
        const upper = new Path2D(), lower = new Path2D();
        upper.moveTo(0, Y(-5));
        upper.bezierCurveTo(X(12), Y(-40), X(46), Y(-48), X(44), Y(-24));
        upper.bezierCurveTo(X(42), Y(-8), X(18), Y(-2), 0, 0);
        lower.moveTo(0, Y(2));
        lower.bezierCurveTo(X(30), Y(2), X(36), Y(26), X(20), Y(32));
        lower.bezierCurveTo(X(9), Y(35), X(2), Y(18), 0, Y(7));
        [[upper, 46], [lower, 34]].forEach(([path, reach]) => {
          const rg = g.createRadialGradient(0, 0, 0, 0, 0, reach * u * Math.max(k, 0.6));
          rg.addColorStop(0, "rgba(255,255,255,.95)"); rg.addColorStop(0.45, "rgba(255,255,255,.62)"); rg.addColorStop(1, "rgba(255,255,255,.28)");
          g.fillStyle = rg; g.fill(path);
          g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1.6 * u; g.stroke(path);
        });
        // veins, fanning out from the body
        g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1.1 * u;
        [[-30, 30], [-38, 16], [-22, 40], [-12, 42]].forEach(([y, x]) => { g.beginPath(); g.moveTo(0, Y(-3)); g.quadraticCurveTo(X(x * 0.5), Y(y * 0.7), X(x), Y(y)); g.stroke(); });
        [[18, 26], [28, 16]].forEach(([y, x]) => { g.beginPath(); g.moveTo(0, Y(4)); g.quadraticCurveTo(X(x * 0.5), Y(y * 0.5), X(x), Y(y)); g.stroke(); });
      };
      wing(-1, 0.58);
      wing(1, 1);
      // the body and its glow
      g.shadowColor = "#fff"; g.shadowBlur = 8 * u;
      g.fillStyle = "#fff";
      g.beginPath(); g.ellipse(0, Y0(2), 2.6 * u, 15 * u, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(0, -15 * u, 3 * u, 0, Math.PI * 2); g.fill();
      g.shadowBlur = 0;
      g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 0.9 * u;
      g.beginPath(); g.moveTo(0, -17 * u); g.quadraticCurveTo(-3 * u, -26 * u, -8 * u, -29 * u); g.stroke();
      g.beginPath(); g.moveTo(0, -17 * u); g.quadraticCurveTo(2 * u, -27 * u, 6 * u, -31 * u); g.stroke();
      g.restore();
      function Y0(v) { return v * u; }
    }


    let W = 0;
    const build = () => { W = hero.clientWidth; scene(); hero.classList.add("is-ready"); };
    SIGNAL.ready().then(build);
    addEventListener("resize", () => { if (Math.abs(hero.clientWidth - W) > 40) { clearTimeout(build.t); build.t = setTimeout(build, 250); } });
  }
})();
