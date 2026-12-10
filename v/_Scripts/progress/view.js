// Weekly progress report.  await dv.view("_Scripts/decks", {silent: true}); await dv.view("_Scripts/progress")
// Reads every progress file (never writes them) and keeps one snapshot a day in _Data/progress-log.json.
const PR_TOOLS = [["cards", "🃏", "Flashcards reviewed"], ["qbank", "❓", "Question bank"], ["drills", "🎯", "Mechanism drills"], ["errors", "🔍", "Arrow errors"], ["stereo", "🪞", "Stereo trainer"],
  ["spectro", "📈", "Spectroscopy"], ["tests", "🧫", "Chemical tests"], ["glossary", "🔤", "Glossary"], ["recall", "🧠", "Recall checks"], ["paper", "📝", "Papers"],
  ["chq", "📝", "Chapter questions"], ["mechwhy", "🧠", "Mechanism why"], ["usynth", "🧪", "Synthesis problems"], ["uspec", "📈", "Spectroscopy problems"], ["peri", "🔄", "Pericyclic practice"], ["redo", "🔁", "Mistakes redone"], ["predict", "🔮", "Predict the product"], ["synth", "🧩", "Synthesis puzzles"], ["mini", "⏱️", "Mini-paper marks"], ["m3d", "🧊", "3D models"], ["srs", "🔁", "Spaced review"], ["drawmech", "✍️", "Mechanisms drawn"], ["mock", "⏱️", "Mock exams"]];
const prEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const prYMD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [act, dr, sp, rc, ep, chapters, qb, log, tb] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/drill-results.json", {}), rj("_Data/spectro-results.json", {}), rj("_Data/recall.json", {}), rj("_Data/exam-prep.json", {}), rj("_Data/chapters.json", {}), rj("_Data/qbank-results.json", {}), rj("_Data/progress-log.json", {}), rj("_Data/teachback.json", {})]);
  const D0 = new Date(); D0.setHours(0, 0, 0, 0); const today = D0.getTime(), DAY = 864e5;
  const wk0 = today - 6 * DAY, wk1 = wk0 - 7 * DAY; // this week = last 7 days incl. today
  const ev = [];
  const logged = new Set(act.map(a => a.k));
  for (const a of act) ev.push(a);
  // older tools: use their own timestamps where the activity log has none
  if (!logged.has("drills")) for (const r of Object.values(dr)) if (r.last) ev.push({ t: r.last, k: "drills", s: r.n ? (r.ok + 0.5 * r.part) / r.n : null, c: r.chapter });
  if (!logged.has("spectro")) for (const r of Object.values(sp)) if (r.t) { const g = Object.values(r.got || {}); ev.push({ t: r.t, k: "spectro", s: g.length ? g.filter(Boolean).length / g.length : null }); }
  if (!logged.has("recall")) for (const [ch, days] of Object.entries(rc)) for (const [d, ans] of Object.entries(days)) { const v = Object.values(ans), t = new Date(d + "T12:00:00").getTime(); if (!isNaN(t)) for (const x of v) ev.push({ t, k: "recall", s: x ? 1 : 0, c: Number(ch) }); }
  if (!logged.has("paper")) for (const [p, slots] of Object.entries(ep.papers || {})) for (const x of Object.values(slots)) if (x && x.t) { const m = String(x.s || "").match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)/); ev.push({ t: x.t, k: "paper", s: m ? m[1] / m[2] : null, p }); }
  // flashcards: last review date = due - interval
  let cards = [], cardStat = { total: 0, learned: 0, mature: 0, due: 0 };
  if (window.ocDecks) { try { cards = await window.ocDecks.all(); } catch (e) {} }
  for (const c of cards) { cardStat.total += c.n || 1; if (c.known && !c.sr) cardStat.learned += c.n || 1; if (!c.sr && c.kdue) { if (c.kiv >= 21) cardStat.mature++; if (c.kdue <= Date.now()) cardStat.due++; } for (const m of (c.sr || "").matchAll(/!(\d{4}-\d\d-\d\d),(\d+),\d+/g)) { const due = new Date(m[1] + "T00:00:00").getTime(), iv = Number(m[2]); cardStat.learned++; if (iv >= 21) cardStat.mature++; if (due <= today) cardStat.due++; ev.push({ t: due - iv * DAY + 12 * 36e5, k: "cards", s: null }); } }
  // snapshot (one per day; keeps a year)
  const ymd = prYMD(D0); const snap = { cards: cardStat.learned, mature: cardStat.mature, qb: Object.keys(qb).length, ev: ev.length };
  if (JSON.stringify(log[ymd]) !== JSON.stringify(snap)) { log[ymd] = snap; const keys = Object.keys(log).sort(); for (const k of keys.slice(0, Math.max(0, keys.length - 366))) delete log[k]; if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write("_Data/progress-log.json", JSON.stringify(log)); }
  const weekAgo = Object.keys(log).sort().filter(k => k <= prYMD(new Date(today - 7 * DAY))).pop();
  const inW = (e, a) => e.t >= a && e.t < a + 7 * DAY;
  const sum = (k, a) => { const x = ev.filter(e => e.k === k && inW(e, a)), s = x.filter(e => e.s != null); return { n: x.length, acc: s.length ? s.reduce((t, e) => t + e.s, 0) / s.length : null }; };
  // day counts for calendar and streak
  const per = {}; for (const e of ev) { if (e.t > today + DAY) continue; const d = new Date(e.t); d.setHours(0, 0, 0, 0); per[d.getTime()] = (per[d.getTime()] || 0) + 1; }
  let streak = 0; for (let d = per[today] ? today : today - DAY; per[d]; d -= DAY) streak++;
  const active = [0, 1, 2, 3, 4, 5, 6].map(i => wk0 + i * DAY).filter(d => per[d]).length, activeLast = [0, 1, 2, 3, 4, 5, 6].map(i => wk1 + i * DAY).filter(d => per[d]).length;
  const fmtD = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  const arrow = (a, b) => a > b ? `<em class="pr-up">▲ ${a - b}</em>` : a < b ? `<em class="pr-dn">▼ ${b - a}</em>` : `<em class="pr-eq">=</em>`;
  const pc = v => v == null ? "" : `${Math.round(100 * v)}%`;
  let h = `<div class="pr-hero"><div><div class="ot-k">Week of ${fmtD(wk0)} – ${fmtD(today)}</div><div class="pr-big">${active}<small>/7 days active</small></div><div class="ot-muted">${activeLast} last week · streak ${streak} day${streak === 1 ? "" : "s"} 🔥</div></div>
    <div class="pr-dots">${[0, 1, 2, 3, 4, 5, 6].map(i => { const d = wk0 + i * DAY; return `<div class="pr-dot ${per[d] ? "is-on" : ""}" title="${per[d] || 0} activities"><b>${new Date(d).toLocaleDateString(undefined, { weekday: "short" })[0]}</b><span>${per[d] || ""}</span></div>`; }).join("")}</div>
    <div class="pr-cards"><div><b>${cardStat.learned}</b><span>cards learned${weekAgo && log[weekAgo] ? ` (${cardStat.learned - log[weekAgo].cards >= 0 ? "+" : ""}${cardStat.learned - log[weekAgo].cards} this week)` : ""}</span></div><div><b>${cardStat.mature}</b><span>mature (21+ days)</span></div><div><b>${cardStat.due}</b><span>due now</span></div></div></div>`;
  h += `<div class="ot-panel"><div class="ot-k">This week vs last week</div><div class="pr-grid">${PR_TOOLS.map(([k, i, t]) => { const a = sum(k, wk0), b = sum(k, wk1); return `<div class="pr-t ${a.n ? "" : "is-off"}"><span class="pr-i">${i}</span><div><div class="pr-tt">${t}</div><div class="pr-n"><b>${a.n}</b>${arrow(a.n, b.n)}${a.acc != null ? `<span class="pr-acc">${pc(a.acc)}${b.acc != null ? ` <small>(was ${pc(b.acc)})</small>` : ""}</span>` : ""}</div></div></div>`; }).join("")}</div></div>`;
  // chapter accuracy this week
  const byCh = {}; for (const e of ev) if (inW(e, wk0) && e.c && e.s != null) { const x = byCh[e.c] = byCh[e.c] || { n: 0, s: 0 }; x.n++; x.s += e.s; }
  const chRows = Object.entries(byCh).filter(([, x]) => x.n >= 3).map(([c, x]) => [Number(c), x.s / x.n, x.n]).sort((a, b) => a[1] - b[1]);
  const touched = new Set(Object.keys(byCh).map(Number)), untouched = Object.keys(chapters).map(Number).filter(c => !touched.has(c));
  h += `<div class="pr-two"><div class="ot-panel"><div class="ot-k">Chapters this week (3+ answers)</div>${chRows.length ? chRows.map(([c, v, n]) => `<a class="pr-ch" data-l="${String(c).padStart(2, "0")} Simple Notes"><span>${c}</span><em>${prEsc((chapters[c] || {}).title || "")}</em><div class="ot-bar"><i style="width:${Math.round(100 * v)}%;background:${v >= .75 ? "#2dd4bf" : v >= .5 ? "#f5c542" : "#fb7185"}"></i></div><b>${pc(v)}</b><small>${n}</small></a>`).join("") : `<div class="ot-muted">Nothing scored this week yet.</div>`}</div>
    <div class="ot-panel"><div class="ot-k">For next week</div><ul class="pr-todo">${[
      chRows.length ? `Revisit <b>chapter ${chRows[0][0]}</b> (${pc(chRows[0][1])} this week): redo its drills and question bank items.` : "",
      cardStat.due ? `Clear <b>${cardStat.due}</b> due flashcards (about ${Math.ceil(cardStat.due * 8 / 60)} min).` : "",
      !sum("paper", wk0).n ? "Sit one timed paper in exam-day mode." : "",
      !sum("qbank", wk0).n ? "Do 10 question-bank questions from this week's chapters." : "",
      !sum("errors", wk0).n && !sum("drills", wk0).n ? "Do 15 minutes of mechanism drills or arrow-error spotting." : "",
      untouched.length ? `Not touched this week: ch ${untouched.slice(0, 8).join(", ")}${untouched.length > 8 ? "…" : ""}.` : "",
      Object.keys(tb).length < Object.keys(chapters).length ? "Write a teach-back for one chapter you finished." : ""].filter(Boolean).slice(0, 5).map(x => `<li>${x}</li>`).join("")}</ul></div></div>`;
  // 12-week calendar
  const start = today - (7 * 12 - 1) * DAY, mx = Math.max(1, ...Object.values(per));
  h += `<div class="ot-panel"><div class="ot-k">Last 12 weeks</div><div class="pr-cal">${Array.from({ length: 84 }, (_, i) => { const d = start + i * DAY, n = per[d] || 0; return `<i title="${fmtD(d)}: ${n}" style="background:${n ? `rgba(45,212,191,${0.2 + 0.8 * n / mx})` : "var(--background-modifier-border)"}"></i>`; }).join("")}</div></div>`;
  const box = dv.container.createDiv({ cls: "ot pr" }); box.innerHTML = h;
  box.querySelectorAll("[data-l]").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", false));
}
