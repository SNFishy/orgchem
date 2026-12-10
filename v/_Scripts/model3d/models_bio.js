// Biomolecules: amino acids, the peptide bond, α helix and β sheet, DNA base pairs and the double helix, micelles and membranes.
const V = H.V, K = 0.3;
const nb = (G, i) => G.b.filter(b => b[0] === i || b[1] === i).map(b => b[0] === i ? b[1] : b[0]);
const AAS = [["Gly", "glycine"], ["Ala", "alanine"], ["Val", "valine"], ["Leu", "leucine"], ["Pro", "proline"], ["Phe", "phenylalanine"], ["Trp", "tryptophan"], ["Met", "methionine"], ["Ser", "serine"], ["Cys", "cysteine"], ["Tyr", "tyrosine"], ["Asp", "aspartate"], ["Lys", "lysine"], ["His", "histidine"]];
const KIND = { Gly: "non-polar", Ala: "non-polar", Val: "non-polar", Leu: "non-polar", Pro: "non-polar (cyclic)", Phe: "non-polar, aromatic", Trp: "non-polar, aromatic", Met: "non-polar", Ser: "polar, neutral", Cys: "polar, neutral", Tyr: "polar, aromatic", Asp: "acidic (negative at pH 7)", Lys: "basic (positive at pH 7)", His: "basic, aromatic" };
function backbone(G) { // carboxylate C, Cα, N
  const cc = G.e.findIndex((e, i) => e === "C" && nb(G, i).filter(j => G.e[j] === "O").length === 2 && nb(G, i).some(j => G.q[j] < 0) && nb(G, i).some(j => G.e[j] === "C" && nb(G, j).some(k => G.e[k] === "N")));
  const ca = nb(G, cc).find(j => G.e[j] === "C" && nb(G, j).some(k => G.e[k] === "N")), n = nb(G, ca).find(k => G.e[k] === "N");
  const set = new Set([cc, ca, n, ...nb(G, cc), ...nb(G, ca).filter(k => G.e[k] === "H"), ...nb(G, n).filter(k => G.e[k] === "H")]);
  return { cc, ca, n, set };
}
R({
  id: "aa", cat: "bio", ch: [26], title: "Amino acids in 3D",
  what: "Every amino acid has the same backbone, H₃N⁺–CH–CO₂⁻ at pH 7, plus a side chain R (gold). All except glycine have a chirality centre at Cα, and the ones in proteins are L.",
  params: [{ k: "a", l: "Amino acid", opts: AAS.map(a => [a[0], a[0]]), v: "Ala" }, { k: "spin", l: "Turn", bool: true, v: true }, { k: "lab", l: "Label Cα with R/S", bool: true, v: true }],
  look: ["At pH 7 the amino group is protonated (+) and the carboxyl group is deprotonated (−): the zwitterion.", "Glycine (R = H) is the only achiral one.", "L-amino acids are (S) at Cα, except cysteine, which is (R) because the sulfur in its side chain outranks the carboxylate carbon.", "Proline's side chain loops back onto the nitrogen, so it is a secondary amine and makes kinks in protein chains."],
  eq: ["\\text{H}_3\\text{N}^+\\text{–CHR–CO}_2^-", "pI = \\tfrac{1}{2}(pK_{a1} + pK_{a2})\\ \\text{(neutral side chain)}"],
  view: { yaw: 0.4, pitch: 0.35, zoom: 1.15 },
  draw(g, P, t, S) {
    const key = "aa_" + P.a, G = H.G[key]; if (!G) return; const bb = backbone(G), hl = {}, lab = {};
    G.e.forEach((e, i) => { if (!bb.set.has(i)) hl[i] = e === "H" ? "#fde68a" : "#f5c542"; });
    hl[bb.ca] = "#e6e8ee"; if (P.lab && G.cip[String(bb.ca)]) lab[bb.ca] = "Cα (" + G.cip[String(bb.ca)] + ")"; else if (P.lab) lab[bb.ca] = "Cα";
    H.geo(g, key, { k: K, hl, lab, tf: q => V.rot(V.sub(q, G.x[bb.ca]), [0, 0, 1], P.spin ? t * 0.4 : 0) });
    S.cip = G.cip[String(bb.ca)] || "achiral"; S.kind = KIND[P.a];
  },
  read(P, t, S) { return `<span><b>${AAS.find(a => a[0] === P.a)[1]}</b></span><span>side chain: <b>${S.kind}</b></span><span>Cα: <b>${S.cip}</b></span>`; }
});
R({
  id: "peptide", cat: "bio", ch: [26], title: "The peptide bond is flat",
  what: "In a dipeptide the amide C–N bond has partial double-bond character (the N lone pair is delocalised onto the C=O), so six atoms lie in one rigid plane.",
  params: [{ k: "plane", l: "Show the amide plane", bool: true, v: true }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["Gly-Ala: the gold plane holds Cα, C, O, N, H and the next Cα.", "Rotation about the C–N amide bond is restricted, so a protein backbone can only turn at the Cα atoms.", "The amide N is not basic: its lone pair is tied up in resonance with the C=O."],
  view: { yaw: 0.3, pitch: 0.4, zoom: 1.1 },
  draw(g, P, t, S) {
    const G = H.G.glyala; if (!G) return;
    const cN = G.e.findIndex((e, i) => e === "N" && !G.q[i]), cC = nb(G, cN).find(j => G.e[j] === "C" && nb(G, j).some(k => G.e[k] === "O" && G.b.some(b => ((b[0] === j && b[1] === k) || (b[1] === j && b[0] === k)) && b[2] === 2)));
    const O = nb(G, cC).find(k => G.e[k] === "O"), ca1 = nb(G, cC).find(k => G.e[k] === "C"), ca2 = nb(G, cN).find(k => G.e[k] === "C" && k !== cC), hN = nb(G, cN).find(k => G.e[k] === "H");
    const c = V.mul(V.add(G.x[cC], G.x[cN]), 0.5), tf = q => V.rot(V.sub(q, c), [0, 0, 1], P.spin ? t * 0.35 : 0);
    const hl = { [cC]: "#f5c542", [cN]: "#f5c542" };
    H.geo(g, "glyala", { k: K, tf, hl });
    if (P.plane) g.poly([ca1, cC, O, cC, cN, ca2, cN, hN].filter((x, i, a) => true).map(i => V.mul(tf(G.x[i]), K)).filter((_, i) => [0, 2, 5, 7].includes(i)), "rgba(245,197,66,.18)", 1, "rgba(245,197,66,.5)", 1);
    S.cn = V.len(V.sub(G.x[cC], G.x[cN]));
  },
  read(P, t, S) { return `<span>amide C–N <b>${S.cn.toFixed(2)} Å</b> (model)</span><span>typical C–N 1.47 Å · C=N 1.27 Å</span>`; }
});
R({
  id: "helix", cat: "bio", ch: [26], title: "The α helix",
  what: "A right-handed coil of the protein backbone, held by hydrogen bonds from each C=O to the N–H four residues further along.",
  params: [{ k: "n", l: "Residues", min: 8, max: 22, step: 1, v: 16 }, { k: "hb", l: "Show hydrogen bonds", bool: true, v: true }, { k: "sc", l: "Show side chains", bool: true, v: true }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["3.6 residues per turn; each turn rises 5.4 Å along the axis.", "Every C=O points along the axis to the N–H of residue i + 4 (dashed green).", "Side chains (gold) point outward from the helix, so they decide how the helix packs against the rest of the protein."],
  eq: ["3.6\\ \\text{residues per turn},\\ 1.5\\ \\text{Å per residue},\\ 5.4\\ \\text{Å per turn}"],
  view: { yaw: 0.3, pitch: 0.1, zoom: 1 },
  draw(g, P, t) {
    const n = P.n, k = 0.11, sp = P.spin ? t * 0.35 : 0, z0 = -(n - 1) * 1.5 / 2;
    const ca = i => V.rot([2.3 * Math.cos(i * 100 * Math.PI / 180), 2.3 * Math.sin(i * 100 * Math.PI / 180), z0 + i * 1.5], [0, 0, 1], sp);
    const A = [], B = []; const idx = { ca: [], c: [], o: [], n: [] };
    for (let i = 0; i < n; i++) { idx.ca[i] = A.length; A.push({ e: "C", p: ca(i), hl: "#cbd5e1" }); }
    for (let i = 0; i < n - 1; i++) { const a = ca(i), b = ca(i + 1), cp = V.lerp(a, b, 0.33), np = V.lerp(a, b, 0.67);
      idx.c[i] = A.length; A.push({ e: "C", p: cp }); idx.o[i] = A.length; A.push({ e: "O", p: V.add(cp, [0, 0, 1.2]) }); idx.n[i + 1] = A.length; A.push({ e: "N", p: np });
      B.push([idx.ca[i], idx.c[i], 1], [idx.c[i], idx.o[i], 2], [idx.c[i], idx.n[i + 1], 1], [idx.n[i + 1], idx.ca[i + 1], 1]); }
    if (P.sc) for (let i = 0; i < n; i++) { const p = ca(i), out = V.norm([p[0], p[1], 0]); A.push({ e: "C", p: V.add(p, V.add(V.mul(out, 1.5), [0, 0, -0.5])), hl: "#f5c542" }); B.push([idx.ca[i], A.length - 1, 1]); }
    H.atoms(g, A, B, { k, sw: 3.5, rs: 0.9 });
    if (P.hb) for (let i = 0; i + 4 < n; i++) if (idx.o[i] != null && idx.n[i + 4] != null) g.seg(V.mul(A[idx.o[i]].p, k), V.mul(A[idx.n[i + 4]].p, k), "#34d399", 1.8, 0.85, [3, 4]);
  },
  read(P) { return `<span><b>${P.n}</b> residues ≈ <b>${(P.n / 3.6).toFixed(1)}</b> turns</span><span>H bonds <b>i → i + 4</b></span>`; }
});
R({
  id: "sheet", cat: "bio", ch: [26], title: "The β-pleated sheet",
  what: "Extended chains lie side by side, joined by C=O···H–N hydrogen bonds between neighbouring strands. The sheet is pleated like a folded fan.",
  params: [{ k: "s", l: "Strands", min: 2, max: 4, step: 1, v: 3 }, { k: "anti", l: "Antiparallel", bool: true, v: true }],
  look: ["Here neighbouring strands run in opposite directions (antiparallel); parallel sheets also exist.", "Side chains (gold) stick out alternately above and below the sheet.", "Silk fibroin is mostly β sheet, which is why silk is strong but not stretchy."],
  view: { yaw: 0.25, pitch: 0.85, zoom: 0.95 }, anim: false,
  draw(g, P) {
    const k = 0.1, L = 6, A = [], B = [], ns = P.s;
    for (let s = 0; s < ns; s++) { const y = (s - (ns - 1) / 2) * 4.8, dir = P.anti && s % 2 ? -1 : 1, base = A.length;
      for (let i = 0; i < L; i++) { const x = (i - (L - 1) / 2) * 3.4 * dir, z = i % 2 ? 0.45 : -0.45; A.push({ e: "C", p: [x, y, z], hl: "#cbd5e1" }); if (i) B.push([A.length - 2 - (i > 1 ? 1 : 0) * 0, A.length - 1, 1]); }
      // carbonyls / NH between Cα: alternate pointing ±y
      for (let i = 0; i < L - 1; i++) { const a = A[base + i].p, b = A[base + i + 1].p, m = V.lerp(a, b, 0.5), sg = i % 2 ? 1 : -1; A.push({ e: i % 2 ? "O" : "N", p: V.add(m, [0, sg * 1.2, 0]) }); B.push([base + i, A.length - 1, 0.95]); }
      for (let i = 0; i < L; i++) { const a = A[base + i].p; A.push({ e: "C", p: V.add(a, [0, 0, a[2] > 0 ? 1.5 : -1.5]), hl: "#f5c542" }); B.push([base + i, A.length - 1, 1]); }
    }
    // backbone bonds were pushed inline; draw them as a chain per strand
    H.atoms(g, A, B.filter(b => b[2] === 1 || b[2] === 0.95).map(b => [b[0], b[1], 1]), { k, sw: 3.5 });
    for (let s = 0; s + 1 < ns; s++) for (let x = -7; x <= 7; x += 3.4) { const y0 = (s - (ns - 1) / 2) * 4.8; g.seg(V.mul([x, y0 + 1.25, 0], k), V.mul([x, y0 + 4.8 - 1.25, 0], k), "#34d399", 1.8, 0.85, [3, 4]); }
  },
  read(P) { return `<span><b>${P.s}</b> strands, ${P.anti ? "antiparallel" : "parallel"}</span><span>H bonds between strands</span>`; }
});
R({
  id: "basepair", cat: "bio", ch: [28], title: "DNA base pairs: A–T and G–C",
  what: "Watson–Crick pairs: adenine with thymine (two hydrogen bonds) and guanine with cytosine (three). The pairs are flat and almost the same width, so either fits inside the double helix.",
  params: [{ k: "p", l: "Pair", opts: [["bp_AT", "A–T"], ["bp_GC", "G–C"]], v: "bp_GC" }, { k: "spin", l: "Tilt back and forth", bool: true, v: false }],
  look: ["Dashed green lines are hydrogen bonds between N–H and N or O=C, each about 2.9 Å from donor atom to acceptor atom.", "G–C has three hydrogen bonds and A–T two, so G–C-rich DNA is harder to separate (higher melting temperature).", "The methyl groups (sugar positions in real DNA) stick out on the same side: that is where the backbone attaches.", "The bases are shown as 9-methyl purines and 1-methyl pyrimidines; the methyl stands in for the sugar."],
  view: { yaw: 0, pitch: 1.45, zoom: 1.15 },
  draw(g, P, t) {
    const G = H.G[P.p]; if (!G) return; const tf = q => V.rot(q, [1, 0, 0], P.spin ? Math.sin(t * 0.8) * 0.5 : 0);
    H.geo(g, P.p, { k: K * 0.85, tf });
    for (const [i, j, d] of G.hb) { const a = V.mul(tf(G.x[i]), K * 0.85), b = V.mul(tf(G.x[j]), K * 0.85); g.seg(a, b, "#34d399", 2.5, 0.95, [4, 4]); g.text(V.add(V.lerp(a, b, 0.5), [0, 0, 0.12]), d.toFixed(1) + " Å", "#34d399", 11, true); }
    g.text(V.mul(tf([G.x[0][0] < 0 ? -5.5 : 5.5, 3.2, 0]), K * 0.85), P.p === "bp_AT" ? "A" : "G", "#f5c542", 16, true);
  },
  read(P) { return `<span><b>${P.p === "bp_AT" ? "A–T: 2" : "G–C: 3"}</b> hydrogen bonds</span><span>N···O / N···N ≈ <b>2.9 Å</b></span>`; }
});
const SEQ = "ATGCGTACGATCGGCTAATGCCGTA";
R({
  id: "dna", cat: "bio", ch: [28], title: "The DNA double helix",
  what: "Two antiparallel sugar–phosphate backbones wind round a common axis, with the base pairs stacked like the steps of a spiral staircase.",
  params: [{ k: "n", l: "Base pairs", min: 10, max: 25, step: 1, v: 20 }, { k: "grooves", l: "Mark the grooves", bool: true, v: true }, { k: "spin", l: "Turn", bool: true, v: true }],
  look: ["About 10 base pairs per turn and 34 Å per turn; the helix is 20 Å wide.", "The backbones are not opposite each other, so the surface has a wide major groove (12 Å) and a narrow minor groove (6 Å). Proteins read the sequence through the grooves.", "Each strand runs 5′ → 3′ in the opposite direction to its partner (antiparallel).", "Colours: A orange, T blue, G green, C purple."],
  eq: ["3.4\\ \\text{Å per base pair},\\ 10\\ \\text{bp per turn},\\ 34\\ \\text{Å per turn}"],
  view: { yaw: 0.3, pitch: 0.05, zoom: 1.05 },
  draw(g, P, t) {
    const k = 0.045, n = P.n, sp = P.spin ? t * 0.3 : 0, off = 150 * Math.PI / 180, z0 = -(n - 1) * 3.4 / 2;
    const col = { A: "#fb923c", T: "#60a5fa", G: "#34d399", C: "#a78bfa" }, pair = { A: "T", T: "A", G: "C", C: "G" };
    const pt = (i, s) => { const a = i * 36 * Math.PI / 180 + sp + (s ? off : 0); return [10 * Math.cos(a), 10 * Math.sin(a), z0 + i * 3.4]; };
    for (const s of [0, 1]) { const pts = H.range((n - 1) * 6 + 1, j => { const i = j / 6, a = i * 36 * Math.PI / 180 + sp + (s ? off : 0); return V.mul([10 * Math.cos(a), 10 * Math.sin(a), z0 + i * 3.4], k); }); g.line(pts, s ? "#fda4af" : "#fcd34d", 5, 0.95); }
    for (let i = 0; i < n; i++) { const b = SEQ[i % SEQ.length], a = V.mul(pt(i, 0), k), c = V.mul(pt(i, 1), k), m = V.lerp(a, c, 0.5);
      g.seg(a, m, col[b], 5, 0.95); g.seg(m, c, col[pair[b]], 5, 0.95); g.ball(a, 0.06, "#fcd34d"); g.ball(c, 0.06, "#fda4af"); }
    if (P.grooves) { const i = Math.floor(n / 2); const a1 = pt(i, 0), a2 = pt(i, 1); const mid = V.mul(V.norm([(a1[0] + a2[0]), (a1[1] + a2[1]), 0]), 11.5); g.text(V.mul([mid[0], mid[1], a1[2]], k), "minor groove", "#e6e8ee", 11, true); g.text(V.mul([-mid[0], -mid[1], a1[2] + 6], k), "major groove", "#e6e8ee", 11, true); }
    g.text(V.mul([0, 0, z0 - 4], k), "5′ → 3′ / 3′ ← 5′", "#8b93a7", 11);
  },
  read(P) { return `<span><b>${P.n}</b> bp ≈ <b>${(P.n / 10).toFixed(1)}</b> turns · <b>${(P.n * 3.4).toFixed(0)} Å</b> long</span><span>width <b>20 Å</b></span>`; }
});
const fib = n => H.range(n, i => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), th = i * Math.PI * (3 - Math.sqrt(5)); return [r * Math.cos(th), y, r * Math.sin(th)]; });
R({
  id: "micelle", cat: "bio", ch: [27], title: "Soap micelles and lipid bilayers",
  what: "Soap and phospholipid molecules have a polar, water-loving head and long non-polar tails. In water they hide their tails: soaps form spherical micelles, phospholipids form the double layer of a cell membrane.",
  params: [{ k: "m", l: "Structure", opts: [["mic", "soap micelle"], ["bi", "lipid bilayer"]], v: "mic" }, { k: "grease", l: "Grease inside (micelle)", bool: true, v: true }, { k: "cut", l: "Cut away the front", bool: true, v: true }],
  look: ["Carboxylate (or phosphate) heads (red) face the water; the hydrocarbon tails (grey) pack together inside.", "A soap micelle dissolves grease (gold) in its non-polar core, and the charged surface lets it wash away in water.", "A phospholipid has two tails, too bulky for a sphere, so it forms a sheet two molecules thick: the bilayer of every cell membrane."],
  view: { yaw: 0.5, pitch: 0.3, zoom: 1.05 },
  draw(g, P, t) {
    const sp = t * 0.25;
    if (P.m === "mic") { const D = fib(70), R0 = 1.55;
      if (P.grease) g.sphere([0, 0, 0], 0.42, "#f5c542", 0.55, 10);
      D.forEach((d0, i) => { const d = V.rot(d0, [0, 0, 1], sp); if (P.cut && d[1] < -0.25) return; const head = V.mul(d, R0); g.ball(head, 0.1, "#f43f5e"); const pts = H.range(9, j => { const r = R0 - 0.13 - j * 0.12; const w = (j % 2 ? 0.035 : -0.035); return V.add(V.mul(d, r), V.mul(V.perp(d), w)); }); g.line(pts, "#9aa3b5", 2.2, 0.9); });
    } else { const N = 7, L = 0.42;
      for (const lf of [1, -1]) for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const x = (a - (N - 1) / 2) * L, y = (b - (N - 1) / 2) * L; if (P.cut && y < -0.6) continue; const p0 = V.rot([x, y, lf * 1.0], [0, 0, 1], sp * 0.5);
        g.ball(p0, 0.1, "#f43f5e"); for (const dx of [-0.06, 0.06]) { const pts = H.range(8, j => V.add(p0, V.rot([dx + (j % 2 ? 0.02 : -0.02), 0, -lf * (0.12 + j * 0.11)], [0, 0, 1], sp * 0.5))); g.line(pts, "#9aa3b5", 1.8, 0.9); } }
      g.text([1.9, 0, 1.25], "water", "#60a5fa", 12, true); g.text([1.9, 0, 0], "non-polar core", "#9aa3b5", 11); g.text([1.9, 0, -1.25], "water", "#60a5fa", 12, true); }
  },
  read(P) { return P.m === "mic" ? `<span>heads out, tails in</span><span>grease dissolved in the core</span>` : `<span>bilayer ≈ <b>2 molecules</b> thick</span><span>polar heads face water on both sides</span>`; }
});
