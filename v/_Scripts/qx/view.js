// Question Bank Plus: thousands of quick organic questions, plus randomised calculations
// that never run out. Data: _Data/qx.json (built by build/gen_qx.py). Results: _Data/qx-results.json {id: {n, ok, last}}.
// Activity: {k: "qx", s} in _Data/activity.json. Wrong answers go to _Data/auto-mistakes.json (Redo Mistakes).
//   await dv.view("_Scripts/qx", {field: "organic", topic: "Alkenes"})   // optional preselection
const QX_RES = "_Data/qx-results.json", QX_ACT = "_Data/activity.json";
const qxEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const QX_FIELDS = [["organic", "Organic questions"], ["calc", "Calculations"]];

// ------------------------------------------------------------ randomised calculations
const qxR = (a, b, dp = 2) => { const v = a + Math.random() * (b - a); return +v.toFixed(dp); };
const qxI = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const qxP = a => a[Math.floor(Math.random() * a.length)];
const qxSf = (x, n = 3) => { if (!isFinite(x)) return String(x); if (x === 0) return "0"; const a = Math.abs(x); if (a >= 1e5 || a < 1e-3) { const e = Math.floor(Math.log10(a)); const m = x / 10 ** e; return `${(+m.toPrecision(n)).toString()} × 10<sup>${e}</sup>`; } return (+x.toPrecision(n)).toString(); };
const QX_SUBS = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const qxF = f => f.replace(/([A-Za-z\)])(\d+)/g, (m, a, d) => a + d.replace(/\d/g, x => QX_SUBS[x]));
const QX_CMP = [["CH3OH", 32.0], ["C2H5OH", 46.0], ["C4H9OH", 74.0], ["CH3COOH", 60.0], ["C6H6", 78.0], ["C6H5OH", 94.0], ["C6H5NO2", 123.0], ["C4H9Br", 136.9], ["C6H10", 82.0], ["C9H8O4", 180.0]];
const QX_GEN = [
  ["calc-0", "Moles and yield", "Moles from mass", () => { const [f, M] = qxP(QX_CMP), m = qxR(0.5, 25, 2), n = m / M; return { q: `How many moles are in ${m} g of ${qxF(f)} (M = ${M} g mol⁻¹)?`, ans: n, unit: "mol", w: `n = m ÷ M = ${m} ÷ ${M} = ${qxSf(n)} mol` }; }],
  ["calc-1", "Moles and yield", "Mass from moles", () => { const [f, M] = qxP(QX_CMP), n = qxR(0.02, 2.5, 3), m = n * M; return { q: `What is the mass of ${n} mol of ${qxF(f)} (M = ${M} g mol⁻¹)?`, ans: m, unit: "g", w: `m = n × M = ${n} × ${M} = ${qxSf(m)} g` }; }],
  ["calc-5", "Moles and yield", "Percentage yield", () => { const th = qxR(5, 40, 1), act = +(th * qxR(0.45, 0.95, 2)).toFixed(1); const y = act / th * 100; return { q: `The theoretical yield is ${th} g but ${act} g is made. What is the percentage yield?`, ans: y, unit: "%", w: `${act} ÷ ${th} × 100 = ${qxSf(y)}%` }; }],
  ["calc-6", "Moles and yield", "Atom economy", () => { const r = qxP([["making ethanol by fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂", 92.0, 180.0], ["making chloroethane: C₂H₆ + Cl₂ → C₂H₅Cl + HCl", 64.5, 101.0], ["making ethene: C₂H₅OH → C₂H₄ + H₂O", 28.0, 46.0], ["making bromobutane: C₄H₁₀ + Br₂ → C₄H₉Br + HBr", 136.9, 217.8]]); const ae = r[1] / r[2] * 100; return { q: `What is the atom economy for ${r[0]}? (mass of desired product ${r[1]}, total mass of reactants ${r[2]})`, ans: ae, unit: "%", w: `${r[1]} ÷ ${r[2]} × 100 = ${qxSf(ae)}%` }; }],
  ["calc-o1", "Moles and yield", "Mass of product from yield", () => { const r = qxP([["cyclohexene from cyclohexanol", 100.0, 82.0], ["1-bromobutane from butan-1-ol", 74.0, 136.9], ["aspirin from 2-hydroxybenzoic acid", 138.0, 180.0], ["nitrobenzene from benzene", 78.0, 123.0]]); const m = qxR(2, 15, 2), y = qxI(40, 90), a = m / r[1] * r[2] * y / 100; return { q: `You make ${r[0]} (1 : 1 ratio) from ${m} g of the starting material (M = ${r[1]} g mol⁻¹). The product has M = ${r[2]} g mol⁻¹ and the yield is ${y}%. What mass of product do you get?`, ans: a, unit: "g", w: `n = ${m} ÷ ${r[1]} = ${qxSf(m / r[1])} mol; mass = n × ${r[2]} × ${y}/100 = ${qxSf(a)} g` }; }],
  ["calc-o2", "Structure from formula", "Degrees of unsaturation", () => { const c = qxI(4, 12), d = qxI(0, Math.min(6, c - 1)), n = qxP([0, 0, 1]), o = qxI(0, 3), h = 2 * c + 2 + n - 2 * d; const f = `C${c}H${h}${n ? "N" : ""}${o ? "O" + (o > 1 ? o : "") : ""}`; return { q: `How many degrees of unsaturation (rings + π bonds) does ${qxF(f)} have?`, ans: d, unit: "", abs: 0.01, w: `(2C + 2 + N − H) ÷ 2 = (${2 * c} + 2 + ${n} − ${h}) ÷ 2 = ${d}. Oxygen doesn't count.` }; }],
  ["calc-o3", "Structure from formula", "Molar mass of a homologous series", () => { const r = qxP([["alkane", 2, 0], ["alkene", 0, 0], ["alcohol with one OH group", 2, 1], ["carboxylic acid with one COOH group", 0, 2]]), c = qxI(3, 12), M = 12 * c + 2 * c + r[1] + 16 * r[2]; return { q: `What is the molar mass of the saturated, non-cyclic ${r[0]} with ${c} carbon atoms? (C 12.0, H 1.0, O 16.0)`.replace("saturated, non-cyclic alkene", "non-cyclic alkene with one C=C"), ans: M, unit: "g mol⁻¹", abs: 0.1, w: `${qxF(`C${c}H${2 * c + r[1]}${r[2] ? "O" + (r[2] > 1 ? r[2] : "") : ""}`)}: M = ${M}.0 g mol⁻¹` }; }],
  ["calc-o4", "Analysis", "Carbon atoms from the M+1 peak", () => { const c = qxI(3, 14), M = qxR(30, 90, 1), M1 = +(M * c * 0.011).toFixed(2); return { q: `In a mass spectrum the M⁺ peak has a relative abundance of ${M}% and the M+1 peak ${M1}%. How many carbon atoms does the molecule have?`, ans: c, unit: "", abs: 0.4, w: `C atoms = (M+1 ÷ M) × 100 ÷ 1.1 = (${M1} ÷ ${M}) × 100 ÷ 1.1 ≈ ${c}` }; }],
  ["calc-o5", "Analysis", "Rf value", () => { const s = qxR(5, 9, 1), d = +(s * qxR(0.15, 0.9, 2)).toFixed(1); return { q: `On a TLC plate the solvent front moves ${s} cm from the baseline and a spot moves ${d} cm. What is the Rf value?`, ans: d / s, unit: "", abs: 0.01, w: `Rf = ${d} ÷ ${s} = ${(d / s).toFixed(2)}` }; }],
  ["calc-o6", "Analysis", "Specific rotation", () => { const a = qxR(-25, 25, 1) || 5, l = qxP([0.5, 1, 2]), c = qxR(0.05, 0.5, 2), r = a / (l * c); return { q: `A solution of ${c} g cm⁻³ in a ${l} dm tube rotates plane-polarised light by ${a}°. What is the specific rotation?`, ans: r, unit: "°", w: `[α] = α ÷ (l × c) = ${a} ÷ (${l} × ${c}) = ${qxSf(r)}°` }; }],
];
const qxCalcItems = () => QX_GEN.map(([id, t, name, f]) => ({ id, b: "calc", t, k: name, gen: f }));

if (typeof dv !== "undefined") {
  const ad = app.vault.adapter, root = dv.container;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const opt = (typeof input === "object" && input) || {};
  let Q = []; try { Q = JSON.parse(await ad.read("_Data/qx.json")); } catch (e) { root.createEl("p", { text: "Couldn't load the questions." }); return; }
  const CALC = qxCalcItems(); Q = Q.concat(CALC);
  const res = await rj(QX_RES, {});
  const st = Object.assign({ field: "organic", topic: "", mode: "mix" }, JSON.parse(localStorage.getItem("oc-qx") || "{}"), opt.field ? { field: opt.field, topic: opt.topic || "" } : {});
  if (!QX_FIELDS.some(f => f[0] === st.field)) { st.field = "organic"; st.topic = ""; } // saved before the app was organic only
  const save = () => { if (!opt.field) localStorage.setItem("oc-qx", JSON.stringify({ field: st.field, topic: st.topic, mode: st.mode })); };
  const box = root.createDiv({ cls: "qx" });
  const inField = x => x.b === st.field;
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
      for (const [id, label] of QX_FIELDS) { const n = Q.filter(x => x.b === id && !x.gen).length;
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
