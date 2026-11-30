/*! Site template by Seif Hashish. Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var raf = window.requestAnimationFrame || function (f) { return window.setTimeout(f, 16); };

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

  /* Videos load only when asked: the poster is a plain image until it is clicked, so a visitor's
     request reaches the video service only if they press play. */
  Array.prototype.forEach.call(doc.querySelectorAll(".film[data-yt]"), function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      var id = a.getAttribute("data-yt");
      if (id === "YOUR_VIDEO_ID") {
        a.classList.add("is-note");
        a.innerHTML = "Set the video id in site.config.json, then run npm run apply.";
        return;
      }
      var f = doc.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&playsinline=1";
      f.title = a.getAttribute("data-title") || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.setAttribute("allowfullscreen", "");
      a.innerHTML = "";
      a.appendChild(f);
      a.removeAttribute("href");
    });
  });

  /* Dropdown list: closes on a click elsewhere or Escape, and a quick second click never selects the page behind it. */
  Array.prototype.forEach.call(doc.querySelectorAll(".dd"), function (dd) {
    var sum = dd.querySelector("summary");
    sum.addEventListener("mousedown", function (e) { if (e.detail > 1) e.preventDefault(); });
    doc.addEventListener("click", function (e) { if (dd.open && !dd.contains(e.target)) dd.open = false; });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && dd.open) { dd.open = false; sum.focus(); } });
  });

  /* ---------- the living background ----------
     A dot grid behind the whole page. It drifts a little with scroll, leans away
     from the cursor and draws faint lines to the dots nearest it, and a click on
     empty space sends a ripple through it. When nothing is happening the loop
     stops: no drawing at rest. */
  var field = (function () {
    var canvas = doc.querySelector(".field");
    if (!canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, CH = 0, cols = 0, rows = 0, dpr = 1, GAP = 28, R = 170, PAD = R + 34;
    var px = -9999, py = -9999, active = false, running = false, intro = 0;
    var ink = "11,11,12", hot = "11,106,128", inkA = 0.12;
    var ripples = [], sy = window.scrollY || 0, shift = 0;
    var dots = [], tile = null, full = true, last = null;
    /* the resting dots are a plain tiled picture that scrolls with the page, drawn by the browser
       itself, so scrolling can never stutter. The canvas only paints what moves: the opening,
       the patch around the cursor, and ripples. */
    var hover = false, scrolling = false, bg = "#fff", staticEl = doc.createElement("div"), scrollEnd;
    staticEl.className = "field-bg"; staticEl.setAttribute("aria-hidden", "true");
    doc.body.insertBefore(staticEl, doc.body.firstChild);
    function showStatic() { staticEl.classList.add("on"); }
    /* weak machines (little memory or few cores) draw at normal resolution: a quarter of the pixels */
    var weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    function colours() {
      var cs = getComputedStyle(root);
      ink = (cs.getPropertyValue("--field-ink") || "").trim() || "20,19,15";
      hot = (cs.getPropertyValue("--field-hot") || "").trim() || "31,63,209";
      inkA = parseFloat(cs.getPropertyValue("--field-a")) || 0.12;
      bg = (cs.getPropertyValue("--bg") || "").trim() || "#ffffff";
      if (W) makeTile();
      full = true;
    }
    /* the canvas is one row taller above and below the screen; scrolling only slides it
       (a compositor move, no redraw), which keeps the drift cheap on any graphics chip */
    function build() {
      W = window.innerWidth; H = window.innerHeight; CH = H + GAP * 2;
      dpr = weak ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(CH * dpr);
      canvas.style.top = -GAP + "px"; canvas.style.bottom = "auto";
      canvas.style.width = W + "px"; canvas.style.height = CH + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / GAP) + 2; rows = Math.ceil(CH / GAP) + 2;
      dots = [];
      for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) dots.push({ i: i, j: j, ox: 0, oy: 0 });
      makeTile(); full = true; last = null;
      place();
    }
    function makeTile() {
      var sz = Math.round(GAP * dpr);
      tile = tile || doc.createElement("canvas");
      tile.width = sz; tile.height = sz;
      var t = tile.getContext("2d");
      t.clearRect(0, 0, sz, sz);
      t.fillStyle = "rgba(" + ink + "," + inkA.toFixed(3) + ")";
      t.beginPath(); t.arc(sz / 2, sz / 2, dpr, 0, 6.2832); t.fill();
      try { staticEl.style.backgroundImage = "url(" + tile.toDataURL("image/png") + ")"; } catch (err) {}
      staticEl.style.backgroundSize = GAP + "px " + GAP + "px";
    }
    function place() {
      /* the canvas follows the page exactly (1:1) so its patch lines up with the resting dots */
      shift = reduce ? 0 : Math.round(-(sy % GAP) * dpr) / dpr;
      canvas.style.transform = "translate3d(0," + shift + "px,0)";
    }
    /* home of a dot, in canvas space; the pointer is mapped into the same space */
    function hx(d) { return d.i * GAP - GAP / 2; }
    function hy(d) { return d.j * GAP - GAP / 2; }
    function cy(vy) { return vy + GAP - shift; }
    /* move one dot toward where the cursor and ripples push it; returns its glow */
    function push(d, now, pcx, pcy, near) {
      var x0 = hx(d), y0 = hy(d), tx = 0, ty = 0, glow = 0;
      if (active) {
        var dx = x0 - pcx, dy = y0 - pcy, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < R) {
          var n = 1 - dist / R, f = n * n * 20;
          tx += dx / (dist || 1) * f; ty += dy / (dist || 1) * f; glow = n;
          if (n > 0.45 && near) near.push([x0 + d.ox, y0 + d.oy, n]);
        }
      }
      for (var q = 0; q < ripples.length; q++) {
        var rp = ripples[q], age = (now - rp.t) / 1100, front = age * 420;
        var rx = x0 - rp.x, ry = y0 - cy(rp.y), rd = Math.sqrt(rx * rx + ry * ry);
        var band = Math.max(0, 1 - Math.abs(rd - front) / 46) * (1 - age);
        if (band > 0) { tx += rx / (rd || 1) * band * 14; ty += ry / (rd || 1) * band * 14; glow = Math.max(glow, band); }
      }
      d.ox += (tx - d.ox) * 0.18; d.oy += (ty - d.oy) * 0.18;
      d.moving = Math.abs(tx - d.ox) > 0.05 || Math.abs(ty - d.oy) > 0.05;
      if (!d.moving && !tx && !ty) { d.ox = 0; d.oy = 0; }
      return glow;
    }
    function paint(list, now, pcx, pcy, withIntro) {
      var plain = [], near = [], moving = false, maxD = Math.hypot(W, CH);
      for (var k = 0; k < list.length; k++) {
        var d = list[k], glow = push(d, now, pcx, pcy, near);
        if (d.moving) moving = true;
        var x = hx(d) + d.ox, y = hy(d) + d.oy, a = inkA, size = 1;
        if (withIntro && intro < 1) {
          var dd = Math.hypot(x - W * 0.7, y - CH * 0.42), f = intro * maxD, b = Math.max(0, 1 - Math.abs(dd - f) / 90);
          a = dd < f ? inkA : 0; a += b * 0.35; size += b * 0.8;
        }
        if (glow > 0) { ctx.fillStyle = "rgba(" + hot + "," + (0.2 + glow * 0.7).toFixed(3) + ")"; size = 1 + glow * 1.5; }
        else if (a === inkA) { plain.push(x, y); continue; }
        else if (a > 0) ctx.fillStyle = "rgba(" + ink + "," + a.toFixed(3) + ")";
        else continue;
        ctx.beginPath(); ctx.arc(x, y, size, 0, 6.2832); ctx.fill();
      }
      if (plain.length) {
        ctx.fillStyle = "rgba(" + ink + "," + inkA.toFixed(3) + ")";
        ctx.beginPath();
        for (var p = 0; p < plain.length; p += 2) { ctx.moveTo(plain[p] + 1, plain[p + 1]); ctx.arc(plain[p], plain[p + 1], 1, 0, 6.2832); }
        ctx.fill();
      }
      /* faint lines from the cursor to the closest dots */
      if (near.length) {
        ctx.lineWidth = 1;
        for (var m = 0; m < near.length; m++) {
          ctx.strokeStyle = "rgba(" + hot + "," + ((near[m][2] - 0.45) * 0.6).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(pcx, pcy); ctx.lineTo(near[m][0], near[m][1]); ctx.stroke();
        }
      }
      return moving;
    }
    function union(a, b) { if (!a) return b; if (!b) return a; return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]; }
    function draw(now) {
      ripples = ripples.filter(function (r) { return now - r.t < 1100; });
      var pcx = px, pcy = cy(py), moving;
      /* whole canvas: the opening, ripples, and after a size or theme change */
      if (full || intro < 1 || ripples.length) {
        if (intro >= 1) { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, CH); } else ctx.clearRect(0, 0, W, CH);
        moving = paint(dots, now, pcx, pcy, true);
        if (intro < 1) { intro = Math.min(1, intro + 0.02); moving = true; }
        if (!moving && !ripples.length && intro >= 1) {
          /* everything is at rest: hand over to the page's own dots */
          ctx.clearRect(0, 0, W, CH); showStatic(); show(false); full = false; last = null;
          return active;
        }
        full = true;
        last = active ? [pcx - PAD, pcy - PAD, pcx + PAD, pcy + PAD] : null;
        return true;
      }
      /* otherwise only the patch around the cursor, plus the patch it just left */
      var here = active ? [pcx - PAD, pcy - PAD, pcx + PAD, pcy + PAD] : null;
      var box = union(here, last);
      if (!box) return false;
      var i0 = Math.max(0, Math.floor(box[0] / GAP)), i1 = Math.min(cols - 1, Math.ceil(box[2] / GAP) + 1);
      var j0 = Math.max(0, Math.floor(box[1] / GAP)), j1 = Math.min(rows - 1, Math.ceil(box[3] / GAP) + 1);
      var x0 = (i0) * GAP - GAP, y0 = (j0) * GAP - GAP, x1 = (i1) * GAP, y1 = (j1) * GAP;
      var list = [];
      for (var j = j0; j <= j1; j++) for (var i = i0; i <= i1; i++) list.push(dots[j * cols + i]);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
      ctx.fillStyle = bg; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      moving = paint(list, now, pcx, pcy, false);
      ctx.restore();
      if (!moving && !active) { ctx.clearRect(x0, y0, x1 - x0, y1 - y0); show(false); last = null; return false; }
      /* next frame must repaint wherever glow, lines or moving dots are now */
      last = active || moving ? union(here, moving ? box : null) : null;
      return moving;
    }
    function loop(now) { if (draw(now || performance.now())) raf(loop); else running = false; }
    /* the canvas is a compositor layer only while it has something to show; at rest it is removed,
       so on a touch screen scrolling moves nothing but the page's own picture of dots */
    function show(on) { canvas.style.display = on ? "block" : "none"; }
    function kick() { if (!running) { running = true; show(true); raf(loop); } }
    colours(); build();
    if (reduce) { intro = 1; showStatic(); show(false); }
    else kick();
    /* while the page scrolls the cursor effects rest, so nothing but the browser moves; they come
       back a moment after the scrolling stops */
    window.addEventListener("scroll", function () {
      if (reduce) return;
      sy = window.scrollY || 0;
      if (full) place();
      if (!scrolling) { scrolling = true; active = false; kick(); }
      window.clearTimeout(scrollEnd);
      scrollEnd = window.setTimeout(function () {
        scrolling = false; sy = window.scrollY || 0; place();
        active = hover; kick();
      }, 140);
    }, { passive: true });
    function leave() { hover = false; active = false; kick(); }
    if (fine && !reduce) {
      window.addEventListener("pointermove", function (e) { px = e.clientX; py = e.clientY; hover = true; active = !scrolling; kick(); }, { passive: true });
      doc.addEventListener("pointerleave", leave);
      doc.documentElement.addEventListener("mouseleave", leave);
      window.addEventListener("mouseout", function (e) { if (!e.relatedTarget) leave(); });
      window.addEventListener("blur", leave);
    }
    /* on a touch screen the finger is the cursor: the dots light up and part around
       it while it rests; they stay still while the page scrolls */
    if (!reduce) {
      var tx0 = 0, ty0 = 0, tScroll = false;
      var onTouch = function (e) {
        var t = e.touches && e.touches[0];
        if (!t) return;
        if (e.type === "touchstart") { tx0 = t.clientX; ty0 = t.clientY; tScroll = false; }
        else if (!tScroll && (Math.abs(t.clientX - tx0) > 8 || Math.abs(t.clientY - ty0) > 8)) { tScroll = true; active = false; kick(); }
        if (tScroll) return;
        px = t.clientX; py = t.clientY; active = !scrolling; kick();
      };
      var offTouch = function (e) { if (!e.touches || !e.touches.length) { tScroll = false; active = false; kick(); } };
      window.addEventListener("touchstart", onTouch, { passive: true });
      window.addEventListener("touchmove", onTouch, { passive: true });
      window.addEventListener("touchend", offTouch, { passive: true });
      window.addEventListener("touchcancel", offTouch, { passive: true });
    }
    var rt;
    window.addEventListener("resize", function () {
      window.clearTimeout(rt);
      rt = window.setTimeout(function () {
        /* mobile browsers resize the page a little as their address bar hides and shows while scrolling:
           rebuild only for a real change of screen, so scrolling never restarts the dots */
        if (Math.abs(window.innerWidth - W) < 2 && Math.abs(window.innerHeight - H) < 160) return;
        build(); if (!reduce) kick();
      }, 120);
    });
    new MutationObserver(function () { colours(); full = true; if (!reduce) { draw(performance.now()); kick(); } })
      .observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return {
      ripple: function (x, y) { if (reduce) return; ripples.push({ x: x, y: y, t: performance.now() }); kick(); }
    };
  })();

  /* a click on empty space ripples the field */
  doc.addEventListener("click", function (e) {
    if (!field) return;
    if (e.target.closest && e.target.closest("a,button,summary,input,label,form,code,pre,[role=tab],.cmd,.shot,.dd,.faq,details")) return;
    if (window.getSelection && String(window.getSelection())) return;
    field.ripple(e.clientX, e.clientY);
  });

  /* Sections rise in as they enter the screen, with as little work as possible:
     everything starts visible; the first real scroll marks only the blocks still below the screen;
     each one is watched until it appears, then released, so nothing is left hidden or promoted to its own layer. */
  var items = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  if (!reduce && items.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.classList.add("in");
        window.setTimeout(function () { el.classList.remove("pending", "in"); }, 1000);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
    var armed = false;
    var arm = function () {
      if (armed) return;
      armed = true;
      window.removeEventListener("scroll", arm);
      var h = window.innerHeight;
      items.forEach(function (el) {
        if (el.getBoundingClientRect().top > h + 40) { el.classList.add("pending"); io.observe(el); }
      });
    };
    window.addEventListener("scroll", arm, { passive: true });
  }

  /* Tells boot.js the script ran, so its safety net stays quiet. */
  window.__siteReady = true;
})();
