// Unknown from chemical tests.  await dv.view("_Scripts/ctests")
// Data: _Data/tests.json. Results: _Data/tests-results.json {id: {n, ok, last}}
const CT_RES = "_Data/tests-results.json", CT_ACT = "_Data/activity.json";
const ctEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ctSub = f => ctEsc(f).replace(/(\d+)/g, "<sub>$1</sub>");
if (typeof dv !== "undefined") {
  const ocMiss = async (src, q, a, c) => { const ad2 = app.vault.adapter; let m = []; try { if (await ad2.exists("_Data/auto-mistakes.json")) m = JSON.parse(await ad2.read("_Data/auto-mistakes.json")); } catch (e) {} if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await ad2.write("_Data/auto-mistakes.json", JSON.stringify(m.slice(-400))); };
  const ad = app.vault.adapter;
  const X = JSON.parse(await ad.read("_Data/tests.json"));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  let res = await rj(CT_RES, {}), lvl = localStorage.getItem("oc-ct") || "all", cur = null, picked = null, opts = [];
  const root = dv.container.createDiv({ cls: "ot ct" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  bar.createSpan({ cls: "ot-k", text: "Level" });
  const lvB = {}; for (const [k, t] of [["all", "All"], ["1", "1 · one group"], ["2", "2 · isomers"], ["3", "3 · two groups / sequence"]]) { const b = lvB[k] = bar.createEl("button", { cls: "ot-chip", text: t }); b.onclick = () => { lvl = k; localStorage.setItem("oc-ct", k); next(); }; }
  const nb = bar.createEl("button", { cls: "ot-btn is-main", text: "New unknown ▶" }); nb.style.marginLeft = "auto"; nb.onclick = () => next();
  const card = root.createDiv({ cls: "ot-panel ct-card" });
  const pool = () => X.filter(t => lvl === "all" || String(t.level) === lvl);
  const drawStats = () => { const P = pool(), s = P.filter(t => res[t.id]); stats.innerHTML = `<div class="ot-stat"><b>${s.length}<small>/${P.length}</small></b><span>solved or tried</span></div><div class="ot-stat"><b>${s.length ? Math.round(100 * s.filter(t => res[t.id].last_ok).length / s.length) + "%" : "–"}</b><span>right first time (latest)</span></div>`; for (const k in lvB) lvB[k].toggleClass("is-on", k === lvl); };
  const draw = () => {
    if (!cur) { card.innerHTML = `<p class="ot-muted">No puzzles at this level.</p>`; return; }
    const t = cur, ok = picked === t.answer;
    card.innerHTML = `<div class="ct-h"><div><div class="ot-k">Unknown compound X</div><div class="ct-f">${ctSub(t.formula)}</div></div><span class="ot-badge is-teal">Level ${t.level}</span></div>
      <table class="ct-t"><thead><tr><th>Test or data</th><th>Observation</th></tr></thead><tbody>${t.clues.map(([a, b]) => `<tr><td>${ctEsc(a)}</td><td>${ctEsc(b)}</td></tr>`).join("")}</tbody></table>
      <div class="ot-k">${picked == null ? "Which compound is X?" : ok ? "✓ Correct" : `✗ X is ${ctEsc(t.answer)}`}</div>
      <div class="ct-opts">${opts.map(o => `<button class="ct-opt ${picked != null ? (o === t.answer ? "is-right" : o === picked ? "is-wrong" : "") : ""}" ${picked != null ? "disabled" : ""} data-o="${ctEsc(o)}">${ctEsc(o)}</button>`).join("")}</div>
      ${picked != null ? `<div class="ct-ans"><img src="${img(t.svg)}"><div><div class="ct-n">${ctEsc(t.answer)}</div><ol>${t.explain.map(e => `<li>${ctEsc(e)}</li>`).join("")}</ol></div></div><div class="ot-row"><a class="ot-link ct-p">how to do each test (Practicals)</a><button class="ot-btn is-main ct-next" style="margin-left:auto">Next ▶</button></div>`
        : `<div class="ot-row"><button class="ot-btn ct-show">I don't know, show me</button><span class="ot-muted">${res[t.id] ? `Tried ${res[t.id].n}×` : "New"}</span></div>`}`;
    card.querySelectorAll(".ct-opt").forEach(b => b.onclick = () => answer(b.dataset.o));
    const sh = card.querySelector(".ct-show"); if (sh) sh.onclick = () => answer("");
    const nx = card.querySelector(".ct-next"); if (nx) nx.onclick = () => next();
    const p = card.querySelector(".ct-p"); if (p) p.onclick = () => app.workspace.openLinkText("Practicals", "", true);
  };
  const answer = async o => {
    picked = o; res = await rj(CT_RES, {}); const r = res[cur.id] = res[cur.id] || { n: 0, ok: 0 }; r.n++; r.last = Date.now(); r.last_ok = o === cur.answer; if (r.last_ok) r.ok++; r.ch = (cur.chapters || [])[0];
    await wj(CT_RES, res); const a = await rj(CT_ACT, []); a.push({ t: Date.now(), k: "tests", s: r.last_ok ? 1 : 0, c: r.ch }); await wj(CT_ACT, a.slice(-20000));
    if (!r.last_ok) await ocMiss("Chemical tests", `Identify ${cur.formula}: ` + cur.clues.map(c => c.join(" → ")).join("; "), cur.answer + ". " + cur.explain.join(" "), r.ch);
    drawStats(); draw();
  };
  const next = () => {
    const P = pool(); if (!P.length) { cur = null; drawStats(); draw(); return; }
    const w = P.map(t => !res[t.id] ? 3 : res[t.id].last_ok ? 0.4 : 2); let r = Math.random() * w.reduce((a, b) => a + b, 0);
    cur = P[P.length - 1]; for (let i = 0; i < P.length; i++) { r -= w[i]; if (r <= 0) { cur = P[i]; break; } }
    opts = [cur.answer, ...cur.distractors].map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]); picked = null; drawStats(); draw();
  };
  next();
}
