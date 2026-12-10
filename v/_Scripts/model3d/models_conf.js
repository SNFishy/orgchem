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
