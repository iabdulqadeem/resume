/* ==========================================================================
   Qadeem Arif: portfolio
   1) Edit your contact details in CONFIG below. Everything on the page that
      links to them updates automatically.
   ========================================================================== */
const CONFIG = {
  email:    "your.email@example.com",                    // EDIT
  linkedin: "https://www.linkedin.com/in/your-username", // EDIT
  github:   "https://github.com/your-username",          // EDIT
  cv:       "assets/Qadeem-Arif-CV.pdf",                 // path to your CV file
};

(function () {
  "use strict";

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Contact details from CONFIG ---------- */
  const shorten = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const hrefs = {
    email: "mailto:" + CONFIG.email,
    linkedin: CONFIG.linkedin,
    github: CONFIG.github,
    cv: CONFIG.cv,
  };
  $$("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    if (!hrefs[key]) return;
    // The big contact button and the email row get a pre-filled subject line
    const withSubject = key === "email" && (a.classList.contains("btn") || a.closest(".contact-list"));
    a.setAttribute("href", withSubject ? hrefs.email + "?subject=Hello%20Qadeem" : hrefs[key]);
  });
  const labels = { email: CONFIG.email, linkedin: shorten(CONFIG.linkedin), github: shorten(CONFIG.github) };
  $$("[data-text]").forEach((el) => { if (labels[el.dataset.text]) el.textContent = labels[el.dataset.text]; });

  // Friendly reminder in the browser console if placeholders are still in place
  const placeholders = Object.entries(CONFIG).filter(([, v]) => /your-username|your\.email@example\.com/.test(v)).map(([k]) => k);
  if (placeholders.length) console.info("[Portfolio] Still using placeholder values for: " + placeholders.join(", ") + ". Update CONFIG in script.js.");

  /* ---------- Theme toggle ---------- */
  const themeBtn = $("#theme-toggle");
  const syncThemeLabel = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  syncThemeLabel();
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable, theme still switches */ }
    syncThemeLabel();
  });

  /* ---------- Mobile navigation ---------- */
  const header = $("#site-header");
  const navToggle = $("#nav-toggle");
  const setNav = (open) => {
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  navToggle.addEventListener("click", () => setNav(!header.classList.contains("nav-open")));
  $$("#primary-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  window.matchMedia("(min-width: 901px)").addEventListener("change", () => setNav(false));

  /* ---------- Scroll: header border, active link, back-to-top ---------- */
  const navLinks = $$("#primary-nav [data-nav]");
  const navSections = navLinks.map((a) => document.getElementById(a.dataset.nav));
  const toTop = $("#back-to-top");
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 8);
    toTop.hidden = y < 700;

    // Active section = the last navigable section whose top has passed the header.
    // Sections without a nav link (Approach, Education) keep the previous link active.
    const line = header.offsetHeight + window.innerHeight * 0.25;
    let current = navSections[0];
    navSections.forEach((s) => { if (s && s.getBoundingClientRect().top <= line) current = s; });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = navSections[navSections.length - 1];
    navLinks.forEach((a) => {
      const on = document.getElementById(a.dataset.nav) === current;
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Fade-in on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Expand / collapse (experience + projects) ---------- */
  $$(".toggle").forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const label = $("span", btn);
    const isProject = !!btn.closest(".project");
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      panel.dataset.open = String(open);
      label.textContent = open ? "Hide details" : (isProject ? "View details" : "Show details");
    });
  });

  /* ---------- Project cards: soft light that follows the pointer ---------- */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    $$(".project").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- Footer year ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
