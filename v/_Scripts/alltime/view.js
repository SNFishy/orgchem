// All-time stats. Needs, on the same page and first: dv.view("_Scripts/decks", {silent:true}); dv.view("_Scripts/game", {silent:true})
// Reads the progress files only; never writes anything.
const AT_TOOLS = [["cards", "🃏", "Flashcard reviews"], ["qbank", "❓", "Question bank"], ["daily", "🌟", "Daily 10 answers"], ["drills", "🎯", "Mechanism drills"], ["errors", "🔍", "Arrow errors"],
  ["predict", "🔮", "Predict the product"], ["synth", "🧩", "Synthesis puzzles"], ["stereo", "🪞", "Stereo trainer"], ["spectro", "📈", "Spectroscopy"], ["tests", "🧫", "Chemical tests"],
  ["glossary", "🔤", "Glossary"], ["recall", "🧠", "Recall checks"], ["mini", "⏱️", "Mini-paper marks"], ["paper", "📝", "Papers"], ["srs", "🔁", "Spaced review"], ["drawmech", "✍️", "Mechanisms drawn"], ["mock", "⏱️", "Mock exams"],
  ["chq", "📝", "Chapter questions"], ["mechwhy", "🧠", "Mechanism why"], ["usynth", "🧪", "Synthesis problems"], ["uspec", "📈", "Spectroscopy problems"], ["peri", "🔄", "Pericyclic practice"], ["redo", "🔁", "Mistakes redone"], ["m3d", "🧊", "3D models"]];
const atEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [act, dr, sp, rc, ep, chapters, qb, qbank] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/drill-results.json", {}), rj("_Data/spectro-results.json", {}),
    rj("_Data/recall.json", {}), rj("_Data/exam-prep.json", {}), rj("_Data/chapters.json", {}), rj("_Data/qbank-results.json", {}), rj("_Data/qbank.json", [])]);
  const DAY = 864e5, D0 = new Date(); D0.setHours(0, 0, 0, 0); const today = D0.getTime();
  const ev = [...act], logged = new Set(act.map(a => a.k));
  if (!logged.has("drills")) for (const r of Object.values(dr)) if (r.last) ev.push({ t: r.last, k: "drills", s: r.n ? (r.ok + 0.5 * r.part) / r.n : null, c: r.chapter });
  if (!logged.has("spectro")) for (const r of Object.values(sp)) if (r.t) { const g = Object.values(r.got || {}); ev.push({ t: r.t, k: "spectro", s: g.length ? g.filter(Boolean).length / g.length : null }); }
  if (!logged.has("recall")) for (const [ch, days] of Object.entries(rc)) for (const [d, ans] of Object.entries(days)) { const t = new Date(d + "T12:00:00").getTime(); if (!isNaN(t)) for (const x of Object.values(ans)) ev.push({ t, k: "recall", s: x ? 1 : 0, c: Number(ch) }); }
  const papers = [];
  for (const [p, slots] of Object.entries(ep.papers || {})) for (const x of Object.values(slots)) if (x && x.t) { const m = String(x.s || "").match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)/); papers.push({ p, t: x.t, v: m ? m[1] / m[2] : null }); if (!logged.has("paper")) ev.push({ t: x.t, k: "paper", s: m ? m[1] / m[2] : null, p }); }
  let cards = [], cs = { total: 0, learned: 0, mature: 0, due: 0 };
  if (window.ocDecks) { try { cards = await window.ocDecks.all(); } catch (e) {} }
  for (const c of cards) { cs.total += c.n || 1; if (c.known && !c.sr) cs.learned += c.n || 1; if (!c.sr && c.kdue) { if (c.kiv >= 21) cs.mature++; if (c.kdue <= Date.now()) cs.due++; } for (const m of (c.sr || "").matchAll(/!(\d{4}-\d\d-\d\d),(\d+),\d+/g)) { const due = new Date(m[1] + "T00:00:00").getTime(), iv = Number(m[2]); cs.learned++; if (iv >= 21) cs.mature++; if (due <= today) cs.due++; ev.push({ t: due - iv * DAY + 12 * 36e5, k: "cards", s: null }); } }
  const past = ev.filter(e => e.t <= today + DAY);
  const day = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const per = {}; for (const e of past) per[day(e.t)] = (per[day(e.t)] || 0) + 1;
  const days = Object.keys(per).map(Number).sort((a, b) => a - b);
  let longest = 0, run = 0; days.forEach((d, i) => { run = i && d - days[i - 1] === DAY ? run + 1 : 1; longest = Math.max(longest, run); });
  let cur = 0; for (let d = per[today] ? today : today - DAY; per[d]; d -= DAY) cur++;
  const scored = past.filter(e => e.s != null), acc = scored.length ? scored.reduce((s, e) => s + e.s, 0) / scored.length : null;
  const pc = v => v == null ? "–" : Math.round(100 * v) + "%";
  const fmtD = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const G = window.ocGame ? await window.ocGame.compute().catch(() => null) : null;
  const badges = G ? G.B.filter(b => b.tier > 0 || b.stars).length : 0, achieved = G ? G.A.filter(a => a.ok).length : 0;
  const hrs = G ? G.hours : null;
  const qAns = Object.keys(qb).length, qTot = Array.isArray(qbank) ? qbank.length : (qbank.q || []).length || 341;
  const bestPaper = papers.filter(p => p.v != null).sort((a, b) => b.v - a.v)[0];
  let h = `<div class="at-hero">
    <div class="at-lv">${G ? `<b>${G.lv.L}</b><span>level</span>` : `<b>–</b><span>level</span>`}</div>
    <div class="at-ht"><div class="at-title">${G ? atEsc(G.lv.title) : "All time"}</div><div class="at-sub">${G ? `${G.xp.toLocaleString()} XP` : ""}${days.length ? ` · studying since ${fmtD(days[0])}` : " · nothing logged yet"}</div></div>
    <div class="at-big">${[[days.length, "days studied"], [hrs != null ? (hrs < 10 ? hrs.toFixed(1) : Math.round(hrs)) : "–", "hours"], [past.length.toLocaleString(), "things done"], [pc(acc), "overall accuracy"], [`${longest}`, `best streak${cur ? ` · now ${cur}` : ""}`]]
      .map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div></div>`;
  // milestones
  const ms = [["🃏", "Flashcards learned", `${cs.learned.toLocaleString()}`, `of ${cs.total.toLocaleString()} · ${cs.mature} mature · ${cs.due} due`, cs.total ? cs.learned / cs.total : 0],
    ["❓", "Question bank", `${qAns}`, `of ${qTot} answered`, qTot ? qAns / qTot : 0],
    ["📝", "Papers sat", `${papers.length}`, bestPaper ? `best ${pc(bestPaper.v)}` : "no score yet", null],
    ["🏅", "Badges", `${badges}`, G ? `of ${G.B.length} started` : "", G && G.B.length ? badges / G.B.length : 0],
    ["✨", "Achievements", `${achieved}`, G ? `of ${G.A.length}` : "", G && G.A.length ? achieved / G.A.length : 0]];
  h += `<div class="at-ms">${ms.map(([i, t, v, s, f]) => `<div class="at-m"><span class="at-i">${i}</span><div><div class="at-mt">${t}</div><div class="at-mv"><b>${v}</b><small>${s}</small></div>${f != null ? `<div class="at-bar"><i style="width:${Math.min(100, Math.round(100 * f))}%"></i></div>` : ""}</div></div>`).join("")}</div>`;
  // every trainer, all time
  const tool = k => { const x = past.filter(e => e.k === k), s = x.filter(e => e.s != null); return { n: x.length, acc: s.length ? s.reduce((t, e) => t + e.s, 0) / s.length : null }; };
  h += `<div class="ot-panel at-p"><div class="ot-k">Every trainer, all time</div><div class="at-grid">${AT_TOOLS.map(([k, i, t]) => { const a = tool(k); return `<div class="at-t ${a.n ? "" : "is-off"}"><span class="at-i">${i}</span><div><div class="at-tt">${t}</div><div class="at-tn"><b>${a.n.toLocaleString()}</b>${a.acc != null ? `<em style="color:${a.acc >= .75 ? "#2dd4bf" : a.acc >= .5 ? "#f5c542" : "#fb7185"}">${pc(a.acc)}</em>` : ""}</div></div></div>`; }).join("")}</div></div>`;
  // chapters
  const byCh = {}; for (const e of past) if (e.c && e.s != null) { const x = byCh[e.c] = byCh[e.c] || { n: 0, s: 0 }; x.n++; x.s += e.s; }
  const chs = Object.keys(chapters).map(Number).sort((a, b) => a - b);
  const done = chs.filter(c => byCh[c]).length;
  h += `<div class="at-two"><div class="ot-panel at-p"><div class="ot-k">Chapters · ${done}/${chs.length} practised</div><div class="at-chs">${chs.map(c => { const x = byCh[c], v = x ? x.s / x.n : null;
      return `<a class="at-ch ${x ? "" : "is-off"}" data-l="${String(c).padStart(2, "0")} Simple Notes"><span>${c}</span><em>${atEsc((chapters[c] || {}).title || "")}</em><div class="at-bar"><i style="width:${v == null ? 0 : Math.round(100 * v)}%;background:${v == null ? "transparent" : v >= .75 ? "#2dd4bf" : v >= .5 ? "#f5c542" : "#fb7185"}"></i></div><b>${pc(v)}</b><small>${x ? x.n : ""}</small></a>`; }).join("")}</div></div>`;
  // right column: personal bests + months
  const mon = {}; for (const e of past) { const d = new Date(e.t), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; mon[k] = (mon[k] || 0) + 1; }
  const months = Array.from({ length: 12 }, (_, i) => { const d = new Date(D0.getFullYear(), D0.getMonth() - 11 + i, 1); return [`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, d.toLocaleDateString(undefined, { month: "short" })]; });
  const mmax = Math.max(1, ...months.map(([k]) => mon[k] || 0));
  const bestDay = Object.entries(per).sort((a, b) => b[1] - a[1])[0];
  const pbs = (G ? G.pbs : []).filter(p => p[2] !== "–");
  if (bestDay) pbs.unshift(["📅", "Busiest day", `${bestDay[1]} things`, fmtD(Number(bestDay[0]))]);
  h += `<div class="at-col"><div class="ot-panel at-p"><div class="ot-k">Personal bests</div>${pbs.length ? `<div class="at-pbs">${pbs.map(([i, t, v, s]) => `<div class="at-pb"><span>${i}</span><div><small>${atEsc(t)}</small><b>${atEsc(v)}</b>${s ? `<em>${atEsc(s)}</em>` : ""}</div></div>`).join("")}</div>` : `<div class="ot-muted">Your records appear here as you study.</div>`}</div>
    <div class="ot-panel at-p"><div class="ot-k">Last 12 months</div><div class="at-months">${months.map(([k, l]) => `<div title="${mon[k] || 0}"><i style="height:${Math.round(100 * (mon[k] || 0) / mmax)}%"></i><span>${l[0]}</span></div>`).join("")}</div></div></div></div>`;
  // year heatmap
  const startW = today - (52 * 7 + ((D0.getDay() + 6) % 7)) * DAY, mx = Math.max(1, ...Object.values(per));
  const cells = Math.round((today - startW) / DAY) + 1;
  h += `<div class="ot-panel at-p"><div class="ot-k">Every day this year</div><div class="at-cal">${Array.from({ length: cells }, (_, i) => { const d = startW + i * DAY, n = per[d] || 0; return `<i title="${new Date(d).toLocaleDateString()}: ${n}" style="background:${n ? `rgba(45,212,191,${0.25 + 0.75 * n / mx})` : "var(--background-modifier-border)"}"></i>`; }).join("")}</div></div>`;
  // ---- sub-tabs: Overview | Questions
  const wrap = dv.container.createDiv({ cls: "ot at" });
  const tabs = wrap.createDiv({ cls: "at-tabs" });
  const box = wrap.createDiv({ cls: "at-pane" }); box.innerHTML = h;
  box.querySelectorAll("[data-l]").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", false));
  const qpane = wrap.createDiv({ cls: "at-pane" });
  let qDone = false;
  const show = t => {
    localStorage.setItem("oc-at-tab", t);
    tabs.innerHTML = [["overview", "Overview"], ["questions", "Questions"]].map(([k, l]) => `<button class="at-tab ${t === k ? "is-on" : ""}" data-t="${k}">${l}</button>`).join("");
    tabs.querySelectorAll(".at-tab").forEach(b => b.onclick = () => show(b.dataset.t));
    box.hidden = t !== "overview"; qpane.hidden = t !== "questions";
    if (t === "questions" && !qDone) { qDone = true; drawQ(); }
  };
  // ---- Questions: every question bank and trainer, all time; click one for the breakdown, then open it
  const drawQ = async () => {
    qpane.innerHTML = `<div class="ot-muted">Loading every question bank…</div>`;
    const F = ["mechwhy.json", "usynth.json", "uspec.json", "pericyclic.json", "mechwhy-results.json", "usynth-results.json", "uspec-results.json", "peri-results.json", "chq-results.json", "questions.json", "mini-results.json",
      "papers.json", "unipapers.json", "drills.json", "predict.json", "synth.json", "stereo.json", "errors.json", "spectro.json", "tests.json", "glossary.json"];
    const V = {}; (await Promise.all(F.map(f => rj("_Data/" + f, null)))).forEach((v, i) => V[F[i]] = v);
    const len = v => Array.isArray(v) ? v.length : v && (v.qs || v.probs) ? (v.qs || v.probs).length : null;
    const last = arr => arr.length ? Math.max(...arr) : null;
    const lvBars = (items, res, sc) => [1, 2, 3, 4, 5].map(l => { const a = items.filter(x => x.lv === l), d = a.filter(x => res[x.id != null ? x.id : x.n]), sv = d.map(x => sc(res[x.id != null ? x.id : x.n])); return [`Level ${l}`, d.length, a.length, sv.length ? sv.reduce((s, v) => s + v, 0) / sv.length : null]; });
    const B = [];
    // Question Bank
    { const tot = qbank.length, rs = Object.values(qb), g = rs.reduce((s, r) => s + r.got, 0), m = rs.reduce((s, r) => s + r.marks, 0);
      const TY = { mcq: "Multiple choice", short: "Short answer", calc: "Calculation", explain: "Explain", mechanism: "Mechanism", synthesis: "Synthesis", spectroscopy: "Spectroscopy", data: "Data" };
      const det = Object.entries(TY).map(([k, t]) => { const a = qbank.filter(q => q.type === k), d = a.filter(q => qb[q.id]), gg = d.reduce((s, q) => s + qb[q.id].got, 0), mm = d.reduce((s, q) => s + qb[q.id].marks, 0); return [t, d.length, a.length, mm ? gg / mm : null]; }).filter(r => r[2]);
      B.push({ i: "❓", t: "Question Bank", p: "Question Bank", d: "exam-style, typed + auto-marked", tried: rs.length, tot, acc: m ? g / m : null, n: past.filter(e => e.k === "qbank").length, last: last(rs.map(r => r.last || 0)), det }); }
    // Chapter questions
    { const R = V["chq-results.json"] || {}, T = V["questions.json"] || {}, rs = Object.values(R), tot = Object.values(chapters).reduce((s, c) => s + (c.questions || 0), 0);
      const done = Object.values(T).reduce((s, x) => s + Object.keys(x).length, 0), g = rs.reduce((s, r) => s + r.got, 0), o = rs.reduce((s, r) => s + r.of, 0);
      const det = chs.map(c => { const r2 = Object.entries(R).filter(([id]) => id.split("-")[0] === String(c)).map(([, r]) => r), gg = r2.reduce((s, r) => s + r.got, 0), oo = r2.reduce((s, r) => s + r.of, 0); return [`Ch ${c} · ${(chapters[c] || {}).title || ""}`, Object.keys(T[c] || {}).length, (chapters[c] || {}).questions || 0, oo ? gg / oo : null, `${(chapters[c] || {}).folder}/${String(c).padStart(2, "0")} Practice Questions`]; });
      B.push({ i: "📝", t: "Chapter Questions", p: "Chapter Questions", d: `book problems · ${rs.length} auto-marked`, tried: done, tot, acc: o ? g / o : null, n: past.filter(e => e.k === "chq").length, last: last(rs.map(r => r.t || 0)), det }); }
    // Mechanism why
    { const D = V["mechwhy.json"] || { qs: [] }, R = V["mechwhy-results.json"] || {}, rs = Object.values(R), g = rs.reduce((s, r) => s + r.got, 0), o = rs.reduce((s, r) => s + r.of, 0);
      B.push({ i: "🧠", t: "Mechanism Why Questions", p: "Mechanism Why Questions", d: "explain why, 5 levels", tried: rs.length, tot: len(D), acc: o ? g / o : null, n: past.filter(e => e.k === "mechwhy").length, last: last(rs.map(r => r.t || 0)), det: lvBars(D.qs, R, r => r.of ? r.got / r.of : 0) }); }
    // Synthesis + spectroscopy problems (latest result 0/1/2)
    for (const [f, rf, i, t, k, d] of [["usynth.json", "usynth-results.json", "🧪", "Synthesis Problems", "usynth", "multi-step routes, 5 levels"], ["uspec.json", "uspec-results.json", "📈", "Spectroscopy Problems", "uspec", "structures from spectra, 5 levels"]]) {
      const D = V[f] || { probs: [] }, R = V[rf] || {}, rs = Object.values(R);
      B.push({ i, t, p: t, d, tried: rs.length, tot: len(D), acc: rs.length ? rs.reduce((s, r) => s + r.last / 2, 0) / rs.length : null, n: past.filter(e => e.k === k).length, last: last(rs.map(r => r.t || 0)), det: lvBars(D.probs, R, r => r.last / 2) });
    }
    // Pericyclic practice
    { const D = V["pericyclic.json"] || { qs: [] }, R = V["peri-results.json"] || {}, rs = Object.values(R), g = rs.reduce((s, r) => s + r.got, 0), o = rs.reduce((s, r) => s + r.of, 0);
      B.push({ i: "🔄", t: "Pericyclic practice", p: "Pericyclic Reactions", d: "frontier orbitals, 5 levels", tried: rs.length, tot: len(D), acc: o ? g / o : null, n: past.filter(e => e.k === "peri").length, last: last(rs.map(r => r.t || 0)), det: lvBars(D.qs, R, r => r.of ? r.got / r.of : 0) }); }
    // Exam papers (A-level) and University papers: scores typed in the Redo boxes (_Data/exam-prep.json)
    for (const [f, i, t, p, d] of [["papers.json", "📝", "Exam papers (A-level)", "Exam Prep", "100-mark papers, Redo 1–5"], ["unipapers.json", "🎓", "University papers", "University Papers", "university-style papers + model answers"]]) {
      const L = V[f] || [], EP = ep.papers || {};
      const per = L.map(x => { const g = Object.values(EP[x.paper] || {}).filter(y => y && y.t); const sc = g.map(y => { const m = String(y.s || "").match(/(\d+(?:\.\d+)?)\s*(?:\/\s*(\d+))?/); return m ? (m[2] ? m[1] / m[2] : m[1] / 100) : null; }).filter(v => v != null); return { x, n: g.length, best: sc.length ? Math.max(...sc) : null, last: g.length ? Math.max(...g.map(y => y.t)) : null }; });
      const tried = per.filter(r => r.n), sc = tried.map(r => r.best).filter(v => v != null);
      const det = per.map(r => [`${r.x.code} · ${r.x.title}`, r.n ? 1 : 0, 1, r.best, r.x.paper]);
      B.push({ pp: 1, i, t, p, d, tried: tried.length, tot: L.length, acc: sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : null, n: per.reduce((a, r) => a + r.n, 0), last: last(per.map(r => r.last || 0)), det });
    }
    // Mini papers
    { const R = V["mini-results.json"] || {}, rs = Object.values(R), g = rs.reduce((s, r) => s + r.got, 0), o = rs.reduce((s, r) => s + r.of, 0);
      B.push({ i: "⏱️", t: "Mini Papers", p: "Mini Papers", d: "30-mark timed papers", tried: rs.length, tot: null, unit: "papers", acc: o ? g / o : null, n: rs.length, last: last(rs.map(r => r.t || 0)) }); }
    // Mechanism drills
    { const R = dr, rs = Object.values(R), ok = rs.reduce((s, r) => s + (r.ok || 0) + 0.5 * (r.part || 0), 0), n = rs.reduce((s, r) => s + (r.n || 0), 0);
      B.push({ i: "🎯", t: "Mechanism Drills", p: "Mechanism Drills", d: "curly-arrow steps", tried: rs.length, tot: len(V["drills.json"]), acc: n ? ok / n : null, n, last: last(rs.map(r => r.last || 0)) }); }
    // activity-only trainers
    for (const [k, i, t, p, f, d] of [["daily", "🌟", "Daily 10", "Daily 10", null, "answers"], ["predict", "🔮", "Predict the Product", "Predict the Product", "predict.json", "reactions"], ["synth", "🧩", "Synthesis Puzzles", "Synthesis Puzzles", "synth.json", "routes"],
      ["errors", "🔍", "Arrow Error Spotter", "Arrow Error Spotter", "errors.json", "steps"], ["stereo", "🪞", "Stereo Trainer", "Stereo Trainer", "stereo.json", "questions"], ["spectro", "📈", "Spectroscopy Trainer", "Spectroscopy Trainer", "spectro.json", "unknowns"],
      ["tests", "🧫", "Chemical Tests", "Chemical Tests", "tests.json", "unknowns"], ["glossary", "🔤", "Glossary Quiz", "Glossary Quiz", "glossary.json", "terms"]]) {
      const a = tool(k), x = past.filter(e => e.k === k);
      B.push({ i, t, p, d: f ? `${(len(V[f]) || 0).toLocaleString()} ${d} in the pool` : "ten a day", tried: a.n, tot: null, unit: "answered", acc: a.acc, n: a.n, last: last(x.map(e => e.t)) });
    }
    const tq = B.filter(b => b.tot && !b.pp).reduce((s, b) => s + b.tot, 0), tt = B.filter(b => b.tot && !b.pp).reduce((s, b) => s + Math.min(b.tried, b.tot), 0), tn = B.reduce((s, b) => s + (b.n || 0), 0);
    const col = v => v == null ? "var(--text-faint)" : v >= .75 ? "#2dd4bf" : v >= .5 ? "#f5c542" : "#fb7185";
    let q = `<div class="at-qsum"><div><b>${tt.toLocaleString()}<small>/${tq.toLocaleString()}</small></b><span>questions tried in the banks</span></div><div><b>${tn.toLocaleString()}</b><span>answers marked, all trainers</span></div><div><b>${B.filter(b => b.tried).length}<small>/${B.length}</small></b><span>banks and trainers used</span></div></div>`;
    q += `<div class="at-qlist">${B.map((b, j) => `<div class="at-q ${b.tried ? "" : "is-off"}" data-j="${j}"><div class="at-qrow"><span class="at-i">${b.i}</span><div class="at-qt"><b>${atEsc(b.t)}</b><em>${atEsc(b.d)}${b.last ? ` · last ${fmtD(b.last)}` : ""}</em></div>
      <div class="at-qn"><b>${b.tried.toLocaleString()}</b>${b.tot ? `<small>/ ${b.tot.toLocaleString()}</small>` : `<small>${b.unit || ""}</small>`}</div>
      <div class="at-qb">${b.tot ? `<div class="at-bar"><i style="width:${Math.min(100, Math.round(100 * b.tried / b.tot))}%"></i></div>` : ""}</div>
      <div class="at-qa" style="color:${col(b.acc)}">${pc(b.acc)}</div><span class="at-qx">${b.det ? "▾" : "›"}</span></div><div class="at-qd" hidden></div></div>`).join("")}</div>
      <p class="ot-muted at-note">Accuracy is from your latest go at each question (marks gained ÷ marks available; for synthesis and spectroscopy problems Got it = 100%, Partly = 50%; for papers, your best score on each paper). Click a row for its breakdown.</p>`;
    qpane.innerHTML = q;
    qpane.querySelectorAll(".at-q").forEach(el => {
      const b = B[Number(el.dataset.j)], d = el.querySelector(".at-qd");
      el.querySelector(".at-qrow").onclick = () => {
        if (!b.det) { app.workspace.openLinkText(b.p, "", false); return; }
        if (!d.hidden) { d.hidden = true; el.classList.remove("is-open"); return; }
        d.innerHTML = `<div class="at-qdet">${b.det.map(([t, dn, tot, a, link]) => `<div class="at-dr ${link ? "is-link" : ""}" ${link ? `data-l="${atEsc(link)}"` : ""}><span>${atEsc(t)}</span><div class="at-bar"><i style="width:${tot ? Math.round(100 * Math.min(dn, tot) / tot) : 0}%"></i></div><small>${dn}/${tot}</small><b style="color:${col(a)}">${pc(a)}</b></div>`).join("")}</div><button class="ot-btn is-main at-open">Open ${atEsc(b.t)} ▶</button>`;
        d.hidden = false; el.classList.add("is-open");
        d.querySelector(".at-open").onclick = () => app.workspace.openLinkText(b.p, "", false);
        d.querySelectorAll(".at-dr.is-link").forEach(r => r.onclick = () => app.workspace.openLinkText(r.dataset.l, "", false));
      };
    });
  };
  show(localStorage.getItem("oc-at-tab") || "overview");
}
