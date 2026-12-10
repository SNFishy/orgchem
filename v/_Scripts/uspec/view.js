// University spectroscopy problem sets (500, five levels).  await dv.view("_Scripts/uspec")
const SP_RES = "_Data/uspec-results.json";
const spEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const spMd = s => spEsc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  await dv.view("_Scripts/automark");
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const act = async (k, s, c) => { const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k, s, c }); await wj("_Data/activity.json", a.slice(-20000)); };
  const miss = async (src, q, a, c) => { const m = await rj("_Data/auto-mistakes.json", []); if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await wj("_Data/auto-mistakes.json", m.slice(-400)); };
  const D = JSON.parse(await ad.read("_Data/uspec.json"));
  const P = D.probs, SECS = D.secs;
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const LV = { 1: "Warm-up", 2: "Core", 3: "Exam", 4: "Hard", 5: "Challenge" };
  const LVD = { 1: "one technique, named compound", 2: "formula + ¹H or IR, pick from 4", 3: "formula + IR + ¹³C/DEPT, pick from 4", 4: "formula + IR + ¹H + ¹³C, solve it", 5: "MS + IR + ¹H + ¹³C, no formula" };
  const MW = { s: "singlet", d: "doublet", t: "triplet", q: "quartet", quintet: "quintet", sextet: "sextet", septet: "septet", m: "multiplet", "br s": "broad singlet" };
  let res = await rj(SP_RES, {});
  let lv = localStorage.getItem("oc-sp-lv") || "all", cur = null, chosen = null, shown = false;
  const root = dv.container.createDiv({ cls: "ot us sp" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel us-bar" });
  const card = root.createDiv({ cls: "ot-panel us-card" });
  const pool = () => P.filter(x => lv === "all" || String(x.lv) === lv);
  const drawStats = () => {
    const v = P.filter(x => res[x.id]);
    const by = [1, 2, 3, 4, 5].map(l => { const a = P.filter(x => x.lv === l), d = a.filter(x => res[x.id]); return `<div class="us-lvbar" title="Level ${l}: ${d.length}/${a.length} tried"><i style="width:${Math.round(100 * d.length / Math.max(1, a.length))}%"></i><span>${l}</span></div>`; }).join("");
    const good = v.filter(x => res[x.id].last === 2).length;
    stats.innerHTML = `<div class="ot-stat"><b>${v.length}<small>/${P.length}</small></b><span>problems tried</span></div><div class="ot-stat"><b>${v.length ? Math.round(100 * good / v.length) + "%" : "–"}</b><span>right (latest)</span></div><div class="ot-stat us-lvs">${by}<span>progress by level</span></div>`;
  };
  const drawBar = () => {
    bar.innerHTML = `<div class="us-row"><span class="us-lab">Level</span>${["all", "1", "2", "3", "4", "5"].map(l => `<button class="ot-chip us-lv ${lv === l ? "is-on" : ""}" data-l="${l}" title="${l === "all" ? "" : LVD[l]}">${l === "all" ? "All" : l + " · " + LV[l]}</button>`).join("")}
      <span class="us-n">${pool().length} problems</span><button class="ot-btn us-unseen">Next unseen ▶</button><button class="ot-btn is-main us-next">Random ▶</button></div>
      ${lv !== "all" ? `<div class="sp-lvd">Level ${lv}: ${LVD[lv]}</div>` : ""}`;
    bar.querySelectorAll(".us-lv").forEach(b => b.onclick = () => { lv = b.dataset.l; localStorage.setItem("oc-sp-lv", lv); drawBar(); pick(); });
    bar.querySelector(".us-next").onclick = () => pick();
    bar.querySelector(".us-unseen").onclick = () => pick(true);
  };
  const pick = unseen => {
    let a = pool();
    if (unseen) { const u = a.filter(x => !res[x.id]); if (u.length) a = u; }
    if (!a.length) { cur = null; draw(); return; }
    let c = a[Math.floor(Math.random() * a.length)];
    if (a.length > 1 && cur && c.id === cur.id) c = a[(a.indexOf(c) + 1) % a.length];
    cur = c; chosen = null; shown = false; draw();
  };
  // ---- spectra drawn from the data (stick plots)
  const stick = (pts, lo, hi, opt) => {
    const W = 640, H = 140, L = 14, R = 14, B = 24, T = 40;
    const X = v => L + (W - L - R) * (hi - v) / (hi - lo);
    let s = `<svg class="sp-plot" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="currentColor" stroke-opacity=".5"/>`;
    for (let v = Math.ceil(lo / opt.tick) * opt.tick; v <= hi; v += opt.tick) s += `<line x1="${X(v)}" y1="${H - B}" x2="${X(v)}" y2="${H - B + 4}" stroke="currentColor" stroke-opacity=".5"/><text x="${X(v)}" y="${H - 6}" font-size="10" text-anchor="middle" fill="currentColor" fill-opacity=".7">${v}</text>`;
    const mx = Math.max(...pts.map(p => p.h));
    const placed = [];
    pts.forEach(p => {
      const x = X(p.v), h = (H - B - T) * (0.35 + 0.65 * p.h / mx);
      let lift = 0; while (placed.some(q => q[1] === lift && Math.abs(q[0] - x) < 30) && lift < 44) lift += 11;
      placed.push([x, lift]);
      s += `<line x1="${x}" y1="${H - B}" x2="${x}" y2="${H - B - h}" stroke="${p.c || "var(--interactive-accent, #f5c542)"}" stroke-width="2"/>`;
      if (p.lab) s += `<text x="${x}" y="${Math.max(10, H - B - h - 3 - lift)}" font-size="9.5" text-anchor="middle" fill="currentColor">${spEsc(p.lab)}</text>`;
    });
    return s + `<text x="${W - R}" y="${T - 6}" font-size="10" text-anchor="end" fill="currentColor" fill-opacity=".6">${opt.unit}</text></svg>`;
  };
  const DC = { "CH₃": "#60a5fa", "CH₂": "#f472b6", "CH": "#4ade80", "C": "#94a3b8" };
  const data = d => {
    let h = "";
    if (d.f) h += `<div class="sp-blk"><b class="sp-k">Formula</b> ${spEsc(d.f)}</div>`;
    if (d.ms) h += `<div class="sp-blk"><b class="sp-k">Mass spectrum</b> M⁺ at m/z <b>${d.ms.M}</b>${d.ms.iso ? `; a peak at m/z ${d.ms.iso} (${spEsc(d.ms.isoTxt)})` : "; no M+2 peak of note"}${d.ms.fr && d.ms.fr.length ? `; other peaks at m/z ${d.ms.fr.join(", ")}` : ""}</div>`;
    if (d.ir) h += `<div class="sp-blk"><b class="sp-k">IR (cm⁻¹)</b> ${d.ir.map(b => `<span class="sp-band">${spEsc(b)}</span>`).join("")}</div>`;
    if (d.h) {
      h += `<div class="sp-blk"><b class="sp-k">¹H NMR</b> (δ, integration, splitting)${stick(d.h.map(r => ({ v: r[0], h: r[1], lab: r[1] + "H " + r[2] })), 0, 13, { tick: 1, unit: "δ (ppm)" })}
        <table class="sp-tab"><tr><th>δ</th><th>Integration</th><th>Splitting</th><th>J (Hz)</th></tr>${d.h.map(r => `<tr><td>${r[0].toFixed(2).replace(/0$/, "")}</td><td>${r[1]}H</td><td>${MW[r[2]] || r[2]}</td><td>${r[3] || ""}</td></tr>`).join("")}</table></div>`;
    }
    if (d.c) {
      const dept = d.c.some(r => r[1]);
      h += `<div class="sp-blk"><b class="sp-k">¹³C NMR</b> (broadband decoupled${dept ? ", with DEPT" : ""})${stick(d.c.map(r => ({ v: r[0], h: 1, lab: String(r[0]), c: dept ? DC[r[1]] : null })), 0, 220, { tick: 20, unit: "δ (ppm)" })}
        <table class="sp-tab"><tr><th>δ</th>${dept ? "<th>DEPT</th>" : ""}</tr>${d.c.map(r => `<tr><td>${r[0]}</td>${dept ? `<td><span class="sp-dot" style="background:${DC[r[1]]}"></span>${r[1]}</td>` : ""}</tr>`).join("")}</table>
        ${dept ? `<small class="ot-muted">DEPT tells you how many H each carbon carries (CH₃, CH₂, CH, or C with none).</small>` : ""}</div>`;
    }
    return h;
  };
  const secLinks = x => x.sc.length ? `<div class="sp-secs"><span>Read in the book:</span>${x.sc.map(s => `<a class="us-sec" data-src="${spEsc(SECS[s][1])}" data-h="${spEsc(s + " " + SECS[s][0])}">${spEsc(s)} · ${spEsc(SECS[s][0])}</a>`).join("")}</div>` : "";
  const record = async (x, v) => {
    res = await rj(SP_RES, {}); const q = res[x.id] = res[x.id] || { n: 0, sum: 0 }; q.n++; q.sum += v; q.last = v; q.t = Date.now();
    await wj(SP_RES, res); await act("uspec", v / 2, 13);
    if (v < 2) await miss("Spectroscopy problem", `${x.id}: ${x.q.replace(/\*\*/g, "")}`, x.nm, 13);
    drawStats();
  };
  const draw = () => {
    const x = cur;
    if (!x) { card.innerHTML = `<p class="ot-muted">No problems at this level.</p>`; return; }
    const r = res[x.id];
    const L = "ABCD";
    let h = `<div class="us-head"><b>${x.id}</b><span class="us-pill lv${x.lv}">Level ${x.lv} · ${LV[x.lv]}</span><span class="us-pill">${{ c13: "¹³C / DEPT", h1: "¹H NMR", ir: "IR", ms: "Mass spec", choice: "Which structure?", open: "Solve the structure" }[x.ty]}</span>${r ? `<span class="us-last s${r.last}">${["Missed", "Partly", "Right"][r.last]} last time</span>` : ""}</div>
      <div class="us-q">${spMd(x.q)}</div>`;
    if (x.show) h += `<div class="sp-show"><figure class="us-mol"><img src="${img(x.sv)}"><figcaption>${spEsc(x.nm)}<small>${x.f}</small></figcaption></figure></div>`;
    if (x.d) h += `<div class="sp-data">${data(x.d)}</div>`;
    const done = chosen !== null || shown;
    if (x.ty === "choice") {
      h += `<div class="sp-opts">${x.o.map((o, i) => { const l = L[i]; const cls = chosen === null ? "" : l === x.a ? "is-right" : l === chosen ? "is-wrong" : "is-dim"; return `<button class="sp-opt ${cls}" data-l="${l}"><b>${l}</b><img src="${img(o.sv)}"><span>${spEsc(o.n)}</span></button>`; }).join("")}</div>`;
    } else if (x.o) {
      h += `<div class="sp-nopts">${x.o.map(o => { const cls = chosen === null ? "" : o === x.a ? "is-right" : o === chosen ? "is-wrong" : "is-dim"; return `<button class="sp-nopt ${cls}" data-v="${spEsc(o)}">${spEsc(o)}</button>`; }).join("")}</div>`;
      if (x.ty === "c13" || x.ty === "h1" || x.ty === "ms") h += `<p class="ot-muted sp-tip">Pick the number, then check your full prediction (${x.ty === "ms" ? "isotope peak and fragments" : x.ty === "h1" ? "integration and splitting" : "DEPT"}) against the worked answer.</p>`;
    } else {
      card.innerHTML = h;
      const OC = window.ocMark;
      window.ocMark.widget(card, {
        key: "oc-sp-w-" + x.id, rows: 5, levels: true,
        placeholder: "Your working: degree of unsaturation → functional groups from IR → pieces from ¹H/¹³C. End with the name of your compound (e.g. 'It is butan-2-one').",
        points: [{ t: x.nm, h: `The compound is <b>${spEsc(x.nm)}</b> (${x.f})`, m: 2 }],
        marker: txt => { const v = OC.sameName(txt, x.nm); return { res: [{ ok: v === 2, found: v === 2 ? [x.nm] : [], miss: v === 2 ? [] : [v === 1 ? "right letters, check the numbers in your name" : x.nm] }], adj: v === 1 ? 1 : 0 }; },
        model: `<div class="sp-show"><figure class="us-mol is-t"><em>answer</em><img src="${img(x.sv)}"><figcaption>${spEsc(x.nm)}<small>${x.f}</small></figcaption></figure></div><div class="sp-work">${x.w.map(p => `<p>${spMd(p)}</p>`).join("")}</div>${secLinks(x)}`,
        modelLabel: "Worked answer",
        extra: `<p class="ot-muted">Auto-marking compares the name you give with the answer (2,2-dimethylpropane and 2,2-dimethyl propane both count; common names such as acetone are understood). If you named it another valid way or drew it right, change the mark.</p>`,
        last: r ? `${["Missed", "Partly", "Right"][r.last]} last time` : "",
        onSkip: () => pick(), onSave: async rr => { await record(x, rr.level); pick(); },
        after: box => box.querySelectorAll(".us-sec").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.src + "#" + a.dataset.h, "", true); })
      });
      return;
    }
    if (done) {
      const ok = chosen === null ? null : chosen === x.a;
      h += `<div class="us-ans">${ok === null ? "" : `<div class="sp-verdict ${ok ? "is-right" : "is-wrong"}">${ok ? "Right" : "Not quite"}: the answer is <b>${spEsc(x.ty === "choice" ? x.a + ", " + x.nm : x.a)}</b>.</div>`}
        ${x.ty === "open" ? `<div class="sp-show"><figure class="us-mol is-t"><em>answer</em><img src="${img(x.sv)}"><figcaption>${spEsc(x.nm)}<small>${x.f}</small></figcaption></figure></div>` : ""}
        <h4>Worked answer</h4><div class="sp-work">${x.w.map(p => `<p>${spMd(p)}</p>`).join("")}</div>${secLinks(x)}</div>`;
      if (x.ty === "open") h += `<div class="us-mark"><span>How did you do?</span><div class="us-opts"><button class="us-m s2" data-v="2">1 · Got it</button><button class="us-m s1" data-v="1">2 · Partly</button><button class="us-m s0" data-v="0">3 · Missed it</button></div><button class="ot-btn is-main sp-next">Next ▶</button></div>`;
      else h += `<div class="ot-row us-acts"><button class="ot-btn is-main sp-next" style="margin-left:auto">Next ▶</button></div>`;
    }
    card.innerHTML = h;
    const ta = card.querySelector(".us-ta"); if (ta) ta.oninput = () => localStorage.setItem("oc-sp-w-" + x.id, ta.value);
    const rv = card.querySelector(".sp-rv"); if (rv) rv.onclick = () => { shown = true; draw(); };
    card.querySelectorAll(".sp-next").forEach(b => b.onclick = () => pick());
    card.querySelectorAll(".sp-opt, .sp-nopt").forEach(b => b.onclick = async () => {
      if (chosen !== null) return;
      chosen = b.dataset.l || b.dataset.v; draw();
      await record(x, chosen === x.a ? 2 : 0);
    });
    card.querySelectorAll(".us-sec").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.src + "#" + a.dataset.h, "", true); });
    card.querySelectorAll(".us-m").forEach(b => b.onclick = async () => { await record(x, Number(b.dataset.v)); pick(); });
  };
  drawStats(); drawBar(); pick(true);
}
