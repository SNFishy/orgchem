// Revision planner: pick a goal date, minutes a day and study days; it builds a day-by-day plan weighted to your weakest chapters.
// Settings: _Data/planner.json {goal, mins, days:[0-6], done:{ymd:{i:1}}}. Weakness comes from _Data/activity.json (every trainer logs {t,k,s,c}).
const PN_FILE = "_Data/planner.json";
const pnEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const NN = n => String(n).padStart(2, "0");
  const box = dv.container.createDiv({ cls: "ot pn" });
  const draw = async () => {
    const S = Object.assign({ goal: "", mins: 60, days: [1, 2, 3, 4, 5, 6], done: {} }, await rj(PN_FILE, {}));
    const [chapters, act] = await Promise.all([rj("_Data/chapters.json", {}), rj("_Data/activity.json", [])]);
    const chs = Object.keys(chapters).map(Number).sort((a, b) => a - b);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    // weakness per chapter: low accuracy, few answers and a long time since you last practised it all push it up
    const st = {}; for (const c of chs) st[c] = { n: 0, s: 0, last: 0 };
    for (const a of act) if (a.c && st[a.c]) { const x = st[a.c]; x.last = Math.max(x.last, a.t || 0); if (a.s != null) { x.n++; x.s += a.s; } }
    const W = {}; for (const c of chs) { const x = st[c], acc = x.n ? x.s / x.n : null, conf = Math.min(1, x.n / 15), age = x.last ? Math.min(1, (today - x.last) / (30 * 864e5)) : 1;
      W[c] = { acc, n: x.n, w: 0.25 + (acc == null ? 0.75 : (1 - acc) * conf + 0.75 * (1 - conf)) + 0.35 * age }; }
    const weakest = chs.slice().sort((a, b) => W[b].w - W[a].w);
    let h = `<div class="ot-panel pn-set"><label>Goal date <input type="date" class="pn-goal" value="${S.goal}"></label>
      <label>Minutes a day <select class="pn-mins">${[30, 45, 60, 90, 120, 180].map(m => `<option ${S.mins == m ? "selected" : ""}>${m}</option>`).join("")}</select></label>
      <span class="pn-days">${["S", "M", "T", "W", "T", "F", "S"].map((d, i) => `<button class="pn-d ${S.days.includes(i) ? "is-on" : ""}" data-d="${i}">${d}</button>`).join("")}</span></div>`;
    if (!S.goal) { box.innerHTML = h + `<div class="ot-panel pn-empty">Pick a goal date, such as your exam or a mock, and your plan appears here.</div>`; bind(S); return; }
    const goal = new Date(S.goal + "T00:00:00"), left = Math.round((goal - today) / 864e5);
    if (left < 1) { box.innerHTML = h + `<div class="ot-panel pn-empty">That date has passed. Pick a date in the future.</div>`; bind(S); return; }
    const days = []; for (let i = 0; i < left; i++) { const d = new Date(today); d.setDate(d.getDate() + i); if (S.days.includes(d.getDay())) days.push(d); }
    const blocks = Math.max(1, Math.floor(S.mins / 25));
    // task ladder per chapter visit
    const LADDER = [["Read", "Simple Notes", "📖", 25], ["Flashcards", "Flashcards", "🃏", 15], ["Questions", "Practice Questions", "❓", 30], ["Mechanisms", "Mechanisms", "🎯", 25], ["Exam paper", "Exam Paper", "📝", 45]];
    const visits = {}, lastDay = {}; for (const c of chs) { visits[c] = W[c].n > 20 ? 2 : W[c].n > 5 ? 1 : 0; lastDay[c] = -99; }
    const plan = days.map((d, di) => {
      const final = (goal - d) / 864e5 <= 7, items = [];
      if (final) {
        items.push({ t: "Mini-paper", ch: 0, l: "Mini Papers", i: "⏱️", m: 30, note: "30 marks across all chapters" });
        if (blocks > 1) { const c = weakest[di % Math.min(6, weakest.length)]; items.push({ t: "Questions", ch: c, l: `${NN(c)} Practice Questions`, i: "❓", m: 30 }); }
        if (blocks > 2) items.push({ t: "Flashcards", ch: 0, l: "Weekly Interleaved Deck", i: "🃏", m: 20, note: "mixed deck" });
        return { d, items, final };
      }
      const used = new Set();
      for (let b = 0; b < blocks; b++) {
        if (b === blocks - 1 && blocks > 1 && di % 3 === 2) { items.push({ t: "Daily 10", ch: 0, l: "Daily 10", i: "🌟", m: 15, note: "mixed recall" }); continue; }
        let best = null, bs = -1; for (const c of chs) { if (used.has(c)) continue; const gap = di - lastDay[c], sc = W[c].w * Math.min(gap, 10) / (1 + 0.15 * visits[c]); if (sc > bs) { bs = sc; best = c; } }
        used.add(best); lastDay[best] = di; const step = LADDER[Math.min(visits[best], LADDER.length - 1)]; visits[best]++;
        items.push({ t: step[0], ch: best, l: `${NN(best)} ${step[1]}`, i: step[2], m: step[3] });
      }
      return { d, items, final };
    });
    const k0 = ymd(today), P0 = plan.find(p => ymd(p.d) === k0), doneT = S.done[k0] || {};
    const row = (it, k, j, big) => { const ok = (S.done[k] || {})[j]; return `<div class="pn-it ${ok ? "is-done" : ""} ${big ? "is-big" : ""}"><button class="pn-tick" data-k="${k}" data-j="${j}">${ok ? "✓" : ""}</button><span class="pn-i">${it.i}</span><a data-l="${pnEsc(it.l)}">${it.ch ? `<b>Ch ${it.ch}</b> ${pnEsc((chapters[it.ch] || {}).title || "")}` : `<b>${pnEsc(it.t)}</b>`}</a><em>${pnEsc(it.t)}${it.note ? " · " + pnEsc(it.note) : ""}</em><small>${it.m} min</small></div>`; };
    h += `<div class="pn-top"><div class="ot-panel pn-count"><b>${left}</b><span>days to ${goal.toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span><div>${days.length} study days · ${blocks} block${blocks > 1 ? "s" : ""} a day</div></div>
      <div class="ot-panel pn-today"><div class="ot-k">Today</div>${P0 ? P0.items.map((it, j) => row(it, k0, j, true)).join("") : `<div class="pn-rest">Rest day. Your next session is ${plan[0] ? plan[0].d.toLocaleDateString(undefined, { weekday: "long" }) : "soon"}.</div>`}</div></div>`;
    h += `<div class="ot-panel"><div class="ot-k">Weakest chapters first</div><div class="pn-weak">${weakest.slice(0, 8).map(c => `<a class="pn-w" data-l="${NN(c)} Simple Notes"><span>${c}</span><em>${pnEsc((chapters[c] || {}).title || "")}</em><b>${W[c].acc == null ? "not started" : Math.round(100 * W[c].acc) + "%"}</b></a>`).join("")}</div></div>`;
    h += `<div class="ot-panel"><div class="ot-k">Next 14 study days</div><div class="pn-list">${plan.filter(p => ymd(p.d) !== k0).slice(0, 14).map(p => { const k = ymd(p.d);
      return `<div class="pn-day ${p.final ? "is-final" : ""}"><div class="pn-dl"><b>${p.d.toLocaleDateString(undefined, { weekday: "short" })}</b><span>${p.d.getDate()} ${p.d.toLocaleDateString(undefined, { month: "short" })}</span>${p.final ? "<i>final week</i>" : ""}</div><div class="pn-dt">${p.items.map((it, j) => row(it, k, j)).join("")}</div></div>`; }).join("")}</div></div>`;
    box.innerHTML = h; bind(S);
  };
  const bind = S => {
    const save = async () => { await wj(PN_FILE, S); await draw(); };
    box.querySelector(".pn-goal").onchange = e => { S.goal = e.target.value; save(); };
    box.querySelector(".pn-mins").onchange = e => { S.mins = Number(e.target.value); save(); };
    box.querySelectorAll(".pn-d").forEach(b => b.onclick = () => { const d = Number(b.dataset.d); S.days = S.days.includes(d) ? S.days.filter(x => x !== d) : [...S.days, d].sort(); if (!S.days.length) S.days = [d]; save(); });
    box.querySelectorAll(".pn-tick").forEach(b => b.onclick = () => { const k = b.dataset.k, j = b.dataset.j; S.done[k] = S.done[k] || {}; if (S.done[k][j]) delete S.done[k][j]; else S.done[k][j] = 1; save(); });
    box.querySelectorAll("[data-l]").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", false));
  };
  await draw();
}
