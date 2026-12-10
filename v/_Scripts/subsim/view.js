// SN1 / SN2 / E1 / E2 simulator.  await dv.view("_Scripts/subsim")
// Rules follow the book's summary (Ch. 11.12). Bar sizes are a rule-of-thumb guide, not measured yields,
// except where a book percentage is quoted.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx;
  const SUB = {
    me: { lab: "Methyl", ex: "CH₃Br", nm: "bromomethane", R: "methyl", alk: null, beta: false },
    p1: { lab: "Primary (1°)", ex: "CH₃CH₂CH₂CH₂Br", nm: "1-bromobutane", R: "butyl", alk: "but-1-ene", beta: true },
    bz: { lab: "1° benzylic", ex: "C₆H₅CH₂Br", nm: "(bromomethyl)benzene", R: "benzyl", alk: null, beta: false },
    s2: { lab: "Secondary (2°)", ex: "(R)-CH₃CH₂CHBrCH₃", nm: "(R)-2-bromobutane", R: "butan-2-yl", alk: "but-2-ene (major, Zaitsev) + but-1-ene", beta: true },
    t3: { lab: "Tertiary (3°)", ex: "(CH₃)₃CBr", nm: "2-bromo-2-methylpropane", R: "tert-butyl", alk: "2-methylpropene", beta: true },
  };
  const NU = {
    nuc: { lab: "Good nucleophile, weak base", ex: "NaCN, NaI, NaN₃, NaSR", g: "CN", pn: { CN: "nitrile" } },
    base: { lab: "Strong base and nucleophile", ex: "NaOH or NaOCH₂CH₃", g: "OEt", pn: {} },
    bulky: { lab: "Strong bulky base", ex: "KOC(CH₃)₃", g: "OtBu", pn: {} },
    weak: { lab: "Weak nucleophile (solvent only)", ex: "H₂O or ethanol, no added base", g: "OH", pn: {} },
  };
  const SOLV = { aprotic: "Polar aprotic (DMSO, DMF, propanone)", protic: "Polar protic (water, ethanol)" };
  let s = "s2", n = "base", sv = "protic", heat = false;
  const root = dv.container.createDiv({ cls: "ex ss" });
  const opt = (k, obj, cur) => Object.entries(obj).map(([id, o]) => `<button class="ex-chip ${id === cur ? "is-on" : ""}" data-k="${k}" data-v="${id}" style="--c:#22d3ee">${X.esc(typeof o === "string" ? o : o.lab)}</button>`).join("");
  const COL = { SN2: "#60a5fa", SN1: "#a78bfa", E2: "#f472b6", E1: "#fb923c" };
  const decide = () => {
    const S = SUB[s], P = {}; const why = []; let note = "", book = "";
    const prot = sv === "protic";
    if (s === "me") {
      if (n === "weak") { why.push("Water or ethanol is a weak nucleophile and a methyl cation is far too unstable for SN1, so there is essentially no reaction."); }
      else { P.SN2 = 100; why.push("Methyl halides have no β-hydrogens (so no elimination) and no stable cation (so no SN1): <b>SN2 only</b> (book 11.12)."); }
    } else if (s === "p1") {
      if (n === "nuc") { P.SN2 = 100; why.push("1° + good nucleophile → <b>SN2</b>. The back face is open."); }
      else if (n === "base") { P.SN2 = 85; P.E2 = 15; why.push("1° + a strong, unhindered base still mostly gives <b>SN2</b>; a little E2 competes."); }
      else if (n === "bulky") { P.E2 = 85; P.SN2 = 15; why.push("1° + strong <b>bulky</b> base such as KOC(CH₃)₃ → <b>E2</b> (book 11.12): it is too big to reach the back of the carbon, but can still remove a β-H."); }
      else { why.push("A 1° cation is too unstable for SN1/E1 and water is too weak a nucleophile for a useful SN2: very slow."); }
    } else if (s === "bz") {
      if (n === "weak") { P.SN1 = 100; why.push("Benzylic halides ionise easily because the cation is resonance-stabilised by the ring, so even a 1° benzylic halide reacts by <b>SN1</b> in a protic solvent."); }
      else { P.SN2 = 100; why.push("1° benzylic + nucleophile → fast <b>SN2</b> (the ring also stabilises the SN2 transition state). There is no β-H on the ring side, so no elimination."); }
    } else if (s === "s2") {
      if (n === "nuc") { P.SN2 = prot ? 80 : 95; P.E2 = prot ? 20 : 5; why.push(`2° + weakly basic nucleophile${prot ? "" : " in a polar aprotic solvent"} → <b>SN2</b> with inversion (book 11.12).`); if (prot) why.push("A protic solvent cages the nucleophile with hydrogen bonds, so SN2 is slower here than in DMSO."); }
      else if (n === "base") { P.E2 = 80; P.SN2 = 20; why.push("2° + strong base → <b>E2</b> (book 11.12)."); book = "Book data: 2-bromobutane + NaOEt in ethanol gives but-2-ene 81% and but-1-ene 19% (Zaitsev's rule)."; }
      else if (n === "bulky") { P.E2 = 95; P.SN2 = 5; why.push("2° + bulky base → <b>E2</b> almost entirely; SN2 is blocked."); }
      else { P.SN1 = 50; P.E1 = 50; why.push("A plain 2° cation is not very stable. The book says SN1/E1 needs an allylic or benzylic 2° substrate, so this is <b>very slow</b>: a little SN1 + E1 mixture at best."); note = "slow"; }
    } else if (s === "t3") {
      if (n === "base" || n === "bulky") { P.E2 = 100; why.push("3° + strong base → <b>E2</b> (book 11.12). SN2 never happens at a 3° carbon: the back face is blocked."); }
      else if (n === "nuc") { P.SN1 = prot ? 60 : 40; P.E1 = prot ? 40 : 60; why.push("3° never reacts by SN2. With a weakly basic nucleophile it ionises: <b>SN1 + E1</b>, best in a protic solvent."); if (!prot) why.push("Without a protic solvent to stabilise the ions, ionisation is slow."); }
      else { P.SN1 = 64; P.E1 = 36; why.push("3° in a neutral protic solvent → <b>SN1 + E1 together</b> (book 11.12). Both go through the same carbocation."); book = "Book data: (CH₃)₃CCl in 80% aqueous ethanol gives 64% alcohol and 36% alkene."; }
    }
    if (heat && (P.E2 || P.E1 || P.SN1 || P.SN2) && S.beta) {
      for (const [a, b] of [["SN2", "E2"], ["SN1", "E1"]]) if (P[a] && (P[b] !== undefined || a === "SN1")) { const m = Math.round(P[a] * 0.4); P[a] -= m; P[b] = (P[b] || 0) + m; }
      why.push("Heating favours elimination: it makes more molecules (higher entropy), and the −TΔS term matters more at high temperature.");
    }
    if (!S.beta && (P.E2 || P.E1)) { for (const e of ["E2", "E1"]) delete P[e]; }
    return { P, why, note, book };
  };
  const PROD = { // substitution product names [substrate][reagent]
    me: { nuc: "ethanenitrile, CH₃CN", base: "methanol (NaOH) or methoxyethane (NaOEt)", bulky: "2-methoxy-2-methylpropane" },
    p1: { nuc: "pentanenitrile", base: "butan-1-ol (NaOH) or 1-ethoxybutane (NaOEt)", bulky: "1-tert-butoxybutane" },
    bz: { nuc: "phenylethanenitrile, C₆H₅CH₂CN", base: "phenylmethanol (NaOH) or (ethoxymethyl)benzene (NaOEt)", bulky: "(tert-butoxymethyl)benzene", weak: "phenylmethanol (in water) or (ethoxymethyl)benzene (in ethanol)" },
    s2: { nuc: "(S)-2-methylbutanenitrile", base: "(S)-butan-2-ol (NaOH) or (S)-2-ethoxybutane (NaOEt)", bulky: "(S)-2-tert-butoxybutane", weak: "butan-2-ol, mostly racemic" },
    t3: { nuc: "2,2-dimethylpropanenitrile", weak: "2-methylpropan-2-ol (in water) or 2-ethoxy-2-methylpropane (in ethanol)" },
  };
  const product = (m) => {
    const S = SUB[s];
    if (m === "SN2") return (PROD[s][n] || "substitution product") + (s === "s2" ? ": <b>inversion</b> of configuration, (R) → (S)" : "");
    if (m === "SN1") return (PROD[s][n] || "substitution product") + " via a planar carbocation" + (s === "s2" ? " (racemisation)" : "");
    if (m === "E2") return S.alk + (s === "s2" ? "; H and Br must be anti-periplanar" : "");
    if (m === "E1") return S.alk + (s === "s2" ? " (Zaitsev)" : "");
  };
  const RATE = { SN2: "rate = k[RX][Nu⁻]", SN1: "rate = k[RX]", E2: "rate = k[RX][B⁻]", E1: "rate = k[RX]" };
  const draw = () => {
    const S = SUB[s], { P, why, note, book } = decide();
    const tot = Object.values(P).reduce((a, b) => a + b, 0);
    root.innerHTML = `<div class="ot-panel ss-pick">
      <div class="ex-k">Substrate</div><div class="ex-chips">${opt("s", SUB, s)}</div>
      <div class="ex-k">Reagent</div><div class="ex-chips">${opt("n", NU, n)}</div>
      <div class="ex-k">Solvent</div><div class="ex-chips">${n === "weak" ? `<span class="ex-sub">The solvent is the nucleophile: polar protic</span>` : opt("v", SOLV, sv)}</div>
      <label class="ss-heat"><input type="checkbox" ${heat ? "checked" : ""}> Heat</label></div>
      <div class="ot-panel ss-out">
        <div class="ss-eq"><b>${S.ex}</b> <span class="ex-sub">${S.nm}</span> + <b>${NU[n].ex}</b> ${n === "weak" ? "" : `in ${sv === "protic" ? "ethanol" : "DMSO"}`}${heat ? ", heat" : ""}</div>
        <div class="ss-bars">${["SN2", "SN1", "E2", "E1"].map(m => { const v = P[m] || 0; return `<div class="ss-bar ${v ? "" : "is-zero"}"><span class="ss-m" style="color:${COL[m]}">${m}</span><div class="ss-track"><div class="ss-fill" style="width:${tot ? v / tot * 100 : 0}%;background:${COL[m]}"></div></div><span class="ss-p">${v ? (v / tot >= .6 ? "major" : v / tot >= .1 ? "minor" : "trace") : "–"}</span></div>`; }).join("")}</div>
        ${tot ? `<div class="ss-prod">${Object.keys(P).filter(m => P[m]).sort((a, b) => P[b] - P[a]).map(m => `<div><span class="ex-tag" style="background:${COL[m]};color:#0b0d14">${m}</span> ${product(m)} <span class="ex-sub">${RATE[m]}</span></div>`).join("")}</div>` : `<div class="ss-prod"><b>No useful reaction.</b></div>`}
        ${note === "slow" ? `<div class="ex-sub">Very slow under these conditions.</div>` : ""}
        <ul class="ss-why">${why.map(w => `<li>${w}</li>`).join("")}</ul>
        ${book ? `<div class="ex-note">${book}</div>` : ""}
        <div class="ex-row">${X.ch(11, "Ch. 11 notes")}<a class="ex-ch" data-l="11 Mechanisms">Ch. 11 mechanisms</a></div>
      </div>
      <div class="ex-note is-sim">Bars show which pathway wins using the book's rules (Ch. 11.12); they are a guide, not measured yields, except where a book percentage is quoted.</div>`;
    root.querySelectorAll(".ex-chip").forEach(b => b.onclick = () => { const k = b.dataset.k, v = b.dataset.v; if (k === "s") s = v; if (k === "n") { n = v; if (v === "weak") sv = "protic"; } if (k === "v") sv = v; draw(); });
    root.querySelector(".ss-heat input").onchange = e => { heat = e.target.checked; draw(); };
    X.wire(root);
  };
  draw();
}
