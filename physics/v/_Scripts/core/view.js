// Shared helpers for every Physics vault widget.  if (!window.PX) await dv.view("_Scripts/core")
// Data lives in _Data/*.json. Your own progress files (results, activity, ticks, todo, settings, mistakes)
// are never overwritten by a rebuild.
(() => {
  if (window.PX && window.PX.v === 10) return;
  const ad = () => app.vault.adapter;
  const cache = {};
  const PX = { v: 10, dirty: 0, saveErr: null };
  PX.esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Your own files (progress, ticks, to-dos, focus log, working...) live in "_My Data", a folder that is never part of a
  // download, so no update can overwrite them. Older vaults kept them in "_Data": they are copied across once, on first use.
  const MINE = /^_Data\/(results|ticks|mistakes|settings|specrag|activity|todo|focus|working|mocks|plan)\.json$/, mine = p => p.replace(/^_Data\//, "_My Data/");
  let mig = null;
  const ensure = () => mig || (mig = (async () => { try { if (!(await ad().exists("_My Data"))) await ad().mkdir("_My Data");
    for (const f of ["results", "ticks", "mistakes", "settings", "specrag", "activity", "todo", "focus", "working", "mocks", "plan"]) { const o = `_Data/${f}.json`, n = `_My Data/${f}.json`; if (await ad().exists(n)) continue; if (!(await ad().exists(o))) continue; const s = await ad().read(o); if (s && s.length > 2) await ad().write(n, s); } } catch (e) { console.warn("PX migrate", e); } })());
  PX.rj = async (p, d) => { try { if (MINE.test(p)) { await ensure(); const q = mine(p); if (await ad().exists(q)) p = q; } if (await ad().exists(p)) return JSON.parse(await ad().read(p)); } catch (e) { console.warn("PX read", p, e); } return d; };
  let warned = 0;
  PX.wj = async (p, o) => { const own = MINE.test(p);
    try { if (own) { await ensure(); p = mine(p); if (!(await ad().exists("_My Data"))) await ad().mkdir("_My Data"); } else if (!(await ad().exists("_Data"))) await ad().mkdir("_Data");
      const s = JSON.stringify(o);
      try { await ad().write(p, s); } catch (e1) { await new Promise(r => setTimeout(r, 150)); await ad().write(p, s); }
      PX.saveErr = null; PX.lastSave = Date.now();
    } catch (e) { PX.saveErr = String(e && e.message || e); console.error("PX save", p, e); if (Date.now() - warned > 60000) { warned = Date.now(); try { new Notice("⚠ Could not save your progress (" + p + "): " + PX.saveErr, 10000); } catch (e2) {} } throw e; }
    if (own) { PX.dirty = Date.now(); try { const l = app.workspace.activeLeaf; if (l) l.pxSeen = PX.dirty; } catch (e) {} } };
  // one writer at a time: two answers in quick succession can never overwrite each other
  let chain = Promise.resolve();
  PX.lock = fn => { const r = chain.then(fn, fn); chain = r.catch(() => {}); return r; };
  // static data (built by the builder) cached per session, re-read when the file changes
  PX.data = async name => {
    const p = `_Data/${name}.json`;
    let st = null; try { st = await ad().stat(p); } catch (e) {}
    const m = st ? st.mtime : 0;
    if (cache[name] && cache[name].m === m) return cache[name].d;
    const d = await PX.rj(p, name === "modules" ? [] : []);
    cache[name] = { m, d }; return d;
  };
  PX.mods = async () => await PX.data("modules");
  PX.mod = async id => (await PX.mods()).find(m => m.id === id);
  PX.open = (path, newLeaf) => app.workspace.openLinkText(path, "", !!newLeaf);
  PX.today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  PX.dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  PX.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  PX.pct = (a, b) => b ? Math.round(100 * a / b) : 0;

  // ---------- results: one record per item  key = kind:id   kind = def|eqn|sym|der|card|q|tf|gap|why
  PX.results = async () => await PX.rj("_Data/results.json", {});
  PX.record = (key, score, meta) => PX.lock(async () => {
    const R = await PX.results(); const r = R[key] = R[key] || { n: 0, ok: 0, st: 0 };
    r.n++; r.ok += score; r.s = score; r.last = Date.now(); r.st = score >= 1 ? (r.st || 0) + 1 : 0;
    // simple Leitner box for spacing: 0..5
    r.box = score >= 1 ? Math.min(5, (r.box || 0) + 1) : 0;
    if (meta) { r.m = meta.m; r.l = meta.l; }
    await PX.wj("_Data/results.json", R);
    if (score < 1 && meta && meta.q) await PX.addMistake(key, meta);
    if (score >= 1) await PX.clearMistake(key, true);
    return r;
  });
  PX.fix = (key, score) => PX.lock(async () => { const R = await PX.results(); const r = R[key]; if (!r) return; r.ok += score - (r.s || 0); r.s = score; r.st = score >= 1 ? Math.max(1, r.st || 0) : 0; r.box = score >= 1 ? Math.max(1, r.box || 0) : 0; await PX.wj("_Data/results.json", R); if (score >= 1) await PX.clearMistake(key, false); });
  const DUE = [0, 1, 3, 7, 16, 35].map(d => d * 864e5);
  PX.due = r => !r || Date.now() - (r.last || 0) >= DUE[r.box || 0];
  PX.learnt = r => !!r && r.s >= 1 && (r.st >= 2 || r.ok >= 2 || r.manual);
  PX.markKnown = (key, on, meta) => PX.lock(async () => { const R = await PX.results(); const r = R[key] = R[key] || { n: 0, ok: 0, st: 0 }; if (on) { r.manual = 1; r.s = 1; r.st = Math.max(2, r.st || 0); r.box = Math.max(3, r.box || 0); r.last = Date.now(); } else { delete r.manual; r.st = 0; r.s = 0; r.box = 0; } if (meta) { r.m = meta.m; r.l = meta.l; } await PX.wj("_Data/results.json", R); });

  // ---------- mistakes (Redo Mistakes trainer)
  PX.addMistake = async (key, meta) => { const M = await PX.rj("_Data/mistakes.json", {}); M[key] = Object.assign(M[key] || { n: 0 }, { t: Date.now(), m: meta.m, l: meta.l, q: meta.q, a: meta.a, tr: meta.tr }); M[key].n++; await PX.wj("_Data/mistakes.json", M); };
  PX.clearMistake = async (key, onlyIfRedo) => { const M = await PX.rj("_Data/mistakes.json", {}); if (!M[key]) return; if (onlyIfRedo) { M[key].fixed = (M[key].fixed || 0) + 1; if (M[key].fixed < 2) { await PX.wj("_Data/mistakes.json", M); return; } } delete M[key]; await PX.wj("_Data/mistakes.json", M); };

  // ---------- activity log + XP
  PX.XP = { right: 10, half: 5, wrong: 2, card: 3, read: 20, sheet: 40, paper: 100, todo: 15, focusMin: 2, daily: 50, lecture: 30 };
  PX.log = e => PX.lock(async () => { const A = await PX.rj("_Data/activity.json", []); e.t = e.t || Date.now(); A.push(e); await PX.wj("_Data/activity.json", A.slice(-60000)); });
  PX.answer = async (tr, key, score, meta) => {
    const r = await PX.record(key, score, meta);
    const xp = score >= 1 ? PX.XP.right : score > 0 ? PX.XP.half : PX.XP.wrong;
    await PX.log({ k: tr, m: meta && meta.m, l: meta && meta.l, s: score, xp });
    PX.toastXP(xp); return r;
  };
  PX.toastXP = xp => { try { const d = document.body.createDiv({ cls: "px-xp-toast", text: `+${xp} XP` }); setTimeout(() => d.remove(), 1300); } catch (e) {} };
  PX.LEVELS = ["Photon", "Neutrino", "Electron", "Proton", "Nucleus", "Atom", "Molecule", "Crystal", "Asteroid", "Moon", "Planet", "Gas Giant", "Star", "Red Giant", "Neutron Star", "Black Hole", "Galaxy", "Cluster", "Supercluster", "Universe"];
  PX.levelOf = xp => { let L = 0; while (xp >= 60 * (L + 1) * (L + 2)) L++; const lo = 60 * L * (L + 1), hi = 60 * (L + 1) * (L + 2); return { L, title: PX.LEVELS[Math.min(PX.LEVELS.length - 1, Math.floor(L / 2))], into: xp - lo, need: hi - lo, next: hi - xp }; };
  PX.ticks = async () => await PX.rj("_Data/ticks.json", {});
  PX.tick = (k, v) => PX.lock(async () => { const T = await PX.ticks(); const was = T[k]; if (v === null || v === false) delete T[k]; else T[k] = v === undefined ? Date.now() : v; await PX.wj("_Data/ticks.json", T); return was; });
  PX.settings = async () => Object.assign({ exams: {}, daily: 40, dailyMin: 60, name: "" }, await PX.rj("_Data/settings.json", {}));
  PX.saveSettings = async s => PX.wj("_Data/settings.json", s);

  // full stats used by Home, Progress, module hubs  (cheap: a few JSON reads)
  PX.stats = async () => {
    const [mods, defs, eqns, ders, qs, tfs, cards, R, A, T, F] = await Promise.all([PX.mods(), PX.data("defs"), PX.data("eqns"), PX.data("derivs"), PX.data("qbank"), PX.data("tf"), PX.data("cards"), PX.results(), PX.rj("_Data/activity.json", []), PX.ticks(), PX.rj("_Data/focus.json", [])]);
    const S = { mods: {}, R, A, T, F };
    const blank = () => ({ defs: 0, defsL: 0, eqns: 0, eqnsL: 0, ders: 0, dersL: 0, qs: 0, qsD: 0, qsF: 0, tf: 0, tfL: 0, cards: 0, cardsL: 0, lec: 0, lecR: 0, sheets: 0, sheetsD: 0, papers: 0, papersD: 0, lecs: {} });
    for (const m of mods) {
      const s = S.mods[m.id] = blank();
      for (const l of m.lectures) { s.lecs[l.n] = { defs: 0, defsL: 0, eqns: 0, eqnsL: 0, ders: 0, dersL: 0, qs: 0, qsD: 0, cards: 0, cardsL: 0, read: !!T[`read:${m.id}:${l.n}`] }; if (l.status !== "waiting") { s.lec++; if (T[`read:${m.id}:${l.n}`]) s.lecR++; } }
      for (const sh of m.sheets || []) { if (sh.status === "waiting") continue; s.sheets++; if (T[`sheet:${sh.id}:r1`]) s.sheetsD++; }
      for (const p of m.papers || []) { s.papers++; if (T[`paper:${p.id}:r1`]) s.papersD++; }
    }
    const add = (arr, kind, f, fl) => { for (const x of arr) { const s = S.mods[x.m]; if (!s) continue; const L = s.lecs[x.l] || (s.lecs[x.l] = { defs: 0, defsL: 0, eqns: 0, eqnsL: 0, ders: 0, dersL: 0, qs: 0, qsD: 0, cards: 0, cardsL: 0 }); s[f]++; L[f] = (L[f] || 0) + 1; const r = R[`${kind}:${x.id}`]; if (fl === "qsD" ? !!r : PX.learnt(r)) { s[fl]++; L[fl] = (L[fl] || 0) + 1; } if (fl === "qsD" && r && r.s >= 1) s.qsF++; } };
    add(defs, "def", "defs", "defsL"); add(eqns, "eqn", "eqns", "eqnsL"); add(ders, "der", "ders", "dersL"); add(qs, "q", "qs", "qsD"); add(tfs, "tf", "tf", "tfL"); add(cards, "card", "cards", "cardsL");
    // module completion = weighted mix
    for (const id in S.mods) { const s = S.mods[id]; const parts = [[s.lecR, s.lec, 2], [s.defsL, s.defs, 2], [s.eqnsL, s.eqns, 1.5], [s.dersL, s.ders, 1], [s.qsD, s.qs, 2], [s.cardsL, s.cards, 1], [s.sheetsD, s.sheets, 2], [s.papersD, s.papers, 1.5]].filter(p => p[1]); const w = parts.reduce((a, p) => a + p[2], 0); s.pct = w ? Math.round(100 * parts.reduce((a, p) => a + p[2] * p[0] / p[1], 0) / w) : 0; }
    S.xp = A.reduce((a, e) => a + (e.xp || 0), 0);
    S.level = PX.levelOf(S.xp);
    const days = new Set(A.map(e => PX.dayKey(e.t))); S.days = days;
    let st = 0; const d = new Date(); if (!days.has(PX.dayKey(d))) d.setDate(d.getDate() - 1); while (days.has(PX.dayKey(d))) { st++; d.setDate(d.getDate() - 1); } S.streak = st;
    const t0 = new Date(); t0.setHours(0, 0, 0, 0); S.todayA = A.filter(e => e.t >= t0.getTime()); S.todayXP = S.todayA.reduce((a, e) => a + (e.xp || 0), 0); S.todayN = S.todayA.filter(e => e.s != null).length;
    S.answered = A.filter(e => e.s != null).length; S.correct = A.filter(e => e.s >= 1).length;
    S.focusMin = F.reduce((a, x) => a + (x.min || 0), 0);
    const tot = k => Object.values(S.mods).reduce((a, s) => a + (s[k] || 0), 0);
    S.tot = {}; for (const k of ["defs", "defsL", "eqns", "eqnsL", "ders", "dersL", "qs", "qsD", "qsF", "tf", "tfL", "cards", "cardsL", "lec", "lecR", "sheets", "sheetsD", "papers", "papersD"]) S.tot[k] = tot(k);
    return S;
  };
  // ring svg
  PX.ring = (pct, size = 120, color = "var(--px-acc, #f5c542)", label = "") => { const r = size / 2 - 9, c = 2 * Math.PI * r; return `<svg class="px-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="rgba(255,255,255,.08)" stroke-width="9" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(100, pct) / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" class="px-ring-t">${pct}%</text>${label ? `<text x="50%" y="${size / 2 + 20}" text-anchor="middle" class="px-ring-l">${label}</text>` : ""}</svg>`; };
  PX.bar = (a, b, color) => `<span class="px-bar"><i style="width:${PX.pct(a, b)}%;${color ? `background:${color}` : ""}"></i></span>`;
  PX.link = (el) => el.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); PX.open(a.dataset.l, e.ctrlKey || e.metaKey); });
  // normalise typed answers
  PX.norm = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/([iy])z(e|ation|ing|ed)/g, "$1s$2").replace(/[^a-z0-9]+/g, " ").trim();
  PX.lev = (a, b) => { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
  PX.termScore = (ans, term) => {
    const a = PX.norm(ans); if (!a) return 0;
    const forms = new Set([term, term.replace(/\s*\(.*?\)\s*/g, " "), ...(term.match(/\((.*?)\)/g) || []).map(x => x.slice(1, -1)), ...term.split(/\s+or\s+|\s*\/\s*|,\s*/)].map(PX.norm).filter(Boolean));
    for (const f of forms) { const s = a.replace(/s$/, ""), g = f.replace(/s$/, ""); if (s === g || PX.lev(s, g) <= Math.max(1, Math.floor(g.length / 7))) return 1; }
    for (const f of forms) { const tw = f.split(" ").filter(w => w.length > 2), aw = new Set(a.split(" ")); if (PX.lev(a, f) <= Math.ceil(f.length / 3.5) || (tw.length > 1 && tw.filter(w => aw.has(w) || [...aw].some(x => PX.lev(x, w) <= 1)).length / tw.length >= 0.5)) return 0.5; }
    return 0;
  };
  // keyword overlap for written answers (definitions, explain-why): fraction of key words present
  const STOP = new Set("the a an of to in and or is are be by for with that this as on at from it its which when where into than then their there these those was were has have had not but can will each per any all one two more most less same such how what why who your you we they them use used using very also only both between about over under within without through so if do does".split(" "));
  PX.keywords = s => [...new Set(PX.norm(String(s).replace(/\$[^$]*\$/g, " ")).split(" ").filter(w => w.length > 3 && !STOP.has(w)))];
  PX.overlap = (ans, model) => { const k = PX.keywords(model); if (!k.length) return 0; const a = PX.norm(ans).split(" "); const hit = k.filter(w => a.some(x => x === w || (w.length > 5 && x.length > 4 && (x.startsWith(w.slice(0, 5)) || PX.lev(x, w) <= 1)))); return hit.length / k.length; };
  PX.renderMath = async el => { try { if (window.ocMathRender) window.ocMathRender(el); } catch (e) {} };
  PX.TRAINERS = [
    ["deftest", "Definition Test", "🔤", "Definition → type the term", "def"],
    ["defrecall", "Definition Recall", "🧠", "Term → write the definition", "def"],
    ["gap", "Fill the Gap", "✏️", "Find the missing key word", "gap"],
    ["eqnrecall", "Equation Recall", "🧮", "Name → write the equation", "eqn"],
    ["eqnmatch", "Equation Match", "🎯", "Pick the right equation", "eqn"],
    ["symbols", "Symbols and Units", "📏", "What each symbol means", "sym"],
    ["derivs", "Derivation Builder", "🧩", "Put the steps in order", "der"],
    ["cards", "Flashcards", "🃏", "Spaced-repetition cards", "card"],
    ["qbank", "Question Bank", "❓", "Exam-style, mark scheme", "q"],
    ["why", "Explain Why", "💬", "Written explanations", "q"],
    ["tf", "True or False", "⚖️", "Spot the misconception", "tf"],
    ["mcq", "Quick-fire Quiz", "🔘", "Mixed multiple choice", "def"],
    ["daily", "Daily 10", "🌟", "10 weakest items, daily", ""],
    ["speed", "Speed Round", "⚡", "60 seconds, beat your best", ""],
    ["redo", "Redo Mistakes", "🔁", "Everything you got wrong", ""]
  ];
  PX.trainerPage = (mod, id) => { const t = PX.TRAINERS.find(x => x[0] === id); return mod ? `${mod} ${t[1]}` : t[1]; };
  window.PX = PX;
})();
// ---- once per window: files (PDFs, slides, sheets, anything that is not a note) open beside the page, not over it
if (typeof window !== "undefined" && !window.pxSide) {
  const isFile = f => f && f.extension && (f.extension !== "md" || /\/Slides\//.test(f.path));
  const resolve = (link, src) => { try { return app.metadataCache.getFirstLinkpathDest(String(link).split("#")[0].split("|")[0], src || ""); } catch (e) { return null; } };
  const mode = () => { const m = localStorage.getItem("px-open-files"); if (m) return m; return document.body.classList.contains("is-phone") ? "tab" : "split"; };
  const open = async (file, forceSplit) => {
    const m = forceSplit ? (document.body.classList.contains("is-phone") ? "tab" : "split") : mode();
    if (m === "same") return app.workspace.getLeaf(false).openFile(file);
    let leaf = window.pxSide.leaf;
    const alive = leaf && leaf.view && leaf.parent && document.body.contains(leaf.view.containerEl);
    if (!alive || leaf.pxMode !== m) { leaf = app.workspace.getLeaf(m === "tab" ? "tab" : "split", "vertical"); leaf.pxMode = m; }
    window.pxSide.leaf = leaf;
    await leaf.openFile(file, { active: true });
    try { app.workspace.setActiveLeaf(leaf, { focus: true }); } catch (e) {}
  };
  window.pxSide = { leaf: null, isFile, resolve, open, mode };
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target && e.target.closest ? e.target.closest("a.internal-link, [data-l]") : null; if (!a) return;
    const link = a.getAttribute("data-href") || a.getAttribute("data-l") || a.getAttribute("href"); if (!link) return;
    const act = app.workspace.getActiveFile(); const f = resolve(link, act ? act.path : "");
    if (!isFile(f)) return;
    if (act && act.path === f.path) return;
    if (a.closest(".oc-site, .oc-trail") ) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); open(f);
  }, true);
}
if (typeof window !== "undefined" && window.PX && !window.PX.openChips) {
  const PX = window.PX;
  PX.open = (path, newLeaf) => { const f = window.pxSide.resolve(path, ""); if (!newLeaf && window.pxSide.isFile(f)) return window.pxSide.open(f); return app.workspace.openLinkText(path, "", !!newLeaf); };
  PX.openBeside = (path) => { const f = path ? window.pxSide.resolve(path, "") : app.workspace.getActiveFile(); if (f) return window.pxSide.open(f, true); };
  PX.openChips = (host) => { const d = host.createDiv({ cls: "px-openmode" }); const draw = () => { const m = window.pxSide.mode(); d.innerHTML = `<span>Sheets, slides and PDFs open in</span>${[["split", "◫ Split screen"], ["tab", "＋ New tab"], ["same", "Same tab"]].map(([k, l]) => `<button class="ot-chip ${m === k ? "is-on" : ""}" data-m="${k}">${l}</button>`).join("")}`; d.querySelectorAll("button").forEach(b => b.onclick = () => { localStorage.setItem("px-open-files", b.dataset.m); draw(); }); }; draw(); return d; };
}

// ---- once a day: copy your own progress files into _Backups/data/<date>/ (keeps the last 14 days)
if (typeof window !== "undefined" && !window.pxBackupDone) {
  window.pxBackupDone = true;
  (async () => { try { await new Promise(r => setTimeout(r, 4000));
    const ad = app.vault.adapter, d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, base = "_Backups/data", dir = `${base}/${day}`;
    if (await ad.exists(dir)) return;
    const mine = ["results", "ticks", "mistakes", "settings", "specrag", "activity", "todo", "focus", "working", "mocks", "plan"]; let n = 0;
    for (const f of mine) { let p = `_My Data/${f}.json`; if (!(await ad.exists(p))) p = `_Data/${f}.json`; if (!(await ad.exists(p))) continue; const s = await ad.read(p); if (!s || s.length < 3) continue; if (!n) { if (!(await ad.exists("_Backups"))) await ad.mkdir("_Backups"); if (!(await ad.exists(base))) await ad.mkdir(base); await ad.mkdir(dir); } await ad.write(`${dir}/${f}.json`, s); n++; }
    if (!n) return;
    const L = (await ad.list(base)).folders.sort(); for (const old of L.slice(0, Math.max(0, L.length - 14))) { try { await ad.rmdir(old, true); } catch (e) {} }
  } catch (e) { console.warn("PX backup", e); } })();
}

// ---- pages that were already open (Home, Progress, a module hub in another tab) redraw when you come back to them after
// your progress changed somewhere else. The page you are working on is never redrawn under you.
if (typeof window !== "undefined" && !window.pxLive) {
  window.pxLive = true;
  const fresh = leaf => { try { const PX = window.PX; if (!leaf || !leaf.view || !PX || !PX.dirty) return; if (leaf.view.getViewType && leaf.view.getViewType() !== "markdown") return;
    if (leaf.pxSeen && leaf.pxSeen >= PX.dirty) return; const first = !leaf.pxSeen; leaf.pxSeen = Date.now(); if (first && leaf.pxBorn && leaf.pxBorn >= PX.dirty) return;
    const el = leaf.view.containerEl; if (!el || !el.querySelector(".block-language-dataviewjs")) return;
    setTimeout(() => { try { if (leaf.view.previewMode && leaf.view.previewMode.rerender) leaf.view.previewMode.rerender(true); } catch (e) { console.warn("PX refresh", e); } }, 60); } catch (e) {} };
  try { app.workspace.on("active-leaf-change", fresh); } catch (e) {}
  // going Back to a page in the same tab: Obsidian can show the old drawing, so redraw it too
  try { app.workspace.on("file-open", () => { const l = app.workspace.activeLeaf; if (!l) return; const PX = window.PX; const f = l.view && l.view.file ? l.view.file.path : ""; if (l.pxFile !== f) { const was = l.pxFile; l.pxFile = f; if (was !== undefined && PX && PX.dirty && (l.pxDrawn || {})[f] && l.pxDrawn[f] < PX.dirty) { const keep = l.pxSeen; l.pxSeen = 0; fresh(l); l.pxSeen = Math.max(keep || 0, l.pxSeen || 0); } (l.pxDrawn = l.pxDrawn || {})[f] = Date.now(); } }); } catch (e) {}
}

// ---- cloud sync (phone, PC and the web app share progress once you sign in on the Sync page)
if (typeof window !== "undefined" && !window.pxCloudLoad && !window.OCSync) {
  window.pxCloudLoad = true;
  (async () => { try { await new Promise(r => setTimeout(r, 1200)); if (!window.PX || window.PX.cloud) return;
    const code = await app.vault.adapter.read("_Scripts/cloud/engine.js"); new Function("app", code)(app);
  } catch (e) { console.warn("PX cloud load", e); window.pxCloudLoad = false; } })();
}
