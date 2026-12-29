// Runs in <head>, before first paint. Two jobs:
// 1. Hide above-the-fold content until motion.js can animate it in (no flash).
// 2. Choose which kind of page transition to play. These events fire too early
//    to be handled from the end of <body>.
(() => {
  const root = document.documentElement;
  const KEY = "gaulingo_nav";

  // Google Fonts blocks the first paint. If it has not answered by now, let the
  // page show in the fallback font and swap when the real one arrives.
  const FONTS = 'link[rel="stylesheet"][href*="fonts.googleapis"]';
  const unblockFonts = () => {
    const fonts = document.querySelector(FONTS);
    if (!fonts || fonts.sheet) return;
    const late = fonts.cloneNode();
    late.media = "print";
    late.onload = () => (late.media = "all");
    fonts.replaceWith(late);
  };
  setTimeout(unblockFonts, 2000);
  // The opening (preloader.js) needs no web font and covers the page while they
  // load, so there the first paint never has to wait for Google.
  if (window.gaulingoIntro)
    new MutationObserver((_, observer) => {
      if (!document.querySelector(FONTS)) return;
      observer.disconnect();
      unblockFonts();
    }).observe(document.head, { childList: true });

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  window.gaulingoMotion = true; // script.js leaves its basic reveal to motion.js
  root.classList.add("motion-pre");
  // The hero title and its text are the first thing people read, so CSS brings
  // them in at the first paint instead of waiting for GSAP. In Indonesian
  // script.js still has to swap the text, so it adds this class right after.
  let lang = "en";
  try {
    lang = localStorage.getItem("gaulingo_lang") || lang;
  } catch {}
  if (lang === "en") root.classList.add("title-first");
  // Failsafe: never leave content hidden if a script fails to load.
  setTimeout(() => root.classList.remove("motion-pre"), 2500);
  addEventListener("DOMContentLoaded", () =>
    setTimeout(() => {
      if (root.classList.contains("motion-on")) return;
      document
        .querySelectorAll("[data-footer-reveal]")
        .forEach((el) => el.classList.add("is-visible"));
    }, 2500),
  );

  const samePage = (a, b) => {
    const clean = (url) =>
      new URL(url, location.href).pathname.replace(/(index)?\.html$/, "");
    return clean(a) === clean(b);
  };

  // The coloured situation card that was clicked grows into the next page's hero.
  let clicked = null;
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.(
      ".situation-card[href], #situations-section a[href^='/situations/']",
    );
    clicked = link && { url: link.href, card: link.closest(".situation-card, .rounded-4xl, .bg-terakota") };
  });

  addEventListener("pageswap", (e) => {
    const vt = e.viewTransition;
    if (!vt) return;
    const next = e.activation?.entry?.url;
    let kind = "plain";
    if (document.querySelector(".site-menu.is-open")) {
      kind = "menu";
    } else if (e.activation?.navigationType !== "traverse") {
      if (clicked?.card && next && samePage(clicked.url, next)) {
        kind = "card";
        clicked.card.style.viewTransitionName = "hero";
        const { card } = clicked;
        vt.finished.finally(() => (card.style.viewTransitionName = ""));
      } else if (scrollY < 120) {
        // Once scrolled, the hero sits underneath the content: don't lift it.
        kind = "page";
      }
    }
    try {
      sessionStorage.setItem(KEY, kind);
    } catch {}
    vt.types?.add(kind === "card" ? "card-out" : kind);
  });

  addEventListener("pagereveal", (e) => {
    if (!e.viewTransition) return;
    let kind = "plain";
    try {
      kind = sessionStorage.getItem(KEY) || kind;
      sessionStorage.removeItem(KEY);
    } catch {}
    e.viewTransition.types?.add(kind === "card" ? "card-in" : kind);
  });
})();
