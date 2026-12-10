// Mechanisms in 3D: atoms move through each reaction. Every mechanism is a list of atoms whose positions are keyframes
// against reaction progress s (0 -> 1), bonds whose order changes with s (fractional = partial bond, drawn dashed),
// curly arrows that show during a window of s, and an energy profile. Coordinates in Å.
const V = H.V, D = Math.PI / 180;
const kf = (...a) => a;                       // [[s, value], ...]
const at = (a, s) => H.kf(a, s);
const step = (K, s) => { if (!Array.isArray(K)) return K; let v = ""; for (const [s0, x] of K) if (s >= s0) v = x; return v; };
const dirv = (len, x, y, z) => V.mul(V.norm([x, y, z]), len);
const add = V.add, sub = V.sub;
// hydrogens (or other caps) placed from the current positions of the heavy neighbours: weights = current bond orders
function hcap(c, nb, nH, n, len = 1.09) {
  let a = [0, 0, 0], m = 0; for (const [p, w] of nb) { if (w <= 0.01) continue; a = add(a, V.mul(V.norm(sub(p, c)), w)); m += w; }
  a = V.len(a) < 1e-6 ? V.norm(n || [0, 0, 1]) : V.mul(V.norm(a), -1);
  if (nH === 1) return [add(c, V.mul(a, len))];
  if (nH === 3) return H.tri(V.mul(a, -1), 109.5, 0.5).map(d => add(c, V.mul(d, len)));
  // two: sp2 (one heavy neighbour) lie in the plane normal to n at 60° from a; sp3 (two heavy) straddle the heavy-atom plane
  const ref = V.norm(n || V.perp(a)), q2 = V.norm(V.cross(a, ref));
  let q3 = q2; const hv = nb.filter(x => x[1] > 0.01); if (hv.length >= 2) { const x = V.cross(sub(hv[0][0], c), sub(hv[1][0], c)); if (V.len(x) > 1e-6) q3 = V.norm(x); if (V.dot(q3, q2) < 0) q3 = V.mul(q3, -1); }
  const f = Math.max(0, Math.min(1, m - 1)), th = (60 + (54.75 - 60) * f) * D, q = V.norm(V.lerp(q2, q3, f));
  return [1, -1].map(sg => add(c, V.mul(V.norm(add(V.mul(a, Math.cos(th)), V.mul(q, sg * Math.sin(th)))), len)));
}
const prof = pts => H.range(61, i => { const x = i / 60; for (let k = 1; k < pts.length; k++) if (x <= pts[k][0]) { const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], u = (x - x0) / ((x1 - x0) || 1); return [x, y0 + (y1 - y0) * (1 - Math.cos(Math.PI * u)) / 2]; } return [x, pts[pts.length - 1][1]]; });
// draw one mechanism at progress s
function play(g, M, s, S, P) {
  const k = M.k || 0.3, pos = M.atoms.map(a => at(a.p, s));
  const A = M.atoms.map((a, i) => ({ e: a.e, p: pos[i], hl: a.hl, lab: step(a.lab, s) || null, q: step(a.q, s) || null, tag: a.tag, r: a.r, a: a.vis ? at(a.vis, s) : 1, hide: a.vis ? at(a.vis, s) < 0.03 : false }));
  const B = M.bonds.map(b => { let o = at(b[2], s); if (o < 0.08) o = 0; else if (Math.abs(o - Math.round(o)) < 0.06) o = Math.round(o); return [b[0], b[1], o, b[3]]; });
  for (const c of M.caps || []) { const nb = c.nb.map(([j, w]) => [pos[j], at(w, s)]); const hs = hcap(pos[c.i], nb, c.nH, typeof c.n === "function" ? c.n(pos, s) : c.n, c.len); hs.forEach(h => { A.push({ e: c.e || "H", p: h, a: A[c.i].a, hide: A[c.i].hide }); B.push([c.i, A.length - 1, 1]); }); }
  H.atoms(g, A, B, { k });
  if (P.arrows !== false) for (const r of M.arrows || []) {
    const [w0, w1] = r.w; if (s < w0 || s > w1) continue; const f = Math.min(1, (s - w0) / ((w1 - w0) * 0.55));
    const tgt = r.to.length === 2 ? V.lerp(pos[r.to[0]], pos[r.to[1]], 0.5) : pos[r.to[0]];
    let a0 = r.from.length === 2 ? V.lerp(pos[r.from[0]], pos[r.from[1]], 0.5) : add(pos[r.from[0]], V.mul(V.norm(sub(tgt, pos[r.from[0]])), 0.5));
    let b0 = r.to.length === 2 ? tgt : add(tgt, V.mul(V.norm(sub(a0, tgt)), 0.5));
    if (r.from.length === 2 && r.to.length === 1 && (r.from.includes(r.to[0]))) b0 = add(pos[r.to[0]], V.mul(V.norm(sub(a0, pos[r.to[0]])), 0.35));
    H.curly(g, V.mul(a0, k), V.mul(b0, k), r.n || [0, 0, 1], f, r.col || "#e0245e", r.half);
  }
  for (const t of M.texts || []) { if (s < t.w[0] || s > t.w[1]) continue; g.text(V.mul(at(t.p, s), k), t.t, t.c || "#e6e8ee", t.sz || 12, true); }
  S.stage = step(M.st, s); S.s = s;
  S.d = (M.dist || []).map(([i, j, l]) => [l, V.len(sub(pos[i], pos[j]))]);
}
// centre every mechanism on its own bounding box (over the whole reaction) and scale it to fit the stage
const isKF = p => Array.isArray(p) && Array.isArray(p[0]);
const shiftP = (p, c) => isKF(p) ? p.map(([s, v]) => [s, sub(v, c)]) : sub(p, c);
function fit(M) {
  if (M.fitted) return M; M.fitted = true;
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i <= 20; i++) for (const a of M.atoms) { if (a.vis && at(a.vis, i / 20) < 0.03) continue; const q = at(a.p, i / 20); for (let d = 0; d < 3; d++) { lo[d] = Math.min(lo[d], q[d]); hi[d] = Math.max(hi[d], q[d]); } }
  const c = V.mul(add(lo, hi), 0.5); let R = 0;
  for (let i = 0; i <= 20; i++) for (const a of M.atoms) { if (a.vis && at(a.vis, i / 20) < 0.03) continue; R = Math.max(R, V.len(sub(at(a.p, i / 20), c))); }
  for (const a of M.atoms) a.p = shiftP(a.p, c);
  for (const t of M.texts || []) t.p = shiftP(t.p, c);
  if (M.extraShift) M.extraShift(c);
  if (!M.k) M.k = Math.min(0.32, 1.4 / (R + 0.9));
  return M;
}
const MECH = [];
function MX(o) {
  const cache = {};
  const get = P => { const key = JSON.stringify(o.opts ? o.opts.map(x => P[x.k]) : []); return cache[key] = cache[key] || fit(o.build(P)); };
  const ent = { o, get }; MECH.push(ent);
  R({
    id: o.id, cat: o.cat || "mech", ch: o.ch, title: o.title, what: o.what, look: o.look, eq: o.eq, view: o.view || { yaw: 0.5, pitch: 0.35, zoom: 1.1 },
    params: [...(o.opts || []), { k: "auto", l: "Play the reaction", bool: true, v: true }, { k: "x", l: "Reaction progress", min: 0, max: 100, step: 1, v: 0, u: "%", pause: true }, { k: "arrows", l: "Show curly arrows", bool: true, v: true }],
    draw(g, P, t, S) {
      const M = get(P); let s;
      if (P.auto) { const u = (t * 0.1) % 1.2; s = Math.min(1, Math.max(0, (u - 0.06) / 1.0)); } else s = P.x / 100;
      if (S.lastAuto && !P.auto) {} S.lastAuto = P.auto;
      play(g, M, s, S, P); S.M = M; if (ent.post) ent.post(g, M, s, P);
    },
    read(P, t, S) { const M = S.M; if (!M) return ""; return `<span><b>${S.stage}</b></span>${S.d.map(([l, d]) => `<span>${l} <b>${d.toFixed(2)} Å</b></span>`).join("")}${M.E ? H.curve(prof(M.E), S.s, { label: "energy", marks: M.Em || [] }) : ""}`; }
  });
}
const lp = (len, a) => a; // readability marker
// ================================================================ SN2
MX({
  id: "m_sn2", ch: [11], title: "SN2: backside attack and inversion",
  what: "Hydroxide attacks (S)-2-bromobutane from the side opposite the bromine. In one step the C–O bond forms, the C–Br bond breaks, and the other three groups flip through a flat arrangement like an umbrella in the wind.",
  look: ["The nucleophile comes in at 180° to the leaving group (backside attack).", "At the transition state carbon has five partial bonds: the three groups lie flat in a plane (trigonal bipyramidal), with O and Br half-bonded on either side.", "The three groups end up pointing the other way: (S)-2-bromobutane gives (R)-butan-2-ol (Walden inversion).", "One step, both molecules in it: rate = k[RBr][OH⁻]. Bulky groups round the carbon block the back face, so the order is methyl > 1° > 2°, and 3° does not react by SN2."],
  eq: ["\\text{rate} = k[\\text{RBr}][\\text{OH}^-]"],
  view: { yaw: 0.35, pitch: 0.3, zoom: 1.1 },
  build() {
    const g3 = (xc, f, len) => dirv(len, xc, Math.sqrt(1 - xc * xc) * Math.cos(f * D), Math.sqrt(1 - xc * xc) * Math.sin(f * D));
    const sub3 = (f, len) => kf([0, g3(-0.334, f, len)], [0.42, g3(-0.05, f, len)], [0.58, g3(0.05, f, len)], [1, g3(0.334, f, len)]);
    return {
      atoms: [
        { e: "C", p: [0, 0, 0], q: kf([0, ""], [0.62, ""]), lab: kf([0, "(S)"], [0.47, ""], [0.62, "(R)"]) },
        { e: "Br", p: kf([0, [1.94, 0, 0]], [0.5, [2.35, 0, 0]], [1, [4.6, 0, 0]]), q: kf([0, ""], [0.35, "δ−"], [0.62, "−"]) },
        { e: "O", p: kf([0, [-4.2, 0, 0]], [0.5, [-2.05, 0, 0]], [1, [-1.43, 0, 0]]), q: kf([0, "−"], [0.35, "δ−"], [0.62, ""]) },
        { e: "H", p: kf([0, [-4.55, 0.9, 0]], [0.5, [-2.4, 0.9, 0]], [1, [-1.78, 0.9, 0]]) },
        { e: "H", p: sub3(90, 1.09) }, { e: "C", p: sub3(330, 1.53), tag: "CH₃", r: 1.35 }, { e: "C", p: sub3(210, 1.53), tag: "Et", r: 1.45 }],
      bonds: [[0, 1, kf([0, 1], [0.2, 0.95], [0.5, 0.5], [0.8, 0.02], [0.85, 0])], [0, 2, kf([0, 0], [0.2, 0.05], [0.5, 0.5], [0.8, 0.98], [0.85, 1])], [2, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]],
      arrows: [{ from: [2], to: [0], w: [0.05, 0.48], n: [0, 0, 1] }, { from: [0, 1], to: [1], w: [0.1, 0.48], n: [0, 0, 1] }],
      st: kf([0, "reactants: (S)-2-bromobutane + OH⁻"], [0.4, "transition state: five partial bonds, groups flat"], [0.6, "product: (R)-butan-2-ol + Br⁻ (inverted)"]),
      E: [[0, 0.3], [0.5, 0.85], [1, 0.12]], Em: [[0, "reactants"], [0.5, "TS"], [1, "products"]], dist: [[0, 2, "C–O"], [0, 1, "C–Br"]]
    };
  }
});
// ================================================================ SN1
MX({
  id: "m_sn1", ch: [11], title: "SN1: carbocation, then attack from either face",
  what: "2-Bromo-2-methylpropane first loses Br⁻ on its own (slow) to give a flat tertiary carbocation. Water then attacks the empty p orbital from either face (fast) and loses H⁺.",
  opts: [{ k: "face", l: "Water attacks from", opts: [[1, "the top face"], [-1, "the bottom face"]], v: -1 }],
  look: ["Step 1 is the slow, rate-determining step and involves only the alkyl halide: rate = k[RBr].", "The carbocation is planar (sp²) with an empty p orbital above and below. Three methyl groups stabilise it, which is why tertiary halides react this way.", "Attack from the top or bottom face is equally likely, so a chiral starting material gives a racemic (or nearly racemic) product.", "The last step is a fast proton transfer to water."],
  eq: ["\\text{rate} = k[\\text{RBr}]"],
  view: { yaw: 0.6, pitch: 0.15, zoom: 1.05 },
  build(P) {
    const f = Number(P.face), me = (ph) => { const d = x => dirv(1.53, Math.cos(ph * D) * Math.sqrt(1 - x * x), Math.sin(ph * D) * Math.sqrt(1 - x * x), x); return kf([0, d(-0.334)], [0.3, d(0)], [0.58, d(0)], [0.75, d(-f * 0.334)]); };
    const O0 = [0, 0, f * 4.6], O1 = [0, 0, f * 1.45];
    return {
      atoms: [
        { e: "C", p: [0, 0, 0], q: kf([0, ""], [0.3, "+"], [0.72, ""]) },
        { e: "Br", p: kf([0, [0, 0, 1.97]], [0.3, [0, 0.9, 3.4]], [0.5, [0, 3.6, 3.4]]), q: kf([0, ""], [0.25, "−"]) },
        { e: "C", p: me(0), tag: "CH₃", r: 1.35 }, { e: "C", p: me(120), tag: "CH₃", r: 1.35 }, { e: "C", p: me(240), tag: "CH₃", r: 1.35 },
        { e: "O", p: kf([0, O0], [0.55, O0], [0.74, O1]), q: kf([0, ""], [0.72, "+"], [0.95, ""]) },
        { e: "H", p: kf([0, add(O0, [0.78, 0, f * 0.55])], [0.55, add(O0, [0.78, 0, f * 0.55])], [0.74, add(O1, [0.78, 0, f * 0.55])]) },
        { e: "H", p: kf([0, add(O0, [-0.78, 0, f * 0.55])], [0.55, add(O0, [-0.78, 0, f * 0.55])], [0.74, add(O1, [-0.78, 0, f * 0.55])], [0.84, add(O1, [-0.78, 0, f * 0.55])], [1, add(O1, [-2.6, 0, f * 1.6])]), lab: kf([0, ""], [0.95, "H⁺"]) }],
      bonds: [[0, 1, kf([0, 1], [0.08, 0.9], [0.28, 0.05], [0.3, 0])], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, kf([0, 0], [0.58, 0], [0.7, 0.9], [0.74, 1])], [5, 6, 1], [5, 7, kf([0, 1], [0.84, 1], [0.97, 0])]],
      arrows: [{ from: [0, 1], to: [1], w: [0.04, 0.28], n: [1, 0, 0] }, { from: [5], to: [0], w: [0.55, 0.72], n: [1, 0, 0] }, { from: [5, 7], to: [5], w: [0.82, 0.97], n: [0, 1, 0] }],
      st: kf([0, "2-bromo-2-methylpropane"], [0.12, "step 1 (slow): C–Br breaks"], [0.3, "tertiary carbocation: planar, empty p orbital"], [0.56, "step 2 (fast): water attacks the empty p orbital"], [0.76, "protonated alcohol"], [0.86, "step 3: loses H⁺ → 2-methylpropan-2-ol"]),
      E: [[0, 0.25], [0.2, 0.9], [0.38, 0.6], [0.6, 0.7], [0.76, 0.35], [0.86, 0.45], [1, 0.15]], Em: [[0.2, "TS1"], [0.38, "C⁺"], [1, "product"]], dist: [[0, 1, "C–Br"], [0, 5, "C–O"]]
    };
  }
});
// ================================================================ E2 (anti-periplanar)
MX({
  id: "m_e2", ch: [11], title: "E2: anti-periplanar elimination",
  what: "Hydroxide pulls off a β hydrogen while the C–Br bond breaks and the C=C forms, all in one step. The H and Br must be anti-periplanar: in one plane, on opposite sides of the C–C bond.",
  look: ["Press the Newman view: looking down C–C, the H (gold) and Br are 180° apart (staggered, anti).", "The C–H and C–Br bonding orbitals become the two p orbitals of the new π bond. They can only line up for overlap when H and Br are anti (or, much less well, syn).", "One step with base and substrate both involved: rate = k[RBr][base].", "The four other groups end in one plane with the two carbons: the alkene."],
  eq: ["\\text{rate} = k[\\text{RBr}][\\text{OH}^-]"],
  view: { yaw: 0.25, pitch: 0.25, zoom: 1.15 },
  build() {
    const C1a = [-0.77, 0, 0], C2a = [0.77, 0, 0], C1b = [-0.67, 0, 0], C2b = [0.67, 0, 0];
    const tet = (c, d) => add(c, dirv(1.09, ...d)), Hd = [0.334, 0, 0.943];
    return {
      atoms: [
        { e: "C", p: kf([0, C1a], [0.25, C1a], [0.6, C1b]), lab: "Cα" }, { e: "C", p: kf([0, C2a], [0.25, C2a], [0.6, C2b]), lab: "Cβ" },
        { e: "Br", p: kf([0, add(C1a, dirv(1.94, -0.334, 0, -0.943))], [0.3, add(C1a, dirv(2.4, -0.334, 0, -0.943))], [0.7, add(C1a, dirv(4.6, -0.334, 0, -0.943))]), q: kf([0, ""], [0.3, "δ−"], [0.55, "−"]) },
        { e: "H", p: kf([0, tet(C2a, Hd)], [0.3, add(C2a, V.mul(Hd, 1.45))], [0.65, add(C2a, V.mul(Hd, 2.6))], [1, add(C2a, V.mul(Hd, 2.7))]), hl: "#f5c542" },
        { e: "O", p: kf([0, add(C2a, V.mul(Hd, 5.2))], [0.3, add(C2a, V.mul(Hd, 2.75))], [0.65, add(C2a, V.mul(Hd, 3.56))], [1, add(C2a, V.mul(Hd, 3.66))]), q: kf([0, "−"], [0.3, "δ−"], [0.55, ""]) },
        { e: "H", p: kf([0, add(C2a, V.add(V.mul(Hd, 5.2), [0.9, 0, 0.3]))], [0.3, add(C2a, V.add(V.mul(Hd, 2.75), [0.9, 0, 0.3]))], [0.65, add(C2a, V.add(V.mul(Hd, 3.56), [0.9, 0, 0.3]))], [1, add(C2a, V.add(V.mul(Hd, 3.66), [0.9, 0, 0.3]))]) },
        { e: "H", p: kf([0, tet(C1a, [-0.334, 0.817, 0.471])], [0.25, tet(C1a, [-0.334, 0.817, 0.471])], [0.6, tet(C1b, [-0.5, 0.866, 0])]) },
        { e: "H", p: kf([0, tet(C1a, [-0.334, -0.817, 0.471])], [0.25, tet(C1a, [-0.334, -0.817, 0.471])], [0.6, tet(C1b, [-0.5, -0.866, 0])]) },
        { e: "H", p: kf([0, tet(C2a, [0.334, 0.817, -0.471])], [0.25, tet(C2a, [0.334, 0.817, -0.471])], [0.6, tet(C2b, [0.5, 0.866, 0])]) },
        { e: "H", p: kf([0, tet(C2a, [0.334, -0.817, -0.471])], [0.25, tet(C2a, [0.334, -0.817, -0.471])], [0.6, tet(C2b, [0.5, -0.866, 0])]) }],
      bonds: [[0, 1, kf([0, 1], [0.2, 1], [0.6, 2])], [0, 2, kf([0, 1], [0.2, 0.9], [0.45, 0.4], [0.6, 0])], [1, 3, kf([0, 1], [0.2, 0.9], [0.45, 0.4], [0.6, 0])], [3, 4, kf([0, 0], [0.2, 0.1], [0.45, 0.6], [0.6, 1])], [4, 5, 1], [0, 6, 1], [0, 7, 1], [1, 8, 1], [1, 9, 1]],
      arrows: [{ from: [4], to: [3], w: [0.05, 0.45], n: [1, 0, 0] }, { from: [1, 3], to: [0, 1], w: [0.08, 0.45], n: [0, 1, 0] }, { from: [0, 2], to: [2], w: [0.1, 0.45], n: [-1, 0, 0] }],
      st: kf([0, "bromoethane + OH⁻ (H and Br anti-periplanar)"], [0.25, "one transition state: C–H, C–Br breaking, C=C forming"], [0.6, "ethene + H₂O + Br⁻"]),
      E: [[0, 0.3], [0.38, 0.85], [1, 0.15]], Em: [[0, "reactants"], [0.38, "TS"], [1, "products"]], dist: [[0, 1, "C–C"], [0, 2, "C–Br"]]
    };
  }
});
// ================================================================ E1
MX({
  id: "m_e1", ch: [11], title: "E1: carbocation, then loss of H⁺",
  what: "2-Bromo-2-methylpropane ionises to the tertiary carbocation (as in SN1). Water then removes a hydrogen from a carbon next to C⁺, and the C–H electrons form the C=C of 2-methylpropene.",
  look: ["Same slow first step as SN1, so E1 and SN1 compete and give mixtures; heat favours elimination.", "The C–H bond that breaks must line up with the empty p orbital on C⁺, so its electrons can flow straight into the new π bond.", "rate = k[RBr]: the base is not in the slow step."],
  eq: ["\\text{rate} = k[\\text{RBr}]"],
  view: { yaw: 0.9, pitch: 0.2, zoom: 1.1 },
  build() {
    const me = ph => { const d = x => dirv(1.53, Math.cos(ph * D) * Math.sqrt(1 - x * x), Math.sin(ph * D) * Math.sqrt(1 - x * x), x); return kf([0, d(-0.334)], [0.3, d(0)]); };
    const Cb = [1.53, 0, 0], Hb = add(Cb, dirv(1.09, 0.334, 0, 0.943)), Hdir = V.norm(sub(Hb, Cb));
    return {
      atoms: [
        { e: "C", p: kf([0, [0, 0, 0]], [0.6, [0, 0, 0]], [0.85, [0.1, 0, 0]]), q: kf([0, ""], [0.3, "+"], [0.8, ""]) },
        { e: "Br", p: kf([0, [0, 0, 1.97]], [0.3, [0, 0.6, 3.6]], [0.5, [-1.5, 2.6, 4.6]]), q: kf([0, ""], [0.25, "−"]) },
        { e: "C", p: kf([0, me(0)[0][1]], [0.3, [1.53, 0, 0]], [0.6, [1.53, 0, 0]], [0.85, [1.43, 0, 0]]) },
        { e: "C", p: me(120), tag: "CH₃", r: 1.35 }, { e: "C", p: me(240), tag: "CH₃", r: 1.35 },
        { e: "H", p: kf([0, add(me(0)[0][1], dirv(1.09, 0.2, 0, 0.98))], [0.3, Hb], [0.62, Hb], [0.85, add(Cb, V.mul(Hdir, 2.5))], [1, add(Cb, V.mul(Hdir, 2.6))]), hl: "#f5c542" },
        { e: "O", p: kf([0, add(Cb, V.mul(Hdir, 5))], [0.6, add(Cb, V.mul(Hdir, 2.75))], [0.85, add(Cb, V.mul(Hdir, 3.48))], [1, add(Cb, V.mul(Hdir, 3.56))]), q: kf([0, ""], [0.85, "+"]) },
        { e: "H", p: kf([0, add(Cb, add(V.mul(Hdir, 5), [0.85, 0, 0.3]))], [0.6, add(Cb, add(V.mul(Hdir, 2.75), [0.85, 0, 0.3]))], [0.85, add(Cb, add(V.mul(Hdir, 3.48), [0.85, 0, 0.3]))], [1, add(Cb, add(V.mul(Hdir, 3.56), [0.85, 0, 0.3]))]) },
        { e: "H", p: kf([0, add(Cb, add(V.mul(Hdir, 5), [-0.3, 0.85, 0.3]))], [0.6, add(Cb, add(V.mul(Hdir, 2.75), [-0.3, 0.85, 0.3]))], [0.85, add(Cb, add(V.mul(Hdir, 3.48), [-0.3, 0.85, 0.3]))], [1, add(Cb, add(V.mul(Hdir, 3.56), [-0.3, 0.85, 0.3]))]) }],
      bonds: [[0, 1, kf([0, 1], [0.08, 0.9], [0.28, 0.05], [0.3, 0])], [0, 2, kf([0, 1], [0.62, 1], [0.85, 2])], [0, 3, 1], [0, 4, 1], [2, 5, kf([0, 1], [0.62, 0.9], [0.8, 0.1], [0.85, 0])], [5, 6, kf([0, 0], [0.62, 0.1], [0.8, 0.9], [0.85, 1])], [6, 7, 1], [6, 8, 1]],
      caps: [{ i: 2, nH: 2, nb: [[0, 1], [5, kf([0, 1], [0.62, 1], [0.85, 0])]], n: [0, 0, 1] }],
      arrows: [{ from: [0, 1], to: [1], w: [0.04, 0.28], n: [1, 0, 0] }, { from: [6], to: [5], w: [0.6, 0.8], n: [1, 0, 0] }, { from: [2, 5], to: [0, 2], w: [0.62, 0.82], n: [0, 1, 0] }],
      st: kf([0, "2-bromo-2-methylpropane"], [0.12, "step 1 (slow): ionisation"], [0.3, "tertiary carbocation"], [0.6, "step 2 (fast): water removes a β-H"], [0.86, "2-methylpropene + H₃O⁺"]),
      E: [[0, 0.3], [0.2, 0.9], [0.4, 0.6], [0.7, 0.72], [1, 0.2]], Em: [[0.2, "TS1"], [0.4, "C⁺"], [1, "alkene"]]
    };
  }
});
// ================================================================ HBr addition to propene (Markovnikov)
MX({
  id: "m_hbr", ch: [7, 8], title: "Electrophilic addition of HBr to propene",
  what: "The π electrons of propene attack the H of HBr. H adds to the CH₂ end, giving the more stable secondary carbocation, which bromide then attacks: 2-bromopropane (Markovnikov's rule).",
  look: ["The π bond lies above and below the plane of the alkene, so HBr comes in from above.", "Carbon 2 becomes a planar secondary carbocation. Adding H to C2 instead would give a less stable primary carbocation, so that route is much slower.", "Br⁻ can then bond to either face of the flat carbocation.", "Hammond: the slow first step is endergonic, so its transition state looks like the carbocation; whatever stabilises the cation speeds that step."],
  view: { yaw: 0.45, pitch: 0.3, zoom: 1.1 },
  build() {
    const C1 = [-0.67, 0, 0], C2 = [0.67, 0, 0];
    return {
      atoms: [
        { e: "C", p: kf([0, C1], [0.4, [-0.77, 0, 0]]), lab: "C1" }, { e: "C", p: kf([0, C2], [0.4, [0.75, 0, 0]]), q: kf([0, ""], [0.38, "+"], [0.78, ""]), lab: "C2" },
        { e: "H", p: kf([0, [-0.67, 0, 2.55]], [0.12, [-0.67, 0, 2.3]], [0.4, [-0.95, 0, 1.05]]), hl: "#f5c542" },
        { e: "Br", p: kf([0, [-0.67, 0, 3.96]], [0.12, [-0.67, 0, 3.75]], [0.42, [-1.4, 1.2, 4.6]], [0.55, [0.9, 0.9, 4.2]], [0.8, add(C2, dirv(1.97, 0.334, 0, 0.943))]), q: kf([0, ""], [0.15, "δ−"], [0.36, "−"], [0.78, ""]) },
        { e: "C", p: kf([0, [1.43, -1.27, 0]], [0.6, [1.43, -1.27, 0]], [0.8, add(C2, dirv(1.53, 0.334, -0.817, -0.471))]), tag: "CH₃", r: 1.35 },
        { e: "H", p: kf([0, [1.24, 0.92, 0]], [0.6, [1.24, 0.92, 0]], [0.8, add(C2, dirv(1.09, 0.334, 0.817, -0.471))]) }],
      bonds: [[0, 1, kf([0, 2], [0.15, 2], [0.38, 1])], [2, 3, kf([0, 1], [0.15, 0.9], [0.36, 0.05], [0.4, 0])], [0, 2, kf([0, 0], [0.15, 0.1], [0.36, 0.95], [0.4, 1])], [1, 3, kf([0, 0], [0.6, 0.05], [0.78, 0.95], [0.8, 1])], [1, 4, 1], [1, 5, 1]],
      caps: [{ i: 0, nH: 2, nb: [[1, 1], [2, kf([0, 0], [0.15, 0], [0.4, 1])]], n: [0, 0, 1] }],
      arrows: [{ from: [0, 1], to: [2], w: [0.05, 0.36], n: [-1, 0, 0.3] }, { from: [2, 3], to: [3], w: [0.08, 0.36], n: [-1, 0, 0] }, { from: [3], to: [1], w: [0.58, 0.78], n: [0, 1, 0] }],
      st: kf([0, "propene + HBr"], [0.12, "step 1 (slow): π electrons attack H"], [0.4, "secondary carbocation + Br⁻"], [0.58, "step 2 (fast): Br⁻ bonds to C⁺"], [0.82, "2-bromopropane"]),
      E: [[0, 0.35], [0.25, 0.9], [0.45, 0.62], [0.68, 0.7], [1, 0.12]], Em: [[0.25, "TS1"], [0.45, "C⁺"], [1, "product"]]
    };
  }
});
// ================================================================ Br2 addition via bromonium ion
MX({
  id: "m_br2", ch: [8], title: "Bromine addition: the bromonium ion and anti addition",
  what: "The alkene's π electrons attack Br₂, giving a three-membered bromonium ion on one face. Bromide must then attack from the opposite face, so the two Br atoms add anti.",
  look: ["The bromonium ion bridges both carbons and blocks the top face.", "Br⁻ attacks one carbon from the bottom face, SN2-like, and the ring opens.", "The result: the two bromines end up on opposite faces (anti addition). With cyclopentene this gives only trans-1,2-dibromocyclopentane.", "Br₂ is decolourised: the classic test for C=C."],
  view: { yaw: 0.4, pitch: 0.12, zoom: 1.05 },
  build() {
    const C1 = [-0.67, 0, 0], C2 = [0.67, 0, 0];
    return {
      atoms: [
        { e: "C", p: kf([0, C1], [0.35, [-0.74, 0, 0]], [0.8, [-0.77, 0, 0]]) }, { e: "C", p: kf([0, C2], [0.35, [0.74, 0, 0]], [0.8, [0.77, 0, 0]]) },
        { e: "Br", p: kf([0, [0, 0, 3.0]], [0.15, [0, 0, 2.6]], [0.35, [0, 0, 1.95]], [0.6, [0, 0, 1.95]], [0.8, add([0.77, 0, 0], dirv(1.95, 0.334, 0, 0.943))]), q: kf([0, ""], [0.15, "δ+"], [0.35, "+"], [0.78, ""]), hl: "#fb923c" },
        { e: "Br", p: kf([0, [0, 0, 5.3]], [0.15, [0, 0, 5.0]], [0.4, [0.4, 1.8, 6.0]], [0.5, [-2.5, 1.2, 0.2]], [0.62, [-2.0, 0, -2.6]], [0.8, add([-0.77, 0, 0], dirv(1.95, -0.334, 0, -0.943))]), q: kf([0, ""], [0.15, "δ−"], [0.35, "−"], [0.78, ""]) }],
      bonds: [[0, 1, kf([0, 2], [0.15, 2], [0.35, 1])], [2, 3, kf([0, 1], [0.15, 0.9], [0.33, 0.05], [0.35, 0])], [0, 2, kf([0, 0], [0.15, 0.1], [0.35, 1], [0.6, 1], [0.78, 0.05], [0.8, 0])], [1, 2, kf([0, 0], [0.15, 0.1], [0.35, 1])], [0, 3, kf([0, 0], [0.6, 0.05], [0.78, 0.95], [0.8, 1])]],
      caps: [{ i: 0, nH: 2, nb: [[1, 1], [2, kf([0, 0], [0.15, 0], [0.35, 0.5], [0.6, 0.5], [0.8, 0])], [3, kf([0, 0], [0.6, 0], [0.8, 1])]], n: [0, 0, 1] }, { i: 1, nH: 2, nb: [[0, 1], [2, kf([0, 0], [0.15, 0], [0.35, 0.5], [0.6, 0.5], [0.8, 1])]], n: [0, 0, 1] }],
      arrows: [{ from: [0, 1], to: [2], w: [0.04, 0.33], n: [0, 1, 0] }, { from: [2, 3], to: [3], w: [0.06, 0.33], n: [1, 0, 0] }, { from: [3], to: [0], w: [0.58, 0.78], n: [0, 1, 0] }, { from: [0, 2], to: [2], w: [0.6, 0.78], n: [0, -1, 0] }],
      st: kf([0, "ethene + Br₂"], [0.15, "π electrons attack Br₂"], [0.36, "bromonium ion (top face blocked) + Br⁻"], [0.58, "Br⁻ attacks from the bottom face"], [0.82, "1,2-dibromoethane: Br atoms anti"]),
      E: [[0, 0.35], [0.25, 0.85], [0.42, 0.55], [0.68, 0.7], [1, 0.1]], Em: [[0.25, "TS1"], [0.42, "Br⁺ ring"], [1, "product"]]
    };
  }
});
// ================================================================ Hydroboration
MX({
  id: "m_hb", ch: [8], title: "Hydroboration: syn addition through a four-centre transition state",
  what: "BH₃ adds across the C=C in one step: boron bonds to the less substituted carbon while one of its hydrogens moves to the other carbon, both on the same face.",
  look: ["The dashed four-membered ring (C, C, B, H) is the transition state: no carbocation, so no rearrangements.", "B goes to the CH₂ end (less hindered, and C2 carries the partial positive charge better): anti-Markovnikov.", "H and B add to the same face (syn). Oxidation with H₂O₂/OH⁻ then swaps B for OH with retention, giving propan-1-ol."],
  view: { yaw: 0.4, pitch: 0.28, zoom: 1.1 },
  build() {
    const B0 = [-0.67, 0, 3.0], B1 = [-0.85, 0, 1.56], Ht0 = [0.25, 0, 2.7], Ht1 = [0.85, 0, 1.08];
    return {
      atoms: [
        { e: "C", p: kf([0, [-0.67, 0, 0]], [0.6, [-0.77, 0, 0]]) }, { e: "C", p: kf([0, [0.67, 0, 0]], [0.6, [0.77, 0, 0]]), q: kf([0, ""], [0.25, "δ+"], [0.55, ""]) },
        { e: "B", p: kf([0, B0], [0.2, [-0.67, 0, 2.6]], [0.6, B1]), q: kf([0, ""], [0.25, "δ−"], [0.55, ""]) },
        { e: "H", p: kf([0, Ht0], [0.2, [0.45, 0, 2.3]], [0.6, Ht1]), hl: "#f5c542" },
        { e: "H", p: kf([0, add(B0, [-0.6, 1.0, 0.25])], [0.2, add([-0.67, 0, 2.6], [-0.6, 1.0, 0.25])], [0.6, add(B1, [-0.6, 1.0, 0.45])]) },
        { e: "H", p: kf([0, add(B0, [-0.6, -1.0, 0.25])], [0.2, add([-0.67, 0, 2.6], [-0.6, -1.0, 0.25])], [0.6, add(B1, [-0.6, -1.0, 0.45])]) },
        { e: "C", p: kf([0, [1.43, -1.27, 0]], [0.6, add([0.77, 0, 0], dirv(1.53, 0.334, -0.817, -0.471))]), tag: "CH₃", r: 1.35 },
        { e: "H", p: kf([0, [1.24, 0.92, 0]], [0.6, add([0.77, 0, 0], dirv(1.09, 0.334, 0.817, -0.471))]) }],
      bonds: [[0, 1, kf([0, 2], [0.2, 2], [0.6, 1])], [0, 2, kf([0, 0], [0.2, 0.05], [0.42, 0.5], [0.6, 1])], [1, 3, kf([0, 0], [0.2, 0.05], [0.42, 0.5], [0.6, 1])], [2, 3, kf([0, 1], [0.2, 0.95], [0.42, 0.5], [0.6, 0])], [2, 4, 1], [2, 5, 1], [1, 6, 1], [1, 7, 1]],
      caps: [{ i: 0, nH: 2, nb: [[1, 1], [2, kf([0, 0], [0.2, 0], [0.6, 1])]], n: [0, 0, 1] }],
      arrows: [{ from: [0, 1], to: [2], w: [0.08, 0.45], n: [-1, 0, 0] }, { from: [2, 3], to: [1], w: [0.12, 0.45], n: [1, 0, 0] }],
      st: kf([0, "propene + BH₃"], [0.25, "four-centre transition state"], [0.6, "alkylborane: B on C1, H on C2, same face"]),
      E: [[0, 0.4], [0.42, 0.75], [1, 0.15]], Em: [[0.42, "TS"]], dist: [[0, 2, "C1–B"], [1, 3, "C2–H"]]
    };
  }
});
// ================================================================ Hydrogenation on a metal surface
MX({
  id: "m_h2", ch: [8], title: "Catalytic hydrogenation on a metal surface",
  what: "H₂ splits into H atoms on the surface of a Pd or Pt catalyst. The alkene lies flat on the surface and picks up the two H atoms one after the other, both from below: syn addition.",
  look: ["Both hydrogens come from the metal, so both add to the same (bottom) face of the alkene.", "That is why 1,2-dimethylcyclohexene gives cis-1,2-dimethylcyclohexane.", "The product, no longer held by its π bond, leaves the surface; the catalyst is not used up."],
  view: { yaw: 0.5, pitch: 0.22, zoom: 1.0 },
  build() {
    const Z = 0.0, metal = []; for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) metal.push({ e: "X", p: [a * 1.4, b * 1.4, -2.4], hl: "#64748b", r: 2.2, tag: "" });
    const al = (x, y) => kf([0, [x, y, 2.4]], [0.35, [x, y, Z]], [0.82, [x, y, Z]], [1, [x, y, 2.0]]);
    const ha = kf([0, [-0.37, -0.4, 1.6]], [0.2, [-0.7, -0.5, -1.55]], [0.45, [-0.7, 0, -1.55]], [0.6, [-0.7, 0, -1.09]], [0.82, [-0.7, 0, -1.09]], [1, [-0.7, 0, 0.91]]);
    const hb = kf([0, [0.37, -0.4, 1.6]], [0.2, [0.9, -0.5, -1.55]], [0.6, [0.7, 0, -1.55]], [0.75, [0.7, 0, -1.09]], [0.82, [0.7, 0, -1.09]], [1, [0.7, 0, 0.91]]);
    const sub1 = (x, y, z1) => kf([0, [x, y, 2.4]], [0.35, [x, y, Z]], [0.5, [x, y, Z]], [0.65, [x * 1.05, y, z1]], [0.82, [x * 1.05, y, z1]], [1, [x * 1.05, y, z1 + 2.0]]);
    return {
      atoms: [...metal,
        { e: "C", p: al(-0.67, 0) }, { e: "C", p: al(0.67, 0) },
        { e: "H", p: ha, hl: "#f5c542" }, { e: "H", p: hb, hl: "#f5c542" },
        { e: "C", p: sub1(-1.43, -1.27, 0.45), tag: "CH₃", r: 1.35 }, { e: "H", p: sub1(-1.24, 0.92, 0.35) }, { e: "C", p: sub1(1.43, -1.27, 0.45), tag: "CH₃", r: 1.35 }, { e: "H", p: sub1(1.24, 0.92, 0.35) }],
      bonds: (() => { const o = metal.length; return [[o, o + 1, kf([0, 2], [0.45, 2], [0.6, 1.5], [0.75, 1])], [o + 2, o + 3, kf([0, 1], [0.12, 0.9], [0.2, 0])], [o, o + 2, kf([0, 0], [0.45, 0], [0.6, 1])], [o + 1, o + 3, kf([0, 0], [0.62, 0], [0.75, 1])], [o, o + 4, 1], [o, o + 5, 1], [o + 1, o + 6, 1], [o + 1, o + 7, 1]]; })(),
      texts: [{ p: [0, -3.6, -3.4], t: "Pd or Pt surface", c: "#94a3b8", w: [0, 1] }],
      st: kf([0, "(Z)-but-2-ene + H₂ over the catalyst"], [0.15, "H₂ splits into H atoms on the metal"], [0.36, "alkene lies flat on the surface"], [0.5, "first H adds from below"], [0.65, "second H adds, same face"], [0.85, "butane leaves the surface"]),
      E: null
    };
  }
});
// ================================================================ Epoxidation with a peroxyacid
MX({
  id: "m_epox", ch: [8], title: "Epoxidation with a peroxyacid",
  what: "A peroxyacid (RCO₃H) hands its outer oxygen to the alkene in one concerted step, giving an epoxide and a carboxylic acid. Both C–O bonds form on the same face.",
  look: ["Four sets of electrons move at once (follow the arrows): no intermediate.", "The new O bonds to both carbons on one face (syn), so the alkene's geometry is kept: a cis alkene gives a cis-substituted epoxide.", "The peroxyacid O–O bond is weak, which is why the outer O is easy to transfer."],
  view: { yaw: 0.55, pitch: 0.1, zoom: 0.95 },
  build() {
    const s0 = 0.2, s1 = 0.65;
    return {
      atoms: [
        { e: "C", p: kf([0, [-0.67, 0, 0]], [s1, [-0.74, 0, 0]]) }, { e: "C", p: kf([0, [0.67, 0, 0]], [s1, [0.74, 0, 0]]) },
        { e: "O", p: kf([0, [0, 0, 2.7]], [s0, [0, 0, 2.5]], [s1, [0, 0, 1.25]]), hl: "#fb7185" },
        { e: "O", p: kf([0, [1.1, 0, 3.4]], [s0, [1.1, 0, 3.3]], [s1, [1.5, 0, 3.8]], [1, [2.4, 0, 4.6]]) },
        { e: "C", p: kf([0, [0.75, 0, 4.75]], [s0, [0.75, 0, 4.65]], [s1, [1.0, 0, 5.0]], [1, [1.9, 0, 5.8]]) },
        { e: "O", p: kf([0, [-0.5, 0, 5.0]], [s0, [-0.5, 0, 4.9]], [s1, [-0.2, 0, 5.4]], [1, [0.7, 0, 6.2]]) },
        { e: "H", p: kf([0, [-0.75, 0, 3.15]], [s0, [-0.75, 0, 3.1]], [s1, [-0.95, 0, 5.0]], [1, [-0.05, 0, 5.8]]), hl: "#f5c542" },
        { e: "C", p: kf([0, [1.6, 0, 5.9]], [s0, [1.6, 0, 5.8]], [s1, [1.85, 0, 6.15]], [1, [2.75, 0, 6.95]]), tag: "R", r: 1.35 }],
      bonds: [[0, 1, kf([0, 2], [s0, 2], [s1, 1])], [0, 2, kf([0, 0], [s0, 0], [s1, 1])], [1, 2, kf([0, 0], [s0, 0], [s1, 1])], [2, 3, kf([0, 1], [s0, 1], [s1, 0])], [3, 4, kf([0, 1], [s0, 1], [s1, 2])], [4, 5, kf([0, 2], [s0, 2], [s1, 1])], [2, 6, kf([0, 1], [s0, 1], [s1, 0])], [5, 6, kf([0, 0], [s0, 0], [s1, 1])], [4, 7, 1]],
      caps: [{ i: 0, nH: 2, nb: [[1, 1], [2, kf([0, 0], [s0, 0], [s1, 1])]], n: [0, 0, 1] }, { i: 1, nH: 2, nb: [[0, 1], [2, kf([0, 0], [s0, 0], [s1, 1])]], n: [0, 0, 1] }],
      arrows: [{ from: [0, 1], to: [2], w: [0.05, 0.6], n: [0, 1, 0] }, { from: [2, 6], to: [1, 2], w: [0.08, 0.6], n: [0, -1, 0] }, { from: [2, 3], to: [3, 4], w: [0.1, 0.6], n: [0, 1, 0] }, { from: [5], to: [6], w: [0.12, 0.6], n: [0, -1, 0] }],
      st: kf([0, "alkene + peroxyacid RCO₃H"], [0.25, "one concerted step: four electron pairs move"], [0.65, "epoxide + carboxylic acid"]),
      E: [[0, 0.35], [0.45, 0.8], [1, 0.1]], Em: [[0.45, "TS"]]
    };
  }
});
// ================================================================ Carbocation rearrangements
MX({
  id: "m_shift", ch: [7], title: "Carbocation rearrangements: hydride and methyl shifts",
  what: "A secondary carbocation next to a more substituted carbon can become a more stable tertiary one: a hydrogen (with its two electrons) or a methyl group slides across from the neighbouring carbon.",
  opts: [{ k: "g", l: "Group that moves", opts: [["H", "hydride (1,2-H shift)"], ["Me", "methyl (1,2-CH₃ shift)"]], v: "H" }],
  look: ["The C–H (or C–CH₃) bond that moves is lined up with the empty p orbital on C⁺, so the group can slide across, keeping its bonding pair.", "The positive charge moves to the carbon the group left.", "Secondary → tertiary: the rearranged cation is more stable, so products often have a different carbon skeleton from the starting material."],
  view: { yaw: 0.25, pitch: 0.25, zoom: 1.2 },
  build(P) {
    const me = P.g === "Me", L = me ? 1.53 : 1.09, C2 = [-0.75, 0, 0], C3 = [0.75, 0, 0];
    const mig = kf([0, add(C3, dirv(L, 0.334, 0, 0.943))], [0.2, add(C3, dirv(L, 0.2, 0, 0.98))], [0.5, [0, 0, me ? 1.3 : 1.05]], [0.8, add(C2, dirv(L, -0.2, 0, 0.98))], [1, add(C2, dirv(L, -0.334, 0, 0.943))]);
    const c2s = (y, l) => kf([0, add(C2, dirv(l, -0.5, y * 0.866, 0))], [0.25, add(C2, dirv(l, -0.5, y * 0.866, 0))], [0.75, add(C2, dirv(l, -0.334, y * 0.817, -0.471))]);
    const c3s = (y, l) => kf([0, add(C3, dirv(l, 0.334, y * 0.817, -0.471))], [0.25, add(C3, dirv(l, 0.334, y * 0.817, -0.471))], [0.75, add(C3, dirv(l, 0.5, y * 0.866, 0))]);
    return {
      atoms: [
        { e: "C", p: C2, q: kf([0, "+"], [0.45, "δ+"], [0.6, ""]), lab: "C2" }, { e: "C", p: C3, q: kf([0, ""], [0.45, "δ+"], [0.6, "+"]), lab: "C3" },
        me ? { e: "C", p: mig, tag: "CH₃", r: 1.35, hl: "#f5c542" } : { e: "H", p: mig, hl: "#f5c542" },
        { e: "H", p: c2s(1, 1.09) }, { e: "C", p: c2s(-1, 1.53), tag: "CH₃", r: 1.35 },
        { e: "C", p: c3s(1, 1.53), tag: "CH₃", r: 1.35 }, me ? { e: "C", p: c3s(-1, 1.53), tag: "CH₃", r: 1.35 } : { e: "C", p: c3s(-1, 1.53), tag: "CH₃", r: 1.35 }],
      bonds: [[0, 1, 1], [1, 2, kf([0, 1], [0.2, 0.9], [0.5, 0.5], [0.8, 0.1], [0.85, 0])], [0, 2, kf([0, 0], [0.15, 0], [0.5, 0.5], [0.8, 0.9], [0.85, 1])], [0, 3, 1], [0, 4, 1], [1, 5, 1], [1, 6, 1]],
      arrows: [{ from: [1, 2], to: [0], w: [0.05, 0.45], n: [0, 1, 0] }],
      st: kf([0, me ? "secondary carbocation (3,3-dimethylbutan-2-yl)" : "secondary carbocation (3-methylbutan-2-yl)"], [0.3, "the group slides across with its electron pair"], [0.75, "tertiary carbocation: more stable"]),
      E: [[0, 0.6], [0.5, 0.78], [1, 0.3]], Em: [[0, "2° C⁺"], [0.5, "TS"], [1, "3° C⁺"]]
    };
  }
});
// ================================================================ Radical chlorination of methane
MX({
  id: "m_rad", ch: [6, 10], title: "Radical chlorination of methane: the propagation steps",
  what: "A chlorine atom pulls a hydrogen off methane, leaving a flat methyl radical. The methyl radical then takes a chlorine atom from Cl₂, making chloromethane and a new chlorine atom, which keeps the chain going.",
  look: ["Fish-hook (half-headed) arrows: each moves one electron.", "The methyl radical is planar (sp²) with its odd electron in a p orbital.", "The two propagation steps add up to CH₄ + Cl₂ → CH₃Cl + HCl, and the Cl atom is regenerated: a chain reaction."],
  view: { yaw: 0.2, pitch: 0.35, zoom: 0.95 },
  build() {
    const Hs = (xs) => [90, 210, 330].map(f => kf(...xs.map(([s, xc]) => [s, dirv(1.09, xc, Math.sqrt(1 - xc * xc) * Math.cos(f * D), Math.sqrt(1 - xc * xc) * Math.sin(f * D))])));
    const hh = Hs([[0, -0.334], [0.2, -0.2], [0.45, 0], [0.6, 0], [0.8, 0.2], [1, 0.334]]);
    return {
      atoms: [
        { e: "C", p: [0, 0, 0], lab: kf([0, ""], [0.42, "•"], [0.78, ""]) },
        { e: "H", p: kf([0, [1.09, 0, 0]], [0.2, [1.35, 0, 0]], [0.42, [2.55, 0, 0]], [0.6, [3.6, 1.6, 0]]), hl: "#f5c542" },
        { e: "Cl", p: kf([0, [4.2, 0, 0]], [0.2, [2.75, 0, 0]], [0.42, [3.82, 0, 0]], [0.6, [4.9, 1.6, 0]]), lab: kf([0, "•"], [0.3, ""]) },
        ...hh.map(p => ({ e: "H", p })),
        { e: "Cl", p: kf([0, [-5.5, 0, 0]], [0.55, [-4.6, 0, 0]], [0.8, [-1.78, 0, 0]]) },
        { e: "Cl", p: kf([0, [-7.5, 0, 0]], [0.55, [-6.6, 0, 0]], [0.8, [-4.2, 0, 0]], [1, [-5.4, -1.2, 0]]), lab: kf([0, ""], [0.8, "•"]) }],
      bonds: [[0, 1, kf([0, 1], [0.15, 0.9], [0.4, 0.05], [0.42, 0])], [1, 2, kf([0, 0], [0.15, 0.1], [0.4, 0.95], [0.42, 1])], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, kf([0, 0], [0.6, 0.05], [0.78, 0.95], [0.8, 1])], [6, 7, kf([0, 1], [0.6, 0.95], [0.78, 0.05], [0.8, 0])]],
      arrows: [{ from: [2], to: [1, 2], w: [0.04, 0.38], n: [0, 0, 1], half: true }, { from: [0, 1], to: [1, 2], w: [0.06, 0.38], n: [0, 0, -1], half: true }, { from: [0, 1], to: [0], w: [0.08, 0.38], n: [0, 1, 0], half: true },
        { from: [0], to: [0, 6], w: [0.58, 0.78], n: [0, 0, 1], half: true }, { from: [6, 7], to: [0, 6], w: [0.6, 0.78], n: [0, 0, -1], half: true }, { from: [6, 7], to: [7], w: [0.62, 0.78], n: [0, 1, 0], half: true }],
      st: kf([0, "Cl• + CH₄"], [0.12, "propagation 1: Cl• takes an H atom"], [0.42, "methyl radical •CH₃ (planar) + HCl"], [0.56, "propagation 2: •CH₃ takes a Cl atom from Cl₂"], [0.82, "CH₃Cl + Cl• (chain continues)"]),
      E: [[0, 0.45], [0.25, 0.65], [0.45, 0.5], [0.68, 0.58], [1, 0.15]], Em: [[0.25, "TS1"], [0.45, "•CH₃"], [0.68, "TS2"]]
    };
  }
});
// ================================================================ Diels–Alder
MX({
  id: "m_da", ch: [14, 30], title: "Diels–Alder reaction",
  what: "Buta-1,3-diene (in its s-cis shape) and ethene come together face to face. Three π bonds become two new σ bonds and one new π bond in a single cyclic step, making cyclohexene.",
  look: ["The diene must be s-cis so both ends can reach the dienophile at once.", "Both new C–C σ bonds (dashed at the transition state) form on the same face of each component: suprafacial.", "The ends of the diene turn from sp² to sp³, so their hydrogens tip out of the plane.", "Electron-withdrawing groups on the dienophile speed the reaction up."],
  view: { yaw: 0.65, pitch: 0.3, zoom: 1.0 },
  build() {
    const s0 = 0.2, s1 = 0.75;
    const pt = (a, b) => kf([0, a], [s0, a], [s1, b]);
    const d = [pt([-1.45, -0.55, 2.2], [-1.3, -0.62, 0.3]), pt([-0.7, 0.65, 2.2], [-0.67, 0.68, 0.45]), pt([0.7, 0.65, 2.2], [0.67, 0.68, 0.45]), pt([1.45, -0.55, 2.2], [1.3, -0.62, 0.3]), pt([0.67, -1.0, -1.9], [0.77, -1.78, -0.55]), pt([-0.67, -1.0, -1.9], [-0.77, -1.78, -0.55])];
    const nz = [0, 0, 1];
    const o = (a, b, c) => kf([0, a], [s0, a], [0.5, b], [s1, c]);
    return {
      atoms: d.map((p, i) => ({ e: "C", p, lab: String(i + 1) })),
      bonds: [[0, 1, o(2, 1.5, 1)], [1, 2, o(1, 1.5, 2)], [2, 3, o(2, 1.5, 1)], [4, 5, o(2, 1.5, 1)], [3, 4, o(0, 0.5, 1)], [5, 0, o(0, 0.5, 1)]],
      caps: [{ i: 0, nH: 2, nb: [[1, 1], [5, o(0, 0.5, 1)]], n: nz }, { i: 1, nH: 1, nb: [[0, 1], [2, 1]], n: nz }, { i: 2, nH: 1, nb: [[1, 1], [3, 1]], n: nz }, { i: 3, nH: 2, nb: [[2, 1], [4, o(0, 0.5, 1)]], n: nz }, { i: 4, nH: 2, nb: [[5, 1], [3, o(0, 0.5, 1)]], n: nz }, { i: 5, nH: 2, nb: [[4, 1], [0, o(0, 0.5, 1)]], n: nz }],
      arrows: [{ from: [0, 1], to: [1, 2], w: [0.06, 0.55], n: [0, 1, 0.4] }, { from: [2, 3], to: [3, 4], w: [0.08, 0.55], n: [1, 0, 0] }, { from: [4, 5], to: [5, 0], w: [0.1, 0.55], n: [-1, 0, 0] }],
      st: kf([0, "s-cis buta-1,3-diene + ethene"], [0.3, "one cyclic transition state: two σ bonds forming together"], [0.75, "cyclohex-1-ene"]),
      E: [[0, 0.4], [0.48, 0.82], [1, 0.1]], Em: [[0.48, "TS"]], dist: [[0, 5, "C1–C6"], [3, 4, "C4–C5"]]
    };
  }
});
// ================================================================ Electrocyclic ring closure
MX({
  id: "m_electro", ch: [30], title: "Electrocyclic ring closure: conrotatory and disrotatory",
  what: "A conjugated polyene closes into a ring when its two end carbons turn their p orbitals toward each other. The HOMO decides which way they turn: thermal hexatrienes turn disrotatory, thermal butadienes conrotatory.",
  opts: [{ k: "sys", l: "System (thermal)", opts: [["hex", "(2E,4Z,6E)-octa-2,4,6-triene"], ["but", "(2E,4E)-hexa-2,4-diene"]], v: "hex" }],
  look: ["Hexatriene HOMO ψ3 has the same phase on top at both ends. Turning the ends in opposite directions (disrotatory) brings top lobe to top lobe: bonding overlap.", "Butadiene HOMO ψ2 has opposite phases on top at the two ends, so the ends must turn the same way (conrotatory) to join + to +.", "The methyl groups (gold) record the motion: disrotatory closure of (2E,4Z,6E)-octatriene gives cis-5,6-dimethylcyclohexa-1,3-diene; conrotatory closure of (2E,4E)-hexadiene gives trans-3,4-dimethylcyclobutene.", "Under light (photochemical) the HOMO changes and so does the rotation."],
  view: { yaw: 0, pitch: 0.55, zoom: 1.0 },
  build(P) {
    const hex = P.sys === "hex", n = hex ? 6 : 4, s0 = 0.15, s1 = 0.8;
    const ring = hex ? H.range(6, j => { const a = (90 + 30 + 60 * j) * D; return [1.4 * Math.cos(a), 1.4 * Math.sin(a), 0]; }) : [[-0.78, -0.78, 0], [-0.78, 0.78, 0], [0.78, 0.78, 0], [0.78, -0.78, 0]];
    const open = ring.map((p, j) => j === 0 || j === n - 1 ? add(p, [j === 0 ? -0.75 : 0.75, -0.45, 0]) : p);
    const atoms = ring.map((p, j) => ({ e: "C", p: kf([0, open[j]], [s0, open[j]], [s1, p]) }));
    const bonds = []; for (let j = 0; j + 1 < n; j++) { const dbl = hex ? j % 2 === 0 : j !== 1; bonds.push([j, j + 1, kf([0, dbl ? 2 : 1], [s0, dbl ? 2 : 1], [s1, dbl ? 1 : 2])]); }
    bonds.push([0, n - 1, kf([0, 0], [s0, 0], [0.55, 0.4], [s1, 1])]);
    const caps = []; for (let j = 1; j < n - 1; j++) caps.push({ i: j, nH: 1, nb: [[j - 1, 1], [j + 1, 1]], n: [0, 0, 1] });
    // terminal carbons: one H (inside) and one CH3 (outside), rotating about the bond to the neighbour
    const term = (j, nbj, sense) => { const ax = () => V.norm(sub(ring[j], ring[nbj])); return { j, nbj, sense }; };
    const tm = [[0, 1, 1], [n - 1, n - 2, hex ? -1 : 1]];
    const extra = [];
    for (const [j, nbj, sg] of tm) {
      const fr = s => { const u = Math.max(0, Math.min(1, (s - s0) / (s1 - s0))); return H.ease(u); };
      const posAt = (s, which) => { const c = at(atoms[j].p, s), nb = at(atoms[nbj].p, s), ax = V.norm(sub(c, nb)); const inward = V.norm(sub(at(atoms[j === 0 ? n - 1 : 0].p, s), c)); const inPl = V.norm(sub(inward, V.mul(ax, V.dot(inward, ax))));
        const base = which === "H" ? V.norm(add(V.mul(ax, Math.cos(60 * D)), V.mul(inPl, Math.sin(60 * D)))) : V.norm(add(V.mul(ax, Math.cos(60 * D)), V.mul(inPl, -Math.sin(60 * D))));
        const th = sg * 90 * D * fr(s), sp3 = fr(s); let d = V.rot(base, ax, th); d = V.norm(V.lerp(d, V.norm(sub(d, V.mul(inward, 0.45))), sp3 * 0.6)); return add(c, V.mul(d, which === "H" ? 1.09 : 1.53)); };
      extra.push({ j, H: s => posAt(s, "H"), M: s => posAt(s, "M"), lobe: s => { const c = at(atoms[j].p, s), nb = at(atoms[nbj].p, s), ax = V.norm(sub(c, nb)); return V.rot([0, 0, 1], ax, sg * 90 * D * fr(s)); } });
    }
    return { atoms, bonds, caps, extra, n, hex,
      st: kf([0, hex ? "(2E,4Z,6E)-octa-2,4,6-triene" : "(2E,4E)-hexa-2,4-diene"], [s0, hex ? "ends turn disrotatory (opposite ways)" : "ends turn conrotatory (same way)"], [s1, hex ? "cis-5,6-dimethylcyclohexa-1,3-diene" : "trans-3,4-dimethylcyclobutene"]),
      E: [[0, 0.45], [0.5, 0.85], [1, 0.25]], Em: [[0.5, "TS"]] };
  }
});
// the electrocyclic model needs its terminal groups and lobes drawn on top of the generic scene
{ const m = MECH[MECH.length - 1]; m.post = (g, M, s, P) => {
    const k = M.k; for (const x of M.extra) { const c = at(M.atoms[x.j].p, s), hp = x.H(s), mp = x.M(s);
      H.atoms(g, [{ e: "C", p: c, a: 0 , hide: true }, { e: "H", p: hp }, { e: "C", p: mp, hl: "#f5c542", tag: "CH₃", r: 1.3 }], [[0, 1, 1], [0, 2, 1]], { k });
      const coef = M.hex ? 1 : (x.j === 0 ? 1 : -1), u = Math.max(0, Math.min(1, (s - 0.15) / 0.5)); if (u < 1) H.lobe(g, V.mul(c, k), x.lobe(s), coef, { L: 0.36, boost: 1.1, alpha: 0.5 * (1 - u * 0.6) }); }
  }; }
// ================================================================ Cope rearrangement
MX({
  id: "m_cope", ch: [30], title: "Cope rearrangement: [3,3] sigmatropic shift through a chair",
  what: "Hexa-1,5-diene rearranges on heating: the σ bond between C3 and C4 breaks while a new σ bond forms between C1 and C6, and both π bonds shift. The six carbons pass through a chair-shaped transition state.",
  look: ["Watch the six-membered chair: dashed bonds are breaking (C3–C4) and forming (C1–C6) at the same time.", "Six electrons move round a ring in one step: thermally allowed, suprafacial on both three-carbon pieces.", "The Claisen rearrangement is the same reaction with an O in place of C3 (allyl vinyl ether → γ,δ-unsaturated carbonyl)."],
  view: { yaw: 0.3, pitch: 0.35, zoom: 1.1 },
  build() {
    const ch = H.range(6, j => { const a = j * Math.PI / 3, z = (j % 2 ? -1 : 1) * 0.25; return [1.45 * Math.cos(a), 1.45 * Math.sin(a), z]; });
    // atom j = ring position j; reactant: C3–C4 (pos 2,3) bonded, C1–C6 (pos 0,5) apart -> product mirror
    const pull = (p, q, d) => add(p, V.mul(V.norm(sub(p, q)), d));
    const R0 = ch.map((p, j) => j === 0 ? pull(p, ch[5], 0.55) : j === 5 ? pull(p, ch[0], 0.55) : p);
    const R1 = ch.map((p, j) => j === 2 ? pull(p, ch[3], 0.55) : j === 3 ? pull(p, ch[2], 0.55) : p);
    const s0 = 0.15, s1 = 0.85;
    const atoms = ch.map((p, j) => ({ e: "C", p: kf([0, R0[j]], [s0, R0[j]], [0.5, p], [s1, R1[j]]), lab: String(j + 1) }));
    const o = (a, b) => kf([0, a], [s0, a], [0.5, (a + b) / 2], [s1, b]);
    const bonds = [[0, 1, o(2, 1)], [1, 2, o(1, 2)], [2, 3, o(1, 0)], [3, 4, o(1, 2)], [4, 5, o(2, 1)], [5, 0, o(0, 1)]];
    const nz = [0, 0, 1];
    const caps = [{ i: 0, nH: 2, nb: [[1, 1], [5, o(0, 1)]], n: nz }, { i: 1, nH: 1, nb: [[0, 1], [2, 1]], n: nz }, { i: 2, nH: 2, nb: [[1, 1], [3, o(1, 0)]], n: nz }, { i: 3, nH: 2, nb: [[4, 1], [2, o(1, 0)]], n: nz }, { i: 4, nH: 1, nb: [[3, 1], [5, 1]], n: nz }, { i: 5, nH: 2, nb: [[4, 1], [0, o(0, 1)]], n: nz }];
    return { atoms, bonds, caps,
      arrows: [{ from: [0, 1], to: [5, 0], w: [0.08, 0.5], n: [0, 0, 1] }, { from: [2, 3], to: [1, 2], w: [0.1, 0.5], n: [0, 0, 1] }, { from: [4, 5], to: [3, 4], w: [0.12, 0.5], n: [0, 0, -1] }],
      st: kf([0, "hexa-1,5-diene (labelled carbons)"], [0.3, "chair-like transition state"], [0.85, "new hexa-1,5-diene: C1–C6 bonded, C3–C4 broken"]),
      E: [[0, 0.4], [0.5, 0.85], [1, 0.4]], Em: [[0.5, "chair TS"]], dist: [[2, 3, "C3–C4"], [0, 5, "C1–C6"]] };
  }
});
// ================================================================ Electrophilic aromatic substitution
const benz = (r = 1.39) => H.range(6, j => [r * Math.cos(j * Math.PI / 3), r * Math.sin(j * Math.PI / 3), 0]);
MX({
  id: "m_eas", ch: [16], title: "Electrophilic aromatic substitution: bromination of benzene",
  what: "FeBr₃ polarises Br₂. The benzene π electrons attack the outer Br, giving a σ complex (arenium ion): one carbon turns sp³ and the ring loses its aromaticity for a while. Loss of H⁺ restores the aromatic ring.",
  look: ["In the σ complex the attacked carbon has both H and Br, bent out of the ring plane; the + charge is spread over the other five carbons.", "The slow step is the attack (aromaticity is lost); losing H⁺ is fast because it gets aromaticity back.", "Substitution, not addition: adding Br⁻ to the cation would destroy the aromatic ring for good."],
  view: { yaw: 0.6, pitch: 0.3, zoom: 0.95 },
  build() {
    const C = benz(), c1 = C[0], s1 = 0.4;
    const Hp = kf([0, [2.48, 0, 0]], [0.2, [2.48, 0, 0]], [s1, add(c1, dirv(1.09, 0.55, 0, -0.83))], [0.65, add(c1, dirv(1.09, 0.55, 0, -0.83))], [0.85, add(c1, dirv(2.6, 0.55, 0, -0.83))], [1, add(c1, dirv(2.8, 0.55, 0, -0.83))]);
    const Bra = kf([0, [2.0, 0, 3.6]], [0.18, [1.8, 0, 3.0]], [s1, add(c1, dirv(1.94, 0.55, 0, 0.83))], [0.65, add(c1, dirv(1.94, 0.55, 0, 0.83))], [0.88, [3.29, 0, 0]]);
    const Brb = kf([0, [2.3, 0, 5.85]], [0.18, [2.2, 0, 5.4]], [s1, [3.0, 0.6, 5.5]], [0.55, [4.2, 1.6, 2.0]], [0.75, add(c1, dirv(3.9, 0.55, 0, -0.83))], [0.85, add(c1, dirv(4.0, 0.55, 0, -0.83))], [1, add(c1, dirv(4.2, 0.55, 0, -0.83))]);
    // FeBr3 stays bonded to Br8 (about 2.4 Å) the whole way: it rides along on the far side of that Br, away from the ring
    const Fe = Brb.map(([s_, b]) => [s_, s_ <= s1 ? add(b, dirv(2.35, 0.25, 0.1, 1)) : add(b, dirv(2.35, ...V.norm(b)))]);
    const ring = (a, b, c) => kf([0, a], [0.18, a], [s1, b], [0.65, b], [0.88, c]);
    return {
      atoms: [...C.map((p, j) => ({ e: "C", p, q: j === 3 ? kf([0, ""], [0.38, "+"], [0.85, ""]) : "" })), { e: "H", p: Hp, hl: "#f5c542" }, { e: "Br", p: Bra, hl: "#fb923c", q: kf([0, ""], [0.15, "δ+"], [0.35, ""]) }, { e: "Br", p: Brb, q: kf([0, ""], [0.15, "δ−"], [0.86, ""]) }, { e: "X", p: Fe, tag: "FeBr₃", r: 2.0, hl: "#94a3b8", q: kf([0, ""], [0.38, "−"], [0.86, ""]) }],
      bonds: [[0, 1, ring(1.5, 1, 1.5)], [1, 2, ring(1.5, 1.5, 1.5)], [2, 3, ring(1.5, 1.5, 1.5)], [3, 4, ring(1.5, 1.5, 1.5)], [4, 5, ring(1.5, 1.5, 1.5)], [5, 0, ring(1.5, 1, 1.5)],
        [0, 6, kf([0, 1], [0.65, 1], [0.84, 0.05], [0.86, 0])], [0, 7, kf([0, 0], [0.18, 0.05], [0.38, 0.95], [0.4, 1])], [7, 8, kf([0, 1], [0.18, 0.9], [0.38, 0.05], [0.4, 0])], [8, 9, kf([0, 0.6], [0.3, 0.6], [0.4, 1], [0.86, 1], [0.9, 0])], [6, 8, kf([0, 0], [0.66, 0.05], [0.84, 0.95], [0.86, 1])]],
      caps: [1, 2, 3, 4, 5].map(j => ({ i: j, nH: 1, nb: [[(j + 5) % 6, 1], [(j + 1) % 6, 1]], n: [0, 0, 1] })),
      arrows: [{ from: [1, 2], to: [7], w: [0.05, 0.38], n: [0, 0, 1] }, { from: [7, 8], to: [8], w: [0.07, 0.38], n: [1, 0, 0] }, { from: [8], to: [6], w: [0.62, 0.84], n: [1, 0, 0] }, { from: [0, 6], to: [0, 1], w: [0.64, 0.84], n: [0, -1, 0] }],
      st: kf([0, "benzene + Br₂·FeBr₃"], [0.15, "step 1 (slow): π electrons attack Br"], [0.4, "σ complex: C1 is sp³, + spread over the ring"], [0.62, "step 2 (fast): FeBr₄⁻ takes H⁺"], [0.88, "bromobenzene + HBr + FeBr₃"]),
      E: [[0, 0.3], [0.28, 0.9], [0.48, 0.68], [0.72, 0.75], [1, 0.2]], Em: [[0.28, "TS1"], [0.48, "σ complex"], [1, "product"]]
    };
  }
});
// ================================================================ SNAr
MX({
  id: "m_snar", ch: [16], title: "Nucleophilic aromatic substitution (SNAr)",
  what: "Hydroxide adds to the ring carbon that carries Cl in 1-chloro-4-nitrobenzene, making a negatively charged Meisenheimer complex. Chloride then leaves and the aromatic ring is restored.",
  look: ["Addition first, elimination second: not SN1, not SN2.", "The nitro group para (or ortho) to the leaving group spreads the negative charge onto its oxygens; without such a group SNAr does not happen.", "In the intermediate the attacked carbon is sp³, with OH and Cl both bent out of the ring plane."],
  view: { yaw: 0.6, pitch: 0.3, zoom: 0.95 },
  build() {
    const C = benz(), c1 = C[0];
    const ring = (a, b, c) => kf([0, a], [0.15, a], [0.4, b], [0.6, b], [0.85, c]);
    return {
      atoms: [...C.map((p, j) => ({ e: "C", p })),
        { e: "Cl", p: kf([0, [3.1, 0, 0]], [0.15, [3.1, 0, 0]], [0.4, add(c1, dirv(1.77, 0.55, 0, -0.83))], [0.6, add(c1, dirv(1.8, 0.55, 0, -0.83))], [0.85, add(c1, dirv(3.6, 0.55, 0, -0.83))], [1, add(c1, dirv(4.6, 0.55, 0, -0.83))]), q: kf([0, ""], [0.8, "−"]) },
        { e: "O", p: kf([0, [2.3, 0, 4.2]], [0.15, [2.1, 0, 3.4]], [0.4, add(c1, dirv(1.43, 0.55, 0, 0.83))], [0.6, add(c1, dirv(1.43, 0.55, 0, 0.83))], [0.85, [2.75, 0, 0]]), q: kf([0, "−"], [0.38, ""]) },
        { e: "H", p: kf([0, [3.2, 0, 4.5]], [0.15, [3.0, 0, 3.7]], [0.4, add(c1, add(dirv(1.43, 0.55, 0, 0.83), [0.9, 0, 0.2]))], [0.6, add(c1, add(dirv(1.43, 0.55, 0, 0.83), [0.9, 0, 0.2]))], [0.85, [3.15, 0.88, 0]]) },
        { e: "N", p: [-2.86, 0, 0], q: "+" }, { e: "O", p: [-3.46, 1.06, 0], q: kf([0, ""], [0.38, "−"], [0.85, ""]) }, { e: "O", p: [-3.46, -1.06, 0], q: "−" }],
      bonds: [[0, 1, ring(1.5, 1, 1.5)], [1, 2, ring(1.5, 1.5, 1.5)], [2, 3, ring(1.5, 1.5, 1.5)], [3, 4, ring(1.5, 1.5, 1.5)], [4, 5, ring(1.5, 1.5, 1.5)], [5, 0, ring(1.5, 1, 1.5)],
        [0, 6, kf([0, 1], [0.6, 1], [0.8, 0.05], [0.85, 0])], [0, 7, kf([0, 0], [0.15, 0.05], [0.38, 0.95], [0.4, 1])], [7, 8, 1], [3, 9, 1], [9, 10, kf([0, 2], [0.15, 2], [0.4, 1.5], [0.6, 1.5], [0.85, 2])], [9, 11, 1]],
      caps: [1, 2, 4, 5].map(j => ({ i: j, nH: 1, nb: [[(j + 5) % 6, 1], [(j + 1) % 6, 1]], n: [0, 0, 1] })),
      arrows: [{ from: [7], to: [0], w: [0.05, 0.38], n: [1, 0, 0] }, { from: [0, 1], to: [1, 2], w: [0.08, 0.38], n: [0, 0, 1] }, { from: [0, 1], to: [6], w: [0.62, 0.82], n: [0, 0, -1] }, { from: [0, 6], to: [6], w: [0.62, 0.82], n: [1, 0, 0] }],
      st: kf([0, "1-chloro-4-nitrobenzene + OH⁻"], [0.15, "addition: OH⁻ bonds to C1"], [0.4, "Meisenheimer complex: − charge reaches the nitro O"], [0.6, "elimination: Cl⁻ leaves"], [0.86, "4-nitrophenol (as phenoxide in base)"]),
      E: [[0, 0.4], [0.27, 0.85], [0.5, 0.55], [0.72, 0.68], [1, 0.2]], Em: [[0.27, "TS1"], [0.5, "Meisenheimer"], [1, "product"]]
    };
  }
});
// ================================================================ Nucleophilic addition to C=O
MX({
  id: "m_nucadd", ch: [19], title: "Nucleophilic addition to a ketone",
  what: "A hydride ion (from NaBH₄) attacks the carbonyl carbon of propanone from above the plane at about 105° to the C=O. Carbon becomes tetrahedral, the π electrons go to oxygen, and acid then protonates the alkoxide.",
  look: ["The nucleophile approaches at about 105° to the C=O, not along it.", "Carbon goes from flat sp² to tetrahedral sp³: the two methyl groups and O bend away from the incoming H.", "Attack from the top face or the bottom face is equally likely, which matters when the two R groups are different (a racemic product)."],
  view: { yaw: 0.55, pitch: 0.25, zoom: 1.1 },
  build() {
    const a = 105 * D, dir = [Math.cos(a), 0, Math.sin(a)], s1 = 0.45;
    const sub3 = (x, y) => kf([0, [x, y, 0]], [0.15, [x, y, 0]], [s1, [x * 0.92, y * 0.95, -0.5]]);
    return {
      atoms: [
        { e: "C", p: [0, 0, 0], q: kf([0, "δ+"], [0.3, ""]) },
        { e: "O", p: kf([0, [1.21, 0, 0]], [0.15, [1.21, 0, 0]], [s1, [1.36, 0, -0.45]], [0.8, [1.36, 0, -0.45]]), q: kf([0, "δ−"], [0.35, "−"], [0.8, ""]) },
        { e: "C", p: sub3(-0.75, 1.27), tag: "CH₃", r: 1.35 }, { e: "C", p: sub3(-0.75, -1.27), tag: "CH₃", r: 1.35 },
        { e: "H", p: kf([0, V.mul(dir, 3.4)], [0.15, V.mul(dir, 2.6)], [s1, V.mul(dir, 1.09)]), hl: "#f5c542", q: kf([0, "−"], [0.3, ""]) },
        { e: "H", p: kf([0, [4.2, 0, -1.6]], [0.6, [3.2, 0, -1.2]], [0.82, [2.2, 0, -0.85]]), lab: kf([0, "H₃O⁺"], [0.8, ""]) }],
      bonds: [[0, 1, kf([0, 2], [0.15, 2], [s1, 1])], [0, 2, 1], [0, 3, 1], [0, 4, kf([0, 0], [0.15, 0.05], [0.42, 0.95], [s1, 1])], [1, 5, kf([0, 0], [0.62, 0.05], [0.8, 0.95], [0.82, 1])]],
      arrows: [{ from: [4], to: [0], w: [0.05, 0.42], n: [-1, 0, 0] }, { from: [0, 1], to: [1], w: [0.08, 0.42], n: [0, 0, 1] }, { from: [1], to: [5], w: [0.6, 0.8], n: [0, 0, -1] }],
      st: kf([0, "propanone + H⁻ (from NaBH₄)"], [0.15, "H⁻ attacks at ≈105° to C=O"], [0.45, "tetrahedral alkoxide"], [0.6, "acid work-up protonates O"], [0.82, "propan-2-ol"]),
      E: [[0, 0.5], [0.3, 0.75], [0.5, 0.35], [0.7, 0.45], [1, 0.1]], Em: [[0.3, "TS"], [0.5, "alkoxide"]], dist: [[0, 4, "C–H(new)"], [0, 1, "C–O"]]
    };
  }
});
// ================================================================ Nucleophilic acyl substitution
MX({
  id: "m_acyl", ch: [21], title: "Nucleophilic acyl substitution: the tetrahedral intermediate",
  what: "Methoxide adds to the C=O of ethanoyl chloride to give a tetrahedral intermediate. The C=O then re-forms and pushes out chloride, the best leaving group: methyl ethanoate is made.",
  look: ["Addition, then elimination: the carbonyl carbon goes sp² → sp³ → sp².", "The group that leaves is the weakest base: Cl⁻ here. That is why acid chlorides are the most reactive acid derivatives.", "Overall one group on the acyl carbon has been swapped for another; the C=O survives."],
  view: { yaw: 0.6, pitch: 0.25, zoom: 1.05 },
  build() {
    const a = 105 * D, dir = [Math.cos(a), 0, Math.sin(a)];
    return {
      atoms: [
        { e: "C", p: [0, 0, 0] },
        { e: "O", p: kf([0, [1.21, 0, 0]], [0.15, [1.21, 0, 0]], [0.4, [1.36, 0, -0.45]], [0.6, [1.36, 0, -0.45]], [0.85, [1.1, 0.1, -0.6]]), q: kf([0, ""], [0.32, "−"], [0.75, ""]) },
        { e: "C", p: kf([0, [-0.75, 1.27, 0]], [0.15, [-0.75, 1.27, 0]], [0.4, [-0.7, 1.2, -0.5]], [0.6, [-0.7, 1.2, -0.5]], [0.85, [-0.7, 1.25, -0.1]]), tag: "CH₃", r: 1.35 },
        { e: "Cl", p: kf([0, [-0.88, -1.5, 0]], [0.15, [-0.88, -1.5, 0]], [0.4, [-0.82, -1.45, -0.55]], [0.6, [-0.82, -1.45, -0.55]], [0.85, [-1.9, -3.2, -1.2]], [1, [-2.4, -4.0, -1.5]]), q: kf([0, ""], [0.75, "−"]) },
        { e: "O", p: kf([0, V.mul(dir, 3.5)], [0.15, V.mul(dir, 2.7)], [0.4, V.mul(dir, 1.43)], [0.6, V.mul(dir, 1.43)], [0.85, [-0.45, -0.55, 1.25]]), q: kf([0, "−"], [0.32, ""]) },
        { e: "C", p: kf([0, add(V.mul(dir, 3.5), [-0.6, 0, 1.1])], [0.15, add(V.mul(dir, 2.7), [-0.6, 0, 1.1])], [0.4, add(V.mul(dir, 1.43), [-0.6, 0, 1.1])], [0.6, add(V.mul(dir, 1.43), [-0.6, 0, 1.1])], [0.85, [-1.1, -0.8, 2.4]]), tag: "CH₃", r: 1.35 }],
      bonds: [[0, 1, kf([0, 2], [0.15, 2], [0.4, 1], [0.62, 1], [0.85, 2])], [0, 2, 1], [0, 3, kf([0, 1], [0.62, 1], [0.82, 0.05], [0.85, 0])], [0, 4, kf([0, 0], [0.15, 0.05], [0.38, 0.95], [0.4, 1])], [4, 5, 1]],
      arrows: [{ from: [4], to: [0], w: [0.05, 0.38], n: [1, 0, 0] }, { from: [0, 1], to: [1], w: [0.08, 0.38], n: [0, 0, 1] }, { from: [1], to: [0, 1], w: [0.6, 0.82], n: [0, 1, 0] }, { from: [0, 3], to: [3], w: [0.62, 0.82], n: [1, 0, 0] }],
      st: kf([0, "ethanoyl chloride + CH₃O⁻"], [0.15, "addition"], [0.4, "tetrahedral intermediate (sp³)"], [0.6, "elimination: C=O re-forms, Cl⁻ leaves"], [0.86, "methyl ethanoate + Cl⁻"]),
      E: [[0, 0.5], [0.27, 0.75], [0.5, 0.55], [0.72, 0.7], [1, 0.15]], Em: [[0.5, "tetrahedral"]]
    };
  }
});
// ================================================================ Enolate / enol formation
MX({
  id: "m_enol", ch: [22], title: "Enolate and enol formation",
  what: "An α hydrogen of a ketone is acidic because the C–H bond can line up with the C=O π system. Base removes it to give an enolate; acid catalysis gives the enol (keto–enol tautomerism).",
  opts: [{ k: "c", l: "Conditions", opts: [["base", "base (enolate)"], ["acid", "acid (enol)"]], v: "base" }],
  look: ["The α C–H that breaks (gold) is perpendicular to the plane of the C=O group, parallel to its π orbitals.", "The α carbon goes from sp³ to sp²: the CH₂ flattens into the plane, making a C=C conjugated with O.", "In base the negative charge is shared between the α carbon and O (the enolate). In acid, O is protonated first, then water removes the α H, giving the neutral enol."],
  view: { yaw: 0.35, pitch: 0.4, zoom: 1.1 },
  build(P) {
    const acid = P.c === "acid";
    const C2 = [0, 0, 0], O = [0, 1.21, 0], Me = [1.3, -0.75, 0], C1 = [-1.3, -0.75, 0], Hd = V.norm([-0.33, -0.2, 0.92]);
    const Ha0 = add(C1, V.mul(Hd, 1.09)), base0 = add(C1, V.mul(Hd, 4.4)), base1 = add(C1, V.mul(Hd, 3.0)), baseEnd = add(C1, V.mul(Hd, 3.7));
    const t0 = acid ? 0.45 : 0.1, t1 = acid ? 0.85 : 0.55;
    const atoms = [
      { e: "C", p: C2 }, { e: "O", p: O, q: acid ? kf([0, ""], [0.3, "+"], [t1 - 0.05, ""]) : kf([0, ""], [t1 - 0.1, "−"]) },
      { e: "C", p: Me, tag: "CH₃", r: 1.35 }, { e: "C", p: C1, lab: "Cα" },
      { e: "H", p: kf([0, Ha0], [t0, Ha0], [t1, add(C1, V.mul(Hd, 2.7))], [1, add(C1, V.mul(Hd, 2.75))]), hl: "#f5c542" },
      { e: "O", p: kf([0, base0], [t0, base1], [t1, baseEnd], [1, add(baseEnd, V.mul(Hd, 0.1))]), q: acid ? kf([0, ""], [t1 - 0.05, "+"]) : kf([0, "−"], [t1 - 0.1, ""]), lab: acid ? "H₂O" : "OH⁻" }];
    const bonds = [[0, 1, kf([0, 2], [t0, 2], [t1, 1])], [0, 2, 1], [0, 3, kf([0, 1], [t0, 1], [t1, 2])], [3, 4, kf([0, 1], [t0, 0.95], [t1 - 0.05, 0.05], [t1, 0])], [4, 5, kf([0, 0], [t0, 0.05], [t1 - 0.05, 0.95], [t1, 1])]];
    const caps = [{ i: 3, nH: 2, nb: [[0, 1], [4, kf([0, 1], [t0, 1], [t1, 0])]], n: [0, 0, 1] }];
    const arrows = [{ from: [5], to: [4], w: [t0 - 0.05, t1 - 0.05], n: [1, 0, 0] }, { from: [3, 4], to: [0, 3], w: [t0, t1 - 0.05], n: [0, 0, 1] }];
    if (!acid) arrows.push({ from: [0, 1], to: [1], w: [t0 + 0.02, t1 - 0.05], n: [1, 0, 0] });
    if (acid) { atoms.push({ e: "H", p: kf([0, [0, 3.6, 0.8]], [0.1, [0, 3.0, 0.5]], [0.3, [0.4, 2.1, 0.2]]), lab: kf([0, "H₃O⁺"], [0.28, ""]) }); bonds.push([1, 6, kf([0, 0], [0.1, 0.05], [0.28, 0.95], [0.3, 1])]); arrows.push({ from: [1], to: [6], w: [0.05, 0.28], n: [1, 0, 0] }, { from: [0, 1], to: [1], w: [t0 + 0.02, t1 - 0.05], n: [1, 0, 0] }); }
    return { atoms, bonds, caps, arrows,
      st: acid ? kf([0, "propanone + H₃O⁺"], [0.1, "O is protonated"], [0.32, "protonated ketone"], [0.45, "water removes the α H"], [0.86, "enol (prop-1-en-2-ol)"]) : kf([0, "propanone + OH⁻"], [0.1, "base removes the α H"], [0.56, "enolate ion: − on C and O"]),
      E: acid ? [[0, 0.3], [0.2, 0.5], [0.35, 0.4], [0.65, 0.75], [1, 0.45]] : [[0, 0.3], [0.33, 0.75], [1, 0.5]], Em: [] };
  }
});
// ================================================================ Epoxide ring opening (SN2)
MX({
  id: "m_epopen", ch: [18], title: "Epoxide ring opening by a nucleophile",
  what: "The strained three-membered ring makes epoxides reactive. In base, methoxide attacks a ring carbon from the back (SN2), the C–O bond breaks and the ring springs open.",
  look: ["Backside attack: the nucleophile comes in opposite the ring O, and that carbon is inverted.", "In base the less hindered carbon is attacked.", "Ring strain (about 105 kJ mol⁻¹ for a three-membered ring) is what makes this ether, unlike ordinary ethers, react with nucleophiles."],
  view: { yaw: 0.4, pitch: 0.35, zoom: 1.05 },
  build() {
    const s1 = 0.55;
    return {
      atoms: [
        { e: "C", p: kf([0, [-0.73, 0, 0]], [0.15, [-0.73, 0, 0]], [s1, [-0.77, 0, 0]]) }, { e: "C", p: kf([0, [0.73, 0, 0]], [0.15, [0.73, 0, 0]], [s1, [0.77, -0.05, -0.1]]) },
        { e: "O", p: kf([0, [0, 0, 1.2]], [0.15, [0, 0, 1.25]], [s1, [-1.35, 0, 1.35]]), q: kf([0, ""], [0.42, "−"]) },
        { e: "O", p: kf([0, [4.3, 0, -1.6]], [0.15, [3.3, 0, -1.25]], [s1, add([0.77, -0.05, -0.1], dirv(1.43, 0.7, 0, -0.7))]), q: kf([0, "−"], [0.42, ""]) },
        { e: "C", p: kf([0, [5.3, 0, -1.0]], [0.15, [4.3, 0, -0.65]], [s1, add(add([0.77, -0.05, -0.1], dirv(1.43, 0.7, 0, -0.7)), [1.0, 0, 0.6])]), tag: "CH₃", r: 1.35 }],
      bonds: [[0, 1, 1], [0, 2, 1], [1, 2, kf([0, 1], [0.15, 0.95], [0.5, 0.05], [s1, 0])], [1, 3, kf([0, 0], [0.15, 0.05], [0.5, 0.95], [s1, 1])], [3, 4, 1]],
      caps: [{ i: 0, nH: 2, nb: [[1, 1], [2, 1]], n: [0, 1, 0] }, { i: 1, nH: 2, nb: [[0, 1], [2, kf([0, 1], [0.15, 1], [s1, 0])], [3, kf([0, 0], [0.15, 0], [s1, 1])]], n: [0, 1, 0] }],
      arrows: [{ from: [3], to: [1], w: [0.05, 0.48], n: [0, 0, -1] }, { from: [1, 2], to: [2], w: [0.08, 0.48], n: [1, 0, 1] }],
      st: kf([0, "oxirane (ethylene oxide) + CH₃O⁻"], [0.15, "backside attack opens the ring"], [0.55, "2-methoxyethoxide (then protonated by the solvent)"]),
      E: [[0, 0.55], [0.35, 0.85], [1, 0.2]], Em: [[0.35, "TS"]]
    };
  }
});
// ================================================================ Wittig
MX({
  id: "m_wittig", ch: [19], title: "Wittig reaction: the oxaphosphetane",
  what: "A phosphorus ylide adds to the C=O of propanone to give a four-membered oxaphosphetane ring, which falls apart into the alkene and triphenylphosphine oxide.",
  look: ["The four-membered ring (C, C, O, P) forms and then breaks the other way.", "The very strong P=O bond made at the end drives the reaction.", "The C=C ends up exactly where the C=O was: no mixtures of alkene positions."],
  view: { yaw: 0.35, pitch: 0.35, zoom: 1.05 },
  build() {
    const s0 = 0.15, s1 = 0.45, s2 = 0.6, s3 = 0.9;
    const Cc = kf([0, [0.7, 0, 1.8]], [s0, [0.7, 0, 1.5]], [s1, [0.75, 0, 0.78]], [s2, [0.75, 0, 0.78]], [s3, [0.67, 0, 0.67]]);
    const O = kf([0, [0.7, 0, 3.0]], [s0, [0.7, 0, 2.7]], [s1, [0.75, 0, 2.25]], [s2, [0.75, 0, 2.25]], [s3, [1.2, 0, 3.6]], [1, [1.4, 0, 4.1]]);
    const C = kf([0, [-0.7, 0, -0.2]], [s0, [-0.7, 0, 0]], [s1, [-0.75, 0, 0.78]], [s2, [-0.75, 0, 0.78]], [s3, [-0.67, 0, 0.67]]);
    const Pp = kf([0, [-0.7, 0, -1.9]], [s0, [-0.7, 0, -1.7]], [s1, [-0.75, 0, 2.6]].map((x, i) => i ? [-0.75, 0, -1.0] : x), [s2, [-0.75, 0, -1.0]], [s3, [-0.5, 0, -2.3]], [1, [-0.4, 0, -2.6]]);
    return {
      atoms: [
        { e: "C", p: Cc, q: kf([0, "δ+"], [0.35, ""]) }, { e: "O", p: kf([0, [0.7, 0, 3.0]], [s0, [0.7, 0, 2.75]], [s1, [0.7, 0, 0.78 + 1.43]].map((x, i) => i ? [0.95, 0, 2.0] : x), [s2, [0.95, 0, 2.0]], [s3, [-0.2, 0, 3.0]], [1, [-0.2, 0, 3.4]]), q: kf([0, "δ−"], [0.35, ""]) },
        { e: "C", p: C, q: kf([0, "−"], [0.35, ""]) }, { e: "P", p: Pp, q: kf([0, "+"], [0.35, ""]) },
        { e: "C", p: kf([0, add([0.7, 0, 1.8], [0.9, 1.0, 0])], [s0, add([0.7, 0, 1.5], [0.9, 1.0, 0])], [s1, add([0.75, 0, 0.78], [0.9, 1.0, -0.3])], [s3, add([0.67, 0, 0.67], [0.75, 1.1, 0])]), tag: "CH₃", r: 1.35 },
        { e: "C", p: kf([0, add([0.7, 0, 1.8], [0.9, -1.0, 0])], [s0, add([0.7, 0, 1.5], [0.9, -1.0, 0])], [s1, add([0.75, 0, 0.78], [0.9, -1.0, -0.3])], [s3, add([0.67, 0, 0.67], [0.75, -1.1, 0])]), tag: "CH₃", r: 1.35 }],
      bonds: [], post: true
    };
  }
});
// The Wittig geometry above is easier to define with explicit P and O tracks; replace it with a cleaner build.
MECH[MECH.length - 1].o.build = () => {
  const s0 = 0.15, s1 = 0.45, s2 = 0.6, s3 = 0.9;
  const T = (a, b, c, d, e) => kf([0, a], [s0, b], [s1, c], [s2, c], [s3, d], [1, e]);
  const Cc = T([0.72, 0, 1.9], [0.72, 0, 1.6], [0.78, 0, 0.78], [0.67, 0, 0.67], [0.67, 0, 0.67]);
  const Cy = T([-0.72, 0, -0.1], [-0.72, 0, 0.0], [-0.78, 0, 0.78], [-0.67, 0, 0.67], [-0.67, 0, 0.67]);
  const O = T([0.72, 0, 3.1], [0.72, 0, 2.8], [0.78, 0, 2.2], [-0.4, 0, 3.6], [-0.4, 0, 4.0]);
  const Pp = T([-0.72, 0, 1.68], [-0.72, 0, 1.75], [-0.78, 0, 2.55], [-1.6, 0, 3.9], [-1.7, 0, 4.4]);
  const ph = (dx, dy, dz) => kf([0, add([-0.72, 0, 1.68], [dx, dy, dz])], [s0, add([-0.72, 0, 1.75], [dx, dy, dz])], [s1, add([-0.78, 0, 2.55], [dx, dy, dz])], [s2, add([-0.78, 0, 2.55], [dx, dy, dz])], [s3, add([-1.6, 0, 3.9], [dx, dy, dz])], [1, add([-1.7, 0, 4.4], [dx, dy, dz])]);
  const me = (y) => T(add([0.72, 0, 1.9], [0.85, y, 0.5]), add([0.72, 0, 1.6], [0.85, y, 0.45]), add([0.78, 0, 0.78], [0.9, y, -0.2]), add([0.67, 0, 0.67], [0.75, y * 1.05, -0.3]), add([0.67, 0, 0.67], [0.75, y * 1.05, -0.3]));
  return {
    atoms: [{ e: "C", p: Cc, q: kf([0, "δ+"], [0.3, ""]) }, { e: "O", p: O, q: kf([0, "δ−"], [0.3, ""]) }, { e: "C", p: Cy, q: kf([0, "−"], [0.3, ""]) }, { e: "P", p: Pp, q: kf([0, "+"], [0.3, ""]) },
      { e: "C", p: me(1.1), tag: "CH₃", r: 1.35 }, { e: "C", p: me(-1.1), tag: "CH₃", r: 1.35 },
      { e: "C", p: ph(-1.2, 1.2, 0.3), tag: "Ph", r: 1.5, hl: "#64748b" }, { e: "C", p: ph(-1.2, -1.2, 0.3), tag: "Ph", r: 1.5, hl: "#64748b" }, { e: "C", p: ph(-0.6, 0, 1.6), tag: "Ph", r: 1.5, hl: "#64748b" }],
    bonds: [[0, 1, kf([0, 2], [s0, 2], [s1, 1], [s2, 1], [s3, 0])], [2, 3, kf([0, 1], [s3 - 0.1, 1], [s3, 0])], [0, 2, kf([0, 0], [s0, 0.05], [s1, 1], [s2, 1], [s3, 2])], [1, 3, kf([0, 0], [s0, 0.05], [s1, 1], [s2, 1], [s3, 2])], [0, 4, 1], [0, 5, 1], [3, 6, 1], [3, 7, 1], [3, 8, 1]],
    caps: [{ i: 2, nH: 2, nb: [[3, kf([0, 1], [s2, 1], [s3, 0])], [0, kf([0, 0], [s0, 0], [s1, 1])]], n: [0, 1, 0] }],
    arrows: [{ from: [2], to: [0], w: [0.05, 0.4], n: [1, 0, -0.3] }, { from: [0, 1], to: [1, 3], w: [0.08, 0.4], n: [0, 1, 0] }, { from: [0, 1], to: [0, 2], w: [0.58, 0.86], n: [1, 0, 0] }, { from: [2, 3], to: [0, 2], w: [0.6, 0.86], n: [-1, 0, 0] }],
    st: kf([0, "Ph₃P=CH₂ (ylide) + propanone"], [s0, "ylide carbon attacks C=O; O bonds to P"], [s1, "oxaphosphetane (four-membered ring)"], [s2, "ring breaks the other way"], [s3, "2-methylpropene + Ph₃P=O"]),
    E: [[0, 0.5], [0.3, 0.7], [0.52, 0.45], [0.75, 0.62], [1, 0.1]], Em: [[0.52, "ring"]]
  };
};
// ================================================================ E2 in a cyclohexane: trans-diaxial
MX({
  id: "m_e2ring", ch: [11], title: "E2 in a cyclohexane ring: trans-diaxial",
  what: "In a chair cyclohexane, E2 needs the H and the leaving group both axial on neighbouring carbons (trans-diaxial). Only then are they anti-periplanar.",
  look: ["Br is axial (pointing down) on C1. The gold H on C2 is axial pointing up: exactly anti to Br.", "An equatorial Br is not anti to any ring H, so that chair cannot do E2; the ring must flip first.", "This explains why some cyclohexyl halides give the less substituted (non-Zaitsev) alkene: only the trans-diaxial H can be removed."],
  view: { yaw: 0.3, pitch: 0.15, zoom: 1.25 },
  build() {
    const ch = H.range(6, j => { const a = j * Math.PI / 3; return [1.452 * Math.cos(a), 1.452 * Math.sin(a), (j % 2 ? -1 : 1) * 0.257]; });
    const ax = j => [0, 0, j % 2 ? -1 : 1];
    // C1 = ring 1 (z down), C2 = ring 0 (z up): Br axial down on C1, H axial up on C2
    const c1 = ch[1], c2 = ch[0], s0 = 0.15, s1 = 0.6;
    const half = V.lerp(c1, c2, 0.5), flat = (p, w) => V.lerp(p, [p[0], p[1], half[2]], w);
    const atoms = ch.map((p, j) => ({ e: "C", p: j <= 1 ? kf([0, p], [s0, p], [s1, flat(p, 0.6)]) : p, lab: j === 1 ? "C1" : j === 0 ? "C2" : "" }));
    atoms.push({ e: "Br", p: kf([0, add(c1, [0, 0, -1.94])], [s0, add(c1, [0, 0, -2.1])], [s1, add(c1, [0, 0, -4.4])]), q: kf([0, ""], [0.3, "δ−"], [0.55, "−"]) });
    atoms.push({ e: "H", p: kf([0, add(c2, [0, 0, 1.09])], [s0, add(c2, [0, 0, 1.3])], [s1, add(c2, [0, 0, 2.6])], [1, add(c2, [0, 0, 2.7])]), hl: "#f5c542" });
    const oP = d => kf([0, add(c2, add([0, 0, 4.6], d))], [s0, add(c2, add([0, 0, 2.6], d))], [s1, add(c2, add([0, 0, 3.56], d))], [1, add(c2, add([0, 0, 3.66], d))]);
    atoms.push({ e: "O", p: oP([0, 0, 0]), q: kf([0, "−"], [0.55, ""]) });
    atoms.push({ e: "H", p: oP([0.9, 0, 0.36]) });
    const bonds = H.range(6, j => [j, (j + 1) % 6, j === 0 ? kf([0, 1], [s0, 1], [s1, 2]) : 1]);
    bonds.push([1, 6, kf([0, 1], [s0, 0.9], [s1 - 0.05, 0.05], [s1, 0])], [0, 7, kf([0, 1], [s0, 0.9], [s1 - 0.05, 0.05], [s1, 0])], [7, 8, kf([0, 0], [s0, 0.1], [s1, 1])], [8, 9, 1]);
    const nz = [0, 0, 1];
    const caps = [{ i: 1, nH: 1, nb: [[0, 1], [2, 1], [6, kf([0, 1], [s0, 1], [s1, 0])]], n: nz }, { i: 0, nH: 1, nb: [[1, 1], [5, 1], [7, kf([0, 1], [s0, 1], [s1, 0])]], n: nz },
      ...[2, 3, 4, 5].map(j => ({ i: j, nH: 2, nb: [[(j + 5) % 6, 1], [(j + 1) % 6, 1]], n: nz }))];
    return { atoms, bonds, caps,
      arrows: [{ from: [8], to: [7], w: [0.05, 0.45], n: [1, 0, 0] }, { from: [0, 7], to: [0, 1], w: [0.08, 0.45], n: [1, 0, 0] }, { from: [1, 6], to: [6], w: [0.1, 0.45], n: [1, 0, 0] }],
      st: kf([0, "bromocyclohexane, Br axial: H on C2 trans-diaxial"], [0.2, "E2: H and Br leave anti"], [0.6, "cyclohexene"]),
      E: [[0, 0.3], [0.38, 0.85], [1, 0.15]], Em: [[0.38, "TS"]] };
  }
});
// ================================================================ transition-state gallery (Polymers & TS tab)
R({
  id: "ts_gallery", cat: "poly", ch: [7, 11, 14, 30], title: "Transition-state gallery",
  what: "Transition states cannot be isolated: they last about one molecular vibration. Here are the shapes of some important ones, rocking gently either side of the top of the energy barrier.",
  params: [{ k: "m", l: "Transition state", opts: [["m_sn2", "SN2"], ["m_e2", "E2"], ["m_hb", "hydroboration"], ["m_da", "Diels–Alder"], ["m_cope", "Cope (chair)"], ["m_epox", "epoxidation"]], v: "m_sn2" }, { k: "arrows", l: "Show curly arrows", bool: true, v: false }],
  look: ["Dashed lines are partial bonds: part made, part broken.", "SN2: carbon with five partial bonds, the other three groups flat.", "E2: H, C, C and Br in one plane (anti-periplanar).", "Diels–Alder and Cope: six atoms in a ring, six electrons moving together: aromatic-like, thermally allowed transition states."],
  view: { yaw: 0.5, pitch: 0.3, zoom: 1.1 },
  draw(g, P, t, S) { const m = MECH.find(x => x.o.id === P.m); if (!m) return; const M = m.get({}); const ts = { m_sn2: 0.5, m_e2: 0.4, m_hb: 0.42, m_da: 0.48, m_cope: 0.5, m_epox: 0.42 }[P.m]; play(g, M, ts + Math.sin(t * 2) * 0.04, S, P); },
  read(P, t, S) { return `<span><b>${S.stage}</b></span>${(S.d || []).map(([l, d]) => `<span>${l} <b>${d.toFixed(2)} Å</b></span>`).join("")}`; }
});


// ================================================================ website additions: more mechanisms (OCR A level)
{
// ---------------------------------------------------------------- nitration / Friedel–Crafts acylation of benzene
const EAS2 = {
  no2: { E: "N", a: "O", b: "O", ab: [2, 2], pb: [1.5, 1.5], ta: "", tb: "", base: "HSO₄⁻", by: "H₂SO₄", name: "nitrobenzene", eName: "NO₂⁺",
    gen: "HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻ (made first)", el: 1.47, sl: 1.15, pl: 1.22 },
  acyl: { E: "C", a: "O", b: "C", ab: [3, 1], pb: [2, 1], ta: "", tb: "CH₃", base: "AlCl₄⁻", by: "HCl + AlCl₃", name: "phenylethanone", eName: "CH₃CO⁺",
    gen: "CH₃COCl + AlCl₃ → CH₃CO⁺ + AlCl₄⁻ (made first)", el: 1.49, sl: 1.12, pl: 1.22 }
};
MX({
  id: "m_nitr", ch: [16], title: "Nitration and Friedel–Crafts acylation of benzene",
  what: "A strong electrophile (the nitronium ion NO₂⁺, or the acylium ion CH₃CO⁺) is attacked by the π electrons of benzene. The σ complex that forms loses H⁺ to the base, and the aromatic ring comes back.",
  opts: [{ k: "e", l: "Electrophile", opts: [["no2", "NO₂⁺ (nitration)"], ["acyl", "CH₃CO⁺ (acylation)"]], v: "no2" }],
  look: ["The electrophile is linear (O=N⁺=O, or CH₃–C≡O⁺) and becomes trigonal planar once it bonds to the ring.", "Step 1 (slow) breaks the aromatic ring; step 2 (fast) restores it by losing H⁺.", "The catalyst is regenerated: H₂SO₄ for nitration, AlCl₃ for acylation.", "Nitration at 50 °C gives mostly mononitrobenzene; above that, more NO₂ groups go on."],
  eq: ["\\text{C}_6\\text{H}_6 + \\text{HNO}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{NO}_2 + \\text{H}_2\\text{O}", "\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{COCl} \\rightarrow \\text{C}_6\\text{H}_5\\text{COCH}_3 + \\text{HCl}"],
  view: { yaw: 0.6, pitch: 0.3, zoom: 0.95 },
  build(P) {
    const X = EAS2[P.e] || EAS2.no2, C = benz(), c1 = C[0], s1 = 0.4, y = [0, 1, 0];
    const dS = V.norm([0.55, 0, 0.83]), dP = [1, 0, 0];
    const Ep0 = [2.0, 0, 3.8], Ep1 = [1.8, 0, 3.1], EpS = add(c1, V.mul(dS, X.el)), EpP = add(c1, V.mul(dP, X.el));
    const tri = (E, d, sg, len) => add(E, V.mul(V.norm(add(V.mul(d, Math.cos(62 * D)), V.mul(y, sg * Math.sin(62 * D)))), len));
    const Ek = kf([0, Ep0], [0.18, Ep1], [s1, EpS], [0.65, EpS], [0.88, EpP]);
    const sub = sg => kf([0, add(Ep0, [0, sg * X.sl, 0])], [0.18, add(Ep1, [0, sg * X.sl, 0])], [s1, tri(EpS, dS, sg, X.pl)], [0.65, tri(EpS, dS, sg, X.pl)], [0.88, tri(EpP, dP, sg, X.pl)]);
    const Hp = kf([0, [2.48, 0, 0]], [0.2, [2.48, 0, 0]], [s1, add(c1, dirv(1.09, 0.55, 0, -0.83))], [0.65, add(c1, dirv(1.09, 0.55, 0, -0.83))], [0.85, add(c1, dirv(2.6, 0.55, 0, -0.83))], [1, add(c1, dirv(2.8, 0.55, 0, -0.83))]);
    const Bs = kf([0, [5.2, 1.8, -3.2]], [0.5, [4.6, 1.4, -2.8]], [0.75, add(c1, dirv(3.7, 0.55, 0, -0.83))], [0.85, add(c1, dirv(3.8, 0.55, 0, -0.83))], [1, add(c1, dirv(4.0, 0.55, 0, -0.83))]);
    const ring = (a, b, c) => kf([0, a], [0.18, a], [s1, b], [0.65, b], [0.88, c]);
    return {
      atoms: [...C.map((p, j) => ({ e: "C", p, q: j === 3 ? kf([0, ""], [0.38, "+"], [0.85, ""]) : "" })),
        { e: "H", p: Hp, hl: "#f5c542" },
        { e: X.E, p: Ek, hl: "#f5c542", q: kf([0, "+"], [0.35, ""]) },
        { e: X.a, p: sub(1), tag: X.ta || undefined }, { e: X.b, p: sub(-1), tag: X.tb || undefined, r: X.tb ? 1.35 : undefined },
        { e: "X", p: Bs, tag: X.base, r: 2.0, hl: "#94a3b8" }],
      bonds: [[0, 1, ring(1.5, 1, 1.5)], [1, 2, ring(1.5, 1.5, 1.5)], [2, 3, ring(1.5, 1.5, 1.5)], [3, 4, ring(1.5, 1.5, 1.5)], [4, 5, ring(1.5, 1.5, 1.5)], [5, 0, ring(1.5, 1, 1.5)],
        [0, 6, kf([0, 1], [0.65, 1], [0.84, 0.05], [0.86, 0])], [0, 7, kf([0, 0], [0.18, 0.05], [0.38, 0.95], [0.4, 1])],
        [7, 8, kf([0, X.ab[0]], [0.2, X.ab[0]], [0.4, X.pb[0]])], [7, 9, kf([0, X.ab[1]], [0.2, X.ab[1]], [0.4, X.pb[1]])],
        [6, 10, kf([0, 0], [0.66, 0.05], [0.84, 0.95], [0.86, 1])]],
      caps: [1, 2, 3, 4, 5].map(j => ({ i: j, nH: 1, nb: [[(j + 5) % 6, 1], [(j + 1) % 6, 1]], n: [0, 0, 1] })),
      arrows: [{ from: [1, 2], to: [7], w: [0.05, 0.38], n: [0, 0, 1] }, { from: [7, 8], to: [8], w: [0.07, 0.38], n: [1, 0, 0] }, { from: [10], to: [6], w: [0.6, 0.84], n: [1, 0, 0] }, { from: [0, 6], to: [0, 1], w: [0.64, 0.84], n: [0, -1, 0] }],
      st: kf([0, X.gen], [0.15, "step 1 (slow): π electrons attack " + X.eName], [0.4, "σ complex: C1 is sp³, + spread over the ring"], [0.62, "step 2 (fast): " + X.base + " takes H⁺"], [0.88, X.name + " + " + X.by + " (catalyst back)"]),
      E: [[0, 0.3], [0.28, 0.9], [0.48, 0.68], [0.72, 0.75], [1, 0.2]], Em: [[0.28, "TS1"], [0.48, "σ complex"], [1, "product"]], dist: [[0, 7, "C–" + X.E + " (new)"]]
    };
  }
});

// ---------------------------------------------------------------- HCN addition to ethanal (racemic cyanohydrin)
const rsOf = (c, p) => { const v = p.map(q => sub(q, c)); return V.dot(V.cross(v[0], v[1]), v[2]) < 0 ? "R" : "S"; };
MX({
  id: "m_hcn", ch: [19], title: "Nucleophilic addition of HCN to ethanal",
  what: "Cyanide ions (from KCN with a little acid) attack the δ+ carbonyl carbon of ethanal. The alkoxide that forms takes H⁺ from HCN, giving 2-hydroxypropanenitrile and a fresh CN⁻. The carbonyl is flat, so CN⁻ attacks either face equally: a racemic mixture forms.",
  opts: [{ k: "face", l: "CN⁻ attacks from", opts: [["top", "the top face"], ["bottom", "the bottom face"]], v: "top" }],
  look: ["CN⁻ approaches at about 105° to the C=O, from above or below the flat carbonyl group.", "Top-face and bottom-face attack give mirror-image products: (R) and (S). Each is equally likely, so the product is racemic (optically inactive).", "The chain grows by one carbon: a useful step in synthesis. The nitrile can then be hydrolysed to a carboxylic acid.", "HCN is too weakly acidic to supply much CN⁻ on its own, which is why KCN and dilute H₂SO₄ are used."],
  eq: ["\\text{CH}_3\\text{CHO} + \\text{HCN} \\rightarrow \\text{CH}_3\\text{CH(OH)CN}"],
  view: { yaw: 0.55, pitch: 0.25, zoom: 1.0 },
  build(P) {
    const sg = P.face === "bottom" ? -1 : 1, a = 105 * D, dir = [Math.cos(a), 0, sg * Math.sin(a)], s1 = 0.45;
    const sub3 = (x, y) => kf([0, [x, y, 0]], [0.15, [x, y, 0]], [s1, [x * 0.92, y * 0.95, -0.5 * sg]]);
    const O1 = [1.36, 0, -0.45 * sg], Hf = [2.3, 0, -0.95 * sg];
    const fin = { C: [0, 0, 0], O: O1, CN: V.mul(dir, 1.47), Me: [-0.75 * 0.92, 1.27 * 0.95, -0.5 * sg], H: [-0.75 * 0.92, -1.27 * 0.95, -0.5 * sg] };
    const cfg = rsOf(fin.C, [fin.O, fin.CN, fin.Me]);
    return {
      atoms: [
        { e: "C", p: [0, 0, 0], q: kf([0, "δ+"], [0.3, ""]), lab: kf([0, ""], [0.85, "(" + cfg + ")"]) },
        { e: "O", p: kf([0, [1.21, 0, 0]], [0.15, [1.21, 0, 0]], [s1, O1]), q: kf([0, "δ−"], [0.35, "−"], [0.8, ""]) },
        { e: "C", p: sub3(-0.75, 1.27), tag: "CH₃", r: 1.35 }, { e: "H", p: sub3(-0.75, -1.27) },
        { e: "C", p: kf([0, V.mul(dir, 3.6)], [0.15, V.mul(dir, 2.8)], [s1, V.mul(dir, 1.47)]), hl: "#f5c542", q: kf([0, "−"], [0.3, ""]) },
        { e: "N", p: kf([0, V.mul(dir, 4.76)], [0.15, V.mul(dir, 3.96)], [s1, V.mul(dir, 2.63)]) },
        { e: "H", p: kf([0, [4.4, 0, -1.9 * sg]], [0.55, [3.5, 0, -1.5 * sg]], [0.8, Hf]), hl: "#fb923c" },
        { e: "C", p: kf([0, [5.45, 0, -2.3 * sg]], [0.55, [4.55, 0, -1.9 * sg]], [0.8, [3.4, 0, -1.4 * sg]], [1, [4.6, 0, -1.9 * sg]]), q: kf([0, ""], [0.8, "−"]) },
        { e: "N", p: kf([0, [6.53, 0, -2.72 * sg]], [0.55, [5.63, 0, -2.32 * sg]], [0.8, [4.48, 0, -1.82 * sg]], [1, [5.68, 0, -2.32 * sg]]) }],
      bonds: [[0, 1, kf([0, 2], [0.15, 2], [s1, 1])], [0, 2, 1], [0, 3, 1], [0, 4, kf([0, 0], [0.15, 0.05], [0.42, 0.95], [s1, 1])], [4, 5, 3],
        [1, 6, kf([0, 0], [0.62, 0.05], [0.8, 0.95], [0.82, 1])], [6, 7, kf([0, 1], [0.6, 0.95], [0.78, 0.05], [0.8, 0])], [7, 8, 3]],
      arrows: [{ from: [4], to: [0], w: [0.05, 0.42], n: [-1, 0, 0] }, { from: [0, 1], to: [1], w: [0.08, 0.42], n: [0, 0, sg] }, { from: [1], to: [6], w: [0.58, 0.78], n: [0, 0, -sg] }, { from: [6, 7], to: [7], w: [0.6, 0.78], n: [0, 1, 0] }],
      st: kf([0, "ethanal + CN⁻ (from KCN / H⁺)"], [0.15, "CN⁻ attacks the δ+ carbon from the " + (sg > 0 ? "top" : "bottom") + " face"], [0.45, "tetrahedral alkoxide intermediate"], [0.58, "O⁻ takes H⁺ from HCN"], [0.85, "(" + cfg + ")-2-hydroxypropanenitrile + CN⁻"]),
      E: [[0, 0.5], [0.3, 0.75], [0.5, 0.4], [0.7, 0.5], [1, 0.2]], Em: [[0.3, "TS"], [0.5, "alkoxide"]], dist: [[0, 4, "C–CN (new)"], [0, 1, "C–O"]]
    };
  }
});

// ---------------------------------------------------------------- SN2 on bromoethane with OH⁻ / CN⁻ / NH₃, and Cl / Br / I
const NU = { oh: { e: "O", name: "OH⁻", prod: "ethanol", q: "−", len: 1.43 }, cn: { e: "C", name: "CN⁻", prod: "propanenitrile", q: "−", len: 1.47 }, nh3: { e: "N", name: "NH₃", prod: "ethylammonium ion (then ethylamine)", q: "", len: 1.47 } };
const HAL = { Cl: { len: 1.78, be: 346, ts: 0.92, name: "chloroethane" }, Br: { len: 1.94, be: 290, ts: 0.82, name: "bromoethane" }, I: { len: 2.14, be: 228, ts: 0.7, name: "iodoethane" } };
MX({
  id: "m_sn2nu", ch: [11], title: "Haloalkanes: substitution by OH⁻, CN⁻ and NH₃",
  what: "A nucleophile with a lone pair attacks the δ+ carbon of a primary haloalkane from the side opposite the halogen. The C–halogen bond breaks as the new bond forms. Change the nucleophile and the halogen to see how the product and the rate change.",
  opts: [{ k: "nu", l: "Nucleophile", opts: [["oh", "OH⁻ (aqueous NaOH, reflux)"], ["cn", "CN⁻ (KCN in ethanol)"], ["nh3", "NH₃ (excess, in ethanol, sealed tube)"]], v: "oh" }, { k: "hal", l: "Halogen", opts: [["Cl", "Cl"], ["Br", "Br"], ["I", "I"]], v: "Br" }],
  look: ["Rate depends on C–X bond enthalpy, not polarity: C–I (228 kJ mol⁻¹) breaks fastest, C–Cl (346) slowest.", "OH⁻ gives an alcohol; CN⁻ adds a carbon to the chain (a nitrile); NH₃ gives an amine after a second NH₃ removes H⁺.", "Watch the H and CH₃ groups flip through a flat arrangement: the carbon is inverted.", "With silver nitrate in ethanol you can compare the rates: AgI (yellow) appears first, AgCl (white) last."],
  eq: ["\\text{CH}_3\\text{CH}_2\\text{X} + \\text{Nu}^- \\rightarrow \\text{CH}_3\\text{CH}_2\\text{Nu} + \\text{X}^-"],
  view: { yaw: 0.35, pitch: 0.3, zoom: 1.05 },
  build(P) {
    const N = NU[P.nu] || NU.oh, X = HAL[P.hal] || HAL.Br, XN = HAL[P.hal] ? P.hal : "Br";
    const g3 = (xc, f, len) => dirv(len, xc, Math.sqrt(1 - xc * xc) * Math.cos(f * D), Math.sqrt(1 - xc * xc) * Math.sin(f * D));
    const sub3 = (f, len) => kf([0, g3(-0.334, f, len)], [0.42, g3(-0.05, f, len)], [0.58, g3(0.05, f, len)], [1, g3(0.334, f, len)]);
    const Np = kf([0, [-4.2, 0, 0]], [0.5, [-2.05, 0, 0]], [1, [-N.len, 0, 0]]);
    const off = (o) => kf(...[0, 0.5, 1].map(s => [s, add(at(Np, s), o)]));
    const atoms = [
      { e: "C", p: [0, 0, 0], q: kf([0, "δ+"], [0.3, ""]) },
      { e: XN, p: kf([0, [X.len, 0, 0]], [0.5, [X.len + 0.4, 0, 0]], [1, [X.len + 2.7, 0, 0]]), q: kf([0, "δ−"], [0.62, "−"]) },
      { e: N.e, p: Np, hl: "#f5c542", q: kf([0, N.q], [0.35, "δ" + (N.q ? "−" : "+")], [0.62, P.nu === "nh3" ? "+" : ""]) },
      { e: "H", p: sub3(90, 1.09) }, { e: "H", p: sub3(210, 1.09) }, { e: "C", p: sub3(330, 1.53), tag: "CH₃", r: 1.35 }];
    const bonds = [[0, 1, kf([0, 1], [0.2, 0.95], [0.5, 0.5], [0.8, 0.02], [0.85, 0])], [0, 2, kf([0, 0], [0.2, 0.05], [0.5, 0.5], [0.8, 0.98], [0.85, 1])], [0, 3, 1], [0, 4, 1], [0, 5, 1]];
    if (P.nu === "oh") { atoms.push({ e: "H", p: off([-0.35, 0.9, 0]) }); bonds.push([2, 6, 1]); }
    else if (P.nu === "cn") { atoms.push({ e: "N", p: off([-1.16, 0, 0]) }); bonds.push([2, 6, 3]); }
    else { H.tri([1, 0, 0], 109.5, 0.3).forEach(d => { atoms.push({ e: "H", p: off(V.mul(d, 1.01)) }); bonds.push([2, atoms.length - 1, 1]); }); }
    return {
      atoms, bonds,
      arrows: [{ from: [2], to: [0], w: [0.05, 0.48], n: [0, 0, 1] }, { from: [0, 1], to: [1], w: [0.1, 0.48], n: [0, 0, 1] }],
      st: kf([0, X.name + " + " + N.name + " (C–" + XN + " " + X.be + " kJ mol⁻¹)"], [0.4, "transition state: C half-bonded to " + N.e + " and " + XN], [0.62, N.prod + " + " + XN + "⁻"]),
      E: [[0, 0.3], [0.5, X.ts], [1, 0.12]], Em: [[0, "reactants"], [0.5, "TS"], [1, "products"]], dist: [[0, 2, "C–" + N.e], [0, 1, "C–" + XN]]
    };
  }
});

// ---------------------------------------------------------------- radical substitution: initiation and termination
const meH = (ck, xs, sgn) => [90, 210, 330].map(f => kf(...H.range(21, i => { const s = i / 20, c = at(ck, s), xc = at(xs, s) * sgn; return [s, add(c, dirv(1.09, xc, Math.sqrt(1 - xc * xc) * Math.cos(f * D), Math.sqrt(1 - xc * xc) * Math.sin(f * D)))]; })));
MX({
  id: "m_radit", ch: [10], title: "Radical substitution: initiation and termination",
  what: "UV light splits Cl₂ evenly (homolytic fission), giving two chlorine radicals: initiation. Propagation then makes methyl radicals (see the propagation model). Whenever two radicals meet they pair their electrons and the chain stops: termination.",
  look: ["Homolytic fission: each Cl takes one electron of the bond, shown by two fish-hook arrows.", "Termination removes two radicals at once: Cl• + •CH₃ → CH₃Cl, or •CH₃ + •CH₃ → C₂H₆.", "Ethane in the products is the evidence for methyl radicals.", "Further substitution (CH₂Cl₂, CHCl₃, CCl₄) happens too, so the product is a mixture."],
  eq: ["\\text{Cl}_2 \\xrightarrow{\\text{UV}} 2\\,\\text{Cl}\\bullet", "\\bullet\\text{CH}_3 + \\bullet\\text{CH}_3 \\rightarrow \\text{C}_2\\text{H}_6"],
  view: { yaw: 0.2, pitch: 0.35, zoom: 0.95 },
  build() {
    const c1 = kf([0, [-6.6, -1.4, 0]], [0.42, [-6.6, -1.4, 0]], [0.62, [-5.2, -1.4, 0]], [0.75, [-4.18, -1.4, 0]]);
    const c2 = kf([0, [4.2, 3.6, 0]], [0.55, [4.2, 3.6, 0]], [0.75, [2.4, 2.9, 0]], [0.9, [1.54 / 2, 2.6, 0]]);
    const c3 = kf([0, [-4.2, 3.6, 0]], [0.55, [-4.2, 3.6, 0]], [0.75, [-2.4, 2.9, 0]], [0.9, [-1.54 / 2, 2.6, 0]]);
    const vis = kf([0, 0], [0.38, 0], [0.48, 1]);
    const flat = kf([0, 0], [0.62, 0], [0.75, -0.334]);
    const flat2 = kf([0, 0], [0.75, 0], [0.9, -0.334]);
    const atoms = [
      { e: "Cl", p: kf([0, [-1.0, -1.4, 0]], [0.12, [-1.0, -1.4, 0]], [0.3, [-2.4, -1.4, 0]]), lab: kf([0, ""], [0.25, "•"], [0.72, ""]) },
      { e: "Cl", p: kf([0, [1.0, -1.4, 0]], [0.12, [1.0, -1.4, 0]], [0.3, [2.4, -1.4, 0]], [0.5, [5.5, -2.4, 0]]), lab: kf([0, ""], [0.25, "•"]), vis: kf([0, 1], [0.42, 1], [0.5, 0]) },
      { e: "C", p: c1, lab: kf([0, "•"], [0.72, ""]), vis },
      { e: "C", p: c2, lab: kf([0, "•"], [0.88, ""]), vis }, { e: "C", p: c3, lab: kf([0, "•"], [0.88, ""]), vis }];
    const bonds = [[0, 1, kf([0, 1], [0.12, 0.9], [0.25, 0])], [0, 2, kf([0, 0], [0.62, 0.05], [0.72, 1])], [3, 4, kf([0, 0], [0.75, 0.05], [0.88, 1])]];
    const addMe = (ci, ck, fl, sgn) => meH(ck, fl, sgn).forEach(p => { atoms.push({ e: "H", p, vis }); bonds.push([ci, atoms.length - 1, 1]); });
    addMe(2, c1, flat, 1);
    addMe(3, c2, flat2, -1); addMe(4, c3, flat2, 1);
    return {
      atoms, bonds,
      arrows: [{ from: [0, 1], to: [0], w: [0.02, 0.24], n: [0, -1, 0], half: true }, { from: [0, 1], to: [1], w: [0.02, 0.24], n: [0, -1, 0], half: true },
        { from: [0], to: [0, 2], w: [0.56, 0.72], n: [1, 0, 0], half: true }, { from: [2], to: [0, 2], w: [0.56, 0.72], n: [-1, 0, 0], half: true },
        { from: [3], to: [3, 4], w: [0.72, 0.88], n: [0, 1, 0], half: true }, { from: [4], to: [3, 4], w: [0.72, 0.88], n: [0, 1, 0], half: true }],
      st: kf([0, "initiation: UV light hits Cl₂"], [0.25, "homolytic fission: 2 Cl•"], [0.42, "propagation makes •CH₃ radicals (other model)"], [0.58, "termination: Cl• + •CH₃ → CH₃Cl"], [0.76, "termination: •CH₃ + •CH₃ → C₂H₆"], [0.92, "radicals used up: the chain stops"]),
      E: [[0, 0.2], [0.25, 0.9], [0.45, 0.85], [0.72, 0.3], [0.9, 0.1], [1, 0.1]], Em: [[0.25, "2 Cl•"], [0.9, "products"]]
    };
  }
});
}
