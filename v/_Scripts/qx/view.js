// Question Bank Plus: thousands of quick questions across every field of chemistry, plus randomised calculations
// that never run out. Data: _Data/qx.json (built by build/gen_qx.py). Results: _Data/qx-results.json {id: {n, ok, last}}.
// Activity: {k: "qx", s} in _Data/activity.json. Wrong answers go to _Data/auto-mistakes.json (Redo Mistakes).
//   await dv.view("_Scripts/qx", {field: "physical", topic: "Enthalpy"})   // optional preselection
const QX_RES = "_Data/qx-results.json", QX_ACT = "_Data/activity.json";
const qxEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const QX_FIELDS = [["all", "All fields"], ["organic", "Organic"], ["inorganic", "Inorganic"], ["physical", "Physical"], ["analytical", "Analytical"], ["biochem", "Biochemistry"], ["calc", "Calculations"]];

// ------------------------------------------------------------ randomised calculations
const qxR = (a, b, dp = 2) => { const v = a + Math.random() * (b - a); return +v.toFixed(dp); };
const qxI = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const qxP = a => a[Math.floor(Math.random() * a.length)];
const qxSf = (x, n = 3) => { if (!isFinite(x)) return String(x); if (x === 0) return "0"; const a = Math.abs(x); if (a >= 1e5 || a < 1e-3) { const e = Math.floor(Math.log10(a)); const m = x / 10 ** e; return `${(+m.toPrecision(n)).toString()} × 10<sup>${e}</sup>`; } return (+x.toPrecision(n)).toString(); };
const QX_SUBS = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const qxF = f => f.replace(/([A-Za-z\)])(\d+)/g, (m, a, d) => a + d.replace(/\d/g, x => QX_SUBS[x]));
const QX_CMP = [["NaOH", 40.0], ["CaCO3", 100.1], ["H2SO4", 98.1], ["NaCl", 58.5], ["MgO", 40.3], ["C2H5OH", 46.0], ["CuSO4", 159.6], ["KMnO4", 158.0], ["Na2CO3", 106.0], ["C6H12O6", 180.0], ["NH3", 17.0], ["CO2", 44.0], ["HCl", 36.5], ["MgCl2", 95.3], ["CH3COOH", 60.0]];
const QX_ACIDS = [["ethanoic acid", 1.74e-5], ["methanoic acid", 1.78e-4], ["propanoic acid", 1.35e-5], ["benzoic acid", 6.31e-5], ["hydrofluoric acid", 6.76e-4], ["chloroethanoic acid", 1.38e-3]];
const QX_GEN = [
  ["Amount of substance", "Moles from mass", () => { const [f, M] = qxP(QX_CMP), m = qxR(0.5, 25, 2), n = m / M; return { q: `How many moles are in ${m} g of ${qxF(f)} (M = ${M} g mol⁻¹)?`, ans: n, unit: "mol", w: `n = m ÷ M = ${m} ÷ ${M} = ${qxSf(n)} mol` }; }],
  ["Amount of substance", "Mass from moles", () => { const [f, M] = qxP(QX_CMP), n = qxR(0.02, 2.5, 3), m = n * M; return { q: `What is the mass of ${n} mol of ${qxF(f)} (M = ${M} g mol⁻¹)?`, ans: m, unit: "g", w: `m = n × M = ${n} × ${M} = ${qxSf(m)} g` }; }],
  ["Amount of substance", "Concentration", () => { const [f, M] = qxP(QX_CMP), m = qxR(0.5, 10, 2), V = qxP([100, 250, 500, 1000]); const c = m / M / (V / 1000); return { q: `${m} g of ${qxF(f)} (M = ${M}) is dissolved and made up to ${V} cm³. What is the concentration?`, ans: c, unit: "mol dm⁻³", w: `n = ${m} ÷ ${M} = ${qxSf(m / M)} mol; c = n ÷ V = ${qxSf(m / M)} ÷ ${V / 1000} = ${qxSf(c)} mol dm⁻³` }; }],
  ["Amount of substance", "Gas volume at RTP", () => { const n = qxR(0.01, 3, 3), V = n * 24.0; return { q: `What volume does ${n} mol of gas occupy at RTP (24.0 dm³ mol⁻¹)?`, ans: V, unit: "dm³", w: `V = n × 24.0 = ${qxSf(V)} dm³` }; }],
  ["Amount of substance", "Ideal gas equation", () => { const p = qxI(95, 250) * 1000, V = qxR(0.5, 5, 2), T = qxI(280, 600); const n = p * V * 1e-3 / (8.314 * T); return { q: `How many moles of gas are in ${V} dm³ at ${p / 1000} kPa and ${T} K? (R = 8.314 J mol⁻¹ K⁻¹)`, ans: n, unit: "mol", w: `n = pV ÷ RT = (${p} Pa × ${qxSf(V * 1e-3)} m³) ÷ (8.314 × ${T}) = ${qxSf(n)} mol` }; }],
  ["Amount of substance", "Percentage yield", () => { const th = qxR(5, 40, 1), act = +(th * qxR(0.45, 0.95, 2)).toFixed(1); const y = act / th * 100; return { q: `The theoretical yield is ${th} g but ${act} g is made. What is the percentage yield?`, ans: y, unit: "%", w: `${act} ÷ ${th} × 100 = ${qxSf(y)}%` }; }],
  ["Amount of substance", "Atom economy", () => { const r = qxP([["making ethanol by fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂", 92.0, 180.0], ["making CaO: CaCO₃ → CaO + CO₂", 56.1, 100.1], ["making chloroethane: C₂H₆ + Cl₂ → C₂H₅Cl + HCl", 64.5, 101.0], ["making ethene: C₂H₅OH → C₂H₄ + H₂O", 28.0, 46.0], ["making iron: Fe₂O₃ + 3CO → 2Fe + 3CO₂", 111.6, 243.7]]); const ae = r[1] / r[2] * 100; return { q: `What is the atom economy for ${r[0]}? (mass of desired product ${r[1]}, total mass of reactants ${r[2]})`, ans: ae, unit: "%", w: `${r[1]} ÷ ${r[2]} × 100 = ${qxSf(ae)}%` }; }],
  ["Acids and titrations", "Titration", () => { const r = qxP([["HCl", 1, "NaOH"], ["H₂SO₄", 2, "NaOH"], ["HNO₃", 1, "KOH"]]); const cb = qxP([0.0500, 0.100, 0.150, 0.200]), vb = qxR(15, 30, 2), va = 25.0; const c = cb * vb / 1000 / r[1] / (va / 1000); return { q: `${va} cm³ of ${r[0]} is neutralised by ${vb} cm³ of ${cb} mol dm⁻³ ${r[2]}. What is the concentration of the ${r[0]}?`, ans: c, unit: "mol dm⁻³", w: `n(${r[2]}) = ${cb} × ${vb}/1000 = ${qxSf(cb * vb / 1000)}; n(acid) = ${r[1] === 2 ? "½ × " : ""}that = ${qxSf(cb * vb / 1000 / r[1])}; c = n ÷ ${va / 1000} = ${qxSf(c)} mol dm⁻³` }; }],
  ["Enthalpy", "Calorimetry (q = mcΔT)", () => { const m = qxI(25, 200), dT = qxR(3, 30, 1), q = m * 4.18 * dT; return { q: `${m} g of water warms by ${dT} K. How much energy was transferred? (c = 4.18 J g⁻¹ K⁻¹). Give your answer in J.`, ans: q, unit: "J", w: `q = mcΔT = ${m} × 4.18 × ${dT} = ${qxSf(q)} J` }; }],
  ["Enthalpy", "Enthalpy of combustion", () => { const [f, M] = qxP([["CH3OH", 32.0], ["C2H5OH", 46.0], ["C3H7OH", 60.0], ["C4H9OH", 74.0]]); const mf = qxR(0.4, 1.5, 2), m = qxI(100, 250), dT = qxR(10, 40, 1); const q = m * 4.18 * dT, dH = -q / 1000 / (mf / M); return { q: `Burning ${mf} g of ${qxF(f)} (M = ${M}) heats ${m} g of water by ${dT} K. Calculate ΔcH in kJ mol⁻¹ (c = 4.18 J g⁻¹ K⁻¹).`, ans: dH, unit: "kJ mol⁻¹", w: `q = ${m} × 4.18 × ${dT} = ${qxSf(q)} J; n = ${mf} ÷ ${M} = ${qxSf(mf / M)} mol; ΔcH = −q ÷ n = ${qxSf(dH)} kJ mol⁻¹ (negative: exothermic)` }; }],
  ["Enthalpy", "Hess's law from ΔfH", () => { const r = qxP([["CH₄ + 2O₂ → CO₂ + 2H₂O", [[-394, 1], [-286, 2]], [[-75, 1], [0, 2]], "ΔfH: CH₄ −75, CO₂ −394, H₂O −286"], ["C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O", [[-394, 2], [-286, 3]], [[-277, 1]], "ΔfH: C₂H₅OH −277, CO₂ −394, H₂O −286"], ["CaCO₃ → CaO + CO₂", [[-635, 1], [-394, 1]], [[-1207, 1]], "ΔfH: CaCO₃ −1207, CaO −635, CO₂ −394"], ["2NO₂ → N₂O₄", [[9, 1]], [[33, 2]], "ΔfH: NO₂ +33, N₂O₄ +9"], ["C₂H₄ + H₂O → C₂H₅OH", [[-277, 1]], [[52, 1], [-286, 1]], "ΔfH: C₂H₄ +52, H₂O −286, C₂H₅OH −277"]]); const s = a => a.reduce((t, [v, k]) => t + v * k, 0); const dH = s(r[1]) - s(r[2]); return { q: `Calculate ΔrH for ${r[0]} (${r[3]} kJ mol⁻¹).`, ans: dH, unit: "kJ mol⁻¹", w: `ΔrH = ΣΔfH(products) − ΣΔfH(reactants) = ${s(r[1])} − (${s(r[2])}) = ${dH} kJ mol⁻¹` }; }],
  ["Enthalpy", "Bond enthalpies", () => { const r = qxP([["H₂ + Cl₂ → 2HCl", 436 + 243, 2 * 432, "H–H 436, Cl–Cl 243, H–Cl 432"], ["CH₄ + Cl₂ → CH₃Cl + HCl", 413 + 243, 346 + 432, "C–H 413, Cl–Cl 243, C–Cl 346, H–Cl 432"], ["H₂C=CH₂ + H₂ → H₃C–CH₃", 612 + 436, 347 + 2 * 413, "C=C 612, H–H 436, C–C 347, C–H 413"], ["2H₂ + O₂ → 2H₂O", 2 * 436 + 498, 4 * 463, "H–H 436, O=O 498, O–H 463"], ["N₂ + 3H₂ → 2NH₃", 945 + 3 * 436, 6 * 391, "N≡N 945, H–H 436, N–H 391"]]); const dH = r[1] - r[2]; return { q: `Use average bond enthalpies (kJ mol⁻¹: ${r[3]}) to calculate ΔH for ${r[0]}.`, ans: dH, unit: "kJ mol⁻¹", w: `ΔH = bonds broken − bonds made = ${r[1]} − ${r[2]} = ${dH} kJ mol⁻¹` }; }],
  ["Acids, bases and pH", "pH of a strong acid", () => { const c = qxR(0.001, 0.5, 4), pH = -Math.log10(c); return { q: `What is the pH of ${c} mol dm⁻³ HCl?`, ans: pH, unit: "", abs: 0.02, w: `[H⁺] = ${c}; pH = −log ${c} = ${pH.toFixed(2)}` }; }],
  ["Acids, bases and pH", "pH of a strong base", () => { const c = qxR(0.002, 0.5, 4), pH = 14 + Math.log10(c); return { q: `What is the pH of ${c} mol dm⁻³ NaOH at 298 K? (Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶)`, ans: pH, unit: "", abs: 0.02, w: `[H⁺] = Kw ÷ [OH⁻] = 10⁻¹⁴ ÷ ${c} = ${qxSf(1e-14 / c)}; pH = ${pH.toFixed(2)}` }; }],
  ["Acids, bases and pH", "pH of a weak acid", () => { const [nm, Ka] = qxP(QX_ACIDS), c = qxR(0.01, 1, 3), h = Math.sqrt(Ka * c), pH = -Math.log10(h); return { q: `What is the pH of ${c} mol dm⁻³ ${nm}? (Ka = ${qxSf(Ka)} mol dm⁻³)`, ans: pH, unit: "", abs: 0.02, w: `[H⁺] = √(Ka × c) = √(${qxSf(Ka)} × ${c}) = ${qxSf(h)}; pH = ${pH.toFixed(2)}` }; }],
  ["Acids, bases and pH", "Ka from pH", () => { const c = qxR(0.05, 0.5, 3), pH = qxR(2.4, 3.4, 2), h = 10 ** -pH, Ka = h * h / c; return { q: `A ${c} mol dm⁻³ solution of a weak acid HA has pH ${pH}. Calculate Ka.`, ans: Ka, unit: "mol dm⁻³", w: `[H⁺] = 10^−${pH} = ${qxSf(h)}; Ka = [H⁺]² ÷ c = ${qxSf(Ka)} mol dm⁻³` }; }],
  ["Acids, bases and pH", "Buffer pH", () => { const [nm, Ka] = qxP(QX_ACIDS), ca = qxR(0.05, 0.5, 2), cs = qxR(0.05, 0.5, 2), h = Ka * ca / cs, pH = -Math.log10(h); return { q: `A buffer contains ${ca} mol dm⁻³ ${nm} and ${cs} mol dm⁻³ of its sodium salt. What is its pH? (Ka = ${qxSf(Ka)})`, ans: pH, unit: "", abs: 0.02, w: `[H⁺] = Ka × [HA]/[A⁻] = ${qxSf(Ka)} × ${ca}/${cs} = ${qxSf(h)}; pH = ${pH.toFixed(2)}` }; }],
  ["Equilibrium", "Calculate Kc", () => { const a = qxR(0.1, 0.9, 2), b = qxR(0.1, 0.9, 2), p = qxR(0.2, 2, 2), V = qxP([1, 2, 0.5]); const K = (p / V) ** 2 / ((a / V) * (b / V)); return { q: `For H₂ + I₂ ⇌ 2HI, the equilibrium mixture in ${V} dm³ contains ${a} mol H₂, ${b} mol I₂ and ${p} mol HI. Calculate Kc.`, ans: K, unit: "(no units)", w: `Kc = [HI]² ÷ ([H₂][I₂]) = (${p}/${V})² ÷ ((${a}/${V})(${b}/${V})) = ${qxSf(K)}; the volumes cancel` }; }],
  ["Equilibrium", "Calculate Kp", () => { const pN = qxR(20, 80, 1), pH = qxR(50, 200, 1), pA = qxR(5, 60, 1); const K = pA ** 2 / (pN * pH ** 3); return { q: `For N₂ + 3H₂ ⇌ 2NH₃, the partial pressures are N₂ ${pN} kPa, H₂ ${pH} kPa and NH₃ ${pA} kPa. Calculate Kp in kPa⁻².`, ans: K, unit: "kPa⁻²", w: `Kp = p(NH₃)² ÷ (p(N₂) × p(H₂)³) = ${qxSf(K)} kPa⁻²` }; }],
  ["Rates", "Rate constant", () => { const o1 = qxP([1, 2]), o2 = qxP([0, 1]), a = qxR(0.05, 0.5, 2), b = qxR(0.05, 0.5, 2), k = qxR(0.1, 50, 2), r = k * a ** o1 * b ** o2; const u = ["s⁻¹", "dm³ mol⁻¹ s⁻¹", "dm⁶ mol⁻² s⁻¹"][o1 + o2 - 1]; return { q: `rate = k[A]${o1 > 1 ? "²" : ""}${o2 ? "[B]" : ""}. When [A] = ${a} and [B] = ${b} mol dm⁻³, rate = ${qxSf(r)} mol dm⁻³ s⁻¹. Calculate k (units ${u}).`, ans: k, unit: u, w: `k = rate ÷ ([A]${o1 > 1 ? "²" : ""}${o2 ? "[B]" : ""}) = ${qxSf(k)} ${u}` }; }],
  ["Rates", "Half-life and k", () => { const t = qxI(10, 600), k = Math.LN2 / t; return { q: `A first-order reaction has a half-life of ${t} s. Calculate k.`, ans: k, unit: "s⁻¹", w: `k = ln 2 ÷ t½ = 0.693 ÷ ${t} = ${qxSf(k)} s⁻¹` }; }],
  ["Rates", "Arrhenius equation", () => { const Ea = qxI(40, 120), T1 = qxI(290, 310), T2 = T1 + qxI(10, 40); const ratio = Math.exp(Ea * 1000 / 8.314 * (1 / T1 - 1 / T2)); return { q: `A reaction has Ea = ${Ea} kJ mol⁻¹. By what factor does k increase from ${T1} K to ${T2} K? (R = 8.314 J mol⁻¹ K⁻¹)`, ans: ratio, unit: "×", w: `k₂/k₁ = e^{(Ea/R)(1/T₁ − 1/T₂)} = ${qxSf(ratio)}` }; }],
  ["Energetics", "ΔG = ΔH − TΔS", () => { const dH = qxI(-200, 200), dS = qxI(-250, 250), T = qxI(250, 1200), dG = dH - T * dS / 1000; return { q: `ΔH = ${dH} kJ mol⁻¹ and ΔS = ${dS} J K⁻¹ mol⁻¹. Calculate ΔG at ${T} K in kJ mol⁻¹.`, ans: dG, unit: "kJ mol⁻¹", w: `ΔG = ΔH − TΔS = ${dH} − ${T} × (${dS}/1000) = ${qxSf(dG)} kJ mol⁻¹ (${dG < 0 ? "feasible" : "not feasible"})` }; }],
  ["Energetics", "Temperature for feasibility", () => { const dH = qxI(20, 200), dS = qxI(40, 300), T = dH * 1000 / dS; return { q: `ΔH = +${dH} kJ mol⁻¹ and ΔS = +${dS} J K⁻¹ mol⁻¹. Above what temperature is the reaction feasible?`, ans: T, unit: "K", w: `ΔG = 0 when T = ΔH ÷ ΔS = ${dH * 1000} ÷ ${dS} = ${qxSf(T)} K` }; }],
  ["Energetics", "Entropy change", () => { const r = qxP([["N₂ + 3H₂ → 2NH₃", [[192, 2]], [[191, 1], [131, 3]], "S: N₂ 191, H₂ 131, NH₃ 192"], ["CaCO₃ → CaO + CO₂", [[40, 1], [214, 1]], [[93, 1]], "S: CaCO₃ 93, CaO 40, CO₂ 214"], ["2Mg + O₂ → 2MgO", [[27, 2]], [[33, 2], [205, 1]], "S: Mg 33, O₂ 205, MgO 27"], ["H₂O(l) → H₂O(g)", [[189, 1]], [[70, 1]], "S: H₂O(l) 70, H₂O(g) 189"]]); const s = a => a.reduce((t, [v, k]) => t + v * k, 0); const dS = s(r[1]) - s(r[2]); return { q: `Calculate ΔS for ${r[0]} (${r[3]} J K⁻¹ mol⁻¹).`, ans: dS, unit: "J K⁻¹ mol⁻¹", w: `ΔS = ΣS(products) − ΣS(reactants) = ${s(r[1])} − ${s(r[2])} = ${dS} J K⁻¹ mol⁻¹` }; }],
  ["Electrochemistry", "Cell potential", () => { const E = [["Zn²⁺/Zn", -0.76], ["Fe²⁺/Fe", -0.44], ["Pb²⁺/Pb", -0.13], ["Cu²⁺/Cu", 0.34], ["Ag⁺/Ag", 0.80], ["Fe³⁺/Fe²⁺", 0.77], ["Cl₂/Cl⁻", 1.36], ["Mg²⁺/Mg", -2.37], ["Ni²⁺/Ni", -0.25]]; let a = qxP(E), b = qxP(E); while (b === a) b = qxP(E); const hi = a[1] > b[1] ? a : b, lo = a[1] > b[1] ? b : a, e = hi[1] - lo[1]; return { q: `Calculate the standard cell potential for a cell made from ${a[0]} (E⦵ = ${a[1].toFixed(2)} V) and ${b[0]} (E⦵ = ${b[1].toFixed(2)} V).`, ans: e, unit: "V", abs: 0.005, w: `E(cell) = E(positive) − E(negative) = ${hi[1].toFixed(2)} − (${lo[1].toFixed(2)}) = ${e.toFixed(2)} V` }; }],
  ["Practical skills", "Percentage uncertainty", () => { const v = qxR(10, 40, 2), u = qxP([0.05, 0.1, 0.15]), p = u / v * 100; return { q: `A volume of ${v} cm³ is measured with an uncertainty of ±${u} cm³. What is the percentage uncertainty?`, ans: p, unit: "%", w: `${u} ÷ ${v} × 100 = ${qxSf(p)}%` }; }],
  ["Transition metals", "Redox titration with MnO₄⁻", () => { const cm = qxP([0.0100, 0.0200, 0.0150]), vm = qxR(15, 28, 2), vf = 25.0; const nFe = 5 * cm * vm / 1000, c = nFe / (vf / 1000); return { q: `${vf} cm³ of Fe²⁺(aq) reacts with ${vm} cm³ of ${cm} mol dm⁻³ KMnO₄ (MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O). What is [Fe²⁺]?`, ans: c, unit: "mol dm⁻³", w: `n(MnO₄⁻) = ${qxSf(cm * vm / 1000)}; n(Fe²⁺) = 5 × that = ${qxSf(nFe)}; c = ${qxSf(nFe)} ÷ 0.0250 = ${qxSf(c)} mol dm⁻³` }; }],
];
const qxCalcItems = () => QX_GEN.map(([t, name, f], i) => ({ id: "calc-" + i, b: "calc", t, k: name, gen: f }));

if (typeof dv !== "undefined") {
  const ad = app.vault.adapter, root = dv.container;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const opt = (typeof input === "object" && input) || {};
  let Q = []; try { Q = JSON.parse(await ad.read("_Data/qx.json")); } catch (e) { root.createEl("p", { text: "Couldn't load the questions." }); return; }
  const CALC = qxCalcItems(); Q = Q.concat(CALC);
  const res = await rj(QX_RES, {});
  const st = Object.assign({ field: "all", topic: "", mode: "mix" }, JSON.parse(localStorage.getItem("oc-qx") || "{}"), opt.field ? { field: opt.field, topic: opt.topic || "" } : {});
  const save = () => { if (!opt.field) localStorage.setItem("oc-qx", JSON.stringify({ field: st.field, topic: st.topic, mode: st.mode })); };
  const box = root.createDiv({ cls: "qx" });
  const inField = x => st.field === "all" || x.b === st.field || (x.gen && (st.field === "physical" || (st.topic && x.t === st.topic)));
  const pool = () => Q.filter(x => inField(x) && (!st.topic || x.t === st.topic));
  const topics = () => { const m = new Map(); for (const x of Q) if (inField(x)) m.set(x.t, (m.get(x.t) || 0) + (x.gen ? 0 : 1)); return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])); };
  const statLine = () => { const ids = Object.keys(res), tot = ids.reduce((s, k) => s + res[k].n, 0), ok = ids.reduce((s, k) => s + res[k].ok, 0); return { seen: ids.length, tot, pct: tot ? Math.round(100 * ok / tot) : 0 }; };
  let session = null;
  const pickNext = () => {
    let P = pool(); if (!P.length) return null;
    if (st.mode === "weak") { const W = P.filter(x => res[x.id] && res[x.id].ok < res[x.id].n); if (W.length) P = W; }
    if (st.mode === "new") { const N = P.filter(x => !res[x.id] && !x.gen); if (N.length) P = N; }
    // mostly unseen or shaky ones, with a little spacing
    const w = P.map(x => { const r = res[x.id]; if (x.gen) return 1.2; if (!r) return 3; const acc = r.ok / r.n, age = (Date.now() - r.last) / 864e5; return Math.max(0.15, (1 - acc) * 3 + Math.min(age, 10) * 0.1); });
    let s = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < P.length; i++) { s -= w[i]; if (s <= 0) return P[i]; } return P[P.length - 1];
  };
  const record = async (x, ok, qtext, right) => {
    const r = res[x.id] || { n: 0, ok: 0, last: 0 }; r.n++; if (ok) r.ok++; r.last = Date.now(); res[x.id] = r; await wj(QX_RES, res);
    const a = await rj(QX_ACT, []); a.push({ t: Date.now(), k: "qx", s: ok ? 1 : 0, c: x.ch || null }); await wj(QX_ACT, a.slice(-20000));
    if (!ok) { let m = await rj("_Data/auto-mistakes.json", []); const qt = qtext.replace(/<[^>]+>/g, ""); if (!m.some(y => y.q === qt)) m.push({ t: Date.now(), src: "Question Bank Plus", q: qt, a: String(right).replace(/<[^>]+>/g, ""), c: x.ch || null }); await wj("_Data/auto-mistakes.json", m.slice(-400)); }
  };
  const draw = () => {
    box.empty();
    const s = statLine(), total = Q.length - CALC.length;
    const head = box.createDiv({ cls: "qx-head" });
    head.innerHTML = `<div class="qx-stat"><b>${total.toLocaleString("en-GB")}</b><span>questions</span></div><div class="qx-stat"><b>∞</b><span>calculations</span></div><div class="qx-stat"><b>${s.seen.toLocaleString("en-GB")}</b><span>tried</span></div><div class="qx-stat"><b>${s.pct}%</b><span>right</span></div>`;
    if (!opt.field) {
      const tabs = box.createDiv({ cls: "qx-fields" });
      for (const [id, label] of QX_FIELDS) { const n = id === "all" ? total : Q.filter(x => x.b === id && !x.gen).length; if (id !== "all" && id !== "calc" && !n) continue;
        const b = tabs.createEl("button", { cls: "qx-field" + (st.field === id ? " is-on" : ""), text: label }); if (id !== "calc") b.createEl("small", { text: " " + n.toLocaleString("en-GB") });
        b.onclick = () => { st.field = id; st.topic = ""; save(); draw(); }; }
    }
    const bar = box.createDiv({ cls: "qx-bar" });
    const sel = bar.createEl("select", { cls: "qx-topic", attr: { "aria-label": "Topic" } });
    sel.createEl("option", { text: "All topics", value: "" });
    for (const [t, n] of topics()) { const o = sel.createEl("option", { text: n ? `${t} (${n})` : `${t} (∞)`, value: t }); if (t === st.topic) o.selected = true; }
    sel.onchange = () => { st.topic = sel.value; save(); draw(); };
    const modes = bar.createDiv({ cls: "qx-modes" });
    for (const [id, label] of [["mix", "Smart mix"], ["new", "Unseen"], ["weak", "Weak spots"]]) { const b = modes.createEl("button", { cls: st.mode === id ? "is-on" : "", text: label }); b.onclick = () => { st.mode = id; save(); draw(); }; }
    const go = box.createDiv({ cls: "qx-go" });
    const b10 = go.createEl("button", { cls: "oc-btn", text: "Start 10 questions" }); b10.onclick = () => start(10);
    const b25 = go.createEl("button", { cls: "oc-btn is-quiet", text: "25" }); b25.onclick = () => start(25);
    const bi = go.createEl("button", { cls: "oc-btn is-quiet", text: "Endless" }); bi.onclick = () => start(0);
    go.createSpan({ cls: "qx-note", text: `${pool().filter(x => !x.gen).length.toLocaleString("en-GB")} questions${pool().some(x => x.gen) ? " + endless calculations" : ""} in this set` });
    box.createDiv({ cls: "qx-stage" });
  };
  const start = n => { session = { n, i: 0, ok: 0, done: 0 }; ask(); };
  const ask = () => {
    const stage = box.querySelector(".qx-stage"); if (!stage) return; stage.empty();
    if (session.n && session.i >= session.n) return finish(stage);
    const x0 = pickNext(); if (!x0) { stage.createEl("p", { text: "No questions in this set yet." }); return; }
    const x = x0.gen ? Object.assign({}, x0, x0.gen()) : x0;
    session.i++;
    const card = stage.createDiv({ cls: "qx-card" });
    card.createDiv({ cls: "qx-meta", text: `${session.n ? `${session.i} of ${session.n}` : `Question ${session.i}`} · ${x0.t} · ${x0.k}` });
    if (session.n) { const pb = card.createDiv({ cls: "qx-prog" }); pb.createDiv().style.width = `${(session.i - 1) / session.n * 100}%`; }
    const q = card.createDiv({ cls: "qx-q" }); q.innerHTML = x.q;
    if (x.svg) { const im = card.createEl("img", { cls: "qx-img", attr: { alt: "structure" } }); ad.read(x.svg).then(t => { im.src = "data:image/svg+xml;utf8," + encodeURIComponent(t); }).catch(() => im.remove()); }
    const fb = card.createDiv({ cls: "qx-fb" });
    const next = () => { const nb = fb.createEl("button", { cls: "oc-btn qx-next", text: session.n && session.i >= session.n ? "See results" : "Next →" }); nb.onclick = ask; setTimeout(() => nb.focus(), 30); };
    const explain = (ok, right) => { fb.innerHTML = `<div class="qx-verdict ${ok ? "ok" : "bad"}">${ok ? "✓ Right" : "✗ Not quite"}${ok ? "" : ` · answer: <b>${right}</b>`}</div>${x.w ? `<div class="qx-why">${x.w}</div>` : ""}`; next(); };
    if (x.gen) {
      const f = card.createDiv({ cls: "qx-calc" });
      const inp = f.createEl("input", { cls: "qx-in", attr: { inputmode: "decimal", placeholder: "Your answer", "aria-label": "Your answer" } });
      if (x.unit) f.createSpan({ cls: "qx-unit", text: x.unit });
      const sb = f.createEl("button", { cls: "oc-btn", text: "Check" });
      const check = async () => {
        const v = parseFloat(inp.value.replace(/,/g, "").replace(/×\s*10\^?/, "e").replace(/x10\^?/i, "e")); if (isNaN(v)) { inp.focus(); return; }
        const ok = x.abs ? Math.abs(v - x.ans) <= x.abs + 1e-12 : Math.abs(v - x.ans) <= Math.abs(x.ans) * 0.015 + 1e-12;
        inp.disabled = sb.disabled = true; session.done++; if (ok) session.ok++;
        await record(x0, ok, x.q, qxSf(x.ans)); explain(ok, `${x.abs ? x.ans.toFixed(2) : qxSf(x.ans)} ${x.unit || ""}`);
      };
      sb.onclick = check; inp.onkeydown = e => { if (e.key === "Enter") check(); }; setTimeout(() => inp.focus(), 30);
      card.createDiv({ cls: "qx-hint", text: "Within 1.5% counts. Use e for powers of ten, e.g. 1.5e-3." });
    } else {
      const ops = card.createDiv({ cls: "qx-ops" });
      x.o.forEach((o, i) => { const b = ops.createEl("button", { cls: "qx-op" }); b.innerHTML = `<span class="qx-l">${"ABCD"[i]}</span><span>${qxEsc(o).replace(/&lt;(\/?(b|i|sub|sup))&gt;/g, "<$1>")}</span>`;
        b.onclick = async () => { if (ops.dataset.done) return; ops.dataset.done = 1; const ok = i === x.a; ops.children[x.a].classList.add("is-right"); if (!ok) b.classList.add("is-wrong");
          session.done++; if (ok) session.ok++; await record(x0, ok, x.q, x.o[x.a]); explain(ok, qxEsc(x.o[x.a])); }; });
      const key = e => { if (!document.body.contains(ops)) { document.removeEventListener("keydown", key); return; } const k = "abcd1234".indexOf(e.key.toLowerCase()); if (k >= 0 && !ops.dataset.done && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) ops.children[k % 4] && ops.children[k % 4].click(); };
      document.addEventListener("keydown", key);
    }
    card.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  const finish = stage => {
    const p = Math.round(100 * session.ok / Math.max(1, session.done));
    const c = stage.createDiv({ cls: "qx-card qx-done" });
    c.innerHTML = `<div class="qx-score">${session.ok} / ${session.done}</div><div class="qx-meta">${p >= 80 ? "Excellent work." : p >= 60 ? "Good. Try Weak spots next." : "Keep going: Weak spots will bring these back."}</div>`;
    const r = c.createDiv({ cls: "qx-go" }); const a = r.createEl("button", { cls: "oc-btn", text: "Another 10" }); a.onclick = () => { draw(); start(10); };
    const w = r.createEl("button", { cls: "oc-btn is-quiet", text: "Weak spots" }); w.onclick = () => { st.mode = "weak"; save(); draw(); start(10); };
    draw(); box.querySelector(".qx-stage").append(c);
  };
  draw();
}
