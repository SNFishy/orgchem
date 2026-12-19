// OrgChem web: the app-style dashboards for the Zen look: Home, Practise (Trainers) and Progress.
// Each is drawn at the top of its vault note; on Practise and Progress the note's own content is tucked away.
(function () {
  "use strict";
  const OC = window.OC, Store = window.OCStore, $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ad = () => window.app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad().exists(p)) return JSON.parse(await ad().read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => ad().write(p, JSON.stringify(x));
  const href = p => OC.hrefFor(p.endsWith(".md") ? p : p + ".md");
  const fmt = n => Math.round(n).toLocaleString("en-GB");
  const ymd = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const day0 = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
  const ago = t => { if (!t) return "–"; const d = Math.round((day0() - day0(t)) / 864e5); return d <= 0 ? "today" : d === 1 ? "yesterday" : d < 7 ? `${d} days ago` : d < 14 ? "last week" : `${Math.round(d / 7)} weeks ago`; };
  const hm = min => min < 60 ? `${Math.round(min)}m` : `${Math.floor(min / 60)}h ${String(Math.round(min % 60)).padStart(2, "0")}m`;
  const ICONS = { flame: '<path d="M12 21c4 0 7-2.7 7-6.6 0-3.2-2.2-5.4-3.7-7-.3 1.8-1.3 3-2.6 3.4.4-3-1.2-5.8-3.7-7.8C9 6.4 5 9 5 14.4 5 18.3 8 21 12 21z"/>', bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>', cards: '<rect x="8" y="3" width="12" height="15" rx="2.5"/><path d="M5 6.5V19a2 2 0 0 0 2 2h9"/>', star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>', target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>', paper: '<path d="M7 3h7l4 4v14H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', sigma: '<path d="M17 5H7l6 7-6 7h10"/>', play: '<path d="M8 5.5v13l10-6.5z" fill="currentColor"/>' };
  const ic = (k, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
  // question text: allow simple tags, render $…$ maths with KaTeX when it's loaded
  const rich = t => { let x = esc(t).replace(/&lt;(\/?)(i|b|em|strong|sub|sup)&gt;/g, "<$1$2>");
    if (window.katex) x = x.replace(/\$([^$]+)\$/g, (m, tex) => { try { return window.katex.renderToString(tex.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"'), { throwOnError: false }); } catch (e) { return m; } });
    return x; };
  const ring = (pct, col, size = 48) => { const r = size / 2 - 5, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, pct || 0));
    return `<span class="oc-ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="oc-ring-bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${col}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - v)}" class="oc-ring-fg"/></svg><em>${Math.round(v * 100)}%</em></span>`; };

  // trainers: activity kind, category
  const KIND = { "Spaced Review": "srs", "Question Bank": "qbank", "Question Bank Plus": "qx", "Daily 10": "daily", "Mechanism Drills": "drills", "Arrow Error Spotter": "errors", "Predict the Product": "predict",
    "Synthesis Puzzles": "synth", "Stereo Trainer": "stereo", "Spectroscopy Trainer": "spectro", "Chemical Tests": "tests", "Glossary Quiz": "glossary", "Mini Papers": "mini", "Mock Exams": "mock",
    "Draw the Mechanism": "drawmech", "Chapter Questions": "chq", "Mechanism Why Questions": "mechwhy", "Synthesis Problems": "usynth", "Spectroscopy Problems": "uspec", "Pericyclic Practice": "peri",
    "Redo Mistakes": "redo", "Past Paper Tracker": "paper", "Recall Check": "recall", "Flashcards": "cards", "3D Models": "m3d" };
  const KNAME = Object.fromEntries(Object.entries(KIND).map(([n, k]) => [k, n]));
  const CATS = [["recall", "Recall"], ["understand", "Understanding"], ["calc", "Calculation"], ["exam", "Exam practice"]];
  const catOf = n => /mock|paper|exam|question bank$|chapter questions|daily 10|redo|mistake|timed/i.test(n) ? "exam"
    : /calc|equation|yield|moles|data book|number/i.test(n) ? "calc"
    : /spaced|flash|glossary|recall|definition|reagent|named|card|symbol|fact|vocab|cloze|gap/i.test(n) ? "recall" : "understand";
  let TRAINERS = null;
  const trainers = async () => {
    if (TRAINERS) return TRAINERS;
    const seen = new Map();
    for (const hub of ["Trainers", "Practise"]) { let g = []; try { g = await OC.parseHub(hub); } catch (e) {} for (const grp of g) for (const it of grp.items) if (it.t && !seen.has(it.t) && !["Trainers", "Practise", "Progress"].includes(it.t)) seen.set(it.t, { t: it.t, icon: it.icon || "•", d: it.d || "" }); }
    if (!seen.has("Question Bank Plus")) seen.set("Question Bank Plus", { t: "Question Bank Plus", icon: "⚡", d: "Thousands of quick questions" });
    if (!seen.has("Past Paper Tracker")) seen.set("Past Paper Tracker", { t: "Past Paper Tracker", icon: "📚", d: "149 real OCR papers" });
    TRAINERS = [...seen.values()].map(x => Object.assign(x, { k: KIND[x.t], cat: catOf(x.t) }));
    return TRAINERS;
  };

  // shared numbers
  const load = async () => {
    const [act, focus, srs, qx, qxr, pps, mist] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/focus.json", []), rj("_Data/srs.json", {}), rj("_Data/qx.json", []), rj("_Data/qx-results.json", {}), rj("_Data/pp-scores.json", {}), rj("_Data/auto-mistakes.json", [])]);
    const G = OC.gameData ? await OC.gameData() : null, due = OC.dueCount ? await OC.dueCount() : 0;
    const days = new Set([...act.map(a => ymd(a.t)), ...focus.map(f => ymd(f.t))]);
    let best = 0, run = 0, prev = null; for (const d of [...days].sort()) { const t = new Date(d + "T12:00:00").getTime(); run = prev && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; }
    const mins = (from, to = Infinity) => focus.filter(f => f.t >= from && f.t < to).reduce((a, f) => a + (f.min || 0), 0) + 0.75 * act.filter(a => a.t >= from && a.t < to && !["focus", "paper"].includes(a.k)).length
      + Object.entries(pps).filter(([, v]) => v.t >= from && v.t < to).length * 120;
    return { act, focus, srs, qx, qxr, pps, mist: Array.isArray(mist) ? mist : Object.keys(mist || {}), G, due, days, best, cur: G ? G.cur || 0 : 0, mins };
  };

  // the dashboard goes under the site bar, breadcrumb and tab row (subnav), which stay visible like on the other revision apps
  const KEEP = '.callout[data-callout="site"], .callout[data-callout="subnav"], .oc-back';
  const topBlock = (page, el) => { const marks = [...page.querySelectorAll(KEEP)]; let a = marks[marks.length - 1]; while (a && a.parentNode !== page) a = a.parentNode; if (a) a.after(el); else page.prepend(el); return el; };
  const tuck = (page, keep) => { page.classList.add("oc-dashpage"); [...page.children].forEach(ch => { const k = ch === keep || ch.querySelector(KEEP + ', .callout[data-callout="pagefoot"]') || ch.matches(KEEP + ', .callout[data-callout="pagefoot"]'); ch.classList.toggle("oc-keep", !!k); }); };

  // ================================================================ Home
  const atom = `<svg class="oc-dh-art" viewBox="0 0 240 200" aria-hidden="true"><defs><radialGradient id="ocN" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffd28a"/><stop offset=".55" stop-color="#ff8a4c"/><stop offset="1" stop-color="#e2573a"/></radialGradient><radialGradient id="ocE" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9c2ff"/></radialGradient></defs>
    <circle cx="120" cy="100" r="88" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4" stroke-dasharray="2 6"/>
    <ellipse cx="120" cy="100" rx="92" ry="30" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="5" transform="rotate(-18 120 100)"/>
    <ellipse cx="120" cy="100" rx="92" ry="30" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3" transform="rotate(48 120 100)"/>
    <circle cx="120" cy="100" r="40" fill="url(#ocN)"/><ellipse cx="106" cy="84" rx="14" ry="9" fill="rgba(255,255,255,.35)"/>
    <ellipse cx="120" cy="100" rx="92" ry="30" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="5" stroke-dasharray="150 600" stroke-dashoffset="-20" transform="rotate(-18 120 100)"/>
    <circle cx="200" cy="128" r="10" fill="url(#ocE)"/><circle cx="58" cy="36" r="6" fill="#fff"/></svg>`;

  const home = async page => {
    const D = await load(); if (OC.current !== "00 Home.md" || page.querySelector(".oc-dh") || !page.isConnected) return;
    const { act, G, due, best, cur, mins } = D;
    const now = new Date(), h = now.getHours(), hi = h < 12 ? "Good morning!" : h < 18 ? "Good afternoon!" : "Good evening!";
    const name = localStorage.getItem("ocapp:myname"), date = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    const L = G && G.lv ? G.lv : { L: 0, title: "Apprentice" }, xp = G ? G.xp : 0;
    const t0 = day0(), today = act.filter(a => a.t >= t0), n = k => today.filter(a => a.k === k).length;
    const mon = (() => { const d = new Date(t0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; })();
    const wk = Math.round(mins(mon)), lastWk = Math.round(mins(mon - 7 * 864e5, mon)), diff = wk - lastWk;
    // continue card
    const recent = ((Store && Store.meta && Store.meta("recent")) || []).find(p => /^(01 Chapters|1[0-3] [A-Z])/.test(p) && !/Exam Paper|Mark Scheme/.test(p));
    let cTitle = "Structure and Bonding", cSub = "Chapter 1 · Foundations", cHref = href("01 Chapters/01 Structure and Bonding/01 Simple Notes"), cPct = 0, cNext = "start with the simple notes", cEyebrow = "Start here";
    if (recent) {
      cEyebrow = "Continue where you left off"; cHref = href(recent);
      const m = /^01 Chapters\/(\d+) ([^/]+)\/(?:\d+ )?(.+)\.md$/.exec(recent);
      if (m) { const no = +m[1]; cTitle = m[2]; cSub = `Chapter ${no} · ${m[3]}`;
        const ch = G && G.CH ? G.CH.find(c => c.n === no) : null;
        if (ch && ch.crit && ch.crit.length) { cPct = ch.met / ch.crit.length; const nx = ch.crit.find(c => !c[1]); cNext = nx ? "next: " + nx[0].toLowerCase() : "chapter complete"; } else cNext = ""; }
      else { cTitle = recent.split("/").pop().replace(/\.md$/, "").replace(/^\d+ /, ""); const f = recent.split("/")[0].replace(/^\d+ /, ""); cSub = /\//.test(recent) ? `${f} chemistry` : ""; cNext = ""; }
    }
    const daily = n("daily"), srs = n("srs") + n("cards"), mini = n("mini");
    const F = OC.fields ? await OC.fields() : [];
    const FCOL = ["linear-gradient(135deg,#8b7bff,#6a55e8)", "linear-gradient(135deg,#5b8cff,#3d6df0)", "linear-gradient(135deg,#ffb257,#f08a24)", "linear-gradient(135deg,#3fd29b,#1fae7a)", "linear-gradient(135deg,#4cc3e8,#2a98c9)"];
    const el = document.createElement("div"); el.className = "oc-dh";
    el.innerHTML = `
      <div class="oc-dh-hello"><span class="oc-dh-av">${esc(name ? name.trim()[0].toUpperCase() : "⌬")}</span><div><small>${hi}</small><b class="oc-dh-name" title="Tap to change your name">${esc(name || "Chemist")}</b><span>${esc(date)}</span></div></div>
      <div class="oc-dh-top">
        <a class="oc-dh-hero" href="${cHref}"><div class="oc-dh-hero-t"><small>${esc(cEyebrow)}</small><h2>${esc(cTitle)}</h2><p>${esc(cSub)}</p></div>${atom}
          <div class="oc-dh-hero-b"><div><span>${cPct ? `${Math.round(cPct * 100)}% complete${cNext ? " · " : ""}` : ""}${esc(cNext)}</span><div class="oc-dh-bar"><i style="width:${Math.max(4, cPct * 100)}%"></i></div></div><span class="oc-dh-go">Continue ${ic("play", 14)}</span></div></a>
        <div class="oc-dh-stats">
          <a class="oc-dh-st s1" href="${href("Progress")}"><i>${ic("flame")}</i><b>${cur}<small>day${cur === 1 ? "" : "s"}</small></b><span>Study streak · best ${best}</span></a>
          <a class="oc-dh-st s2" href="${href("08 Study Tools/Badges")}"><i>${ic("bolt")}</i><b>${fmt(xp)}<small>XP</small></b><span>Level ${L.L} · ${esc(L.title)}</span></a>
          <a class="oc-dh-st s3" href="${href("08 Study Tools/Spaced Review")}"><i>${ic("cards")}</i><b>${due}<small>due</small></b><span>Flashcards to review today</span></a>
          <a class="oc-dh-st s4" href="${href("Progress")}"><i>${ic("star")}</i><b>${wk}<small>min</small></b><span>Studied this week${diff ? ` · ${diff > 0 ? "+" : "−"}${Math.abs(diff)}` : ""}</span></a>
        </div>
      </div>
      <div class="oc-dh-h"><h3>Today's plan</h3><a href="${href("Trainers")}">See all</a></div>
      <div class="oc-dh-plan">
        <a class="oc-dh-pi" href="${href("08 Study Tools/Spaced Review")}"><span class="oc-tile t-violet">${ic("cards", 22)}</span><span class="t"><b>Spaced review</b><small>${due ? `${due} cards · ${Math.max(2, Math.round(due / 3))} min` : srs ? `${srs} reviewed today` : "Nothing due · all caught up"}</small></span>${ring(due + srs ? srs / (srs + due) : 1, "#7c6cf2")}</a>
        <a class="oc-dh-pi" href="${href("08 Study Tools/Daily 10")}"><span class="oc-tile t-green">${ic("target", 22)}</span><span class="t"><b>Daily 10</b><small>Mixed questions · 8 min</small></span>${ring(daily / 10, "#2fc48d")}</a>
        <a class="oc-dh-pi" href="${href("08 Study Tools/Mini Papers")}"><span class="oc-tile t-orange">${ic("paper", 22)}</span><span class="t"><b>Mini paper</b><small>30 marks · 30 min</small></span>${ring(mini ? 1 : 0, "#f59e3b")}</a>
      </div>
      <div class="oc-dh-h"><h3>Fields of chemistry</h3><a href="${href("Chapters")}">All fields</a></div>
      <div class="oc-dh-fields">${F.map((f, i) => { const nT = f.groups.reduce((s, g) => s + g[1].length, 0);
        return `<a class="oc-dh-f" href="${href(f.hub)}" data-f="${f.id}"><span class="oc-tile" style="background:${FCOL[i % FCOL.length]}">${esc(f.icon)}</span><b>${esc(f.name)}</b><small>${nT} ${f.id === "organic" ? "chapters" : "topics"} · ${esc(f.groups.slice(0, 2).map(g => g[0]).join(", "))}</small></a>`; }).join("")}</div>
      <div class="oc-dh-h oc-dh-more"><h3>More for today</h3></div>`;
    el.querySelectorAll(".oc-dh-f").forEach(a => a.addEventListener("click", () => OC.setField && OC.setField(a.dataset.f)));
    const nm = el.querySelector(".oc-dh-name"); nm.onclick = () => { nm.contentEditable = "true"; nm.focus(); document.getSelection().selectAllChildren(nm); };
    nm.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); nm.blur(); } };
    nm.onblur = () => { nm.contentEditable = "false"; const v = nm.textContent.trim().slice(0, 24); if (v && v !== "Chemist") { localStorage.setItem("ocapp:myname", v); el.querySelector(".oc-dh-av").textContent = v[0].toUpperCase(); OC.paintActs && OC.paintActs(); } else nm.textContent = name || "Chemist"; };
    topBlock(page, el);
  };

  // ================================================================ Practise
  const tryOne = async (box, qx) => {
    const pool = qx.filter(x => x.o && x.o.length === 4); if (!pool.length) { box.remove(); return; }
    let n = 0;
    const next = () => {
      const q = pool[Math.floor(Math.random() * pool.length)]; n++;
      const order = [0, 1, 2, 3].sort(() => Math.random() - .5), field = { organic: "Organic", inorganic: "Inorganic", physical: "Physical", analytical: "Analytical", biochem: "Biochemistry" }[q.b] || "Chemistry";
      box.innerHTML = `<div class="oc-try-chips"><span>${esc(field)}</span><span>${esc(q.t || q.k)}</span><span>1 mark</span></div><h4>${rich(q.q)}</h4>${q.svg ? `<div class="oc-try-svg">${q.svg}</div>` : ""}
        <div class="oc-try-o">${order.map((i, j) => `<button data-i="${i}"><i>${"ABCD"[j]}</i><span>${rich(q.o[i])}</span></button>`).join("")}</div>
        <div class="oc-try-f"><small>Question ${n} · Quick practice</small><button class="oc-try-next" disabled>Next question →</button></div>`;
      box.querySelectorAll(".oc-try-o button").forEach(b => b.onclick = async () => {
        if (box.dataset.done === String(n)) return; box.dataset.done = String(n);
        const ok = +b.dataset.i === (q.a || 0);
        box.querySelectorAll(".oc-try-o button").forEach(x => { x.disabled = true; if (+x.dataset.i === (q.a || 0)) x.classList.add("is-right"); });
        if (!ok) b.classList.add("is-wrong");
        if (q.w) box.querySelector(".oc-try-o").insertAdjacentHTML("afterend", `<p class="oc-try-w"><b>${ok ? "Right." : "Not quite."}</b> ${rich(q.w)}</p>`);
        const nb = box.querySelector(".oc-try-next"); nb.disabled = false; nb.onclick = next;
        try { const A = await rj("_Data/activity.json", []); A.push({ t: Date.now(), k: "qx", s: ok ? 1 : 0, c: q.ch || undefined }); await wj("_Data/activity.json", A);
          const R = await rj("_Data/qx-results.json", {}); const r = R[q.id] || { n: 0, ok: 0 }; r.n++; if (ok) r.ok++; r.last = Date.now(); R[q.id] = r; await wj("_Data/qx-results.json", R); } catch (e) {}
      });
    };
    next();
  };
  const practise = async page => {
    const [D, T] = await Promise.all([load(), trainers()]); if (OC.current !== "Trainers.md" || page.querySelector(".oc-dp") || !page.isConnected) return;
    const by = k => D.act.filter(a => a.k === k), stat = t => { const A = t.k ? by(t.k) : []; const sc = A.filter(a => typeof a.s === "number"); return { n: A.length, acc: sc.length ? sc.reduce((s, a) => s + Math.min(1, a.s), 0) / sc.length : null, last: A.length ? Math.max(...A.map(a => a.t)) : 0 }; };
    const nPapers = (await rj("_Data/pastpapers.json", { papers: [] })).papers.length;
    let cat = sessionStorage.getItem("oc-dp-cat") || "all";
    const el = document.createElement("div"); el.className = "oc-dp";
    const cardsHTML = () => { const list = T.filter(t => cat === "all" || t.cat === cat);
      const groups = cat === "all" ? CATS.map(([c, nm]) => [nm, list.filter(t => t.cat === c)]) : [[CATS.find(c => c[0] === cat)[1], list]];
      return groups.filter(g => g[1].length).map(([nm, ts]) => `<div class="oc-dp-gh"><b>${esc(nm)}</b><small>${ts.length} trainer${ts.length > 1 ? "s" : ""}</small></div><div class="oc-dp-grid">${ts.map(t => { const s = stat(t);
        return `<a class="oc-dp-t${s.n ? "" : " is-new"}" href="${href(t.t)}"><span class="oc-dp-ic">${esc(t.icon)}</span><span class="oc-dp-tt"><b>${esc(t.t)}</b><small>${esc(t.d)}</small><i class="oc-dp-bar"><u style="width:${s.acc != null ? Math.round(s.acc * 100) : s.n ? 100 : 0}%"></u></i><em>${s.n ? `${fmt(s.n)} answered${s.acc != null ? ` · ${Math.round(s.acc * 100)}% right` : ""}` : "Not tried yet"}</em></span></a>`; }).join("")}</div>`).join(""); };
    el.innerHTML = `<div class="oc-pg-h"><small>Practise</small><h1>Train your way</h1></div>
      <div class="oc-dp-big">
        <a href="${href("08 Study Tools/Spaced Review")}"><span class="oc-tile t-violet">${ic("cards", 24)}</span><b>Flashcards</b><small>${D.due ? `${D.due} due now · ` : ""}every card, spaced</small></a>
        <a href="${href("08 Study Tools/Question Bank Plus")}" data-qx="all"><span class="oc-tile t-green">${ic("target", 24)}</span><b>Question bank</b><small>${fmt(D.qx.length)} exam-style questions</small></a>
        <a href="${href("08 Study Tools/Question Bank Plus")}" data-qx="calc"><span class="oc-tile t-orange">${ic("sigma", 24)}</span><b>Calculations</b><small>Endless numeric problems</small></a>
        <a href="${href("06 Exam Prep/Past Paper Tracker")}"><span class="oc-tile t-pink">${ic("paper", 24)}</span><b>Papers</b><small>${nPapers} real papers, mini papers and mocks</small></a>
      </div>
      <div class="oc-dh-h"><h3>All ${T.length} trainers</h3><a href="${href("Progress")}">Your stats →</a></div>
      <div class="oc-seg">${[["all", "All"], ...CATS].map(([c, nm]) => `<button data-c="${c}" class="${c === cat ? "is-on" : ""}">${nm}</button>`).join("")}</div>
      <div class="oc-dp-list">${cardsHTML()}</div>
      <div class="oc-dh-h"><h3>Try one</h3></div><div class="oc-try"></div>`;
    el.querySelectorAll("[data-qx]").forEach(a => a.addEventListener("click", () => { try { const s = JSON.parse(localStorage.getItem("oc-qx") || "{}"); s.field = a.dataset.qx; s.topic = ""; localStorage.setItem("oc-qx", JSON.stringify(s)); } catch (e) {} }));
    el.querySelectorAll(".oc-seg button").forEach(b => b.onclick = () => { cat = b.dataset.c; sessionStorage.setItem("oc-dp-cat", cat); el.querySelectorAll(".oc-seg button").forEach(x => x.classList.toggle("is-on", x === b)); el.querySelector(".oc-dp-list").innerHTML = cardsHTML(); });
    topBlock(page, el); tuck(page, el);
    tryOne(el.querySelector(".oc-try"), D.qx);
  };

  // ================================================================ Progress
  const progress = async (page, mode) => {
    const want = OC.current; const [D, T] = await Promise.all([load(), trainers()]); if (OC.current !== want || page.querySelector(".oc-dg") || !page.isConnected) return;
    const { act, G, days, best, cur, mins, pps, qx, qxr, srs } = D;
    const first = Math.min(Date.now(), ...act.map(a => a.t), ...D.focus.map(f => f.t));
    let per = mode === "all" ? "all" : sessionStorage.getItem("oc-dg-per") || "all", tcat = sessionStorage.getItem("oc-dg-cat") || "recall";
    const pools = await rj("_Data/pools.json", {}), CH = await rj("_Data/chapters.json", {});
    const BR = [["organic", "Organic", "Chapters", "#f5c542"], ["inorganic", "Inorganic", "Inorganic", "#a78bfa"], ["physical", "Physical", "Physical", "#38bdf8"], ["analytical", "Analytical", "Analytical", "#2dd4bf"], ["biochem", "Biochemistry", "Biochemistry", "#4ade80"]];
    const brOf = a => { if (a.f) return a.f; const c = CH[String(a.c)]; return c ? (c.field || "organic") : null; };
    let IC = { icons: {}, pages: {} }; try { IC = window.ocIconData || (window.ocIconData = JSON.parse(await app.vault.adapter.read("_Scripts/icons/icons.json"))); } catch (e) {}
    const lic = name => { const k = IC.icons[name] ? name : (IC.pages[name] || "file-text"); return `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC.icons[k] || ""}</svg>`; };
    const PER = [["day", "Day"], ["week", "Week"], ["month", "Month"], ["all", "All time"]];
    const startOf = p => { const t = day0(); if (p === "day") return t; if (p === "week") { const d = new Date(t); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; } if (p === "month") { const d = new Date(t); d.setDate(1); return +d; } return 0; };
    let hub = []; try { hub = (await OC.parseHub("Progress")).flatMap(g => g.items); } catch (e) {}
    const more = [...hub.map(x => [x.t, x.d]), ["Study Plan", "What to do next"], ["Revision Planner", "Daily plan to a goal date"], ["!friends", "Friends and leaderboards"]].filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i);
    const MCOL = ["t-green", "t-teal", "t-orange", "t-violet", "t-blue", "t-yellow", "t-pink", "t-green2"];
    const el = document.createElement("div"); el.className = "oc-dg";
    const draw = () => {
      const from = startOf(per), A = act.filter(a => a.t >= from), sc = A.filter(a => typeof a.s === "number"), acc = sc.length ? sc.reduce((s, a) => s + Math.min(1, a.s), 0) / sc.length : null;
      const m = mins(from), dset = new Set(A.map(a => ymd(a.t)));
      // bars
      let bars = [];
      if (per === "all") { const d = new Date(first); d.setDate(1); d.setHours(0, 0, 0, 0); const end = new Date(); end.setMonth(end.getMonth() + 1, 1); const list = []; while (+d < +end) { list.push(+d); d.setMonth(d.getMonth() + 1); }
        bars = list.slice(-6).map((t, i, L) => { const e = L[i + 1] || +end; return [new Date(t).toLocaleDateString("en-GB", { month: "short" }), mins(t, e), i === L.length - 1]; }); }
      else if (per === "month") { const s = startOf("month"); const n = new Date(new Date(s).getFullYear(), new Date(s).getMonth() + 1, 0).getDate(); for (let i = 0; i < n; i++) { const t = s + i * 864e5; bars.push([i % 5 === 0 ? String(i + 1) : "", mins(t, t + 864e5), day0() === t]); } }
      else if (per === "week") { const s = startOf("week"); for (let i = 0; i < 7; i++) { const t = s + i * 864e5; bars.push(["MTWTFSS"[i], mins(t, t + 864e5), day0() === t]); } }
      else { const s = day0(); for (let i = 0; i < 6; i++) { const t = s + i * 4 * 36e5; bars.push([`${i * 4}:00`, mins(t, t + 4 * 36e5), Date.now() >= t && Date.now() < t + 4 * 36e5]); } }
      const mx = Math.max(1, ...bars.map(b => b[1]));
      const dots = []; for (let i = 83; i >= 0; i--) { const t = day0() - i * 864e5, k = ymd(t), c = act.filter(a => ymd(a.t) === k).length; dots.push(c === 0 ? 0 : c < 10 ? 1 : c < 30 ? 2 : 3); }
      const cnt = k => A.filter(a => a.k === k).length;
      const ppAll = Object.entries(pps), ppIn = ppAll.filter(([, v]) => v.t >= from);
      const nPapers = 149, bestPP = ppAll.length ? Math.max(...ppAll.map(([id, v]) => v.s)) : 0;
      const chs = new Set(A.filter(a => typeof a.c === "number").map(a => a.c)).size;
      const qxDone = Object.keys(qxr).length, badges = G && G.B ? G.B.filter(b => b.tier > 0).length : 0;
      const S = Object.values(srs), mature = S.filter(x => (x.i || 0) >= 21).length, PL = pools || {};
      const fTopics = new Set(A.filter(a => a.f && a.topic).map(a => a.f + ":" + a.topic)).size;
      const tiles = [[hm(m), "studied"], [dset.size, "days studied"], [fmt(A.length), "things done"], [acc != null ? Math.round(acc * 100) + "%" : "–", "accuracy"],
        [`${best} day${best === 1 ? "" : "s"}`, `best streak · now ${cur}`], [`Level ${G ? G.lv.L : 0}`, `${G ? esc(G.lv.title) : "Apprentice"} · ${fmt(G ? G.xp : 0)} XP`],
        [`${fmt(S.length)} / ${fmt(PL.cards || 0)}`, `flashcards learned · ${fmt(mature)} mature · ${fmt(D.due)} due`], [`${fmt(qxDone)} / ${fmt((PL.qx || qx.length) + (PL.qbank || 0))}`, "Question Bank answered"],
        [`${fmt(cnt("chq"))} / ${fmt(PL.chq || 0)}`, "chapter questions tried"], [`${fmt(ppIn.length + cnt("paper") * 0)} / ${fmt(PL.paper || nPapers)}`, `papers sat${ppAll.length ? ` · best ${bestPP}` : ""}`], [`${cnt("mini")} / ${PL.mini || 50}`, "mini papers marked"], [cnt("mock"), "mock exams sat"],
        [`${chs + fTopics} / ${PL._topics || 70}`, "chapters and topics practised"], [badges, "badges started"], [G ? G.questsDone || 0 : 0, "achievements"], [cnt("redo"), "mistakes redone"]];
      // trainer table
      const rowsAll = T.map(t => { const R = t.k ? A.filter(a => a.k === t.k) : [], s2 = R.filter(a => typeof a.s === "number"); const pool = PL[t.k] || 0, tried = t.k === "qx" ? qxDone : (t.k === "srs" || t.k === "cards") ? S.length : Math.min(R.length, pool || R.length); return { t, n: R.length, pool, tried, acc: s2.length ? s2.reduce((s, a) => s + Math.min(1, a.s), 0) / s2.length : null, last: R.length ? Math.max(...R.map(a => a.t)) : 0 }; });
      const rows = rowsAll.filter(r => r.t.cat === tcat).sort((a, b) => b.n - a.n || b.pool - a.pool);
      const used = rowsAll.filter(r => r.n).length, ansN = rowsAll.reduce((s, r) => s + r.n, 0);
      const pTitle = { day: "Today", week: "This week", month: "This month", all: "Since you started" }[per];
      const tiers = window.ocGame ? window.ocGame.tiers : [];
      const bd = G && G.B ? [...G.B].sort((a, b) => (b.tier - a.tier) || (b.v / (b.next || b.v || 1)) - (a.v / (a.next || a.v || 1))).slice(0, 5) : [];
      const brHTML = BR.map(([id, nm, hubp, col]) => { const nums = Object.keys(CH).filter(k => (CH[k].field || "organic") === id).map(Number).sort((a, b) => a - b), BA = A.filter(a => brOf(a) === id), bs = BA.filter(a => typeof a.s === "number"), bacc = bs.length ? bs.reduce((t, a) => t + Math.min(1, a.s), 0) / bs.length : null;
        const per1 = {}; for (const a of BA) if (typeof a.c === "number" && a.c > 0 && typeof a.s === "number") { const x = per1[a.c] = per1[a.c] || [0, 0]; x[0]++; x[1] += Math.min(1, a.s); }
        const done = nums.filter(n => per1[n]).length, cards = BA.filter(a => a.k === "srs" || a.k === "cards").length, qs = BA.filter(a => a.k === "chq" || a.k === "qbank" || a.k === "daily").length, pp = BA.filter(a => a.k === "paper" || a.k === "mini" || a.k === "mock").length;
        return `<a class="oc-card oc-dg-brc" href="${href(hubp)}" style="--bc:${col}"><div class="oc-dg-brh"><b>${nm}</b><em>${bacc == null ? "–" : Math.round(bacc * 100) + "%"}</em></div>
          <div class="oc-dg-brn"><span><b>${done}<small>/${nums.length}</small></b>${id === "organic" ? "chapters" : "topics"}</span><span><b>${fmt(cards)}</b>cards</span><span><b>${fmt(qs)}</b>questions</span><span><b>${fmt(pp)}</b>papers</span></div>
          <div class="oc-dg-brs">${nums.map(n => { const x = per1[n], v = x ? x[1] / x[0] : null; return `<i class="${v == null ? "" : v >= .75 ? "bg" : v >= .5 ? "by" : "bl"}" title="${esc((CH[n] || {}).title || "")}${x ? ` · ${Math.round(v * 100)}%` : ""}"></i>`; }).join("")}</div></a>`; }).join("");
      el.innerHTML = `<div class="oc-pg-h"><small>${mode === "all" ? "Progress" : "Overview"}</small><h1>${mode === "all" ? "All-time stats" : "Your progress"}</h1></div>
        <div class="oc-seg">${PER.map(([p, nm]) => `<button data-p="${p}" class="${p === per ? "is-on" : ""}">${nm}</button>`).join("")}</div>
        <div class="oc-dg-top">
          <div class="oc-card oc-dg-hours"><div class="oc-dg-hh"><div><b>${Math.floor(m / 60)}<small>h</small>${m % 60 >= 1 && m < 600 ? ` ${Math.round(m % 60)}<small>m</small>` : ""}</b><span>${pTitle}${per === "all" ? " · " + new Date(first).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""}</span></div><em>${dset.size} study day${dset.size === 1 ? "" : "s"}</em></div>
            <div class="oc-dg-bars">${bars.map(([l, v, on]) => `<div class="${on ? "is-on" : ""}"><i style="height:${Math.max(4, v / mx * 100)}%" title="${Math.round(v)} min"></i><small>${esc(l)}</small></div>`).join("")}</div></div>
          <div class="oc-card oc-dg-streak">${(() => { const r = 50, c = 2 * Math.PI * r, v = best ? Math.min(1, cur / best) : 0; return `<span class="oc-sring"><svg viewBox="0 0 120 120" width="120" height="120"><defs><linearGradient id="ocRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c6cf2"/><stop offset="1" stop-color="#3fd29b"/></linearGradient></defs><circle cx="60" cy="60" r="${r}" class="oc-ring-bg" stroke-width="9"/><circle cx="60" cy="60" r="${r}" stroke="url(#ocRing)" stroke-width="9" class="oc-ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - v)}"/></svg><b>${cur}</b></span>`; })()}<span>day streak<br>best ${best}</span></div>
          <div class="oc-card oc-dg-dots"><b>Every day, last 12 weeks</b><div>${dots.map(v => `<i class="d${v}"></i>`).join("")}</div></div>
        </div>
        <div class="oc-dg-tiles">${tiles.map(([v, l]) => `<div class="oc-card"><b>${v}</b><small>${l}</small></div>`).join("")}</div>
        <div class="oc-dh-h"><h3>By branch · ${esc(PER.find(p => p[0] === per)[1])}</h3></div>
        <div class="oc-dg-br">${brHTML}</div>
        <div class="oc-card oc-dg-tr">
          <div class="oc-dg-trh"><h3>Every trainer · ${esc(PER.find(p => p[0] === per)[1])}</h3><div class="oc-seg sm">${CATS.map(([c, nm]) => `<button data-c="${c}" class="${c === tcat ? "is-on" : ""}">${nm}</button>`).join("")}</div></div>
          <div class="oc-dg-sum"><div><b>${used}<small>/${T.length}</small></b><span>trainers used</span></div><div><b>${fmt(ansN)}</b><span>answers marked</span></div><div><b>${acc != null ? Math.round(acc * 100) + "%" : "–"}</b><span>overall accuracy</span></div></div>
          <div class="oc-dg-rows"><div class="oc-dg-row hd"><span>Trainer</span><span>Answers</span><span>Tried of pool</span><span>Accuracy</span><span>Last used</span></div>
          ${rows.map(r => `<a class="oc-dg-row${r.n ? "" : " is-off"}" href="${href(r.t.t)}"><span><i class="oc-dg-ic">${lic(r.t.t)}</i>${esc(r.t.t)}</span><span>${fmt(r.n)}</span><span class="bar"><s><u style="width:${r.pool ? Math.min(100, r.tried / r.pool * 100) : 0}%"></u></s><em>${r.pool ? `${fmt(r.tried)} / ${fmt(r.pool)}` : r.n ? fmt(r.n) : "–"}</em></span><span class="${r.acc == null ? "" : r.acc >= .7 ? "good" : r.acc >= .5 ? "mid" : "low"}">${r.acc == null ? "–" : Math.round(r.acc * 100) + "%"}</span><span>${r.n ? ago(r.last) : "–"}</span></a>`).join("") || `<p class="oc-dg-none">No trainers in this group yet.</p>`}</div>
        </div>
        <div class="oc-dh-h"><h3>More progress pages</h3></div>
        <div class="oc-dg-more">${more.map(([t, d], i) => `<a href="${t.startsWith("!") ? "#" + t : href(t)}"><span class="oc-tile ${MCOL[i % MCOL.length]}">${["📈", "🗺️", "🏅", "🔥", "📊", "⏱️", "🧭", "📅", "🏆"][i] || "📌"}</span><span><b>${esc(t.startsWith("!") ? "Friends" : t)}</b><small>${esc(d)}</small></span></a>`).join("")}</div>
        ${bd.length ? `<div class="oc-dh-h"><h3>Badges</h3><a href="${href("08 Study Tools/Badges")}">All badges</a></div>
        <div class="oc-dg-badges">${bd.map(b => { const tr = b.tier ? tiers[b.tier - 1] : null; return `<div class="oc-card${tr ? "" : " is-locked"}"><span class="oc-medal" style="${tr ? `background:linear-gradient(135deg,${tr[1]},${tr[2]})` : ""}">${esc(b.icon)}</span><b>${esc(b.name)}</b><small>${tr ? tr[0] : "Locked"} · ${b.unit === "h" ? (+b.v).toFixed(1) : Math.round(b.v)}${esc(b.unit || "")}</small></div>`; }).join("")}</div>` : ""}`;
      el.querySelectorAll(".oc-seg:not(.sm) button").forEach(b => b.onclick = () => { per = b.dataset.p; sessionStorage.setItem("oc-dg-per", per); draw(); });
      el.querySelectorAll(".oc-seg.sm button").forEach(b => b.onclick = () => { tcat = b.dataset.c; sessionStorage.setItem("oc-dg-cat", tcat); draw(); });
    };
    draw(); topBlock(page, el); tuck(page, el);
  };

  // ================================================================ wiring
  let busy = false;
  const run = async () => {
    if (busy || !document.body.classList.contains("oc-zen")) return;
    const page = $("#oc-page .markdown-preview-sizer"); if (!page) return;
    const p = OC.current; busy = true;
    try {
      if (p === "00 Home.md" && !page.querySelector(".oc-dh")) await home(page);
      else if (p === "Trainers.md" && !page.querySelector(".oc-dp")) await practise(page);
      else if (p === "Progress.md" && !page.querySelector(".oc-dg")) await progress(page);
      else if (/All-Time Stats\.md$/.test(p) && !page.querySelector(".oc-dg")) await progress(page, "all");
    } catch (e) { console.warn("dash", e); } finally { busy = false; }
  };
  const orig = OC.chrome; OC.chrome = function () { const r = orig.apply(this, arguments); setTimeout(run, 0); return r; };
  const mo = new MutationObserver(() => { if (mo.t) return; mo.t = setTimeout(() => { mo.t = 0; run(); }, 300); });
  const start = () => { const pg = document.getElementById("oc-page"); if (pg) mo.observe(pg, { childList: true }); run(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  Store && Store.on && Store.on(ev => { if (ev.type === "sync" && ev.state === "ok") { const z = document.querySelector(".oc-dh, .oc-dp, .oc-dg"); if (z && !z.contains(document.activeElement)) { z.remove(); run(); } } });
  OC.drawHome = run;
})();
