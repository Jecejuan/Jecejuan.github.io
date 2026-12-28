/* Jecejuan — Graphic Design portfolio. No dependencies, no build step. */
(function () {
"use strict";
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
var el = function (t, c, h) { var n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); };

/* ---------- icon set (one consistent drawn language) ---------- */
var I = {
  arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>',
  left: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5"/></svg>',
  down: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v11M3.5 9 8 13.5 12.5 9"/></svg>',
  close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>',
  expand: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5H2.5V6M10 13.5h3.5V10M13.5 6V2.5H10M2.5 10v3.5H6"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0z"/></svg>',
  burst: '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 0l7.4 27.3L78 7.4 66.9 33.1 97 27.3 72.6 44.6 100 50 72.6 55.4 97 72.7 66.9 66.9 78 92.6 57.4 72.7 50 100l-7.4-27.3L22 92.6l11.1-25.7L3 72.7l24.4-17.3L0 50l27.4-5.4L3 27.3l30.1 5.8L22 7.4l20.6 19.9z"/></svg>',
  check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8.5 6 12l7.5-8"/></svg>',
  sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.6"/><path d="M12 1.6v2.6M12 19.8v2.6M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9M1.6 12h2.6M19.8 12h2.6M4.2 19.8l1.9-1.9M17.9 6.1l1.9-1.9"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.3A8.8 8.8 0 0 1 9.7 3.5a8.8 8.8 0 1 0 10.8 10.8z"/></svg>',
  menu: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M2.5 5h13M2.5 9h13M2.5 13h13"/></svg>',
  dl: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.8v9M4.5 7.3 8 10.8l3.5-3.5M2 13.6h12"/></svg>',
  mail: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="1.6" y="3.2" width="12.8" height="9.6" rx="2"/><path d="m2.4 4.6 5.6 4 5.6-4"/></svg>',
  swipe: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 8h13M10.5 4.5 14 8l-3.5 3.5"/></svg>'
};
/* tool marks — drawn, not brand logotypes */
var TOOL = {
  figma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M8.6 2h3.4v4.7H8.6a2.35 2.35 0 0 1 0-4.7zM12 2h3.4a2.35 2.35 0 0 1 0 4.7H12z"/><path d="M8.6 6.7H12v4.7H8.6a2.35 2.35 0 0 1 0-4.7zM8.6 11.4H12v4.7H8.6a2.35 2.35 0 0 1 0-4.7z"/><circle cx="14.35" cy="9.05" r="2.35"/></svg>',
  canva: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><path d="M15 9.4c-.6-1.1-1.7-1.7-2.9-1.4-1.8.5-2.9 2.8-2.5 4.9.3 1.8 1.5 2.9 2.9 2.7 1.2-.2 2-1.1 2.4-2.2" stroke-linecap="round"/></svg>',
  ps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.7" y="2.7" width="18.6" height="18.6" rx="4.2"/><path d="M8 16.4V7.8h2.9a2.6 2.6 0 0 1 0 5.2H8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.6 10.1c-1.6-.6-2.9-.2-2.9.8 0 1.5 3 1 3 2.6 0 1-1.2 1.5-2.9.9" stroke-linecap="round"/></svg>',
  corel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9.3"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="2.7" r="1.5" fill="currentColor" stroke="none"/><circle cx="21.3" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="21.3" r="1.5" fill="currentColor" stroke="none"/><circle cx="2.7" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>',
  vista: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M3.4 4.3h17.2L12 20.4z"/><path d="M8.1 9.1h7.8L12 15.6z"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.7" y="2.7" width="18.6" height="18.6" rx="4.2"/><path d="m6.6 16.4 3-8.6 3 8.6M7.8 13.6h3.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 16.4V11m0-2.9v.1" stroke-linecap="round"/></svg>'
};

/* ---------- theme ---------- */
function initTheme() {
  var btn = $("#themer");
  if (!btn) return;
  var set = function (t, animate, remember) {
    /* persist first and synchronously: a view transition runs its callback a
       frame later, and the visitor may navigate away before it does. */
    if (remember !== false) { try { localStorage.setItem("jc-design-theme", t); } catch (e) {} }
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    btn.setAttribute("aria-pressed", String(t === "dark"));
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "dark" ? "#0C0C0F" : "#FBFAF7");
    var go = function () { document.documentElement.setAttribute("data-theme", t); };
    if (animate && document.startViewTransition && !reduce.matches) document.startViewTransition(go);
    else go();
  };
  set(document.documentElement.getAttribute("data-theme") || "light", false, false);
  btn.addEventListener("click", function () {
    set(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });
  try {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", function (e) {
      var saved = null; try { saved = localStorage.getItem("jc-design-theme"); } catch (x) {}
      if (!saved) set(e.matches ? "dark" : "light", true);
    });
  } catch (e) {}
}

/* ---------- nav ---------- */
function initNav() {
  var burger = $("#burger"), links = $("#navlinks");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
    });
  }
  var ids = $$("#navlinks a[href^='#']").map(function (a) { return a.getAttribute("href").slice(1); });
  var secs = ids.map(function (i) { return document.getElementById(i); }).filter(Boolean);
  if (!secs.length || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      $$("#navlinks a").forEach(function (a) {
        a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id));
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(function (s) { io.observe(s); });
}

/* ---------- render: work ---------- */
var LAYOUT = { campaign: "lay-campaign", grid: "lay-grid", stack: "lay-stack", feature: "lay-feature", story: "rail", carousel: "car-track" };

function artCard(it, coll, idx) {
  var b = el("button", "art");
  b.type = "button";
  b.setAttribute("aria-label", "Open full size: " + it.alt);
  b.dataset.coll = coll.slug; b.dataset.idx = String(idx);
  b.innerHTML =
    '<img src="img/' + it.base + '-540.webp" width="' + it.w + '" height="' + it.h + '" loading="lazy" decoding="async" alt="' + esc(it.alt) + '">' +
    '<span class="fmt">' + esc(it.format) + '</span><span class="zoom" aria-hidden="true">' + I.expand + '</span>';
  return b;
}

function renderWork() {
  var host = $("#work-list"); if (!host || !window.WORK) return;
  window.WORK.forEach(function (c, ci) {
    var sec = el("article", "collection" + (ci % 2 ? " flip" : ""));
    sec.id = "work-" + c.slug;
    var head = el("div", "col-head");
    var info = el("div", "col-info rv");
    info.innerHTML =
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="col-tags"><span class="tag kind">' + esc(c.kind) + '</span>' +
      c.formats.map(function (f) { return '<span class="tag">' + esc(f) + '</span>'; }).join("") +
      '<span class="tag">' + c.items.length + ' designs</span></div>';
    var meta = el("div", "col-meta rv");
    meta.innerHTML =
      '<dl class="col-dl">' +
      '<div><dt>Visual direction</dt><dd>' + esc(c.direction) + '</dd></div>' +
      '<div><dt>Objective</dt><dd>' + esc(c.objective) + '</dd></div>' +
      '<div><dt>My contribution</dt><dd>' + esc(c.contribution) + '</dd></div>' +
      '</dl>';
    head.appendChild(info); head.appendChild(meta);
    sec.appendChild(head);

    var isCar = c.layout === "carousel";
    var wrapEl = isCar ? el("div", "carousel") : null;
    var box = el("div", (LAYOUT[c.layout] || "lay-grid") + " rv");
    c.items.forEach(function (it, i) { box.appendChild(artCard(it, c, i)); });

    if (isCar) {
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", c.title + " carousel slides");
      box.tabIndex = 0;
      wrapEl.appendChild(box);
      var nav = el("div", "car-nav");
      var prev = el("button", "car-btn", I.left); prev.type = "button"; prev.setAttribute("aria-label", "Previous slides");
      var next = el("button", "car-btn", I.arrow); next.type = "button"; next.setAttribute("aria-label", "Next slides");
      var count = el("span", "car-count", c.items.length + " slides \u00b7 2 carousels");
      nav.appendChild(prev); nav.appendChild(next); nav.appendChild(count);
      wrapEl.appendChild(nav);
      var step = function (d) { box.scrollBy({ left: d * Math.max(220, box.clientWidth * 0.62), behavior: reduce.matches ? "auto" : "smooth" }); };
      prev.addEventListener("click", function () { step(-1); });
      next.addEventListener("click", function () { step(1); });
      var sync = function () {
        prev.disabled = box.scrollLeft < 8;
        next.disabled = box.scrollLeft > box.scrollWidth - box.clientWidth - 8;
      };
      box.addEventListener("scroll", sync, { passive: true });
      box.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      });
      setTimeout(sync, 60); window.addEventListener("resize", sync);
      sec.appendChild(wrapEl);
    } else {
      sec.appendChild(box);
      if (c.layout === "story") {
        var hint = el("p", "rail-hint", I.swipe + "<span>Scroll the rail to see all " + c.items.length + " stories</span>");
        sec.appendChild(hint);
      }
    }
    host.appendChild(sec);
  });
}

/* ---------- render: profile ---------- */
function renderProfile() {
  var P = window.PROFILE; if (!P) return;
  var ab = $("#about-copy");
  if (ab) ab.innerHTML = P.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  var q = $("#philosophy"); if (q) q.textContent = "\u201C" + P.philosophy + "\u201D";

  var ex = $("#exp-list");
  if (ex) P.experience.forEach(function (x) {
    var d = el("article", "exp-item rv");
    d.innerHTML =
      '<div><h3>' + esc(x.role) + '</h3><div class="exp-org">' + esc(x.org) + '</div>' +
      '<div class="exp-when"><span class="sticker">' + esc(x.kind) + '</span><span>' + esc(x.place) + '</span><span>\u00b7</span><span>' + esc(x.dates) + '</span></div></div>' +
      '<div><p>' + esc(x.body) + '</p><div class="exp-tags">' +
      x.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div></div>';
    ex.appendChild(d);
  });

  var aw = $("#aw-grid"), aw2 = $("#aw-more");
  if (aw) P.awards.filter(function (a) { return a.primary; }).forEach(function (a, i) {
    var d = el("article", "aw rv"); d.style.setProperty("--i", i);
    d.innerHTML = '<span class="yr">' + esc(a.year) + '</span><div class="medal">' + esc(a.place) + '</div>' +
      '<h3>' + esc(a.title) + '</h3>' + (a.sub ? '<p class="sub">' + esc(a.sub) + '</p>' : "") +
      '<p class="org">' + esc(a.org) + '</p><span class="burst" aria-hidden="true">' + I.burst + '</span>';
    aw.appendChild(d);
  });
  if (aw2) P.awards.filter(function (a) { return !a.primary; }).forEach(function (a, i) {
    var d = el("article", "aw sm rv"); d.style.setProperty("--i", i);
    d.innerHTML = '<span class="yr">' + esc(a.year) + '</span><div class="medal">' + esc(a.place) + '</div>' +
      '<h3>' + esc(a.title) + '</h3><p class="org">' + esc(a.org) + '</p>';
    aw2.appendChild(d);
  });

  var sk = $("#skill-list");
  if (sk) P.skills.forEach(function (s, i) { var li = el("li", "chip rv", esc(s)); li.style.setProperty("--i", i % 5); sk.appendChild(li); });
  var tl = $("#tool-list");
  if (tl) P.tools.forEach(function (t, i) {
    var li = el("li", "tool rv", (TOOL[t.icon] || "") + "<span>" + esc(t.name) + "</span>");
    li.style.setProperty("--i", i % 3); tl.appendChild(li);
  });

  var pr = $("#proc-track");
  if (pr) P.process.forEach(function (s, i) {
    var d = el("div", "proc-step rv");
    d.style.setProperty("--i", i);
    d.innerHTML = '<i>' + (i + 1) + '</i><b>' + esc(s.step) + '</b><span>' + esc(s.note) + '</span>' +
      '<span class="proc-arrow" aria-hidden="true">' + I.arrow + '</span>';
    pr.appendChild(d);
  });

  var cl = $("#cta-links");
  if (cl) P.contact.links.forEach(function (l) {
    var a = el("a", null, '<b>' + esc(l.label) + '</b><span>' + esc(l.note) + '</span>');
    a.href = l.href; cl.appendChild(a);
  });
  var av = $("#avail-text"); if (av) av.textContent = P.contact.availability;
}

/* ---------- lightbox ---------- */
function initLightbox() {
  var lb = $("#lb"); if (!lb) return;
  var fig = $("#lb-img-wrap"), cap = $("#lb-cap"), dots = $("#lb-dots");
  var prev = $("#lb-prev"), next = $("#lb-next"), close = $("#lb-close");
  var cur = null, idx = 0, last = null;

  function paint() {
    var it = cur.items[idx];
    fig.innerHTML = '<img src="img/' + it.base + '-1080.webp" width="' + it.w + '" height="' + it.h + '" alt="' + esc(it.alt) + '" style="aspect-ratio:' + it.w + '/' + it.h + '">';
    cap.innerHTML = '<b>' + esc(cur.title) + '</b><span>' + esc(it.format) + '</span><span>' + esc(cur.kind) + '</span>' +
      '<span>' + (idx + 1) + ' / ' + cur.items.length + '</span>';
    dots.innerHTML = cur.items.map(function (_, i) { return '<i class="' + (i === idx ? "on" : "") + '"></i>'; }).join("");
    prev.disabled = next.disabled = cur.items.length < 2;
    lb.setAttribute("aria-label", cur.title + ", image " + (idx + 1) + " of " + cur.items.length);
  }
  function go(d) { if (cur.items.length < 2) return; idx = (idx + d + cur.items.length) % cur.items.length; paint(); }
  function open(slug, i, from) {
    cur = window.WORK.filter(function (c) { return c.slug === slug; })[0];
    if (!cur) return;
    idx = i; last = from;
    lb.classList.add("open"); lb.removeAttribute("aria-hidden");
    document.body.classList.add("lb-open");
    paint(); close.focus();
  }
  function shut() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lb-open");
    if (last) last.focus(); cur = null;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".art") : null;
    if (b) { e.preventDefault(); open(b.dataset.coll, +b.dataset.idx, b); }
  });
  close.addEventListener("click", shut);
  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === $("#lb-stage")) shut(); });
  document.addEventListener("keydown", function (e) {
    if (!cur) return;
    if (e.key === "Escape") { e.preventDefault(); shut(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key === "Tab") {
      var f = $$("button:not(:disabled)", lb);
      if (!f.length) return;
      var first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });
  var x0 = null, y0 = null;
  fig.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  fig.addEventListener("touchend", function (e) {
    if (x0 == null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
    x0 = y0 = null;
  }, { passive: true });
}

/* ---------- motion ---------- */
function initMotion() {
  var hero = $("#top");
  if (hero) { var showHero = function () { hero.classList.add("in"); };
    requestAnimationFrame(showHero); setTimeout(showHero, 350); }
  if (!("IntersectionObserver" in window)) { $$(".rv,.rv-mask").forEach(function (n) { n.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  $$(".rv,.rv-mask").forEach(function (n, i) {
    if (!n.style.getPropertyValue("--i")) n.style.setProperty("--i", i % 6);
    io.observe(n);
  });

  if (reduce.matches) return;

  /* scroll-linked parallax on decorative objects */
  var par = $$("[data-par]");
  var ticking = false;
  function frame() {
    var h = window.innerHeight;
    par.forEach(function (n) {
      var r = n.getBoundingClientRect();
      var p = (r.top + r.height / 2 - h / 2) / h;
      n.style.transform = "translate3d(0," + (p * parseFloat(n.dataset.par) * -38).toFixed(2) + "px,0)";
    });
    ticking = false;
  }
  if (par.length) {
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    frame();
  }

  /* cursor-responsive decoration (desktop pointers only) */
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    var mag = $$("[data-mag]");
    var tx = 0, ty = 0, running = false;
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth - .5); ty = (e.clientY / window.innerHeight - .5);
      if (!running) { running = true; requestAnimationFrame(function () {
        mag.forEach(function (n) {
          if (n.dataset.dragged) return;
          var k = parseFloat(n.dataset.mag);
          n.style.setProperty("--mx", (tx * k).toFixed(1) + "px");
          n.style.setProperty("--my", (ty * k).toFixed(1) + "px");
          n.style.translate = "var(--mx,0) var(--my,0)";
        });
        running = false;
      }); }
    }, { passive: true });
  }

  /* draggable ornaments */
  $$(".drag").forEach(function (n) {
    var sx = 0, sy = 0, ox = 0, oy = 0, on = false;
    n.addEventListener("pointerdown", function (e) {
      on = true; n.dataset.dragged = "1"; n.setPointerCapture(e.pointerId);
      sx = e.clientX; sy = e.clientY;
      var m = /translate3d\(([-\d.]+)px,\s*([-\d.]+)px/.exec(n.style.transform || "");
      ox = m ? +m[1] : 0; oy = m ? +m[2] : 0;
      n.style.translate = "0 0";
      n.style.transition = "none";
    });
    n.addEventListener("pointermove", function (e) {
      if (!on) return;
      n.style.transform = "translate3d(" + (ox + e.clientX - sx) + "px," + (oy + e.clientY - sy) + "px,0)";
    });
    var end = function () { on = false; n.style.transition = ""; };
    n.addEventListener("pointerup", end); n.addEventListener("pointercancel", end);
  });

  /* process step walk-through on scroll */
  var steps = $$("#proc-track .proc-step");
  if (steps.length) {
    var pio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("on", e.isIntersecting && e.intersectionRatio > .75); });
    }, { threshold: [0, .75, 1] });
    steps.forEach(function (s) { pio.observe(s); });
  }
}

/* ---------- hero headline split ---------- */
function splitHero() {
  $$("#top h1 .line").forEach(function (line, li) {
    var html = line.innerHTML;
    var parts = html.split(/(\s+)/);
    var n = 0;
    line.innerHTML = parts.map(function (p) {
      if (!p.trim()) return p;
      return '<span class="w" style="--i:' + (li * 3 + (n++)) + '">' + p + "</span>";
    }).join("");
  });
}

function boot() {
  $("#themer").innerHTML = I.sun + I.moon;
  $("#burger").innerHTML = I.menu;
  $$("[data-icon]").forEach(function (n) { n.innerHTML = I[n.dataset.icon] || ""; });
  splitHero();
  renderWork();
  renderProfile();
  initTheme();
  initNav();
  initLightbox();
  initMotion();
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
