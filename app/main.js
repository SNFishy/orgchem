// OrgChem web: app shell, page routing, history and commands.
(function () {
  "use strict";
  const V = window.OCVault, Store = window.OCStore, R = window.OCRender;
  const HOME = "00 Home.md";
  const $ = s => document.querySelector(s);
  let navSeq = 0, comp = null, idx = 0;
  const OC = window.OC = {
    current: null, leaf: { history: { backHistory: [], forwardHistory: [] }, view: null },
    pages: {}, // app pages (settings) by name
  };

  // ---------- URLs: #/<note path without .md>[#heading] ; app pages: #!settings
  const toHash = (path, head) => "#/" + encodeURI(path.replace(/\.md$/, "")).replace(/#/g, "%23").replace(/\?/g, "%3F") + (head ? "#" + encodeURIComponent(head) : "");
  const fromHash = h => {
    if (!h || h === "#" || h === "#/" || /access_token=|error_description=|type=recovery/.test(h)) return { path: HOME };
    if (h.startsWith("#!")) return { app: h.slice(2) };
    if (!h.startsWith("#/")) return null;
    let rest = h.slice(2), head = "";
    const k = rest.indexOf("#"); if (k >= 0) { head = decodeURIComponent(rest.slice(k + 1)); rest = rest.slice(0, k); }
    let p; try { p = decodeURI(rest).replace(/%23/g, "#").replace(/%3F/g, "?"); } catch (e) { p = rest; }
    const r = V.set.has(p + ".md") ? p + ".md" : V.set.has(p) ? p : V.resolve(p, "");
    if (!r && (V.retired(p + ".md") || /^(Inorganic|Physical|Analytical|Biochemistry) Exams$/.test(p))) return { path: / (Exams|Exam Paper|Mark Scheme)$|\/Papers\//.test(p) ? "06 Exam Prep/Topic Papers.md" : "Chapters.md", head: "" }; // old bookmarks
    return { path: r || p + ".md", head, missing: !r };
  };
  OC.hrefFor = (path, head) => toHash(path, head);

  OC.openPath = (path, o) => {
    o = o || {};
    if (o.newTab) { window.open(location.pathname + toHash(path, o.head), "_blank", "noopener"); return; }
    go(toHash(path, o.head));
  };
  OC.openLink = (link, from, newTab) => {
    const [file, ...hs] = String(link).split("#");
    const head = hs.join("#");
    const p = file ? V.resolve(file, from) : (OC.current || HOME);
    if (!p) { new Notice(`“${file}” isn't in the vault.`); return; }
    if (!p.endsWith(".md")) { window.open(V.url(p), "_blank", "noopener"); return; }
    OC.openPath(p, { head, newTab });
  };
  const go = (hash, replace) => {
    saveScroll();
    if (replace) history.replaceState({ i: idx }, "", hash);
    else { idx++; history.pushState({ i: idx }, "", hash); }
    route();
  };
  window.addEventListener("popstate", e => { idx = (e.state && e.state.i) || 0; route(); });
  const syncHistory = () => { OC.leaf.history.backHistory = new Array(Math.max(0, idx)).fill({}); };

  // ---------- scroll memory
  const scrollKey = () => "ocapp:scroll:" + idx + ":" + location.hash;
  const saveScroll = () => { try { sessionStorage.setItem(scrollKey(), String(window.scrollY)); } catch (e) {} };
  const restoreScroll = head => {
    if (head) {
      const want = head.replace(/^\^/, "").toLowerCase();
      const h = [...document.querySelectorAll("#oc-page [data-heading]")].find(x => x.getAttribute("data-heading").toLowerCase() === want)
        || [...document.querySelectorAll("#oc-page h1,#oc-page h2,#oc-page h3,#oc-page h4")].find(x => x.textContent.trim().toLowerCase() === want);
      if (h) { h.scrollIntoView({ block: "start" }); h.classList.add("oc-flash"); setTimeout(() => h.classList.remove("oc-flash"), 1600); return; }
    }
    let y = 0; try { y = Number(sessionStorage.getItem(scrollKey()) || 0); } catch (e) {}
    window.scrollTo(0, y);
  };

  // ---------- commands Obsidian's tools call
  OC.command = id => {
    if (id === "app:go-back") { if (idx > 0) history.back(); else OC.openPath(HOME); return true; }
    if (id === "app:go-forward") { history.forward(); return true; }
    if (/obsidian-spaced-repetition:srs-review-flashcards-in-note/.test(id)) { window.OCReview && window.OCReview.open({ file: OC.current }); return true; }
    if (/obsidian-spaced-repetition:srs-review-flashcards/.test(id)) { window.OCReview && window.OCReview.open({}); return true; }
    if (/omnisearch|switcher|global-search/.test(id)) { OC.openLink("Search", ""); return true; }
    if (/app:reload/.test(id)) { location.reload(); return true; }
    console.info("command not available on the website:", id);
    return false;
  };

  // ---------- page rendering
  const setBodyClasses = () => {
    const b = document.body;
    b.classList.add("theme-dark", "oc-web", "is-readable-line-width", "show-inline-title");
  };
  const pageShell = (classes) => {
    const host = $("#oc-page");
    host.replaceChildren();
    const leaf = host.createDiv({ cls: "workspace-leaf mod-active" });
    const lc = leaf.createDiv({ cls: "workspace-leaf-content", attr: { "data-type": "markdown", "data-mode": "preview" } });
    const vc = lc.createDiv({ cls: "view-content" });
    const rv = vc.createDiv({ cls: "markdown-reading-view" });
    const pv = rv.createDiv({ cls: ["markdown-preview-view", "markdown-rendered", "node-insert-event", "is-readable-line-width", "allow-fold-headings", "allow-fold-lists", "show-indentation-guide", "show-properties", ...classes] });
    const sizer = pv.createDiv({ cls: "markdown-preview-sizer markdown-preview-section" });
    return { pv, sizer };
  };
  const remember = p => {
    const r = (Store.meta("recent") || []).filter(x => x !== p); r.unshift(p);
    Store.meta("recent", r.slice(0, 40));
  };
  const titleOf = p => p.split("/").pop().replace(/\.md$/, "");
  // ---------- getting ahead: each page's files are remembered, so next time they are all asked for at once instead of one
  // after another; and a page starts loading as soon as the pointer or a finger is on its link
  let lastPath = null, known = null;
  const DEPS = "ocapp:deps";
  const book = () => { if (!known) { try { known = JSON.parse(localStorage.getItem(DEPS)) || {}; } catch (e) { known = {}; } } return known; };
  const deps = p => book()[p] || [];
  const learn = (p, reads) => {
    const list = [...reads].filter(x => x !== p && (V.size[x] || 0) < 1.5e6).slice(0, 80), b = book();
    if (!list.length || (b[p] || []).join() === list.join()) return;
    delete b[p]; b[p] = list;
    for (const k of Object.keys(b).slice(0, -30)) delete b[k];
    try { localStorage.setItem(DEPS, JSON.stringify(b)); } catch (e) {}
  };
  const warm = async (p, all) => {
    if (!p || !p.endsWith(".md") || !V.set.has(p)) return;
    try { R.warmViews(R.viewsIn(await V.read(p))); } catch (e) { return; }
    if (all) V.prefetch(deps(p));
  };
  const linkPath = a => {
    if (a.classList.contains("oc-filelink")) return null;
    if (a.classList.contains("internal-link")) { const f = String(a.getAttribute("data-href") || a.getAttribute("href") || "").split("#")[0]; return f ? V.resolve(f, OC.current || "") : null; }
    const h = a.getAttribute("href") || ""; if (!h.startsWith("#/")) return null;
    const r = fromHash(h); return r && r.path;
  };
  let aim = null, aimT = 0;
  const ahead = (e, wait) => {
    const a = e.target.closest && e.target.closest("a,[data-l]"); if (!a || a === aim || !V.man) return;
    aim = a; clearTimeout(aimT);
    aimT = setTimeout(() => { try { warm(a.tagName === "A" && !a.dataset.l ? linkPath(a) : V.resolve(a.dataset.l, OC.current || ""), true); } catch (x) {} }, wait);
  };
  document.addEventListener("pointerover", e => { if (e.pointerType === "mouse") ahead(e, 50); }, { passive: true });
  document.addEventListener("pointerdown", e => { aim = null; ahead(e, 0); }, { passive: true });
  document.addEventListener("focusin", e => ahead(e, 80));
  // once the app is idle, get the main sections ready
  const warmSections = () => {
    const c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) return;
    const ps = [...new Set([...document.querySelectorAll("body > nav a[href^='#/'], body > aside > a[href^='#/'], body > aside > nav a[href^='#/']")].map(linkPath).filter(Boolean))].slice(0, 9);
    const next = () => { const p = ps.shift(); if (!p) return; const go = async () => { await warm(p, true); setTimeout(next, 150); }; window.requestIdleCallback ? requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 200); };
    setTimeout(next, 1500);
  };
  const route = async () => {
    const my = ++navSeq;
    if (window.OCSync) window.OCSync.lastNav = Date.now();
    syncHistory();
    if (comp) { try { comp.unload(); } catch (e) {} comp = null; }
    window.app.workspace.trigger("active-leaf-change");
    const r = fromHash(location.hash);
    document.body.classList.remove("oc-loading-page");
    if (r && r.app && OC.pages[r.app]) {
      OC.current = null;
      const { sizer } = pageShell(["oc-site", "oc-dash", "oc-apppage"]);
      document.title = "OrgChem · " + (OC.pages[r.app].title || r.app);
      comp = new R.Component();
      await OC.pages[r.app].render(sizer, comp);
      chrome();
      window.scrollTo(0, 0);
      return;
    }
    const target = r && !r.app ? r : { path: HOME };
    if (target.missing || !V.set.has(target.path)) {
      OC.current = null;
      const { sizer } = pageShell(["oc-site", "oc-wide"]);
      sizer.innerHTML = `<div class="oc-404"><h1>Page not found</h1><p>“${R.esc(titleOf(target.path))}” isn't in the vault.</p><p><a href="#/00 Home">Go to Home</a></p></div>`;
      chrome();
      return;
    }
    const path = target.path;
    OC.current = path;
    const slow = setTimeout(() => { if (my === navSeq) document.body.classList.add("oc-loading-page"); }, 120); // the loading bar is for pages that really take a while
    V.prefetch(deps(path));
    const reads = V.reads = new Set();
    let text;
    try { text = await V.read(path); }
    catch (e) {
      clearTimeout(slow);
      if (my !== navSeq) return;
      document.body.classList.remove("oc-loading-page");
      const { sizer } = pageShell(["oc-site", "oc-wide"]);
      sizer.innerHTML = `<div class="oc-404"><h1>Couldn't load this page</h1><p>${navigator.onLine ? "The page didn't download. Try again." : "You're offline and this page hasn't been saved for offline use yet."}</p><p><button class="oc-btn" onclick="location.reload()">Try again</button></p></div>`;
      chrome();
      return;
    }
    clearTimeout(slow);
    if (my !== navSeq) return;
    const fm = V.parseFM(text) || V.frontmatter(path) || {};
    const classes = [].concat(fm.cssclasses || fm.cssclass || []).filter(Boolean);
    const { pv, sizer } = pageShell(classes);
    OC.leaf.view = { file: V.tfile(path), containerEl: pv, contentEl: pv, getMode: () => "preview" };
    document.title = titleOf(path) === "00 Home" ? "OrgChem" : titleOf(path) + " · OrgChem";
    comp = new R.Component();
    const isCur = () => my === navSeq;
    const p = R.renderPage(text, path, sizer, comp, isCur);
    chrome();
    if (window.OCBounce && path !== lastPath) window.OCBounce.page(sizer);
    lastPath = path;
    // show the page as soon as the static part is in, then wait for its tools
    requestAnimationFrame(() => { if (isCur()) { document.body.classList.remove("oc-loading-page"); restoreScroll(target.head); } });
    remember(path);
    try { await p; } catch (e) { console.error(e); }
    if (!isCur()) return;
    setTimeout(() => { if (V.reads === reads) V.reads = null; learn(path, reads); }, 1500);
    document.body.classList.remove("oc-loading-page");
    if (target.head) restoreScroll(target.head);
    window.app.workspace.trigger("layout-change");
    window.app.workspace.trigger("file-open", V.tfile(path));
  };
  OC.rerender = () => { saveScroll(); route(); };

  // ---------- site chrome: the [!site] header gains app buttons; a bottom bar on phones
  const chrome = () => {
    const site = document.querySelector('#oc-page .callout[data-callout="site"] .callout-content p');
    if (site && !site.querySelector(".oc-appbtns")) {
      const box = document.createElement("span"); box.className = "oc-appbtns";
      box.innerHTML = `<a class="oc-iconbtn oc-searchbtn internal-link" data-href="Search" href="#/Search" title="Search" aria-label="Search"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></a><a class="oc-iconbtn" href="#!settings" title="Settings, sync and backups" aria-label="Settings"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.7l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.7v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg><i class="oc-syncdot"></i></a>`;
      site.append(box);
      // mark the active section for the phone bar
    }
    // phone bottom bar mirrors the active section
    const bar = $("#oc-tabbar");
    if (bar) {
      const active = site ? (site.querySelector("strong a") || {}).textContent : "";
      for (const a of bar.querySelectorAll("a")) a.classList.toggle("is-on", !!active && a.dataset.sec === active.trim());
      if (!site && location.hash === "#!settings") for (const a of bar.querySelectorAll("a")) a.classList.toggle("is-on", a.dataset.sec === "More");
    }
    window.OCSync && window.OCSync.paintDot && window.OCSync.paintDot();
  };
  OC.chrome = chrome;

  // ---------- links: internal links anywhere in the page go through the router
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button > 1) return;
    const a = e.target.closest && e.target.closest("a");
    if (!a) return;
    if (a.classList.contains("internal-link") && !a.classList.contains("oc-filelink")) {
      e.preventDefault();
      const from = OC.current || "";
      OC.openLink(a.getAttribute("data-href") || a.getAttribute("href"), from, e.ctrlKey || e.metaKey || e.button === 1);
      return;
    }
    const href = a.getAttribute("href") || "";
    if (href.startsWith("#/") || href.startsWith("#!")) { e.preventDefault(); if (e.ctrlKey || e.metaKey) window.open(href, "_blank"); else go(href); return; }
    if (a.classList.contains("tag")) { e.preventDefault(); return; }
    if (/^https?:/.test(href) && !a.target) { a.target = "_blank"; a.rel = "noopener"; }
  }, true);
  // keyboard: Alt+← / Alt+→ like Obsidian; "/" opens Search
  document.addEventListener("keydown", e => {
    if (e.altKey && e.key === "ArrowLeft") { e.preventDefault(); OC.command("app:go-back"); }
    if (e.altKey && e.key === "ArrowRight") { e.preventDefault(); OC.command("app:go-forward"); }
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "") && !(document.activeElement || {}).isContentEditable)) { e.preventDefault(); OC.openLink("Search", ""); }
  });

  // ---------- boot
  const splash = (msg, err) => { const s = $("#oc-splash-msg"); if (s) s.textContent = msg; if (err) document.body.classList.add("oc-boot-error"); };
  OC.boot = async () => {
    setBodyClasses();
    splash("Opening your progress…");
    await Store.init();
    splash("Loading the vault…");
    try { await V.load(); } catch (e) { splash("Couldn't reach the site. Check your connection and reload.", true); throw e; }
    window.app.isMobile = matchMedia("(max-width: 700px)").matches;
    if (!history.state) history.replaceState({ i: 0 }, "", location.hash || "#/00 Home");
    idx = (history.state && history.state.i) || 0;
    // the vault's Look and Feel settings
    try { new Function(await V.read("_Scripts/looks/apply.js"))(); window.__ocLooks = 1; window.ocLooksApply && window.ocLooksApply(); } catch (e) { console.warn(e); }
    // lift the splash screen once the first screenful is there; anything further down fills in behind it
    let shown = false;
    const show = () => { if (shown) return; shown = true; document.body.classList.add("oc-booted"); if (window.OCBounce) window.OCBounce.booted(); };
    R.onFirstScreen = () => requestAnimationFrame(show);
    const wait = setTimeout(show, 2500);
    await route();
    clearTimeout(wait); R.onFirstScreen = null; show();
    warmSections();
    window.OCSync && window.OCSync.start();
    // a daily backup of everything you've saved, on this device
    const lb = Store.meta("lastBackup") || 0;
    if (Date.now() - lb > 20 * 3600e3) setTimeout(() => Store.backup("daily").catch(() => {}), 4000);
  };
  OC.go = go;
})();
