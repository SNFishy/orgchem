// Patched by gen_field_content.py: stats grouped by branch.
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
  // ================= Overview (website redesign) =================
  const tool = k => { const x = past.filter(e => e.k === k), s = x.filter(e => e.s != null); return { n: x.length, acc: s.length ? s.reduce((t, e) => t + e.s, 0) / s.length : null }; };
  const chs = Object.keys(chapters).map(Number).sort((a, b) => a - b);
  const byCh = {}; for (const e of past) if (e.c && e.s != null) { const x = byCh[e.c] = byCh[e.c] || { n: 0, s: 0 }; x.n++; x.s += e.s; }
  const colr = v => v == null ? "rgba(255,255,255,.12)" : v >= .75 ? "#2dd4bf" : v >= .5 ? "#f5c542" : "#fb7185";
  const lvPct = G && G.lv && G.lv.hi > G.lv.lo ? Math.max(0, Math.min(1, (G.xp - G.lv.lo) / (G.lv.hi - G.lv.lo))) : 0;
  let h = `<div class="at2-hero">
    <div class="at2-id"><div class="at2-lv"><b>${G ? G.lv.L : "–"}</b><span>LEVEL</span></div>
      <div class="at2-who"><div class="at2-title">${G ? atEsc(G.lv.title) : "All time"}</div><div class="at2-sub">${G ? `${G.xp.toLocaleString()} XP` : ""}${days.length ? ` · studying since ${fmtD(days[0])}` : " · nothing logged yet"}</div>
      ${G ? `<div class="at2-xp"><i style="width:${(100 * lvPct).toFixed(1)}%"></i></div><div class="at2-xpl">${Math.max(0, G.lv.hi - G.xp).toLocaleString()} XP to level ${G.lv.L + 1}</div>` : ""}</div></div>
    <div class="at2-kpis">${[["📅", days.length, "days studied"], ["⏱️", hrs != null ? (hrs < 10 ? hrs.toFixed(1) : Math.round(hrs)) : "–", "hours"], ["✅", past.length.toLocaleString(), "things done"], ["🎯", pc(acc), "accuracy"], ["🔥", longest, cur ? `best streak · now ${cur}` : "best streak"]]
      .map(([i, v, l]) => `<div class="at2-kpi"><span>${i}</span><b>${v}</b><em>${l}</em></div>`).join("")}</div></div>`;
  // year heatmap, full width, with month labels
  { const startW = today - (52 * 7 + ((D0.getDay() + 6) % 7)) * DAY, mx = Math.max(1, ...Object.values(per)), cells = Math.round((today - startW) / DAY) + 1, weeks = Math.ceil(cells / 7);
    const lvl = n => n === 0 ? 0 : n <= mx * .25 ? 1 : n <= mx * .5 ? 2 : n <= mx * .75 ? 3 : 4;
    let ml = "", lastM = -1; for (let w = 0; w < weeks; w++) { const m = new Date(startW + w * 7 * DAY).getMonth(); ml += `<span>${m !== lastM ? new Date(startW + w * 7 * DAY).toLocaleDateString(undefined, { month: "short" }) : ""}</span>`; lastM = m; }
    const active = Object.keys(per).filter(d => Number(d) >= startW).length;
    h += `<div class="at2-card at2-year"><div class="at2-h"><b>Your year</b><span>${active} active day${active === 1 ? "" : "s"} in the last 12 months</span><span class="at2-leg">less ${[0, 1, 2, 3, 4].map(l => `<i class="l${l}"></i>`).join("")} more</span></div>
      <div class="at2-cal-wrap"><div class="at2-ml" style="grid-template-columns:repeat(${weeks},1fr)">${ml}</div><div class="at2-cal" style="grid-template-columns:repeat(${weeks},1fr)">${Array.from({ length: cells }, (_, i) => { const d = startW + i * DAY, n = per[d] || 0; return `<i class="l${lvl(n)}${d === today ? " is-today" : ""}" title="${new Date(d).toLocaleDateString()}: ${n}"></i>`; }).join("")}</div></div></div>`; }
  // milestones
  const ms = [["🃏", "Flashcards learned", cs.learned, `of ${cs.total.toLocaleString()} · ${cs.mature} mature · ${cs.due} due`, cs.total ? cs.learned / cs.total : 0],
    ["❓", "Question bank", qAns, `of ${qTot} answered`, qTot ? qAns / qTot : 0],
    ["📝", "Papers sat", papers.length, bestPaper ? `best ${pc(bestPaper.v)}` : "no score yet", null],
    ["🏅", "Badges", badges, G ? `of ${G.B.length} started` : "", G && G.B.length ? badges / G.B.length : 0],
    ["✨", "Achievements", achieved, G ? `of ${G.A.length}` : "", G && G.A.length ? achieved / G.A.length : 0]];
  const ring = f => { const r = 22, c = 2 * Math.PI * r; return `<svg viewBox="0 0 56 56" class="at2-ring"><circle cx="28" cy="28" r="${r}" class="bg"/><circle cx="28" cy="28" r="${r}" class="fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, f || 0))}"/></svg>`; };
  h += `<div class="at2-ms">${ms.map(([i, t, v, s, f]) => `<div class="at2-m">${f != null ? `<div class="at2-rw">${ring(f)}<span>${i}</span></div>` : `<div class="at2-rw is-plain"><span>${i}</span></div>`}<div><em>${t}</em><b>${Number(v).toLocaleString()}</b><small>${s}</small></div></div>`).join("")}</div>`;
  // trainers: used ones as bars, unused as chips
  const T = AT_TOOLS.map(([k, i, t]) => ({ k, i, t, ...tool(k) })), used = T.filter(x => x.n).sort((a, b) => b.n - a.n), unused = T.filter(x => !x.n), tmax = Math.max(1, ...used.map(x => x.n));
  const trainers = `<div class="at2-card"><div class="at2-h"><b>Trainers</b><span>${used.length} of ${T.length} used · bar = answers, % = accuracy</span></div>
    ${used.length ? `<div class="at2-tl">${used.map(x => `<div class="at2-tr"><span class="at2-ti">${x.i}</span><span class="at2-tn">${atEsc(x.t)}</span><div class="at2-tb"><i style="width:${(100 * x.n / tmax).toFixed(1)}%"></i><b>${x.n.toLocaleString()}</b></div><span class="at2-ta" style="color:${colr(x.acc)}">${pc(x.acc)}</span></div>`).join("")}</div>` : `<div class="ot-muted">Nothing yet: try the Daily 10.</div>`}
    ${unused.length ? `<div class="at2-un"><span>Not tried yet</span>${unused.map(x => `<i>${x.i} ${atEsc(x.t)}</i>`).join("")}</div>` : ""}</div>`;
  // personal bests + months
  const mon = {}; for (const e of past) { const d = new Date(e.t), k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; mon[k] = (mon[k] || 0) + 1; }
  const months = Array.from({ length: 12 }, (_, i) => { const d = new Date(D0.getFullYear(), D0.getMonth() - 11 + i, 1); return [`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, d.toLocaleDateString(undefined, { month: "short" })]; });
  const mmax = Math.max(1, ...months.map(([k]) => mon[k] || 0));
  const bestDay = Object.entries(per).sort((a, b) => b[1] - a[1])[0];
  const pbs = (G ? G.pbs : []).filter(p => p[2] !== "–" && p[2] !== "0" && p[2] !== 0);
  if (bestDay) pbs.unshift(["📅", "Busiest day", `${bestDay[1]} things`, fmtD(Number(bestDay[0]))]);
  const side = `<div class="at2-col"><div class="at2-card"><div class="at2-h"><b>Personal bests</b></div>${pbs.length ? `<div class="at2-pbs">${pbs.map(([i, t, v, s]) => `<div class="at2-pb"><span>${i}</span><div><em>${atEsc(t)}</em><b>${atEsc(v)}</b>${s ? `<small>${atEsc(s)}</small>` : ""}</div></div>`).join("")}</div>` : `<div class="ot-muted">Your records appear here.</div>`}</div>
    <div class="at2-card"><div class="at2-h"><b>Last 12 months</b></div><div class="at2-mon">${months.map(([k, l]) => `<div title="${mon[k] || 0} things"><small>${mon[k] || ""}</small><i style="height:${Math.max(mon[k] ? 4 : 0, Math.round(100 * (mon[k] || 0) / mmax))}%"></i><span>${l}</span></div>`).join("")}</div></div></div>`;
  h += `<div class="at2-two">${trainers}${side}</div>`;
  // chapters as tiles
  const AT_BR = [["Organic", null, "chapters"], ["Inorganic", "inorganic", "topics"], ["Physical", "physical", "topics"], ["Analytical", "analytical", "topics"], ["Biochemistry", "biochem", "topics"]];
  for (const [bn, bf, unit] of AT_BR) { const cs = chs.filter(c => ((chapters[c] || {}).field || null) === bf); if (!cs.length) continue;
  const done = cs.filter(c => byCh[c]).length, bx = cs.map(c => byCh[c]).filter(Boolean), bn2 = bx.reduce((t, x) => t + x.n, 0), bacc = bn2 ? bx.reduce((t, x) => t + x.s, 0) / bn2 : null;
  h += `<div class="at2-card"><div class="at2-h"><b>${bn}</b><span>${done}/${cs.length} ${unit} practised · ${bn2} answer${bn2 === 1 ? "" : "s"}${bacc == null ? "" : ` · ${pc(bacc)} accuracy`}</span><span class="at2-leg"><i style="background:#fb7185"></i>&lt;50% <i style="background:#f5c542"></i>50–74% <i style="background:#2dd4bf"></i>75%+</span></div>
    <div class="at2-chs">${cs.map(c => { const x = byCh[c], v = x ? x.s / x.n : null; return `<a class="at2-ch ${x ? "" : "is-off"}" data-l="${String(c).padStart(2, "0")} Simple Notes" style="--c:${colr(v)}" title="${atEsc((chapters[c] || {}).title || "")}"><div class="at2-cht"><b>${(chapters[c] || {}).num || c}</b><span>${x ? pc(v) : "–"}</span></div><em>${atEsc((chapters[c] || {}).title || "")}</em><div class="at2-chb"><i style="width:${v == null ? 0 : Math.round(100 * v)}%"></i></div><small>${x ? `${x.n} answer${x.n === 1 ? "" : "s"}` : "not started"}</small></a>`; }).join("")}</div></div>`; }
  // ---- sub-tabs: Overview | Questions
  const wrap = dv.container.createDiv({ cls: "ot at at2" });
  const tabs = wrap.createDiv({ cls: "at-tabs" });
  const box = wrap.createDiv({ cls: "at-pane" }); box.innerHTML = h;
  requestAnimationFrame(() => box.querySelectorAll(".at2-cal-wrap").forEach(w => { w.scrollLeft = w.scrollWidth; }));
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
      const det = chs.map(c => { const r2 = Object.entries(R).filter(([id]) => id.split("-")[0] === String(c)).map(([, r]) => r), gg = r2.reduce((s, r) => s + r.got, 0), oo = r2.reduce((s, r) => s + r.of, 0); return [`${(chapters[c] || {}).field ? "Topic" : "Ch"} ${(chapters[c] || {}).num || c} · ${(chapters[c] || {}).title || ""}`, Object.keys(T[c] || {}).length, (chapters[c] || {}).questions || 0, oo ? gg / oo : null, `${(chapters[c] || {}).folder}/${String(c).padStart(2, "0")} Practice Questions`]; });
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
