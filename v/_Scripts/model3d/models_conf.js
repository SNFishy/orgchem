// Conformations: Newman projections, butane, the cyclohexane chair flip.
const V = H.V, K = 0.34, D2R = Math.PI / 180;
// three tetrahedral substituents on carbon c, pointing away along -axis (axis = unit vector from c to its partner), rotated by phase
const tet = (c, axis, len, phase) => H.tri(axis, 109.5, phase).map(d => V.add(c, V.mul(d, len)));
const eButane = f => { const c = Math.cos(f * D2R), c2 = Math.cos(2 * f * D2R), c3 = Math.cos(3 * f * D2R); return 9.7667 + 2.2667 * c - 0.2667 * c2 + 7.2333 * c3; }; // 0° 19, 60° 3.8, 120° 16, 180° 0 kJ/mol
const eEthane = f => 6 * (1 + Math.cos(3 * f * D2R));
function rotor(g, P, t, S, kind) {
  const ang = P.auto ? (t * 40) % 360 : P.phi;
  S.phi = ang;
  const C1 = [-0.77, 0, 0], C2 = [0.77, 0, 0];
  const front = tet(C1, [1, 0, 0], 1.09, 0), back = tet(C2, [-1, 0, 0], 1.09, Math.PI + ang * D2R);
  const A = [{ e: "C", p: C1 }, { e: "C", p: C2 }], B = [[0, 1, 1]];
  const add = (c, list, isFront) => list.forEach((q, k) => {
    const me = kind === "butane" && k === 0;
    if (me) { const n = A.length; A.push({ e: "C", p: V.add(c, V.mul(V.norm(V.sub(q, c)), 1.53)), hl: "#f5c542" }); B.push([isFront ? 0 : 1, n, 1]); const cc = A[n].p; tet(cc, V.norm(V.sub(c, cc)), 1.09, 0.3).forEach(h => { A.push({ e: "H", p: h, a: 0.9 }); B.push([n, A.length - 1, 1]); }); }
    else { A.push({ e: "H", p: q, hl: kind === "ethane" && k === 0 ? (isFront ? "#fb7185" : "#60a5fa") : null }); B.push([isFront ? 0 : 1, A.length - 1, 1]); }
  });
  add(C1, front, true); add(C2, back, false);
  if (S.pressed === "newman") { g.aim([1, 0, 0]); S.pressed = null; }
  if (S.pressed === "side") { g.aim([0, 1, -0.35]); S.pressed = null; }
  H.atoms(g, A, B, { k: K });
  if (P.disc) g.disc(V.mul(C2, K * 0.0), [1, 0, 0], 0.55, "rgba(148,163,184,.18)");
  const d = ((ang % 360) + 360) % 360, dd = Math.min(d, 360 - d);
  if (kind === "ethane") { S.E = eEthane(d); S.name = Math.abs(dd % 120 - 60) < 3 ? "staggered" : dd % 120 < 3 || dd % 120 > 117 ? "eclipsed" : "skew"; }
  else { S.E = eButane(d); S.name = dd < 3 ? "fully eclipsed (CH₃/CH₃)" : Math.abs(dd - 60) < 4 ? "gauche" : Math.abs(dd - 120) < 3 ? "eclipsed (CH₃/H)" : dd > 176 ? "anti" : "skew"; }
}
const curvePts = (f, max) => H.range(73, i => [i / 72, f(i * 5) / max]);
R({
  id: "ethane", cat: "conf", ch: [3], title: "Ethane: Newman projection and rotation",
  what: "Rotation about the C–C single bond is free but not quite: the eclipsed conformation is 12 kJ mol⁻¹ higher than the staggered one.",
  params: [{ k: "auto", l: "Keep turning the back carbon", bool: true, v: true }, { k: "phi", l: "Dihedral angle H–C–C–H", min: 0, max: 360, step: 1, v: 60, u: "°" }, { k: "newman", l: "Look down the C–C bond (Newman)", btn: true }, { k: "side", l: "Side view (sawhorse)", btn: true }],
  look: ["Press 'Look down the C–C bond': the front carbon is the point where three bonds meet, the back carbon is hidden behind it.", "The red and blue hydrogens track the dihedral angle. Staggered = 60°, 180°, 300°; eclipsed = 0°, 120°, 240°.", "The 12 kJ mol⁻¹ barrier is torsional strain: in the staggered form each C–H bonding orbital can overlap with a C–H antibonding orbital on the next carbon.", "At room temperature molecules have plenty of energy to cross a 12 kJ mol⁻¹ barrier, so rotation happens millions of times a second."],
  eq: ["E(\\varphi) \\approx 6\\,(1+\\cos 3\\varphi)\\ \\text{kJ mol}^{-1}", "\\text{barrier} = 12\\ \\text{kJ mol}^{-1} = 3 \\times 4.0\\ \\text{(H/H eclipsing)}"],
  view: { yaw: 0.9, pitch: 0.35, zoom: 1.3 },
  draw(g, P, t, S) { rotor(g, P, t, S, "ethane"); },
  read(P, t, S) { return `<span>dihedral <b>${Math.round(S.phi % 360)}°</b></span><span><b>${S.name}</b></span><span>E = <b>${S.E.toFixed(1)}</b> kJ mol⁻¹</span>${H.curve(curvePts(eEthane, 12.5), (S.phi % 360) / 360, { label: "energy vs dihedral", marks: [[0, "0°"], [1 / 3, "120°"], [2 / 3, "240°"], [1, "360°"]] })}`; }
});
R({
  id: "butane", cat: "conf", ch: [3], title: "Butane: anti, gauche and eclipsed",
  what: "Looking along C2–C3 of butane, the two methyl groups (gold) can be anti, gauche or eclipsed. Each has its own energy.",
  params: [{ k: "auto", l: "Keep turning", bool: true, v: true }, { k: "phi", l: "Dihedral CH₃–C–C–CH₃", min: 0, max: 360, step: 1, v: 180, u: "°" }, { k: "newman", l: "Newman view", btn: true }, { k: "side", l: "Side view", btn: true }],
  look: ["Anti (180°) is the lowest: the methyls are as far apart as possible.", "Gauche (60°) is 3.8 kJ mol⁻¹ higher because the methyls are close enough to bump (steric strain).", "Eclipsed CH₃/H (120°) is 16 kJ mol⁻¹; fully eclipsed CH₃/CH₃ (0°) is 19 kJ mol⁻¹, the least stable.", "At room temperature butane is mostly anti, with some gauche."],
  eq: ["\\text{anti } 0,\\ \\text{gauche } 3.8,\\ \\text{CH}_3/\\text{H eclipsed } 16,\\ \\text{CH}_3/\\text{CH}_3 \\text{ eclipsed } 19\\ \\text{kJ mol}^{-1}"],
  view: { yaw: 0.9, pitch: 0.35, zoom: 1.1 },
  draw(g, P, t, S) { rotor(g, P, t, S, "butane"); },
  read(P, t, S) { return `<span>dihedral <b>${Math.round(S.phi % 360)}°</b></span><span><b>${S.name}</b></span><span>E = <b>${S.E.toFixed(1)}</b> kJ mol⁻¹</span>${H.curve(curvePts(eButane, 20), (S.phi % 360) / 360, { label: "energy vs dihedral", marks: [[0, "0°"], [1 / 6, "60°"], [1 / 3, "120°"], [0.5, "180°"], [1, "360°"]] })}`; }
});
// ---------------------------------------------------------------- cyclohexane (Cremer–Pople puckering)
const QP = 0.63, RR = 1.452;
function ring(theta, phi2) {
  const q2 = QP * Math.sin(theta), q3 = QP * Math.cos(theta);
  return H.range(6, j => { const a = j * Math.PI / 3; return [RR * Math.cos(a), RR * Math.sin(a), Math.sqrt(1 / 3) * q2 * Math.cos(phi2 + 4 * Math.PI * j / 6) + Math.sqrt(1 / 6) * q3 * (j % 2 ? -1 : 1)]; });
}
function hyd(C, j, len = 1.09) { // the two substituent directions on ring carbon j: [A, B]; A/B identity stays fixed through the flip
  const c = C[j], a = C[(j + 5) % 6], b = C[(j + 1) % 6];
  const u = V.norm(V.add(V.norm(V.sub(c, a)), V.norm(V.sub(c, b)))), n = V.norm(V.cross(V.sub(a, c), V.sub(b, c))), s = j % 2 ? 1 : -1, al = 54.75 * D2R;
  return [V.add(c, V.mul(V.norm(V.add(V.mul(u, Math.cos(al)), V.mul(n, s * Math.sin(al)))), len)), V.add(c, V.mul(V.norm(V.add(V.mul(u, Math.cos(al)), V.mul(n, -s * Math.sin(al)))), len))];
}
const flipE = th => { const x = th / Math.PI; const pts = [[0, 0], [0.28, 45], [0.5, 23], [0.72, 45], [1, 0]]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const a = pts[i - 1], b = pts[i], u = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (0.5 - 0.5 * Math.cos(Math.PI * u)); } return 0; };
R({
  id: "chairflip", cat: "conf", ch: [4], title: "Cyclohexane chair flip",
  what: "Cyclohexane spends almost all its time in the strain-free chair. A ring-flip, through the half-chair and twist-boat, turns one chair into the other and swaps every axial position for an equatorial one.",
  params: [{ k: "auto", l: "Keep flipping", bool: true, v: true }, { k: "x", l: "Flip progress", min: 0, max: 100, step: 1, v: 0, u: "%", pause: true }, { k: "me", l: "Put a methyl on C1", bool: true, v: false }, { k: "dia", l: "Show 1,3-diaxial contacts", bool: true, v: true }, { k: "top", l: "View from the side", btn: true }],
  look: ["Orange hydrogens start axial (straight up and down); blue ones start equatorial (around the ring's equator). Watch them swap at the end of the flip.", "The flip passes over a half-chair barrier of about 45 kJ mol⁻¹ and through the twist-boat, about 23 kJ mol⁻¹ above the chair. It is very fast at room temperature.", "Turn on the methyl: axial methyl bumps into the two axial hydrogens on C3 and C5 (1,3-diaxial interactions). Equatorial methylcyclohexane is 7.6 kJ mol⁻¹ more stable, about 95 : 5 at 25 °C.", "Up stays up: an 'up' axial hydrogen becomes an 'up' equatorial one. cis/trans relationships never change in a flip."],
  eq: ["K = e^{-\\Delta G^\\circ/RT}", "\\Delta G^\\circ = 7.6\\ \\text{kJ mol}^{-1} \\Rightarrow K \\approx 21 \\ (\\approx 95:5)"],
  view: { yaw: 0.35, pitch: 0.28, zoom: 1.35 },
  draw(g, P, t, S) {
    let x = P.auto ? (() => { const c = (t * 0.16) % 2; return c < 1 ? H.ease(Math.min(1, c * 1.25)) : H.ease(Math.min(1, (2 - c) * 1.25)); })() : P.x / 100;
    S.x = x; const th = x * Math.PI, C = ring(th, Math.PI / 6);
    if (S.pressed === "top") { g.aim([0, 1, 0.05]); S.pressed = null; }
    const A = C.map((p, j) => ({ e: "C", p, hl: P.me && j === 0 ? "#f5c542" : null })), B = H.range(6, j => [j, (j + 1) % 6, 1]);
    const axial = [];
    C.forEach((c, j) => { const [ha, hb] = hyd(C, j); [[ha, "#fb923c"], [hb, "#60a5fa"]].forEach(([h, col], k) => {
      const dir = V.norm(V.sub(h, c)), isAx = Math.abs(dir[2]) > 0.75;
      if (P.me && j === 0 && k === 1) { // methyl replaces the B (blue, starts equatorial) hydrogen
        const mc = V.add(c, V.mul(dir, 1.53)); A.push({ e: "C", p: mc, hl: "#f5c542" }); B.push([0, A.length - 1, 1]); const m = A.length - 1;
        tet(mc, V.norm(V.sub(c, mc)), 1.09, 0.4).forEach(q => { A.push({ e: "H", p: q }); B.push([m, A.length - 1, 1]); });
        S.meAx = isAx; S.meDir = dir; S.mc = mc; return; }
      A.push({ e: "H", p: h, hl: col }); B.push([j, A.length - 1, 1]); if (isAx) axial.push([j, h, dir]); }); });
    H.atoms(g, A, B, { k: K });
    if (P.me && P.dia && S.meAx) for (const [j, h, dir] of axial) if ((j === 2 || j === 4) && V.dot(dir, S.meDir) > 0.7) g.seg(V.mul(S.mc, K), V.mul(h, K), "#fb7185", 2, 0.9, [4, 4]);
    S.E = flipE(th); S.conf = x < 0.04 ? "chair" : x > 0.96 ? "chair (flipped)" : Math.abs(x - 0.5) < 0.06 ? "twist-boat" : Math.abs(x - 0.28) < 0.06 || Math.abs(x - 0.72) < 0.06 ? "half-chair" : "on the way";
  },
  read(P, t, S) { return `<span><b>${S.conf}</b></span><span>E ≈ <b>${S.E.toFixed(0)}</b> kJ mol⁻¹</span>${P.me ? `<span>methyl <b>${S.meAx ? "axial (+7.6 kJ mol⁻¹)" : "equatorial"}</b></span>` : ""}${H.curve(H.range(41, i => [i / 40, flipE(i / 40 * Math.PI) / 48]), S.x, { label: "ring-flip energy", marks: [[0, "chair"], [0.5, "twist-boat"], [1, "chair"]] })}`; }
});
R({
  id: "chairs", cat: "conf", ch: [4], title: "Axial and equatorial: the chair up close",
  what: "Each carbon in a chair has one axial bond (parallel to the ring axis, alternating up and down) and one equatorial bond (out around the ring's equator).",
  params: [{ k: "show", l: "Highlight", opts: [["ax", "axial H"], ["eq", "equatorial H"], ["both", "both"]], v: "both" }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["Six axial hydrogens: three point up, three point down, alternating around the ring.", "Equatorial bonds point outward, each one parallel to two ring bonds.", "All C–C–C angles are close to 111°, so the chair has almost no angle strain, and every C–H is staggered, so no torsional strain either."],
  view: { yaw: 0.3, pitch: 0.25, zoom: 1.45 },
  draw(g, P, t, S) {
    const C = ring(0, 0).map(q => V.rot(q, [0, 0, 1], P.spin ? t * 0.35 : 0));
    const A = C.map(p => ({ e: "C", p })), B = H.range(6, j => [j, (j + 1) % 6, 1]);
    C.forEach((c, j) => hyd(C, j).forEach(h => { const ax = Math.abs(V.norm(V.sub(h, c))[2]) > 0.75; const on = P.show === "both" || (P.show === "ax") === ax; A.push({ e: "H", p: h, hl: on ? (ax ? "#fb923c" : "#60a5fa") : null, a: on ? 1 : 0.45 }); B.push([j, A.length - 1, 1]); }));
    H.atoms(g, A, B, { k: K });
    if (P.show !== "eq") g.seg([0, 0, -0.9], [0, 0, 0.9], "rgba(251,146,60,.35)", 1.5, 1, [4, 6]);
  },
  read() { return `<span><i style="background:#fb923c"></i>axial</span><span><i style="background:#60a5fa"></i>equatorial</span><span>C–C–C ≈ <b>111°</b></span>`; }
});
R({
  id: "glucosechair", cat: "bio", ch: [4, 25], title: "Why β-glucose is the most common sugar shape",
  what: "In β-D-glucopyranose every OH and the CH₂OH group are equatorial in the chair. In α the anomeric OH on C1 is axial.",
  params: [{ k: "m", l: "Anomer", opts: [["glc_b", "β-D-glucopyranose"], ["glc_a", "α-D-glucopyranose"]], v: "glc_b" }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["Oxygens are red. The anomeric carbon C1 is gold.", "β: all five substituents equatorial, the least crowded arrangement. α: the C1 OH points straight up or down (axial).", "In water the two anomers interconvert through the open-chain form (mutarotation); the equilibrium is about 37% α : 63% β."],
  view: { yaw: 0.2, pitch: 0.5, zoom: 1.2 },
  draw(g, P, t, S) { const G = H.G[P.m]; if (!G) return; H.geo(g, P.m, { k: 0.32, hl: { 4: "#f5c542", 5: "#fb7185" }, tf: q => V.rot(q, [0, 0, 1], P.spin ? t * 0.3 : 0) }); },
  read(P) { return `<span>${P.m === "glc_b" ? "<b>β</b>: C1–OH equatorial" : "<b>α</b>: C1–OH axial"}</span><span>equilibrium ≈ <b>37 α : 63 β</b></span>`; }
});


// ================================================================ website additions: shapes, forces, IR and more
{
const V = H.V, K = 0.36, DG = Math.PI / 180, LPC = "#a78bfa";
const spinZ = (p, a) => V.rot(p, [0, 0, 1], a);
// cos²θ for three bonds at polar angle θ round an axis with bond angle A between them
const polar3 = A => Math.acos(Math.sqrt((Math.cos(A * DG) + 0.5) / 1.5));
// add hydrogens to carbons/nitrogens/oxygens by valence: A atoms, B bonds; val = {C:4,N:3,O:2}
function addH(A, B, only) {
  const val = { C: 4, N: 3, O: 2 }, n0 = A.length;
  for (let i = 0; i < n0; i++) {
    const a = A[i]; if (only && !only.has(i)) continue; const v = a.val || val[a.e]; if (!v) continue;
    const nb = []; let used = 0; for (const b of B) { if (b[0] === i) { nb.push(A[b[1]].p); used += Math.round(b[2]); } else if (b[1] === i) { nb.push(A[b[0]].p); used += Math.round(b[2]); } }
    const need = v - used; if (need <= 0) continue; const u = nb.map(p => V.norm(V.sub(p, a.p))), len = a.e === "C" ? 1.09 : a.e === "N" ? 1.01 : 0.96;
    let dirs = [];
    if (u.length === 0) dirs = [[0, 0, 1], ...H.tri([0, 0, 1], 109.5)];
    else if (u.length === 1) dirs = H.tri(u[0], 109.5, a.ph || 0);
    else if (u.length === 2) { const bis = V.norm(V.mul(V.add(u[0], u[1]), -1)), w = V.norm(V.cross(u[0], u[1])); dirs = [1, -1].map(s => V.norm(V.add(V.mul(bis, Math.cos(54.75 * DG)), V.mul(w, s * Math.sin(54.75 * DG))))); }
    else dirs = [V.norm(V.mul(V.add(V.add(u[0], u[1]), u[2]), -1))];
    dirs.slice(0, need).forEach(d => { A.push({ e: "H", p: V.add(a.p, V.mul(d, len)), m: a.m }); B.push([i, A.length - 1, 1]); });
  }
}
const tf = (A, f) => A.forEach(a => a.p = f(a.p));

// ---------------------------------------------------------------- VSEPR shapes
const SHAPES = {
  ch4: { name: "methane CH₄", c: "C", bp: 4, lp: 0, ang: 109.5, shape: "tetrahedral" },
  nh3: { name: "ammonia NH₃", c: "N", bp: 3, lp: 1, ang: 107, shape: "trigonal pyramidal" },
  h2o: { name: "water H₂O", c: "O", bp: 2, lp: 2, ang: 104.5, shape: "bent (non-linear)" },
  cat: { name: "methyl cation CH₃⁺", c: "C", bp: 3, lp: 0, ang: 120, shape: "trigonal planar", empty: true },
  eth: { name: "ethene (each carbon)", c: "C", bp: 3, lp: 0, ang: 120, shape: "trigonal planar", dbl: true },
  co2: { name: "carbon dioxide CO₂", c: "C", bp: 2, lp: 0, ang: 180, shape: "linear" },
  nh4: { name: "ammonium NH₄⁺", c: "N", bp: 4, lp: 0, ang: 109.5, shape: "tetrahedral", q: "+" }
};
R({
  id: "vsepr", cat: "shape", ch: [1], title: "Shapes of molecules: electron pairs repel", anim: true,
  what: "Electron pairs around a central atom push each other as far apart as possible. Lone pairs (purple) repel more strongly than bonding pairs, so every lone pair squeezes the bond angle by about 2.5°.",
  params: [{ k: "m", l: "Molecule", opts: Object.entries(SHAPES).map(([k, s]) => [k, s.name]), v: "ch4" }, { k: "lp", l: "Show lone pairs", bool: true, v: true }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["Count the electron pairs round the central atom first, then work out the shape from the bonding pairs only.", "4 pairs: 109.5° (CH₄), 107° (NH₃, one lone pair), 104.5° (H₂O, two lone pairs).", "3 bonding regions with no lone pair: trigonal planar, 120° (a carbocation, or each carbon in ethene).", "A double bond counts as one bonding region, so CO₂ is linear (180°)."],
  view: { yaw: 0.4, pitch: 0.45, zoom: 1.3 },
  draw(g, P, t, S) {
    const M = SHAPES[P.m] || SHAPES.ch4, rot = P.spin ? t * 0.35 : 0, L = M.c === "C" ? (P.m === "co2" ? 1.16 : 1.09) : M.c === "N" ? 1.01 : 0.96;
    let bd = [], lps = [];
    if (M.bp === 4) bd = [[0, 0, 1], ...H.tri([0, 0, 1], 109.47)];
    else if (M.bp === 3 && M.lp === 1) { const th = polar3(M.ang); bd = H.tri([0, 0, -1], th / DG); lps = [[0, 0, 1]]; }
    else if (M.bp === 3) bd = [0, 120, 240].map(a => [Math.cos(a * DG), Math.sin(a * DG), 0]);
    else if (M.bp === 2 && M.lp === 2) { const h = M.ang / 2 * DG; bd = [[Math.sin(h), 0, -Math.cos(h)], [-Math.sin(h), 0, -Math.cos(h)]]; const l = 57 * DG; lps = [[0, Math.sin(l), Math.cos(l)], [0, -Math.sin(l), Math.cos(l)]]; }
    else bd = [[1, 0, 0], [-1, 0, 0]];
    bd = bd.map(d => spinZ(d, rot)); lps = lps.map(d => spinZ(d, rot));
    const A = [{ e: M.c, p: [0, 0, 0], q: M.empty ? "+" : M.q || null }], B = [];
    bd.forEach((d, i) => { const e = P.m === "co2" ? "O" : P.m === "eth" && i === 0 ? "C" : "H"; A.push({ e, p: V.mul(d, e === "C" ? 1.34 : e === "O" ? 1.16 : L), r: e === "C" ? 0.8 : 1 }); B.push([0, i + 1, P.m === "co2" || (P.m === "eth" && i === 0) ? 2 : 1]); });
    H.atoms(g, A, B, { k: K, lab: true });
    if (P.lp) lps.forEach(d => H.hyb(g, [0, 0, 0], d, { L: 0.62, w: 0.24, col: LPC, alpha: 0.5, back: false }));
    if (M.empty) H.lobe(g, [0, 0, 0], spinZ([0, 0, 1], rot), 1, { L: 0.4, boost: 1, alpha: 0.18, pos: "#94a3b8", neg: "#94a3b8" });
    if (M.ang < 180) { // angle arc between the first two bonds
      const a = bd[0], b = bd[1], r = 0.42 * K / 0.36, pts = H.range(17, i => { const u = i / 16; return V.mul(V.norm(V.add(V.mul(a, 1 - u), V.mul(b, u))), r); });
      g.line(pts, "#f5c542", 2, 0.9); g.text(V.mul(V.norm(V.add(a, b)), r + 0.18), M.ang + "°", "#f5c542", 13, true);
    }
    S.M = M;
  },
  read(P, t, S) { const M = S.M || SHAPES.ch4; return `<span><b>${M.shape}</b></span><span>bond angle <b>${M.ang}°</b></span><span>bonding pairs <b>${M.bp}</b> · lone pairs <b>${M.lp}</b></span>`; }
});

// ---------------------------------------------------------------- hydrogen bonding
function water(O, d, tw) { // O position, direction of the H-bonding H, twist of the second H about d
  const u = V.perp(d), h2 = V.rot(V.add(V.mul(d, Math.cos(104.5 * DG)), V.mul(u, Math.sin(104.5 * DG))), d, tw);
  return { O, H1: V.add(O, V.mul(d, 0.96)), H2: V.add(O, V.mul(h2, 0.96)), h2d: h2 };
}
R({
  id: "hbond", cat: "shape", ch: [17], title: "Hydrogen bonding in water and alcohols", anim: true,
  what: "When H is bonded to a very electronegative atom (N, O or F), it carries a large δ+ and is attracted to a lone pair on an N, O or F of another molecule. Hydrogen bonds are the strongest intermolecular force, which is why water and alcohols boil so much higher than similar-sized molecules.",
  params: [{ k: "m", l: "Liquid", opts: [["water", "water"], ["ethanol", "ethanol"], ["ether", "methoxymethane (no O–H)"]], v: "water" }, { k: "q", l: "Show δ+ and δ−", bool: true, v: true }],
  look: ["Each hydrogen bond is about 1.9 Å long and straight: O–H···O close to 180°.", "The H-bond points at a lone pair on the other oxygen.", "Methoxymethane has the same formula as ethanol (C₂H₆O) but no O–H, so no hydrogen bonds: it boils at −24 °C instead of 78 °C.", "In ice every water molecule makes four hydrogen bonds in an open lattice, so ice is less dense than liquid water."],
  view: { yaw: 0.3, pitch: 0.5, zoom: 1.05 },
  draw(g, P, t, S) {
    const A = [], B = [], hb = [], wob = a => Math.sin(t * 1.3 + a) * 0.06;
    const dirs = [[1, 0.25, 0], [0.55, -0.85, 0.2], [-0.8, -0.45, -0.25], [-0.35, 0.9, 0.15]].map(V.norm);
    let O = [-2.6, 0.9, 0]; const mols = [];
    for (let i = 0; i < 4; i++) { const d = V.norm(V.add(dirs[i], [wob(i), wob(i + 2), wob(i + 4)])); const w = water(O, d, 1.9 + i); mols.push(w); O = V.add(O, V.mul(d, P.m === "ether" ? 4.4 : 2.86)); }
    mols.forEach((w, i) => {
      const o = A.length; A.push({ e: "O", p: w.O, q: P.q ? "δ−" : null });
      if (P.m === "ether") { for (const d of [V.sub(w.H1, w.O), V.sub(w.H2, w.O)]) { A.push({ e: "C", p: V.add(w.O, V.mul(V.norm(d), 1.42)), ph: i }); B.push([o, A.length - 1, 1]); } }
      else { A.push({ e: "H", p: w.H1, q: P.q ? "δ+" : null, hl: i < 3 ? "#fde68a" : null }); B.push([o, o + 1, 1]);
        if (P.m === "ethanol") { const c = V.add(w.O, V.mul(w.h2d, 1.43)); A.push({ e: "C", p: c }); B.push([o, A.length - 1, 1]); const c2i = A.length; A.push({ e: "C", p: V.add(c, V.mul(V.norm(V.add(V.mul(V.norm(V.sub(w.O, c)), -0.5), V.mul(V.perp(w.h2d), 0.86))), 1.53)) }); B.push([c2i - 1, c2i, 1]); }
        else { A.push({ e: "H", p: w.H2, q: P.q ? "δ+" : null }); B.push([o, A.length - 1, 1]); } }
      if (i < 3 && P.m !== "ether") hb.push([o + 1, null]);
    });
    addH(A, B, new Set(A.map((a, i) => a.e === "C" ? i : -1).filter(i => i >= 0)));
    H.atoms(g, A, B, { k: K * 0.85 });
    const k = K * 0.85; let n = 0;
    mols.forEach((w, i) => { if (i < 3 && P.m !== "ether") { const a = V.mul(w.H1, k), b = V.mul(mols[i + 1].O, k); g.seg(a, b, "#f5c542", 2.5, 0.7 + 0.3 * Math.sin(t * 3 + i), [5, 4]); n++; } });
    if (P.m === "ether") for (let i = 0; i < 3; i++) g.seg(V.mul(mols[i].O, k), V.mul(mols[i + 1].O, k), "rgba(148,163,184,.35)", 1.5, 0.6, [2, 6]);
    S.n = n;
  },
  read(P, t, S) { const bp = { water: "100 °C", ethanol: "78 °C", ether: "−24 °C" }[P.m]; return `<span>hydrogen bonds shown <b>${S.n}</b></span><span>boiling point <b>${bp}</b></span><span>${P.m === "ether" ? "only London forces and permanent dipoles" : "H-bond ≈ 20 kJ mol⁻¹"}</span>`; }
});

// ---------------------------------------------------------------- London forces: chain length and branching
function pentane(sh) { const A = [], B = []; for (let j = 0; j < 5; j++) { A.push({ e: "C", p: V.add([j * 1.26 - 2.52, 0, j % 2 ? 0.445 : -0.445], sh) }); if (j) B.push([j - 1, j, 1]); } addH(A, B); return { A, B }; }
function neopentane(sh) { const A = [{ e: "C", p: sh }], B = []; [[0, 0, 1], ...H.tri([0, 0, 1], 109.47, 0.4)].forEach(d => { A.push({ e: "C", p: V.add(sh, V.mul(d, 1.54)), ph: 0.5 }); B.push([0, A.length - 1, 1]); }); addH(A, B); return { A, B }; }
R({
  id: "london", cat: "shape", ch: [3], title: "London forces: chain length and branching", anim: true,
  what: "Electrons are always moving, so at any instant one end of a molecule can be slightly δ− and the other δ+. That temporary dipole induces a dipole in the next molecule and they attract. More surface contact means more of these attractions.",
  params: [{ k: "m", l: "Isomer of C₅H₁₂", opts: [["pent", "pentane (straight chain)"], ["neo", "2,2-dimethylpropane (branched)"]], v: "pent" }, { k: "c", l: "Show close contacts", bool: true, v: true }],
  look: ["Straight chains lie alongside each other with many close H···H contacts.", "The branched isomer is nearly spherical: only a small patch of each molecule touches the next.", "Same formula, same number of electrons, but pentane boils at 36 °C and 2,2-dimethylpropane at 10 °C.", "Longer chains have more electrons and more contact, so boiling point rises steadily along the alkane series."],
  view: { yaw: 0.15, pitch: 0.75, zoom: 1.05 },
  draw(g, P, t, S) {
    const gap = P.m === "pent" ? 4.0 : 5.9, mk = P.m === "pent" ? pentane : neopentane, m1 = mk([0, gap / 2, 0]), m2 = mk([0, -gap / 2, 0]);
    const A = [...m1.A, ...m2.A], B = [...m1.B, ...m2.B.map(b => [b[0] + m1.A.length, b[1] + m1.A.length, b[2]])], k = K * 0.8;
    // temporary dipole: flips every couple of seconds
    const ph = Math.sin(t * 1.4), sg = ph > 0 ? 1 : -1, xs = A.filter(a => a.e === "C").map(a => a.p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
    for (const [mol, s2] of [[m1, sg], [m2, sg]]) { const cs = mol.A.filter(a => a.e === "C"); const lo = cs.reduce((a, b) => a.p[0] < b.p[0] ? a : b), hi = cs.reduce((a, b) => a.p[0] > b.p[0] ? a : b); if (Math.abs(ph) > 0.25) { (s2 > 0 ? hi : lo).q = "δ−"; (s2 > 0 ? lo : hi).q = "δ+"; } }
    H.atoms(g, A, B, { k });
    let n = 0; if (P.c) for (const a of m1.A) if (a.e === "H") for (const b of m2.A) if (b.e === "H") { const d = V.len(V.sub(a.p, b.p)); if (d < 3.0) { n++; g.seg(V.mul(a.p, k), V.mul(b.p, k), "#f5c542", 1.5, 0.35 + 0.5 * (3.0 - d), [3, 4]); } }
    S.n = n;
  },
  read(P, t, S) { return `<span>close H···H contacts <b>${S.n}</b></span><span>boiling point <b>${P.m === "pent" ? "36 °C" : "10 °C"}</b></span>`; }
});

// ---------------------------------------------------------------- IR: bonds vibrate
const IRB = {
  oh: { name: "O–H stretch (ethanol)", wn: 3350, wide: 260, note: "broad: hydrogen bonding", col: "#fb7185" },
  ch: { name: "C–H stretch (ethanol)", wn: 2950, wide: 70, note: "in almost every organic molecule", col: "#e6e8ee" },
  co: { name: "C=O stretch (propanone)", wn: 1715, wide: 40, note: "strong and sharp", col: "#f43f5e" },
  coh: { name: "COOH O–H stretch (ethanoic acid)", wn: 3000, wide: 420, note: "very broad, overlaps C–H", col: "#fb7185" },
  cn: { name: "C≡N stretch (ethanenitrile)", wn: 2250, wide: 30, note: "sharp, in a quiet region", col: "#60a5fa" }
};
function irMol(m) {
  const A = [], B = [];
  if (m === "co") { A.push({ e: "C", p: [0, 0, 0] }, { e: "O", p: [0, 0, 1.22] }, { e: "C", p: [1.3, 0, -0.75] }, { e: "C", p: [-1.3, 0, -0.75] }); B.push([0, 1, 2], [0, 2, 1], [0, 3, 1]); return { A, B, v: [0, 1] }; }
  if (m === "cn") { A.push({ e: "C", p: [0, 0, 0] }, { e: "N", p: [0, 0, 1.16] }, { e: "C", p: [0, 0, -1.46] }); B.push([0, 1, 3], [0, 2, 1]); return { A, B, v: [0, 1] }; }
  if (m === "coh") { A.push({ e: "C", p: [0, 0, 0] }, { e: "O", p: [1.05, 0, 0.62] }, { e: "O", p: [-1.1, 0, 0.66], val: 2 }, { e: "C", p: [0, 0, -1.5] }); B.push([0, 1, 2], [0, 2, 1], [0, 3, 1]); addH(A, B); const hi = A.findIndex((a, i) => a.e === "H" && B.some(b => (b[0] === 2 && b[1] === i))); return { A, B, v: [2, hi] }; }
  // ethanol
  A.push({ e: "C", p: [-1.2, 0, -0.4] }, { e: "C", p: [0, 0, 0.45] }, { e: "O", p: [1.2, 0, -0.3] }); B.push([0, 1, 1], [1, 2, 1]); addH(A, B);
  const oh = A.findIndex((a, i) => a.e === "H" && B.some(b => b[0] === 2 && b[1] === i)), chh = A.findIndex((a, i) => a.e === "H" && B.some(b => b[0] === 0 && b[1] === i));
  return { A, B, v: m === "oh" ? [2, oh] : [0, chh] };
}
R({
  id: "irvib", cat: "shape", ch: [12], title: "Infrared: bonds stretch and absorb", anim: true,
  what: "Every bond vibrates like two balls on a spring. A bond absorbs infrared radiation of exactly the frequency it vibrates at. Stronger bonds and lighter atoms vibrate faster, so they absorb at higher wavenumbers: that is how IR identifies functional groups.",
  params: [{ k: "b", l: "Bond", opts: Object.entries(IRB).map(([k, s]) => [k, s.name]), v: "co" }, { k: "amp", l: "Exaggerate the vibration", bool: true, v: true }],
  look: ["Bonds to hydrogen absorb at high wavenumber (2500–3600 cm⁻¹) because H is so light.", "Triple bonds absorb around 2200, double bonds around 1700, single bonds below 1500.", "C=O at about 1700 cm⁻¹ is the strongest, most useful peak in A level IR.", "Only vibrations that change the dipole absorb, which is why the polar O–H and C=O peaks are so strong.", "CO₂, H₂O and CH₄ absorb IR in the atmosphere: the greenhouse effect."],
  view: { yaw: 0.6, pitch: 0.3, zoom: 1.25 },
  draw(g, P, t, S) {
    const X = IRB[P.b] || IRB.co, m = irMol(P.b), [i, j] = m.v, w = (P.amp ? 0.18 : 0.06) * Math.sin(t * X.wn / 180);
    const d = V.norm(V.sub(m.A[j].p, m.A[i].p)), mi = m.A[i].e === "H" ? 1 : 12, mj = m.A[j].e === "H" ? 1 : m.A[j].e === "O" ? 16 : 14;
    m.A[j].p = V.add(m.A[j].p, V.mul(d, w * mi / (mi + mj) * 2)); m.A[i].p = V.sub(m.A[i].p, V.mul(d, w * mj / (mi + mj) * 2));
    m.A[j].hl = X.col; m.A[i].hl = m.A[i].e === "C" ? "#f5c542" : null;
    if (P.b !== "oh" && P.b !== "ch") addH(m.A, m.B);
    H.atoms(g, m.A, m.B, { k: K, lab: true }); S.X = X;
  },
  read(P, t, S) {
    const X = S.X || IRB.co, W = 220, Hh = 70, xw = wn => 10 + (4000 - wn) / 3500 * (W - 20);
    let d = "M10,12"; for (let wn = 4000; wn >= 500; wn -= 10) { const y = 12 + 44 * Math.exp(-Math.pow((wn - X.wn) / (X.wide / 2), 2)); d += `L${xw(wn).toFixed(1)},${y.toFixed(1)}`; }
    const svg = `<svg class="m3-curve" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}"><path d="${d}" fill="none" stroke="${X.col}" stroke-width="2"/>${[4000, 3000, 2000, 1500, 1000].map(w => `<text x="${xw(w)}" y="${Hh - 2}" fill="#8b93a7" font-size="9" text-anchor="middle">${w}</text>`).join("")}</svg>`;
    return `<span><b>${X.name}</b></span><span>absorbs at <b>${X.wn} cm⁻¹</b></span><span>${X.note}</span>${svg}`;
  }
});

// ---------------------------------------------------------------- carbocation stability
R({
  id: "cation", cat: "orb", ch: [7], title: "Carbocation stability: primary, secondary, tertiary", anim: true,
  what: "A carbocation has a flat sp² carbon with an empty p orbital. Neighbouring alkyl groups push electron density towards the positive carbon (positive inductive effect), and C–H bonds lined up with the empty p orbital share some of their electrons with it. The more alkyl groups, the more the charge is spread and the more stable the ion.",
  params: [{ k: "n", l: "Carbocation", opts: [[0, "methyl CH₃⁺"], [1, "primary CH₃CH₂⁺"], [2, "secondary (CH₃)₂CH⁺"], [3, "tertiary (CH₃)₃C⁺"]], v: 2 }, { k: "push", l: "Show electron push", bool: true, v: true }],
  look: ["The C⁺ is trigonal planar (120°) with an empty p orbital above and below.", "Each methyl group donates a little electron density (gold arrows): tertiary > secondary > primary > methyl.", "This is why electrophilic addition to propene gives mostly 2-bromopropane: it goes via the more stable secondary carbocation (Markownikoff's rule).", "Tertiary haloalkanes react by SN1 because they can form a stable tertiary carbocation."],
  view: { yaw: 0.5, pitch: 0.4, zoom: 1.25 },
  draw(g, P, t, S) {
    const n = Number(P.n), rot = t * 0.25, A = [{ e: "C", p: [0, 0, 0], q: "+", hl: "#60a5fa" }], B = [], me = [];
    [0, 120, 240].forEach((a, i) => { const d = spinZ([Math.cos(a * DG), Math.sin(a * DG), 0], rot);
      if (i < n) { const c = V.mul(d, 1.48); A.push({ e: "C", p: c }); B.push([0, A.length - 1, 1]); me.push([A.length - 1, d]);
        const ci = A.length - 1, w = V.norm(V.cross([0, 0, 1], d)); [0, 120, 240].forEach(f => { const ph = f * DG + t * 0.6, h = V.add(V.mul(d, -Math.cos(109.5 * DG)), V.mul(V.add(V.mul([0, 0, 1], Math.cos(ph)), V.mul(w, Math.sin(ph))), Math.sin(109.5 * DG))); A.push({ e: "H", p: V.add(c, V.mul(h, 1.09)), hl: Math.abs(Math.cos(ph)) > 0.85 ? "#fde68a" : null }); B.push([ci, A.length - 1, 1]); }); }
      else { A.push({ e: "H", p: V.mul(d, 1.09) }); B.push([0, A.length - 1, 1]); } });
    H.atoms(g, A, B, { k: K });
    H.lobe(g, [0, 0, 0], [0, 0, 1], 1, { L: 0.5, boost: 1, alpha: 0.22, pos: "#94a3b8", neg: "#94a3b8" });
    if (P.push) me.forEach(([ci, d], i) => { const f = (t * 0.8 + i * 0.3) % 1; g.arrow(V.mul(V.mul(d, 1.35 - 0.5 * f), K), V.mul(V.mul(d, 0.95 - 0.5 * f), K), "#f5c542", 3, 1 - f * 0.6); });
    S.n = n;
  },
  read(P, t, S) { const nm = ["methyl", "primary", "secondary", "tertiary"][S.n || 0]; const bar = H.range(4, i => `<i style="display:inline-block;width:18px;height:8px;margin-right:3px;border-radius:2px;background:${i <= (S.n || 0) ? "#f5c542" : "#2d3340"}"></i>`).join(""); return `<span><b>${nm}</b> carbocation</span><span>alkyl groups pushing <b>${S.n || 0}</b></span><span>stability ${bar}</span>`; }
});

// ---------------------------------------------------------------- optical activity
R({
  id: "optical", cat: "stereo", ch: [5], title: "Optical activity: rotating plane-polarised light", anim: true,
  what: "Plane-polarised light vibrates in one plane only. Passing it through a solution of one enantiomer turns that plane: one enantiomer turns it clockwise (+), the other anticlockwise (−) by the same amount. A racemic mixture (50:50) has no overall effect.",
  params: [{ k: "s", l: "Sample in the tube", opts: [["p", "(S)-(+)-butan-2-ol"], ["m", "(R)-(−)-butan-2-ol"], ["r", "racemic mixture (50:50)"], ["w", "water (achiral)"]], v: "p" }],
  look: ["Enantiomers have identical boiling points, densities and spectra. Rotating plane-polarised light is the physical way to tell them apart.", "The angle depends on the concentration and the length of the tube, but the two enantiomers always rotate by equal and opposite amounts.", "R/S comes from the priority rules; + and − are measured. There is no simple link between them.", "The rotation here is drawn larger than real life (butan-2-ol turns light by only 13.5°) so you can see it."],
  view: { yaw: 0.9, pitch: 0.3, zoom: 0.95 },
  draw(g, P, t, S) {
    const tot = { p: 1, m: -1, r: 0, w: 0 }[P.s] * 55 * DG, k = 0.42, x0 = -3.4, x1 = 3.4, t0 = -1.2, t1 = 1.2;
    // tube
    g.surf((u, v) => [u, 0.62 * Math.cos(v), 0.62 * Math.sin(v)].map(q => q * k), t0, t1, 6, 0, 2 * Math.PI, 18, () => P.s === "w" ? "#38bdf8" : "#a78bfa", 0.16, "rgba(0,0,0,0)");
    g.ring([t0 * k, 0, 0], [1, 0, 0], 0.62 * k, "#94a3b8", 1.5, 0.7); g.ring([t1 * k, 0, 0], [1, 0, 0], 0.62 * k, "#94a3b8", 1.5, 0.7);
    // polariser and analyser
    g.disc([-2.6 * k, 0, 0], [1, 0, 0], 0.85 * k, "#64748b", 0.25); g.seg([-2.6 * k, 0, -0.8 * k], [-2.6 * k, 0, 0.8 * k], "#e6e8ee", 2, 0.8);
    g.text([-2.6 * k, 0, 1.15 * k], "polariser", "#8b93a7", 11); g.text([2.6 * k, 0, 1.15 * k], "analyser", "#8b93a7", 11);
    g.disc([2.6 * k, 0, 0], [1, 0, 0], 0.85 * k, "#64748b", 0.25); g.seg([2.6 * k, -0.8 * k * Math.sin(tot), 0.8 * k * Math.cos(tot)].map((q, i) => q), [2.6 * k, 0.8 * k * Math.sin(tot), -0.8 * k * Math.cos(tot)], "#f5c542", 2.5, 0.9);
    g.seg([x0 * k, 0, 0], [x1 * k, 0, 0], "rgba(255,255,255,.25)", 1);
    // light wave: E field in the plane at angle phi(x)
    const pts = [], phi = x => x < t0 ? 0 : x > t1 ? tot : tot * (x - t0) / (t1 - t0);
    for (let i = 0; i <= 140; i++) { const x = x0 + (x1 - x0) * i / 140, a = 0.55 * Math.sin(x * 4 - t * 5), f = phi(x); pts.push([x * k, -a * Math.sin(f) * k, a * Math.cos(f) * k]); }
    g.line(pts, "#fbbf24", 2.5, 0.95);
    for (let i = 0; i <= 140; i += 7) { const p = pts[i]; g.seg([p[0], 0, 0], p, "#fbbf24", 1, 0.35); }
    // molecules drifting in the tube
    for (let m = 0; m < 5; m++) { const x = t0 + 0.3 + ((m * 0.47 + t * 0.05) % 1) * (t1 - t0 - 0.6), ang = t * 0.8 + m, c = [x * k, 0.3 * Math.cos(ang + m) * k, 0.3 * Math.sin(ang * 1.3) * k];
      const col = P.s === "w" ? "#38bdf8" : P.s === "r" ? (m % 2 ? "#f472b6" : "#60a5fa") : P.s === "p" ? "#60a5fa" : "#f472b6"; g.ball(c, 0.07, col, 0.85); }
    S.ang = { p: "+13.5°", m: "−13.5°", r: "0°", w: "0°" }[P.s];
  },
  read(P, t, S) { return `<span>observed rotation <b>${S.ang}</b></span><span>${P.s === "r" ? "the two enantiomers cancel out" : P.s === "w" ? "achiral: no rotation" : "optically active"}</span>`; }
});

// ---------------------------------------------------------------- amino acid: zwitterion and pH
const GLY = { lo: { name: "cation (low pH)", nH: 3, coo: "COOH", q: "+1" }, mid: { name: "zwitterion (isoelectric point, pH ≈ 6)", nH: 3, coo: "COO⁻", q: "0" }, hi: { name: "anion (high pH)", nH: 2, coo: "COO⁻", q: "−1" } };
R({
  id: "zwitter", cat: "bio", ch: [26], title: "Amino acids: zwitterions and pH", anim: true,
  what: "Glycine has a basic NH₂ group and an acidic COOH group. In solution near pH 6 the COOH gives its H⁺ to the NH₂, making a zwitterion with both a + and a − charge. In acid both groups are protonated (a cation); in alkali neither is (an anion).",
  params: [{ k: "f", l: "Form", opts: [["sweep", "sweep pH 1 → 13"], ["lo", "low pH (acid)"], ["mid", "isoelectric point"], ["hi", "high pH (alkali)"]], v: "sweep" }],
  look: ["At the isoelectric point the overall charge is zero, so the amino acid does not move in electrophoresis.", "The zwitterion explains why amino acids are solids with high melting points and dissolve well in water: they are held by ionic attractions.", "Low pH: H₃N⁺–CH₂–COOH. High pH: H₂N–CH₂–COO⁻.", "Every amino acid except glycine has a chiral α carbon."],
  view: { yaw: 0.4, pitch: 0.35, zoom: 1.3 },
  draw(g, P, t, S) {
    let f = P.f, pH = null; if (f === "sweep") { const u = (t * 0.07) % 1, tri = u < 0.5 ? u * 2 : 2 - u * 2; pH = 1 + 12 * tri; f = pH < 2.3 ? "lo" : pH < 9.6 ? "mid" : "hi"; }
    const G = GLY[f], rot = t * 0.3, A = [{ e: "C", p: [0, 0, 0] }, { e: "N", p: [-1.47 * 0.82, 1.47 * 0.57, 0], q: G.nH === 3 ? "+" : null, hl: G.nH === 3 ? "#93c5fd" : null }, { e: "C", p: [1.52 * 0.82, 1.52 * 0.57, 0] }], B = [[0, 1, 1], [0, 2, 1]];
    const c = A[2].p, dO1 = V.norm([0.2, 1, 0]), dO2 = V.norm([1, -0.45, 0]);
    A.push({ e: "O", p: V.add(c, V.mul(dO1, G.coo === "COOH" ? 1.21 : 1.25)), q: G.coo === "COOH" ? null : "½−" }, { e: "O", p: V.add(c, V.mul(dO2, G.coo === "COOH" ? 1.34 : 1.25)), q: G.coo === "COOH" ? null : "½−", val: G.coo === "COOH" ? 2 : 1 });
    B.push([2, 3, G.coo === "COOH" ? 2 : 1.5], [2, 4, G.coo === "COOH" ? 1 : 1.5]);
    A[1].val = G.nH === 3 ? 4 : 3;
    if (G.coo === "COO⁻") { A[3].val = 2; A[4].val = 2; }
    // hydrogens: C alpha (2), N (2 or 3), O-H if COOH
    const only = new Set([0, 1]); if (G.coo === "COOH") only.add(4);
    if (G.coo === "COO⁻") { B[2][2] = 1.5; B[3][2] = 1.5; }
    addH(A, B.map(b => [b[0], b[1], b[2] === 1.5 ? (b[1] === 3 ? 2 : 1) : b[2]]).concat([]), only);
    const nB = B.length; // addH pushed bonds into the temp array, rebuild bonds for the added H
    A.forEach((a, i) => { if (i > 4) { let best = -1, bd = 9; for (const j of [0, 1, 4]) { const d = V.len(V.sub(a.p, A[j].p)); if (d < bd) { bd = d; best = j; } } B.push([best, i, 1]); } });
    tf(A, p => spinZ(p, rot));
    H.atoms(g, A, B, { k: K, lab: true });
    S.G = G; S.pH = pH;
  },
  read(P, t, S) { const G = S.G || GLY.mid; return `${S.pH != null ? `<span>pH <b>${S.pH.toFixed(1)}</b></span>` : ""}<span><b>${G.name}</b></span><span>overall charge <b>${G.q}</b></span>`; }
});
}
