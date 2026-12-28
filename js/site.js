import { PROJECTS, CLIENTS } from "./data.js";

const q = (s, r = document) => r.querySelector(s);
const qa = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Claude-hosted artifact pages block third-party iframes, so the player degrades
   to the full cover frame plus a direct link there. Everywhere else it embeds. */
const CAN_EMBED = !/(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(
  location.hostname
);

const img = (id, alt, sizes, eager = false) => `
  <img src="img/${id}-420.webp"
       srcset="img/${id}-420.webp 420w, img/${id}-720.webp 720w"
       sizes="${sizes}"
       width="720" height="1280"
       alt="${alt}"
       loading="${eager ? "eager" : "lazy"}"
       decoding="async"${eager ? ' fetchpriority="high"' : ""}>`;

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- hero frame strip ---------- */

function buildStrip() {
  const track = q("#strip-track");
  if (!track) return;
  const frames = [...PROJECTS, ...PROJECTS]
    .map(
      (p, i) =>
        `<figure aria-hidden="${i >= PROJECTS.length}">${img(
          p.id,
          i >= PROJECTS.length ? "" : `Frame from ${esc(p.title)} for ${esc(p.client)}`,
          "(max-width: 700px) 120px, 182px",
          i < 6
        )}</figure>`
    )
    .join("");
  track.innerHTML = frames;
}

/* ---------- work grid ---------- */

const RHYTHM = ["", "drop", "", "drop"];

function renderGrid() {
  const grid = q("#work-grid");
  const list = PROJECTS;

  grid.innerHTML = list
    .map((p, i) => {
      const r = RHYTHM[i % RHYTHM.length];
      return `
      <figure class="card" data-rhythm="${r}" data-anim style="transition-delay:${Math.min(i, 5) * 60}ms">
        <button class="card-link" type="button" data-open="${p.id}"
                aria-label="Play ${esc(p.title)} for ${esc(p.client)}">
          <span class="frame">
            ${img(p.id, `Cover frame from ${esc(p.title)} for ${esc(p.client)}`,
              "(max-width: 759px) 46vw, (max-width: 1179px) 31vw, 23vw")}
            <span class="play" aria-hidden="true"><svg viewBox="0 0 12 14" fill="currentColor"><path d="M0 0l12 7-12 7z"/></svg></span>
          </span>
          <span class="card-meta">
            <span class="top"><span class="cat">${esc(p.categoryLabel)}</span></span>
            <h3>${esc(p.title)}</h3>
            <span class="client">${esc(p.client)}</span>
            <span class="contrib">${esc(p.contribution)}</span>
          </span>
        </button>
      </figure>`;
    })
    .join("");

  observeAnims(grid);
}

/* ---------- client roster ---------- */

function buildRoster() {
  q("#roster").innerHTML = CLIENTS.map(
    (c) => `
    <li data-anim>
      <a href="https://www.instagram.com/${c.handle}/reels/" target="_blank" rel="noopener noreferrer">
        <span class="name">${esc(c.name)}</span>
        <span class="handle">@${esc(c.handle)}</span>
      </a>
    </li>`
  ).join("");
}

/* ---------- lightbox ---------- */

const lb = {
  el: null,
  order: [],
  i: 0,
  lastFocus: null,

  open(id) {
    this.order = qa("[data-open]").map((b) => b.dataset.open);
    this.i = Math.max(0, this.order.indexOf(id));
    this.lastFocus = document.activeElement;
    this.el.hidden = false;
    document.body.style.overflow = "hidden";
    this.render();
    q(".lb-close", this.el).focus();
    document.addEventListener("keydown", this.onKey);
  },

  close() {
    this.el.hidden = true;
    q("#lb-stage").innerHTML = "";
    document.body.style.overflow = "";
    document.removeEventListener("keydown", this.onKey);
    this.lastFocus?.focus();
  },

  step(d) {
    this.i = (this.i + d + this.order.length) % this.order.length;
    this.render();
  },

  render() {
    const p = PROJECTS.find((x) => x.id === this.order[this.i]);
    if (!p) return;
    const url = `https://www.instagram.com/reel/${p.id}/`;

    const stage = q("#lb-stage");
    stage.dataset.mode = CAN_EMBED ? "embed" : "poster";
    stage.innerHTML = CAN_EMBED
      ? `<iframe src="${url}embed/" title="${esc(p.title)} — Instagram player"
                 loading="lazy" allowfullscreen scrolling="no"
                 allow="encrypted-media; picture-in-picture; fullscreen"></iframe>`
      : `${img(p.id, `Cover frame from ${esc(p.title)}`, "420px")}`;

    q("#lb-body").innerHTML = `
      <p class="top">${esc(p.categoryLabel)} · ${esc(p.client)}</p>
      <h3 id="lb-title">${esc(p.title)}</h3>
      <p class="client">Published by @${esc(p.account)}</p>
      <p class="blurb">${esc(p.blurb)}</p>
      <dl>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Contribution</dt><dd>${esc(p.contribution)}</dd></div>
        <div><dt>Format</dt><dd>Vertical 9:16</dd></div>
      </dl>
      <div class="lb-actions">
        <a class="btn btn-primary" href="${url}" target="_blank" rel="noopener noreferrer">
          ${CAN_EMBED ? "Open on Instagram" : "Watch on Instagram"}
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10l6-6M5 4h5v5"/></svg>
        </a>
        <div class="lb-nav">
          <button type="button" data-step="-1" aria-label="Previous project"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 2L4 7l5 5"/></svg></button>
          <button type="button" data-step="1" aria-label="Next project"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 2l5 5-5 5"/></svg></button>
        </div>
      </div>`;
  },

  onKey(e) {
    if (e.key === "Escape") lb.close();
    if (e.key === "ArrowRight") lb.step(1);
    if (e.key === "ArrowLeft") lb.step(-1);
    if (e.key === "Tab") {
      const f = qa("a[href], button", lb.el).filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
};

function wireLightbox() {
  lb.el = q("#lightbox");
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) { lb.open(open.dataset.open); return; }
    if (e.target.closest(".lb-close")) { lb.close(); return; }
    const step = e.target.closest("[data-step]");
    if (step) { lb.step(Number(step.dataset.step)); return; }
    if (e.target === lb.el) lb.close();
  });
}

/* ---------- scroll motion ---------- */

let io;
function observeAnims(root = document) {
  if (reduced) { qa("[data-anim], .mask", root).forEach((n) => n.classList.add("in")); return; }
  io ||= new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
  );
  qa("[data-anim], .mask, .step", root).forEach((n) => io.observe(n));
}

function wireScroll() {
  const nav = q(".nav");
  const bar = q("#progress");
  const links = qa(".nav-links a");
  const sections = links
    .map((a) => q(a.getAttribute("href")))
    .filter(Boolean);

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.dataset.stuck = y > 24;

      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${h > 0 ? Math.min(100, (y / h) * 100) : 0}%`;

      let active = -1;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.38) active = i; });
      links.forEach((a, i) => a.setAttribute("aria-current", String(i === active)));

      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  onScroll();
}

/* parallax on the about portrait column — subtle, desktop only, rAF-driven */
function wireParallax() {
  if (reduced) return;
  const nodes = qa("[data-parallax]");
  if (!nodes.length || window.innerWidth < 900) return;
  let ticking = false;
  const run = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const vh = window.innerHeight;
      for (const n of nodes) {
        const r = n.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        n.style.transform = `translate3d(0, ${(p * Number(n.dataset.parallax)).toFixed(2)}px, 0)`;
      }
      ticking = false;
    });
  };
  addEventListener("scroll", run, { passive: true });
  run();
}

/* cursor-aware tilt on project frames, pointer devices only */
function wireCursor() {
  if (reduced || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.addEventListener("pointermove", (e) => {
    const frame = e.target.closest?.(".frame");
    if (!frame) return;
    const r = frame.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.setProperty("--mx", `${(x * 8).toFixed(2)}px`);
    frame.style.setProperty("--my", `${(y * 8).toFixed(2)}px`);
  }, { passive: true });
}

/* A #section link opened directly jumps before the display webfont has reflowed the
   page, landing short of the target. Re-aim once the fonts have settled. */
function wireHashLanding() {
  if (!location.hash) return;
  const land = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
  };
  const fonts = document.fonts?.ready ?? Promise.resolve();
  fonts.then(() => requestAnimationFrame(() => setTimeout(land, 80)));
}

/* ---------- boot ---------- */

document.documentElement.classList.remove("no-js");
buildStrip();
renderGrid();
buildRoster();
wireLightbox();
wireScroll();
wireParallax();
wireCursor();
observeAnims();
wireHashLanding();
q("#year").textContent = new Date().getFullYear();
