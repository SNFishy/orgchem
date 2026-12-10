// Daily 10: ten mixed questions a day, weighted to weak chapters.  await dv.view("_Scripts/daily")
// Same set all day (seeded by date). Saved in _Data/daily.json {YYYY-MM-DD: {keys, ans: {i: choice}, score, done}}
const DY_FILE = "_Data/daily.json";
const dyEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dyRng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const dyYMD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const rich = s => dyEsc(s).replace(/@@img:(.+?)\|(.*?)@@/g, (_, p) => `<img class="dy-inl" src="${img(p)}">`).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const root = dv.container.createDiv({ cls: "ot dy" });
  root.createDiv({ cls: "ot-muted", text: "Loading today's questions…" });
  const [qb, gl, sx, ct, pp, sy, nr, act] = await Promise.all(["qbank", "glossary", "stereo", "tests", "predict", "synth", "named"].map(n => rj(`_Data/${n}.json`, [])).concat([rj("_Data/activity.json", [])]));
  const m3q = await rj("_Data/m3d-quiz.json", { chiral: [], name: [] }), m3s = st => st.replace(/\((?:\d+[a-z]?)?[RS](?:,\s*\d*[a-z]?[RS])*\)-?/g, "").replace(/\b[RS]-/g, "");
  const m3items = [...(m3q.chiral || []).map(r => ({ kind: "rs", r })), ...(m3q.name || []).map(r => ({ kind: "name", r }))];
  const today = dyYMD(new Date()), rnd = dyRng(Number(today.replace(/-/g, "")));
  // chapter weakness from the last 30 days
  const t0 = new Date(today + "T00:00:00").getTime(), acc = {}; for (const a of act) if (a.c && a.s != null && a.t < t0 && a.t > t0 - 30 * 864e5) { const x = acc[a.c] = acc[a.c] || { n: 0, s: 0 }; x.n++; x.s += a.s; }
  const wt = c => { const x = acc[c]; return !x ? 1.2 : x.n < 3 ? 1.1 : 0.4 + 1.6 * (1 - x.s / x.n); };
  const pick = (arr, k, chf) => { const out = [], used = new Set(); for (let j = 0; j < k && arr.length; j++) { const w = arr.map((x, i) => used.has(i) ? 0 : wt(chf(x))); let t = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < arr.length; i++) { t -= w[i]; if (t <= 0) { used.add(i); out.push(arr[i]); break; } } } return out; };
  const shuf = a => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  const mk = {
    qb: q => { const o = shuf(q.options.map((t, i) => ({ t, ok: "ABCD"[i] === q.answer }))); return { src: "Question Bank", ch: q.chapter, prompt: rich(q.q), opts: o.map(x => ({ t: rich(x.t) })), ans: o.findIndex(x => x.ok), explain: q.ms.map(rich).join("<br>"), mq: q.q.replace(/@@img:.*?@@/g, "(structure)"), ma: q.options["ABCD".indexOf(q.answer)] }; },
    gl: g => { const d = shuf([g, ...shuf(gl.filter(x => x.term !== g.term && Math.abs(x.chapter - g.chapter) <= 2)).slice(0, 3)]); return { src: "Glossary", ch: g.chapter, prompt: `<b>Which term is this?</b><br>${dyEsc(g.def)}`, opts: d.map(x => ({ t: dyEsc(x.term) })), ans: d.indexOf(g), explain: dyEsc(g.full), mq: g.def, ma: g.term }; },
    sx: x => { const C = x.kind === "rs" ? ["R", "S"] : x.kind === "ez" ? ["E", "Z"] : x.kind === "chiral" ? ["chiral", "achiral"] : x.kind === "count" ? [0, 1, 2, 3, 4] : [1, 2, 4, 8]; if (!C.map(String).includes(String(x.answer))) C.push(x.answer);
      return { src: "Stereo", ch: (x.chapters || [])[0], prompt: `<b>${{ count: "How many chirality centres?", isomers: "How many stereoisomers?", rs: "Is the highlighted centre R or S?", ez: "Is the highlighted C=C E or Z?", chiral: "Chiral or achiral (meso)?" }[x.kind]}</b> ${dyEsc(x.name)}`, img: x.q, opts: C.map(c => ({ t: String(c) })), ans: C.map(String).indexOf(String(x.answer)), explain: dyEsc(x.explain), aimg: x.a }; },
    ct: t => { const o = shuf([t.answer, ...t.distractors]); return { src: "Chemical tests", ch: (t.chapters || [])[0], prompt: `<b>Identify ${dyEsc(t.formula)}</b><ul>${t.clues.map(([a, b]) => `<li>${dyEsc(a)}: ${dyEsc(b)}</li>`).join("")}</ul>`, opts: o.map(x => ({ t: dyEsc(x) })), ans: o.indexOf(t.answer), explain: t.explain.map(dyEsc).join("<br>"), mq: `${t.formula}: ${t.clues.map(c => c.join(" → ")).join("; ")}`, ma: t.answer }; },
    pp: p => { const o = shuf(p.opts.map((x, i) => ({ ...x, ok: i === 0 }))); return { src: "Predict the product", ch: p.chapter, prompt: `<b>Main product?</b> ${dyEsc(p.rname)} + ${dyEsc(p.reagents)}${p.conditions ? ` <span class="ot-muted">(${dyEsc(p.conditions)})</span>` : ""}`, img: p.rsvg, opts: o.map(x => ({ img: x.svg })), ans: o.findIndex(x => x.ok), explain: dyEsc(p.name), mq: `Product of ${p.rname} + ${p.reagents}?`, ma: p.pname || p.p }; },
    sy: s => ({ src: "Synthesis", ch: s.chapters[0], prompt: `<b>${s.kind === "reagent" ? "Fill the gap" : "Name the intermediate"}</b><br>${s.labels.map((l, i) => (s.kind === "intermediate" && i === s.hide ? "<b>?</b>" : dyEsc(l)) + (i < s.steps.length ? ` <span class="dy-r">⟶ ${s.kind === "reagent" && i === s.hide ? "<b>?</b>" : dyEsc(s.steps[i].reag)} ⟶</span> ` : "")).join("")}`, opts: s.opts.map(t => ({ t: dyEsc(t) })), ans: s.opts.indexOf(s.answer), explain: s.steps.map(x => dyEsc(x.name)).join(" → "), mq: s.labels.join(" → "), ma: s.answer }),
    m3: ({ kind, r }) => {
      const sdf = `07 Molecules/sdf/${r[0]}.sdf`;
      if (kind === "rs") { const c = r[2][Math.floor(rnd() * r[2].length)], C = ["R", "S"]; return { src: "3D Models", ch: (r[3] || [])[0], prompt: `<b>Is the carbon in the gold sphere R or S?</b> ${dyEsc(m3s(r[1]))}<div class="ot-muted">Drag to turn the molecule so the lowest-priority group points away from you.</div>`, m3: { sdf, hl: [c[0]] }, opts: C.map(t => ({ t })), ans: C.indexOf(c[1]), explain: `It is <b>${c[1]}</b>: rank the four groups by atomic number (CIP rules), put group 4 at the back, then 1 → 2 → 3 clockwise is R and anticlockwise is S.`, mq: `Is the highlighted chirality centre in ${m3s(r[1])} R or S? (3D)`, ma: c[1] }; }
      const base = n => n.toLowerCase().replace(/[^a-z]/g, ""), o = shuf([r, ...shuf((m3q.name || []).filter(y => y[2] === r[2] && base(y[1]) !== base(r[1]))).slice(0, 3)]);
      return { src: "3D Models", ch: (r[3] || [])[0], prompt: `<b>Name this molecule.</b> <span class="ot-muted">Drag to turn it. Carbon grey, oxygen red, nitrogen blue.</span>`, m3: { sdf }, opts: o.map(y => ({ t: dyEsc(y[1]) })), ans: o.indexOf(r), explain: `It is <b>${dyEsc(r[1])}</b> (${dyEsc(r[2])}).`, mq: `Name the molecule shown in 3D (${r[2]}).`, ma: r[1] };
    },
    nr: r => { const o = shuf([r, ...shuf(nr.filter(x => x.id !== r.id && x.kind === r.kind)).slice(0, 3)]); return { src: "Named reactions", ch: (r.chapters || [])[0], prompt: `<b>Which named reaction or rule?</b><br>${dyEsc(r.what)}`, opts: o.map(x => ({ t: dyEsc(x.name) })), ans: o.indexOf(r), explain: dyEsc(r.example), mq: r.what, ma: r.name }; },
  };
  const plan = [["qb", qb.filter(q => q.type === "mcq" && q.options), m3items.length ? 2 : 3, q => q.chapter], ["m3", m3items, m3items.length ? 1 : 0, x => (x.r[3] || [])[0]], ["gl", gl, 2, g => g.chapter], ["sx", sx, 1, x => (x.chapters || [])[0]], ["ct", ct, 1, t => (t.chapters || [])[0]], ["pp", pp, 1, p => p.chapter], ["sy", sy.filter(s => s.level === "A-level"), 1, s => s.chapters[0]], ["nr", nr, 1, r => (r.chapters || [])[0]]];
  const items = shuf(plan.flatMap(([k, arr, n, f]) => pick(arr, n, f).map(x => mk[k](x))));
  let D = await rj(DY_FILE, {}); const T = D[today] = D[today] || { ans: {}, n: items.length };
  let i = Math.min(Object.keys(T.ans).length, items.length - 1);
  const streak = () => { let s = 0; const d = new Date(); if (!(D[dyYMD(d)] || {}).done) d.setDate(d.getDate() - 1); while ((D[dyYMD(d)] || {}).done) { s++; d.setDate(d.getDate() - 1); } return s; };
  const draw = () => {
    const done = Object.keys(T.ans).length, score = items.filter((x, j) => T.ans[j] === x.ans).length, finished = done >= items.length;
    let h = `<div class="dy-top"><div class="dy-dots">${items.map((x, j) => `<button class="dy-dot ${j === i ? "is-cur" : ""} ${T.ans[j] == null ? "" : T.ans[j] === x.ans ? "is-ok" : "is-bad"}" data-j="${j}">${j + 1}</button>`).join("")}</div><div class="dy-st"><b>${score}/${done}</b> today · streak <b>${streak()}🔥</b></div></div>`;
    if (finished && i === -1) {
      const last = [...Array(14)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 13 + k); const r = D[dyYMD(d)]; return `<div class="dy-day ${r && r.done ? (r.score >= 8 ? "is-g" : r.score >= 5 ? "is-a" : "is-r") : ""}" title="${dyYMD(d)}${r && r.done ? ": " + r.score + "/10" : ""}">${r && r.done ? r.score : ""}</div>`; }).join("");
      h += `<div class="ot-panel dy-end"><div class="dy-big">${score}/10</div><div>${score === 10 ? "Perfect! 🌟" : score >= 8 ? "Great work." : score >= 5 ? "Solid. Your misses are now in the Trainer Mistakes Deck." : "Tough set. Your misses are now in the Trainer Mistakes Deck."}</div><div class="ot-k">Last 14 days</div><div class="dy-days">${last}</div><div class="ot-row"><button class="ot-btn dy-rev">Review today's questions</button><a class="ot-link dy-deck">open Trainer Mistakes Deck</a></div></div>`;
    } else {
      const x = items[i], a = T.ans[i], shown = a != null;
      h += `<div class="ot-panel dy-card"><div class="dy-h"><span class="ot-badge is-teal">${x.src}</span>${x.ch ? `<span class="ot-muted">ch ${x.ch}</span>` : ""}<span class="ot-muted" style="margin-left:auto">${i + 1} of ${items.length}</span></div>
        <div class="dy-q">${x.prompt}</div>${x.m3 ? `<div class="dy-m3"></div>` : ""}${x.img ? `<div class="ot-img dy-img"><img src="${img(shown && x.aimg ? x.aimg : x.img)}"></div>` : ""}
        <div class="dy-opts ${x.opts[0].img ? "is-img" : ""}">${x.opts.map((o, j) => `<button class="dy-o ${shown ? (j === x.ans ? "is-right" : j === a ? "is-wrong" : "") : ""}" data-o="${j}" ${shown ? "disabled" : ""}>${o.img ? `<img src="${img(o.img)}">` : o.t}</button>`).join("")}</div>
        ${shown ? `<div class="dy-ex ${a === x.ans ? "" : "is-bad"}"><b>${a === x.ans ? "✓ Correct." : "✗ Not quite."}</b> ${x.explain}</div><div class="ot-row"><button class="ot-btn is-main dy-next" style="margin-left:auto">${i >= items.length - 1 || finished ? "See results ▶" : "Next ▶"}</button></div>` : ""}</div>`;
    }
    root.innerHTML = h;
    const m3el = root.querySelector(".dy-m3"); if (m3el) (async () => { try { await dv.view("_Scripts/m3lib"); const x = items[i]; await window.ocM3.mini(m3el, x.m3.sdf, { style: "ball", hl: x.m3.hl, hlCol: "#f5c542", h: 300, z: 1.45 }); } catch (e) { m3el.textContent = "3D viewer could not load."; } })();
    root.querySelectorAll(".dy-dot").forEach(b => b.onclick = () => { i = Number(b.dataset.j); draw(); });
    root.querySelectorAll(".dy-o").forEach(b => b.onclick = async () => {
      const x = items[i], j = Number(b.dataset.o); D = await rj(DY_FILE, {}); const t = D[today] = D[today] || { ans: {}, n: items.length }; t.ans[i] = j; T.ans = t.ans;
      const sc = items.filter((y, k) => t.ans[k] === y.ans).length; t.score = sc; if (!t.t0) t.t0 = Date.now(); if (Object.keys(t.ans).length >= items.length && !t.done) { t.done = true; t.t1 = Date.now(); }
      await wj(DY_FILE, D);
      const A = await rj("_Data/activity.json", []); A.push({ t: Date.now(), k: "daily", s: j === x.ans ? 1 : 0, c: x.ch }); await wj("_Data/activity.json", A.slice(-20000));
      if (j !== x.ans && x.mq) { const M = await rj("_Data/auto-mistakes.json", []); if (!M.some(m => m.q === x.mq)) M.push({ t: Date.now(), src: x.src, q: x.mq, a: x.ma, c: x.ch }); await wj("_Data/auto-mistakes.json", M.slice(-400)); }
      draw();
    });
    const nx = root.querySelector(".dy-next"); if (nx) nx.onclick = () => { const left = items.findIndex((y, k) => T.ans[k] == null); i = left === -1 ? -1 : left; draw(); };
    const rv = root.querySelector(".dy-rev"); if (rv) rv.onclick = () => { i = 0; draw(); };
    const dk = root.querySelector(".dy-deck"); if (dk) dk.onclick = () => app.workspace.openLinkText("Trainer Mistakes Deck", "", true);
  };
  if (Object.keys(T.ans).length >= items.length) i = -1;
  draw();
}
