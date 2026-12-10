// Pericyclic practice set: type an answer, auto-marked against the key points of the model answer.  await dv.view("_Scripts/peri")
// Data: _Data/pericyclic.json. Results: _Data/peri-results.json {n: {n, got, of, t}}.
const PE_RES = "_Data/peri-results.json";
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  await dv.view("_Scripts/automark");
  const OC = window.ocMark, esc = OC.esc;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const D = await rj("_Data/pericyclic.json", { qs: [], levels: {} }), Q = D.qs;
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  // key points = the sentences of the model answer (book-problem references left out)
  const pts = a => a.replace(/\(Book Problem[^)]*\)\.?/g, "").split(/(?<=[.;])\s+(?=[A-Z(*ψ])/).map(t => t.trim()).filter(t => t.replace(/[^A-Za-z0-9]/g, "").length > 3).map(t => ({ t }));
  let res = await rj(PE_RES, {});
  let lv = localStorage.getItem("oc-pe-lv") || "all", cur = Number(localStorage.getItem("oc-pe-cur")) || 1;
  const root = dv.container.createDiv({ cls: "ot us pe" });
  const bar = root.createDiv({ cls: "ot-panel us-bar" });
  const card = root.createDiv({ cls: "ot-panel us-card" });
  const pool = () => Q.filter(x => lv === "all" || String(x.lv) === lv);
  const drawBar = () => {
    const P = pool(), done = Q.filter(x => res[x.n]).length;
    bar.innerHTML = `<div class="us-row"><span class="us-lab">Level</span>${["all", "1", "2", "3", "4", "5"].map(l => `<button class="ot-chip us-lv ${lv === l ? "is-on" : ""}" data-l="${l}">${l === "all" ? "All" : l + " · " + D.levels[l]}</button>`).join("")}<span class="us-n">${done}/${Q.length} tried</span></div>
      <div class="pe-nums">${P.map(x => { const r = res[x.n]; return `<button class="qf-n ${r ? (r.got >= r.of ? "is-done" : "is-part") : ""} ${x.n === cur ? "is-cur" : ""}" data-n="${x.n}" title="Level ${x.lv}">${x.n}</button>`; }).join("")}</div>`;
    bar.querySelectorAll(".us-lv").forEach(b => b.onclick = () => { lv = b.dataset.l; localStorage.setItem("oc-pe-lv", lv); const P2 = pool(); if (!P2.some(x => x.n === cur) && P2.length) cur = P2[0].n; drawBar(); draw(); });
    bar.querySelectorAll(".pe-nums button").forEach(b => b.onclick = () => { cur = Number(b.dataset.n); drawBar(); draw(); });
  };
  const go = d => { const P = pool(), i = P.findIndex(x => x.n === cur); if (P.length) cur = P[(i + d + P.length) % P.length].n; drawBar(); draw(); };
  const draw = () => {
    localStorage.setItem("oc-pe-cur", cur);
    const x = Q.find(q => q.n === cur) || pool()[0];
    if (!x) { card.innerHTML = `<p class="ot-muted">No questions.</p>`; return; }
    const r = res[x.n];
    card.innerHTML = `<div class="us-head"><b>Q${x.n}</b><span class="us-pill lv${x.lv}">Level ${x.lv} · ${esc(D.levels[x.lv])}</span><a class="us-sec pe-sec">Book ${esc(x.s)}</a>${r ? `<span class="us-last ${r.got >= r.of ? "s2" : r.got * 2 >= r.of ? "s1" : "s0"}">${r.got}/${r.of} last time</span>` : ""}</div><div class="us-q">${OC.md(x.q)}</div>`;
    card.querySelector(".pe-sec").onclick = () => app.workspace.openLinkText(x.src + "#" + x.h, "", true);
    OC.widget(card, {
      key: "oc-pe-a-" + x.n, q: x.q, points: pts(x.a), rows: 4,
      model: `<div>${OC.md(x.a)}</div>${x.ims.length ? `<div class="pe-ims">${x.ims.map(p => `<img src="${img(p)}">`).join("")}</div>` : ""}`,
      onSkip: () => go(1), saveLabel: "Save mark and next ▶",
      onSave: async rr => {
        res = await rj(PE_RES, {}); const p = res[x.n] || { n: 0 }; res[x.n] = { n: p.n + 1, got: rr.got, of: rr.of, t: Date.now() }; await wj(PE_RES, res);
        const A = await rj("_Data/activity.json", []); A.push({ t: Date.now(), k: "peri", s: rr.of ? rr.got / rr.of : 0, c: 30 }); await wj("_Data/activity.json", A.slice(-20000));
        if (rr.got < rr.of) { const M = await rj("_Data/auto-mistakes.json", []); if (!M.some(m => m.q === x.q)) { M.push({ t: Date.now(), src: "Pericyclic practice", q: x.q, a: x.a, c: 30 }); await wj("_Data/auto-mistakes.json", M); } }
        go(1);
      }
    });
  };
  drawBar(); draw();
}
