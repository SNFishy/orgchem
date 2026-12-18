// OrgChem web: the app shell for the Zen look: light or dark mode, a sidebar on wide screens (with flyout menus of every
// subtopic), and the top-right actions (dark mode, reminders, profile).
(function () {
  "use strict";
  const OC = window.OC, $ = s => document.querySelector(s), html = document.documentElement;
  const MODE = "ocapp:mode", zen = () => document.body.classList.contains("oc-zen");
  const isLight = () => html.classList.contains("oc-light");
  const setMode = m => { localStorage.setItem(MODE, m); html.classList.toggle("oc-light", m === "light" && zen()); paintActs(); const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = m === "light" ? "#ece8ff" : "#120c24"; };
  OC.setMode = setMode; OC.mode = () => (isLight() ? "light" : "dark");

  const I = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
    learn: '<path d="M3 5.5c2.5-1 5.5-1 9 1.2 3.5-2.2 6.5-2.2 9-1.2V19c-2.5-1-5.5-1-9 1.2C8.5 18 5.5 18 3 19z"/><path d="M12 6.7v13.5"/>',
    practise: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    lookup: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2M11 8v6M8 11h6"/>',
    d3: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    explore: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    exams: '<path d="M7 3h7l4 4v14H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4M9.5 13l2 2 3.5-4"/>',
    progress: '<path d="M4 20h16M7 20v-6M12 20V9M17 20V5"/>',
    saved: '<path d="M7 3h10a1 1 0 0 1 1 1v17l-6-4-6 4V4a1 1 0 0 1 1-1z"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>'
  };
  const svg = (k, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  OC.icon = svg;

  // [label, icon, href, section name in the page header (for the active state), menu]
  const NAV = [["Home", "home", "#/00 Home", "⌬ OrgChem"], ["Learn", "learn", "#/Chapters", "Chapters", "Chapters"], ["Practise", "practise", "#/Trainers", "Trainers", "Trainers"],
    ["Look Up", "lookup", "#/Look Up", "Look Up", "Look Up"], ["3D", "d3", "#/3D Models", "3D", "3D"], ["Explore", "explore", "#/Explore", "Explore", "Explore"],
    ["Exams", "exams", "#/Exam Prep", "Exams", "Exams"], ["Progress", "progress", "#/Progress", "Progress", "Progress"], ["Saved", "saved", "#!bookmarks", "!bookmarks"]];

  const side = () => {
    if ($("#oc-side")) return;
    const el = document.createElement("aside"); el.id = "oc-side"; el.setAttribute("aria-label", "Sections");
    el.innerHTML = `<a class="oc-side-logo" href="#/00 Home" aria-label="OrgChem home"><svg viewBox="0 0 64 64" width="30" height="30"><polygon points="32,7 53.6,19.5 53.6,44.5 32,57 10.4,44.5 10.4,19.5" fill="none" stroke="#fff" stroke-width="5.5" stroke-linejoin="round"/><circle cx="32" cy="32" r="9.5" fill="none" stroke="#fff" stroke-width="4.5"/></svg></a>
      <nav>${NAV.map(([l, ic, h, sec, mm]) => `<a class="oc-side-i" href="${h}" data-sec="${sec}"${mm ? ` data-mm="${mm}" data-side="1"` : ""}>${svg(ic)}<span>${l}</span></a>`).join("")}</nav>
      <a class="oc-side-i oc-side-set" href="#!settings" data-sec="!settings">${svg("settings")}<span>Settings</span></a>`;
    document.body.append(el);
    el.querySelectorAll("[data-mm]").forEach(a => {
      a.addEventListener("mouseenter", () => { if (!matchMedia("(hover: hover)").matches || !OC.openMM) return; OC.keepMM(); clearTimeout(a._t); a._t = setTimeout(() => OC.openMM(a, a.dataset.mm, true), 140); });
      a.addEventListener("mouseleave", () => { clearTimeout(a._t); OC.closeMM && OC.closeMM(); });
      a.addEventListener("click", () => OC.closeMM && OC.closeMM());
    });
  };
  const paintSide = () => {
    const el = $("#oc-side"); if (!el) return;
    const site = $('#oc-page .callout[data-callout="site"] .callout-content p');
    const active = site ? ((site.querySelector("strong a") || {}).textContent || "").trim() : location.hash.replace(/^#/, "");
    el.querySelectorAll(".oc-side-i").forEach(a => a.classList.toggle("is-on", a.dataset.sec === active || (!site && location.hash === "#" + a.dataset.sec)));
  };

  // ---------- top-right actions inside the page header
  const initial = () => { const n = localStorage.getItem("ocapp:myname"); return n ? n.trim()[0].toUpperCase() : "⌬"; };
  const paintActs = async () => {
    document.querySelectorAll(".oc-acts").forEach(async box => {
      box.querySelector(".oc-act-mode").innerHTML = svg(isLight() ? "moon" : "sun", 20);
      box.querySelector(".oc-act-mode").title = isLight() ? "Dark mode" : "Light mode";
      box.querySelector(".oc-act-me").textContent = initial();
      const n = OC.dueCount ? await OC.dueCount() : 0; const b = box.querySelector(".oc-act-bell");
      b.classList.toggle("has-dot", n > 0); b.title = n ? `${n} card${n > 1 ? "s" : ""} due for review` : "Nothing due";
    });
  };
  const acts = () => {
    const site = $('#oc-page .callout[data-callout="site"] .callout-content p'); if (!site || site.querySelector(".oc-acts")) return;
    const box = document.createElement("span"); box.className = "oc-acts";
    box.innerHTML = `<button class="oc-act oc-act-mode" aria-label="Switch light or dark mode"></button><button class="oc-act oc-act-bell" aria-label="Reminders">${svg("bell", 20)}</button><button class="oc-act oc-act-me" aria-label="Your profile"></button>`;
    box.querySelector(".oc-act-mode").onclick = e => { e.preventDefault(); setMode(isLight() ? "dark" : "light"); };
    box.querySelector(".oc-act-bell").onclick = e => { e.preventDefault(); location.hash = OC.hrefFor("08 Study Tools/Spaced Review.md"); };
    box.querySelector(".oc-act-me").onclick = e => { e.preventDefault(); location.hash = "#!friends"; };
    site.append(box); paintActs();
  };

  const after = () => { if (!zen()) return; side(); paintSide(); acts(); };
  const orig = OC.chrome; OC.chrome = function () { const r = orig.apply(this, arguments); setTimeout(after, 0); return r; };
  window.addEventListener("hashchange", () => setTimeout(paintSide, 50));
  const mo = new MutationObserver(() => { if (mo.t) return; mo.t = setTimeout(() => { mo.t = 0; after(); }, 250); });
  const start = () => { const p = document.getElementById("oc-page"); if (p) mo.observe(p, { childList: true }); after(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  OC.paintActs = paintActs;
})();
