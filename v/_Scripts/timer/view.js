// Exam-day timer for a paper page.  await dv.view("_Scripts/timer", {paper, code, mins, qs: [[qNo, marks], ...]})
// Countdown + per-question laps against a marks-based target. State survives closing the note (localStorage).
// "Save score" writes the next free redo slot in _Data/exam-prep.json (same place the Exam Prep tracker uses).
const TM_EP = "_Data/exam-prep.json", TM_ACT = "_Data/activity.json";
const tmFmt = ms => { const s = Math.max(0, Math.round(Math.abs(ms) / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (ms < 0 ? "−" : "") + (h ? `${h}:${String(m).padStart(2, "0")}` : `${m}`) + `:${String(x).padStart(2, "0")}`; };
if (typeof dv !== "undefined") {
  const o = input || {}, KEY = "oc-tm-" + o.code, ad = app.vault.adapter;
  const total = o.qs.reduce((s, q) => s + q[1], 0), perMark = o.mins * 60000 / total;
  const blank = () => ({ run: false, t0: 0, acc: 0, qi: 0, lap0: 0, laps: [], done: false });
  let S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}"));
  const keep = () => localStorage.setItem(KEY, JSON.stringify(S));
  const el = () => S.acc + (S.run ? Date.now() - S.t0 : 0);
  const root = dv.container.createDiv({ cls: "ot tm" });
  let tick = null;
  const draw = () => {
    const e = el(), left = o.mins * 60000 - e, q = o.qs[S.qi], lap = e - S.lap0, tgt = q ? q[1] * perMark : 0;
    const planned = o.qs.slice(0, S.qi).reduce((s, x) => s + x[1] * perMark, 0), drift = e - lap - planned;
    if (!S.run && !e && !S.done) {
      root.innerHTML = `<div class="tm-bar"><div class="tm-big">⏱ ${o.mins} min</div><div class="tm-info"><b>Exam-day mode</b><span>${o.qs.length} questions · ${total} marks · about ${(perMark / 60000).toFixed(2)} min per mark. Press start, then <b>Next question</b> each time you move on.</span></div><button class="ot-btn is-main tm-start">▶ Start paper</button></div>`;
    } else if (!S.done) {
      root.innerHTML = `<div class="tm-bar ${left < 0 ? "is-over" : left < 10 * 60000 ? "is-warn" : ""}"><div class="tm-big">${tmFmt(left)}</div>
        <div class="tm-info"><b>Question ${q ? q[0] : "–"} · ${q ? q[1] : 0} mark${q && q[1] > 1 ? "s" : ""}</b><span>On this question <b class="${lap > tgt ? "tm-r" : ""}">${tmFmt(lap)}</b> of ${tmFmt(tgt)} · ${drift > 60000 ? `<b class="tm-r">${tmFmt(drift)} behind</b>` : drift < -60000 ? `<b class="tm-g">${tmFmt(-drift)} ahead</b>` : "on pace"}</span>
        <div class="ot-bar tm-pb"><i style="width:${Math.min(100, 100 * e / (o.mins * 60000))}%"></i></div></div>
        <div class="tm-btns"><button class="ot-btn tm-pause">${S.run ? "⏸ Pause" : "▶ Resume"}</button><button class="ot-btn is-main tm-next">${S.qi >= o.qs.length - 1 ? "Finish ■" : "Next question ▶"}</button><button class="ot-btn tm-reset" title="Reset timer">↺</button></div></div>
        <div class="tm-qs">${o.qs.map((x, i) => { const L = S.laps[i]; return `<span class="tm-q ${i === S.qi ? "is-cur" : L != null ? (L > x[1] * perMark * 1.15 ? "is-over" : "is-ok") : ""}" title="Q${x[0]} · ${x[1]} marks">${x[0]}</span>`; }).join("")}</div>`;
    } else {
      const over = o.qs.map((x, i) => [x, S.laps[i] || 0]).filter(([x, L]) => L > x[1] * perMark * 1.15).sort((a, b) => (b[1] - b[0][1] * perMark) - (a[1] - a[0][1] * perMark));
      root.innerHTML = `<div class="tm-bar is-done"><div class="tm-big">✓ ${tmFmt(e)}</div><div class="tm-info"><b>Paper finished</b><span>${e > o.mins * 60000 ? `${tmFmt(e - o.mins * 60000)} over the time allowed.` : `${tmFmt(o.mins * 60000 - e)} to spare.`} ${over.length ? `Overran on ${over.length} question${over.length > 1 ? "s" : ""}.` : "No big overruns."}</span></div>
        <div class="tm-btns"><input class="tm-score" placeholder="score e.g. 72/100"><button class="ot-btn is-good tm-save">Save score</button><button class="ot-btn tm-reset">↺ New attempt</button></div></div>
        ${over.length ? `<div class="tm-over"><span class="ot-k">Biggest overruns</span>${over.slice(0, 6).map(([x, L]) => `<span class="ot-chip">Q${x[0]} · ${tmFmt(L)} vs ${tmFmt(x[1] * perMark)}</span>`).join("")}</div>` : ""}
        <div class="tm-qs">${o.qs.map((x, i) => `<span class="tm-q ${(S.laps[i] || 0) > x[1] * perMark * 1.15 ? "is-over" : "is-ok"}" title="Q${x[0]}: ${tmFmt(S.laps[i] || 0)} (target ${tmFmt(x[1] * perMark)})">${x[0]}</span>`).join("")}</div><div class="tm-msg ot-muted"></div>`;
    }
    const b = s => root.querySelector(s);
    if (b(".tm-start")) b(".tm-start").onclick = () => { S = blank(); S.run = true; S.t0 = Date.now(); keep(); loop(); };
    if (b(".tm-pause")) b(".tm-pause").onclick = () => { if (S.run) { S.acc += Date.now() - S.t0; S.run = false; } else { S.run = true; S.t0 = Date.now(); } keep(); draw(); };
    if (b(".tm-next")) b(".tm-next").onclick = () => { const e2 = el(); S.laps[S.qi] = e2 - S.lap0; S.lap0 = e2; if (S.qi >= o.qs.length - 1) { S.acc = e2; S.run = false; S.done = true; } else S.qi++; keep(); draw(); };
    root.querySelectorAll(".tm-reset").forEach(x => x.onclick = () => { S = blank(); keep(); draw(); });
    if (b(".tm-save")) b(".tm-save").onclick = async () => {
      const sc = b(".tm-score").value.trim(); if (!sc) return;
      let d = {}; try { if (await ad.exists(TM_EP)) d = JSON.parse(await ad.read(TM_EP)); } catch (e) {}
      const P = (d.papers = d.papers || {}), t = (P[o.paper] = P[o.paper] || {}); let i = 1; while (t[i] && i < 5) i++;
      if (t[i]) { b(".tm-msg").setText("All 5 redo slots are full. Clear one in Exam Prep first."); return; }
      t[i] = { t: Date.now(), s: sc, time: Math.round(el() / 60000) };
      if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(TM_EP, JSON.stringify(d, null, 1));
      let a = []; try { if (await ad.exists(TM_ACT)) a = JSON.parse(await ad.read(TM_ACT)); } catch (e) {}
      const m = sc.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)/); a.push({ t: Date.now(), k: "paper", s: m ? Number(m[1]) / Number(m[2]) : null, c: null, p: o.code, min: Math.round(el() / 60000) }); await ad.write(TM_ACT, JSON.stringify(a.slice(-20000)));
      window.dispatchEvent(new CustomEvent("ep-change")); if (window.ocDecks) window.ocDecks.missed();
      b(".tm-msg").setText(`Saved as redo ${i} in Exam Prep.`);
    };
  };
  const loop = () => { clearInterval(tick); draw(); tick = setInterval(() => { if (!root.isConnected) { clearInterval(tick); return; } if (S.run) draw(); }, 1000); };
  loop();
}
