/* Marc Ayllón Jaime — CV page
   Language switcher (EN default, choice remembered) + scroll reveal. */
(function () {
  "use strict";
  var KEY = "marc-cv-lang";
  var html = document.documentElement;
  var TITLES = {
    en: "Marc Ayllón Jaime · Web developer",
    es: "Marc Ayllón Jaime · Desarrollador web",
    ca: "Marc Ayllón Jaime · Desenvolupador web"
  };

  function applyLang(lang, save) {
    if (!TITLES[lang]) lang = "en";
    html.setAttribute("lang", lang);
    document.title = TITLES[lang];
    document.querySelectorAll(".lang button[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.querySelectorAll("[data-aria-en]").forEach(function (el) {
      var label = el.getAttribute("data-aria-" + lang) || el.getAttribute("data-aria-en");
      if (label) el.setAttribute("aria-label", label);
    });
    if (save) {
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    }
  }

  var fromUrl = /(?:\?|&)lang=(en|es|ca)(?:&|$)/.exec(location.search);
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  applyLang(fromUrl ? fromUrl[1] : (saved || "en"), false);

  document.querySelectorAll(".lang button[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang"), true); });
  });

  /* Scroll reveal */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();
