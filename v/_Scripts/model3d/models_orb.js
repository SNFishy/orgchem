// Orbitals: atomic orbitals, hybrids, σ and π bonds, conjugated and aromatic π systems, frontier orbitals.
// Blue and red are the two phases (signs) of the wavefunction; purple lobes are hybrid orbitals.
const V = H.V, K = 0.36, BL = "#3b82f6", RD = "#ef4444", HY = "#a78bfa";
const axes = (g, L = 1.25) => { [[L, 0, 0, "x"], [0, L, 0, "y"], [0, 0, L, "z"]].forEach(a => { g.seg([-a[0], -a[1], -a[2]], [a[0], a[1], a[2]], "rgba(255,255,255,.18)", 1); g.text([a[0] * 1.08, a[1] * 1.08, a[2] * 1.08], a[3], "rgba(255,255,255,.55)", 12); }); };
// energy-level diagram for the HUD: levels [{e (in units of β, + = bonding), n electrons, lab}], sel = highlighted index
const levels = (L, sel, title) => { const W = 190, Hh = 120, ys = L.map(l => l.e), mn = Math.min(...ys), mx = Math.max(...ys), Y = e => 14 + (mx - e) / ((mx - mn) || 1) * (Hh - 30); const groups = {};
  L.forEach((l, i) => { const k = l.e.toFixed(3); (groups[k] = groups[k] || []).push(i); });
  let s = `<svg class="m3-curve" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}"><text x="6" y="10" fill="#aab2c5" font-size="9">${title}</text><line x1="40" y1="${Y(0)}" x2="${W - 6}" y2="${Y(0)}" stroke="rgba(255,255,255,.15)" stroke-dasharray="3 3"/><text x="6" y="${Y(0) + 3}" fill="#8b93a7" font-size="9">α</text>`;
  for (const k in groups) { const g = groups[k], n = g.length; g.forEach((i, j) => { const l = L[i], x0 = 50 + (j - (n - 1) / 2) * 44 + 30, y = Y(l.e), on = i === sel; s += `<line x1="${x0 - 16}" y1="${y}" x2="${x0 + 16}" y2="${y}" stroke="${on ? "#f5c542" : "#cbd5e1"}" stroke-width="${on ? 3 : 2}"/>`;
    if (l.n >= 1) s += `<text x="${x0 - 6}" y="${y + 4}" fill="#f5c542" font-size="11" text-anchor="middle">↑</text>`; if (l.n >= 2) s += `<text x="${x0 + 6}" y="${y + 4}" fill="#f5c542" font-size="11" text-anchor="middle">↓</text>`;
    s += `<text x="${x0 + 20}" y="${y + 3}" fill="${on ? "#f5c542" : "#8b93a7"}" font-size="9">${l.lab}</text>`; }); }
  return s + "</svg>"; };
R({
  id: "ao", cat: "orb", ch: [1], title: "Atomic orbitals: s and p",
  what: "An orbital is the region where an electron is most likely to be found. s orbitals are spheres; p orbitals are dumbbells with two lobes of opposite phase and a node through the nucleus.",
  params: [{ k: "o", l: "Orbital", opts: [["1s", "1s"], ["2s", "2s"], ["px", "2pₓ"], ["py", "2p_y"], ["pz", "2p_z"], ["p3", "all three 2p"]], v: "p3" }, { k: "ax", l: "Show axes", bool: true, v: true }],
  look: ["The two lobes of a p orbital have opposite signs (blue and red). The sign is a property of the wave, not a charge.", "A node is a place where the electron density is zero: the plane between the two p lobes; in 2s also a spherical shell inside the orbital.", "The three 2p orbitals point along x, y and z at 90° to each other and have equal energy.", "2s is bigger and higher in energy than 1s."],
  view: { yaw: 0.6, pitch: 0.35, zoom: 1.2 }, anim: false,
  draw(g, P) {
    if (P.ax) axes(g);
    g.ball([0, 0, 0], 0.05, "#fff");
    const o = P.o;
    if (o === "1s") g.sphere([0, 0, 0], 0.55, BL, 0.5);
    if (o === "2s") { g.sphere([0, 0, 0], 0.95, BL, 0.28); g.sphere([0, 0, 0], 0.32, RD, 0.7); }
    const p = { px: [1, 0, 0], py: [0, 1, 0], pz: [0, 0, 1] };
    for (const k of o === "p3" ? ["px", "py", "pz"] : p[o] ? [o] : []) H.lobe(g, [0, 0, 0], p[k], 1, { L: 0.62, boost: 1, alpha: 0.6 });
  },
  read(P) { const n = { "1s": "no nodes", "2s": "1 spherical node", p3: "each p: 1 nodal plane" }[P.o] || "1 nodal plane through the nucleus"; return `<span><i style="background:${BL}"></i>+ phase</span><span><i style="background:${RD}"></i>− phase</span><span><b>${n}</b></span>`; }
});
const HYB = {
  sp3: { dirs: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(V.norm), p: [], ang: "109.5°", shape: "tetrahedral", ex: "CH₄, C–C in alkanes" },
  sp2: { dirs: [[1, 0, 0], [-0.5, 0.866, 0], [-0.5, -0.866, 0]], p: [[0, 0, 1]], ang: "120°", shape: "trigonal planar", ex: "C=C, C=O, carbocations" },
  sp: { dirs: [[1, 0, 0], [-1, 0, 0]], p: [[0, 1, 0], [0, 0, 1]], ang: "180°", shape: "linear", ex: "C≡C, C≡N" } };
R({
  id: "hybrid", cat: "orb", ch: [1], title: "Hybrid orbitals: sp³, sp² and sp",
  what: "Mixing the 2s orbital with three, two or one 2p orbitals gives four, three or two equal hybrid orbitals, pointing as far apart as possible.",
  params: [{ k: "h", l: "Hybridisation", opts: [["sp3", "sp³"], ["sp2", "sp²"], ["sp", "sp"]], v: "sp3" }, { k: "hs", l: "Bond hydrogens to it", bool: true, v: false }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["sp³: four lobes at 109.5°, every one used for a σ bond (methane).", "sp²: three lobes in a plane at 120°; one unhybridised p orbital (blue/red) stands at right angles to the plane, ready to make a π bond.", "sp: two lobes at 180°; two unhybridised p orbitals at 90° to each other can make two π bonds.", "More s character (sp > sp² > sp³) means shorter, stronger bonds and more electronegative carbon: ethyne C–H is the most acidic."],
  eq: ["\\text{sp}^3: 25\\%\\ s \\quad \\text{sp}^2: 33\\%\\ s \\quad \\text{sp}: 50\\%\\ s"],
  view: { yaw: 0.5, pitch: 0.4, zoom: 1.25 },
  draw(g, P, t) {
    const h = HYB[P.h], r = q => V.rot(q, [0, 0, 1], P.spin ? t * 0.4 : 0);
    g.ball([0, 0, 0], 0.11, "#9aa3b5");
    h.dirs.forEach(d => { H.hyb(g, [0, 0, 0], r(d), { L: 0.95, w: 0.34, col: HY, alpha: 0.5 }); if (P.hs) { const hp = V.mul(r(d), 1.15); g.sphere(hp, 0.22, "#eef2f7", 0.45, 8); g.ball(hp, 0.05, "#fff"); } });
    h.p.forEach(d => H.lobe(g, [0, 0, 0], r(d), 1, { L: 0.5, boost: 1, alpha: 0.5 }));
  },
  read(P) { const h = HYB[P.h]; return `<span><b>${P.h.replace("3", "³").replace("2", "²")}</b>: ${h.dirs.length} hybrids + ${h.p.length} p</span><span>angle <b>${h.ang}</b></span><span>${h.shape}</span><span>e.g. ${h.ex}</span>`; }
});
// ethene / ethyne frameworks
const ethene = (g, tw, showP, cloud) => {
  const C1 = [-0.67, 0, 0], C2 = [0.67, 0, 0], th = tw * Math.PI / 180;
  const h1 = [[-1.24, 0.92, 0], [-1.24, -0.92, 0]], h2 = [[1.24, 0.92, 0], [1.24, -0.92, 0]].map(q => V.add(V.rot(V.sub(q, C2), [1, 0, 0], th), C2));
  H.atoms(g, [{ e: "C", p: C1 }, { e: "C", p: C2 }, ...h1.map(p => ({ e: "H", p })), ...h2.map(p => ({ e: "H", p }))], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], { k: K });
  const n2 = V.rot([0, 0, 1], [1, 0, 0], th), ov = Math.cos(th);
  if (cloud && Math.abs(ov) > 0.05) { // one π cloud above and below the σ bond
    for (const s of [1, -1]) g.surf((u, v) => [0.42 * Math.cos(u), 0.15 * Math.sin(u) * Math.cos(v), s * 0.2 + 0.11 * Math.sin(u) * Math.sin(v)], 0, Math.PI, 12, 0, 2 * Math.PI, 16, () => s > 0 ? BL : RD, 0.45 * Math.abs(ov), "rgba(0,0,0,0)");
  } else if (showP) { H.lobe(g, V.mul(C1, K), [0, 0, 1], 1, { L: 0.42, boost: 1, alpha: 0.5 }); H.lobe(g, V.mul(C2, K), n2, 1, { L: 0.42, boost: 1, alpha: 0.5 }); }
  return ov;
};
R({
  id: "pibond", cat: "orb", ch: [1, 7], title: "σ and π bonds in ethene",
  what: "The C=C double bond is one σ bond (sp² lobes meeting head-on along the axis) and one π bond (two p orbitals overlapping side-on, above and below the plane).",
  params: [{ k: "view", l: "Show", opts: [["p", "the two p orbitals"], ["cloud", "the π bond"]], v: "p" }, { k: "tw", l: "Twist one CH₂", min: 0, max: 90, step: 1, v: 0, u: "°", pause: true }],
  look: ["All six atoms lie in one plane, with 120° angles at each carbon (sp²).", "The π electrons sit above and below the plane, away from the nuclei: they are easier to reach than σ electrons, so alkenes react with electrophiles.", "Twisting one end destroys the side-on overlap: at 90° there is no π bond. That costs about 350 kJ mol⁻¹, which is why C=C does not rotate."],
  eq: ["\\text{C=C}: 1\\,\\sigma + 1\\,\\pi,\\ 134\\ \\text{pm}", "\\text{overlap} \\propto \\cos(\\text{twist})"],
  view: { yaw: 0.35, pitch: 0.45, zoom: 1.3 }, anim: false,
  draw(g, P, t, S) { S.ov = ethene(g, P.tw, true, P.view === "cloud"); },
  read(P, t, S) { return `<span>twist <b>${P.tw}°</b></span><span>π overlap <b>${Math.abs(S.ov).toFixed(2)}</b></span>${P.tw >= 89 ? "<span><b>π bond broken</b></span>" : ""}`; }
});
R({
  id: "ethyne", cat: "orb", ch: [1, 9], title: "Ethyne: one σ and two π bonds",
  what: "Each carbon in ethyne is sp. The two leftover p orbitals on each carbon overlap side-on in two planes at 90°, making two π bonds that merge into a cylinder of electron density around the C–C axis.",
  params: [{ k: "v", l: "Show", opts: [["p", "p orbitals"], ["cyl", "the π cylinder"]], v: "p" }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["H–C≡C–H is linear (180°).", "C≡C is 120 pm, the shortest and strongest C–C bond.", "The C–H bond has 50% s character, so the carbanion (acetylide) is relatively stable: ethyne (pKa 25) is far more acidic than ethene or ethane."],
  view: { yaw: 0.4, pitch: 0.35, zoom: 1.3 },
  draw(g, P, t) {
    const r = q => V.rot(q, [1, 0, 0], P.spin ? t * 0.5 : 0);
    H.atoms(g, [{ e: "C", p: [-0.6, 0, 0] }, { e: "C", p: [0.6, 0, 0] }, { e: "H", p: [-1.66, 0, 0] }, { e: "H", p: [1.66, 0, 0] }], [[0, 1, 1], [0, 2, 1], [1, 3, 1]], { k: K });
    if (P.v === "p") for (const x of [-0.6, 0.6]) for (const d of [[0, 1, 0], [0, 0, 1]]) H.lobe(g, [x * K, 0, 0], r(d), 1, { L: 0.36, boost: 1, alpha: 0.45, pos: d[1] ? BL : "#22d3ee", neg: d[1] ? RD : "#fb923c" });
    else g.surf((u, v) => [-0.42 + 0.84 * u, Math.cos(v) * (0.3 + 0.07 * Math.sin(u * Math.PI)), Math.sin(v) * (0.3 + 0.07 * Math.sin(u * Math.PI))], 0, 1, 6, 0, 2 * Math.PI, 20, () => "#60a5fa", 0.35, "rgba(0,0,0,0)");
  },
  read() { return `<span>H–C≡C <b>180°</b></span><span>C≡C <b>120 pm</b></span><span>1 σ + <b>2 π</b></span>`; }
});
// ---------------------------------------------------------------- conjugated chains (Hückel)
const chain = n => { const pts = []; for (let j = 0; j < n; j++) pts.push([(j - (n - 1) / 2) * 1.22, j % 2 ? 0.36 : -0.36, 0]); return pts; };
const huck = n => H.range(n, r => { const c = H.range(n, j => Math.sin((r + 1) * (j + 1) * Math.PI / (n + 1))); const nm = Math.hypot(...c); return { c: c.map(x => x / nm), e: 2 * Math.cos((r + 1) * Math.PI / (n + 1)) }; });
const POLY = { 2: "ethene", 3: "allyl", 4: "buta-1,3-diene", 6: "hexa-1,3,5-triene" };
R({
  id: "polyene", cat: "orb", ch: [14, 30], title: "π molecular orbitals of conjugated chains",
  what: "n p orbitals in a row combine into n π molecular orbitals. The lowest has no nodes; each one up has one more node. Lobe size shows how much each carbon contributes.",
  params: [{ k: "n", l: "System", opts: [[2, "ethene"], [3, "allyl"], [4, "butadiene"], [6, "hexatriene"]], v: 4 }, { k: "mo", l: "Molecular orbital ψ", min: 1, max: 6, step: 1, v: 2 }, { k: "e", l: "Allyl species", opts: [[2, "cation"], [3, "radical"], [4, "anion"]], v: 2 }],
  look: ["Count the nodes (sign changes between neighbouring carbons): ψ1 has 0, ψ2 has 1, and so on.", "Electrons fill from the bottom, two per orbital. Butadiene: ψ1 and ψ2 are full, so ψ2 is the HOMO and ψ3* is the LUMO.", "Hexatriene: HOMO ψ3, LUMO ψ4*. The symmetry of the HOMO at the two ends decides whether an electrocyclic ring closure is conrotatory or disrotatory.", "Allyl ψ2 has a node on the middle carbon: the charge or odd electron of the allyl cation, radical or anion sits on the two end carbons."],
  eq: ["E_r = \\alpha + 2\\beta\\cos\\dfrac{r\\pi}{n+1}", "c_{rj} \\propto \\sin\\dfrac{rj\\pi}{n+1}"],
  view: { yaw: 0.25, pitch: 0.55, zoom: 1.15 }, anim: false,
  draw(g, P, t, S) {
    const n = Number(P.n), M = huck(n), r = Math.min(n, Math.max(1, P.mo)) - 1, X = chain(n);
    S.n = n; S.r = r; S.M = M;
    const A = X.map(p => ({ e: "C", p })), B = H.range(n - 1, j => [j, j + 1, 1]);
    H.atoms(g, A, B, { k: K });
    X.forEach((p, j) => { g.ball(V.mul(p, K), 0.0, "#000"); H.lobe(g, V.mul(p, K), [0, 0, 1], M[r].c[j], { L: 0.5, boost: 1.45, alpha: 0.55 }); });
  },
  read(P, t, S) { const n = S.n, el = n === 3 ? Number(P.e) : n; let left = el; const L = S.M.map((m, i) => { const k = Math.min(2, Math.max(0, left)); left -= k; return { e: m.e, n: k, lab: "ψ" + (i + 1) + (m.e < -1e-6 ? "*" : "") }; });
    const homo = L.map(l => l.n > 0).lastIndexOf(true), nodes = S.r; const tag = S.r === homo ? " (HOMO)" : S.r === homo + 1 ? " (LUMO)" : "";
    return `<span>${POLY[n]}${n === 3 ? " " + ["", "", "cation", "radical", "anion"][el] : ""}: <b>ψ${S.r + 1}${tag}</b></span><span>nodes <b>${nodes}</b></span><span>E = α ${S.M[S.r].e >= 0 ? "+" : "−"} <b>${Math.abs(S.M[S.r].e).toFixed(3)}</b>β</span>${levels(L, S.r, "energy levels")}`; }
});
R({
  id: "benzene", cat: "orb", ch: [15], title: "Benzene's π system",
  what: "Six p orbitals on a flat ring overlap all the way round. The six π electrons fill the three bonding molecular orbitals: a closed shell that makes benzene unusually stable (aromatic).",
  params: [{ k: "v", l: "Show", opts: [["p", "six p orbitals"], ["cloud", "π cloud"], ["mo", "one π MO"]], v: "p" }, { k: "mo", l: "π MO (when shown)", opts: [[0, "ψ1"], [1, "ψ2"], [2, "ψ3"], [3, "ψ4*"], [4, "ψ5*"], [5, "ψ6*"]], v: 0 }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["All C–C bonds are the same length (139 pm), between C–C (154) and C=C (134).", "The π cloud is a ring above and a ring below the plane of the atoms.", "ψ2 and ψ3 have the same energy (degenerate), as do ψ4* and ψ5*. Six electrons exactly fill ψ1–ψ3.", "Hückel's rule: a flat, cyclic, fully conjugated ring with 4n + 2 π electrons (2, 6, 10, ...) is aromatic."],
  eq: ["4n+2\\ \\pi\\ \\text{electrons} \\Rightarrow \\text{aromatic}", "E: \\alpha+2\\beta,\\ \\alpha+\\beta\\ (\\times2),\\ \\alpha-\\beta\\ (\\times2),\\ \\alpha-2\\beta"],
  view: { yaw: 0.2, pitch: 0.75, zoom: 1.25 },
  draw(g, P, t, S) {
    const sp = P.spin ? t * 0.3 : 0, C = H.range(6, j => V.rot([1.39 * Math.cos(j * Math.PI / 3), 1.39 * Math.sin(j * Math.PI / 3), 0], [0, 0, 1], sp));
    const A = [...C.map(p => ({ e: "C", p })), ...C.map(p => ({ e: "H", p: V.mul(p, 2.48 / 1.39) }))], B = [...H.range(6, j => [j, (j + 1) % 6, 1]), ...H.range(6, j => [j, j + 6, 1])];
    H.atoms(g, A, B, { k: K });
    const m = Number(P.mo); S.mo = m;
    if (P.v === "p") C.forEach(p => H.lobe(g, V.mul(p, K), [0, 0, 1], 1, { L: 0.36, boost: 1, alpha: 0.45 }));
    else if (P.v === "cloud") for (const s of [1, -1]) g.surf((u, v) => { const R0 = 1.39 * K, r = 0.13; return [(R0 + r * Math.cos(v)) * Math.cos(u), (R0 + r * Math.cos(v)) * Math.sin(u), s * 0.2 + r * 0.9 * Math.sin(v)]; }, 0, 2 * Math.PI, 30, 0, 2 * Math.PI, 10, () => s > 0 ? BL : RD, 0.42, "rgba(0,0,0,0)");
    else { const c = j => [1 / Math.sqrt(6), Math.cos(j * Math.PI / 3) / Math.sqrt(3), Math.sin(j * Math.PI / 3) / Math.sqrt(3), Math.cos(2 * j * Math.PI / 3) / Math.sqrt(3), Math.sin(2 * j * Math.PI / 3) / Math.sqrt(3), (j % 2 ? -1 : 1) / Math.sqrt(6)][m];
      C.forEach((p, j) => H.lobe(g, V.mul(p, K), [0, 0, 1], c(j), { L: 0.5, boost: 1.35, alpha: 0.55 })); }
  },
  read(P, t, S) { const E = [2, 1, 1, -1, -1, -2]; return `${P.v === "mo" ? `<span><b>ψ${S.mo + 1}${S.mo > 2 ? "*" : ""}</b> · ${S.mo < 3 ? "bonding" : "antibonding"}</span>` : "<span>6 π electrons</span>"}<span>C–C <b>139 pm</b></span>${levels(E.map((e, i) => ({ e, n: i < 3 ? 2 : 0, lab: "ψ" + (i + 1) + (i > 2 ? "*" : "") })), P.v === "mo" ? S.mo : -1, "benzene π levels")}`; }
});
R({
  id: "fmo", cat: "orb", ch: [14, 30], title: "Frontier orbitals of the Diels–Alder reaction",
  what: "In a thermal Diels–Alder reaction the diene's HOMO (ψ2) meets the dienophile's LUMO (π*). Their lobes match in phase at both ends, so both new σ bonds can form at once: the reaction is symmetry-allowed.",
  params: [{ k: "d", l: "Distance apart", min: 1.6, max: 4, step: 0.05, v: 3.2, u: "Å" }, { k: "auto", l: "Bring them together", bool: true, v: true }],
  look: ["Blue meets blue and red meets red at both ends: in-phase (bonding) overlap at both new bonds.", "Butadiene's HOMO ψ2 has one node, in the middle; ethene's LUMO π* also has one node, in the middle. That is why the symmetries match.", "The reaction is suprafacial on both components: both new bonds form on the same face of each π system."],
  view: { yaw: 0.6, pitch: 0.35, zoom: 1.1 },
  draw(g, P, t, S) {
    const d = P.auto ? 3.6 - 1.7 * H.ease((Math.sin(t * 0.8) + 1) / 2) : P.d; S.d = d;
    const dn = [[-1.85, -0.65, 0], [-0.68, 0.65, 0], [0.68, 0.65, 0], [1.85, -0.65, 0]].map(p => [p[0], p[1], d / 2]); // diene above (s-cis)
    const de = [[-0.67, -0.65, 0], [0.67, -0.65, 0]].map(p => [p[0] * 2.75, p[1], -d / 2]); // dienophile below, termini under C1 and C4
    H.atoms(g, dn.map(p => ({ e: "C", p })), [[0, 1, 2], [1, 2, 1], [2, 3, 2]], { k: K });
    H.atoms(g, de.map(p => ({ e: "C", p })), [[0, 1, 2]], { k: K });
    const homo = huck(4)[1].c, lumo = [0.707, -0.707];
    dn.forEach((p, j) => H.lobe(g, V.mul(p, K), [0, 0, 1], homo[j], { L: 0.42, boost: 1.4, alpha: 0.55 }));
    de.forEach((p, j) => H.lobe(g, V.mul(p, K), [0, 0, 1], lumo[j], { L: 0.42, boost: 1.4, alpha: 0.55 }));
    if (d < 2.6) [[dn[0], de[0]], [dn[3], de[1]]].forEach(([a, b]) => g.seg(V.mul(a, K), V.mul(b, K), "#34d399", 3, 0.9, [5, 4]));
    g.text(V.mul([0, 1.4, d / 2], K), "diene HOMO ψ2", "#e6e8ee", 12, true); g.text(V.mul([0, -1.5, -d / 2], K), "dienophile LUMO π*", "#e6e8ee", 12, true);
  },
  read(P, t, S) { return `<span>separation <b>${S.d.toFixed(1)} Å</b></span><span>ends: <b>in phase ✓</b></span><span>thermal [4+2]: <b>allowed</b></span>`; }
});
R({
  id: "carbonyl", cat: "orb", ch: [19], title: "The C=O π* orbital and nucleophilic attack",
  what: "The C=O π bond is polarised toward oxygen; its empty π* orbital is larger on carbon. A nucleophile's lone pair feeds into π* from above the plane, at about 105° to the C=O bond.",
  params: [{ k: "o", l: "Orbital", opts: [["pi", "π (filled)"], ["pis", "π* (empty, LUMO)"]], v: "pis" }, { k: "nu", l: "Show the nucleophile's path", bool: true, v: true }],
  look: ["π is bigger on O (more electronegative), so the electrons are pulled toward oxygen: C is δ+.", "π* is bigger on C, so the nucleophile bonds to carbon.", "The nucleophile comes in from above or below the planar sp² carbon, not along the C=O axis, at roughly 105° to the C=O.", "As the new bond forms, carbon becomes sp³ and tetrahedral, and the π electrons end up on oxygen as an alkoxide."],
  eq: ["\\text{Nu}^- + \\text{R}_2\\text{C=O} \\rightarrow \\text{R}_2\\text{C(Nu)–O}^-"],
  view: { yaw: 0.55, pitch: 0.3, zoom: 1.4 },
  draw(g, P, t) {
    const A = [{ e: "C", p: [0, 0, 0], q: "δ+" }, { e: "O", p: [1.21, 0, 0], q: "δ−" }, { e: "H", p: [-0.55, 0.94, 0] }, { e: "H", p: [-0.55, -0.94, 0] }];
    H.atoms(g, A, [[0, 1, 2], [0, 2, 1], [0, 3, 1]], { k: K });
    const pi = P.o === "pi" ? [0.45, 0.8] : [0.8, -0.45];
    H.lobe(g, [0, 0, 0], [0, 0, 1], pi[0], { L: 0.5, boost: 1.5, alpha: 0.55 }); H.lobe(g, [1.21 * K, 0, 0], [0, 0, 1], pi[1], { L: 0.5, boost: 1.5, alpha: 0.55 });
    if (P.nu) { const a = 105 * Math.PI / 180, dir = [Math.cos(a), 0, Math.sin(a)], f = (t * 0.4) % 1, far = V.mul(dir, 3.0 * K), near = V.mul(dir, 1.2 * K);
      g.seg([0, 0, 0], V.mul([1, 0, 0], 0.55), "rgba(255,255,255,.25)", 1, 1, [3, 3]); g.seg([0, 0, 0], far, "rgba(52,211,153,.5)", 2, 1, [5, 4]);
      const pos = V.lerp(far, near, H.ease(f)); g.ball(pos, 0.11, "#34d399"); g.text(V.add(pos, [0, 0, 0.18]), "Nu:⁻", "#34d399", 12, true);
      const arc = H.range(21, i => { const th = a * i / 20; return V.mul([Math.cos(th), 0, Math.sin(th)], 0.3); }); g.line(arc, "#f5c542", 1.5, 0.9); g.text(V.mul([Math.cos(a / 2), 0, Math.sin(a / 2)], 0.42), "≈105°", "#f5c542", 11, true); }
  },
  read(P) { return `<span><b>${P.o === "pi" ? "π: bigger on O" : "π*: bigger on C"}</b></span><span>attack angle <b>≈105°</b> to C=O</span>`; }
});
R({
  id: "sn2orb", cat: "orb", ch: [11], title: "Why SN2 attack comes from the back",
  what: "The nucleophile's lone pair must feed into the empty C–X σ* orbital. The big lobe of σ* points out of the back of the carbon, directly opposite the leaving group.",
  params: [{ k: "o", l: "Show", opts: [["ss", "σ* (C–Br)"], ["s", "σ (C–Br)"]], v: "ss" }],
  look: ["σ* has a node between C and Br and a large lobe behind carbon.", "Attack from the front would meet the electron-rich leaving group and the node: no good overlap.", "Backside attack is why SN2 always gives inversion of configuration (Walden inversion)."],
  view: { yaw: 0.5, pitch: 0.3, zoom: 1.3 },
  draw(g, P, t) {
    const C = [0, 0, 0], Br = [1.94, 0, 0], hs = H.tri([1, 0, 0], 109.5, 0).map(d => V.mul(d, 1.09));
    H.atoms(g, [{ e: "C", p: C }, { e: "Br", p: Br }, ...hs.map(p => ({ e: "H", p }))], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], { k: K });
    if (P.o === "ss") { H.hyb(g, [0, 0, 0], [-1, 0, 0], { L: 0.85, w: 0.32, col: BL, alpha: 0.5, back: false }); H.hyb(g, V.mul(Br, K), [1, 0, 0], { L: 0.45, w: 0.26, col: RD, alpha: 0.5, back: false }); H.hyb(g, [0, 0, 0], [1, 0, 0], { L: 0.2, w: 0.16, col: RD, alpha: 0.4, back: false }); H.hyb(g, V.mul(Br, K), [-1, 0, 0], { L: 0.18, w: 0.16, col: BL, alpha: 0.4, back: false }); }
    else { g.surf((u, v) => [0.05 + 0.6 * u, Math.cos(v) * 0.17 * Math.sin(u * Math.PI), Math.sin(v) * 0.17 * Math.sin(u * Math.PI)], 0, 1, 10, 0, 2 * Math.PI, 16, () => BL, 0.45, "rgba(0,0,0,0)"); }
    const f = (t * 0.4) % 1, p = V.lerp([-3.2 * K, 0, 0], [-1.9 * K, 0, 0], H.ease(f)); g.ball(p, 0.1, "#34d399"); g.text(V.add(p, [0, 0, 0.18]), "Nu:⁻", "#34d399", 12, true);
  },
  read(P) { return `<span><b>${P.o === "ss" ? "σ* (empty)" : "σ (full)"}</b></span><span>attack at <b>180°</b> to the leaving group</span>`; }
});
