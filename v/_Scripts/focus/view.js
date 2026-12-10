// Focus timer (Pomodoro).  await dv.view("_Scripts/focus")   or   {mini: true} for the Home widget
// State in localStorage "oc-focus" so it survives switching notes. Sessions: _Data/focus.json [{t, min, what}]
const FO_FILE = "_Data/focus.json", FO_KEY = "oc-focus";
const foFmt = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
if (typeof dv !== "undefined") {
  const o = input || {}, ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(x)); };
  const chapters = await rj("_Data/chapters.json", {});
  const PRESETS = [[25, 5], [50, 10], [15, 3], [90, 15]];
  const get = () => Object.assign({ run: false, mode: "focus", t0: 0, acc: 0, len: 25, brk: 5, what: "General revision", id: 0 }, JSON.parse(localStorage.getItem(FO_KEY) || "{}"));
  const put = s => localStorage.setItem(FO_KEY, JSON.stringify(s));
  const el = s => s.acc + (s.run ? Date.now() - s.t0 : 0);
  const logSession = async (s, min) => {
    if (min < 5) return;
    const F = await rj(FO_FILE, []); if (F.some(x => x.id === s.id)) return;
    F.push({ id: s.id, t: Date.now(), min: Math.round(min), what: s.what }); await wj(FO_FILE, F);
    const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k: "focus", s: null, min: Math.round(min) }); await wj("_Data/activity.json", a.slice(-20000));
  };
  const root = dv.container.createDiv({ cls: "ot fo" + (o.mini ? " is-mini" : "") });
  let F = await rj(FO_FILE, []);
  const D0 = new Date(); D0.setHours(0, 0, 0, 0);
  const sumSince = t => F.filter(x => x.t >= t).reduce((a, x) => a + x.min, 0);
  const draw = async () => {
    const s = get(), e = el(s), total = (s.mode === "focus" ? s.len : s.brk) * 60000, left = total - e;
    if (s.run && left <= 0) {
      if (s.mode === "focus") { await logSession(s, s.len); F = await rj(FO_FILE, []); try { new Notice("⏱ Focus session done. Take a break."); } catch (er) {} Object.assign(s, { mode: "break", t0: Date.now(), acc: 0 }); }
      else { try { new Notice("Break over. Ready for the next session?"); } catch (er) {} Object.assign(s, { mode: "focus", run: false, acc: 0, id: 0 }); }
      put(s); return draw();
    }
    const today = sumSince(D0.getTime()), week = sumSince(D0.getTime() - 6 * 864e5), pct = Math.min(100, 100 * e / total);
    if (o.mini) {
      root.innerHTML = `<div class="fo-mini"><span class="fo-dot ${s.run ? "is-run" : ""} ${s.mode}"></span><b>${s.run || s.acc ? foFmt(left) : "Focus"}</b><span class="ot-muted">${s.run || s.acc ? (s.mode === "focus" ? "focusing · " + s.what : "break") : `${today} min today · ${(week / 60).toFixed(1)} h this week`}</span><button class="ot-btn ${s.run ? "" : "is-main"} fo-go">${s.run ? "⏸" : s.acc ? "▶ Resume" : "▶ Start " + s.len + " min"}</button><a class="ot-link fo-open">timer</a></div>`;
    } else {
      const opts = ["General revision", "Exam paper", "Flashcards", ...Object.keys(chapters).map(n => `Ch ${n} · ${chapters[n].title}`)];
      root.innerHTML = `<div class="fo-main ${s.mode}"><div class="fo-ring" style="--p:${pct}"><div><b>${foFmt(s.run || s.acc ? left : total)}</b><span>${s.mode === "focus" ? "focus" : "break"}</span></div></div>
        <div class="fo-side"><div class="ot-k">Studying</div><select class="dropdown fo-what">${opts.map(x => `<option ${x === s.what ? "selected" : ""}>${x}</option>`).join("")}</select>
        <div class="ot-k">Length</div><div class="ot-row">${PRESETS.map(([a, b]) => `<button class="ot-chip ${s.len === a ? "is-on" : ""}" data-l="${a}" data-b="${b}">${a} / ${b}</button>`).join("")}</div>
        <div class="ot-row"><button class="ot-btn ${s.run ? "" : "is-main"} fo-go">${s.run ? "⏸ Pause" : s.acc ? "▶ Resume" : "▶ Start"}</button>${s.run || s.acc ? `<button class="ot-btn fo-stop">■ Stop and log</button><button class="ot-btn fo-skip">${s.mode === "focus" ? "Skip to break" : "Skip break"}</button>` : ""}</div></div></div>
        <div class="ot-stats"><div class="ot-stat"><b>${today}</b><span>minutes today</span></div><div class="ot-stat"><b>${(week / 60).toFixed(1)}</b><span>hours this week</span></div><div class="ot-stat"><b>${(F.reduce((a, x) => a + x.min, 0) / 60).toFixed(1)}</b><span>hours in total</span></div><div class="ot-stat"><b>${F.length}</b><span>sessions</span></div></div>
        ${F.length ? `<div class="ot-panel"><div class="ot-k">Recent sessions</div>${F.slice(-6).reverse().map(x => `<div class="fo-r"><span>${new Date(x.t).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" })}</span><b>${x.min} min</b><em>${x.what}</em></div>`).join("")}</div>` : ""}`;
    }
    const q = c => root.querySelector(c);
    q(".fo-go").onclick = () => { const s2 = get(); if (s2.run) { s2.acc = el(s2); s2.run = false; } else { if (!s2.id) s2.id = Date.now(); s2.run = true; s2.t0 = Date.now(); } put(s2); draw(); };
    if (q(".fo-open")) q(".fo-open").onclick = () => app.workspace.openLinkText("Focus Timer", "", false);
    if (q(".fo-what")) q(".fo-what").onchange = e => { const s2 = get(); s2.what = e.target.value; put(s2); };
    root.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { const s2 = get(); s2.len = Number(b.dataset.l); s2.brk = Number(b.dataset.b); put(s2); draw(); });
    if (q(".fo-stop")) q(".fo-stop").onclick = async () => { const s2 = get(); if (s2.mode === "focus") await logSession(s2, el(s2) / 60000); F = await rj(FO_FILE, []); put({ len: s2.len, brk: s2.brk, what: s2.what }); draw(); };
    if (q(".fo-skip")) q(".fo-skip").onclick = async () => { const s2 = get(); if (s2.mode === "focus") { await logSession(s2, el(s2) / 60000); F = await rj(FO_FILE, []); Object.assign(s2, { mode: "break", run: true, t0: Date.now(), acc: 0 }); } else Object.assign(s2, { mode: "focus", run: false, acc: 0, id: 0 }); put(s2); draw(); };
  };
  await draw();
  const tk = setInterval(() => { if (!root.isConnected) return clearInterval(tk); const s = get(); if (s.run) draw(); }, 1000);
}
