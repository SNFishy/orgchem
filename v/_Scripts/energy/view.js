// Energy profile builder.  await dv.view("_Scripts/energy")
// Drag the transition states, the intermediate and the products. Uses the book's ideas (Ch. 6):
// ΔG° = −RT ln K; overall ΔG‡ = reactants → highest TS; ΔG‡ below about 80 kJ mol⁻¹ goes at room temperature; K > 10³ ≈ complete.
// Rate constant from the Eyring equation k = (k_B T / h) e^(−ΔG‡/RT) (a standard result, shown as an estimate).
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx;
  const PRE = {
    one: { lab: "One step (e.g. SN2)", steps: 1, ts1: 90, int: null, ts2: null, prod: -40, names: ["CH₃Br + OH⁻", "CH₃OH + Br⁻"] },
    sn1: { lab: "Two steps, slow first (SN1 / E1)", steps: 2, ts1: 95, int: 55, ts2: 65, prod: -20, names: ["(CH₃)₃CBr + H₂O", "(CH₃)₃COH + HBr"] },
    add: { lab: "Electrophilic addition (HBr + alkene)", steps: 2, ts1: 80, int: 30, ts2: 40, prod: -45, names: ["alkene + HBr", "bromoalkane"] },
    endo: { lab: "Endergonic", steps: 1, ts1: 110, int: null, ts2: null, prod: 25, names: ["A", "B"] },
  };
  const saved = JSON.parse(localStorage.getItem("oc-energy") || "null");
  let S = saved || Object.assign({ key: "sn1", cat: false, T: 298 }, JSON.parse(JSON.stringify(PRE.sn1)));
  const root = dv.container.createDiv({ cls: "ex en" });
  const W = 760, H = 380, pad = { l: 60, r: 96, t: 24, b: 44 }, Ymin = -100, Ymax = 160;
  const yp = g => pad.t + (Ymax - g) / (Ymax - Ymin) * (H - pad.t - pad.b);
  const gy = y => Ymax - (y - pad.t) / (H - pad.t - pad.b) * (Ymax - Ymin);
  const R = 8.314e-3;
  const fmtK = k => { if (!isFinite(k)) return "–"; const e = Math.floor(Math.log10(k)); return Math.abs(e) < 4 ? Number(k.toPrecision(3)).toLocaleString("en-GB") : `${(k / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
  const fmtT = s => s < 1e-3 ? "under a millisecond" : s < 1 ? (s * 1000).toPrecision(2) + " ms" : s < 120 ? s.toPrecision(2) + " s" : s < 7200 ? (s / 60).toPrecision(2) + " min" : s < 172800 ? (s / 3600).toPrecision(2) + " h" : s < 3.2e7 * 2 ? (s / 86400).toPrecision(2) + " days" : s < 3.2e7 * 1e9 ? (s / 3.156e7).toPrecision(2) + " years" : "longer than the age of the Earth";
  const pts = () => { // x positions
    const c = S.cat ? 0.7 : 1, L = [{ k: "r", x: 0.06, g: 0, lab: "Reactants" }];
    if (S.steps === 1) L.push({ k: "ts1", x: 0.5, g: S.ts1 * c + (1 - c) * Math.max(0, S.prod), lab: "TS" }, { k: "prod", x: 0.94, g: S.prod, lab: "Products" });
    else L.push({ k: "ts1", x: 0.28, g: S.int + (S.ts1 - S.int) * c, lab: "TS 1" }, { k: "int", x: 0.5, g: S.int, lab: "Intermediate" }, { k: "ts2", x: 0.72, g: S.int + (S.ts2 - S.int) * c, lab: "TS 2" }, { k: "prod", x: 0.94, g: S.prod, lab: "Products" });
    return L.map(p => Object.assign(p, { X: pad.l + p.x * (W - pad.l - pad.r), Y: yp(p.g) }));
  };
  const curve = P => { // smooth path through minima and maxima (cosine-shaped segments)
    let d = `M${P[0].X - 30},${P[0].Y} L${P[0].X},${P[0].Y}`;
    for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], mx = (a.X + b.X) / 2; d += ` C${mx},${a.Y} ${mx},${b.Y} ${b.X},${b.Y}`; }
    const z = P[P.length - 1]; return d + ` L${z.X + 30},${z.Y}`;
  };
  const draw = () => {
    localStorage.setItem("oc-energy", JSON.stringify(S));
    const P = pts(), r = P[0], pr = P[P.length - 1], tss = P.filter(p => p.k.startsWith("ts"));
    const top = tss.reduce((a, b) => b.g > a.g ? b : a), dGa = top.g - r.g, dG0 = pr.g - r.g;
    const T = S.T, k = 2.08e10 * T * Math.exp(-dGa / (R * T)), K = Math.exp(-dG0 / (R * T)), half = Math.log(2) / k;
    const rds = S.steps === 2 ? (top.k === "ts1" ? "step 1 (forming the intermediate)" : "step 2 (intermediate → products)") : "the only step";
    const hammond = tss.map(t => { const before = P[P.indexOf(t) - 1], after = P[P.indexOf(t) + 1]; const nearer = Math.abs(t.g - before.g) < Math.abs(t.g - after.g) ? "reactant-like (early)" : "product-like (late)"; return `${t.lab}: ${nearer}`; }).join("; ");
    let svg = `<svg viewBox="0 0 ${W} ${H}" class="en-svg"><defs><marker id="enA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#f5c542"/></marker></defs>`;
    svg += `<line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${H - pad.b}" stroke="#64748b"/><line x1="${pad.l}" y1="${H - pad.b}" x2="${W - pad.r}" y2="${H - pad.b}" stroke="#64748b"/>`;
    svg += `<text x="16" y="${H / 2}" transform="rotate(-90 16 ${H / 2})" class="en-ax" text-anchor="middle">Free energy, G / kJ mol⁻¹</text><text x="${(W + pad.l) / 2}" y="${H - 10}" class="en-ax" text-anchor="middle">Reaction progress</text>`;
    for (let g = -80; g <= 150; g += 40) svg += `<line x1="${pad.l - 4}" x2="${W - pad.r}" y1="${yp(g)}" y2="${yp(g)}" stroke="#334155" stroke-dasharray="2 4"/><text x="${pad.l - 8}" y="${yp(g) + 4}" class="en-t" text-anchor="end">${g}</text>`;
    if (S.cat) { const Pn = (() => { const c = S.cat; S.cat = false; const q = pts(); S.cat = c; return q; })(); svg += `<path d="${curve(Pn)}" class="en-c is-ghost"/>`; }
    svg += `<path d="${curve(P)}" class="en-c"/>`;
    // ΔG‡ and ΔG° arrows
    svg += `<line x1="${r.X}" y1="${r.Y}" x2="${top.X - 6}" y2="${r.Y}" stroke="#475569" stroke-dasharray="3 3"/><line x1="${top.X - 6}" y1="${r.Y}" x2="${top.X - 6}" y2="${top.Y + 4}" stroke="#f5c542" stroke-width="2" marker-end="url(#enA)" marker-start="url(#enA)"/><text x="${top.X - 12}" y="${(r.Y + top.Y) / 2}" class="en-l" text-anchor="end">ΔG‡ ${dGa.toFixed(0)}</text>`;
    svg += `<line x1="${r.X}" y1="${r.Y}" x2="${pr.X + 18}" y2="${r.Y}" stroke="#475569" stroke-dasharray="3 3"/>${Math.abs(dG0) > 4 ? `<line x1="${pr.X + 18}" y1="${r.Y}" x2="${pr.X + 18}" y2="${pr.Y}" stroke="#22d3ee" stroke-width="2" marker-end="url(#enA)" marker-start="url(#enA)"/>` : ""}<text x="${pr.X + 26}" y="${(r.Y + pr.Y) / 2 + 4}" class="en-l is-c" text-anchor="start">ΔG° ${dG0.toFixed(0)}</text>`;
    for (const p of P) {
      const drag = p.k !== "r"; const below = !p.k.startsWith("ts");
      svg += `<g class="en-p ${drag ? "is-drag" : ""}" data-k="${p.k}"><circle cx="${p.X}" cy="${p.Y}" r="${drag ? 9 : 6}"/><text x="${p.X}" y="${below ? p.Y + 24 : p.Y - 14}" text-anchor="middle" class="en-pl">${p.lab}</text></g>`;
    }
    svg += `<text x="${r.X}" y="${r.Y + 38}" text-anchor="middle" class="en-sub">${X.esc(S.names[0])}</text><text x="${pr.X}" y="${pr.Y + 38}" text-anchor="middle" class="en-sub">${X.esc(S.names[1])}</text></svg>`;
    root.innerHTML = `<div class="ex-chips">${Object.entries(PRE).map(([k2, p]) => `<button class="ex-chip ${S.key === k2 ? "is-on" : ""}" data-pre="${k2}" style="--c:#22d3ee">${p.lab}</button>`).join("")}</div>
      <div class="en-wrap"><div class="ot-panel en-plot">${svg}<div class="ex-row en-ctl"><label><input type="checkbox" class="en-cat" ${S.cat ? "checked" : ""}> Add a catalyst</label>
        <label>T = <input type="range" class="en-T" min="250" max="400" step="5" value="${T}"> <b>${T} K</b> (${T - 273} °C)</label><span class="ex-sub">Drag the dots up and down.</span></div></div>
      <div class="ot-panel en-out">
        <div class="ex-k">Overall ΔG‡</div><div class="ex-big">${dGa.toFixed(0)} kJ mol⁻¹</div>
        <div class="ex-sub">${dGa < 80 ? "Below about 80: goes at room temperature (book, Ch. 6)." : "Above about 80: needs heating to go at a useful rate (book, Ch. 6)."}</div>
        <div class="ex-k">Rate-determining step</div><div>${rds}</div>
        <div class="ex-k">ΔG° and K</div><div><b>${dG0.toFixed(0)} kJ mol⁻¹</b>, ${dG0 < 0 ? "exergonic" : dG0 > 0 ? "endergonic" : "thermoneutral"}; K = e<sup>−ΔG°/RT</sup> = <b>${fmtK(K)}</b></div>
        <div class="ex-sub">${K > 1e3 ? "K > 10³: essentially complete (book)." : K < 1e-3 ? "K < 10⁻³: hardly any product at equilibrium." : "A real equilibrium mixture."}</div>
        <div class="ex-k">Hammond postulate</div><div class="ex-sub" style="color:var(--text-normal)">${hammond}</div>
        <div class="ex-k">Estimated speed</div><div>k ≈ ${fmtK(k)} s⁻¹, half-life ≈ <b>${fmtT(half)}</b></div>
        ${S.cat ? `<div class="en-cat-n">The catalyst lowers every barrier but leaves ΔG° and K unchanged: it speeds up the forward and reverse reactions equally.</div>` : ""}
      </div></div>
      <div class="ex-note is-sim">Energies in the presets are illustrative, not measured. The speed uses the Eyring equation, k = (k<sub>B</sub>T/h)e<sup>−ΔG‡/RT</sup>, for a first-order step: treat it as an order-of-magnitude estimate. ${X.ch(6, "Ch. 6 notes")}</div>`;
    root.querySelectorAll("[data-pre]").forEach(b => b.onclick = () => { S = Object.assign({ key: b.dataset.pre, cat: S.cat, T: S.T }, JSON.parse(JSON.stringify(PRE[b.dataset.pre]))); draw(); });
    root.querySelector(".en-cat").onchange = e => { S.cat = e.target.checked; draw(); };
    const tr = root.querySelector(".en-T"); tr.oninput = () => { S.T = Number(tr.value); draw(); };
    root.querySelectorAll(".en-p.is-drag").forEach(g => g.onpointerdown = ev => {
      ev.preventDefault(); const key = g.dataset.k;
      const move = e2 => {
        const svgEl = root.querySelector("svg"); const pt = svgEl.createSVGPoint(); pt.x = e2.clientX; pt.y = e2.clientY; const loc = pt.matrixTransform(svgEl.getScreenCTM().inverse());
        let v = Math.round(gy(loc.y) / 5) * 5; v = Math.max(Ymin + 10, Math.min(Ymax - 10, v));
        const c = S.cat ? 0.7 : 1;
        if (key === "prod") { S.prod = S.steps === 1 ? Math.min(v, S.ts1 - 5) : Math.min(v, S.ts2 - 5); }
        else if (key === "int") { S.int = Math.min(v, S.ts1 - 5, S.ts2 - 5); }
        else if (S.steps === 1) S.ts1 = Math.max(v, Math.max(0, S.prod) + 5);
        else { const raw = S.int + (v - S.int) / c; if (key === "ts1") S.ts1 = Math.max(raw, S.int + 5, 5); else S.ts2 = Math.max(raw, S.int + 5, S.prod + 5); }
        S.key = "custom"; draw();
      };
      const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    });
    X.wire(root);
  };
  draw();
}
