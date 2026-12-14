// The 15 trainers.  await dv.view("_Scripts/trainer", {mode: "deftest", mod: "EM"})   (mod omitted = all modules)
// modes: deftest defrecall eqnrecall eqnmatch symbols derivs cards qbank mcq tf gap why daily speed redo
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const MODE = o.mode || "deftest";
  const mods = await PX.mods();
  const D = { def: await PX.data("defs"), eqn: await PX.data("eqns"), der: await PX.data("derivs"), q: await PX.data("qbank"), tf: await PX.data("tf"), card: await PX.data("cards") };
  const lsKey = `px-tr-${MODE}-${o.mod || "all"}`;
  const st = Object.assign({ mod: o.mod || "all", lec: "all", only: "smart", qtype: "all" }, JSON.parse(localStorage.getItem(lsKey) || "{}"));
  if (o.mod) st.mod = o.mod;
  if (o.lec) st.lec = String(o.lec);
  const save = () => localStorage.setItem(lsKey, JSON.stringify(st));
  let R = await PX.results();
  const trk = { today: 0, all: 0, right: 0 };
  try { const A0 = await PX.rj("_Data/activity.json", []); const d0 = new Date(); d0.setHours(0, 0, 0, 0); for (const e of A0) if (e.s != null) { trk.all++; if (e.t >= +d0) { trk.today++; if (e.s >= 1) trk.right++; } } } catch (e) {}
  const modName = id => { const m = mods.find(x => x.id === id); return m ? `${m.emoji} ${m.short}` : id; };
  const lecName = (m, l) => { const M = mods.find(x => x.id === m); const L = M && M.lectures.find(x => x.n == l); return L ? `${M.lp}${String(l).padStart(2, "0")} · ${L.title}` : `${m} ${l}`; };
  const lecPage = (m, l) => { const M = mods.find(x => x.id === m); const L = M && M.lectures.find(x => x.n == l); return L ? L.page : null; };
  const inScope = x => (st.mod === "all" || x.m === st.mod) && (st.lec === "all" || String(x.l) === st.lec);
  const root = dv.container.createDiv({ cls: "ot px-tr px-tr-" + MODE });
  const statsEl = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row px-filter" });
  const card = root.createDiv({ cls: "ot-panel px-card" });
  const sess = { n: 0, s: 0 };
  const KIND = { deftest: "def", defrecall: "def", gap: "gap", eqnrecall: "eqn", eqnmatch: "eqn", symbols: "sym", derivs: "der", cards: "card", qbank: "q", why: "q", tf: "tf" };

  // ----- filter bar
  const mkSel = (opts, val, on, cls) => { const s = bar.createEl("select", { cls: "dropdown " + (cls || "") }); for (const [v, t] of opts) s.createEl("option", { value: v, text: t }); s.value = val; s.onchange = () => on(s.value); return s; };
  if (!o.mod) mkSel([["all", "All modules"], ...mods.filter(m => m.lectures.some(l => l.status !== "waiting")).map(m => [m.id, `${m.emoji} ${m.name}`])], st.mod, v => { st.mod = v; st.lec = "all"; save(); refreshLec(); next(); });
  let lecSel = null;
  const refreshLec = () => { if (lecSel) lecSel.remove(); if (st.mod === "all" || ["daily", "redo"].includes(MODE)) return; const M = mods.find(m => m.id === st.mod); lecSel = mkSel([["all", `All ${M.lword.toLowerCase()}s`], ...M.lectures.filter(l => l.status !== "waiting").map(l => [String(l.n), `${M.lp}${String(l.n).padStart(2, "0")} · ${l.title}`])], st.lec, v => { st.lec = v; save(); next(); }); bar.insertBefore(lecSel, onlySel || null); };
  let onlySel = null;
  if (!["daily", "redo", "speed"].includes(MODE)) onlySel = mkSel([["smart", "Smart order (weak + due first)"], ["new", "Not learnt yet"], ["all", "Everything, shuffled"], ["order", "In order"]], st.only, v => { st.only = v; save(); next(); });
  if (MODE === "qbank") mkSel([["all", "Any type"], ["calc", "Calculations"], ["short", "Short answer"], ["explain", "Explain / describe"], ["derive", "Derive / show"]], st.qtype, v => { st.qtype = v; save(); next(); });
  refreshLec();

  // ----- pools
  const symItems = () => { const out = []; for (const e of D.eqn) (e.vars || []).forEach((v, i) => { if (v[1]) out.push({ id: `${e.id}.${i}`, m: e.m, l: e.l, sym: v[0], mean: v[1], unit: v[2] || "", eq: e }); }); return out; };
  const gapItems = () => { const out = []; const SK = new Set("which where there their these those about between within without through because should would could other another always energy".split(" ")); for (const d of D.def) { const words = d.def.replace(/\$[^$]*\$/g, " ").match(/[A-Za-z][A-Za-z\-]{5,}/g) || []; const cand = words.filter(w => !SK.has(w.toLowerCase()) && !d.term.toLowerCase().includes(w.toLowerCase())); if (!cand.length) continue; cand.sort((a, b) => b.length - a.length); const w = cand[0]; out.push({ id: d.id, m: d.m, l: d.l, term: d.term, word: w, def: d.def }); } return out; };
  const pool = () => {
    let P;
    if (MODE === "deftest" || MODE === "defrecall") P = D.def;
    else if (MODE === "gap") P = gapItems();
    else if (MODE === "eqnrecall" || MODE === "eqnmatch") P = D.eqn;
    else if (MODE === "symbols") P = symItems();
    else if (MODE === "derivs") P = D.der;
    else if (MODE === "cards") P = D.card;
    else if (MODE === "tf") P = D.tf;
    else if (MODE === "qbank") P = D.q.filter(q => st.qtype === "all" || q.type === st.qtype);
    else if (MODE === "why") P = D.q.filter(q => q.type === "explain");
    else P = [];
    return P.filter(inScope);
  };
  const weight = x => { const r = R[`${KIND[MODE]}:${x.id}`]; if (!r) return 2.2; if (r.s < 1) return 4; return PX.due(r) ? 1.2 : 0.12; };
  let order = [], oi = 0;
  const pick = P => {
    if (!P.length) return null;
    if (st.only === "order") { const x = P[oi % P.length]; oi++; return x; }
    if (st.only === "new") { const Q = P.filter(x => !PX.learnt(R[`${KIND[MODE]}:${x.id}`])); if (!Q.length) return null; return Q[Math.floor(Math.random() * Q.length)]; }
    if (st.only === "all") { if (oi >= order.length || order.length !== P.length) { order = PX.shuffle(P); oi = 0; } return order[oi++]; }
    const w = P.map(weight); let t = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) return P[i]; } return P[P.length - 1];
  };

  // ----- stats row
  const drawStats = () => {
    const P = MODE === "daily" || MODE === "redo" || MODE === "speed" ? [] : pool();
    const k = KIND[MODE];
    const tried = P.filter(x => R[`${k}:${x.id}`]).length, learnt = P.filter(x => PX.learnt(R[`${k}:${x.id}`])).length;
    const word = { def: "definitions", gap: "gaps", eqn: "equations", sym: "symbols", der: "derivations", card: "cards", q: "questions", tf: "statements" }[k] || "items";
    let h = "";
    if (P.length) h += `<div class="ot-stat"><b>${learnt}<small>/${P.length}</small></b><span>${word} ${k === "q" ? "answered right" : "learnt"}</span></div><div class="ot-stat"><b>${tried}<small>/${P.length}</small></b><span>tried at least once</span></div>`;
    h += `<div class="ot-stat"><b>${sess.n ? Math.round(100 * sess.s / sess.n) + "%" : "–"}</b><span>this session (${sess.n})</span></div>`;
    if (MODE === "speed") h += `<div class="ot-stat"><b>${speedBest()}</b><span>personal best</span></div>`;
    h += `<div class="ot-stat"><b>${trk.today}</b><span>answered today${trk.today ? " · " + Math.round(100 * trk.right / trk.today) + "% right" : ""}</span></div><div class="ot-stat ${PX.saveErr ? "is-err" : ""}"><b>${trk.all}</b><span>${PX.saveErr ? "⚠ not saving: see Help" : "all time · " + (PX.lastSave ? "saved ✓" : "saved in _My Data")}</span></div>`;
    statsEl.innerHTML = h;
  };

  // ----- common answer recording
  const meta = (x, q, a) => ({ m: x.m, l: x.l, q, a, tr: MODE });
  const rec = async (kind, x, score, q, a) => { try { await PX.answer(MODE, `${kind}:${x.id}`, score, meta(x, q, a)); } catch (e) { console.error("PX answer", e); } sess.n++; sess.s += score; trk.today++; trk.all++; if (score >= 1) trk.right++; R = await PX.results(); drawStats(); };
  const tag = x => `<div class="px-tag"><span class="ot-badge px-m-${esc(x.m)}">${esc(modName(x.m))}</span><a class="px-leclink" data-l="${esc(lecPage(x.m, x.l) || "")}">${esc(lecName(x.m, x.l))}</a>${(() => { const r = R[`${KIND[MODE] || "def"}:${x.id}`]; return r ? `<span class="ot-muted">seen ${r.n}× · ${PX.learnt(r) ? "✓ learnt" : r.s >= 1 ? "right last time" : "missed last time"}</span>` : `<span class="ot-muted">new</span>`; })()}</div>`;
  const selfMark = (onMark, labels) => { const L = labels || [["✗ Missed it", 0], ["~ Partly", 0.5], ["✓ Got it", 1]]; return `<div class="px-self">${L.map(([t, v]) => `<button class="ot-btn px-sm" data-v="${v}">${t}</button>`).join("")}</div>`; };
  const wire = () => { PX.link(card); };
  const empty = msg => { card.innerHTML = `<div class="px-empty">${msg || "Nothing here yet."}<br><span class="ot-muted">${st.only === "new" ? "Everything in this range is learnt. Pick “Smart order” to keep it fresh." : "When this lecture's material is added, its items will appear here automatically."}</span></div>`; };
  const nextBtn = `<button class="ot-btn is-main px-next">Next ▶ <small>(Enter)</small></button>`;
  const bindNext = () => { const b = card.querySelector(".px-next"); if (b) { b.onclick = () => next(); setTimeout(() => b.focus(), 30); } };
  const mcqOpts = (right, others, n = 4) => PX.shuffle([right, ...PX.shuffle(others.filter(x => x !== right)).slice(0, n - 1)]);

  // ----- modes
  const M = {};
  M.deftest = x => {
    let mcq = st.mcq;
    const draw = (done, score, given, opts) => {
      let h = tag(x) + `<div class="px-prompt">${esc(x.def)}</div><div class="ot-row px-toggle"><button class="ot-chip ${!mcq ? "is-on" : ""}" data-t="type">⌨️ Type the term</button><button class="ot-chip ${mcq ? "is-on" : ""}" data-t="mcq">🔘 Multiple choice</button></div>`;
      if (!mcq) h += done ? `<div class="px-res ${score === 1 ? "ok" : score ? "mid" : "bad"}"><b>${score === 1 ? "✓ Correct" : score ? "~ Close (half credit)" : "✗ Not quite"}</b>${given ? ` · you wrote <i>${esc(given)}</i>` : ""}<div class="px-ans">${esc(x.term)}</div></div>` : `<div class="ot-row"><input class="px-in" placeholder="Type the term, then Enter" autocomplete="off" autocapitalize="off"><button class="ot-btn is-main px-chk">Check</button><button class="ot-btn px-show">Show me</button></div>`;
      else h += `<div class="px-opts">${opts.map(t => `<button class="px-opt ${done ? (t === x.term ? "is-right" : t === given ? "is-wrong" : "") : ""}" ${done ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>`;
      if (done) h += `<div class="ot-row">${score < 1 ? `<button class="ot-btn px-over">I was right, count it</button>` : ""}${nextBtn}</div>`;
      card.innerHTML = h; wire();
      card.querySelectorAll(".px-toggle button").forEach(b => b.onclick = () => { mcq = st.mcq = b.dataset.t === "mcq"; save(); draw(false, 0, "", opts); });
      const inp = card.querySelector(".px-in"); if (inp) { setTimeout(() => inp.focus(), 30); inp.onkeydown = e => { if (e.key === "Enter") go(inp.value); }; card.querySelector(".px-chk").onclick = () => go(inp.value); card.querySelector(".px-show").onclick = () => go(""); }
      card.querySelectorAll(".px-opt").forEach(b => b.onclick = () => go(b.textContent, b.textContent === x.term ? 1 : 0));
      const ov = card.querySelector(".px-over"); if (ov) ov.onclick = async () => { await PX.fix(`def:${x.id}`, 1); sess.s += 1 - score; R = await PX.results(); drawStats(); draw(true, 1, given, opts); };
      bindNext();
    };
    const opts = mcqOpts(x.term, D.def.filter(d => d.m === x.m).map(d => d.term));
    const go = async (ans, forced) => { const s = forced != null ? forced : PX.termScore(ans, x.term); await rec("def", x, s, "Which term is defined: " + x.def, x.term); draw(true, s, ans.trim(), opts); };
    draw(false, 0, "", opts);
  };
  M.defrecall = x => {
    card.innerHTML = tag(x) + `<div class="px-k">Define</div><div class="px-prompt px-big">${esc(x.term)}</div><textarea class="px-ta" rows="4" placeholder="Write the definition in your own words (on a phone you can just say it out loud), then reveal"></textarea><div class="ot-row"><button class="ot-btn is-main px-rev">Reveal model answer</button></div>`;
    wire(); const ta = card.querySelector("textarea"); setTimeout(() => ta.focus(), 30);
    card.querySelector(".px-rev").onclick = () => {
      const ov = ta.value.trim() ? PX.overlap(ta.value, x.def) : null;
      const sug = ov == null ? "" : `<div class="ot-muted px-sug">Key-word match: <b>${Math.round(ov * 100)}%</b> ${ov >= .6 ? "· looks right" : ov >= .3 ? "· partly there" : "· check carefully"}</div>`;
      card.innerHTML = tag(x) + `<div class="px-k">Define</div><div class="px-prompt px-big">${esc(x.term)}</div>${ta.value.trim() ? `<div class="px-yours"><span class="px-k">You wrote</span>${esc(ta.value)}</div>` : ""}<div class="px-model"><span class="px-k">Model answer</span>${esc(x.def)}</div>${sug}${selfMark()}`;
      wire(); card.querySelectorAll(".px-self button").forEach(b => b.onclick = async () => { await rec("def", x, Number(b.dataset.v), "Define: " + x.term, x.def); next(); });
    };
  };
  const outsideMath = (s, re, rep) => { let done = false; return s.split(/(\$[^$]*\$)/).map((p, k) => { if (k % 2 || done || !re.test(p)) return p; done = true; return p.replace(re, rep); }).join(""); };
  M.gap = x => {
    const re = new RegExp(`\\b${x.word}\\b`); const shown = x.def.replace(re, "<span class='px-gap'>________</span>");
    const draw = (done, s, given) => {
      card.innerHTML = tag(x) + `<div class="px-k">${esc(x.term)}</div><div class="px-prompt">${done ? outsideMath(esc(x.def), re, `<b class="px-hl">${esc(x.word)}</b>`) : outsideMath(esc(x.def), re, "<span class='px-gap'>________</span>")}</div>` +
        (done ? `<div class="px-res ${s === 1 ? "ok" : s ? "mid" : "bad"}"><b>${s === 1 ? "✓ Correct" : s ? "~ Close" : "✗ The missing word was"}</b> <span class="px-ans">${esc(x.word)}</span>${given ? ` · you wrote <i>${esc(given)}</i>` : ""}</div><div class="ot-row">${s < 1 ? `<button class="ot-btn px-over">I was right, count it</button>` : ""}${nextBtn}</div>` : `<div class="ot-row"><input class="px-in" placeholder="Missing word" autocomplete="off" autocapitalize="off"><button class="ot-btn is-main px-chk">Check</button><button class="ot-btn px-show">Show me</button></div>`);
      wire(); const inp = card.querySelector(".px-in"); if (inp) { setTimeout(() => inp.focus(), 30); inp.onkeydown = e => { if (e.key === "Enter") go(inp.value); }; card.querySelector(".px-chk").onclick = () => go(inp.value); card.querySelector(".px-show").onclick = () => go(""); }
      const ov = card.querySelector(".px-over"); if (ov) ov.onclick = async () => { await PX.fix(`gap:${x.id}`, 1); R = await PX.results(); draw(true, 1, given); };
      bindNext();
    };
    const go = async ans => { const a = PX.norm(ans), w = PX.norm(x.word); const s = !a ? 0 : a === w || a.replace(/s$/, "") === w.replace(/s$/, "") ? 1 : PX.lev(a, w) <= Math.max(1, Math.floor(w.length / 6)) ? 1 : PX.lev(a, w) <= 3 ? 0.5 : 0; await rec("gap", x, s, `Fill the gap (${x.term}): ` + x.def.replace(re, "____"), x.word); draw(true, s, ans.trim()); };
    draw(false);
  };
  const vars = e => (e.vars && e.vars.length) ? `<div class="px-vars">${e.vars.map(v => `<span>$${v[0]}$ ${esc(v[1] || "")}${v[2] ? ` <i>[${esc(v[2])}]</i>` : ""}</span>`).join("")}</div>` : "";
  M.eqnrecall = x => {
    card.innerHTML = tag(x) + `<div class="px-k">Write down</div><div class="px-prompt px-big">${esc(x.name)}</div>${x.hint ? `<div class="ot-muted">Hint: ${esc(x.hint)}</div>` : ""}<textarea class="px-ta" rows="2" placeholder="Write it here or on paper, then reveal"></textarea><div class="ot-row"><button class="ot-btn is-main px-rev">Reveal</button></div>`;
    wire(); card.querySelector(".px-rev").onclick = () => {
      card.innerHTML = tag(x) + `<div class="px-k">${esc(x.name)}</div><div class="px-eq">$$${x.tex}$$</div>${vars(x)}${x.note ? `<div class="px-note">${esc(x.note)}</div>` : ""}${selfMark()}`;
      wire(); card.querySelectorAll(".px-self button").forEach(b => b.onclick = async () => { await rec("eqn", x, Number(b.dataset.v), "Write down: " + x.name, "$" + x.tex + "$"); next(); });
    };
  };
  M.eqnmatch = x => {
    const others = PX.shuffle(D.eqn.filter(e => e.id !== x.id && e.tex !== x.tex && (e.m === x.m))).slice(0, 3);
    const opts = PX.shuffle([x, ...others]);
    const draw = (done, chosen) => {
      card.innerHTML = tag(x) + `<div class="px-k">Which is</div><div class="px-prompt px-big">${esc(x.name)}?</div><div class="px-opts px-eqopts">${opts.map((e, i) => `<button class="px-opt ${done ? (e.id === x.id ? "is-right" : e.id === chosen ? "is-wrong" : "") : ""}" data-i="${i}" ${done ? "disabled" : ""}>$${e.tex}$</button>`).join("")}</div>${done ? `${vars(x)}<div class="ot-row">${nextBtn}</div>` : ""}`;
      wire(); card.querySelectorAll(".px-opt").forEach(b => b.onclick = async () => { const e = opts[Number(b.dataset.i)]; await rec("eqn", x, e.id === x.id ? 1 : 0, "Which equation is " + x.name, "$" + x.tex + "$"); draw(true, e.id); }); bindNext();
    };
    if (opts.length < 2) return M.eqnrecall(x);
    draw(false);
  };
  M.symbols = x => {
    const all = symItems(); const askUnit = x.unit && Math.random() < 0.4;
    const right = askUnit ? x.unit : x.mean;
    const others = [...new Set(all.filter(s => s.m === x.m && (askUnit ? s.unit : s.mean) && (askUnit ? s.unit : s.mean) !== right).map(s => askUnit ? s.unit : s.mean))];
    const opts = mcqOpts(right, others);
    const draw = (done, ch) => {
      card.innerHTML = tag(x) + `<div class="px-k">In ${esc(x.eq.name)}</div><div class="px-eq">$$${x.eq.tex}$$</div><div class="px-prompt">${askUnit ? "What are the units of" : "What does"} <b>$${x.sym}$</b> ${askUnit ? "?" : "stand for?"}</div><div class="px-opts">${opts.map(t => `<button class="px-opt ${done ? (t === right ? "is-right" : t === ch ? "is-wrong" : "") : ""}" ${done ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>${done ? `<div class="ot-row">${nextBtn}</div>` : ""}`;
      wire(); card.querySelectorAll(".px-opt").forEach(b => b.onclick = async () => { await rec("sym", x, b.textContent === right ? 1 : 0, `${askUnit ? "Units of" : "Meaning of"} ${x.sym} in ${x.eq.name}`, right); draw(true, b.textContent); }); bindNext();
    };
    if (opts.length < 2) { card.innerHTML = tag(x) + `<div class="px-eq">$$${x.eq.tex}$$</div><div class="px-prompt">$${x.sym}$ = ${esc(x.mean)} ${x.unit ? `[${esc(x.unit)}]` : ""}</div><div class="ot-row">${nextBtn}</div>`; wire(); bindNext(); return; }
    draw(false);
  };
  M.derivs = x => {
    let modeD = st.dmode || "order";
    const steps = x.steps.map((s, i) => ({ s, i }));
    let picked = [], shuffled = PX.shuffle(steps), revealed = 0, wrong = 0;
    const draw = (done) => {
      let h = tag(x) + `<div class="px-k">Derivation</div><div class="px-prompt px-big">${esc(x.title)}</div>${x.goal ? `<div class="ot-muted">Goal: ${esc(x.goal)}</div>` : ""}<div class="ot-row px-toggle"><button class="ot-chip ${modeD === "order" ? "is-on" : ""}" data-t="order">🧩 Put the steps in order</button><button class="ot-chip ${modeD === "reveal" ? "is-on" : ""}" data-t="reveal">👁 Reveal one step at a time</button></div>`;
      if (modeD === "order") {
        h += `<ol class="px-steps">${picked.map(p => `<li class="is-done">${esc(p.s)}</li>`).join("")}</ol>`;
        if (!done) h += `<div class="px-k">Tap the next step${wrong ? ` · ${wrong} wrong tap${wrong > 1 ? "s" : ""}` : ""}</div><div class="px-pool">${shuffled.filter(p => !picked.includes(p)).map(p => `<button class="px-opt px-step" data-i="${p.i}">${esc(p.s)}</button>`).join("")}</div>`;
      } else {
        h += `<ol class="px-steps">${steps.slice(0, revealed).map(p => `<li>${esc(p.s)}</li>`).join("")}</ol>`;
        if (!done) h += `<div class="ot-row"><button class="ot-btn is-main px-more">${revealed ? "Next step" : "Show first step"} (${revealed}/${steps.length})</button><span class="ot-muted">Try to say each step before you reveal it.</span></div>`;
      }
      if (done) h += `${x.result ? `<div class="px-eq">$$${x.result}$$</div>` : ""}${modeD === "reveal" ? selfMark(null, [["✗ Couldn't do it", 0], ["~ Needed some steps", 0.5], ["✓ Could do it alone", 1]]) : `<div class="px-res ${wrong ? (wrong > 2 ? "bad" : "mid") : "ok"}"><b>${wrong ? `${wrong} wrong tap${wrong > 1 ? "s" : ""}` : "✓ Perfect order"}</b></div><div class="ot-row">${nextBtn}</div>`}`;
      card.innerHTML = h; wire();
      card.querySelectorAll(".px-toggle button").forEach(b => b.onclick = () => { modeD = st.dmode = b.dataset.t; save(); picked = []; revealed = 0; wrong = 0; draw(false); });
      card.querySelectorAll(".px-step").forEach(b => b.onclick = async () => { const i = Number(b.dataset.i); if (i === picked.length) { picked.push(steps[i]); if (picked.length === steps.length) { const s = wrong === 0 ? 1 : wrong <= 2 ? 0.5 : 0; await rec("der", x, s, "Derive: " + x.title, x.steps.join(" → ")); draw(true); } else draw(false); } else { wrong++; b.classList.add("is-wrong"); setTimeout(() => b.classList.remove("is-wrong"), 500); const k = card.querySelector(".px-k:last-of-type"); } });
      const mo = card.querySelector(".px-more"); if (mo) mo.onclick = () => { revealed++; draw(revealed >= steps.length); };
      card.querySelectorAll(".px-self button").forEach(b => b.onclick = async () => { await rec("der", x, Number(b.dataset.v), "Derive: " + x.title, x.steps.join(" → ")); next(); });
      bindNext();
    };
    draw(false);
  };
  M.cards = x => {
    card.innerHTML = tag(x) + `<div class="px-prompt px-big px-cardq">${esc(x.q)}</div><div class="ot-row"><button class="ot-btn is-main px-rev">Show answer <small>(Space)</small></button></div>`;
    wire(); const rv = card.querySelector(".px-rev"); setTimeout(() => rv.focus(), 30);
    rv.onclick = () => { card.innerHTML = tag(x) + `<div class="px-prompt px-cardq">${esc(x.q)}</div><div class="px-model">${esc(x.a)}</div>${selfMark(null, [["Again", 0], ["Hard", 0.5], ["Good", 1], ["Easy", 1]])}`; wire(); card.querySelectorAll(".px-self button").forEach((b, i) => b.onclick = async () => { await rec("card", x, Number(b.dataset.v), x.q, x.a); if (i === 3) { const RR = await PX.results(); const r = RR[`card:${x.id}`]; if (r) { r.box = Math.min(5, (r.box || 0) + 1); r.st = Math.max(2, r.st); await PX.wj("_Data/results.json", RR); } } next(); }); };
  };
  const numCheck = (ans, x) => { if (x.num == null) return null; const m = String(ans).replace(/,/g, "").replace(/×\s*10\^?/g, "e").replace(/x\s*10\^/g, "e").match(/-?\d*\.?\d+(?:e-?\d+)?/i); if (!m) return null; const v = parseFloat(m[0]); const tol = x.tol || 0.03; return Math.abs(v - x.num) <= Math.abs(x.num) * tol ? 1 : 0; };
  M.qbank = x => {
    const marks = x.marks || 1;
    card.innerHTML = tag(x) + `<div class="px-qh"><span class="ot-badge">${esc({ calc: "Calculation", short: "Short answer", explain: "Explain", derive: "Derive / show" }[x.type] || "Question")}</span><span class="ot-badge">${marks} mark${marks > 1 ? "s" : ""}</span>${x.src ? `<span class="ot-muted">${esc(x.src)}</span>` : ""}</div><div class="px-prompt px-q">${esc(x.q)}</div><textarea class="px-ta" rows="5" placeholder="Answer here (or on paper), then reveal the mark scheme"></textarea><div class="ot-row"><button class="ot-btn is-main px-rev">Reveal mark scheme</button><button class="ot-btn px-skip">Skip</button></div>`;
    wire(); card.querySelector(".px-skip").onclick = () => next();
    card.querySelector(".px-rev").onclick = () => {
      const ta = card.querySelector("textarea").value; const auto = numCheck(ta, x);
      const ov = ta.trim() && x.type !== "calc" ? PX.overlap(ta, x.a) : null;
      let h = tag(x) + `<div class="px-prompt px-q">${esc(x.q)}</div>${ta.trim() ? `<div class="px-yours"><span class="px-k">You wrote</span>${esc(ta)}</div>` : ""}<div class="px-model"><span class="px-k">Mark scheme</span>${esc(x.a)}</div>`;
      if (auto != null) h += `<div class="px-res ${auto ? "ok" : "bad"}"><b>${auto ? "✓ Your number matches" : "✗ Your number doesn't match"}</b> (answer ${esc(x.numtxt || x.num)})</div>`;
      else if (ov != null) h += `<div class="ot-muted px-sug">Key-word match with the mark scheme: <b>${Math.round(ov * 100)}%</b></div>`;
      h += `<div class="px-k">How many marks did you get?</div><div class="px-self px-marks">${Array.from({ length: marks + 1 }, (_, i) => `<button class="ot-btn px-sm ${auto != null && ((auto && i === marks) || (!auto && i === 0)) ? "is-sug" : ""}" data-v="${i}">${i}</button>`).join("")}<span class="ot-muted">/ ${marks}</span></div>`;
      card.innerHTML = h; wire();
      card.querySelectorAll(".px-self button").forEach(b => b.onclick = async () => { await rec("q", x, Number(b.dataset.v) / marks, x.q, x.a); next(); });
    };
  };
  M.why = M.qbank;
  M.tf = x => {
    const draw = (done, ch) => {
      card.innerHTML = tag(x) + `<div class="px-k">True or false?</div><div class="px-prompt px-big">${esc(x.s)}</div><div class="px-opts px-tf">${["True", "False"].map(t => `<button class="px-opt ${done ? ((t === "True") === x.t ? "is-right" : t === ch ? "is-wrong" : "") : ""}" ${done ? "disabled" : ""}>${t}</button>`).join("")}</div>${done ? `${x.why ? `<div class="px-note">${esc(x.why)}</div>` : ""}<div class="ot-row">${nextBtn}</div>` : ""}`;
      wire(); card.querySelectorAll(".px-opt").forEach(b => b.onclick = async () => { await rec("tf", x, (b.textContent === "True") === x.t ? 1 : 0, "True or false: " + x.s, (x.t ? "True. " : "False. ") + (x.why || "")); draw(true, b.textContent); }); bindNext();
    };
    draw(false);
  };
  // generic MCQ item from defs/eqns (used by mcq, daily, speed)
  const genMCQ = (scope) => {
    const defs = D.def.filter(scope), eqns = D.eqn.filter(scope);
    const r = Math.random();
    if (eqns.length >= 4 && (r < 0.3 || defs.length < 4)) { const x = eqns[Math.floor(Math.random() * eqns.length)]; const others = D.eqn.filter(e => e.m === x.m && e.id !== x.id && e.tex !== x.tex); return { kind: "eqn", x, prompt: `Which is <b>${esc(x.name)}</b>?`, right: "$" + x.tex + "$", opts: mcqOpts("$" + x.tex + "$", others.map(e => "$" + e.tex + "$")), q: "Which equation is " + x.name, a: "$" + x.tex + "$" }; }
    if (defs.length < 2) return null;
    const x = defs[Math.floor(Math.random() * defs.length)]; const others = D.def.filter(d => d.m === x.m && d.id !== x.id);
    if (Math.random() < 0.5) return { kind: "def", x, prompt: esc(x.def), k: "Which term?", right: x.term, opts: mcqOpts(x.term, others.map(d => d.term)), q: "Term for: " + x.def, a: x.term };
    return { kind: "def", x, k: "Which is the definition of", prompt: `<b>${esc(x.term)}</b>`, right: x.def, opts: mcqOpts(x.def, others.map(d => d.def)), q: "Define " + x.term, a: x.def, long: true };
  };
  const showMCQ = (G, onDone) => {
    const draw = (done, ch) => {
      card.innerHTML = tag(G.x) + `<div class="px-k">${esc(G.k || "")}</div><div class="px-prompt">${G.prompt}</div><div class="px-opts ${G.long ? "px-long" : ""}">${G.opts.map((t, i) => `<button class="px-opt ${done ? (t === G.right ? "is-right" : i === ch ? "is-wrong" : "") : ""}" data-i="${i}" ${done ? "disabled" : ""}>${G.kind === "eqn" ? t : esc(t)}</button>`).join("")}</div>${done && onDone.wait ? `<div class="ot-row">${nextBtn}</div>` : ""}`;
      wire(); card.querySelectorAll(".px-opt").forEach(b => b.onclick = async () => { const i = Number(b.dataset.i); const s = G.opts[i] === G.right ? 1 : 0; await rec(G.kind, G.x, s, G.q, G.a); if (onDone.wait) draw(true, i); else onDone(s); }); bindNext();
    };
    draw(false);
  };
  M.mcq = () => { const G = genMCQ(inScope); if (!G) return empty("Not enough definitions or equations here for multiple choice yet."); const f = () => {}; f.wait = true; showMCQ(G, f); };

  // Daily 10: mixed, weakest/due first, once a day
  const daily = { list: null, i: 0, s: 0 };
  M.daily = async () => {
    const key = `daily:${PX.today()}`;
    if (!daily.list) {
      const T = await PX.ticks();
      const sc = x => st.mod === "all" || x.m === st.mod;
      const cand = [];
      const push = (arr, kind) => { for (const x of arr.filter(sc)) { const r = R[`${kind}:${x.id}`]; const w = !r ? 2 : r.s < 1 ? 5 : PX.due(r) ? 3 : 0.3; cand.push({ kind, x, w: w * Math.random() }); } };
      push(D.def, "def"); push(D.eqn, "eqn"); push(D.tf, "tf"); push(D.q.filter(q => (q.marks || 1) <= 3), "q"); push(D.card, "card");
      cand.sort((a, b) => b.w - a.w); daily.list = cand.slice(0, 10); daily.done = !!T[key];
      // carry on an unfinished run (closing the page or the app no longer loses it)
      try { const sv = JSON.parse(localStorage.getItem("px-daily-run") || "null"); if (sv && sv.d === PX.today() && sv.mod === st.mod && sv.i > 0 && sv.i < sv.ids.length) { const src = { def: D.def, eqn: D.eqn, tf: D.tf, q: D.q, card: D.card }; const L = sv.ids.map(([k, id]) => ({ kind: k, x: (src[k] || []).find(x => x.id === id) })).filter(x => x.x); if (L.length === sv.ids.length) { daily.list = L; daily.i = sv.i; daily.s = sv.s; } } } catch (e) {}
    }
    try { if (daily.i < daily.list.length) localStorage.setItem("px-daily-run", JSON.stringify({ d: PX.today(), mod: st.mod, i: daily.i, s: daily.s, ids: daily.list.map(x => [x.kind, x.x.id]) })); else localStorage.removeItem("px-daily-run"); } catch (e) {}
    if (!daily.list.length) return empty("Nothing to quiz yet.");
    if (daily.i >= daily.list.length) {
      const T = await PX.ticks(); const first = !T[key]; if (first) { await PX.tick(key, { s: daily.s, n: daily.list.length }); await PX.log({ k: "daily", s: null, xp: PX.XP.daily + daily.s * 5 }); PX.toastXP(PX.XP.daily + daily.s * 5); } else if (!daily.banked) { daily.banked = 1; const n = (T[key] && T[key].x || 0) + 1; await PX.tick(key, Object.assign({}, T[key], { x: n, best: Math.max(daily.s, (T[key] && (T[key].best || T[key].s)) || 0) })); }
      card.innerHTML = `<div class="px-empty"><div class="px-big">🌟 Daily 10 done: ${daily.s}/${daily.list.length}</div>${first ? `<div>+${PX.XP.daily + daily.s * 5} XP</div>` : `<div class="ot-muted">You already banked today's bonus. Extra rounds still count towards learning.</div>`}<div class="ot-row" style="justify-content:center"><button class="ot-btn is-main px-again">Another 10</button></div></div>`;
      card.querySelector(".px-again").onclick = () => { daily.list = null; daily.i = 0; daily.s = 0; daily.banked = 0; next(); }; return;
    }
    const it = daily.list[daily.i]; const x = it.x;
    const after = s => { daily.s += s >= 1 ? 1 : 0; daily.i++; next(); };
    const head = `<div class="px-daily">Question ${daily.i + 1} of ${daily.list.length} · ${daily.s} right so far</div>`;
    if (it.kind === "def" || it.kind === "eqn") { const G = it.kind === "def" ? (() => { const others = D.def.filter(d => d.m === x.m && d.id !== x.id); return { kind: "def", x, prompt: esc(x.def), k: "Which term?", right: x.term, opts: mcqOpts(x.term, others.map(d => d.term)), q: "Term for: " + x.def, a: x.term }; })() : (() => { const others = D.eqn.filter(e => e.m === x.m && e.id !== x.id && e.tex !== x.tex); return { kind: "eqn", x, prompt: `Which is <b>${esc(x.name)}</b>?`, right: "$" + x.tex + "$", opts: mcqOpts("$" + x.tex + "$", others.map(e => "$" + e.tex + "$")), q: "Which equation is " + x.name, a: "$" + x.tex + "$" }; })(); showMCQ(G, after); card.insertAdjacentHTML("afterbegin", head); return; }
    if (it.kind === "tf") { card.innerHTML = head + tag(x) + `<div class="px-k">True or false?</div><div class="px-prompt px-big">${esc(x.s)}</div><div class="px-opts px-tf"><button class="px-opt">True</button><button class="px-opt">False</button></div>`; wire(); card.querySelectorAll(".px-opt").forEach(b => b.onclick = async () => { const s = (b.textContent === "True") === x.t ? 1 : 0; await rec("tf", x, s, "True or false: " + x.s, (x.t ? "True. " : "False. ") + (x.why || "")); b.classList.add(s ? "is-right" : "is-wrong"); if (!s) card.insertAdjacentHTML("beforeend", `<div class="px-note">${esc(x.why || "")}</div>`); setTimeout(() => after(s), s ? 500 : 1800); }); return; }
    const q = it.kind === "q" ? x.q : x.q, a = x.a;
    card.innerHTML = head + tag(x) + `<div class="px-prompt px-q">${esc(q)}</div><div class="ot-row"><button class="ot-btn is-main px-rev">Show answer</button></div>`; wire();
    card.querySelector(".px-rev").onclick = () => { card.innerHTML = head + tag(x) + `<div class="px-prompt px-q">${esc(q)}</div><div class="px-model">${esc(a)}</div>${selfMark()}`; wire(); card.querySelectorAll(".px-self button").forEach(b => b.onclick = async () => { const s = Number(b.dataset.v); await rec(it.kind, x, s, q, a); after(s); }); };
  };

  // Speed round: 60 s of multiple choice
  const speedBest = () => { const b = JSON.parse(localStorage.getItem("px-speed-best") || "{}"); return b[st.mod] || 0; };
  const sp = { on: false, end: 0, n: 0, s: 0, timer: null };
  M.speed = () => {
    if (!sp.on) { card.innerHTML = `<div class="px-empty"><div class="px-big">⚡ 60-second speed round</div><div class="ot-muted">Quick multiple choice on definitions and equations. Wrong answers go to Redo Mistakes.</div><div class="ot-row" style="justify-content:center"><button class="ot-btn is-main px-go">Start</button></div></div>`; card.querySelector(".px-go").onclick = () => { Object.assign(sp, { on: true, end: Date.now() + 60000, n: 0, s: 0 }); sp.timer = setInterval(() => { const t = card.querySelector(".px-clock"); const left = Math.max(0, Math.ceil((sp.end - Date.now()) / 1000)); if (t) t.textContent = left + " s"; if (left <= 0) finish(); }, 250); next(); }; return; }
    const G = genMCQ(x => st.mod === "all" || x.m === st.mod); if (!G) return empty();
    showMCQ(G, s => { sp.n++; sp.s += s; if (Date.now() < sp.end) next(); else finish(); });
    card.insertAdjacentHTML("afterbegin", `<div class="px-daily"><span class="px-clock">${Math.ceil((sp.end - Date.now()) / 1000)} s</span> · ${sp.s} right of ${sp.n}</div>`);
  };
  const finish = async () => { if (!sp.on) return; sp.on = false; clearInterval(sp.timer); const b = JSON.parse(localStorage.getItem("px-speed-best") || "{}"); const pb = sp.s > (b[st.mod] || 0); if (pb) { b[st.mod] = sp.s; localStorage.setItem("px-speed-best", JSON.stringify(b)); await PX.tick(`best:speed:${st.mod}`, sp.s); } card.innerHTML = `<div class="px-empty"><div class="px-big">⏱ ${sp.s} right in 60 s</div><div>${pb ? "🏆 New personal best!" : `Best: ${speedBest()}`}</div><div class="ot-row" style="justify-content:center"><button class="ot-btn is-main px-go2">Go again</button></div></div>`; card.querySelector(".px-go2").onclick = () => { M.speed(); }; drawStats(); };

  // Redo mistakes
  M.redo = async () => {
    const Mi = await PX.rj("_Data/mistakes.json", {});
    const keys = Object.keys(Mi).filter(k => st.mod === "all" || Mi[k].m === st.mod);
    statsEl.innerHTML = `<div class="ot-stat"><b>${keys.length}</b><span>mistakes waiting</span></div><div class="ot-stat"><b>${sess.n ? Math.round(100 * sess.s / sess.n) + "%" : "–"}</b><span>this session (${sess.n})</span></div><div class="ot-stat"><b>2×</b><span>right in a row clears one</span></div>`;
    if (!keys.length) { card.innerHTML = `<div class="px-empty"><div class="px-big">🎉 No mistakes to redo</div><div class="ot-muted">Anything you get wrong in any trainer lands here.</div></div>`; return; }
    keys.sort((a, b) => (Mi[a].t || 0) - (Mi[b].t || 0)); const k = keys[Math.floor(Math.random() * Math.min(keys.length, 6))]; const x = Mi[k];
    card.innerHTML = `<div class="px-tag"><span class="ot-badge px-m-${esc(x.m)}">${esc(modName(x.m))}</span><span class="ot-muted">${esc(x.tr || "")} · missed ${x.n}×${x.fixed ? " · right once since" : ""}</span></div><div class="px-prompt px-q">${esc(x.q)}</div><textarea class="px-ta" rows="3" placeholder="Answer, then reveal"></textarea><div class="ot-row"><button class="ot-btn is-main px-rev">Reveal</button></div>`;
    card.querySelector(".px-rev").onclick = () => { const ta = card.querySelector("textarea").value; card.innerHTML = `<div class="px-prompt px-q">${esc(x.q)}</div>${ta ? `<div class="px-yours"><span class="px-k">You wrote</span>${esc(ta)}</div>` : ""}<div class="px-model">${esc(x.a)}</div>${selfMark(null, [["✗ Still wrong", 0], ["✓ Got it now", 1]])}`; card.querySelectorAll(".px-self button").forEach(b => b.onclick = async () => { const s = Number(b.dataset.v); await PX.answer("redo", k, s, { m: x.m, l: x.l, q: x.q, a: x.a, tr: x.tr }); sess.n++; sess.s += s; next(); }); };
  };

  const next = async () => {
    R = await PX.results();
    if (MODE === "daily") { drawStats(); return M.daily(); }
    if (MODE === "speed") { drawStats(); return M.speed(); }
    if (MODE === "redo") return M.redo();
    if (MODE === "mcq") { drawStats(); return M.mcq(); }
    drawStats();
    const x = pick(pool());
    if (!x) return empty();
    M[MODE](x);
  };
  root.addEventListener("keydown", e => { if (e.key === " " && e.target.tagName !== "TEXTAREA" && e.target.tagName !== "INPUT") { const b = card.querySelector(".px-rev"); if (b) { e.preventDefault(); b.click(); } } });
  next();
}
