/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
/* Runs first, before anything is drawn: picks the theme and marks the page as scripted,
   so the first paint is already the right one and nothing flashes. */
(function () {
  var root = document.documentElement;
  var theme = null;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  root.setAttribute("data-theme", theme);
  root.className += " js";

  /* The typefaces load without holding up the first paint. Until they arrive the system fonts show.
     To keep visitors' requests off a font service, self-host the files and point this at your own copy. */
  var f = document.createElement("link");
  f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap";
  document.head.appendChild(f);

  /* Safety net: if main.js has not run after four seconds, drop the scripted state so every block shows. */
  window.setTimeout(function () {
    if (!window.__siteReady) root.className = root.className.replace(/\bjs\b/, "").trim();
  }, 4000);
})();
