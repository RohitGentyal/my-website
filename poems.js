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

  // ---- poems.html, the hero: UNMAPPED, shot the way a Christopher Nolan film would be (my ask, 2026-12-07):
  // one image at an impossible scale. A black hole hangs over the land, its disk of light bent up over the top
  // and under the bottom of the dark; the land runs to the horizon and the far city folds up overhead, hanging
  // upside down from the sky; one small person stands on the ground looking up, and beside their raised hand a
  // blue butterfly of light (the only colour) is leaving: something never said. Time runs slower here.
  // The instruments still try: tracking boxes read out coordinates and a measurement that can't be one.
  // All drawn in code, printed as glyphs by signal.js. Still: no parallax here (my ask, 2026-12-07).
  function elsewhere() {
    const hero = document.getElementById("gate");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let A = null;
    const L = {};
    hero.querySelectorAll(".gl").forEach((el) => { L[el.dataset.layer] = el; });
    // arrival: every visit to this page is counted (once a browser session, on the live site only) by a small
    // public counter (Abacus, no key, no cookies: only the hit), and the visitor is told their number
    const arrival = document.getElementById("arrival"), landed = performance.now();
    // letters settle left to right out of noise
    const scramble = (el, to) => {
      if (still) { el.textContent = to; return; }
      const t0 = performance.now(), noise = "·:;-=+*x%#01";
      const go = (now) => {
        const k = Math.min(1, (now - t0) / 520), n = Math.floor(to.length * k);
        el.textContent = to.slice(0, n) + Array.from(to.slice(n), (ch) => (ch === " " ? " " : noise[(Math.random() * noise.length) | 0])).join("");
        if (k < 1) requestAnimationFrame(go);
      };
      requestAnimationFrame(go);
    };
    if (arrival) {
      const live = !/^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname);
      const KEY = "rohitgentyal-unmapped/arrivals";
      const seen = live && sessionStorage.getItem("unmapped-arrival");
      const ask = seen ? Promise.resolve(+seen)
        : fetch(`https://abacus.jasoncameron.dev/${live ? "hit" : "get"}/${KEY}`).then((r) => (r.ok ? r.json() : null)).then((d) => {
          if (d && live) sessionStorage.setItem("unmapped-arrival", d.value);
          return d ? d.value : 0;
        });
      ask.then((n) => {
        if (!Number.isFinite(n) || n < 1) return;
        const th = n % 100 > 10 && n % 100 < 14 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
        const digits = Math.max(4, String(n).length);
        arrival.setAttribute("aria-label", `You are arrival number ${n}, the ${n}${th} to land here.`);
        arrival.innerHTML = `<span class="arr-k" aria-hidden="true">Arrival</span><button class="arr-n" type="button" aria-label="When did I land?">Nº <b>${"0".repeat(digits)}</b></button><span class="arr-say" aria-live="polite">you are the ${n}${th} to land here</span>`;
        // tap the number: it tells you when you landed, here and out there, then goes back
        const say = arrival.querySelector(".arr-say"), first = say.textContent;
        arrival.querySelector(".arr-n").addEventListener("click", () => {
          const here = (performance.now() - landed) / 1000, there = here * 61362;
          const to = `you landed ${hms(here)} ago here, ${Math.floor(there / 31557600)}y ${pad(Math.floor((there % 31557600) / 86400), 3)}d ago out there`;
          scramble(say, to);
          clearTimeout(say.t); say.t = setTimeout(() => scramble(say, first), 4200);
        });
        arrival.hidden = false;
        const b = arrival.querySelector("b");
        if (still) { b.textContent = String(n).padStart(digits, "0"); return; }
        // the number rolls up once the picture has opened
        const t0 = performance.now() + 2600, dur = 1800;
        const roll = (now) => {
          const k = Math.min(1, Math.max(0, (now - t0) / dur)), e = 1 - Math.pow(1 - k, 4);
          b.textContent = String(Math.round(n * e)).padStart(digits, "0");
          if (k < 1) requestAnimationFrame(roll);
        };
        requestAnimationFrame(roll);
      }).catch(() => {});
    }

    function scene() {
      const W = hero.clientWidth, H = hero.clientHeight;
      const phone = W < 760;
      const rand = SIGNAL.rng(20261207);
      const cell = phone ? 4 : 5;
      const src = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, w, h); return [c, g]; };
      const put = (el, c) => { el.querySelectorAll("canvas.ascii, .bfly, .one, .trail").forEach((n) => n.remove()); el.prepend(c); c.className = "ascii"; };
      const TAU = Math.PI * 2;

      // the frame: where the black hole hangs, where the horizon is, where the one person stands
      const cx = phone ? W * 0.56 : W * 0.6, cy = phone ? H * 0.185 : H * 0.32;
      const R = phone ? W * 0.16 : H * 0.15;
      const horizon = phone ? H * 0.33 : H * 0.64;
      const fx = phone ? W * 0.3 : W * 0.6, feet = phone ? H * 0.45 : H * 0.78, fh = phone ? 80 : 150;

      // stars
      {
        const dpr = Math.min(2, devicePixelRatio || 1);
        const s = document.createElement("canvas");
        s.width = Math.round(W * dpr); s.height = Math.round(H * dpr);
        const sg = s.getContext("2d");
        sg.scale(dpr, dpr);
        sg.font = `400 9px ${SIGNAL.MONO}`;
        for (let i = 0, n = Math.round(W * H / 2200); i < n; i++) {
          const x = rand() * W, y = rand() * horizon, b = Math.pow(rand(), 3);
          // light bends round the hole: no stars inside its shadow
          if (Math.hypot(x - cx, y - cy) < R * 1.15) continue;
          sg.fillStyle = `rgba(233,230,223,${(0.1 + b * 0.75).toFixed(2)})`;
          if (b > 0.88) sg.fillText("+", x, y); else sg.fillRect(x, y, b > 0.45 ? 1.5 : 1, b > 0.45 ? 1.5 : 1);
        }
        put(L.stars, s);
      }

      const [c, g] = src(W, H);
      g.lineCap = "round"; g.lineJoin = "round";
      g.globalCompositeOperation = "lighter";
      const glow = (x, y, rx, ry, a, rot = 0) => {
        g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, ry / rx);
        const rg = g.createRadialGradient(0, 0, 0, 0, 0, rx);
        rg.addColorStop(0, `rgba(255,255,255,${a})`); rg.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = rg; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore();
      };
      // the side of the disk turning toward us is brighter (left), the side turning away dimmer
      const beam = (x) => 1.25 - 0.55 * Math.max(-1, Math.min(1, (x - cx) / (R * 3)));

      // far off, another galaxy, tilted: the only other place out here, turning too slowly to see
      const gx = phone ? W * 0.2 : W * 0.17, gy = phone ? H * 0.1 : H * 0.21, gr = phone ? W * 0.12 : H * 0.17, rot = -0.35;
      {
        glow(gx, gy, gr * 0.45, gr * 0.2, 0.55, rot);
        for (let i = 0; i < 9000; i++) {
          const arm = i % 2, t = Math.pow(rand(), 0.7) * 3.4;
          const a = t * 1.9 + arm * Math.PI + (rand() - 0.5) * 0.55;
          const r = gr * (0.05 + t / 3.4) * (0.9 + rand() * 0.2);
          const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.42;
          g.fillStyle = `rgba(255,255,255,${(((1 - t / 3.4) * 0.5 + 0.06) * rand()).toFixed(3)})`;
          g.fillRect(gx + x * Math.cos(rot) - y * Math.sin(rot), gy + x * Math.sin(rot) + y * Math.cos(rot), 1.6, 1.6);
        }
      }

      // the black hole, expanded after my reference (2026-12-07): a long tilted disk of streaming filaments,
      // the side turning toward us (lower right) brighter, thin crisp rings of bent light hugging a clean
      // round shadow; the land is in front, so nothing of it shows below the horizon
      const TILT = phone ? 0.5 : 0.62, FLAT = 0.2, ct = Math.cos(TILT), st = Math.sin(TILT);
      const onDisk = (rho, ph) => { const u = Math.cos(ph) * rho, v = Math.sin(ph) * rho * FLAT; return [cx + u * ct - v * st, cy + u * st + v * ct]; };
      const strands = (front, count, r0, r1, bright) => {
        for (let i = 0; i < count; i++) {
          const rho = R * (r0 + Math.pow(rand(), 1.7) * (r1 - r0));
          const ph0 = (front ? 0 : Math.PI) + rand() * Math.PI, len = (0.08 + rand() * 0.4) * (1.6 * R / rho + 0.3);
          const near = Math.min(1, Math.pow(1.6 * R / rho, 1.3)), dop = 0.5 + 0.5 * Math.cos(ph0 + len / 2);
          const a = Math.max(0.12, near) * (0.4 + 0.6 * dop) * (0.35 + rand() * 0.65) * bright;
          g.strokeStyle = `rgba(255,255,255,${Math.min(1, a).toFixed(3)})`;
          g.lineWidth = 1.8 + rand() * 2.6 * Math.min(1.6, 1.6 * R / rho);
          const wob = rand() * 9;
          g.beginPath();
          for (let k = 0; k <= 10; k++) {
            const ph = ph0 + len * k / 10, [x, y] = onDisk(rho * (1 + Math.sin(k * 0.9 + wob) * 0.018), ph);
            k ? g.lineTo(x, y) : g.moveTo(x, y);
          }
          g.stroke();
        }
      };
      g.save(); g.beginPath(); g.rect(0, 0, W, horizon); g.clip();
      // the back of the disk, behind the hole
      glow(cx, cy, R * 6.2, R * 6.2 * FLAT * 1.4, 0.2, TILT);
      strands(false, phone ? 700 : 1300, 1.15, 6.4, 0.75);
      // light from behind it, bent round: thin rings hugging the shadow, bright on the side turning to us
      for (let k = 0; k < 16; k++) {
        const r = R * (1.03 + k * 0.024 + rand() * 0.012), a0 = -1.95 + rand() * 0.5, a1 = 2.1 - rand() * 0.6;
        g.strokeStyle = `rgba(255,255,255,${((0.85 - k * 0.04) * (0.6 + rand() * 0.4)).toFixed(3)})`; g.lineWidth = 2 + rand() * 1.6;
        g.beginPath(); g.arc(cx, cy, r, a0, a1); g.stroke();
        g.strokeStyle = `rgba(255,255,255,${(0.3 - k * 0.015).toFixed(3)})`;
        g.beginPath(); g.arc(cx, cy, r, a1 + 0.2, a0 + TAU - 0.2); g.stroke();
      }
      glow(...onDisk(R * 1.5, Math.PI + 0.35), R * 0.9, R * 0.45, 0.22, TILT);
      // the shadow itself: nothing, perfectly round
      g.globalCompositeOperation = "source-over";
      g.fillStyle = "#000"; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
      g.globalCompositeOperation = "lighter";
      // the photon ring: light that went all the way round
      g.strokeStyle = "rgba(255,255,255,1)"; g.lineWidth = Math.max(5, R * 0.05);
      g.beginPath(); g.arc(cx, cy, R * 1.03, 0, TAU); g.stroke();
      // the front of the disk, across the hole, and its hottest knot just outside it on the bright side
      strands(true, phone ? 900 : 1700, 1.15, 6.4, 1);
      strands(true, phone ? 160 : 320, 1.2, 2.3, 1.2);
      glow(...onDisk(R * 1.7, 0.55), R * 1.1, R * 0.5, 0.28, TILT);
      g.restore();
      // the land: a grid running to the horizon, faint where it is far
      {
        for (let i = 1; i <= 12; i++) {
          const k = Math.pow(i / 12, 2.1), y = horizon + (H - horizon) * k;
          g.strokeStyle = `rgba(255,255,255,${(0.3 + k * 0.5).toFixed(2)})`; g.lineWidth = 2 + k * 5;
          g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
        }
        const lg = g.createLinearGradient(0, horizon, 0, H);
        lg.addColorStop(0, "rgba(255,255,255,.15)"); lg.addColorStop(1, "rgba(255,255,255,.7)");
        g.strokeStyle = lg; g.lineWidth = 3;
        for (let i = -16; i <= 16; i++) { g.beginPath(); g.moveTo(cx + i * W * 0.012, horizon); g.lineTo(cx + i * W * 0.16, H); g.stroke(); }
        // the horizon line, and the disk's light lying on the ground under it
        g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 3;
        g.beginPath(); g.moveTo(0, horizon); g.lineTo(W, horizon); g.stroke();
        glow(cx, horizon + (H - horizon) * 0.08, R * 3.2, (H - horizon) * 0.12, 0.16);
        // the ground gives way to the words: it fades out under the title and under the way in
        if (!phone) {
          g.save(); g.globalCompositeOperation = "destination-out";
          const m = g.createLinearGradient(0, 0, W, 0);
          m.addColorStop(0, "rgba(0,0,0,.9)"); m.addColorStop(0.44, "rgba(0,0,0,0)"); m.addColorStop(0.74, "rgba(0,0,0,0)"); m.addColorStop(1, "rgba(0,0,0,.8)");
          g.fillStyle = m; g.fillRect(0, horizon + 4, W, H - horizon); g.restore();
        }
      }
      // the faintest haze, so the dark has depth
      for (let i = 0; i < 10; i++) glow(rand() * W, horizon * (0.3 + rand() * 0.7), W * (0.06 + rand() * 0.1), H * (0.03 + rand() * 0.05), (0.015 + rand() * 0.03).toFixed(3), rand() * Math.PI);
      const sky = SIGNAL.ascii(c, { w: W, h: H, cell, gamma: 0.9, gain: 1.2, floor: 0.05, fray: 0.45, shift: 8, seed: 57, block: 0.975 });
      put(L.sky, sky);
      // the cells that move: the disk's light streams round the hole; everything else shimmers like a live
      // signal, slower the closer it is to the hole, frozen at its edge (time runs slower there)
      const G = sky.grid, disk = [], rest = [], gal = [];
      const gc = Math.cos(-rot), gs = Math.sin(-rot);
      for (let r = 0; r < G.rows; r++) for (let k = 0; k < G.cols; k++) {
        let l = G.L[r * G.cols + k];
        const x = (k + 0.5) * G.cw, y = (r + 0.5) * G.ch, d = Math.hypot(x - cx, y - cy) / R;
        // the photon ring is too fine to survive the glyphs, so it is printed outright: one clean ring of
        // cells round the shadow, the sharpest thing on the page
        const rv = -(x - cx) * st + (y - cy) * ct;
        // (not where the front of the disk crosses in front of it)
        if (Math.abs(d - 1.035) * R < G.ch * 0.6 && y < horizon && (rv < 0 || rv > R * 0.42)) { l = 1; G.L[r * G.cols + k] = 1; SIGNAL.cell(sky, k, r, 1); continue; }
        if (l < 0) continue;
        // the far galaxy's cells: its arms can turn
        const lx = (x - gx) * gc - (y - gy) * gs, ly = ((x - gx) * gs + (y - gy) * gc) / 0.42, dg = Math.hypot(lx, ly) / gr;
        if (dg < 1.15) { gal.push([k, r, l, Math.atan2(ly, lx), dg]); continue; }
        const du = (x - cx) * ct + (y - cy) * st, dv = -(x - cx) * st + (y - cy) * ct;
        if (d > 0.98 && d < 1.45) disk.push([k, r, l, Math.atan2(y - cy, x - cx) * 3]);
        else if (Math.abs(du) < R * 6.6 && Math.abs(dv) < Math.max(R * 0.3, Math.abs(du) * FLAT * 1.15)) disk.push([k, r, l, du / R * 1.6]);
        else rest.push([k, r, l, Math.max(0, Math.min(1, (d - 1.4) / 4))]);
      }
      const trail = document.createElement("canvas");
      trail.className = "trail";
      L.sky.appendChild(trail);

      // the one person, small, standing on the ground, back to us. They are alive (see pose() below): they
      // lift a hand and let each butterfly go, watch it fall, sway, their coat pulled toward the hole; time
      // leaves echoes of them behind; they stand on the grid as on still water, with a faint reflection
      const hand = [fx + fh * 0.26, feet - fh * 1.08];
      let person;
      {
        const n = Math.round(fh * 1.5), [pc, pg] = src(n, n);
        const one = document.createElement("canvas"), ref = document.createElement("canvas");
        one.className = "one"; ref.className = "one one-ref";
        Object.assign(one.style, { left: `${48 + fx - n / 2}px`, top: `${feet - n + 4}px`, width: `${n}px`, height: `${n}px` });
        Object.assign(ref.style, { left: `${48 + fx - n / 2}px`, top: `${feet + 2}px`, width: `${n}px`, height: `${n}px` });
        L.sky.append(ref, one);
        person = { n, pc, pg, s: fh / 100, one, ref };
        figure(person, { arm: 1, open: 0, look: 0.3, up: 1, lean: 0, hem: 0, rest: 0 });
      }

      // the butterfly of light, just leaving the raised hand: blue wings, a white body
      const bs = phone ? 76 : 132, bx = hand[0] + bs * 0.72, by = hand[1] - bs * (phone ? 0.05 : 0.3);
      {
        const n = Math.round(bs);
        const [bc, bg] = src(n, n);
        butterfly(bg, n);
        const o = { w: n, h: n, cell: 3, fray: 0.3, shift: 1 };
        const wings = SIGNAL.ascii(bc, { ...o, color: "158,197,255", gamma: 0.75, gain: 1.2, floor: 0.06, block: 0.999, seed: 91 });
        const core = SIGNAL.ascii(bc, { ...o, color: "246,250,255", gamma: 2.4, gain: 1.15, floor: 0.32, block: 0.9, fray: 0.2, shift: 0, seed: 92 });
        const wrap = document.createElement("div");
        wrap.className = "bfly";
        Object.assign(wrap.style, { left: `${48 + bx - n / 2}px`, top: `${by - n / 2}px`, width: `${n}px`, height: `${n}px` });
        wrap.append(wings, core);
        L.sky.appendChild(wrap);
      }

      // near dust
      {
        const dpr = Math.min(2, devicePixelRatio || 1);
        const d = document.createElement("canvas");
        d.width = Math.round(W * dpr); d.height = Math.round(H * dpr);
        const dg = d.getContext("2d");
        dg.scale(dpr, dpr);
        for (let i = 0; i < (phone ? 10 : 18); i++) {
          const x = rand() * W, y = H * (0.25 + rand() * 0.75), r = 1 + rand() * 3.5;
          const rg = dg.createRadialGradient(x, y, 0, x, y, r * 3);
          rg.addColorStop(0, `rgba(233,230,223,${(0.18 + rand() * 0.3).toFixed(2)})`); rg.addColorStop(1, "rgba(233,230,223,0)");
          dg.fillStyle = rg; dg.beginPath(); dg.arc(x, y, r * 3, 0, TAU); dg.fill();
        }
        put(L.near, d);
      }

      // the instruments, trying anyway
      const tag = (x, y, w, h, say, cls = "") => {
        const l = x - w / 2, t = y - h / 2;
        return `<g class="box ${cls}"><rect x="${l.toFixed(1)}" y="${t.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6"/>` +
          (say ? `<text x="${l.toFixed(1)}" y="${(t - 20).toFixed(1)}">x: ${pad(x, 4)} y: ${pad(y, 4)}<tspan x="${l.toFixed(1)}" dy="13">${say}</tspan></text>` : "") + "</g>";
      };
      L.sky.querySelector(".hud")?.remove();
      L.sky.insertAdjacentHTML("beforeend", `<svg class="hud" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">` +
        tag(cx, cy, R * 2.3, R * 2.3, "out there: 0y 000d 00h", "clock") +
        tag(bx, by, bs * 1.1, bs * 1.05, "status: leaving", "accent track") +
        "</svg>");
      const hud = L.sky.querySelector(".hud");
      hud.querySelector(".clock text").firstChild.nodeValue = "here 00:00:00";
      // where the butterfly goes: up and round into the edge of the hole, which it never quite reaches
      const side = bx < cx ? -1 : 1;
      const E = [cx + side * R * 0.5, cy + R * 1.2], C = [bx + side * R * 0.8, (by + E[1]) / 2 - R * 0.2];
      // the dust canvas (1x, it only holds soft dots)
      const tx0 = 0, ty0 = 0;
      trail.width = Math.ceil(W); trail.height = Math.ceil(H);
      Object.assign(trail.style, { top: "0px", width: `${trail.width}px`, height: `${trail.height}px` });
      A = { sky, disk, rest, trail, tg: trail.getContext("2d"), wrap: L.sky.querySelector(".bfly"), wings: [...L.sky.querySelectorAll(".bfly canvas")],
        bx, by, bs, C, E, cx, cy, tx0, ty0, clock: hud.querySelector(".clock text"), track: hud.querySelector(".track"), t0: performance.now(),
        R, W, H, horizon, fx, feet, fh, hand, person, lastEcho: 0, wave: -1e9, gx, gy, gr, rot, gal, spin: 0, boost: 0, extra: 0, flies: [], waves: [], dirty: new Map() };
    }

    // the person, drawn as a pose (all in units of a 100-tall figure, feet at 99) and printed as glyphs.
    // arm 0 at the side … 1 raised; open spreads the fingers; look turns the head (−1 left … 1 right),
    // up tips it back; lean sways the body over planted feet; hem is the coat's flutter
    function figure(F, q) {
      // an astronaut, seen from behind: a big helmet catching the hole's light on its edge, a life-support
      // pack, a soft suit with ringed joints, boots, a glove; a loose tether drifts from the pack toward the
      // hole (q.hem is its pull). Mid tones inside, a bright rim, dark seams, so the glyphs have something to
      // read; feet stay planted, the body sways (q.lean)
      const { n, pc, pg, s } = F, ox = n / 2, oy = n - 4;
      const U = (x, y) => [ox + (x + q.lean * (1 - y / 100)) * s, oy - (100 - y) * s];
      const mix = (a, b, k) => a + (b - a) * k;
      const side = A && A.cx < A.fx ? -1 : 1;
      pg.clearRect(0, 0, n, n);
      pg.lineCap = "round"; pg.lineJoin = "round";
      const W8 = (a) => `rgba(255,255,255,${a})`;
      // the tether: from the pack, a slack curve drifting toward the hole
      pg.strokeStyle = W8(0.55); pg.lineWidth = 1.6 * s * 1.4;
      pg.beginPath(); pg.moveTo(...U(side * 9, 46));
      pg.bezierCurveTo(...U(side * (20 + q.hem * 4), 62), ...U(side * (30 + q.hem * 6), 30 + q.hem * 6), ...U(side * (40 + q.hem * 8), 40 - q.hem * 4)); pg.stroke();
      // legs and boots
      pg.strokeStyle = W8(0.8); pg.lineWidth = 11 * s;
      pg.beginPath(); pg.moveTo(...U(-6, 60)); pg.lineTo(...U(-7, 90)); pg.stroke();
      pg.beginPath(); pg.moveTo(...U(6, 60)); pg.lineTo(...U(7, 90)); pg.stroke();
      pg.fillStyle = W8(0.95);
      pg.beginPath(); pg.moveTo(...U(-14, 99)); pg.lineTo(...U(-1, 99)); pg.lineTo(...U(-2, 90)); pg.lineTo(...U(-12, 90)); pg.closePath(); pg.fill();
      pg.beginPath(); pg.moveTo(...U(14, 99)); pg.lineTo(...U(1, 99)); pg.lineTo(...U(2, 90)); pg.lineTo(...U(12, 90)); pg.closePath(); pg.fill();
      // the suit
      pg.fillStyle = W8(0.78);
      pg.beginPath(); pg.moveTo(...U(-15, 24)); pg.lineTo(...U(15, 24)); pg.lineTo(...U(14, 64)); pg.lineTo(...U(-14, 64)); pg.closePath(); pg.fill();
      // arms: one at rest, one rising to let go
      pg.strokeStyle = W8(0.8); pg.lineWidth = 8.5 * s;
      pg.beginPath(); pg.moveTo(...U(-13, 27)); pg.lineTo(...U(-17 - q.rest, 44)); pg.lineTo(...U(-16 - q.rest, 58)); pg.stroke();
      const a = q.arm, el = [mix(17, 20, a), mix(44, 8, a)], hd = [mix(16, 26, a), mix(60, -8, a)];
      pg.beginPath(); pg.moveTo(...U(13, 27)); pg.lineTo(...U(...el)); pg.lineTo(...U(...hd)); pg.stroke();
      pg.fillStyle = W8(1); pg.beginPath(); pg.arc(...U(...hd), 4.6 * s, 0, Math.PI * 2); pg.fill();
      if (q.open > 0.05) {
        pg.strokeStyle = W8(1); pg.lineWidth = 2.6 * s;
        for (let i = -1; i <= 1; i++) {
          const ang = -Math.PI / 2 + 0.35 + i * 0.55 * q.open;
          pg.beginPath(); pg.moveTo(...U(...hd)); pg.lineTo(...U(hd[0] + Math.cos(ang) * 8 * q.open, hd[1] + Math.sin(ang) * 8 * q.open)); pg.stroke();
        }
      }
      // the life-support pack, with its seams
      pg.fillStyle = W8(0.62);
      pg.beginPath(); pg.moveTo(...U(-12, 26)); pg.lineTo(...U(12, 26)); pg.lineTo(...U(12, 52)); pg.lineTo(...U(-12, 52)); pg.closePath(); pg.fill();
      pg.strokeStyle = "#000"; pg.lineWidth = 1.4 * s * 1.6;
      [[-12, 36, 12, 36], [-12, 44, 12, 44], [0, 26, 0, 36]].forEach(([x0, y0, x1, y1]) => { pg.beginPath(); pg.moveTo(...U(x0, y0)); pg.lineTo(...U(x1, y1)); pg.stroke(); });
      // ringed joints at the knees and the waist
      [[-7, 76, 7], [7, 76, 7], [0, 62, 14]].forEach(([x, y, w]) => { pg.beginPath(); pg.moveTo(...U(x - w * 0.8, y)); pg.lineTo(...U(x + w * 0.8, y)); pg.stroke(); });
      // the helmet, tipped back to look up, its edge lit by the hole on that side
      const [hx, hy] = U(q.look * 2.4, 11 - q.up * 1.4), hr = 13.5 * s;
      pg.fillStyle = "#000"; pg.beginPath(); pg.arc(hx, hy, hr + 3 * s, 0, Math.PI * 2); pg.fill();
      pg.fillStyle = W8(0.72); pg.beginPath(); pg.arc(hx, hy, hr, 0, Math.PI * 2); pg.fill();
      pg.strokeStyle = W8(1); pg.lineWidth = 2.4 * s * 1.3;
      pg.beginPath(); pg.arc(hx, hy, hr, side > 0 ? -1.9 : Math.PI - 0.6, side > 0 ? 0.6 : Math.PI + 1.9); pg.stroke();
      pg.strokeStyle = "#000"; pg.lineWidth = 1.6 * s * 1.5;
      pg.beginPath(); pg.moveTo(...U(-10, 23)); pg.lineTo(...U(10, 23)); pg.stroke();
      // a small antenna off the pack, with a light at its tip
      pg.strokeStyle = W8(0.7); pg.lineWidth = 1.2 * s * 1.5;
      pg.beginPath(); pg.moveTo(...U(-side * 9, 26)); pg.lineTo(...U(-side * 12, 12)); pg.stroke();
      pg.fillStyle = W8(1); pg.beginPath(); pg.arc(...U(-side * 12, 12), 1.8 * s, 0, Math.PI * 2); pg.fill();
      const o = { w: n, h: n, cell: 3, gamma: 1, gain: 1.05, floor: 0.18, fray: 0.12, shift: 0, block: 0.93, seed: 33 };
      SIGNAL.ascii(pc, { ...o, into: F.one });
      // a solid dark body behind the glyphs, so the horizon and the sky never show through the figure
      const og = F.one.getContext("2d");
      og.save(); og.setTransform(1, 0, 0, 1, 0, 0); og.globalCompositeOperation = "destination-over"; og.filter = "brightness(0) blur(1px)";
      og.drawImage(pc, 0, 0, F.one.width, F.one.height); og.restore();
      const r = F.ref, rg = r.getContext("2d");
      r.width = F.one.width; r.height = F.one.height;
      rg.drawImage(F.one, 0, 0);
    }
    // where the person is in their moment: the hand rises before each butterfly, opens as it leaves, holds,
    // and comes down slowly; the head follows the butterfly; the body sways; the coat is pulled to the hole
    const ease = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));
    function pose(t, u, flyX, now) {
      let arm = u > 0.88 ? ease((u - 0.88) / 0.1) : u < 0.1 ? 1 : 1 - ease((u - 0.1) / 0.3);
      let open = u < 0.12 ? 1 - ease(u / 0.12) * 0.4 : u > 0.97 ? ease((u - 0.97) / 0.03) : Math.max(0, 0.6 - ease((u - 0.12) / 0.15) * 0.6);
      // a tap on the person plays the same gesture, quicker
      const g = (now - A.wave) / 1000;
      if (g >= 0 && g < 2.4) { const k = g < 0.35 ? ease(g / 0.35) : 1 - ease((g - 1.1) / 1.3); arm = Math.max(arm, k); open = Math.max(open, g < 0.6 ? ease(g / 0.35) : 1 - ease((g - 0.6) / 0.6)); }
      const look = Math.max(-1, Math.min(1, (flyX - A.fx) / (A.R * 1.5)));
      const pull = A.cx > A.fx ? 1 : -1;
      return { arm, open, look, up: 1, lean: Math.sin(t * 0.37) * 1.3, hem: 0.5 + 0.5 * Math.sin(t * 0.9) + Math.sin(t * 2.3) * 0.15, rest: Math.sin(t * 0.37 + 1) * 1.2 };
    }
    // an echo: the person as they were a moment ago peels off toward the hole and thins out
    function echo() {
      const F = A.person, e = document.createElement("canvas");
      e.className = "one echo"; e.width = F.one.width; e.height = F.one.height;
      e.getContext("2d").drawImage(F.one, 0, 0);
      e.style.cssText = F.one.style.cssText;
      F.one.before(e);
      const dx = A.cx - A.fx, dy = A.cy - A.feet, dl = Math.hypot(dx, dy) || 1, go = A.fh * 0.45;
      e.animate([{ opacity: 0.5, transform: "none", filter: "blur(0)" },
        { opacity: 0, transform: `translate(${(dx / dl * go).toFixed(1)}px, ${(dy / dl * go).toFixed(1)}px) scale(1.04, 1.12)`, filter: "blur(1.5px)" }],
        { duration: 3600, easing: "cubic-bezier(.2,.6,.3,1)" }).onfinish = () => e.remove();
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


    // ---- motion (2026-12-07, my ask: "add animations"): the disk turns, the sky shimmers slower toward the
    // hole, the butterfly falls toward it and freezes at its edge, the instruments track it and keep two clocks
    let raf = 0, last = 0, frame = 0, flap = 0;
    const hms = (t) => `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(Math.floor(t) % 60)}`;
    function tick(now) {
      raf = requestAnimationFrame(tick);
      if (!A) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      const t = (now - A.t0) / 1000;
      frame++;
      if (frame % 3 === 0) {
        // the disk, half its cells each frame
        const D = A.disk;
        for (let i = (frame / 3) % 2; i < D.length; i += 2) {
          const [k, r, l, ph] = D[i];
          SIGNAL.cell(A.sky, k, r, Math.min(1, l * (0.6 + 0.55 * (0.5 + 0.5 * Math.sin(ph - t * 1.5)))));
        }
        // the far galaxy: its arms turn, barely, unless a tap set it spinning
        for (const [k, r, l, th, dg] of A.gal) SIGNAL.cell(A.sky, k, r, Math.min(1, l * (0.55 + 0.6 * (0.5 + 0.5 * Math.sin(2 * th - 9 * dg + A.spin))) * (1 + A.boost * 0.08 * (1 - dg))));
        // the shimmer: a few cells a frame change glyph, as often as their clock allows
        const S = A.rest;
        for (let i = 0; i < 260; i++) {
          const [k, r, l, w] = S[(Math.random() * S.length) | 0];
          if (Math.random() < w) SIGNAL.cell(A.sky, k, r, Math.min(1, l * (0.8 + Math.random() * 0.35)), Math.random() < 0.5 ? -1 : 1);
        }
      }
      clock(dt);
      A.spin += dt * (0.25 + A.boost * 2.2); A.boost *= Math.exp(-dt * 0.9);
      waves(now);
      flies(now, dt);
      // the butterfly: leaves the hand, falls toward the hole, slows, shrinks and fades at its edge; then the next
      const T = 15, u = (t % T) / T, kk = 3.4, p = (1 - Math.exp(-kk * u)) / (1 - Math.exp(-kk)), q = 1 - p;
      const X = q * q * A.bx + 2 * q * p * A.C[0] + p * p * A.E[0] + Math.sin(t * 1.3) * A.bs * 0.06 * q;
      const Y = q * q * A.by + 2 * q * p * A.C[1] + p * p * A.E[1] + Math.cos(t * 1.7) * A.bs * 0.05 * q;
      const s = 1 - 0.82 * p, o = Math.min(1, u / 0.05) * Math.min(1, (1 - p) / 0.25);
      flap += dt * Math.PI * 2 * 2.6 * (1 - 0.95 * p);
      // the person, a few times a second (glyphs move in steps, like a signal)
      if (frame % 4 === 0) figure(A.person, pose(t, u, o > 0.05 ? X : A.cx, now));
      if (t - A.lastEcho > 5.5 || (u < 0.01 && t - A.lastEcho > 1)) { A.lastEcho = t; echo(); }
      A.wrap.style.transform = `translate(${(X - A.bx).toFixed(1)}px, ${(Y - A.by).toFixed(1)}px) scale(${s.toFixed(3)})`;
      A.wrap.style.opacity = o.toFixed(3);
      const sx = (0.28 + 0.72 * Math.abs(Math.cos(flap))).toFixed(3);
      for (const cv of A.wings) cv.style.transform = `scaleX(${sx})`;
      // its dust, fading behind it
      const tg = A.tg;
      tg.globalCompositeOperation = "destination-out"; tg.fillStyle = "rgba(0,0,0,.03)"; tg.fillRect(0, 0, A.trail.width, A.trail.height);
      tg.globalCompositeOperation = "source-over"; tg.fillStyle = `rgba(158,197,255,${(0.55 * o).toFixed(2)})`;
      for (let i = 0; i < 2; i++) tg.fillRect(X - A.tx0 + (Math.random() - 0.5) * A.bs * 0.3 * s, Y - A.ty0 + (Math.random() - 0.5) * A.bs * 0.3 * s, 1.5, 1.5);
      // the tracker follows it
      const tr = A.track, w = A.bs * 1.1 * s, h = A.bs * 1.05 * s, bl = X - w / 2, bt = Y - h / 2;
      const rc = tr.querySelector("rect"), dot = tr.querySelector("circle"), tx = tr.querySelector("text"), ts = tx.querySelector("tspan");
      rc.setAttribute("x", bl.toFixed(1)); rc.setAttribute("y", bt.toFixed(1)); rc.setAttribute("width", w.toFixed(1)); rc.setAttribute("height", h.toFixed(1));
      dot.setAttribute("cx", X.toFixed(1)); dot.setAttribute("cy", Y.toFixed(1));
      tx.setAttribute("x", bl.toFixed(1)); tx.setAttribute("y", (bt - 20).toFixed(1)); ts.setAttribute("x", bl.toFixed(1));
      tr.style.opacity = Math.max(0.15, o).toFixed(2);
      if (frame % 4 === 0) {
        tx.firstChild.nodeValue = `x: ${pad(X, 4)} y: ${pad(Y, 4)}`;
        ts.textContent = p < 0.12 ? "status: leaving" : p < 0.8 ? "status: unsaid" : "status: still falling";
        // two clocks: one hour here is seven years out there
        const there = t * 61362 + A.extra, yr = 31557600;
        A.clock.firstChild.nodeValue = `here ${hms(t)}`;
        A.clock.querySelector("tspan").textContent = `out there: ${Math.floor(there / yr)}y ${pad(Math.floor((there % yr) / 86400), 3)}d ${pad(Math.floor((there % 86400) / 3600))}h`;
      }
    }
    // ---- taps (2026-12-07, my ask after siddhantvij.com: "on tap interactions"; our own ideas, not his).
    // Each answer starts where the finger lands and fits what was touched: the black hole bends a ring of
    // light through the sky and the far clock jumps seven years; the ground ripples like water; anywhere in
    // the sky a butterfly leaves from the tap and falls toward the hole; the person lets one go from their
    // hand; the far galaxy spins up and slows. A reticle locks on wherever you press. No sound.
    const YR = 31557600;
    // a ring that travels out from a point, lighting the glyph cells it passes; flat > 1 squashes it into
    // the ground's perspective. Cells it leaves go back to what they were.
    function waves(now) {
      const G = A.sky.grid, next = new Map();
      A.waves = A.waves.filter((w) => (now - w.t0) / 1000 < w.life);
      for (const w of A.waves) {
        const age = (now - w.t0) / 1000, fade = 1 - age / w.life;
        for (let ring = 0; ring < w.rings; ring++) {
          const rr = w.r0 + w.v * age - ring * w.gap;
          if (rr < 0) continue;
          const reach = rr + w.bw, c0 = Math.max(0, Math.floor((w.x - reach) / G.cw)), c1 = Math.min(G.cols - 1, Math.ceil((w.x + reach) / G.cw));
          const r0 = Math.max(0, Math.floor((w.y - reach / w.flat) / G.ch)), r1 = Math.min(G.rows - 1, Math.ceil((w.y + reach / w.flat) / G.ch));
          for (let r = r0; r <= r1; r++) {
            const y = (r + 0.5) * G.ch;
            if (w.ground && y < A.horizon + 4) continue;
            for (let k = c0; k <= c1; k++) {
              const x = (k + 0.5) * G.cw, d = Math.hypot(x - w.x, (y - w.y) * w.flat), off = Math.abs(d - rr);
              if (off > w.bw) continue;
              const i = r * G.cols + k, add = w.amp * fade * (1 - off / w.bw) * (ring ? 0.55 : 1);
              next.set(i, Math.max(next.get(i) || 0, add));
            }
          }
        }
      }
      for (const [i, add] of next) {
        const base = Math.max(0, A.sky.grid.L[i]);
        SIGNAL.cell(A.sky, i % G.cols, (i / G.cols) | 0, Math.min(1, base + add), 1);
      }
      for (const i of A.dirty.keys()) if (!next.has(i)) SIGNAL.cell(A.sky, i % G.cols, (i / G.cols) | 0, A.sky.grid.L[i]);
      A.dirty = next;
    }
    // a butterfly that leaves from a point and falls toward the nearest edge of the hole
    function release(x, y, sc) {
      if (A.flies.length > 5) A.flies.shift().el.remove();
      const n = A.wrap.offsetWidth, el = document.createElement("div");
      el.className = "bfly";
      const wings = A.wings.map((cv) => { const k = document.createElement("canvas"); k.width = cv.width; k.height = cv.height; k.getContext("2d").drawImage(cv, 0, 0); return k; });
      el.append(...wings);
      Object.assign(el.style, { left: `${48 + x - n / 2}px`, top: `${y - n / 2}px`, width: `${n}px`, height: `${n}px`, opacity: 0 });
      A.wrap.before(el);
      const dx = x - A.cx, dy = y - A.cy, dl = Math.hypot(dx, dy) || 1;
      const E = [A.cx + dx / dl * A.R * 1.22, A.cy + dy / dl * A.R * 1.22];
      const C = [(x + E[0]) / 2 - dy / dl * A.R * 0.55, (y + E[1]) / 2 + dx / dl * A.R * 0.55];
      A.flies.push({ el, wings, x, y, C, E, sc, t0: performance.now(), flap: Math.random() * 6 });
    }
    function flies(now, dt) {
      const tg = A.tg;
      A.flies = A.flies.filter((f) => {
        const age = (now - f.t0) / 1000, u = Math.min(1, age / 9), p = (1 - Math.exp(-3.4 * u)) / (1 - Math.exp(-3.4)), q = 1 - p;
        const X = q * q * f.x + 2 * q * p * f.C[0] + p * p * f.E[0], Y = q * q * f.y + 2 * q * p * f.C[1] + p * p * f.E[1];
        const s = f.sc * (1 - 0.8 * p), o = Math.min(1, age / 0.3) * Math.min(1, (1 - p) / 0.25);
        f.flap += dt * Math.PI * 2 * 2.8 * (1 - 0.95 * p);
        f.el.style.transform = `translate(${(X - f.x).toFixed(1)}px, ${(Y - f.y).toFixed(1)}px) scale(${s.toFixed(3)})`;
        f.el.style.opacity = o.toFixed(3);
        const sx = (0.28 + 0.72 * Math.abs(Math.cos(f.flap))).toFixed(3);
        for (const cv of f.wings) cv.style.transform = `scaleX(${sx})`;
        tg.fillStyle = `rgba(158,197,255,${(0.5 * o).toFixed(2)})`;
        tg.fillRect(X + (Math.random() - 0.5) * A.bs * 0.25 * s, Y + (Math.random() - 0.5) * A.bs * 0.25 * s, 1.5, 1.5);
        if (u >= 1) { f.el.remove(); return false; }
        return true;
      });
    }
    // the reticle: four corners that lock on where you pressed
    function lock(px, py, hot) {
      const m = document.createElement("span");
      m.className = `tap${hot ? " hot" : ""}`;
      m.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M1 11V1h10M33 1h10v10M43 33v10H33M11 43H1V33"/></svg>';
      Object.assign(m.style, { left: `${px}px`, top: `${py}px` });
      hero.appendChild(m);
      setTimeout(() => m.remove(), 700);
    }
    hero.addEventListener("click", (e) => {
      if (!A || e.target.closest("a, button, h1, p, .arrival")) return;
      const rect = hero.getBoundingClientRect(), px = e.clientX - rect.left, py = e.clientY - rect.top;
      // the layers are pushed in a little (scale about the hole): undo that to find the scene point
      const k = parseFloat(getComputedStyle(L.sky).scale) || 1, x = A.cx + (px - A.cx) / k, y = A.cy + (py - A.cy) / k;
      const big = e.pointerType === "touch" ? 1.5 : 1;          // fingers get a bigger target
      const now = performance.now();
      const onPerson = Math.abs(x - A.fx) < Math.max(A.fh * 0.4, 22) * big && y > A.feet - A.fh * 1.15 - 10 * big && y < A.feet + 8 * big;
      const lx = (x - A.gx) * Math.cos(-A.rot) - (y - A.gy) * Math.sin(-A.rot), ly = ((x - A.gx) * Math.sin(-A.rot) + (y - A.gy) * Math.cos(-A.rot)) / 0.42;
      const onGalaxy = Math.hypot(lx, ly) < A.gr * 1.1 * big;
      const onHole = Math.hypot(x - A.cx, y - A.cy) < A.R * 1.5 * big;
      lock(px, py, onPerson || onGalaxy || onHole);
      if (still) { if (onHole) A.extra += 7 * YR; return; }
      if (onPerson) { A.wave = now; echo(); setTimeout(() => release(A.hand[0], A.hand[1], 0.85), 330); }
      else if (onGalaxy) A.boost = 5;
      else if (onHole) {
        A.waves.push({ x: A.cx, y: A.cy, t0: now, r0: A.R * 1.05, v: 560, bw: 18, amp: 0.65, life: 2.4, flat: 1, rings: 2, gap: 70 });
        A.extra += 7 * YR;
        A.clock.parentNode.classList.add("jump");
        setTimeout(() => A.clock.parentNode.classList.remove("jump"), 900);
      } else if (y > A.horizon) A.waves.push({ x, y, t0: now, r0: 0, v: 300, bw: 16, amp: 0.95, life: 2.2, flat: 3, rings: 3, gap: 50, ground: true });
      else release(x, y, 0.6);
    });

    // ---- time here (top right; my ask: "something very unique and intelligent"): your own clock, to the
    // tenth of a second, dilated by where you point. Near the black hole it slows and all but stops at its
    // edge; away from it it runs true again, but stays behind the world by however long you lingered.
    const note = document.querySelector(".p-note");
    let here = Date.now(), real = Date.now(), dil = 1, aim = 1, ptr = null;
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); ptr = [e.clientX - r.left, e.clientY - r.top]; });
    hero.addEventListener("pointerdown", (e) => { const r = hero.getBoundingClientRect(); ptr = [e.clientX - r.left, e.clientY - r.top]; });
    hero.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") ptr = null; });
    const span = (ms) => { const sec = Math.floor(ms / 1000); return sec < 60 ? `${sec}s` : sec < 3600 ? `${Math.floor(sec / 60)}m ${pad(sec % 60)}s` : `${Math.floor(sec / 3600)}h ${pad(Math.floor(sec / 60) % 60)}m`; };
    function clock(dt) {
      if (!note || !A) return;
      aim = ptr ? Math.max(0.015, Math.min(1, (Math.hypot(ptr[0] - A.cx, ptr[1] - A.cy) / A.R - 1.05) / 3)) : 1;
      dil += (aim - dil) * Math.min(1, dt * 2.5);
      // time passes here at the dilated rate only while you are here; away (scrolled off, tab hidden) it runs true
      const now = Date.now(), gone = now - real; real = now;
      here += gone > 250 ? gone : gone * dil;
      const d = new Date(here), behind = now - here;
      const why = dil < 0.6 ? " · slowing, near the hole" : behind >= 1000 ? ` · ${span(behind)} behind yours, lost near the hole` : "";
      note.textContent = `time here ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(Math.floor(d.getSeconds()))}.${Math.floor(d.getMilliseconds() / 100)}${why}`;
      note.classList.toggle("slow", dil < 0.6);
    }

    const run = (on) => { cancelAnimationFrame(raf); raf = 0; last = 0; if (on && !still) raf = requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => run(e.isIntersecting)).observe(hero);

    let W = 0, H = 0;
    const build = () => {
      W = hero.clientWidth; H = hero.clientHeight; scene(); hero.classList.add("is-ready");
      hero.style.setProperty("--o", `${(A.cx + 48).toFixed(0)}px ${A.cy.toFixed(0)}px`);
    };
    SIGNAL.ready().then(build);
    addEventListener("resize", () => { if (Math.abs(hero.clientWidth - W) > 40 || Math.abs(hero.clientHeight - H) > 40) { clearTimeout(build.t); build.t = setTimeout(build, 250); } });
  }
})();
