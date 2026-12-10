// Mechanism drills: predict the arrows, reveal, self-mark.  await dv.view("_Scripts/drills")
// Steps: _Data/drills.json. Results: _Data/drill-results.json {stepId: {n, ok, part, miss, last, box}}
const DR_RES = "_Data/drill-results.json";
const drEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ocAct = async (k, s, c) => { let a = []; try { if (await app.vault.adapter.exists("_Data/activity.json")) a = JSON.parse(await app.vault.adapter.read("_Data/activity.json")); } catch (e) {} a.push({ t: Date.now(), k, s, c }); await app.vault.adapter.write("_Data/activity.json", JSON.stringify(a.slice(-20000))); };
  const ad = app.vault.adapter;
  await dv.view("_Scripts/automark");
  const D = JSON.parse(await ad.read("_Data/drills.json"));
  const load = async () => { try { if (await ad.exists(DR_RES)) return JSON.parse(await ad.read(DR_RES)); } catch (e) {} return {}; };
  const save = async d => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(DR_RES, JSON.stringify(d)); };
  let res = await load();
  const types = [...new Set(D.flatMap(d => d.type))].sort();
  const st = JSON.parse(localStorage.getItem("oc-dr") || "{}");
  let fT = st.t || "all", fC = st.c || "all", cur = null, shown = false, note = "", sugg = null;
  const root = dv.container.createDiv({ cls: "ot dr" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const filt = root.createDiv({ cls: "ot-panel ot-row" });
  filt.createSpan({ cls: "ot-k", text: "Practise" });
  const sT = filt.createEl("select", { cls: "dropdown" }); sT.createEl("option", { text: "Any mechanism type", value: "all" }); for (const t of types) sT.createEl("option", { text: t, value: t }); sT.value = fT;
  const sC = filt.createEl("select", { cls: "dropdown" }); sC.createEl("option", { text: "Any chapter", value: "all" }); for (const c of [...new Set(D.map(d => d.chapter))]) sC.createEl("option", { text: `Chapter ${c}`, value: String(c) }); sC.value = fC;
  const nextB = filt.createEl("button", { cls: "ot-btn is-main", text: "Next step ▶" });
  const card = root.createDiv({ cls: "ot-panel dr-card" });
  const pool = () => D.filter(d => (fT === "all" || d.type.includes(fT)) && (fC === "all" || String(d.chapter) === fC));
  // Leitner-style: never seen first, then missed, then due by box
  const pick = () => {
    const P = pool(); if (!P.length) return null;
    const now = Date.now(), w = P.map(d => { const r = res[d.id]; if (!r) return 3; const due = r.last + [0, 1, 3, 7, 16, 35][Math.min(r.box || 0, 5)] * 864e5; return now >= due ? (r.box ? 2 : 4) : 0.15; });
    let t = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) return P[i]; } return P[P.length - 1];
  };
  const img = p => { const f = app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const drawStats = () => {
    const P = pool(), seen = P.filter(d => res[d.id]), ok = seen.reduce((s, d) => s + (res[d.id].ok || 0) + 0.5 * (res[d.id].part || 0), 0), tries = seen.reduce((s, d) => s + (res[d.id].n || 0), 0);
    const mastered = P.filter(d => (res[d.id] || {}).box >= 3).length;
    stats.innerHTML = `<div class="ot-stat"><b>${seen.length}<small>/${P.length}</small></b><span>steps tried</span></div><div class="ot-stat"><b>${tries ? Math.round(100 * ok / tries) + "%" : "–"}</b><span>accuracy</span></div><div class="ot-stat"><b>${mastered}</b><span>mastered (3+ in a row)</span></div><div class="ot-stat"><b>${P.filter(d => { const r = res[d.id]; return r && Date.now() >= r.last + [0, 1, 3, 7, 16, 35][Math.min(r.box || 0, 5)] * 864e5; }).length}</b><span>due again</span></div>`;
  };
  const drawCard = () => {
    if (!cur) { card.innerHTML = `<p class="ot-muted">No steps match these filters.</p>`; return; }
    const r = res[cur.id];
    card.innerHTML = `<div class="dr-h"><div><div class="dr-t">${drEsc(cur.name)}</div><div class="ot-muted">Step ${cur.step} of ${cur.steps}: <b>${shown ? drEsc(cur.title) : "?"}</b> · ch ${cur.chapter}</div></div><div class="ot-row">${cur.type.map(t => `<span class="ot-badge is-teal">${drEsc(t)}</span>`).join("")}</div></div>
      <div class="ot-muted">${cur.reagents ? `<b>Reagents</b> ${drEsc(cur.reagents)}` : ""}${cur.conditions ? ` · <b>Conditions</b> ${drEsc(cur.conditions)}` : ""}</div>
      <div class="ot-k">${shown ? "Answer: arrows and what forms" : `Starting species: draw the ${cur.arrows} curly arrow${cur.arrows === 1 ? "" : "s"} for this step`}</div>
      <div class="ot-img"><img src="${img(shown ? cur.answer : cur.blank)}"></div>
      ${shown ? `<div class="dr-desc">${drEsc(cur.desc)}</div>${sugg ? `<div class="dr-auto">Auto-mark of your prediction: <b>${sugg.got}/${sugg.of}</b> key points (${sugg.found.length ? "found " + drEsc(sugg.found.slice(0, 6).join(", ")) : "none found"}). Suggested: <b>${{ ok: "Got it", part: "Partly", miss: "Missed" }[sugg.g]}</b>. You decide below.</div>` : ""}<div class="ot-row"><span class="ot-k">How did you do?</span><button class="ot-btn is-good ${sugg && sugg.g === "ok" ? "is-sug" : ""}" data-g="ok">✓ Got it</button><button class="ot-btn is-mid ${sugg && sugg.g === "part" ? "is-sug" : ""}" data-g="part">~ Partly</button><button class="ot-btn is-bad ${sugg && sugg.g === "miss" ? "is-sug" : ""}" data-g="miss">✗ Missed</button><a class="ot-link dr-open" data-l="${drEsc(cur.link)}">open full mechanism</a></div>`
        : `<textarea class="dr-note" rows="2" placeholder="Optional: type your prediction and it will be auto-marked (e.g. lone pair on O attacks C=O carbon; π bond breaks onto O)"></textarea><div class="ot-row"><button class="ot-btn is-main dr-rev">Reveal answer</button>${r ? `<span class="ot-muted">Last time: ${r.miss && !r.ok ? "missed" : "seen"} · box ${r.box || 0}</span>` : '<span class="ot-muted">New step</span>'}</div>`}`;
    const nt = card.querySelector(".dr-note"); if (nt) { nt.value = note; nt.oninput = () => { note = nt.value; }; }
    const rv = card.querySelector(".dr-rev"); if (rv) rv.onclick = () => {
      shown = true; sugg = null;
      if (note.trim()) { const P = cur.desc.split(/(?<=[.;])\s+/).filter(t => t.trim().length > 8).map(t => ({ t })), r = window.ocMark.mark(note, P), got = r.filter(x => x.ok).length, of = P.length; sugg = { got, of, found: r.flatMap(x => x.found), g: got >= of ? "ok" : got * 2 >= of && got > 0 ? "part" : "miss" }; }
      drawCard();
    };
    card.querySelectorAll("[data-g]").forEach(b => b.onclick = async () => {
      res = await load(); const x = res[cur.id] = res[cur.id] || { n: 0, ok: 0, part: 0, miss: 0, box: 0 };
      x.n++; x[b.dataset.g]++; x.last = Date.now(); x.box = b.dataset.g === "ok" ? (x.box || 0) + 1 : b.dataset.g === "part" ? Math.max(1, x.box || 0) : 0;
      x.type = cur.type; x.chapter = cur.chapter;
      await save(res); await ocAct("drills", b.dataset.g === "ok" ? 1 : b.dataset.g === "part" ? 0.5 : 0, cur.chapter); next();
    });
    const o = card.querySelector(".dr-open"); if (o) o.onclick = () => app.workspace.openLinkText(o.dataset.l, "", true);
  };
  const next = () => { cur = pick(); shown = false; note = ""; sugg = null; drawStats(); drawCard(); };
  sT.onchange = () => { fT = sT.value; localStorage.setItem("oc-dr", JSON.stringify({ t: fT, c: fC })); next(); };
  sC.onchange = () => { fC = sC.value; localStorage.setItem("oc-dr", JSON.stringify({ t: fT, c: fC })); next(); };
  nextB.onclick = next;
  next();
}
