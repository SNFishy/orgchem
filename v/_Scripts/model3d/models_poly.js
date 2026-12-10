// Polymers and transition states.
const V = H.V, K = 0.3;
// zigzag backbone: carbon j at x = 1.27 j, z = ±0.44; hydrogens/substituents ±y and tilted away from the zigzag
const zz = j => [j * 1.27, 0, j % 2 ? 0.44 : -0.44];
const subs = j => { const c = zz(j), out = j % 2 ? 1 : -1; return [V.add(c, [0, 0.9, out * 0.55]), V.add(c, [0, -0.9, out * 0.55])]; };
R({
  id: "pe", cat: "poly", ch: [8, 31], title: "Chain-growth polymerisation of ethene",
  what: "A radical at the end of the growing chain adds to the π bond of a new ethene molecule. The radical moves to the new chain end, ready to add the next one.",
  params: [{ k: "spd", l: "Additions per cycle", opts: [[6, "6"], [10, "10"]], v: 6 }],
  look: ["Each addition breaks one C=C π bond and makes one new C–C σ bond: about 80 kJ mol⁻¹ released every time.", "The unpaired electron (gold) is always on the last carbon.", "Real chains grow to thousands of units before two radicals meet and the chain terminates.", "The repeating unit of poly(ethene) is –CH₂–CH₂–."],
  eq: ["n\\,\\text{CH}_2\\text{=CH}_2 \\rightarrow \\text{–(CH}_2\\text{–CH}_2\\text{)}_n\\text{–}"],
  view: { yaw: -0.25, pitch: 0.35, zoom: 0.95 },
  draw(g, P, t, S) {
    const N = Number(P.spd), cyc = t * 0.45, n = Math.floor(cyc) % N, s = cyc % 1, nc = 2 + 2 * n, sh = -(nc + 1) * 1.27 / 2;
    const A = [], B = [];
    for (let j = 0; j < nc; j++) { A.push({ e: "C", p: V.add(zz(j), [sh, 0, 0]) }); if (j) B.push([j - 1, j, 1]); }
    for (let j = 0; j < nc; j++) for (const h of subs(j)) { A.push({ e: "H", p: V.add(h, [sh, 0, 0]) }); B.push([j, A.length - 1, 1]); }
    const end = nc - 1, a = H.ease(Math.min(1, s / 0.6)), b = H.ease(Math.max(0, (s - 0.45) / 0.55));
    const far1 = [nc * 1.27 + 2.6, 0.8, 1.6], far2 = [nc * 1.27 + 3.9, 0.8, 1.6];
    const c1 = V.add(V.lerp(far1, zz(nc), a), [sh, 0, 0]), c2 = V.add(V.lerp(far2, zz(nc + 1), a), [sh, 0, 0]);
    const i1 = A.length; A.push({ e: "C", p: c1 }); A.push({ e: "C", p: c2, hl: b > 0.6 ? "#f5c542" : null });
    B.push([i1, i1 + 1, 2 - b]); B.push([end, i1, a > 0.85 ? Math.min(1, 0.4 + b) : 0]);
    for (const [ci, j] of [[i1, nc], [i1 + 1, nc + 1]]) for (const h of subs(j)) { const hh = V.add(V.lerp(V.add(h, V.sub(ci === i1 ? far1 : far2, zz(j))), h, a), [sh, 0, 0]); A.push({ e: "H", p: hh }); B.push([ci, A.length - 1, 1]); }
    A[end].hl = b < 0.6 ? "#f5c542" : null;
    H.atoms(g, A, B, { k: K });
    const rad = b < 0.6 ? A[end].p : A[i1 + 1].p; g.text(V.add(V.mul(rad, K), [0, 0, 0.25]), "•", "#f5c542", 22, true);
    if (a > 0.2 && b < 0.4) { H.curly(g, V.mul(V.add(A[end].p, [0, 0, 0.5]), K), V.mul(V.lerp(c1, A[end].p, 0.5), K), [0, 0, 1], Math.min(1, (a - 0.2) * 2), "#e0245e"); }
    S.n = nc / 2 + (b > 0.6 ? 1 : 0);
  },
  read(P, t, S) { return `<span>chain: <b>${S.n}</b> ethene units</span><span>radical at the chain end <b>•</b></span>`; }
});
const rng = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
R({
  id: "tactic", cat: "poly", ch: [31], title: "Tacticity of poly(propene)",
  what: "Every other backbone carbon in poly(propene) carries a methyl group. How those methyls are arranged decides how well the chains pack, and so how hard and crystalline the plastic is.",
  params: [{ k: "m", l: "Arrangement", opts: [["iso", "isotactic"], ["syn", "syndiotactic"], ["at", "atactic"]], v: "iso" }, { k: "spin", l: "Turn", bool: true, v: false }],
  look: ["Isotactic: every methyl on the same side of the zigzag. Syndiotactic: alternating sides. Atactic: random.", "Regular (iso- and syndiotactic) chains pack into crystalline regions: strong, high-melting plastic. Atactic poly(propene) is soft and sticky.", "Ziegler–Natta catalysts make isotactic poly(propene); radical polymerisation gives mostly atactic material.", "Each methyl-bearing carbon is a stereocentre in the chain, so tacticity is a question of relative configuration."],
  view: { yaw: 0, pitch: 0.95, zoom: 0.9 },
  draw(g, P, t, S) {
    const N = 12, sh = -(N - 1) * 1.27 / 2, r = rng(7), A = [], B = [], side = [];
    for (let j = 0; j < N; j++) { A.push({ e: "C", p: V.add(zz(j), [sh, 0, 0]) }); if (j) B.push([j - 1, j, 1]); }
    for (let j = 0; j < N; j++) { const [u, d] = subs(j); let me = null;
      if (j % 2 === 1) { const k = (j - 1) / 2, up = P.m === "iso" ? true : P.m === "syn" ? k % 2 === 0 : r() < 0.5; me = up ? 0 : 1; side.push(up); }
      [u, d].forEach((h, q) => { A.push({ e: me === q ? "C" : "H", p: V.add(me === q ? V.add(zz(j), V.mul(V.norm(V.sub(h, zz(j))), 1.53)) : h, [sh, 0, 0]), hl: me === q ? "#f5c542" : null }); B.push([j, A.length - 1, 1]); }); }
    const tf = P.spin ? A.map(a => ({ ...a, p: V.rot(a.p, [1, 0, 0], t * 0.5) })) : A;
    H.atoms(g, tf, B, { k: K });
    S.side = side;
  },
  read(P, t, S) { return `<span>methyls: <b>${S.side.map(x => x ? "▲" : "▼").join("")}</b></span><span>${P.m === "at" ? "irregular: <b>amorphous</b>" : "regular: <b>crystalline</b>"}</span>`; }
});
R({
  id: "crystal", cat: "poly", ch: [31], title: "Crystalline and amorphous polymers",
  what: "Polymer chains can line up into ordered crystallites or tangle at random. Heating a semicrystalline polymer passes the glass transition (Tg) and then melts the crystallites (Tm).",
  params: [{ k: "T", l: "Temperature", min: 0, max: 100, step: 1, v: 20, u: "" }, { k: "auto", l: "Heat and cool", bool: true, v: true }],
  look: ["Below Tg the amorphous chains are frozen: the plastic is hard and glassy.", "Between Tg and Tm the tangled parts can move (rubbery, flexible) but the crystallites (lined-up chains) hold it together.", "Above Tm the crystallites melt and every chain is a random coil.", "Regular chains (isotactic, no bulky branches, strong attractions between chains) crystallise more."],
  eq: ["T_g < T_m"],
  view: { yaw: 0.35, pitch: 0.3, zoom: 0.95 },
  draw(g, P, t, S) {
    const T = P.auto ? 50 - 50 * Math.cos(t * 0.35) : P.T, Tg = 30, Tm = 70; S.T = T;
    const order = Math.max(0, Math.min(1, (Tm + 6 - T) / 12)), wig = T < Tg ? 0 : Math.min(1, (T - Tg) / (Tm - Tg)) * 0.25;
    for (let c = 0; c < 7; c++) { const r = rng(11 + c * 7), y = ((c % 4) - 1.5) * 0.42, z = (Math.floor(c / 4) - 0.5) * 0.42 * 1.2; let p = [-2.2, y, z], d = [1, 0, 0];
      const coil = [p], line = [];
      for (let j = 0; j < 26; j++) { d = V.norm(V.add(V.mul(d, 0.55), [r() - 0.5, r() - 0.5, r() - 0.5])); p = V.add(p, V.mul(d, 0.22)); coil.push(p); }
      for (let j = 0; j <= 26; j++) line.push([-2.2 + j * 0.17, y + (j % 2 ? 0.05 : -0.05), z]);
      const pts = line.map((q, j) => V.add(V.lerp(coil[j], q, order), [0, 0, Math.sin(t * 6 + j + c) * wig * 0.1]));
      g.line(pts, order > 0.6 ? "#60a5fa" : "#9aa3b5", 3, 0.95); }
    S.state = T < Tg ? "glassy (below Tg)" : T < Tm ? "rubbery, crystallites intact" : "melt (above Tm)";
  },
  read(P, t, S) { return `<span>T = <b>${Math.round(S.T)}</b> on a 0–100 scale · Tg 30 · Tm 70</span><span><b>${S.state}</b></span>`; }
});
// Hammond postulate: X–H + Y -> X + H–Y with a moving transition state
R({
  id: "hammond", cat: "poly", ch: [7, 10], title: "Transition states and the Hammond postulate",
  what: "A transition state is the highest-energy point on the reaction path, with bonds half made and half broken. The Hammond postulate: it looks most like whichever species, reactants or products, is closer to it in energy.",
  params: [{ k: "dG", l: "ΔG° of the step", min: -80, max: 80, step: 1, v: -40, u: "kJ mol⁻¹" }, { k: "x", l: "Position along the reaction path", min: 0, max: 100, step: 1, v: 50, u: "%", pause: true }, { k: "auto", l: "Run the reaction", bool: true, v: true }],
  look: ["Exergonic step (ΔG° < 0): early transition state, close to the reactants: the H has barely left X.", "Endergonic step (ΔG° > 0): late transition state, close to the products: the H is almost on Y.", "This is why the more stable carbocation forms faster: the step is endergonic, its TS looks like the carbocation, so whatever stabilises the carbocation also lowers the TS.", "Dashed bonds are partial bonds; the HUD marks the TS position on the energy curve."],
  eq: ["\\Delta G^{\\ddagger} = G_{\\text{TS}} - G_{\\text{reactants}}", "\\text{rate} \\propto e^{-\\Delta G^{\\ddagger}/RT}"],
  view: { yaw: 0.3, pitch: 0.3, zoom: 1.2 },
  draw(g, P, t, S) {
    const lam = 170, xs = 0.5 + P.dG / (2 * lam) * 0.9, x = P.auto ? (Math.sin(t * 0.7 - 1.57) + 1) / 2 : P.x / 100; S.xs = xs; S.x = x;
    const Ea = lam / 4 * Math.pow(1 + P.dG / lam, 2); S.Ea = Ea;
    const o1 = x < xs ? 1 - 0.5 * x / xs : 0.5 * (1 - x) / (1 - xs), o2 = 1 - o1; // bond orders
    const X = [-1.9, 0, 0], Y = [1.9, 0, 0], Hp = V.lerp([-0.8, 0, 0], [0.8, 0, 0], H.ease(o2 < 0.5 ? o2 : o2));
    const A = [{ e: "C", p: X, lab: "X" }, { e: "Br", p: Y, lab: "Y" }, { e: "H", p: Hp, hl: "#f5c542" }];
    A[0].hl = "#9aa3b5"; A[1].hl = "#f97316";
    H.atoms(g, A, [[0, 2, o1 > 0.98 ? 1 : o1 < 0.05 ? 0 : o1 * 0.99], [1, 2, o2 > 0.98 ? 1 : o2 < 0.05 ? 0 : o2 * 0.99]], { k: K * 1.3 });
    S.ts = Math.abs(x - xs) < 0.04;
    S.pts = H.range(41, i => { const q = i / 40, r0 = 0.3, p0 = 0.3 + P.dG / 260; const top = 0.3 + Math.max(P.dG, 0) / 260 + Ea / 260; const y = q < xs ? r0 + (top - r0) * Math.sin(q / xs * Math.PI / 2) ** 2 : p0 + (top - p0) * Math.cos((q - xs) / (1 - xs) * Math.PI / 2) ** 2; return [q, y]; });
  },
  read(P, t, S) { return `<span>ΔG° <b>${P.dG}</b> · ΔG‡ ≈ <b>${S.Ea.toFixed(0)}</b> kJ mol⁻¹ (illustrative)</span><span>TS is <b>${S.xs < 0.45 ? "early (reactant-like)" : S.xs > 0.55 ? "late (product-like)" : "central"}</b></span>${S.ts ? "<span><b>at the transition state</b></span>" : ""}${H.curve(S.pts, S.x, { label: "energy along the reaction path", marks: [[0, "reactants"], [S.xs, "TS"], [1, "products"]] })}`; }
});


// ================================================================ website addition: 3D synthesis-route map
{
const V = H.V, SR_OPTS = [["acid-anhydride", "Acid anhydride"], ["acyl-chloride", "Acyl chloride"], ["alcohol", "Alcohol"], ["aldehyde", "Aldehyde"], ["alkane", "Alkane"], ["alkene", "Alkene"], ["alkylbenzene", "Alkylbenzene"], ["amide", "Amide"], ["amine", "Amine"], ["amino-acid", "α-Amino acid"], ["arene", "Arene (benzene)"], ["aryl-halide", "Aryl halide"], ["aryl-ketone", "Aryl ketone"], ["benzoic-acid", "Benzoic acid"], ["carboxylate", "Carboxylate salt"], ["carboxylic-acid", "Carboxylic acid"], ["ester", "Ester"], ["haloalkane", "Haloalkane"], ["hydroxynitrile", "Hydroxynitrile"], ["imine", "Imine (2,4-DNP)"], ["ketone", "Ketone"], ["nitrile", "Nitrile"], ["nitroarene", "Nitroarene"], ["phenol", "Phenol"], ["polymer", "Polymer"]];
let SRD = null, SRload = null;
const srLoad = () => { if (SRD || SRload) return; SRload = app.vault.adapter.read("_Data/reactions.json").then(t => { SRD = JSON.parse(t); const by = {}; SRD.groups = SRD.groups || {}; const gs = Object.keys(SRD.groups); const xs = SRD.nodes.map(n => n.x), ys = SRD.nodes.map(n => n.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); SRD.nodes.forEach(n => { by[n.id] = n; const gi = Math.max(0, gs.indexOf(n.group)); n.P = [((n.x - x0) / ((x1 - x0) || 1) - 0.5) * 8, (gi - (gs.length - 1) / 2) * 0.45, (0.5 - (n.y - y0) / ((y1 - y0) || 1)) * 6.5]; }); SRD.by = by; }).catch(e => { SRD = { err: String(e) }; }); };
const srPath = (a, b, all) => { if (!SRD || !SRD.edges) return null; if (a === b) return []; const E = SRD.edges.filter(e => all || e.level === "A-level"), prev = { [a]: null }, q = [a];
  while (q.length) { const c = q.shift(); for (const e of E) if (e.from === c && !(e.to in prev)) { prev[e.to] = e; if (e.to === b) { const out = []; let k = b; while (prev[k]) { out.unshift(prev[k]); k = prev[k].from; } return out; } q.push(e.to); } } return null; };
R({
  id: "synroute", cat: "mech", ch: [17, 19, 21, 24], title: "Synthesis routes in 3D: get from A to B", anim: true,
  what: "Every functional group is a node and every reaction a link. Pick a starting material and a target: the shortest route lights up, step by step, with the reagents and conditions for each step.",
  params: [{ k: "a", l: "Start from", opts: SR_OPTS, v: "alkene" }, { k: "b", l: "Make", opts: SR_OPTS, v: "ester" }, { k: "all", l: "Include degree-level reactions", bool: true, v: false }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["Two-step routes are the classic exam question: find the group you can make from both ends.", "Need an extra carbon? Go via a nitrile (haloalkane + CN⁻) or a hydroxynitrile (carbonyl + HCN).", "Oxidation runs alcohol → aldehyde → carboxylic acid; NaBH₄ reduction runs back the other way.", "Gold links are the route; faint links are every other reaction on the map."],
  view: { yaw: 0, pitch: 0.12, zoom: 1.05 },
  draw(g, P, t, S) {
    srLoad(); if (!SRD || !SRD.nodes) { g.text([0, 0, 0], SRD && SRD.err ? "Couldn't load the reaction map" : "loading the reaction map…", "#8b93a7", 14); return; }
    const k = 0.36, rot = P.spin ? Math.sin(t * 0.25) * 0.5 : 0, tf = p => V.mul(V.rot(p, [0, 0, 1], rot), k);
    const path = srPath(P.a, P.b, P.all), onPath = new Set(), onEdge = new Set();
    if (path) { onPath.add(P.a); path.forEach(e => { onPath.add(e.to); onEdge.add(e); }); }
    const E = SRD.edges.filter(e => P.all || e.level === "A-level"), used = new Set(); E.forEach(e => { used.add(e.from); used.add(e.to); });
    for (const e of E) { const a = SRD.by[e.from], b = SRD.by[e.to]; if (!a || !b || onEdge.has(e)) continue; g.seg(tf(a.P), tf(b.P), "rgba(148,163,184,.16)", 1.2); }
    (path || []).forEach((e, i) => { const a = tf(SRD.by[e.from].P), b = tf(SRD.by[e.to].P); g.seg(a, b, "#f5c542", 4, 0.95); const f = (t * 0.6 - i * 0.35) % 1, u = f < 0 ? f + 1 : f; g.ball(V.lerp(a, b, u), 0.05, "#fff7d6", 0.9); const m = V.lerp(a, b, 0.5); g.text(m, String(i + 1), "#14171f", 11, true); g.ball(m, 0.07, "#f5c542", 1); });
    for (const n of SRD.nodes) { if (!used.has(n.id) && !onPath.has(n.id)) continue; const on = onPath.has(n.id), end = n.id === P.a || n.id === P.b, p = tf(n.P);
      g.ball(p, end ? 0.16 : on ? 0.12 : 0.08, n.color || "#94a3b8", on ? 1 : 0.55);
      if (on || end) g.text(V.add(p, [0, 0, 0.2]), n.short || n.label, end ? "#fff" : "#fde68a", end ? 13 : 12, true); else g.text(V.add(p, [0, 0, 0.13]), n.short || n.label, "rgba(230,232,238,.45)", 9); }
    S.path = path; S.a = P.a; S.b = P.b;
  },
  read(P, t, S) {
    if (!SRD || !SRD.by) return "<span>loading…</span>"; const nm = id => (SRD.by[id] || {}).short || id;
    if (S.a === S.b) return `<span>Pick two different groups</span>`;
    if (!S.path) return `<span><b>No route</b> from ${nm(S.a)} to ${nm(S.b)}${P.all ? "" : " with A-level reactions. Try including degree-level ones."}</span>`;
    return `<span><b>${S.path.length} step${S.path.length > 1 ? "s" : ""}</b>: ${nm(S.a)} → ${nm(S.b)}</span>` + S.path.map((e, i) => `<span class="m3-step"><b>${i + 1}.</b> ${nm(e.from)} → ${nm(e.to)}: ${e.reagents}${e.conditions ? `, ${e.conditions}` : ""}</span>`).join("");
  }
});
}
