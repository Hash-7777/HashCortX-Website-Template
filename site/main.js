/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Theme switch: remembers the choice; the new theme spreads in with the browser's page transition where it exists. */
  var themeBtn = doc.querySelector(".theme-btn");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      if (doc.startViewTransition && !reduce) {
        root.classList.add("theming");
        var vt = doc.startViewTransition(function () { applyTheme(next); });
        vt.finished.then(function () { root.classList.remove("theming"); }, function () { root.classList.remove("theming"); });
      } else {
        applyTheme(next);
      }
    });
  }

  /* Menu for small screens. */
  var menuBtn = doc.querySelector(".menu-btn"), nav = doc.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  /* Tabs: arrow keys move between them, the panel follows. */
  Array.prototype.forEach.call(doc.querySelectorAll("[data-tabs]"), function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var p = doc.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        var to = e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length] : e.key === "ArrowLeft" ? tabs[(i + tabs.length - 1) % tabs.length] : null;
        if (to) { e.preventDefault(); select(to, true); }
      });
    });
    select(tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0], false);
  });

  /* Copy buttons. */
  Array.prototype.forEach.call(doc.querySelectorAll(".copy"), function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.parentNode.querySelector("code");
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent).then(function () {
        btn.classList.add("done"); btn.textContent = "Copied";
        window.setTimeout(function () { btn.classList.remove("done"); btn.textContent = "Copy"; }, 1600);
      }, function () {});
    });
  });

  /* Sections rise in as they enter the screen. Without the observer, or with reduced motion, they are simply shown. */
  var items = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
  }
})();
