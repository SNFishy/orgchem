// Revision timetable.  await dv.view("_Scripts/plan")
// Built fresh each time from: exam dates (settings), your red / yellow / green spec ratings, papers not yet sat,
// and minutes per day. Ticking a task removes it from the pool, so the rest of the plan re-flows around what is left.
// Ticks and options are saved in _My Data/plan.json.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, FILE = "_Data/plan.json", DAY = 864e5;
  const mods = await PX.mods(), SPEC = await PX.data("spec");
  const root = dv.container.createDiv({ cls: "ot px-pl" });
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const d0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const hm = m => m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? " " + (m % 60) + "m" : ""}` : `${m}m`;
  let openAll = false;

  const draw = async () => {
    const set = await PX.settings(), RG = await PX.rj("_Data/specrag.json", {}), T = await PX.ticks(), PL = Object.assign({ done: {}, perDay: 0, rest: -1 }, await PX.rj(FILE, {}));
    const perDay = PL.perDay || Math.max(60, Number(set.dailyMin) || 60), today = d0(), live = mods.filter(m => m.lectures.some(l => l.status !== "waiting"));
    const exams = live.map(m => ({ m, d: set.exams[m.id] ? new Date(set.exams[m.id] + "T00:00") : null })).map(x => Object.assign(x, { left: x.d ? Math.round((x.d - today) / DAY) : null }));
    const dated = exams.filter(x => x.d && x.left >= 0).sort((a, b) => a.d - b.d);

    // ---- pool of tasks per module
    const pool = {}; let totalMin = 0;
    for (const { m } of dated) {
      const L = []; for (const l of m.lectures) { if (l.status === "waiting") continue; const it = SPEC.filter(s => s.m === m.id && s.l === l.n && s.kind === "topic"); const sc = it.length ? it.reduce((a, s) => a + (RG[s.id] === "r" ? 3 : RG[s.id] === "y" ? 2 : RG[s.id] === "g" ? 0.4 : 1.5), 0) / it.length : 1.5;
        const reds = it.filter(s => RG[s.id] === "r").map(s => s.t), code = `${m.lp || "L"}${String(l.n).padStart(2, "0")}`, nm = `${code} ${l.title}`, col = sc >= 2.4 ? "r" : sc >= 1.7 ? "y" : sc < 1 ? "g" : "n";
        const mk = (kind, text, min, open) => ({ id: `${m.id}:${l.n}:${kind}`, mod: m.id, text, min, open, sc, col, why: reds.length ? "red: " + reds.slice(0, 3).join(", ") : "" });
        if (sc >= 2.4) L.push(mk("notes", `Relearn ${nm}`, 45, l.page), mk("defs", `${code} definitions and equations`, 30, `${m.id} Definition Test`), mk("qs", `${code} questions`, 45, l.qs));
        else if (sc >= 1.7) L.push(mk("notes", `Review ${nm}`, 30, l.page), mk("qs", `${code} questions`, 45, l.qs));
        else if (sc >= 1) L.push(mk("notes", `Review ${nm}`, 30, l.page), mk("qs", `${code} questions`, 30, l.qs));
        else L.push(mk("qs", `Quick check: ${code} questions`, 20, l.qs)); }
      L.sort((a, b) => b.sc - a.sc || (a.id < b.id ? -1 : 1));
      const papers = []; for (const p of (m.papers || []).filter(p => p.q && !T[`paper:${p.id}:r1`]).slice(-4).reverse()) { papers.push({ id: `${m.id}:p:${p.id}:sit`, mod: m.id, text: `Timed paper: ${p.title}`, min: 150, open: `${m.id} Past Papers`, col: "p", paper: 1 }, { id: `${m.id}:p:${p.id}:mark`, mod: m.id, text: `Mark it and fill in the mistake log: ${p.title}`, min: 45, open: p.work, col: "p", paper: 1 }); }
      const fin = [{ id: `${m.id}:final`, mod: m.id, text: `Formula sheet, mistake log and red topics: final run-through`, min: 60, open: `${m.id} Look Up`, col: "p", final: 1 }];
      pool[m.id] = { L: L.filter(t => !PL.done[t.id]), P: papers.filter(t => !PL.done[t.id]), F: fin.filter(t => !PL.done[t.id]) };
      totalMin += [...pool[m.id].L, ...pool[m.id].P, ...pool[m.id].F].reduce((a, t) => a + t.min, 0);
    }
    // ---- schedule day by day
    const days = []; const last = dated.length ? dated[dated.length - 1].d : today; let cap = 0;
    for (let d = new Date(today); d <= last && days.length < 200; d.setDate(d.getDate() + 1)) {
      const day = { d: new Date(d), tasks: [], exams: dated.filter(x => +x.d === +d).map(x => x.m), free: 0 }; days.push(day);
      if (d.getDay() === PL.rest || day.exams.length) { day.rest = d.getDay() === PL.rest && !day.exams.length; continue; }
      let room = perDay; cap += perDay; let guard = 0;
      while (room >= 20 && guard++ < 30) {
        let best = null, bestV = 0;
        for (const x of dated) { const left = Math.round((x.d - d) / DAY); if (left <= 0) continue; const p = pool[x.m.id]; const rem = [...p.L, ...p.P, ...p.F].reduce((a, t) => a + t.min, 0); if (!rem) continue; const v = rem / left * (left <= 3 ? 2 : 1); if (v > bestV && !(day.n && day.n[x.m.id] >= 3 && dated.length > 1 && left > 3)) { bestV = v; best = x; } }
        if (!best) break; const p = pool[best.m.id], left = Math.round((best.d - d) / DAY);
        let t = null; if (left === 1 && p.F.length) t = p.F.shift(); else if (p.P.length && (left <= 12 || !p.L.length) && p.P[0].min <= room + 15) t = p.P.shift(); else if (p.L.length) t = p.L.shift(); else if (p.P.length && p.P[0].min <= room + 15) t = p.P.shift(); else if (p.F.length && left <= 2) t = p.F.shift();
        if (!t) { day.n = day.n || {}; day.n[best.m.id] = 99; if (Object.keys(day.n).length >= dated.length && Object.values(day.n).every(v => v >= 3)) break; continue; }
        day.tasks.push(t); room -= t.min; day.n = day.n || {}; day.n[best.m.id] = (day.n[best.m.id] || 0) + 1;
      }
      day.free = Math.max(0, room);
    }
    const leftover = Object.values(pool).reduce((a, p) => a + [...p.L, ...p.P, ...p.F].reduce((b, t) => b + t.min, 0), 0);
    const doneToday = Object.entries(PL.done).filter(([k, v]) => v >= +today).length;

    // ---- render
    const taskRow = t => { const M = mods.find(m => m.id === t.mod); return `<div class="px-pl-t c-${t.col}" style="--c:${M.color}"><input type="checkbox" data-id="${esc(t.id)}"><span class="px-pl-m">${M.emoji} ${M.id}</span><a data-l="${esc(t.open || "")}">${esc(t.text)}</a>${t.why ? `<em>${esc(t.why)}</em>` : ""}<b>${hm(t.min)}</b></div>`; };
    const dayHead = (day, i) => `${i === 0 ? "Today" : i === 1 ? "Tomorrow" : day.d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}`;
    let body = "", wk = null;
    days.forEach((day, i) => { const w = iso(new Date(day.d.getFullYear(), day.d.getMonth(), day.d.getDate() - ((day.d.getDay() + 6) % 7)));
      if (i > 0 && w !== wk) { if (wk && i > 1) body += `</details>`; const end = new Date(w + "T00:00"); end.setDate(end.getDate() + 6); const mins = days.filter((x, j) => j > 0 && iso(new Date(x.d.getFullYear(), x.d.getMonth(), x.d.getDate() - ((x.d.getDay() + 6) % 7))) === w).reduce((a, x) => a + x.tasks.reduce((b, t) => b + t.min, 0), 0); body += `<details class="px-pl-w" ${openAll || i <= 7 ? "open" : ""}><summary><b>Week of ${new Date(w + "T00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" })}</b><small>${hm(mins)} planned</small></summary>`; }
      wk = w; const mins = day.tasks.reduce((a, t) => a + t.min, 0);
      body += `<div class="px-pl-d ${i === 0 ? "is-today" : ""}"><header><b>${dayHead(day, i)}</b>${day.exams.map(m => `<span class="px-pl-ex" style="--c:${m.color}">🏛 ${m.id} EXAM</span>`).join("")}<small>${day.exams.length ? "" : day.rest ? "rest day" : mins ? hm(mins) : "nothing left to plan"}</small>${i === 0 && day.tasks.length ? `<button class="ot-btn px-sm px-pl-todo">＋ Add to my To-Do</button>` : ""}</header>${day.tasks.map(taskRow).join("")}</div>`; });
    if (wk && days.length > 1) body += `</details>`;
    const need = dated.length ? Math.ceil(totalMin / Math.max(1, days.filter(d => !d.rest && !d.exams.length).length) / 15) * 15 : 0;
    root.innerHTML = `<div class="px-pl-top"><div class="px-pl-ex-row">${exams.map(x => `<label class="px-pl-exam" style="--c:${x.m.color}"><span>${x.m.emoji} ${x.m.id} exam</span><input type="date" data-mod="${x.m.id}" value="${set.exams[x.m.id] || ""}"><b>${x.left == null ? "set a date" : x.left < 0 ? "done" : x.left === 0 ? "today" : x.left + " days"}</b></label>`).join("")}</div>
        <div class="px-pl-opts"><div class="px-fo-step"><span>Study time per day</span><div><button data-d="-15">−</button><b>${hm(perDay)}</b><button data-d="15">+</button></div></div>
          <div class="px-fo-f"><label>Rest day</label><div class="px-fo-mods">${[[-1, "None"], [6, "Sat"], [0, "Sun"], [5, "Fri"]].map(([v, l]) => `<button class="ot-chip ${PL.rest === v ? "is-on" : ""}" data-rest="${v}">${l}</button>`).join("")}</div></div>
          <div class="px-pl-sum">${dated.length ? `<span><b>${hm(totalMin)}</b> of work left</span><span><b>${hm(need)}</b> a day needed</span><span><b>${doneToday}</b> done today</span>` : ""}</div></div>
        ${!dated.length ? `<p class="px-pl-warn">Set at least one exam date above and the timetable builds itself.</p>` : leftover > 0 ? `<p class="px-pl-warn">⚠ ${hm(leftover)} of work does not fit before the exams at ${hm(perDay)} a day. Raise the daily time to about ${hm(need + 15)}, or accept that green topics get skipped.</p>` : `<p class="px-pl-ok">✓ Everything fits. Red topics come first, timed papers in the last 12 days before each exam, and a final run-through the day before.</p>`}</div>
      <div class="px-pl-days">${body}</div>${days.length > 8 ? `<button class="ot-btn px-sm px-pl-all">${openAll ? "Collapse later weeks" : "Open every week"}</button>` : ""}`;
    PX.link(root);
    const savePL = async f => { const cur = Object.assign({ done: {}, perDay: 0, rest: -1 }, await PX.rj(FILE, {})); f(cur); await PX.wj(FILE, cur); draw(); };
    root.querySelectorAll("input[type=date]").forEach(i => i.onchange = async () => { const s = await PX.settings(); if (i.value) s.exams[i.dataset.mod] = i.value; else delete s.exams[i.dataset.mod]; await PX.saveSettings(s); draw(); });
    root.querySelectorAll(".px-fo-step button").forEach(b => b.onclick = () => savePL(c => { c.perDay = Math.max(30, Math.min(720, perDay + Number(b.dataset.d))); }));
    root.querySelectorAll("[data-rest]").forEach(b => b.onclick = () => savePL(c => { c.rest = Number(b.dataset.rest); }));
    root.querySelectorAll(".px-pl-t input").forEach(c => c.onchange = async () => { c.closest(".px-pl-t").classList.add("is-done"); await PX.log({ k: "plan", m: c.dataset.id.split(":")[0], s: null, xp: 15 }); PX.toastXP(15); setTimeout(() => savePL(p => { p.done[c.dataset.id] = Date.now(); }), 350); });
    const td = root.querySelector(".px-pl-todo"); if (td) td.onclick = async () => { const L = await PX.rj("_Data/todo.json", []); let n = 0; for (const t of days[0].tasks) { const text = `${t.mod}: ${t.text}`; if (L.some(x => !x.done && x.text === text)) continue; L.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), created: Date.now(), done: 0, pri: t.col === "r" ? 1 : 0, text, mod: t.mod, due: PX.today(), est: t.min, open: t.open }); n++; } await PX.wj("_Data/todo.json", L); new Notice(n ? `${n} task${n === 1 ? "" : "s"} added to To-Do for today` : "Already in your To-Do"); };
    const al = root.querySelector(".px-pl-all"); if (al) al.onclick = () => { openAll = !openAll; draw(); };
  };
  await draw();
}
