// Isomer & stereo trainer.  await dv.view("_Scripts/stereo")
// Data: _Data/stereo.json (kind count|isomers|rs|ez|chiral). Results: _Data/stereo-results.json {id: {n, ok, last, kind}}
const SX_RES = "_Data/stereo-results.json", SX_ACT = "_Data/activity.json";
const SX_K = { count: "Count chirality centres", isomers: "How many stereoisomers?", rs: "R or S?", ez: "E or Z?", chiral: "Chiral or meso?" };
const sxEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const S = JSON.parse(await ad.read("_Data/stereo.json"));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  let res = await rj(SX_RES, {}), kind = localStorage.getItem("oc-sx") || "mix", cur = null, given = null, streak = 0;
  const root = dv.container.createDiv({ cls: "ot sx" });
  const stats = root.createDiv({ cls: "sx-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  const kB = {}; for (const [k, t] of [["mix", "🔀 Mixed"], ...Object.entries(SX_K)]) { const b = kB[k] = bar.createEl("button", { cls: "ot-chip", text: t }); b.onclick = () => { kind = k; localStorage.setItem("oc-sx", k); next(); }; }
  const card = root.createDiv({ cls: "ot-panel sx-card" });
  const pool = () => S.filter(x => kind === "mix" || x.kind === kind);
  const drawStats = () => {
    stats.innerHTML = Object.entries(SX_K).map(([k, t]) => { const r = Object.values(res).filter(x => x.kind === k), n = r.reduce((s, x) => s + x.n, 0), ok = r.reduce((s, x) => s + x.ok, 0), p = n ? Math.round(100 * ok / n) : null;
      return `<div class="sx-st ${kind === k ? "is-on" : ""}"><span>${t}</span><b style="color:${p == null ? "var(--text-faint)" : p >= 75 ? "#2dd4bf" : p >= 50 ? "#f5c542" : "#fb7185"}">${p == null ? "–" : p + "%"}</b><em>${n} tries</em></div>`; }).join("") + `<div class="sx-st"><span>Streak</span><b>${streak}🔥</b><em>in a row</em></div>`;
    for (const k in kB) kB[k].toggleClass("is-on", k === kind);
  };
  const choices = x => x.kind === "rs" ? ["R", "S"] : x.kind === "ez" ? ["E", "Z"] : x.kind === "chiral" ? ["chiral", "achiral"] : x.kind === "count" ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 6, 8, 16];
  const prompt = x => ({ count: "How many chirality centres does this molecule have?", isomers: "What is the total number of stereoisomers of this compound (including E/Z and meso forms)?", rs: "Is the highlighted chirality centre R or S?", ez: "Is the highlighted double bond E or Z?", chiral: "This molecule has two or more chirality centres (highlighted). Is the molecule chiral, or achiral (meso)?" })[x.kind];
  const draw = () => {
    if (!cur) { card.innerHTML = `<p class="ot-muted">Nothing here.</p>`; return; }
    const x = cur, done = given != null, ok = String(given) === String(x.answer);
    card.innerHTML = `<div class="sx-h"><div><div class="ot-k">${SX_K[x.kind]}</div><div class="sx-name">${sxEsc(x.name)}</div></div>${x.chapters && x.chapters.length ? `<span class="ot-muted">ch ${x.chapters.slice(0, 4).join(", ")}</span>` : ""}</div>
      <div class="ot-img sx-img"><img src="${img(done ? x.a : x.q)}"></div>
      <div class="sx-p">${prompt(x)}</div>
      <div class="sx-ch">${choices(x).map(c => `<button class="sx-b ${done ? (String(c) === String(x.answer) ? "is-right" : String(c) === String(given) ? "is-wrong" : "") : ""}" data-c="${c}" ${done ? "disabled" : ""}>${c === "achiral" ? "achiral (meso)" : c}</button>`).join("")}</div>
      ${done ? `<div class="sx-ex ${ok ? "" : "is-bad"}"><b>${ok ? "✓ Correct." : `✗ The answer is ${x.answer}.`}</b> ${sxEsc(x.explain)}</div><div class="ot-row">${x.link ? `<a class="ot-link sx-3d">open ${sxEsc(x.name)} in 3D</a>` : ""}<button class="ot-btn is-main sx-next" style="margin-left:auto">Next ▶</button></div>` : ""}`;
    card.querySelectorAll(".sx-b").forEach(b => b.onclick = async () => {
      given = b.dataset.c; const good = String(given) === String(x.answer); streak = good ? streak + 1 : 0;
      res = await rj(SX_RES, {}); const r = res[x.id] = res[x.id] || { n: 0, ok: 0, kind: x.kind }; r.n++; if (good) r.ok++; r.last = Date.now(); r.last_ok = good;
      await wj(SX_RES, res); const a = await rj(SX_ACT, []); a.push({ t: Date.now(), k: "stereo", s: good ? 1 : 0, c: (x.chapters || [])[0] }); await wj(SX_ACT, a.slice(-20000));
      drawStats(); draw();
    });
    const nx = card.querySelector(".sx-next"); if (nx) nx.onclick = next;
    const d3 = card.querySelector(".sx-3d"); if (d3) d3.onclick = () => app.workspace.openLinkText("07 Molecules/" + x.link, "", true);
  };
  const next = () => {
    const P = pool(); const w = P.map(x => { const r = res[x.id]; return !r ? 2 : r.last_ok ? 0.3 : 3; });
    let t = Math.random() * w.reduce((a, b) => a + b, 0); cur = P[P.length - 1]; for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) { cur = P[i]; break; } }
    given = null; drawStats(); draw();
  };
  next();
}
