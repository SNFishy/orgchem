// Spectra Library.  await dv.view("_Scripts/spectra", {id:"u01"})  one compound;  await dv.view("_Scripts/spectra", {index:true})  the library
// Data: _Data/spectro.json (typical literature values written for the vault). Spectra are SIMULATED from those values.
const SL_esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const SL_sub = f => String(f).replace(/(\d+)/g, m => [...m].map(d => "₀₁₂₃₄₅₆₇₈₉"[d]).join(""));
const SL_page = u => "Spectra/" + u.name.replace(/[\\/:#^|\[\]]/g, " ").replace(/\s+/g, " ").trim();
const SL_hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; };
const SLC = { ink: "#e6e8ee", dim: "#8b93a7", grid: "#2d3340", line: "#c3c8d4", gold: "#f5c542", red: "#ff6b78" };

function SL_axis(W, H, P, x0, x1, ticks, lab, fmt) {
  const X = v => P.l + (x0 - v) / (x0 - x1) * (W - P.l - P.r);
  let s = `<line x1="${P.l}" y1="${H - P.b}" x2="${W - P.r}" y2="${H - P.b}" stroke="${SLC.dim}"/>`;
  for (const t of ticks) s += `<line x1="${X(t)}" y1="${H - P.b}" x2="${X(t)}" y2="${H - P.b + 5}" stroke="${SLC.dim}"/><text x="${X(t)}" y="${H - P.b + 18}" fill="${SLC.dim}" font-size="11" text-anchor="middle">${fmt ? fmt(t) : t}</text>`;
  s += `<text x="${(P.l + W - P.r) / 2}" y="${H - 4}" fill="${SLC.dim}" font-size="11" text-anchor="middle">${lab}</text>`;
  return [s, X];
}
const SL_svg = (W, H, inner, title) => `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${SL_esc(title)}" font-family="Helvetica, Arial, sans-serif">${inner}</svg>`;

function SL_ir(u) {
  const W = 1000, H = 300, P = { l: 44, r: 14, t: 16, b: 40 };
  const rnd = SL_hash(u.id + "ir");
  const bands = u.ir.map(([w, l]) => {
    const L = l.toLowerCase(); let wid = 22, dep = 0.5;
    if (L.includes("o–h") && L.includes("acid")) { wid = 380; dep = 0.55; }
    else if (L.includes("o–h")) { wid = 150; dep = 0.65; }
    else if (L.includes("n–h")) { wid = 70; dep = 0.4; }
    else if (L.includes("c=o")) { wid = 26; dep = 0.9; }
    else if (L.includes("c–h")) { wid = 45; dep = 0.5; }
    else if (L.includes("c≡n") || L.includes("c≡c")) { wid = 16; dep = 0.45; }
    else if (L.includes("c–o")) { wid = 35; dep = 0.7; }
    return { w, wid, dep, l };
  });
  const fp = []; for (let i = 0; i < 9; i++) fp.push({ w: 600 + rnd() * 850, wid: 8 + rnd() * 14, dep: 0.1 + rnd() * 0.25 });
  const T = x => { let a = 0; for (const b of [...bands, ...fp]) a += b.dep / (1 + ((x - b.w) / (b.wid / 2)) ** 2); return Math.max(2, 100 * (1 - Math.min(0.97, a)) - 4); };
  const [ax, X] = SL_axis(W, H, P, 4000, 500, [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500], "wavenumber / cm⁻¹");
  const Y = t => P.t + (100 - t) / 100 * (H - P.t - P.b);
  let pts = []; for (let x = 4000; x >= 500; x -= 4) pts.push(`${X(x).toFixed(1)},${Y(T(x)).toFixed(1)}`);
  let s = ax + `<line x1="${P.l}" y1="${P.t}" x2="${P.l}" y2="${H - P.b}" stroke="${SLC.dim}"/>`;
  for (const t of [0, 50, 100]) s += `<text x="${P.l - 6}" y="${Y(t) + 4}" fill="${SLC.dim}" font-size="11" text-anchor="end">${t}</text>`;
  s += `<text x="12" y="${(P.t + H - P.b) / 2}" fill="${SLC.dim}" font-size="11" text-anchor="middle" transform="rotate(-90 12 ${(P.t + H - P.b) / 2})">transmittance / %</text>`;
  s += `<rect x="${X(1500)}" y="${P.t}" width="${X(500) - X(1500)}" height="${H - P.t - P.b}" fill="#ffffff" fill-opacity="0.03"/><text x="${(X(1500) + X(500)) / 2}" y="${P.t + 12}" fill="${SLC.dim}" font-size="10" text-anchor="middle">fingerprint region (illustrative)</text>`;
  s += `<polyline points="${pts.join(" ")}" fill="none" stroke="${SLC.line}" stroke-width="1.6"/>`;
  bands.forEach((b, i) => { const x = X(b.w), y = Y(T(b.w)); s += `<line x1="${x}" y1="${y + 4}" x2="${x}" y2="${y + 16}" stroke="${SLC.gold}"/><text x="${x}" y="${y + 28}" fill="${SLC.gold}" font-size="11" font-weight="bold" text-anchor="middle">${b.w}</text>`; });
  return SL_svg(W, H, s, "Simulated IR spectrum of " + u.name);
}

const SL_mult = m => ({ s: 1, "br s": 1, d: 2, t: 3, q: 4, quint: 5, sext: 6, sept: 7, dd: 4 }[m] || 0);
const SL_pascal = n => { let r = [1]; for (let i = 1; i < n; i++) r = [1, ...r.slice(1).map((v, k) => v + r[k]), 1]; return r; };
function SL_lines(h) {
  const [d, n, m, J] = h; const j = (Array.isArray(J) ? J[0] : J) || 7;
  if (m === "dd") { const j2 = j > 12 ? 1.8 : j / 2.5; return [[-j / 2 - j2 / 2, 1], [-j / 2 + j2 / 2, 1], [j / 2 - j2 / 2, 1], [j / 2 + j2 / 2, 1]]; }
  const k = SL_mult(m);
  if (!k) { const r = SL_hash(d + m + n); return Array.from({ length: 7 }, (_, i) => [(i - 3) * 3.2, 0.4 + r() * 0.8]); }
  const p = SL_pascal(k); return p.map((v, i) => [(i - (k - 1) / 2) * j, v]);
}
function SL_h1(u) {
  const W = 1000, H = 270, P = { l: 20, r: 20, t: 34, b: 40 };
  const top = Math.max(10, Math.ceil(Math.max(...u.h1.map(h => h[0])) + 1));
  const ticks = []; for (let t = top; t >= 0; t -= (top > 10 ? 2 : 1)) ticks.push(t);
  const [ax, X] = SL_axis(W, H, P, top, 0, ticks, "chemical shift δ / ppm (simulated, 400 MHz)");
  const maxN = Math.max(...u.h1.map(h => h[1]));
  const base = H - P.b, hmax = H - P.t - P.b - 30;
  let s = ax + `<line x1="${X(0)}" y1="${base}" x2="${X(0)}" y2="${base - 18}" stroke="${SLC.dim}"/><text x="${X(0)}" y="${base - 22}" fill="${SLC.dim}" font-size="10" text-anchor="middle">TMS</text>`;
  const sorted = [...u.h1].sort((a, b) => b[0] - a[0]); let lastX = -99, row = 0;
  for (const h of sorted) {
    const x = X(h[0]), ht = 18 + (h[1] / maxN) * hmax;
    const L = SL_lines(h), tot = L.reduce((a, b) => a + b[1], 0), mx = Math.max(...L.map(l => l[1]));
    const spread = L.length > 1 ? 7 : 0;
    L.forEach(([off, v], i) => { const xx = x + (L.length > 1 ? (i - (L.length - 1) / 2) * Math.min(spread, 30 / L.length) : 0); s += `<line x1="${xx}" y1="${base}" x2="${xx}" y2="${base - ht * v / mx}" stroke="${h[2] === "br s" ? SLC.dim : SLC.line}" stroke-width="${h[2] === "br s" ? 4 : 1.6}"/>`; });
    row = (x - lastX < 46) ? (row + 1) % 2 : 0; lastX = x;
    const ly = base - ht - 6 - row * 12;
    s += `<text x="${x}" y="${Math.max(12, ly)}" fill="${SLC.gold}" font-size="10.5" text-anchor="middle">${h[1]}H ${SL_esc(h[2])}</text>`;
  }
  let z = "";
  const bw = 112, bh = 78; let zx = 0;
  sorted.forEach((h, i) => {
    const L = SL_lines(h), mx = Math.max(...L.map(l => l[1])), span = Math.max(...L.map(l => Math.abs(l[0]))) || 1;
    let g = `<rect x="0" y="0" width="${bw - 8}" height="${bh}" rx="6" fill="#ffffff" fill-opacity="0.03" stroke="${SLC.grid}"/>`;
    L.forEach(([off, v]) => { const xx = (bw - 8) / 2 + off / span * 36; g += `<line x1="${xx}" y1="${bh - 20}" x2="${xx}" y2="${bh - 20 - 40 * v / mx}" stroke="${h[2] === "br s" ? SLC.dim : SLC.line}" stroke-width="${h[2] === "br s" ? 5 : 1.6}"/>`; });
    g += `<text x="${(bw - 8) / 2}" y="${bh - 6}" fill="${SLC.ink}" font-size="10.5" text-anchor="middle">δ ${h[0]} · ${SL_esc(h[2])}</text>`;
    z += `<g transform="translate(${zx},0)">${g}</g>`; zx += bw;
  });
  const zoom = SL_svg(Math.max(zx, 120), bh + 2, z, "Expanded multiplets");
  return SL_svg(W, H, s, "Simulated proton NMR spectrum of " + u.name) + `<div class="sl-k">Each signal expanded (line heights from Pascal's triangle; m = complex multiplet, drawn schematically)</div><div class="sl-zoom">${zoom}</div>`;
}
function SL_c13(u) {
  const W = 1000, H = 200, P = { l: 20, r: 20, t: 30, b: 40 };
  const ticks = [220, 200, 180, 160, 140, 120, 100, 80, 60, 40, 20, 0];
  const [ax, X] = SL_axis(W, H, P, 220, 0, ticks, "chemical shift δ / ppm (simulated, proton-decoupled)");
  let s = ax, last = -99, row = 0; const base = H - P.b;
  for (const [d, l] of [...u.c13].sort((a, b) => b[0] - a[0])) {
    const x = X(d); s += `<line x1="${x}" y1="${base}" x2="${x}" y2="${base - 100}" stroke="${SLC.line}" stroke-width="1.6"/>`;
    row = (x - last < 30) ? (row + 1) % 3 : 0; last = x;
    s += `<text x="${x}" y="${base - 106 - row * 12}" fill="${SLC.gold}" font-size="10.5" text-anchor="middle">${d}</text>`;
  }
  return SL_svg(W, H, s, "Simulated carbon-13 NMR spectrum of " + u.name);
}
function SL_ms(u) {
  const W = 1000, H = 270, P = { l: 44, r: 14, t: 20, b: 40 };
  const rnd = SL_hash(u.id + "ms");
  const M = u.ms.M, top = Math.ceil((Math.max(M, ...u.ms.peaks.map(p => p[0])) + 10) / 10) * 10;
  const ticks = []; for (let t = 0; t <= top; t += (top > 150 ? 20 : 10)) ticks.push(t);
  const P2 = { ...P }; const X = v => P.l + v / top * (W - P.l - P.r);
  let s = `<line x1="${P.l}" y1="${H - P.b}" x2="${W - P.r}" y2="${H - P.b}" stroke="${SLC.dim}"/>`;
  for (const t of ticks) s += `<line x1="${X(t)}" y1="${H - P.b}" x2="${X(t)}" y2="${H - P.b + 5}" stroke="${SLC.dim}"/><text x="${X(t)}" y="${H - P.b + 18}" fill="${SLC.dim}" font-size="11" text-anchor="middle">${t}</text>`;
  s += `<text x="${(P.l + W - P.r) / 2}" y="${H - 4}" fill="${SLC.dim}" font-size="11" text-anchor="middle">m/z</text>`;
  const Y = v => H - P.b - v / 100 * (H - P.t - P.b - 20);
  s += `<line x1="${P.l}" y1="${Y(0)}" x2="${P.l}" y2="${Y(100)}" stroke="${SLC.dim}"/>`;
  for (const t of [0, 50, 100]) s += `<text x="${P.l - 6}" y="${Y(t) + 4}" fill="${SLC.dim}" font-size="11" text-anchor="end">${t}</text>`;
  s += `<text x="12" y="${(P.t + H - P.b) / 2}" fill="${SLC.dim}" font-size="11" text-anchor="middle" transform="rotate(-90 12 ${(P.t + H - P.b) / 2})">relative abundance / %</text>`;
  const hasBr = /Br/.test(u.formula), hasCl = /Cl/.test(u.formula);
  let mH = 25; const H_ = {};
  for (const [m, l] of u.ms.peaks) {
    const L = l.toLowerCase(); let v;
    if (L.includes("base")) v = 100;
    else if (/^m⁺/.test(L) || L.startsWith("m⁺")) { v = L.includes("weak") || L.includes("absent") ? 6 : 22 + rnd() * 18; mH = v; }
    else if (L.includes("m+4")) v = hasBr ? mH * 0.98 : mH * 0.11;
    else if (L.includes("m+2")) v = hasBr ? (L.includes("⁷⁹br⁸¹br") ? mH * 1.95 : mH * 0.97) : (L.includes("³⁵cl³⁷cl") ? mH * 0.65 : mH / 3);
    else v = 20 + rnd() * 45;
    H_[m] = Math.min(100, v);
  }
  if (!Object.values(H_).some(v => v === 100)) { const k = Object.keys(H_).sort((a, b) => H_[b] - H_[a])[0]; H_[k] = 100; }
  s += `<line x1="${X(M + 1)}" y1="${Y(H_[M] ? H_[M] * 0.045 : 1)}" x2="${X(M + 1)}" y2="${Y(0)}" stroke="${SLC.line}" stroke-width="2"/>`;
  let last = -99, row = 0;
  for (const m of Object.keys(H_).map(Number).sort((a, b) => a - b)) {
    const x = X(m); s += `<line x1="${x}" y1="${Y(0)}" x2="${x}" y2="${Y(H_[m])}" stroke="${SLC.line}" stroke-width="2.4"/>`;
    row = (x - last < 26) ? (row + 1) % 2 : 0; last = x;
    s += `<text x="${x}" y="${Y(H_[m]) - 5 - row * 12}" fill="${m === M ? SLC.red : SLC.gold}" font-size="11" font-weight="bold" text-anchor="middle">${m}</text>`;
  }
  return SL_svg(W, H, s, "Simulated mass spectrum of " + u.name);
}
const SL_tbl = (head, rows) => `<table class="sl-t"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const S = JSON.parse(await ad.read("_Data/spectro.json"));
  const root = dv.container.createDiv({ cls: "sl" });
  const note = `<div class="sl-warn"><b>Simulated spectra.</b> Drawn from typical literature values written for this vault (the same data as the <a class="internal-link" data-href="Spectroscopy Trainer" href="Spectroscopy Trainer">Spectroscopy Trainer</a>), not measured spectra. Peak positions are realistic; peak shapes, heights and the fingerprint region are illustrative.</div>`;
  const md = async (el, t) => { el.innerHTML = t; el.querySelectorAll("a.internal-link").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.href, dv.currentFilePath, false); }); };
  if (input && input.id) {
    const u = S.find(x => x.id === input.id);
    if (!u) { root.setText("Compound not found."); return; }
    const head = root.createDiv({ cls: "sl-head" });
    const f = u.svg && app.vault.getAbstractFileByPath(u.svg);
    head.innerHTML = `${f ? `<img class="sl-mol" src="${app.vault.getResourcePath(f)}">` : ""}<div><div class="sl-meta"><b>${SL_sub(u.formula)}</b><br>M = ${u.ms.M}<br>${SL_esc(u.class)}</div></div>`;
    await md(root.createDiv(), note);
    const sec = (t, inner, tbl) => { const d = root.createDiv({ cls: "sl-sec" }); d.innerHTML = `<div class="sl-h">${t}</div><div class="sl-plot">${inner}</div>${tbl ? `<details class="sl-d"><summary>Peak list and assignments</summary>${tbl}</details>` : ""}`; };
    sec("Mass spectrum", SL_ms(u), SL_tbl(["m/z", "Ion"], u.ms.peaks.map(([m, l]) => [`<b>${m}</b>`, SL_esc(l)])) + (u.ms.notes ? `<p>${SL_esc(u.ms.notes)}</p>` : ""));
    sec("Infrared spectrum", SL_ir(u), SL_tbl(["cm⁻¹", "Assignment"], u.ir.map(([w, l]) => [`<b>${w}</b>`, SL_esc(l)])));
    sec("¹H NMR spectrum", SL_h1(u), SL_tbl(["δ / ppm", "H", "Splitting", "J / Hz", "Assignment"], u.h1.map(([d, n, m, j, a]) => [`<b>${d}</b>`, n, SL_esc(m), j == null ? "" : j, SL_esc(a)])));
    sec("¹³C NMR spectrum", SL_c13(u), SL_tbl(["δ / ppm", "Carbon"], u.c13.map(([d, a]) => [`<b>${d}</b>`, SL_esc(a)])));
    if (u.uv) sec("UV–visible", `<p>λmax = <b>${u.uv.lambda_max} nm</b> (ε ≈ ${u.uv.epsilon}, ${SL_esc(u.uv.solvent)}). ${SL_esc(u.uv.notes)}</p>`);
    const ex = root.createDiv({ cls: "sl-sec" }); ex.innerHTML = `<details class="sl-d" open><summary>How the spectra fit the structure</summary><p>${SL_esc(u.explain)}</p></details>`;
  } else {
    await md(root.createDiv(), note);
    const bar = root.createDiv({ cls: "sl-bar" });
    const q = bar.createEl("input", { type: "search", placeholder: "Search 73 compounds by name, formula or class…" });
    const groups = { "Alkanes, alkenes, alkynes": /alk[aey]n|diene/, "Haloalkanes and aryl halides": /halide|haloalkane/, "Alcohols and phenols": /alcohol|phenol/, "Aldehydes and ketones": /aldehyde|ketone/, "Acids and derivatives": /acid|ester|amide|anhydride|chloride|nitrile/, "Amines and nitro compounds": /amin|nitro/, "Ethers and arenes": /ether|arene/ };
    await dv.view("_Scripts/molcard");
    const GC = { "Alkanes, alkenes, alkynes": "#facc15", "Haloalkanes and aryl halides": "#a3e635", "Alcohols and phenols": "#60a5fa", "Aldehydes and ketones": "#f472b6", "Acids and derivatives": "#fb923c", "Amines and nitro compounds": "#34d399", "Ethers and arenes": "#22d3ee", "Other": "#94a3b8" };
    const prec = [["Haloalkanes and aryl halides", /halide|haloalkane/], ["Acids and derivatives", /acid|ester|amide|anhydride|chloride|nitrile|aminobenzoate/], ["Aldehydes and ketones", /aldehyde|ketone/], ["Amines and nitro compounds", /amin|nitro/], ["Alcohols and phenols", /alcohol|phenol/], ["Ethers and arenes", /ether|arene/], ["Alkanes, alkenes, alkynes", /alk[aey]n|diene/]];
    const grp = u => (prec.find(([g, re]) => re.test(u.class)) || ["Other"])[0];
    const order = [...Object.keys(groups), "Other"];
    let gSel = "all";
    const chips = root.createDiv({ cls: "sl-chips" });
    const list = root.createDiv();
    const drawChips = () => {
      chips.innerHTML = [["all", "All", S.length, "#f5c542"]].concat(order.map(g => [g, g, S.filter(u => grp(u) === g).length, GC[g]]).filter(x => x[2])).map(([k, lab, n, c]) => `<button class="sl-chip ${gSel === k ? "is-on" : ""}" data-g="${SL_esc(k)}" style="--c:${c}">${SL_esc(lab)} <span>${n}</span></button>`).join("");
      chips.querySelectorAll(".sl-chip").forEach(b => b.onclick = () => { gSel = b.dataset.g; drawChips(); draw(); });
    };
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      const hit = S.filter(u => (!t || (u.name + " " + u.formula + " " + u.class).toLowerCase().includes(t)) && (gSel === "all" || grp(u) === gSel));
      let h = "";
      for (const g of order) {
        const us = hit.filter(u => grp(u) === g);
        if (!us.length) continue;
        h += `<div class="sl-g" style="--c:${GC[g]}"><i></i>${g} <span>${us.length}</span></div><div class="sl-grid">${us.map(u => `<a class="sl-card" style="--c:${GC[g]}" data-id="${SL_esc(u.id)}" data-href="${SL_esc(SL_page(u))}" title="Click for its card · Ctrl-click opens the full spectra page"><b>${SL_esc(u.name)}</b><span class="sl-f">${SL_sub(u.formula)}</span><span class="sl-meta"><em>${SL_esc(u.class)}</em><small>L${u.level}</small></span></a>`).join("")}</div>`;
      }
      list.innerHTML = h || `<p>No match.</p>`;
      list.querySelectorAll("a.sl-card").forEach(a => { a.title = "Open its spectra page"; a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.href, dv.currentFilePath, e.ctrlKey || e.metaKey); }; if (window.ocCard) { const cb = document.createElement("button"); cb.className = "oc-cardbtn"; cb.title = "Molecule card"; cb.setAttribute("aria-label", "Molecule card"); cb.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>'; a.appendChild(cb); cb.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); window.ocCard.spec(S.find(x => x.id === a.dataset.id), a.dataset.href); }; } });
    };
    drawChips();
    q.oninput = draw; draw();
  }
}
