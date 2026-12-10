// Study plan to the exam date.  await dv.view("_Scripts/plan")
// Settings in _Data/plan.json {exam, days:[0-6]}. Rebuilt from progress (_Data/exam-prep.json ticks + scores) every time.
const PL_FILE = "_Data/plan.json";
const PL_COLS = [["Source", "Source Notes", 2], ["Simple", "Simple Notes", 1], ["Mechs", "Mechanisms", 2], ["Cards", "Flashcards", 1], ["Questions", "Practice Questions", 2], ["Paper", "Exam Paper", 2]];
const PL_GC = n => n <= 8 ? "#f5c542" : n <= 14 ? "#f5c542" : n <= 20 ? "#f5c542" : n <= 24 ? "#f5c542" : n <= 29 ? "#4ade80" : "#f5c542";
const plEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plNum = s => { if (s == null || s === "") return null; const t = String(s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (f) return (100 * Number(f[1])) / Number(f[2]); const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o, null, 1)); };
  const day0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const box = dv.container.createDiv({ cls: "ot pl" });
  const draw = async () => {
    const S = await rj(PL_FILE, {}), chapters = await rj("_Data/chapters.json", {}), papers = await rj("_Data/papers.json", []), ep = await rj("_Data/exam-prep.json", {});
    const T = (ep.topics || {}).OC || {}, P = ep.papers || {};
    const days = S.days || [1, 2, 3, 4, 5, 6];
    let h = `<div class="ot-panel pl-set"><div class="ot-row"><span class="ot-k">Exam date</span><input type="date" class="pl-ex" value="${S.exam || ""}"><span class="ot-k" style="margin-left:14px">Study days</span>${["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d, i) => `<button class="ot-chip pl-d ${days.includes(i) ? "is-on" : ""}" data-i="${i}">${d}</button>`).join("")}</div></div>`;
    if (!S.exam) { box.innerHTML = h + `<div class="ot-panel ot-muted">Set your exam date to build the plan.</div>`; bind(S); return; }
    const today = day0(), exam = new Date(S.exam + "T00:00:00"), left = Math.round((exam - today) / 864e5);
    // tasks
    const tasks = [];
    const chs = Object.keys(chapters).map(Number).sort((a, b) => a - b);
    for (const n of chs) for (const [col, pg, w] of PL_COLS) if (!T[`${String(n).padStart(2, "0")}|${col}`]) tasks.push({ label: `${n} · ${col === "Paper" ? "Paper" : pg}`, link: `${String(n).padStart(2, "0")} ${pg}`, w: col === "Mechs" ? Math.max(1, Math.min(3, Math.round(chapters[n].mechanisms / 8))) : w, c: PL_GC(n), ch: n });
    const best = p => { const sc = Object.values(P[p.paper] || {}).map(x => plNum(x.s)).filter(v => v != null); return sc.length ? Math.max(...sc) : null; };
    const redo = papers.filter(p => p.chapter && best(p) != null && best(p) < 60).map(p => ({ label: `Redo ${p.code} (${Math.round(best(p))}%)`, path: p.paper, w: 2, c: "#fb7185", ch: p.chapter }));
    const syn = papers.filter(p => !p.chapter && !Object.keys(P[p.paper] || {}).length).map(p => ({ label: p.title.replace(/:.*/, ""), path: p.paper, w: 2, c: "#2dd4bf" }));
    // study days
    const studyDays = [];
    for (let i = 0; i < left; i++) { const d = new Date(today); d.setDate(d.getDate() + i); if (days.includes(d.getDay())) studyDays.push(d); }
    const finalN = left > 28 ? Math.min(studyDays.length, Math.round(studyDays.filter(d => (exam - d) / 864e5 <= 14).length)) : 0;
    const main = studyDays.slice(0, studyDays.length - finalN), fin = studyDays.slice(studyDays.length - finalN);
    const plan = {};
    const spread = (list, ds) => { if (!ds.length) return list.length; const tot = list.reduce((s, t) => s + t.w, 0), per = tot / ds.length; let i = 0, acc = 0; for (const t of list) { const k = ymd(ds[Math.min(ds.length - 1, i)]); (plan[k] = plan[k] || []).push(t); acc += t.w; while (acc >= per * (i + 1) - 1e-9 && i < ds.length - 1) i++; } return 0; };
    const mainList = tasks.concat(fin.length ? [] : redo.concat(syn)); const over = spread(mainList, main.length ? main : studyDays);
    if (fin.length) spread(syn.concat(redo).concat(Array.from({ length: Math.max(0, fin.length - syn.length - redo.length) }, () => ({ label: "Weak spots + mixed deck", link: "Weak Spots", w: 1, c: "#f5c542" }))), fin);
    const totW = mainList.reduce((s, t) => s + t.w, 0), perDay = main.length ? totW / main.length : 0;
    const todays = plan[ymd(today)] || [];
    h += `<div class="pl-top"><div class="ot-panel pl-count"><b>${left}</b><span>days to the exam</span><div class="ot-muted">${studyDays.length} study days · ${tasks.length} chapter steps left</div></div>
      <div class="ot-panel pl-today"><div class="ot-k">Today${days.includes(today.getDay()) ? "" : " (rest day – nothing planned)"}</div>${todays.length ? todays.map((t, i) => `<button class="pl-task" data-i="${i}" style="--c:${t.c}">▶ ${plEsc(t.label)}</button>`).join("") : `<div class="ot-muted">Nothing scheduled today${tasks.length ? "" : " – all chapter steps are ticked"}.</div>`}
      <div class="ot-muted pl-note">${perDay > 4 ? "⚠ That is a heavy load per day. Add study days or expect to skim some steps." : "Plus your due flashcards each day."}</div></div></div>`;
    // calendar: from Monday of this week to the exam (max 20 weeks shown)
    const start = new Date(today); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    h += `<div class="ot-panel pl-cal"><div class="pl-wd">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => `<span>${d}</span>`).join("")}</div>`;
    for (let w = 0; w < 20; w++) {
      const ws = new Date(start); ws.setDate(ws.getDate() + 7 * w); if (ws > exam) break;
      h += `<div class="pl-week">`;
      for (let d = 0; d < 7; d++) {
        const x = new Date(ws); x.setDate(x.getDate() + d); const k = ymd(x), past = x < today, isEx = k === S.exam, isT = k === ymd(today);
        const ts = plan[k] || [];
        h += `<div class="pl-day ${past ? "is-past" : ""} ${isT ? "is-today" : ""} ${isEx ? "is-exam" : ""} ${fin.some(f => ymd(f) === k) ? "is-final" : ""}"><div class="pl-dn">${x.getDate()}${x.getDate() === 1 || (w === 0 && d === 0) ? " " + x.toLocaleString(undefined, { month: "short" }) : ""}</div>${isEx ? `<div class="pl-exam">EXAM</div>` : ts.map(t => `<i style="--c:${t.c}" title="${plEsc(t.label)}">${plEsc(t.label)}</i>`).join("")}</div>`;
      }
      h += `</div>`;
    }
    h += `</div>`;
    box.innerHTML = h;
    bind(S);
    box.querySelectorAll(".pl-task").forEach(b => b.onclick = () => { const t = todays[Number(b.dataset.i)]; if (t.path) { const f = app.vault.getAbstractFileByPath(t.path); if (f) app.workspace.getLeaf(false).openFile(f); } else app.workspace.openLinkText(t.link, "", false); });
  };
  const bind = S => {
    const ex = box.querySelector(".pl-ex"); ex.onchange = async () => { S.exam = ex.value; await wj(PL_FILE, S); draw(); };
    box.querySelectorAll(".pl-d").forEach(b => b.onclick = async () => { const i = Number(b.dataset.i); S.days = S.days || [1, 2, 3, 4, 5, 6]; S.days = S.days.includes(i) ? S.days.filter(x => x !== i) : S.days.concat(i); await wj(PL_FILE, S); draw(); });
  };
  await draw();
  const onCh = async () => { if (!box.isConnected) return window.removeEventListener("ep-change", onCh); await draw(); };
  window.addEventListener("ep-change", onCh);
}
