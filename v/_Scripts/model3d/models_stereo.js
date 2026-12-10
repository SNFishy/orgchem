// Stereochemistry models. R(model), H = helpers (see view.js). Geometries come from _Data/m3d-geo.json (RDKit + MMFF).
const V = H.V, K = 0.32;
const PAIRS = [["bcf", "bromochlorofluoromethane", [5]], ["butan2ol", "butan-2-ol", [5]], ["lactic", "lactic acid", [5, 21]], ["ala", "alanine", [5, 26]], ["carvone", "carvone (spearmint / caraway)", [5]], ["thalidomide", "thalidomide", [5]]];
const keyOf = (b, lab) => b === "ala" ? (lab === "R" ? "ala_D" : "ala_L") : `${b}_${lab}`;
const centreOf = G => Number(Object.keys(G.cip || {})[0]);
const nbrs = (G, i) => G.b.filter(b => b[0] === i || b[1] === i).map(b => b[0] === i ? b[1] : b[0]);
const side = (G, from, block) => { const seen = new Set([block, from]), st = [from]; while (st.length) { const x = st.pop(); for (const y of nbrs(G, x)) if (!seen.has(y)) { seen.add(y); st.push(y); } } seen.delete(block); return seen; };
const P = (G, i, mir) => { const x = G.x[i]; return mir ? [-x[0], x[1], x[2]] : x; };
// arc 1 -> 2 -> 3 around the stereocentre, in the plane at right angles to the bond to group 4
function cipArc(g, G, c, pri, mir, col) {
  const pc = P(G, c, mir), v4 = V.norm(V.sub(P(G, pri[3], mir), pc)), u = V.perp(v4), w = V.cross(v4, u);
  const ang = i => { const d = V.sub(P(G, i, mir), pc); return Math.atan2(V.dot(d, w), V.dot(d, u)); };
  const a = pri.slice(0, 3).map(ang), md = x => ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const dir = md(a[1] - a[0]) < md(a[2] - a[0]) ? 1 : -1; const span = dir > 0 ? md(a[2] - a[0]) : md(a[0] - a[2]);
  const R = 1.05, ctr = V.sub(pc, V.mul(v4, 0.45)), pts = [];
  for (let k = 0; k <= 40; k++) { const th = a[0] + dir * span * k / 40; pts.push(V.mul(V.add(ctr, V.add(V.mul(u, R * Math.cos(th)), V.mul(w, R * Math.sin(th)))), K)); }
  g.line(pts, col, 3, 0.95); g.arrow(pts[pts.length - 3], pts[pts.length - 1], col, 3);
}
R({
  id: "mirror", cat: "stereo", ch: [5], title: "Enantiomers: mirror images", anim: true,
  what: "A chiral molecule and its mirror image. Same atoms, same bonds, but no turning will make them match, just as a left hand never fits a right glove.",
  params: [{ k: "m", l: "Molecule", opts: PAIRS.map(p => [p[0], p[1]]), v: "butan2ol" }, { k: "spin", l: "Turn both together", bool: true, v: true }, { k: "try", l: "Try to superimpose them", bool: true, v: false }, { k: "lab", l: "Show R / S labels", bool: true, v: true }],
  look: ["The gold atom is the chirality centre: four different groups on one sp³ carbon.", "Turn on 'Try to superimpose'. The right copy slides onto the left one. Two groups always end up in each other's places.", "Enantiomers have identical melting points, boiling points and spectra. They differ only in the direction they rotate plane-polarised light, and in how they fit chiral things such as enzymes and receptors.", "Carvone: (R) smells of spearmint, (S) of caraway. Thalidomide: one enantiomer is a sedative, the other harms a developing embryo, and the two interconvert in the body."],
  eq: ["[\\alpha]_D = \\dfrac{\\alpha}{l \\times c}", "\\text{ee} = \\dfrac{[\\alpha]_{\\text{obs}}}{[\\alpha]_{\\text{pure}}}\\times 100\\%"],
  view: { yaw: 0.25, pitch: 0.15, zoom: 0.8 },
  draw(g, p, t, S) {
    const key = keyOf(p.m, "R") in H.G ? keyOf(p.m, "R") : keyOf(p.m, "S"), G = H.G[key]; if (!G) return;
    const c = centreOf(G), sp = p.spin ? t * 0.6 : 0, d = 1.9 + (G.x.reduce((m, x) => Math.max(m, Math.hypot(x[0] - G.x[c][0], x[1] - G.x[c][1], x[2] - G.x[c][2])), 0));
    const ax = [0, 0, 1], pc = G.x[c];
    const tfL = q => V.rot(V.sub(q, pc), ax, sp), tfR = q => V.rot(V.sub([-q[0], q[1], q[2]], [-pc[0], pc[1], pc[2]]), ax, -sp);
    const slide = p.try ? Math.min(1, (S.tt = (S.tt || 0) + g.dt * 0.5)) : (S.tt = 0);
    const hl = { [c]: "#f5c542" };
    H.geo(g, key, { k: K, tf: tfL, shift: [-d * (1 - slide * 0.98), 0, 0], hl });
    H.geo(g, key, { k: K, tf: tfR, shift: [d * (1 - slide * 0.98), 0, 0], hl, alpha: slide > 0.5 ? G.x.map(() => 0.55) : null });
    if (!p.try) { const hgt = 1.3, wd = 1.5; g.poly([[0, -wd, -hgt], [0, wd, -hgt], [0, wd, hgt], [0, -wd, hgt]].map(q => V.mul(q, 1)), "rgba(148,197,255,.10)", 1, "rgba(148,197,255,.35)", 1); g.text([0, 0, hgt + 0.15], "mirror", "#93c5fd", 11); }
    if (p.lab) { const labL = G.cip[c], labR = labL === "R" ? "S" : "R"; g.text(V.add(V.mul(tfL(pc), K), [-d * (1 - slide * 0.98) * K, 0, 0.75]), labL, "#f5c542", 18, true); if (slide < 0.5) g.text(V.add(V.mul(tfR(pc), K), [d * K, 0, 0.75]), labR, "#f5c542", 18, true); }
    S.lab = G.cip[c];
  },
  read(p, t, S) { return `<span>left: <b>(${S.lab})</b></span><span>right: <b>(${S.lab === "R" ? "S" : "R"})</b></span><span>same formula and connectivity · <b>non-superimposable</b></span>`; }
});
R({
  id: "rs", cat: "stereo", ch: [5], title: "Assigning R and S, step by step", anim: false,
  what: "Number the four groups by the Cahn–Ingold–Prelog rules (1 = highest atomic number), turn the molecule so group 4 points away from you, then follow 1 → 2 → 3.",
  params: [{ k: "m", l: "Molecule", opts: [["bcf_R", "CHFClBr"], ["butan2ol_R", "butan-2-ol"], ["lactic_S", "lactic acid"], ["ala_L", "L-alanine"], ["ibuprofen_S", "ibuprofen"], ["carvone_R", "carvone"]], v: "butan2ol_R" }, { k: "mir", l: "Show the mirror image instead", bool: true, v: false }, { k: "arc", l: "Show the 1 → 2 → 3 arrow", bool: true, v: true }, { k: "away", l: "Point group 4 away from me", btn: true }],
  look: ["Rule 1: higher atomic number wins at the first point of difference (Br > Cl > F > O > N > C > H).", "If the first atoms tie, compare the sets of atoms one bond further out. A double bond counts as two single bonds to that atom.", "Press 'Point group 4 away'. With the lowest priority behind the centre, clockwise 1 → 2 → 3 is R (rectus), anticlockwise is S (sinister).", "Swapping any two groups, or taking the mirror image, swaps R and S.", "R/S says nothing about the sign of rotation: (R) can be (+) or (−)."],
  view: { yaw: 0.5, pitch: 0.3, zoom: 1.4 },
  draw(g, p, t, S) {
    const G = H.G[p.m]; if (!G) return; const c = centreOf(G), pri = G.pri[String(c)];
    if (S.pressed === "away") { const v4 = V.sub(P(G, pri[3], p.mir), P(G, c, p.mir)); g.aim(v4); S.pressed = null; }
    const lab = {}, hl = { [c]: "#f5c542" }; pri.forEach((i, n) => { lab[i] = String(n + 1); hl[i] = ["#f43f5e", "#fb923c", "#34d399", "#60a5fa"][n]; });
    const A = H.geo(g, p.m, { k: K, mirror: p.mir, hl, lab });
    let code = G.cip[String(c)]; if (p.mir) code = code === "R" ? "S" : "R"; S.code = code;
    if (p.arc) cipArc(g, G, c, pri, p.mir, "#f5c542");
    g.text(V.add(V.mul(P(G, c, p.mir), K), [0, 0, 0.55]), code, "#f5c542", 20, true);
  },
  read(p, t, S) { return `<span><i style="background:#f43f5e"></i>1</span><span><i style="background:#fb923c"></i>2</span><span><i style="background:#34d399"></i>3</span><span><i style="background:#60a5fa"></i>4 (lowest)</span><span>this centre is <b>${S.code}</b> (${S.code === "R" ? "clockwise" : "anticlockwise"} with 4 at the back)</span>`; }
});
R({
  id: "ez", cat: "stereo", ch: [7], title: "E and Z alkenes: why the C=C cannot turn", anim: true,
  what: "But-2-ene has two stereoisomers. Turning one end of the C=C twists the p orbitals apart and breaks the π bond, so cis and trans forms do not interconvert at room temperature.",
  params: [{ k: "m", l: "Isomer", opts: [["Z", "(Z) / cis"], ["E", "(E) / trans"]], v: "Z" }, { k: "tw", l: "Twist about C=C", min: 0, max: 180, step: 1, v: 0, u: "°", pause: true }, { k: "porb", l: "Show the p orbitals", bool: true, v: true }],
  look: ["Higher-priority group on each carbon is CH₃ (gold). Same side = Z (zusammen), opposite sides = E (entgegen).", "Drag the twist slider: at 90° the p orbitals are at right angles and there is no π overlap at all.", "Breaking the π bond costs about 350 kJ mol⁻¹, far more than heat at room temperature supplies, so the isomers are stable and separable.", "At 180° the Z isomer has become E. That is what light or a catalyst does in cis–trans isomerisation."],
  eq: ["\\text{overlap} \\propto \\cos\\varphi"],
  view: { yaw: 0.3, pitch: 0.5, zoom: 1.3 },
  draw(g, p, t, S) {
    const key = "but2ene_" + p.m, G = H.G[key]; if (!G) return;
    const db = G.b.find(b => b[2] === 2), i = db[0], j = db[1], right = side(G, j, i);
    const tw = p.tw * Math.PI / 180, ax = V.norm(V.sub(G.x[j], G.x[i])), o = G.x[j];
    const tf = (q, n) => right.has(n) && n !== j ? V.add(V.rot(V.sub(q, o), ax, tw), o) : q;
    const hl = {}; G.e.forEach((e, n) => { if (e === "C" && n !== i && n !== j) hl[n] = "#f5c542"; });
    H.geo(g, key, { k: K, tf, hl });
    if (p.porb) { // p orbitals: normal to the plane of each sp2 carbon
      const pl = (c, ex) => { const nb = nbrs(G, c).map(n => tf(G.x[n], n)); return V.norm(V.cross(V.sub(nb[0], G.x[c]), V.sub(nb[1], G.x[c]))); };
      const n1 = pl(i), n2 = pl(j), ov = Math.abs(V.dot(n1, n2)); S.ov = ov;
      H.lobe(g, V.mul(G.x[i], K), n1, 1, { L: 0.42, boost: 1.2, alpha: 0.45 }); H.lobe(g, V.mul(G.x[j], K), V.mul(n2, V.dot(n1, n2) < 0 ? -1 : 1), 1, { L: 0.42, boost: 1.2, alpha: 0.45 });
    }
    S.tw = p.tw; S.iso = p.tw > 90 ? (p.m === "Z" ? "E" : "Z") : p.m;
  },
  read(p, t, S) { return `<span>twist <b>${S.tw}°</b></span><span>π overlap <b>${(S.ov == null ? 1 : S.ov).toFixed(2)}</b></span><span>${S.tw === 90 ? "<b>π bond broken</b>" : `looks like <b>(${S.iso})</b>`}</span>`; }
});
R({
  id: "meso", cat: "stereo", ch: [5], title: "Tartaric acid: enantiomers and the meso form", anim: true,
  what: "Two chirality centres give up to 2² = 4 stereoisomers. Tartaric acid has only three: (R,R) and (S,S) are enantiomers, and (R,S) is meso, an achiral compound with chirality centres.",
  params: [{ k: "m", l: "Show", opts: [["pair", "(R,R) and (S,S)"], ["meso", "meso (R,S)"], ["all", "all three"]], v: "all" }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["Each gold carbon carries H, OH, COOH and CH(OH)COOH: four different groups.", "(R,R) and (S,S) are mirror images that do not superimpose: optically active, equal and opposite rotations.", "In the meso form one half is the mirror image of the other half. The molecule has an internal mirror plane (in its eclipsed conformation), so it is superimposable on its mirror image and optically inactive.", "(R,R) and meso are diastereomers: stereoisomers that are not mirror images, with different physical properties."],
  eq: ["\\text{max. stereoisomers} = 2^n"],
  view: { yaw: 0, pitch: 0.2, zoom: 0.95 },
  draw(g, p, t, S) {
    const L = p.m === "pair" ? ["tart_RR", "tart_SS"] : p.m === "meso" ? ["tart_meso"] : ["tart_RR", "tart_SS", "tart_meso"];
    const gap = 3.3; L.forEach((k, n) => { const G = H.G[k]; if (!G) return; const x0 = (n - (L.length - 1) / 2) * gap, hl = {}, lab = {};
      for (const [a, c] of Object.entries(G.cip)) { hl[a] = "#f5c542"; }
      H.geo(g, k, { k: K, tf: q => V.rot(q, [0, 0, 1], p.spin ? t * 0.5 * (n % 2 ? -1 : 1) : 0), shift: [x0 / K, 0, 0], hl });
      g.text([x0, 0, -1.25], k === "tart_meso" ? "meso (R,S)" : `(${Object.values(G.cip).join(",")})`, "#f5c542", 14, true); });
  },
  read() { return `<span>(R,R) ↔ (S,S): <b>enantiomers</b></span><span>(R,R) ↔ meso: <b>diastereomers</b></span><span>meso: <b>achiral</b>, [α] = 0</span>`; }
});
R({
  id: "ringstereo", cat: "stereo", ch: [4, 5], title: "cis and trans 1,2-dimethylcyclohexane", anim: true,
  what: "On a ring, two substituents are cis (same face) or trans (opposite faces). Here the cis isomer is meso, while the trans isomer is chiral.",
  params: [{ k: "m", l: "Isomer", opts: [["cis", "cis"], ["trans", "trans"]], v: "cis" }, { k: "spin", l: "Turn", bool: true, v: true }, { k: "lab", l: "R / S labels", bool: true, v: true }],
  look: ["Methyl carbons are gold. In the cis isomer one methyl is axial and one equatorial; in the trans isomer both can be equatorial, so trans is the more stable.", "cis-1,2-Dimethylcyclohexane is (1R,2S): a meso compound, so it is achiral.", "trans-1,2-Dimethylcyclohexane is (1R,2R) or (1S,2S): a pair of enantiomers."],
  view: { yaw: 0.4, pitch: 0.6, zoom: 1.35 },
  draw(g, p, t, S) {
    const key = "dimecy_" + p.m, G = H.G[key]; if (!G) return; const hl = {}, lab = {};
    G.e.forEach((e, n) => { if (e === "C" && nbrs(G, n).filter(x => G.e[x] === "C").length === 1) hl[n] = "#f5c542"; });
    if (p.lab) for (const [a, c] of Object.entries(G.cip)) lab[a] = c;
    H.geo(g, key, { k: K, tf: q => V.rot(q, [0, 0, 1], p.spin ? t * 0.4 : 0), hl, lab });
    S.c = Object.values(G.cip).join(",");
  },
  read(p, t, S) { return `<span>${p.m}: <b>(${S.c})</b></span><span>${p.m === "cis" ? "<b>meso</b> (achiral)" : "<b>chiral</b> (one of a pair of enantiomers)"}</span>`; }
});
R({
  id: "faces", cat: "stereo", ch: [5, 19], title: "Re and Si faces of a carbonyl", anim: true,
  what: "A planar C=O carbon is prochiral: adding a fourth, different group from one face or the other gives opposite enantiomers. Butan-2-one + hydride: Re-face attack gives (S)-butan-2-ol, Si-face attack gives (R).",
  params: [{ k: "f", l: "Hydride attacks from", opts: [["re", "Re face"], ["si", "Si face"]], v: "re" }],
  look: ["Priorities at the carbonyl carbon: O (1) > CH₂CH₃ (2) > CH₃ (3).", "Seen from the Re face, O → Et → Me runs clockwise; from the Si face, anticlockwise.", "The incoming H becomes priority 4 and points towards the face it came from, so the clockwise sequence seen from the Re face is read from the 'wrong' side: Re attack gives (S).", "An achiral reagent such as NaBH₄ attacks both faces equally and gives a racemic product. Enzymes pick one face."],
  view: { yaw: 0.2, pitch: 0.25, zoom: 1.3 },
  draw(g, p, t, S) {
    const O = [0, 0, 0], C = [0, -1.22, 0], Et = [-1.3, -1.97, 0], Me = [1.3, -1.97, 0], Et2 = [-1.3, -3.5, 0];
    const face = p.f === "re" ? -1 : 1; // seen from -z, O -> Et -> Me runs clockwise: that is the Re face
    const cyc = (t * 0.45) % 1.6, s = Math.min(1, cyc), hz = 3 - 2.0 * H.ease(s), Hp = [0, -1.22, face * hz];
    const pyr = H.ease(Math.max(0, (s - 0.55) / 0.45)) * 0.35;
    const A = [{ e: "O", p: V.add(O, [0, 0, -face * pyr]) }, { e: "C", p: C, hl: "#f5c542" }, { e: "C", p: V.add(Et, [0, 0, -face * pyr]) }, { e: "C", p: V.add(Me, [0, 0, -face * pyr]) }, { e: "C", p: V.add(Et2, [0, 0, -face * pyr]) }, { e: "H", p: Hp, hl: "#22d3ee", lab: "H⁻" }];
    H.atoms(g, A, [[0, 1, 2 - H.ease(Math.max(0, (s - 0.5) / 0.5))], [1, 2, 1], [1, 3, 1], [2, 4, 1], [1, 5, s > 0.55 ? 1 : 0.5]], { k: K });
    const quad = [[-2.4, -3.8, 0], [2.4, -3.8, 0], [2.4, 1, 0], [-2.4, 1, 0]].map(q => V.mul(q, K));
    g.poly(quad, face > 0 ? "rgba(96,165,250,.12)" : "rgba(244,114,182,.12)", 1, face > 0 ? "rgba(96,165,250,.4)" : "rgba(244,114,182,.4)", 1);
    g.text(V.mul([2.2, 0.7, face * 0.3], K), face > 0 ? "Re face (this side)" : "Si face (this side)", face > 0 ? "#93c5fd" : "#f9a8d4", 12, true);
    ["1", "2", "3"].forEach((l, k) => g.text(V.add(V.mul([O, Et, Me][k], K), [0, 0, 0.28]), l, "#f5c542", 13, true));
    S.prod = p.f === "re" ? "S" : "R"; S.s = s;
  },
  read(p, t, S) { return `<span>attack from the <b>${p.f === "re" ? "Re" : "Si"}</b> face</span><span>product <b>(${S.prod})-butan-2-ol</b></span>`; }
});
R({
  id: "amineinv", cat: "stereo", ch: [24], title: "Nitrogen inversion: why amines are not resolved", anim: true,
  what: "An amine with three different groups is tetrahedral with a lone pair as the fourth group, so in principle it is chiral. It turns inside out like an umbrella in a storm, through a planar sp² transition state, millions of times a second.",
  params: [{ k: "lp", l: "Show the lone pair", bool: true, v: true }],
  look: ["At the midpoint N is planar (sp²) and the lone pair sits in a p orbital.", "The two pyramids are mirror images: the two enantiomers interconvert far too fast to separate.", "Quaternary ammonium ions (four groups, no lone pair) cannot invert, so they can be resolved."],
  view: { yaw: 0.9, pitch: 0.25, zoom: 1.35 },
  draw(g, p, t, S) {
    const x = Math.sin(t * 1.4), dirs = [[1, 0, 0], [-0.5, 0.866, 0], [-0.5, -0.866, 0]], h = 0.5 * x; // h: pyramid height
    const N = [0, 0, 0], sub = dirs.map(d => V.mul(V.norm([d[0], d[1], -h]), 1.47));
    const el = ["C", "C", "H"], A = [{ e: "N", p: N, hl: "#60a5fa" }, ...sub.map((q, k) => ({ e: el[k], p: q }))];
    A.push({ e: "C", p: V.add(sub[1], V.mul(V.norm([dirs[1][0], dirs[1][1], -h]), 1.5)) });
    H.atoms(g, A, [[0, 1, 1], [0, 2, 1], [0, 3, 1], [2, 4, 1]], { k: K });
    if (p.lp) { const pl = Math.abs(x) < 0.15; H.hyb(g, [0, 0, 0], [0, 0, x >= 0 ? 1 : -1], { L: 0.55 + 0.15 * (1 - Math.abs(x)), w: 0.22, col: "#a78bfa", alpha: 0.5, back: pl ? "#a78bfa" : false }); }
    S.h = x;
  },
  read(p, t, S) { const pl = Math.abs(S.h) < 0.15; return `<span>N geometry <b>${pl ? "planar sp² (transition state)" : "pyramidal sp³"}</b></span><span>barrier ≈ <b>25 kJ mol⁻¹</b></span>`; }
});
