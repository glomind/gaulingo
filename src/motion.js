// Gaulingo motion layer (GSAP + ScrollTrigger + SplitText).
//
// - One-shot entrances: a shared IntersectionObserver plays each one once.
// - Scroll-linked motion (steps, depth, footer): ScrollTrigger inside
//   gsap.matchMedia(), which removes it when the breakpoint stops matching.
// - Hover / focus / chat / dropdown states and page transitions: motion.css.
//
// script.js keeps all behaviour. This file only listens and animates. If GSAP
// is missing or the visitor prefers reduced motion it does nothing at all.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !window.gsap || !window.ScrollTrigger || !window.SplitText) {
    root.classList.remove("motion-pre");
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out", duration: 0.8 });

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const small = matchMedia("(max-width: 767px)").matches;
  const dist = small ? 0.55 : 1; // shorter travel on phones
  // The opening screen, on the first page of a session (preloader.js).
  const intro = window.gaulingoIntro;
  if (intro) intro.claimed = true;
  const smooth = () => (typeof lenis === "undefined" ? null : lenis);

  // Weak devices get the light version: plain fades instead of split text, no
  // scroll-linked depth, no idle loops. Known up front from the hardware, or
  // found out by watchFrames() while the hero plays.
  let lite =
    navigator.connection?.saveData === true ||
    (navigator.deviceMemory || 8) <= 2 ||
    (navigator.hardwareConcurrency || 8) <= 2;
  const extras = []; // decorative scroll timelines that can be dropped
  const goLite = () => {
    lite = true;
    root.classList.add("motion-lite");
    extras.splice(0).forEach((tl) => {
      tl.scrollTrigger?.kill();
      tl.progress(0).kill();
    });
  };
  if (lite) goLite();
  const watchFrames = () => {
    if (lite) return;
    const gaps = [];
    let last = 0;
    const tick = (now) => {
      if (last) gaps.push(now - last);
      last = now;
      if (gaps.length < 75) return requestAnimationFrame(tick);
      // Under ~35 fps for most of the sample; hidden tabs don't count.
      const median = gaps.sort((a, b) => a - b)[37];
      if (median > 28 && median < 400) goLite();
    };
    requestAnimationFrame(tick);
  };

  // ---------- Reveal engine ----------
  const waiting = new WeakMap();
  const viewObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        viewObserver.unobserve(target);
        const plays = waiting.get(target) || [];
        waiting.delete(target);
        plays.forEach((play) => play());
      }),
    // The huge top margin also reveals anything the visitor jumped past.
    { rootMargin: "100000px 100000px -12% 100000px" },
  );
  const onView = (el, play) => {
    if (!el) return;
    if (waiting.has(el)) waiting.get(el).push(play);
    else {
      waiting.set(el, [play]);
      viewObserver.observe(el);
    }
  };

  // Everything GSAP leaves inline after a reveal. Removed directly: clearProps
  // would re-read the computed style of every element.
  const INLINE = ["opacity", "transform", "translate", "rotate", "scale", "clip-path"];
  const clean = (el) => {
    INLINE.forEach((p) => el.style.removeProperty(p));
    el.classList.remove("is-animating");
  };
  const list = (t) => 
    (!t ? [] : t.nodeType ? [t] : [...t]).filter(Boolean);

  // Hide `targets` as described by `from`, return a function that plays them in.
  const prepare = (targets, from, to = {}) => {
    const els = list(targets);
    if (!els.length) return () => {};
    els.forEach((el) => el.classList.add("is-animating"));
    gsap.set(els, { opacity: 0, ...from });
    const rest = {};
    for (const key in from)
      rest[key] = key === "scale" || key === "scaleX" || key === "scaleY" ? 1 : 0;
    if (from.clipPath) rest.clipPath = "inset(0% 0% 0% 0% round 0px)";
    delete rest.transformOrigin;
    return (delay = 0) =>
      gsap.to(els, {
        ...rest,
        opacity: 1,
        delay,
        ...to,
        onComplete: () => els.forEach(clean),
      });
  };
  const reveal = (targets, from, to, trigger) => {
    const els = list(targets);
    if (els.length) {
      const play = prepare(els, from, to);
      onView(trigger || els[0], play);
    }
  };

  // SplitText breaks at every <br>, even ones hidden at this breakpoint.
  // Swap those for spaces while split; returns a function that restores them.
  const dropHiddenBreaks = (el) => {
    const hidden = $$("br", el).filter(
      (br) => getComputedStyle(br).display === "none",
    );
    if (!hidden.length) return () => {};
    const html = el.innerHTML;
    hidden.forEach((br) => br.replaceWith(" "));
    return () => (el.innerHTML = html);
  };

  // Splitting changes a block's height by a few pixels. Holding the height
  // until it is restored keeps everything below perfectly still.
  const holdHeight = (el) => {
    el.style.height = `${el.offsetHeight}px`;
    return () => (el.style.height = "");
  };
  const fadeUp = (el, delay) =>
    gsap.fromTo(
      el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.6, delay, clearProps: "opacity,transform" },
    );

  // Masked text. It is split at the moment it plays (fonts are ready and the
  // width is final) and restored afterwards, so resizing stays safe.
  const text = (el, { by = "lines", delay = 0, ...to } = {}) => {
    if (!el) return () => {};
    gsap.set(el, { opacity: 0 });
    return (extra = 0) => {
      if (lite) return fadeUp(el, delay + extra);
      const release = holdHeight(el);
      const restore = dropHiddenBreaks(el);
      const split = SplitText.create(el, {
        type: by === "words" ? "lines,words" : "lines",
        mask: "lines",
        linesClass: "m-line",
        aria: /^H\d$/.test(el.tagName) ? "auto" : "none",
      });
      gsap.set(el, { opacity: 1 });
      gsap.from(split[by], {
        yPercent: 125,
        duration: 1,
        ease: "expo.out",
        stagger: by === "words" ? 0.06 : 0.1,
        ...to,
        delay: delay + extra,
        onComplete: () => {
          split.revert();
          restore();
          release();
          gsap.set(el, { clearProps: "opacity" });
        },
      });
    };
  };
  // Body copy: lines fade up one after another, no mask.
  const copy = (el) => {
    if (!el) return () => {};
    gsap.set(el, { opacity: 0 });
    return (delay = 0) => {
      // Phones: one block instead of many staggered lines.
      if (lite || small) return fadeUp(el, delay);
      const release = holdHeight(el);
      const split = SplitText.create(el, { type: "lines", aria: "none" });
      gsap.set(el, { opacity: 1 });
      gsap.from(split.lines, {
        opacity: 0,
        y: 16,
        duration: 0.7,
        stagger: 0.09,
        delay,
        onComplete: () => {
          split.revert();
          release();
          gsap.set(el, { clearProps: "opacity" });
        },
      });
    };
  };

  const heading = (group) => {
    if (!group) return;
    const title = $("h2, h3", group);
    const label = $$(":scope > p, :scope > div > p", group);
    const before = label.filter(
      (p) => title && p.compareDocumentPosition(title) & 4,
    );
    const after = label.filter((p) => !before.includes(p));
    const playLabel = prepare(
      before,
      { x: -18 * dist },
      { duration: 0.6 },
    );
    const playTitle = text(title);
    const playCopy = after.map(copy);
    onView(group, () => {
      playLabel();
      playTitle(0.08);
      playCopy.forEach((play) => play(0.3));
    });
  };

  // Line drawing for existing strokes
  const draw = (paths, trigger, to = {}) => {
    const els = list(paths);
    if (!els.length) return;
    els.forEach((p) => {
      p.setAttribute("pathLength", "1");
      gsap.set(p, { strokeDasharray: 1, strokeDashoffset: 1 });
    });
    onView(trigger, () =>
      gsap.to(els, {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: "power2.inOut",
        ...to,
        onComplete: () => {
          gsap.set(els, { clearProps: "strokeDasharray,strokeDashoffset" });
          els.forEach((p) => p.removeAttribute("pathLength"));
        },
      }),
    );
  };

  // ---------- Gali ----------
  // Small reactions on whichever Gali portrait is visible.
  const MOODS = {
    happy: [
      { transform: "none" },
      { transform: "translateY(-12px) rotate(-7deg)", offset: 0.3 },
      { transform: "translateY(0) rotate(5deg)", offset: 0.6 },
      { transform: "none" },
    ],
    no: [
      { transform: "none" },
      { transform: "translateX(-4px) rotate(-6deg)", offset: 0.25 },
      { transform: "translateX(4px) rotate(6deg)", offset: 0.55 },
      { transform: "none" },
    ],
    nod: [
      { transform: "none" },
      { transform: "translateY(3px) rotate(4deg)", offset: 0.4 },
      { transform: "none" },
    ],
  };
  const gali = (mood, scope) => {
    const face = scope
      ? $(".gali-avatar-slot", scope)
      : $("#gali-floating-trigger :is(img, .gali-avatar-slot)");
    face?.animate(MOODS[mood], {
      duration: mood === "nod" ? 420 : 650,
      easing: "cubic-bezier(0.34, 1.2, 0.64, 1)",
    });
  };

  // ---------- Heroes ----------
  // motion.css already played the title when .title-first is set.
  const titleFirst = () => root.classList.contains("title-first");
  const heroTitle = (title, options) =>
    titleFirst() ? () => {} : text(title, options);

  const homeHero = () => {
    const hero = $("#home");
    const svg = $("svg", hero);
    const part = (n) => $$(`[data-m="${n}"]`, svg);
    const content = hero.firstElementChild;
    const playTitle = heroTitle($("h1", content), {
      by: "words",
      duration: 1.15,
    });
    const playSub = titleFirst()
      ? () => {}
      : prepare($("p", content), { y: 18 });
    const playButtons = prepare(
      $$("a", content),
      { y: 22, scale: 0.94 },
      { stagger: 0.09, duration: 0.7 },
    );
    const bubbles = $$(":scope > g > g", part("bubbles")[0]);
    // Bubbles carry an SVG rotate(); animate a wrapper so it stays intact.
    const wrapped = bubbles.map((b) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      b.replaceWith(g);
      g.append(b);
      return g;
    });

    // Each pair of clouds gets a group: the group drifts on scroll while the
    // shapes keep their own entrance. (Percentages would make GSAP measure the
    // shape on every scroll frame.)
    const clouds = $$("rect", part("clouds")[0]);
    const [cloudLeft, cloudRight] = [clouds.slice(0, 2), clouds.slice(2)].map(
      (pair) => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        pair[0].before(g);
        g.append(...pair);
        return g;
      },
    );

    gsap.set(part("sun"), { svgOrigin: "680 740" });
    gsap.set(part("hand"), { svgOrigin: "860 800" });
    gsap.set(part("head"), { svgOrigin: "680 830" });
    gsap.set(wrapped, { transformOrigin: "50% 100%" });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(part("sun"), { scale: 0.55, opacity: 0, duration: 1.5 }, 0)
      .from(part("ring"), { opacity: 0, duration: 1.2, ease: "none" }, 0.5)
      .from(
        part("dune"),
        { y: (i) => 110 + i * 60, duration: 1.4, stagger: 0.08 },
        0.05,
      )
      .from(
        clouds,
        { x: (i) => (i < 2 ? -160 : 160), opacity: 0, duration: 1.6 },
        0.2,
      )
      .from(part("body"), { y: 340, duration: 1.2 }, 0.25)
      .from(part("head"), { y: 420, rotation: -5, duration: 1.35 }, 0.27)
      .from(part("hand"), { y: 380, rotation: 38, duration: 1.4 }, 0.4)
      .from(part("spark"), { opacity: 0, duration: 0.3 }, 1.25)
      .from(
        wrapped,
        {
          scale: 0.4,
          opacity: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "back.out(1.6)",
        },
        1.0,
      )
      .add(() => aliveGali(hero, part), 1.7);
    playTitle(0.1);
    playSub(0.5);
    playButtons(0.62);
    gsap.from("#main-content > .absolute", {
      yPercent: 160,
      duration: 1.2,
      stagger: 0.1,
      delay: 0.35,
      ease: "expo.out",
      clearProps: "transform",
    });

    // Depth on scroll: layers separate as the page slides over the hero.
    gsap.matchMedia().add("(min-width: 1024px)", () => {
      if (lite) return;
      const scrub = {
        trigger: root,
        start: 0,
        end: () => innerHeight,
        scrub: true,
      };
      const depth = gsap.timeline({
        scrollTrigger: scrub,
        defaults: { ease: "none" },
      });
      depth
        .to(content, { y: -46 }, 0)
        .to(part("ring"), { rotation: 24, svgOrigin: "680 730" }, 0)
        .to(cloudLeft, { x: -110 }, 0)
        .to(cloudRight, { x: 110 }, 0);
      extras.push(depth);
    });

    // Marquees pick up a little speed from the scroll, then settle.
    if (small || lite) return;
    const strips = $$(".animate-text-jalan").flatMap((el) =>
      el.getAnimations(),
    );
    const speed = { v: 1 };
    const setSpeed = () => strips.forEach((a) => (a.playbackRate = speed.v));
    smooth()?.on("scroll", ({ velocity }) => {
      const boost = 1 + Math.min(Math.abs(velocity) / 18, 2.5);
      if (lite || boost < speed.v + 0.15) return;
      if (scrollY > innerHeight * 1.5) return; // strips are off screen
      gsap.killTweensOf(speed);
      gsap
        .timeline({ onUpdate: setSpeed })
        .to(speed, { v: boost, duration: 0.25, ease: "power1.out" })
        .to(speed, { v: 1, duration: 1.2, ease: "power2.out" });
    });
  };

  // Blinking, a slow head tilt, and eyes that follow the pointer.
  const aliveGali = (hero, part) => {
    const eyes = part("eyes");
    const brows = part("brows");
    // Browser-run loops: GSAP's ticker can sleep while Gali just idles.
    // .hero-rest / .motion-lite in motion.css pause them.
    $$(":scope > *", eyes[0]).forEach((el) => el.classList.add("m-blink"));
    part("head").forEach((el) => el.classList.add("m-tilt"));

    if (lite) return;
    if (matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
      const lookX = gsap.quickTo(eyes, "x", { duration: 0.6 });
      const lookY = gsap.quickTo(eyes, "y", { duration: 0.6 });
      hero.addEventListener(
        "pointermove",
        (e) => {
          lookX((e.clientX / innerWidth - 0.5) * 14);
          lookY((e.clientY / innerHeight - 0.65) * 10);
        },
        { passive: true },
      );
      hero.addEventListener("pointerleave", () => {
        lookX(0);
        lookY(0);
      });
    }
    $$("a", hero).forEach((a) => {
      const lift = (y) => () =>
        gsap.to(brows, { y, duration: 0.4, ease: "back.out(2)" });
      a.addEventListener("pointerenter", lift(-9));
      a.addEventListener("pointerleave", lift(0));
      a.addEventListener("focus", lift(-9));
      a.addEventListener("blur", lift(0));
    });
  };

  const pageHero = () => {
    const hero = $("#home");
    const content = hero.firstElementChild;
    const title = $("h1", content);
    const sub = $$("p", content).find(
      (p) => title && title.compareDocumentPosition(p) & 4 && !p.closest(".flex.items-center, .flex-wrap"),
    );
    const extras = $$(
      ".flex-wrap > p, form, .flex.items-center.gap-3 > p",
      content,
    );
    const playCrumb = prepare(
      $("a[href]", content)?.parentElement,
      { x: -14 },
      { duration: 0.6 },
    );
    const playTitle = heroTitle(title);
    const playSub = titleFirst() ? () => {} : copy(sub);
    const playExtras = prepare(
      extras,
      { y: 16, scale: 0.95 },
      { stagger: 0.07, duration: 0.6 },
    );
    playCrumb(0.05);
    playTitle(0.12);
    playSub(0.35);
    playExtras(0.5);

    const disc = $$(".rounded-full.aspect-square", hero)[0];
    const icon = $("i.absolute", hero);
    if (disc)
      gsap.from(disc, { scale: 0.5, opacity: 0, duration: 1.4, ease: "expo.out" });
    if (icon)
      gsap.from(icon, {
        opacity: 0,
        rotation: 24,
        scale: 0.7,
        duration: 1.2,
        delay: 0.15,
        ease: "expo.out",
      });
    gsap.matchMedia().add("(min-width: 1024px)", () => {
      if (lite) return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { start: 0, end: 420, scrub: true },
      });
      if (disc) tl.to(disc, { yPercent: -14 }, 0);
      if (icon) tl.to(icon, { yPercent: 22 }, 0);
      extras.push(tl);
    });
  };

  // ---------- Homepage sections ----------
  const situations = () => {
    const section = $("#situations-section");
    if (!section) return;
    heading($("hgroup", section));
    $$("a[href='/situations']", section).forEach((a) =>
      reveal(a, { x: 24 * dist }, { duration: 0.7, delay: 0.25 }),
    );

    const stall = $(".bg-terakota", section);
    const links = $$("a.rounded-4xl", section);
    reveal(
      stall,
      small ? { y: 40 } : { x: -70, scale: 0.97 },
      { duration: 1, ease: "expo.out" },
    );
    reveal(
      $$("li", stall),
      { x: -26 * dist },
      { stagger: 0.1, delay: 0.3, duration: 0.7 },
      stall,
    );
    draw($$(":scope > svg path", stall), stall, {
      duration: 1.8,
      delay: 0.3,
    });
    // Phones scroll these sideways, so they arrive from the side there.
    reveal(
      links,
      small ? { x: 90 } : { y: 90, scale: 0.94 },
      { stagger: 0.1, duration: 1, ease: "expo.out" },
      links[0]?.parentElement,
    );
  };

  const howItWorks = () => {
    const section = $("#how-section");
    const steps = section && $(".how-steps", section);
    if (!steps) return;
    const pin = $(".how-pin", section);
    const buttons = $$("[data-step-btn]", steps);
    const panels = $$("[data-step-panel]", section);
    const rail = $(".how-rail", steps);

    heading($("hgroup", section));
    reveal(
      buttons,
      small ? { y: 26 } : { x: -44 },
      { stagger: 0.1, duration: 0.8 },
      steps,
    );
    reveal(rail, {}, { delay: 0.5 }, steps);
    reveal(panels[0], { y: 60 * dist, scale: 0.97 }, { ease: "expo.out" });
    reveal(
      $$(".grid > a", panels[0]),
      { y: 24, scale: 0.94 },
      { stagger: 0.06, delay: 0.25, duration: 0.6 },
      panels[0],
    );

    let current = "1";
    const fitRail = () => {
      const last = buttons.at(-1);
      steps.style.setProperty(
        "--rail",
        small ? "2px" : `${last.offsetTop + last.offsetHeight}px`,
      );
    };
    // The panels differ in height. While pinned, keep the tallest one's height so
    // changing step never makes the page jump under the visitor.
    const row = steps.parentElement;
    let rowWidth = 0;
    let tallest = 0;
    const holdRow = () => {
      if (row.offsetWidth !== rowWidth) {
        rowWidth = row.offsetWidth;
        tallest = 0;
        row.style.minHeight = "";
      }
      if (!matchMedia("(min-width: 64rem) and (min-height: 44rem)").matches) return;
      const height = row.offsetHeight;
      if (height <= tallest) return;
      tallest = height;
      row.style.minHeight = `${height}px`;
    };
    new ResizeObserver(() => {
      holdRow();
      fitRail();
    }).observe(steps);

    // script.js switches the step; this only animates what became visible.
    const enter = (step) => {
      if (step === current) return;
      const forward = step > current;
      current = step;
      steps.dataset.active = step;
      const panel = panels.find((p) => p.dataset.stepPanel === step);
      const rows = $$(":scope > *", panel).filter((r) => r.offsetParent);
      gsap.killTweensOf(rows);
      gsap.fromTo(
        rows,
        { opacity: 0, y: forward ? 26 : -26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          clearProps: "opacity,transform",
        },
      );
      gsap.fromTo(
        $(".step-num", buttons[step - 1]),
        { scale: 0.5, rotation: -12 },
        { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(2.4)" },
      );
    };

    let track = null; // pinned desktop version, when active
    let holdUntil = 0; // a tapped step wins over the scroll position
    document.addEventListener("click", (e) => {
      const button = e.target.closest?.("[data-step-btn]");
      if (!button) return;
      const step = button.dataset.stepBtn;
      enter(step);
      if (!track) {
        steps.style.setProperty("--p", step / buttons.length);
      } else if (e.isTrusted) {
        holdUntil = performance.now() + 1100;
        const y =
          track.start +
          ((step - 0.5) / buttons.length) * (track.end - track.start);
        const l = smooth();
        if (l) l.scrollTo(y, { duration: 0.9 });
        else scrollTo({ top: y, behavior: "smooth" });
      }
    });
    addEventListener("wheel", () => (holdUntil = 0), { passive: true });

    gsap
      .matchMedia()
      .add("(min-width: 64rem) and (min-height: 44rem)", () => {
        const top = () => parseFloat(getComputedStyle(pin).top) || 0;
        track = ScrollTrigger.create({
          trigger: section,
          start: () => `top ${top()}px`,
          end: () => `+=${section.offsetHeight - pin.offsetHeight}`,
          onUpdate: ({ progress }) => {
            steps.style.setProperty("--p", Math.max(progress, 0.06));
            if (performance.now() < holdUntil) return;
            const step = Math.min(
              buttons.length,
              Math.floor(progress * buttons.length) + 1,
            );
            if (String(step) !== current) buttons[step - 1].click();
          },
        });
        return () => {
          track = null;
          steps.style.setProperty("--p", current / buttons.length);
        };
      });
  };

  const phraseOfTheDay = () => {
    const input = $("#input-cari-frasa");
    const phrase = $("#potd-phrase");
    if (!phrase) return;
    const bar = input?.parentElement;
    if (bar) {
      reveal(bar, { y: 26, scale: 0.97 });
      reveal(
        $$(".btn-daerah"),
        { y: 16, scale: 0.85 },
        { stagger: 0.035, duration: 0.5, ease: "back.out(1.6)", delay: 0.12 },
        bar,
      );
    }
    const card = phrase.closest("section");
    const label = $("#potd-label");
    const extras = [$("#potd-pronunciation"), $("#potd-meaning")];
    const playCard = prepare(
      card,
      { y: 70 * dist, clipPath: "inset(14% 5% 14% 5% round 32px)" },
      { duration: 1.1, ease: "expo.out" },
    );
    const playPhrase = text(phrase, { by: "words" });
    const playExtras = prepare(extras, { y: 18 }, { stagger: 0.1 });
    let shown = false;
    let last = "";
    onView(card, () => {
      playCard();
      playPhrase(0.3);
      playExtras(0.65);
      last = phrase.textContent.trim();
      setTimeout(() => (shown = true), 1900);
    });

    // A new phrase slides in when a region or a search changes the card.
    new MutationObserver(() => {
      const now = phrase.textContent.trim();
      if (!shown || now === last) return;
      last = now;
      const parts = [label, phrase, ...extras];
      gsap.killTweensOf(parts);
      gsap.fromTo(
        parts,
        { opacity: 0, y: (i) => (i === 1 ? 34 : 14) },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "expo.out",
          clearProps: "opacity,transform",
        },
      );
    }).observe(phrase, { childList: true });
  };

  // The sample conversation plays like a real chat: the question arrives, Gali
  // shows up and "types", then the answer replaces the dots.
  const aiBuddy = () => {
    const section = $("#ai-buddy-section");
    if (!section) return;
    const [label, title, desc] = section.children;
    const playLabel = prepare(label, { x: -18 * dist });
    const playTitle = text(title);
    const playDesc = copy(desc);
    onView(section, () => {
      playLabel(0.1);
      playTitle(0.18);
      playDesc(0.4);
    });

    let previous = Promise.resolve(); // one exchange at a time
    $$(":scope > div:last-of-type > div:has(> img)", section).forEach((row) => {
      const question = row.previousElementSibling;
      const [face, answer] = row.children;
      const [line, ...details] = answer.children;
      const playQuestion = prepare(
        question,
        { x: 70 * dist },
        { duration: 0.8, ease: "expo.out" },
      );
      const playFace = prepare(
        face,
        { scale: 0.3, rotation: -20 },
        { duration: 0.6, ease: "back.out(1.7)" },
      );
      const playLine = text(line);
      const playDetails = prepare(details, { y: 14 }, { duration: 0.6 });

      // Laid over the answer's own space, so nothing shifts when it leaves.
      const dots = document.createElement("span");
      dots.className = "m-typing";
      dots.setAttribute("aria-hidden", "true");
      dots.innerHTML = "<i></i><i></i><i></i>";

      const inView = new Promise((resolve) => onView(question, resolve));
      previous = Promise.all([previous, inView]).then(
        () =>
          new Promise((done) => {
            gsap
              .timeline()
              .add(() => playQuestion(), 0)
              .add(() => playFace(), 0.6)
              .add(() => answer.prepend(dots), 0.85)
              .to(dots, { opacity: 0, scale: 0.7, duration: 0.18 }, 1.6)
              .add(() => {
                dots.remove();
                playLine();
                playDetails(0.3);
                face.animate(MOODS.nod, { duration: 420, easing: "ease-out" });
              })
              .add(() => done(), "+=0.7");
          }),
      );
    });
  };

  // New chat messages, in both the inline chat and the drawer.
  const chatMessages = () => {
    ["#inline-gali-messages", "#gali-drawer-body"].forEach((id) => {
      const box = $(id);
      if (!box) return;
      const panel = id === "#gali-drawer-body" ? $("#gali-drawer") : box.parentElement;
      new MutationObserver((changes) => {
        const added = changes
          .flatMap((c) => [...c.addedNodes])
          .filter((n) => n.nodeType === 1 && n.isConnected);
        added.forEach((el, i) => {
          el.style.setProperty("--n", i);
          el.classList.add("m-msg");
        });
        const answered = changes.some((c) =>
          [...c.removedNodes].some((n) =>
            n.classList?.contains("gali-typing-row"),
          ),
        );
        if (answered) gali("nod", panel);
      }).observe(box, { childList: true });
    });
    $("#inline-gali-reset")?.addEventListener("click", (e) => {
      $("i", e.currentTarget)?.animate(
        [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }],
        { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    });
  };

  // Two facing cards: left comes from the left, right from the right.
  const versus = (left, right) => {
    if (!left || !right) return;
    const row = left.parentElement;
    const side = small ? { y: 40 } : null;
    reveal(left, side || { x: -60 }, { duration: 0.9 });
    reveal(
      right,
      side || { x: 60, scale: 0.97 },
      { duration: 1, delay: small ? 0 : 0.18, ease: "expo.out" },
    );
    [left, right].forEach((card, i) => {
      const wait = 0.3 + (small ? 0 : i * 0.35);
      const items = $$("li", card);
      reveal(
        items,
        { x: i ? 22 : -22 },
        { stagger: 0.09, delay: wait, duration: 0.6 },
        card,
      );
      reveal(
        items.map((li) => li.firstElementChild),
        { scale: 0 },
        {
          stagger: 0.09,
          delay: wait + 0.12,
          duration: 0.5,
          ease: "back.out(2)",
        },
        card,
      );
      draw($$("polyline", card), card, {
        stagger: 0.09,
        delay: wait + 0.35,
        duration: 0.35,
      });
    });
    return row;
  };

  const faq = () => {
    const items = $$(".faq-item");
    if (!items.length) return;
    const section = items[0].closest("section");
    heading($("hgroup", section));
    draw($$("hgroup svg path", section), $("hgroup", section), {
      delay: 0.7,
      duration: 0.9,
    });
    reveal(
      $("hgroup > i", section),
      { rotation: 30, y: 20 },
      { duration: 1, ease: "back.out(1.6)" },
    );
    items.forEach((item) =>
      reveal(item, { y: 34 * dist }, { duration: 0.75 }),
    );
    galiBanner(section);
  };

  // "Question not listed here?" strip
  const galiBanner = (scope) => {
    const banner = $$(".gali-banner", scope).at(-1);
    if (!banner) return;
    reveal(banner, { y: 36, scale: 0.97 }, { ease: "expo.out" });
    reveal(
      $("img", banner),
      { scale: 0.4, rotation: -25 },
      { delay: 0.25, ease: "back.out(1.7)" },
      banner,
    );
  };

  const callToAction = () => {
    const section = $(".full-bleed-section");
    if (!section) return;
    const [tag, title, sub, actions] = section.children;
    const playTag = prepare(tag, { y: 16 });
    const playTitle = text(title, { by: "words", duration: 1.2, stagger: 0.12 });
    const playSub = copy(sub);
    const playActions = prepare(
      $$("button, a", actions),
      { y: 22, scale: 0.94 },
      { stagger: 0.1 },
    );
    onView(title, () => {
      playTag();
      playTitle(0.1);
      playSub(0.5);
      playActions(0.65);
    });
  };

  // ---------- Situations & Culture lists ----------
  const cardsGrid = () => {
    const grid = $("#cards-grid");
    if (!grid) return;
    const cards = $$(".situation-card", grid);
    const tools = grid.previousElementSibling;
    reveal(
      $$(".filter-btn"),
      { y: 14, scale: 0.9 },
      { stagger: 0.05, duration: 0.5 },
      tools,
    );
    // Staggered by column so every row arrives as its own small wave
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const pending = new Map();
    cards.forEach((card, i) => {
      const play = prepare(
        card,
        { y: 80 * dist, scale: 0.95 },
        { duration: 0.95, ease: "expo.out" },
      );
      const inner = prepare(
        $$(".justify-between > :first-child, .card-phrases > *", card),
        { y: 14, scale: 0.92 },
        { stagger: 0.07, duration: 0.55 },
      );
      const show = (delay = 0) => {
        if (!pending.delete(card)) return;
        play(delay);
        inner(delay + 0.22);
      };
      pending.set(card, show);
      onView(card, () => show((i % columns) * 0.1));
    });

    // Filter and sort: cards glide to their new place. Positions are read in
    // the capture phase, before script.js moves anything.
    document.addEventListener(
      "click",
      (e) => {
        if (!e.target.closest?.(".filter-btn, .sort-option")) return;
        [...pending.values()].forEach((show) => show());
        const before = new Map(
          cards.map((c) => [c, c.offsetParent && c.getBoundingClientRect()]),
        );
        requestAnimationFrame(() => {
          gsap.killTweensOf(cards);
          gsap.set(cards, { clearProps: "opacity,transform" });
          let n = 0;
          cards.forEach((card) => {
            if (!card.offsetParent) return;
            const a = before.get(card);
            const b = card.getBoundingClientRect();
            card.classList.add("is-animating");
            const done = {
              duration: 0.6,
              ease: "expo.out",
              clearProps: "opacity,transform",
              onComplete: () => card.classList.remove("is-animating"),
            };
            if (a)
              gsap.fromTo(
                card,
                { x: a.left - b.left, y: a.top - b.top },
                { x: 0, y: 0, ...done },
              );
            else
              gsap.fromTo(
                card,
                { opacity: 0, scale: 0.92 },
                { opacity: 1, scale: 1, delay: 0.05 * n++, ...done },
              );
          });
          gsap.fromTo(
            "#situation-count",
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.4, clearProps: "opacity,transform" },
          );
        });
      },
      true,
    );
  };

  // ---------- Single situation pages ----------
  const phraseList = () => {
    const rows = $$("main ol > li");
    if (!rows.length) return;
    const section = rows[0].closest("section");
    reveal($("hgroup", section), { y: 22 });
    rows.forEach((row) => {
      const [num, body, button] = row.children;
      const [title, meta] = body.children;
      const playNum = prepare(num, { x: -12 }, { duration: 0.5 });
      const playTitle = prepare(title, { x: -28 * dist }, { duration: 0.75 });
      const playMeta = prepare(
        meta.children,
        { y: 12 },
        { stagger: 0.06, duration: 0.55 },
      );
      const playButton = prepare(
        button,
        { scale: 0.4 },
        { duration: 0.6, ease: "back.out(1.9)" },
      );
      onView(row, () => {
        playNum();
        playTitle(0.04);
        playMeta(0.16);
        playButton(0.2);
      });
      // The phrase answers when its audio button is pressed.
      button?.addEventListener("click", () => {
        gsap.killTweensOf(title);
        gsap.fromTo(
          title,
          { x: 0 },
          {
            keyframes: { x: [0, 10, 0] },
            duration: 0.5,
            clearProps: "transform,opacity",
          },
        );
      });
    });

    const side = $(":scope > div:last-child", section);
    sideCards(side);

    // Region switch: rows refresh in sequence.
    let last = rows.map((r) => $("h3", r).textContent).join();
    new MutationObserver(() => {
      const now = rows.map((r) => $("h3", r).textContent).join();
      if (now === last) return;
      last = now;
      const bodies = rows.map((r) => r.children[1]);
      gsap.killTweensOf(bodies);
      gsap.fromTo(
        bodies,
        { opacity: 0, x: 18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.05,
          clearProps: "opacity,transform",
        },
      );
    }).observe(rows[0].parentElement, { childList: true, subtree: true });

    // Previous / next come from the side they lead to.
    const [prev, next] = $$("main section:last-of-type .grid > a");
    reveal(prev, { x: -50 * dist });
    reveal(next, { x: 50 * dist });
  };

  const sideCards = (side) => {
    if (!side) return;
    [...side.children].forEach((card, i) => {
      reveal(
        card,
        small ? { y: 34 } : { x: 46 },
        { duration: 0.9, delay: i * 0.08, ease: "expo.out" },
      );
      reveal(
        $$(":scope > a, :scope > .py-4", card),
        { y: 14 },
        { stagger: 0.08, delay: 0.25, duration: 0.55 },
        card,
      );
    });
  };

  // ---------- Culture ----------
  const culture = () => {
    const feature = $("main section.bg-terakota:not(#home)");
    if (!feature) return;
    const [body, aside] = feature.children;
    const [label, title, desc] = body.children;
    reveal(feature, { y: 60 * dist }, { duration: 1, ease: "expo.out" });
    const playLabel = prepare(label, { x: -18 });
    const playTitle = text(title);
    const playDesc = copy(desc);
    onView(body, () => {
      playLabel(0.2);
      playTitle(0.28);
      playDesc(0.5);
    });
    reveal(aside, { x: 40 * dist }, { delay: 0.35 });
    reveal(
      $("i", aside),
      { rotation: -35, scale: 0.6 },
      { delay: 0.6, ease: "back.out(2)" },
      aside,
    );
    reveal(
      $$(".rounded-full", aside),
      { scale: 0.8, y: 8 },
      { stagger: 0.07, delay: 0.65, duration: 0.5 },
      aside,
    );
    $$("main hgroup").forEach(heading);
    const lists = $$("main section").at(-1);
    const pair = $(".mt-5", lists)?.children;
    if (pair?.length === 2) versus(...pair);
  };

  // ---------- About ----------
  const about = () => {
    const rows = $$(".crew-row");
    if (!rows.length) return;
    const sections = $$("main section:not(#home, .full-bleed-section)");
    const [story, stats, team, checked] = sections;

    heading($("hgroup", story));
    const [para, quote] = $("hgroup + div", story).children;
    const playPara = copy(para);
    // Triggered by the section: on phones this column starts outside the page's
    // clipped area, where an observer never sees it.
    onView(story, () => playPara(0.15));
    const playQuote = copy(quote.children[0]);
    reveal(
      quote,
      { clipPath: "inset(0% 0% 100% 0% round 0px)" },
      { duration: 0.9, delay: 0.2, ease: "power3.inOut" },
      story,
    );
    onView(story, () => playQuote(0.55));
    reveal(quote.children[1], {}, { delay: 1 }, story);

    [...stats.children].forEach((col, i) => {
      reveal(col, { y: 34 }, { delay: i * 0.12 }, stats);
      const num = $("h3", col);
      const value = parseInt(num.textContent, 10);
      if (!value) return;
      const count = { n: 0 };
      onView(stats, () =>
        gsap.to(count, {
          n: value,
          duration: 1.3,
          delay: i * 0.12,
          ease: "power2.out",
          onUpdate: () => (num.textContent = Math.round(count.n)),
        }),
      );
    });

    reveal($("hgroup", team), { y: 22 });
    rows.forEach((row) => {
      reveal(row, { y: 24 }, { duration: 0.7 });
      reveal(
        $("h3", row),
        { yPercent: 45, clipPath: "inset(0% 0% 100% 0% round 0px)" },
        { duration: 1, ease: "expo.out", delay: 0.08 },
        row,
      );
    });

    if (checked) {
      const [left, built] = checked.children;
      reveal($("hgroup", left), { y: 22 });
      $$(":scope > .border-t", left).forEach((step) => {
        reveal(step, { x: -26 * dist });
        reveal(
          step.firstElementChild,
          { scale: 0.3 },
          { delay: 0.15, ease: "back.out(2)", duration: 0.6 },
          step,
        );
      });
      reveal(
        built,
        small ? { y: 40 } : { x: 50 },
        { duration: 1, ease: "expo.out" },
      );
      reveal(
        $$(".flex-wrap > p", built),
        { scale: 0.8, y: 8 },
        { stagger: 0.05, delay: 0.3, duration: 0.45 },
        built,
      );
    }
  };

  // ---------- Chat Gali ----------
  const chatPage = () => {
    const kinds = $$(".gali-kind");
    if (!/chatgali/i.test(location.pathname) || !kinds.length) return;
    sideCards($("main section:not(#home) > div:last-child"));
    const intro = kinds[0].parentElement.firstElementChild;
    const playLabel = prepare(intro.children[0], { x: -18 });
    const playTitle = text(intro.children[1]);
    onView(intro, () => {
      playLabel();
      playTitle(0.08);
    });
    kinds.forEach((row) => {
      const playTitle = text($("h3", row));
      onView(row, () => playTitle());
      reveal($("p", row), { y: 14 }, { delay: 0.18 }, row);
      reveal($("button", row), { x: 24 * dist }, { delay: 0.26 }, row);
    });
  };

  // ---------- Shared ----------
  const footer = () => {
    const foot = $("#site-footer");
    if (!foot) return;
    const columns = $$("[data-footer-reveal]", foot);
    columns.forEach((c) => c.classList.add("is-visible"));
    const mark = $("h2", foot);
    // The footer waits behind the page and settles as it is uncovered.
    columns.forEach((c) => c.classList.add("is-animating"));
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "main",
        start: "bottom bottom",
        end: () =>
          `+=${Math.min(foot.offsetHeight, innerHeight * (small ? 0.6 : 1))}`,
        invalidateOnRefresh: true,
        scrub: true,
      },
    });
    tl.fromTo(
      columns,
      { y: (i) => (70 + i * 26) * dist, opacity: 0.2 },
      { y: 0, opacity: 1, duration: 1 },
      0,
    );
    if (mark)
      tl.fromTo(
        mark,
        { yPercent: 40, rotation: 6 },
        { yPercent: 0, rotation: 0, duration: 1 },
        0,
      );
  };

  const floatingGali = () => {
    const trigger = $("#gali-floating-trigger");
    if (!trigger) return;
    const play = prepare(
      trigger,
      { y: 40, scale: 0.7 },
      { duration: 0.8, ease: "back.out(1.6)" },
    );
    play(1.2);
    setTimeout(() => gali("happy"), 2300);
  };

  // Reactions to what the visitor does. script.js has already handled the
  // event by the time these run.
  const reactions = () => {
    document.addEventListener("click", (e) => {
      const hit = (s) => e.target.closest?.(s);

      const option = hit("[data-quiz-option]");
      if (option) {
        const right = option.dataset.correct === "true";
        option.animate(
          right
            ? [
                { transform: "scale(1)" },
                { transform: "scale(1.03)", offset: 0.4 },
                { transform: "scale(1)" },
              ]
            : [
                { transform: "translateX(0)" },
                { transform: "translateX(-7px)" },
                { transform: "translateX(6px)" },
                { transform: "translateX(-3px)" },
                { transform: "translateX(0)" },
              ],
          { duration: 380, easing: "ease-out" },
        );
        $(".quiz-check", option)?.animate(
          [
            { transform: "scale(0) rotate(-40deg)" },
            { transform: "scale(1) rotate(0)" },
          ],
          { duration: 420, easing: "cubic-bezier(0.34, 1.6, 0.64, 1)" },
        );
        gsap.fromTo(
          $$(`#quiz-feedback-${right ? "correct" : "wrong"} > span`),
          { opacity: 0, y: 14, scale: 0.85 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.7)",
            overwrite: true,
          },
        );
        gali(right ? "happy" : "no");
        return;
      }

      const audio = hit("[data-play-phrase]");
      if (audio) {
        audio.classList.add("m-audio");
        gali("nod");
        return;
      }

      const picked = hit(".btn-daerah, .how-speed-btn");
      if (picked)
        picked.animate(
          [
            { transform: "scale(0.92)" },
            { transform: "scale(1.05)", offset: 0.5 },
            { transform: "scale(1)" },
          ],
          { duration: 340, easing: "ease-out" },
        );
    });
  };

  // Keep measurements right when content changes height (FAQ, chat, phrases).
  const housekeeping = () => {
    ScrollTrigger.addEventListener("refresh", () =>
      dispatchEvent(new Event("scroll")),
    );
    let height = document.body.scrollHeight;
    let timer;
    new ResizeObserver(() => {
      if (Math.abs(document.body.scrollHeight - height) < 2) return;
      height = document.body.scrollHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    }).observe(document.body);
    smooth()?.on("scroll", ScrollTrigger.update);

    // Returning with Back must not restore a page with its menu still open.
    addEventListener("pageshow", (e) => {
      if (e.persisted && $(".site-menu.is-open")) setMenu(false);
    });

    // Fetch the next page on hover so transitions start immediately.
    if (HTMLScriptElement.supports?.("speculationrules")) {
      const rules = document.createElement("script");
      rules.type = "speculationrules";
      rules.textContent = JSON.stringify({
        prefetch: [
          {
            where: {
              and: [
                { href_matches: "/*" },
                { not: { href_matches: "/api/*" } },
              ],
            },
            eagerness: "moderate",
          },
        ],
      });
      document.head.append(rules);
    }
  };

  // CSS loops stop while nobody can see them.
  const pauseOffscreen = () => {
    const seen = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) =>
        target.classList.toggle("m-paused", !isIntersecting),
      ),
    );
    $$(".animate-text-jalan").forEach((el) => seen.observe(el));
    // The hero stays stuck behind the page, so it never leaves the viewport.
    const hero = $("#home");
    if (hero)
      ScrollTrigger.create({
        start: () => innerHeight * 0.95,
        end: "max",
        toggleClass: { targets: hero, className: "hero-rest" },
      });
  };

  const start = () => {
    root.classList.add("motion-on");
    const isHome = $("#home [data-m]");
    // What the visitor sees first. Behind the opening it has to wait until the
    // page comes into view; everything below is set up in the meantime.
    const first = [isHome ? homeHero : pageHero, floatingGali];
    const steps = [
      ...(intro ? [] : first),
      situations,
      howItWorks,
      phraseOfTheDay,
      aiBuddy,
      chatMessages,
      () => {
        const why = $("[data-i18n='why_label']")?.closest("section");
        if (!why) return;
        heading($("hgroup", why));
        const usual = $(".why-usual", why);
        versus(usual, usual?.nextElementSibling);
      },
      faq,
      cardsGrid,
      () => $("#sort-menu") && galiBanner($("main")),
      phraseList,
      culture,
      about,
      chatPage,
      callToAction,
      footer,
      reactions,
      housekeeping,
      pauseOffscreen,
      () => (intro ? intro.opened.then(watchFrames) : watchFrames()),
    ];
    // Set up in slices of a few milliseconds, so opening the page never blocks
    // on one long task. The hero must be released before the first frame: GSAP
    // reads the values it animates to then. .motion-wait hides only the
    // sections below until they are ready.
    root.classList.add("motion-wait");
    // One broken section must never take the rest down with it.
    const run = (step) => {
      try {
        step();
      } catch (error) {
        console.error("Motion:", error);
      }
    };
    intro?.opened.then(() => {
      first.forEach(run);
      root.classList.remove("motion-pre");
    });
    const next = () => {
      const until = performance.now() + 8;
      while (steps.length && performance.now() < until) run(steps.shift());
      if (!intro) root.classList.remove("motion-pre");
      if (steps.length) setTimeout(next);
      else {
        root.classList.remove("motion-wait");
        intro?.settle("page");
      }
    };
    next();
  };

  // Listening on window runs this after every DOMContentLoaded handler in
  // script.js (chat, translations, cards). Fonts get a short head start so
  // headings are split with their final widths.
  addEventListener("DOMContentLoaded", () => {
    const wait = new Promise((resolve) => setTimeout(resolve, 600));
    const fonts = Promise.all([
      document.fonts.load("900 1em Unbounded"),
      document.fonts.load("600 1em Figtree"),
    ]).catch(() => {});
    Promise.race([fonts, wait]).then(start);
  });
})();
