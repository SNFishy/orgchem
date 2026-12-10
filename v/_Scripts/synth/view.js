// Synthesis puzzles.  await dv.view("_Scripts/synth")
const SY_RES = "_Data/synth-results.json";
const syEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const act = async (k, s, c) => { const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k, s, c }); await wj("_Data/activity.json", a.slice(-20000)); };
  const miss = async (src, q, a, c) => { const m = await rj("_Data/auto-mistakes.json", []); if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await wj("_Data/auto-mistakes.json", m.slice(-400)); };
  const S = JSON.parse(await ad.read("_Data/synth.json"));
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  let res = await rj(SY_RES, {}), aOnly = localStorage.getItem("oc-sy") !== "all", cur = null, picked = null;
  const root = dv.container.createDiv({ cls: "ot sy" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  const cA = bar.createEl("button", { cls: "ot-chip" }); cA.onclick = () => { aOnly = !aOnly; localStorage.setItem("oc-sy", aOnly ? "a" : "all"); next(); };
  const nb = bar.createEl("button", { cls: "ot-btn is-main", text: "New route ▶" }); nb.style.marginLeft = "auto"; nb.onclick = () => next();
  const card = root.createDiv({ cls: "ot-panel sy-card" });
  const pool = () => S.filter(x => !aOnly || x.level === "A-level");
  const drawStats = () => { const v = Object.values(res); cA.setText(aOnly ? "✓ A-level routes only" : "All routes (incl. degree)"); cA.toggleClass("is-on", aOnly);
    stats.innerHTML = `<div class="ot-stat"><b>${v.length}<small>/${pool().length}</small></b><span>routes tried</span></div><div class="ot-stat"><b>${v.length ? Math.round(100 * v.filter(r => r.last_ok).length / v.length) + "%" : "–"}</b><span>right (latest)</span></div>`; };
  const draw = () => {
    const x = cur; if (!x) { card.innerHTML = `<p class="ot-muted">No routes.</p>`; return; }
    const done = picked != null, ok = picked === x.answer;
    let chain = "";
    x.path.forEach((id, i) => {
      const hidden = x.kind === "intermediate" && i === x.hide && !done;
      chain += `<div class="sy-node ${hidden ? "is-q" : ""}">${hidden ? "<b>?</b>" : `<img src="${img(x.svgs[i])}"><span>${syEsc(x.labels[i])}</span>`}${i === 0 ? '<em>start</em>' : i === x.path.length - 1 ? '<em>target</em>' : ""}</div>`;
      if (i < x.steps.length) { const s = x.steps[i], h = x.kind === "reagent" && i === x.hide && !done; chain += `<div class="sy-step ${h ? "is-q" : ""}"><b>⟶</b><span>${h ? "?" : syEsc(s.reag)}</span>${done ? `<small>${syEsc(s.name)}</small>` : ""}</div>`; }
    });
    card.innerHTML = `<div class="sy-chain">${chain}</div>
      <div class="ot-k">${done ? (ok ? "✓ Correct" : `✗ The answer is: ${syEsc(x.answer)}`) : x.kind === "reagent" ? "Which reagents and conditions go in the gap?" : "What is the intermediate?"}</div>
      <div class="sy-opts">${x.opts.map(o => `<button class="sy-o ${done ? (o === x.answer ? "is-right" : o === picked ? "is-wrong" : "") : ""}" ${done ? "disabled" : ""}>${syEsc(o)}</button>`).join("")}</div>
      ${done ? `<div class="ot-row">${x.steps.filter(s => s.mlink).map(s => `<a class="ot-chip sy-m" data-l="${syEsc(s.mlink)}">${syEsc(s.name)} mechanism</a>`).join("")}<button class="ot-btn is-main sy-n" style="margin-left:auto">Next ▶</button></div>` : ""}`;
    card.querySelectorAll(".sy-o").forEach((b, i) => b.onclick = async () => {
      picked = x.opts[i]; const good = picked === x.answer;
      res = await rj(SY_RES, {}); const r = res[x.id] = res[x.id] || { n: 0, ok: 0 }; r.n++; if (good) r.ok++; r.last_ok = good; r.last = Date.now();
      await wj(SY_RES, res); await act("synth", good ? 1 : 0, x.chapters[0]);
      if (!good) await miss("Synthesis puzzle", `${x.labels.join(" → ")}: ${x.kind === "reagent" ? `reagents for ${x.labels[x.hide]} → ${x.labels[x.hide + 1]}` : "the intermediate"}?`, x.answer, x.chapters[0]);
      drawStats(); draw();
    });
    card.querySelectorAll(".sy-m").forEach(a => a.onclick = () => app.workspace.openLinkText(a.dataset.l, "", true));
    const n = card.querySelector(".sy-n"); if (n) n.onclick = next;
  };
  const next = () => { const L = pool(); const w = L.map(x => !res[x.id] ? 2 : res[x.id].last_ok ? 0.2 : 3); let t = Math.random() * w.reduce((a, b) => a + b, 0); cur = L[L.length - 1]; for (let i = 0; i < L.length; i++) { t -= w[i]; if (t <= 0) { cur = L[i]; break; } } picked = null; drawStats(); draw(); };
  next();
}
