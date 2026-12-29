// The opening: Gali says "Gau-lin-go", then the page comes out of the mouth.
// Shown once per browser session. Runs in <head> before motion-boot.js, so it
// is part of the very first paint. Styles: preloader.css.
//
// The eight letters are the progress indicator. Each one stands for one real
// loading checkpoint (CHECKPOINTS below) and turns blue when it is settled.
//
// It can never trap anyone: a click, key or scroll skips it, there is a time
// limit, any error removes it, and preloader.css hides it as a last resort.
// Without this script there is no overlay at all.
(() => {
  const root = document.documentElement;
  const KEY = "gaulingo_intro";

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.CSS?.supports?.("clip-path", 'path("M0 0")')) return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    // Saved at the start, so a refresh is also a way out.
    sessionStorage.setItem(KEY, "1");
  } catch {
    return; // it could not be remembered and would play on every page
  }
  if (document.hidden) return; // opened in a background tab: nobody to greet

  const LETTER_GAP = 125; // ms between letters, so the name can be read
  const TIME_LIMIT = 4500; // ms after the first frame
  const FONT_PATIENCE = 1200; // ms to wait for fonts once the page is ready
  const EXIT = 1100; // ms

  const CHECKPOINTS = [
    "styles", // this file only runs once the stylesheets are in
    "font-css",
    "font-title", // Unbounded
    "font-text", // Figtree
    "behaviour", // script.js
    "animation", // GSAP
    "document", // DOMContentLoaded
    "page", // motion.js has set up every section
  ];

  // Letters of src/assets/logo.svg, one path each, in its own coordinates.
  const GLYPHS = {
    G: "M17.75 9.77C17.7 10.74 17.49 11.67 17.14 12.58C16.8 13.48 16.3 14.29 15.62 15C14.96 15.71 14.12 16.27 13.09 16.68C12.06 17.09 10.85 17.29 9.44 17.29C8.16 17.29 6.95 17.11 5.81 16.74C4.68 16.38 3.67 15.83 2.79 15.11C1.93 14.38 1.25 13.48 0.75 12.41C0.25 11.32 0 10.07 0 8.65C0 7.22 0.25 5.98 0.75 4.91C1.25 3.82 1.94 2.92 2.84 2.2C3.73 1.47 4.77 0.92 5.94 0.55C7.11 0.18 8.38 0 9.75 0C11.65 0 13.28 0.29 14.63 0.86C15.99 1.42 17.09 2.19 17.91 3.17C18.74 4.15 19.29 5.29 19.56 6.58H13.86C13.73 6.17 13.46 5.82 13.07 5.54C12.69 5.25 12.22 5.03 11.66 4.88C11.1 4.72 10.48 4.64 9.79 4.64C8.94 4.64 8.21 4.79 7.59 5.08C6.97 5.36 6.5 5.79 6.16 6.38C5.84 6.97 5.68 7.72 5.68 8.65C5.68 9.58 5.86 10.36 6.23 10.98C6.61 11.59 7.14 12.05 7.83 12.34C8.54 12.64 9.37 12.78 10.32 12.78C11.24 12.78 12.06 12.68 12.78 12.47C13.5 12.25 14.08 11.92 14.52 11.48C14.98 11.03 15.25 10.46 15.36 9.77H17.75ZM10.67 11.29V8.07H19.69V16.9H15.75L14.92 10.58L15.91 11.29H10.67Z",
    A: "M25.21 14.12V9.61H36.45V14.12H25.21ZM34.72 0.4L41.95 16.9H35.9L30.2 2.9H31.66L25.96 16.9H19.91L27.15 0.4H34.72Z",
    U: "M47.17 9.33C47.17 9.93 47.27 10.45 47.48 10.89C47.7 11.32 48.03 11.65 48.47 11.88C48.91 12.11 49.48 12.23 50.16 12.23C50.87 12.23 51.44 12.12 51.88 11.9C52.32 11.67 52.64 11.33 52.85 10.89C53.05 10.45 53.16 9.93 53.16 9.33V0.4H58.83V9.64C58.83 11.18 58.47 12.52 57.75 13.66C57.04 14.81 56.02 15.7 54.72 16.35C53.43 16.98 51.91 17.29 50.16 17.29C48.43 17.29 46.92 16.98 45.61 16.35C44.32 15.7 43.31 14.81 42.57 13.66C41.86 12.52 41.5 11.18 41.5 9.64V0.4H47.17V9.33Z",
    L: "M66.5 0.4V14.39L63.95 11.84H76.23V16.9H60.83V0.4H66.5Z",
    I: "M77.57 0.4H83.25V16.9H77.57V0.4Z",
    N: "M100.74 12.76L99.2 13.13V0.4H104.7V16.9H97.59L89.41 4.18L90.95 3.81V16.9H85.45V0.4H92.78L100.74 12.76Z",
    O: "M137.34 17.29C135.33 17.29 133.57 16.93 132.06 16.21C130.56 15.5 129.4 14.49 128.56 13.2C127.73 11.89 127.31 10.38 127.31 8.65C127.31 6.92 127.73 5.4 128.56 4.11C129.4 2.81 130.56 1.8 132.06 1.08C133.57 0.36 135.33 0 137.34 0C139.35 0 141.1 0.36 142.6 1.08C144.11 1.8 145.28 2.81 146.12 4.11C146.96 5.4 147.37 6.92 147.37 8.65C147.37 10.38 146.96 11.89 146.12 13.2C145.28 14.49 144.11 15.5 142.6 16.21C141.1 16.93 139.35 17.29 137.34 17.29ZM137.34 12.23C138.24 12.23 139 12.09 139.65 11.81C140.3 11.52 140.79 11.11 141.13 10.58C141.48 10.04 141.65 9.39 141.65 8.65C141.65 7.9 141.48 7.26 141.13 6.73C140.79 6.19 140.3 5.78 139.65 5.5C139 5.21 138.24 5.06 137.34 5.06C136.45 5.06 135.68 5.21 135.03 5.5C134.38 5.78 133.89 6.19 133.53 6.73C133.2 7.26 133.03 7.9 133.03 8.65C133.03 9.39 133.2 10.04 133.53 10.58C133.89 11.11 134.38 11.52 135.03 11.81C135.68 12.09 136.45 12.23 137.34 12.23Z",
  };
  // [glyph, left edge, width]; "from" is where the glyph is in logo.svg.
  const SYLLABLES = [
    { mouth: "ah", x: 0, w: 58.9, letters: [["G", 0, 19.7], ["A", 19.9, 22.1], ["U", 41.5, 17.4]] },
    { mouth: "ee", x: 60.8, w: 43.9, letters: [["L", 60.8, 15.5], ["I", 77.5, 5.8], ["N", 85.4, 19.3]] },
    { mouth: "oh", x: 106.3, w: 41.1, letters: [["G", 106.3, 19.7, 0], ["O", 127.3, 20.1]] },
  ];

  // Mouth shapes on a 600 x 480 grid. Every one has the same commands, so the
  // browser can blend between them. `teeth` and `tongue` are offsets in px.
  const MOUTHS = {
    shut: { d: [70, 205, 150, 240, 220, 252, 300, 252, 380, 252, 450, 240, 530, 205, 455, 262, 385, 278, 300, 278, 215, 278, 145, 262, 70, 205], teeth: 0, tongue: 90 },
    smile: { d: [50, 170, 130, 200, 215, 212, 300, 212, 385, 212, 470, 200, 550, 170, 535, 275, 430, 335, 300, 335, 170, 335, 65, 275, 50, 170], teeth: 34, tongue: 20 },
    ah: { d: [70, 100, 140, 132, 220, 142, 300, 142, 380, 142, 460, 132, 530, 100, 545, 310, 440, 460, 300, 460, 160, 460, 55, 310, 70, 100], teeth: 50, tongue: 55 },
    ee: { d: [15, 150, 110, 172, 205, 182, 300, 182, 395, 182, 490, 172, 585, 150, 575, 265, 450, 325, 300, 325, 150, 325, 25, 265, 15, 150], teeth: 62, tongue: 25 },
    oh: { d: [180, 245, 180, 165, 232, 118, 300, 118, 368, 118, 420, 165, 420, 245, 420, 330, 368, 380, 300, 380, 232, 380, 180, 330, 180, 245], teeth: 0, tongue: 70 },
  };
  const THROAT = [300, 285]; // where the page appears, on the same grid

  const curve = (d, at = (x, y) => [x, y]) => {
    const p = [];
    for (let i = 0; i < d.length; i += 2) p.push(at(d[i], d[i + 1]).map((n) => +n.toFixed(2)).join(" "));
    return `M${p[0]}C${p.slice(1).join(" ")}Z`;
  };

  // ---------- Markup ----------
  let index = 0;
  const letter = (x0, [glyph, x, w, from = x]) => {
    const svg = `<svg viewBox="${from} -0.15 ${w} 17.6"><path d="${GLYPHS[glyph]}"/></svg>`;
    return `<div class="intro__letter" style="--i:${index++};--x:${(x - x0).toFixed(1)};--lw:${w}">${svg}${svg}</div>`;
  };
  const el = document.createElement("div");
  el.className = "intro";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <div class="intro__skin">
      <div class="intro__face"></div>
      <div class="intro__mouth">
        <div class="intro__cheek"></div>
        <div class="intro__cheek"></div>
        <div class="intro__lips"><div class="intro__hum"><div class="intro__teeth"><div class="intro__throat"><div class="intro__tongue"></div></div></div></div></div>
      </div>
    </div>
    <div class="intro__name">${SYLLABLES.map(
      ({ x, w, letters }) =>
        `<div class="intro__syllable" style="--w:${w}">${letters.map((l) => letter(x, l)).join("")}</div>`,
    ).join("")}</div>`;

  // <body> does not exist yet. The overlay sits next to it, out of reach of the
  // page's own selectors.
  root.append(el);
  if (getComputedStyle(el).position !== "fixed") return el.remove(); // no CSS

  const slot = el.querySelector(".intro__mouth");
  const letters = [...el.querySelectorAll(".intro__letter")];
  const mouthOf = SYLLABLES.flatMap((s) => s.letters.map(() => s.mouth));

  const say = (name) => {
    const { d, teeth, tongue } = MOUTHS[name];
    el.style.setProperty("--shape", `path("${curve(d)}")`);
    el.style.setProperty("--teeth", `${teeth}px`);
    el.style.setProperty("--tongue", `${tongue}px`);
  };
  const fit = () => {
    const box = slot.getBoundingClientRect();
    const k = box.width / 600;
    const [x, y] = [box.left + THROAT[0] * k, box.top + THROAT[1] * k];
    el.style.setProperty("--k", k);
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    return { k, x, y };
  };

  // ---------- Leaving ----------
  let leaving = false;
  let release;
  const intro = (window.gaulingoIntro = {
    open: false,
    claimed: false, // motion.js sets this and then reports "page" itself
    opened: new Promise((resolve) => (release = resolve)),
    settle: (name) => settle(name),
  });
  // The page may start moving.
  const reveal = () => {
    if (intro.open) return;
    intro.open = true;
    root.classList.remove("intro-hold");
    release();
  };
  const SKIP = ["pointerdown", "keydown", "wheel", "touchmove"];
  const remove = () => {
    leaving = true;
    reveal();
    SKIP.forEach((type) => removeEventListener(type, leave, true));
    removeEventListener("resize", fit);
    document.removeEventListener("load", onResource, true);
    document.removeEventListener("error", onResource, true);
    el.remove();
  };
  const guard = (fn) => (...args) => {
    try {
      return fn(...args);
    } catch (error) {
      console.error("Intro:", error);
      remove();
    }
  };

  // A hole in the shape of the open mouth grows from the throat until the
  // whole screen is page.
  const leave = guard(() => {
    if (leaving) return;
    leaving = true;
    const { k, x, y } = fit();
    const [w, h] = [innerWidth, innerHeight];
    const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const hole = (s) => {
      const at = (px, py) => [x + (px - THROAT[0]) * k * s, y + (py - THROAT[1]) * k * s];
      return `path(evenodd, "M-99 -99H${w + 99}V${h + 99}H-99Z${curve(MOUTHS.ah.d, at)}")`;
    };
    el.classList.remove("is-waiting");
    el.classList.add("is-leaving");
    say("ah");
    // Growing by a constant factor per frame feels like moving into the mouth;
    // growing by a constant amount would rush through the start.
    const [from, to] = [0.02, reach / (150 * k)];
    const steps = Array.from({ length: 21 }, (_, i) => hole(from * (to / from) ** (i / 20)));
    const timing = { duration: EXIT - 150, delay: 150, easing: "cubic-bezier(0.4, 0, 0.4, 1)", fill: "forwards" };
    el.animate({ clipPath: steps }, timing);
    el.querySelector(".intro__skin").animate({ transform: ["none", "scale(1.35)"] }, timing);
    setTimeout(reveal, 400);
    setTimeout(remove, EXIT + 30);
  });

  // ---------- Loading checkpoints ----------
  const settled = new Set();
  let said = 0;
  let speaking = false;
  const settle = (name) => {
    settled.add(name);
    if (name === "page") setTimeout(() => ["font-css", "font-title", "font-text"].forEach(settle), FONT_PATIENCE);
    speak();
  };
  let begun = false;
  const speak = guard(() => {
    if (!begun || speaking || leaving) return;
    if (said === letters.length) return leave();
    if (said >= settled.size) {
      // Still loading: back to a smile, humming.
      say("smile");
      el.classList.add("is-waiting");
      return;
    }
    el.classList.remove("is-waiting");
    say(mouthOf[said]);
    letters[said].classList.add("is-said");
    said++;
    speaking = true;
    setTimeout(
      () => {
        speaking = false;
        speak();
      },
      said === letters.length ? LETTER_GAP * 2.4 : LETTER_GAP,
    );
  });

  const loadFonts = () => {
    settle("font-css");
    const face = (font, name) => document.fonts.load(font).then(() => settle(name), () => settle(name));
    face("900 1em Unbounded", "font-title");
    face("600 1em Figtree", "font-text");
  };
  // "load" and "error" do not bubble, but they can be captured. A file that
  // failed is settled too: there is nothing left to wait for.
  const onResource = guard(({ type, target }) => {
    const url = target.src || target.href || "";
    if (typeof url !== "string") return;
    if (url.includes("fonts.googleapis.com/css")) {
      if (type === "load") return setTimeout(loadFonts); // after it is applied
      ["font-css", "font-title", "font-text"].forEach(settle);
    } else if (/\/script\.js/.test(url)) settle("behaviour");
    else if (/\/gsap-/.test(url)) settle("animation");
  });
  document.addEventListener("load", onResource, true);
  document.addEventListener("error", onResource, true);
  addEventListener("DOMContentLoaded", () => {
    ["behaviour", "animation", "document"].forEach(settle);
    if (!intro.claimed) settle("page"); // motion.js is not going to report
  });

  // ---------- Start ----------
  root.classList.add("intro-hold");
  settle("styles");
  say("shut");
  fit();
  addEventListener("resize", fit);
  SKIP.forEach((type) => addEventListener(type, leave, { capture: true, passive: true }));

  // The clock starts with the first frame, not while stylesheets still block it.
  let started = false;
  const begin = guard(() => {
    if (started || leaving) return;
    started = true;
    say("smile");
    setTimeout(leave, TIME_LIMIT);
    setTimeout(() => {
      begun = true;
      speak();
    }, 420);
  });
  requestAnimationFrame(() => requestAnimationFrame(begin));
  setTimeout(begin, 3000);
})();
