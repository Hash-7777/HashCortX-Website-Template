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
})();
