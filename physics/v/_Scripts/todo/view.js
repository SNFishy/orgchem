// To-do list.  await dv.view("_Scripts/todo")   or {mini: true} on Home, {mod: "EM"} on a module page
// Tasks live in _Data/todo.json. Quick add understands: module (PS, EM, QP, MM3, SP, MPA, PAC, AP),
// dates (today, tmrw, fri, next mon, 14 dec, 2026-12-14, in 3 days), ! / !! priority, 30m / 1h time, "every day/week".
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const FILE = "_Data/todo.json";
  const mods = await PX.mods();
  const MID = Object.fromEntries(mods.flatMap(m => [[m.id.toLowerCase(), m.id], [(m.code || "").toLowerCase(), m.id], ...(m.alias || []).map(a => [a.toLowerCase(), m.id])]).filter(x => x[0]));
  const mcol = id => (mods.find(m => m.id === id) || {}).color || "#888";
  const DAY = 864e5;
  const d0 = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d; };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = iso(d0());
  const addDays = (s, n) => { const d = new Date(s + "T00:00"); d.setDate(d.getDate() + n); return iso(d); };
  const WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], MON = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const parse = raw => {
    let s = " " + raw.trim() + " "; const t = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), created: Date.now(), done: 0, pri: 0 };
    const take = re => { const m = s.match(re); if (m) s = s.replace(m[0], " "); return m; };
    let m;
    if ((m = take(/\s(!!+|!)\s/))) t.pri = m[1].length > 1 ? 2 : 1;
    if ((m = take(/\s(\d+)\s?(m|min|mins|h|hr|hrs)\s/i))) t.est = /h/i.test(m[2]) ? Number(m[1]) * 60 : Number(m[1]);
    if ((m = take(/\severy\s(day|week|weekday|month)\s/i))) t.rec = m[1].toLowerCase();
    else if ((m = take(/\s(daily|weekly)\s/i))) t.rec = m[1].toLowerCase() === "daily" ? "day" : "week";
    if ((m = take(/\s(today|tod)\s/i))) t.due = today;
    else if ((m = take(/\s(tomorrow|tmrw|tmr)\s/i))) t.due = addDays(today, 1);
    else if ((m = take(/\sin\s(\d+)\s(day|days|week|weeks)\s/i))) t.due = addDays(today, Number(m[1]) * (/week/i.test(m[2]) ? 7 : 1));
    else if ((m = take(/\s(\d{4}-\d\d-\d\d)\s/))) t.due = m[1];
    else if ((m = take(/\s(\d{1,2})(?:st|nd|rd|th)?\s(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s/i))) { const d = new Date(new Date().getFullYear(), MON.indexOf(m[2].toLowerCase()), Number(m[1])); if (d < d0()) d.setFullYear(d.getFullYear() + 1); t.due = iso(d); }
    else if ((m = take(/\s(next\s)?(sun|mon|tue|wed|thu|fri|sat)[a-z]*\s/i))) { const w = WD.indexOf(m[2].toLowerCase()); let n = (w - new Date().getDay() + 7) % 7; if (n === 0 || m[1]) n += 7; t.due = addDays(today, n); }
    for (const w of s.trim().split(/\s+/)) { const k = w.toLowerCase().replace(/[#:,]/g, ""); if (MID[k]) { t.mod = MID[k]; break; } }
    t.text = s.trim().replace(/\s+/g, " ") || raw.trim();
    return t;
  };
  let L = await PX.rj(FILE, []);
  const save = async () => PX.wj(FILE, L);
  const st = Object.assign({ view: "today", mod: o.mod || "all" }, JSON.parse(localStorage.getItem("px-todo") || "{}")); if (o.mod) st.mod = o.mod;
  const keep = () => { if (!o.mod) localStorage.setItem("px-todo", JSON.stringify({ view: st.view, mod: st.mod })); };
  const root = dv.container.createDiv({ cls: "px-todo" + (o.mini ? " is-mini" : "") });

  // smart suggestions from your progress
  const suggest = async () => {
    const S = await PX.stats(); const set = await PX.settings(); const out = [];
    const Mi = Object.values(await PX.rj("_Data/mistakes.json", {}));
    if (!S.T[`daily:${PX.today()}`]) out.push({ text: "Do today's Daily 10", open: "Daily 10", est: 10, why: "keeps your streak and spaced repetition going" });
    if (Mi.length) out.push({ text: `Redo ${Math.min(Mi.length, 15)} mistakes`, open: "Redo Mistakes", est: 15, why: `${Mi.length} waiting` });
    for (const M of mods) {
      if (st.mod !== "all" && st.mod !== M.id) continue;
      const s = S.mods[M.id]; if (!s || !s.lec) continue;
      const ex = set.exams[M.id]; const days = ex ? Math.ceil((new Date(ex) - new Date()) / DAY) : null;
      const nl = M.lectures.find(l => l.status !== "waiting" && !S.T[`read:${M.id}:${l.n}`]);
      if (nl) out.push({ mod: M.id, text: `${M.id}: read ${M.lp}${String(nl.n).padStart(2, "0")} ${nl.title}`, open: nl.page, est: 40, why: "next unread notes" });
      const unl = s.defs - s.defsL; if (unl > 0) out.push({ mod: M.id, text: `${M.id}: learn 10 definitions (${s.defsL}/${s.defs} so far)`, open: `${M.id} Definition Test`, est: 15, why: `${unl} still to learn` });
      if (s.eqns - s.eqnsL > 0) out.push({ mod: M.id, text: `${M.id}: equation recall round (${s.eqnsL}/${s.eqns})`, open: `${M.id} Equation Recall`, est: 10 });
      const sh = (M.sheets || []).find(x => x.status !== "waiting" && x.q && !S.T[`sheet:${x.id}:r1`]); if (sh) out.push({ mod: M.id, text: `${M.id}: do ${sh.title}`, open: `${M.id} Sheets`, est: 90, why: sh.a ? "answers available to check" : "" });
      if (days != null && days <= 42 && days >= 0) { const p = (M.papers || []).find(x => !S.T[`paper:${x.id}:r1`]); if (p) out.push({ mod: M.id, text: `${M.id}: sit ${p.title} timed`, open: `${M.id} Past Papers`, est: 120, why: `exam in ${days} days`, pri: 2 }); }
      const w = M.lectures.filter(l => l.status === "waiting"); if (w.length && w.length < M.lectures.length) out.push({ mod: M.id, text: `${M.id}: add ${M.lword.toLowerCase()} ${w[0].n} material when it's released`, open: w[0].page, est: 5, why: "slot ready in the vault" });
    }
    return out.filter(x => !L.some(t => !t.done && t.text === x.text)).slice(0, o.mini ? 4 : 10);
  };

  const dueLbl = t => { if (!t.due) return ""; const n = Math.round((new Date(t.due + "T00:00") - d0()) / DAY); const txt = n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : n < 0 ? `${-n} days late` : n < 7 ? new Date(t.due + "T00:00").toLocaleDateString(undefined, { weekday: "short" }) : new Date(t.due + "T00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" }); return `<span class="px-due ${n < 0 ? "is-late" : n === 0 ? "is-today" : ""}">📅 ${txt}</span>`; };
  const row = t => `<div class="px-task ${t.done ? "is-done" : ""} pri-${t.pri || 0}" data-id="${t.id}"><button class="px-cb">${t.done ? "✓" : ""}</button><div class="px-tt"><span class="px-ttx" contenteditable="${t.done ? "false" : "true"}" spellcheck="false">${esc(t.text)}</span><span class="px-tm">${t.mod ? `<span class="px-mchip" style="--c:${mcol(t.mod)}">${esc(t.mod)}</span>` : ""}${dueLbl(t)}${t.est ? `<span>⏱ ${t.est >= 60 ? (t.est / 60).toFixed(t.est % 60 ? 1 : 0) + " h" : t.est + " m"}</span>` : ""}${t.rec ? `<span>🔁 every ${t.rec}</span>` : ""}${t.pri ? `<span class="px-pri">${t.pri > 1 ? "‼ urgent" : "! important"}</span>` : ""}</span></div><div class="px-tact">${t.done ? "" : `<button data-a="tmrw" title="Push to tomorrow">⏭</button><input type="date" class="px-tdate" value="${t.due || ""}" title="Set date"><button data-a="pri" title="Priority">!</button>`}<button data-a="del" title="Delete">✕</button></div></div>`;

  const draw = async () => {
    L = await PX.rj(FILE, []);
    const scope = L.filter(t => st.mod === "all" || t.mod === st.mod);
    const open = scope.filter(t => !t.done);
    const late = open.filter(t => t.due && t.due < today), tod = open.filter(t => t.due === today), up = open.filter(t => t.due && t.due > today), some = open.filter(t => !t.due);
    const doneToday = L.filter(t => t.done && t.done >= d0().getTime()).length, doneWeek = L.filter(t => t.done && t.done >= Date.now() - 7 * DAY).length;
    const sorter = (a, b) => (b.pri || 0) - (a.pri || 0) || (a.due || "9").localeCompare(b.due || "9") || a.created - b.created;
    const set = await PX.settings();
    let h = "";
    if (!o.mini) {
      const exs = mods.filter(m => set.exams[m.id]).map(m => [m, Math.ceil((new Date(set.exams[m.id]) - new Date()) / DAY)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]);
      h += `<div class="px-td-top"><div class="ot-stat"><b>${late.length + tod.length}</b><span>for today${late.length ? ` (${late.length} late)` : ""}</span></div><div class="ot-stat"><b>${doneToday}</b><span>done today</span></div><div class="ot-stat"><b>${doneWeek}</b><span>done this week</span></div><div class="ot-stat"><b>${Math.round([...late, ...tod].reduce((a, t) => a + (t.est || 0), 0) / 6) / 10} h</b><span>planned today</span></div></div>`;
      h += exs.length ? `<div class="px-exams">${exs.map(([m, d]) => `<span class="px-exam" style="--c:${m.color}">${m.emoji} ${esc(m.id)} <b>${d}</b> days</span>`).join("")}</div>` : `<div class="ot-muted px-exams">Set exam dates on each module page (📅 Set exam date) to get countdowns and exam-aware suggestions.</div>`;
    }
    h += `<div class="px-add"><input class="px-addin" placeholder="${o.mini ? "Add a task…" : "Add a task: e.g. “EM PST4 fri ! 1h” or “QP read section 8 tmrw” or “MM3 Daily 10 every day”"}" autocomplete="off"><button class="ot-btn is-main px-addb">Add</button></div>`;
    if (!o.mini) {
      h += `<div class="px-views">${[["today", `Today ${late.length + tod.length ? `<small>${late.length + tod.length}</small>` : ""}`], ["upcoming", `Upcoming ${up.length ? `<small>${up.length}</small>` : ""}`], ["someday", `No date ${some.length ? `<small>${some.length}</small>` : ""}`], ["all", "All open"], ["done", "Done"]].map(([k, t]) => `<button class="ot-chip ${st.view === k ? "is-on" : ""}" data-v="${k}">${t}</button>`).join("")}<span class="px-sp"></span>${o.mod ? "" : `<select class="dropdown px-modf"><option value="all">All modules</option>${mods.map(m => `<option value="${m.id}" ${st.mod === m.id ? "selected" : ""}>${m.emoji} ${esc(m.id)}</option>`).join("")}</select>`}</div>`;
    }
    const sec = (t, arr) => arr.length ? `<div class="px-k px-tsec">${t}</div>${arr.sort(sorter).map(row).join("")}` : "";
    const v = o.mini ? "today" : st.view;
    let body = "";
    if (v === "today") body = sec("Overdue", late) + sec("Today", tod) + (late.length + tod.length ? "" : `<div class="px-empty-s">Nothing due today${up.length ? `. Next: <b>${esc(up.sort(sorter)[0].text)}</b>` : ""}. Add something or pick a suggestion below.</div>`) + (o.mini ? "" : sec("No date (pick some for today)", some.sort(sorter).slice(0, 5)));
    if (v === "upcoming") { const g = {}; for (const t of up.sort(sorter)) (g[t.due] = g[t.due] || []).push(t); body = Object.keys(g).sort().map(k => sec(new Date(k + "T00:00").toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" }), g[k])).join("") || `<div class="px-empty-s">Nothing scheduled.</div>`; }
    if (v === "someday") body = sec("No date", some) || `<div class="px-empty-s">Empty.</div>`;
    if (v === "all") body = sec("Overdue", late) + sec("Today", tod) + sec("Upcoming", up) + sec("No date", some);
    if (v === "done") body = sec("Done (latest first)", scope.filter(t => t.done).sort((a, b) => b.done - a.done).slice(0, 60));
    h += `<div class="px-tlist">${body}</div>`;
    const sug = await suggest();
    if (sug.length) h += `<div class="px-k px-tsec">💡 Suggested from your progress</div><div class="px-sug-list">${sug.map((x, i) => `<div class="px-sug ${x.pri ? "pri-2" : ""}"><span class="px-sug-t">${x.mod ? `<span class="px-mchip" style="--c:${mcol(x.mod)}">${esc(x.mod)}</span>` : ""}${esc(x.text.replace(/^[A-Z0-9]+: /, ""))}${x.why ? `<em>${esc(x.why)}</em>` : ""}</span><button class="ot-btn px-sm" data-s="${i}" data-a="add">＋ Today</button><button class="ot-btn px-sm" data-s="${i}" data-a="go">▶ Go</button></div>`).join("")}</div>`;
    if (!o.mini) h += `<div class="ot-row px-plan"><button class="ot-btn is-main px-planb">🗓 Plan my day</button><span class="ot-muted">Fills today with your most urgent tasks plus suggestions, up to ${set.dailyMin || 60} minutes (change it: <input class="px-dmin" type="number" min="15" step="15" value="${set.dailyMin || 60}"> min).</span></div>`;
    root.innerHTML = h;
    // events
    const inp = root.querySelector(".px-addin");
    const add = async () => { if (!inp.value.trim()) return; const t = parse(inp.value); if (!t.mod && st.mod !== "all") t.mod = st.mod; if (!t.due && (o.mini || st.view === "today")) t.due = today; L = await PX.rj(FILE, []); L.push(t); await save(); inp.value = ""; draw(); };
    inp.onkeydown = e => { if (e.key === "Enter") add(); };
    root.querySelector(".px-addb").onclick = add;
    root.querySelectorAll(".px-views [data-v]").forEach(b => b.onclick = () => { st.view = b.dataset.v; keep(); draw(); });
    const mf = root.querySelector(".px-modf"); if (mf) mf.onchange = () => { st.mod = mf.value; keep(); draw(); };
    const find = el => L.find(t => t.id === el.closest(".px-task").dataset.id);
    root.querySelectorAll(".px-cb").forEach(b => b.onclick = async () => { L = await PX.rj(FILE, []); const t = find(b); if (!t) return; if (t.done) t.done = 0; else { t.done = Date.now(); await PX.log({ k: "todo", m: t.mod, s: null, xp: PX.XP.todo }); PX.toastXP(PX.XP.todo); if (t.rec) { const n = Object.assign({}, t, { id: Date.now().toString(36) + "r", done: 0, created: Date.now(), due: addDays(t.due || today, t.rec === "day" ? 1 : t.rec === "weekday" ? (new Date().getDay() === 5 ? 3 : 1) : t.rec === "month" ? 30 : 7) }); L.push(n); } } await save(); draw(); });
    root.querySelectorAll(".px-ttx").forEach(s => s.onblur = async () => { L = await PX.rj(FILE, []); const t = find(s); if (t && s.textContent.trim() && s.textContent.trim() !== t.text) { t.text = s.textContent.trim(); await save(); } });
    root.querySelectorAll(".px-ttx").forEach(s => s.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); s.blur(); } });
    root.querySelectorAll(".px-tact button").forEach(b => b.onclick = async () => { L = await PX.rj(FILE, []); const t = find(b); if (!t) return; const a = b.dataset.a; if (a === "tmrw") t.due = addDays(today, 1); if (a === "pri") t.pri = ((t.pri || 0) + 1) % 3; if (a === "del") { if (!b.classList.contains("armed")) { b.classList.add("armed"); b.textContent = "Delete?"; setTimeout(() => { b.classList.remove("armed"); b.textContent = "✕"; }, 2500); return; } L = L.filter(x => x !== t); } await save(); draw(); });
    root.querySelectorAll(".px-tdate").forEach(i => i.onchange = async () => { L = await PX.rj(FILE, []); const t = find(i); if (t) { t.due = i.value || undefined; await save(); draw(); } });
    root.querySelectorAll(".px-sug button").forEach(b => b.onclick = async () => { const x = sug[Number(b.dataset.s)]; if (b.dataset.a === "go") return PX.open(x.open); L = await PX.rj(FILE, []); L.push({ id: Date.now().toString(36), created: Date.now(), done: 0, pri: x.pri || 0, text: x.text, mod: x.mod, due: today, est: x.est, open: x.open }); await save(); draw(); });
    const dm = root.querySelector(".px-dmin"); if (dm) dm.onchange = async () => { const s = await PX.settings(); s.dailyMin = Number(dm.value) || 60; await PX.saveSettings(s); };
    const pb = root.querySelector(".px-planb"); if (pb) pb.onclick = async () => {
      const s = await PX.settings(); let budget = s.dailyMin || 60; L = await PX.rj(FILE, []);
      const cand = L.filter(t => !t.done && (st.mod === "all" || t.mod === st.mod)).sort(sorter);
      let used = cand.filter(t => t.due && t.due <= today).reduce((a, t) => a + (t.est || 20), 0);
      for (const t of cand.filter(t => !t.due || t.due > today)) { if (used >= budget) break; if (!t.due || t.pri) { t.due = today; used += t.est || 20; } }
      for (const x of sug) { if (used >= budget) break; L.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 4), created: Date.now(), done: 0, pri: x.pri || 0, text: x.text, mod: x.mod, due: today, est: x.est, open: x.open }); used += x.est || 15; }
      await save(); st.view = "today"; keep(); draw(); new Notice(`Planned about ${Math.round(used)} minutes for today.`);
    };
    // tasks created from suggestions open their page when the text is clicked with Ctrl/Cmd or long-press
    root.querySelectorAll(".px-task").forEach(r => { const t = L.find(x => x.id === r.dataset.id); if (t && t.open) { const g = document.createElement("button"); g.textContent = "▶"; g.title = "Open"; g.onclick = () => PX.open(t.open); r.querySelector(".px-tact").prepend(g); } });
  };
  await draw();
}
