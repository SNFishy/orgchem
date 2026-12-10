// Predict the product.  await dv.view("_Scripts/predict")
const PP_RES = "_Data/predict-results.json";
const ppEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const act = async (k, s, c) => { const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k, s, c }); await wj("_Data/activity.json", a.slice(-20000)); };
  const miss = async (src, q, a, c) => { const m = await rj("_Data/auto-mistakes.json", []); if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await wj("_Data/auto-mistakes.json", m.slice(-400)); };
  const P = JSON.parse(await ad.read("_Data/predict.json"));
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  let res = await rj(PP_RES, {}), ch = localStorage.getItem("oc-pp") || "all", cur = null, order = [], picked = null, streak = 0;
  const root = dv.container.createDiv({ cls: "ot pp" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  bar.createSpan({ cls: "ot-k", text: "Chapter" });
  const sC = bar.createEl("select", { cls: "dropdown" }); sC.createEl("option", { text: "All chapters", value: "all" }); for (const c of [...new Set(P.map(p => p.chapter))]) sC.createEl("option", { text: `Chapter ${c}`, value: String(c) }); sC.value = ch;
  const card = root.createDiv({ cls: "ot-panel pp-card" });
  const pool = () => P.filter(p => ch === "all" || String(p.chapter) === ch);
  const drawStats = () => { const v = Object.values(res), n = v.reduce((s, r) => s + r.n, 0), ok = v.reduce((s, r) => s + r.ok, 0);
    stats.innerHTML = `<div class="ot-stat"><b>${v.length}<small>/${P.length}</small></b><span>reactions tried</span></div><div class="ot-stat"><b>${n ? Math.round(100 * ok / n) + "%" : "–"}</b><span>accuracy</span></div><div class="ot-stat"><b>${streak}🔥</b><span>streak</span></div>`; };
  const draw = () => {
    const x = cur; if (!x) { card.innerHTML = `<p class="ot-muted">Nothing here.</p>`; return; }
    const done = picked != null;
    card.innerHTML = `<div class="pp-h"><span class="ot-muted">ch ${x.chapter} · ${x.type.map(ppEsc).join(", ")}</span>${done ? `<b>${ppEsc(x.name)}</b>` : ""}</div>
      <div class="pp-eq"><figure><img src="${img(x.rsvg)}"><figcaption>${ppEsc(x.rname)}</figcaption></figure><div class="pp-arrow"><span>${ppEsc(x.reagents)}</span><b>⟶</b><small>${ppEsc(x.conditions)}</small></div><div class="pp-q">?</div></div>
      <div class="ot-k">${done ? (picked === 0 ? "✓ Correct" : "✗ Not this one: the green one is the product") : "Which is the main organic product?"}</div>
      <div class="pp-opts">${order.map(i => { const o = x.opts[i]; return `<button class="pp-o ${done ? (i === 0 ? "is-right" : i === picked ? "is-wrong" : "") : ""}" data-i="${i}" ${done ? "disabled" : ""}><img src="${img(o.svg)}">${done && o.name ? `<span>${ppEsc(o.name)}</span>` : ""}</button>`; }).join("")}</div>
      ${done ? `<div class="ot-row"><a class="ot-link pp-m">open the mechanism</a><button class="ot-btn is-main pp-n" style="margin-left:auto">Next ▶</button></div>` : ""}`;
    card.querySelectorAll(".pp-o").forEach(b => b.onclick = async () => {
      picked = Number(b.dataset.i); const ok = picked === 0; streak = ok ? streak + 1 : 0;
      res = await rj(PP_RES, {}); const r = res[x.id] = res[x.id] || { n: 0, ok: 0 }; r.n++; if (ok) r.ok++; r.last = Date.now(); r.last_ok = ok; r.ch = x.chapter;
      await wj(PP_RES, res); await act("predict", ok ? 1 : 0, x.chapter);
      if (!ok) await miss("Predict the product", `Product of ${x.rname || "the starting material"} + ${x.reagents}${x.conditions ? " (" + x.conditions + ")" : ""}?`, x.pname || x.p, x.chapter);
      drawStats(); draw();
    });
    const m = card.querySelector(".pp-m"); if (m) m.onclick = () => app.workspace.openLinkText(x.link, "", true);
    const n = card.querySelector(".pp-n"); if (n) n.onclick = next;
  };
  const next = () => { const L = pool(); const w = L.map(x => !res[x.id] ? 2 : res[x.id].last_ok ? 0.3 : 3); let t = Math.random() * w.reduce((a, b) => a + b, 0); cur = L[L.length - 1]; for (let i = 0; i < L.length; i++) { t -= w[i]; if (t <= 0) { cur = L[i]; break; } }
    order = [0, 1, 2, 3].sort(() => Math.random() - 0.5); picked = null; drawStats(); draw(); };
  sC.onchange = () => { ch = sC.value; localStorage.setItem("oc-pp", ch); next(); };
  next();
}
