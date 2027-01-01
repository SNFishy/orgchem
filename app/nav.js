// OrgChem web: app-style navigation.
//  - dropdown menus under every top tab listing all its subtopics
//  - pages marked oc-tabbed show their sections as tabs
//  - a phone "Topics" sheet with the same menus
(function () {
  "use strict";
  const OC = window.OC, V = window.OCVault, $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let FIELDS = null, MENUS = {};
  const fields = async () => { if (FIELDS && FIELDS.length) return FIELDS; try { FIELDS = JSON.parse(await V.read("_Data/fields.json")).fields || []; } catch (e) { return []; } return FIELDS; };
  const href = p => OC.hrefFor(p.endsWith(".md") ? p : p + ".md");
  const resolve = name => { const r = V.resolve ? V.resolve(name, "") : null; return r || (name + ".md"); };

  // ---------- menus from the hub pages' own cards and headings (read once, cached)
  const HUBS = { "Trainers": "Trainers", "Look Up": "Look Up", "3D": "3D Models", "Explore": "Explore", "Exams": "Exam Prep", "Progress": "Progress" };
  const parseHub = async name => {
    if (MENUS[name]) return MENUS[name];
    const p = resolve(name); let text = ""; try { text = await V.read(p); } catch (e) { return (MENUS[name] = []); }
    const groups = []; let cur = { name: "", items: [] };
    for (const line of text.split("\n")) {
      const h = /^##\s+(.+)/.exec(line); if (h) { if (cur.items.length) groups.push(cur); cur = { name: h[1].trim(), items: [] }; continue; }
      const m = /_Scripts\/cards", (\{.*\})\)/.exec(line);
      if (m) { try { for (const it of JSON.parse(m[1]).items || []) cur.items.push({ t: it[0], icon: it[1], d: it[2] || "" }); } catch (e) {} }
      const sub = /^> \*\*Overview\*\*(.*)/.exec(line);
      if (sub && !groups.length && !cur.items.length) { const links = [...sub[1].matchAll(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g)].map(x => ({ t: x[1], label: x[2] || x[1], icon: "", d: "" })); if (links.length) groups.push({ name: "Quick links", items: links }); }
    }
    if (cur.items.length) groups.push(cur);
    const seen = new Set(groups.filter(g => g.name !== "Quick links").flatMap(g => g.items.map(i => i.t)));
    const out = groups.map(g => g.name === "Quick links" ? { name: g.name, items: g.items.filter(i => !seen.has(i.t)) } : g).filter(g => g.items.length);
    if (!text) return out;
    return (MENUS[name] = out);
  };
  const chaptersMenu = async () => {
    const F = await fields(), f = F[0]; if (!f) return [];
    return [].concat(f.groups.map(([g, items]) => ({ name: g, items: items.map(([p, t]) => ({ p, t: t.replace(/^\d+ /, ""), icon: "", d: "" })) })),
      [{ name: "", items: [{ p: f.hub, t: "All chapters →", icon: "", d: "", more: 1 }] }]);
  };
  const menuHTML = async (sec) => {
    const groups = sec === "Chapters" ? await chaptersMenu() : await parseHub(HUBS[sec] || sec);
    if (!groups.length) return "";
    return groups.map(g => {
      return `<div class="oc-mm-g">${g.name ? `<h4>${esc(g.name)}</h4>` : ""}<div class="oc-mm-items">${g.items.map(it => `<a class="oc-mm-i${it.more ? " is-more" : ""}" href="${href(it.p || resolve(it.t))}">${it.icon ? `<i>${esc(it.icon)}</i>` : ""}<span><b>${esc(it.label || it.t)}</b>${it.d ? `<small>${esc(it.d)}</small>` : ""}</span></a>`).join("")}</div></div>`;
    }).join("");
  };

  // ---------- desktop dropdowns under the header tabs
  let mm = null, mmFor = null, hideT = 0;
  const closeMM = () => { if (mm) { mm.classList.remove("is-open"); mmFor && mmFor.classList.remove("is-open"); } mmFor = null; };
  const openMM = async (a, secArg, side) => { return; /* topics popup removed */
    const sec = secArg || a.textContent.trim(); if (!(sec in HUBS) && sec !== "Chapters") return;
    clearTimeout(hideT); if (mmFor === a && mm.classList.contains("is-open")) return;
    if (!mm) { mm = document.createElement("div"); mm.className = "oc-megamenu"; document.body.append(mm);
      mm.addEventListener("mouseenter", () => clearTimeout(hideT)); mm.addEventListener("mouseleave", () => { hideT = setTimeout(closeMM, 220); });
      mm.addEventListener("click", e => { if (e.target.closest("a")) closeMM(); }); }
    mmFor && mmFor.classList.remove("is-open"); mmFor = a; a.classList.add("is-open");
    mm.innerHTML = `<div class="oc-mm-in"><div class="oc-mm-load">Loading…</div></div>`;
    const r = a.getBoundingClientRect(), w = Math.min(760, innerWidth - 32); mm.style.width = w + "px";
    if (side) { mm.style.left = `${r.right + 14}px`; mm.style.top = `${Math.max(16, Math.min(r.top - 24, innerHeight - 560))}px`; }
    else { mm.style.top = `${r.bottom + 8}px`; mm.style.left = `${Math.max(16, Math.min(innerWidth - w - 16, r.left + r.width / 2 - w / 2))}px`; }
    mm.classList.add("is-open");
    const html = await menuHTML(sec); if (mmFor !== a) return;
    mm.innerHTML = `<div class="oc-mm-in"><div class="oc-mm-head"><b>${esc(sec === "Chapters" ? "Topics" : sec)}</b><a href="${href(resolve(HUBS[sec] || sec))}">Open ${esc(sec === "Chapters" ? "hub" : sec)} →</a></div>${html || "<p>Nothing here yet.</p>"}</div>`;
  };
  OC.openMM = openMM; OC.closeMM = () => { hideT = setTimeout(closeMM, 260); }; OC.keepMM = () => clearTimeout(hideT); OC.parseHub = name => parseHub(name); OC.fields = () => fields();
  const wireTabs = () => {
    const site = $('#oc-page .callout[data-callout="site"] .callout-content p'); if (!site || site.dataset.mm) return; site.dataset.mm = 1;
    const links = [...site.querySelectorAll("a.internal-link")].filter(a => !a.classList.contains("oc-searchbtn"));
    links.forEach((a, i) => {
      const sec = a.textContent.trim(); if (i === 0 || i === 1) return;
      if (!(sec in HUBS) && sec !== "Chapters") return;
      

    });
    const ab = site.querySelector(".oc-appbtns");
    if (false) { const b = document.createElement("button"); b.className = "oc-iconbtn oc-browsebtn"; b.title = "Browse all topics"; b.setAttribute("aria-label", "Browse all topics");
      b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>';
      b.onclick = e => { e.preventDefault(); topicsSheet(); }; ab.prepend(b); }
  };
  // ---------- tabbed pages: each ## section becomes a tab
  const tabify = () => {
    const page = $("#oc-page .markdown-preview-view.oc-tabbed .markdown-preview-sizer") || $("#oc-page .oc-tabbed .markdown-preview-sizer"); if (!page || page.dataset.tabbed) return;
    const kids = [...page.children]; const hs = kids.filter(k => k.querySelector && (k.matches("h2") || k.querySelector(":scope > h2")));
    if (hs.length < 2) return; page.dataset.tabbed = 1;
    const sections = []; let cur = null;
    for (const k of kids) {
      const h = k.matches("h2") ? k : k.querySelector(":scope > h2");
      if (h) { cur = { name: h.textContent.trim(), els: [k] }; sections.push(cur); continue; }
      if (cur) { if (k.querySelector && k.querySelector('.callout[data-callout="pagefoot"]')) { cur = null; continue; } cur.els.push(k); }
    }
    const bar = document.createElement("div"); bar.className = "oc-ptabs"; bar.setAttribute("role", "tablist");
    const show = i => { sections.forEach((s, j) => { s.els.forEach(e => e.classList.toggle("oc-ptab-hide", i !== j)); bar.children[j].classList.toggle("is-on", i === j); bar.children[j].setAttribute("aria-selected", i === j); });
      sessionStorage.setItem("oc-ptab:" + OC.current, i); };
    sections.forEach((s, i) => { s.els[0].classList.add("oc-ptab-first"); const b = document.createElement("button"); b.setAttribute("role", "tab"); b.textContent = s.name; b.onclick = () => { show(i); bar.scrollIntoView({ block: "nearest" }); }; bar.append(b); });
    sections[0].els[0].before(bar);
    show(+(sessionStorage.getItem("oc-ptab:" + OC.current) || 0) || 0);
  };

  // ---------- phone: Topics sheet from the bottom bar (long-press Chapters) and a centre Practise button
  const tabbar = () => {
    const bar = $("#oc-tabbar"); if (!bar || bar.dataset.zen) return; bar.dataset.zen = 1;
    const tr = bar.querySelector('a[data-sec="Trainers"]');
    if (tr) { tr.classList.add("oc-fab"); const lu = bar.querySelector('a[data-sec="Look Up"]'); const ch = bar.querySelector('a[data-sec="Chapters"]'); if (ch && ch.nextSibling !== tr) ch.after(tr); }
    const ch = bar.querySelector('a[data-sec="Chapters"]');
    if (ch) { let t = 0; ch.addEventListener("touchstart", () => { t = setTimeout(() => { t = -1; topicsSheet(); }, 450); }, { passive: true }); ch.addEventListener("touchend", e => { if (t === -1) e.preventDefault(); clearTimeout(t); }); ch.addEventListener("contextmenu", e => { e.preventDefault(); topicsSheet(); }); }
  };
  const topicsSheet = async (sec = "Chapters") => { return; /* removed */
    let sh = $(".oc-sheet"); if (sh) sh.remove(); sh = document.createElement("div"); sh.className = "oc-sheet oc-topics";
    const tabs = ["Chapters", "Trainers", "Look Up", "Exams", "Explore"];
    sh.innerHTML = `<div class="oc-sheet-in" role="dialog" aria-label="All topics"><div class="oc-sheet-h"><b>Browse</b><button class="oc-sheet-x" aria-label="Close">✕</button></div><div class="oc-ptabs">${tabs.map(t => `<button data-s="${t}" class="${t === sec ? "is-on" : ""}">${t === "Chapters" ? "Topics" : t}</button>`).join("")}</div><div class="oc-tsb oc-megamenu-like"></div></div>`;
    document.body.append(sh); requestAnimationFrame(() => sh.classList.add("is-open"));
    const close = () => { sh.classList.remove("is-open"); setTimeout(() => sh.remove(), 200); };
    sh.querySelector(".oc-sheet-x").onclick = close; sh.onclick = e => { if (e.target === sh) close(); };
    const fill = async s => { sh.querySelectorAll("[data-s]").forEach(b => b.classList.toggle("is-on", b.dataset.s === s)); const box = sh.querySelector(".oc-tsb"); box.innerHTML = "Loading…"; box.innerHTML = await menuHTML(s);
      box.querySelectorAll("a").forEach(a => a.addEventListener("click", close)); };
    sh.querySelectorAll("[data-s]").forEach(b => b.onclick = () => fill(b.dataset.s)); fill(sec);
  };
  OC.topicsSheet = topicsSheet;

  // ---------- hooks
  const after = () => { wireTabs(); tabify(); tabbar(); closeMM(); };
  const orig = OC.chrome; OC.chrome = function () { const r = orig.apply(this, arguments); setTimeout(after, 0); return r; };
  const mo = new MutationObserver(() => { if (mo.t) return; mo.t = setTimeout(() => { mo.t = 0; wireTabs(); tabify(); }, 200); });
  const boot = () => { const p = $("#oc-page"); if (p) mo.observe(p, { childList: true, subtree: true }); tabbar(); };
  if ($("#oc-page")) boot(); else document.addEventListener("DOMContentLoaded", boot);
  addEventListener("keydown", e => { if (e.key === "Escape") closeMM(); });
  addEventListener("scroll", () => closeMM(), { passive: true });
})();
