// NMR splitting trees.  await dv.view("_Scripts/nmrtree")
// Pick a compound from _Data/spectro.json, tap a ¹H signal, and watch its peak split once for every neighbouring H (the n + 1 rule).
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx, esc = X.esc;
  const S = JSON.parse(await app.vault.adapter.read("_Data/spectro.json")).filter(u => u.h1 && u.h1.length);
  const MULT = { s: ["singlet", 0], d: ["doublet", 1], t: ["triplet", 2], q: ["quartet", 3], quint: ["quintet", 4], sext: ["sextet", 5], sept: ["septet", 6], dd: ["doublet of doublets", 2], m: ["multiplet", -1], "br s": ["broad singlet", -2] };
  const st = Object.assign({ id: "u01", sig: 0, n: null }, JSON.parse(localStorage.getItem("oc-nmrtree") || "{}"));
  const save = () => localStorage.setItem("oc-nmrtree", JSON.stringify({ id: st.id, sig: st.sig }));
  const root = dv.container.createDiv({ cls: "ex nt" });
  let anim = 0;
  const pascal = n => { let r = [1]; for (let i = 0; i < n; i++) r = r.map((v, k) => v + (r[k - 1] || 0)).concat(1); return r; };
  // splitting steps (Hz) for a signal
  const steps = h => { const m = MULT[h[2]] || MULT.m, J = h[3] || 7; if (st.n != null) return Array(st.n).fill(J); if (h[2] === "dd") return [J, Math.max(2, J * 0.45)]; return m[1] > 0 ? Array(m[1]).fill(J) : []; };
  // build the tree: levels of {x (Hz), w (weight)} plus connectors
  const tree = js => { let lv = [[{ x: 0, w: 1 }]]; for (const J of js) { const prev = lv[lv.length - 1], nx = new Map(); for (const p of prev) for (const s of [-1, 1]) { const x = +(p.x + s * J / 2).toFixed(3); nx.set(x, (nx.get(x) || 0) + p.w); } lv.push([...nx.entries()].sort((a, b) => a[0] - b[0]).map(([x, w]) => ({ x, w }))); } return lv; };
  const svgTree = (js, sel) => {
    const lv = tree(js), W = 520, LH = 46, H = 40 + LH * js.length + 120, span = Math.max(1, js.reduce((a, b) => a + b, 0)), sc = Math.min(26, 380 / span), cx = W / 2;
    let g = "";
    lv.forEach((L, i) => {
      const y = 22 + i * LH, d = (i * 0.75).toFixed(2);
      if (i > 0) lv[i - 1].forEach(p => [-1, 1].forEach(s => { const x2 = p.x + s * js[i - 1] / 2; g += `<line class="nt-c" style="animation-delay:${d}s" x1="${cx + p.x * sc}" y1="${y - LH + 8}" x2="${cx + x2 * sc}" y2="${y}"/>`; }));
      if (i < lv.length - 1) L.forEach(p => g += `<line class="nt-v" style="animation-delay:${d}s" x1="${cx + p.x * sc}" y1="${y}" x2="${cx + p.x * sc}" y2="${y + 8}"/>`);
      if (i > 0) g += `<text class="nt-lv" style="animation-delay:${d}s" x="8" y="${y + 4}">split by H ${i}${js[i - 1] ? ` · J = ${js[i - 1]} Hz` : ""}</text>`;
    });
    const last = lv[lv.length - 1], tot = last.reduce((a, p) => a + p.w, 0), maxw = Math.max(...last.map(p => p.w)), base = 40 + LH * js.length + 100, d = (js.length * 0.75 + 0.2).toFixed(2);
    last.forEach(p => { const h = 80 * p.w / maxw; g += `<line class="nt-pk" style="animation-delay:${d}s" x1="${cx + p.x * sc}" y1="${base}" x2="${cx + p.x * sc}" y2="${base - h}"/><text class="nt-w" style="animation-delay:${d}s" x="${cx + p.x * sc}" y="${base - h - 6}">${p.w}</text>`; });
    g += `<line class="nt-base" x1="20" y1="${base}" x2="${W - 20}" y2="${base}"/>`;
    return `<svg class="nt-svg" viewBox="0 0 ${W} ${base + 14}" preserveAspectRatio="xMidYMid meet">${g}</svg>`;
  };
  const svgSpec = (u, sel) => {
    const sh = u.h1.map(h => h[0]); let lo = Math.max(0, Math.floor(Math.min(...sh) - 0.8)), hi = Math.min(13, Math.ceil(Math.max(...sh) + 0.8)); if (hi - lo < 4) { const m = (hi + lo) / 2; lo = Math.max(0, Math.floor(m - 2)); hi = lo + 4; }
    const W = 520, H = 190, x = p => 30 + (hi - p) / (hi - lo) * (W - 60), maxH = Math.max(...u.h1.map(h => h[1]));
    let g = "";
    for (let p = lo; p <= hi; p += (hi - lo > 8 ? 2 : 1)) g += `<line class="nt-tk" x1="${x(p)}" y1="${H - 26}" x2="${x(p)}" y2="${H - 22}"/><text class="nt-ax" x="${x(p)}" y="${H - 8}">${p}</text>`;
    u.h1.forEach((h, i) => {
      const m = MULT[h[2]] || MULT.m, J = h[3] || 7, js = h[2] === "dd" ? [J, J * 0.45] : m[1] > 0 ? Array(m[1]).fill(J) : [], L = tree(js), pk = L[L.length - 1], mw = Math.max(...pk.map(q => q.w)), tall = (H - 50) * h[1] / maxH;
      const bx = x(h[0]), on = i === st.sig;
      g += `<g class="nt-sig ${on ? "is-on" : ""}" data-i="${i}"><rect x="${bx - 22}" y="10" width="44" height="${H - 36}" class="nt-hit"/>`;
      if (m[1] === -2) g += `<path class="nt-pl" d="M${bx - 10},${H - 26} Q${bx},${H - 26 - tall * 0.8} ${bx + 10},${H - 26}"/>`;
      else if (m[1] === -1) for (let k = -3; k <= 3; k++) g += `<line class="nt-pl" x1="${bx + k * 2.6}" y1="${H - 26}" x2="${bx + k * 2.6}" y2="${H - 26 - tall * (1 - Math.abs(k) / 5) * 0.6}"/>`;
      else pk.forEach(q => g += `<line class="nt-pl" x1="${bx + q.x * 0.9}" y1="${H - 26}" x2="${bx + q.x * 0.9}" y2="${H - 26 - tall * q.w / mw}"/>`);
      g += `<text class="nt-int" x="${bx}" y="${Math.max(12, H - 32 - tall)}">${h[1]}H</text></g>`;
    });
    g += `<line class="nt-base" x1="20" y1="${H - 26}" x2="${W - 20}" y2="${H - 26}"/><text class="nt-ax" x="${W - 22}" y="${H - 34}" text-anchor="end">δ / ppm</text>`;
    return `<svg class="nt-spec" viewBox="0 0 ${W} ${H}">${g}</svg>`;
  };
  const draw = () => {
    const u = S.find(x => x.id === st.id) || S[0]; st.id = u.id; if (st.sig >= u.h1.length) st.sig = 0;
    const h = u.h1[st.sig], m = MULT[h[2]] || MULT.m, js = steps(h), n = st.n != null ? st.n : m[1], f = app.vault.getAbstractFileByPath(u.svg || "");
    const pas = n >= 0 ? pascal(n).join(" : ") : "";
    const say = m[1] === -2 ? "A broad singlet is usually an O–H or N–H. Its H swaps quickly between molecules, so it does not split and is not split by its neighbours. Shake with D₂O and it disappears."
      : m[1] === -1 ? "A multiplet: several sets of neighbours with different J values overlap, so the peaks pile up into a cluster. Count the neighbours from the structure instead."
      : h[2] === "dd" ? "Two different neighbouring H, with two different J values: split into a doublet, then each line split again into a doublet. Four lines of equal height."
      : `${n} neighbouring H on the adjacent carbon(s) → ${n} + 1 = ${n + 1} peak${n ? "s" : ""}: a ${m[0]}${n ? `, heights in the ratio ${pas} (Pascal's triangle)` : ". No H on the next carbon, so nothing to split it"}.`;
    root.innerHTML = `<div class="nt-top"><div class="ot-panel nt-pick"><div class="ex-k">Compound</div><div class="ex-row"><select class="nt-sel">${S.map(x => `<option value="${x.id}" ${x.id === u.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select><button class="ot-btn nt-rand" title="Random compound">🎲</button></div>
        ${f ? `<div class="nt-mol"><img src="${app.vault.getResourcePath(f)}" alt=""></div>` : ""}<div class="nt-f">${esc(u.formula || "")}</div></div>
      <div class="ot-panel nt-specp"><div class="ex-k">¹H NMR spectrum · tap a signal</div>${svgSpec(u)}
        <div class="ex-chips nt-chips">${u.h1.map((x, i) => `<button class="ex-chip ${i === st.sig ? "is-on" : ""}" data-i="${i}" style="--c:#22d3ee">${x[0]} ppm · ${esc(x[4] || "")} · ${x[2]}</button>`).join("")}</div></div></div>
      <div class="nt-main"><div class="ot-panel nt-treep"><div class="ex-k">Splitting tree for δ ${h[0]} ppm (${esc(h[4] || "")}, ${h[1]}H)</div>${js.length || m[1] === 0 ? svgTree(js) : `<div class="nt-none">${m[1] === -2 ? "Broad singlet: no splitting" : "Overlapping multiplet"}</div>`}
          <div class="ex-row nt-ctl"><button class="ot-btn nt-play">▶ Replay</button><span class="ex-sub">or try any number of neighbours:</span>${[0, 1, 2, 3, 4, 5, 6].map(k => `<button class="ex-chip nt-n ${st.n === k ? "is-on" : ""}" data-n="${k}" style="--c:#f5c542">${k}</button>`).join("")}${st.n != null ? `<button class="ex-chip nt-n" data-n="x" style="--c:#94a3b8">back to the real one</button>` : ""}</div></div>
        <div class="ot-panel nt-say"><div class="ex-k">What it means</div><p class="nt-big">${st.n != null ? `${st.n} neighbours → ${st.n + 1} peaks` : esc(m[0])}</p><p>${esc(say)}</p>${h[3] && m[1] > 0 ? `<p class="ex-sub">J = ${h[3]} Hz. Signals that split each other always share the same J: look for the matching partner.</p>` : ""}
          <div class="ex-k" style="margin-top:12px">n + 1 rule</div><table class="nt-tab">${[0, 1, 2, 3, 4].map(k => `<tr class="${k === n ? "is-on" : ""}"><td>${k}</td><td>${["singlet", "doublet", "triplet", "quartet", "quintet"][k]}</td><td>${pascal(k).join(":")}</td></tr>`).join("")}</table></div></div>`;
    root.querySelector(".nt-sel").onchange = e => { st.id = e.target.value; st.sig = 0; st.n = null; save(); draw(); };
    root.querySelector(".nt-rand").onclick = () => { st.id = S[Math.floor(Math.random() * S.length)].id; st.sig = 0; st.n = null; save(); draw(); };
    root.querySelectorAll(".nt-sig, .nt-chips .ex-chip").forEach(g => g.onclick = () => { st.sig = +g.dataset.i; st.n = null; save(); draw(); });
    root.querySelectorAll(".nt-n").forEach(b => b.onclick = () => { st.n = b.dataset.n === "x" ? null : +b.dataset.n; draw(); });
    root.querySelector(".nt-play").onclick = () => { const s = root.querySelector(".nt-svg"); if (s) { const c = s.cloneNode(true); s.replaceWith(c); } };
  };
  draw();
}
