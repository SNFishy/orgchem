// Curly-arrow error spotter.  await dv.view("_Scripts/errors")
// Data: _Data/errors.json {good, bad, error: reversed|wrong atom|missing, why}. Results: _Data/errors-results.json
const ER_RES = "_Data/errors-results.json", ER_ACT = "_Data/activity.json";
const erEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ER_KINDS = [["reversed", "An arrow points the wrong way"], ["wrong atom", "An arrow goes to the wrong atom"], ["missing", "An arrow is missing"]];
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const E = JSON.parse(await ad.read("_Data/errors.json"));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  let res = await rj(ER_RES, {}), ch = localStorage.getItem("oc-er") || "all", cur = null, broken = false, stage = "judge", verdict = null, kindGuess = null;
  const root = dv.container.createDiv({ cls: "ot er" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  bar.createSpan({ cls: "ot-k", text: "Chapter" });
  const sC = bar.createEl("select", { cls: "dropdown" }); sC.createEl("option", { text: "All chapters", value: "all" }); for (const c of [...new Set(E.map(e => e.chapter))]) sC.createEl("option", { text: `Chapter ${c}`, value: String(c) }); sC.value = ch;
  const nb = bar.createEl("button", { cls: "ot-btn is-main", text: "Next step ▶" }); nb.style.marginLeft = "auto";
  const card = root.createDiv({ cls: "ot-panel er-card" });
  const pool = () => E.filter(e => ch === "all" || String(e.chapter) === ch);
  const drawStats = () => { const v = Object.values(res), n = v.reduce((s, r) => s + r.n, 0), sc = v.reduce((s, r) => s + r.score, 0);
    stats.innerHTML = `<div class="ot-stat"><b>${v.length}</b><span>steps judged</span></div><div class="ot-stat"><b>${n ? Math.round(100 * sc / n) + "%" : "–"}</b><span>score</span></div>` + ER_KINDS.map(([k, t]) => { const a = v.filter(r => r.kind === k); return `<div class="ot-stat"><b>${a.length ? Math.round(100 * a.filter(r => r.last >= 1).length / a.length) + "%" : "–"}</b><span>spotted: ${k}</span></div>`; }).join(""); };
  const finish = async () => {
    const score = !broken ? (verdict === "ok" ? 1 : 0) : verdict === "bad" ? (kindGuess === cur.error ? 1 : 0.5) : 0;
    stage = "done"; res = await rj(ER_RES, {}); const r = res[cur.id] = res[cur.id] || { n: 0, score: 0 }; r.n++; r.score += score; r.last = score; r.kind = broken ? cur.error : "none"; r.t = Date.now(); r.ch = cur.chapter;
    await wj(ER_RES, res); const a = await rj(ER_ACT, []); a.push({ t: Date.now(), k: "errors", s: score, c: cur.chapter }); await wj(ER_ACT, a.slice(-20000));
    drawStats(); draw(score);
  };
  const draw = score => {
    const e = cur; if (!e) { card.innerHTML = `<p class="ot-muted">No steps.</p>`; return; }
    let h = `<div class="er-h"><div><div class="er-t">${erEsc(e.name)}</div><div class="ot-muted">Step ${e.step} of ${e.steps}: ${erEsc(e.title)} · ch ${e.chapter}</div></div><div class="ot-row">${e.type.map(t => `<span class="ot-badge is-teal">${erEsc(t)}</span>`).join("")}</div></div>`;
    if (stage !== "done") {
      h += `<div class="ot-img er-img"><img src="${img(broken ? e.bad : e.good)}"></div>`;
      if (stage === "judge") h += `<div class="ot-row"><span class="ot-k">Are these curly arrows right?</span><button class="ot-btn is-good" data-v="ok">✓ All correct</button><button class="ot-btn is-bad" data-v="bad">✗ Something is wrong</button></div>`;
      else h += `<div class="ot-row"><span class="ot-k">What is wrong?</span>${ER_KINDS.map(([k, t]) => `<button class="ot-btn" data-k="${k}">${t}</button>`).join("")}</div>`;
    } else {
      const ok = score >= 1;
      h += `<div class="er-v ${ok ? "" : score > 0 ? "is-mid" : "is-bad"}"><b>${ok ? "✓ Right." : score > 0 ? "~ Half right." : "✗ Not this time."}</b> ${broken ? erEsc(e.why) : "This step was drawn correctly."}</div>
        <div class="er-two">${broken ? `<div><div class="ot-k">What you saw</div><div class="ot-img"><img src="${img(e.bad)}"></div></div>` : ""}<div><div class="ot-k">Correct step</div><div class="ot-img"><img src="${img(e.good)}"></div></div></div>
        <div class="er-desc">${erEsc(e.desc)}</div><div class="ot-row"><a class="ot-link er-open">open full mechanism</a><button class="ot-btn is-main er-next" style="margin-left:auto">Next ▶</button></div>`;
    }
    card.innerHTML = h;
    card.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { verdict = b.dataset.v; if (verdict === "bad") { stage = "kind"; draw(); } else finish(); });
    card.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { kindGuess = b.dataset.k; finish(); });
    const o = card.querySelector(".er-open"); if (o) o.onclick = () => app.workspace.openLinkText(e.link, "", true);
    const n = card.querySelector(".er-next"); if (n) n.onclick = next;
  };
  const next = () => {
    const P = pool(); if (!P.length) { cur = null; draw(); return; }
    const w = P.map(e => { const r = res[e.id]; return !r ? 2 : r.last >= 1 ? 0.3 : 3; }); let t = Math.random() * w.reduce((a, b) => a + b, 0);
    cur = P[P.length - 1]; for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) { cur = P[i]; break; } }
    broken = Math.random() < 0.6; stage = "judge"; verdict = kindGuess = null; drawStats(); draw();
  };
  sC.onchange = () => { ch = sC.value; localStorage.setItem("oc-er", ch); next(); };
  nb.onclick = next;
  next();
}
