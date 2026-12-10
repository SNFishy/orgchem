// Glossary quiz: definition -> term.  await dv.view("_Scripts/glossary")
// Data: _Data/glossary.json. Results: _Data/glossary-results.json {id: {n, ok, last, last_s, ch}}
const GL_RES = "_Data/glossary-results.json", GL_ACT = "_Data/activity.json";
const glEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const glNorm = s => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/center/g, "centre").replace(/([iy])z(e|ation|ing|ed)/g, "$1s$2").replace(/sulph/g, "sulf").replace(/aluminum/g, "aluminium").replace(/[^a-z0-9]+/g, " ").trim();
const glLev = (a, b) => { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
// 1 = right, 0.5 = close, 0 = wrong
const glScore = (ans, term) => {
  const a = glNorm(ans); if (!a) return 0;
  const forms = new Set([term, term.replace(/\s*\(.*?\)\s*/g, " "), ...(term.match(/\((.*?)\)/g) || []).map(x => x.slice(1, -1)), ...term.split(/\s+or\s+|\s*\/\s*|,\s*/)].map(glNorm).filter(Boolean));
  for (const f of forms) { const s = a.replace(/s$/, ""), g = f.replace(/s$/, ""); if (s === g || glLev(s, g) <= Math.max(1, Math.floor(g.length / 7))) return 1; }
  for (const f of forms) { const tw = f.split(" ").filter(w => w.length > 2), aw = new Set(a.split(" ")); if (glLev(a, f) <= Math.ceil(f.length / 3.5) || (tw.length > 1 && tw.filter(w => aw.has(w) || [...aw].some(x => glLev(x, w) <= 1)).length / tw.length >= 0.5)) return 0.5; }
  return 0;
};
if (typeof dv !== "undefined") {
  const ocMiss = async (src, q, a, c) => { const ad2 = app.vault.adapter; let m = []; try { if (await ad2.exists("_Data/auto-mistakes.json")) m = JSON.parse(await ad2.read("_Data/auto-mistakes.json")); } catch (e) {} if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await ad2.write("_Data/auto-mistakes.json", JSON.stringify(m.slice(-400))); };
  const ad = app.vault.adapter;
  const G = JSON.parse(await ad.read("_Data/glossary.json"));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const st = JSON.parse(localStorage.getItem("oc-gl") || "{}");
  let res = await rj(GL_RES, {}), mode = st.m || "type", c1 = st.a || 1, c2 = st.b || 31, cur = null, score = null, given = "", opts = [], round = { n: 0, s: 0 };
  const root = dv.container.createDiv({ cls: "ot gl" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel ot-row" });
  const mB = {}; for (const [k, t] of [["type", "⌨️ Type the term"], ["mcq", "🔘 Multiple choice"]]) { const b = mB[k] = bar.createEl("button", { cls: "ot-chip", text: t }); b.onclick = () => { mode = k; keep(); next(); }; }
  bar.createSpan({ cls: "ot-k", text: "Chapters" }).style.marginLeft = "auto";
  const chs = [...new Set(G.map(g => g.chapter))].sort((a, b) => a - b);
  const mk = v => { const s = bar.createEl("select", { cls: "dropdown" }); for (const c of chs) s.createEl("option", { text: String(c), value: String(c) }); s.value = String(v); return s; };
  const sA = mk(c1); bar.createSpan({ text: "to" }); const sB = mk(c2);
  const card = root.createDiv({ cls: "ot-panel gl-card" });
  const keep = () => localStorage.setItem("oc-gl", JSON.stringify({ m: mode, a: c1, b: c2 }));
  const pool = () => G.filter(g => g.chapter >= Math.min(c1, c2) && g.chapter <= Math.max(c1, c2));
  const drawStats = () => { const P = pool(), seen = P.filter(g => res[g.id]); for (const k in mB) mB[k].toggleClass("is-on", k === mode);
    stats.innerHTML = `<div class="ot-stat"><b>${seen.length}<small>/${P.length}</small></b><span>terms tried</span></div><div class="ot-stat"><b>${seen.filter(g => res[g.id].last_s === 1).length}</b><span>known (latest go)</span></div><div class="ot-stat"><b>${round.n ? Math.round(100 * round.s / round.n) + "%" : "–"}</b><span>this session (${round.n})</span></div>`; };
  const draw = () => {
    const g = cur; if (!g) { card.innerHTML = `<p class="ot-muted">No terms in this range.</p>`; return; }
    const done = score != null;
    let h = `<div class="gl-h"><span class="ot-badge">Chapter ${g.chapter}</span>${res[g.id] ? `<span class="ot-muted">seen ${res[g.id].n}×</span>` : `<span class="ot-muted">new</span>`}</div><div class="gl-def">${glEsc(g.def)}</div>`;
    if (mode === "type") {
      h += done ? `<div class="gl-res ${score === 1 ? "" : score ? "is-mid" : "is-bad"}"><b>${score === 1 ? "✓ Correct" : score ? "~ Close: half credit" : "✗ Not quite"}</b>${given ? ` · you wrote <i>${glEsc(given)}</i>` : ""}<div class="gl-term">${glEsc(g.term)}</div></div>`
        : `<div class="ot-row"><input class="gl-in" placeholder="Type the term and press Enter" autocomplete="off"><button class="ot-btn is-main gl-chk">Check</button><button class="ot-btn gl-skip">Show me</button></div>`;
    } else {
      h += `<div class="gl-opts">${opts.map(o => `<button class="gl-opt ${done ? (o.id === g.id ? "is-right" : o.term === given ? "is-wrong" : "") : ""}" data-t="${glEsc(o.term)}" ${done ? "disabled" : ""}>${glEsc(o.term)}</button>`).join("")}</div>`;
    }
    if (done) h += `<div class="ot-row">${score < 1 ? `<button class="ot-btn gl-over">I was right, count it</button>` : ""}<a class="ot-link gl-open">open in Definitions</a><button class="ot-btn is-main gl-next" style="margin-left:auto">Next ▶ <small>(Enter)</small></button></div>`;
    card.innerHTML = h;
    const inp = card.querySelector(".gl-in"); if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === "Enter") mark(inp.value); }; }
    const ck = card.querySelector(".gl-chk"); if (ck) ck.onclick = () => mark(inp.value);
    const sk = card.querySelector(".gl-skip"); if (sk) sk.onclick = () => mark("");
    card.querySelectorAll(".gl-opt").forEach(b => b.onclick = () => mark(b.dataset.t, b.dataset.t === g.term ? 1 : 0));
    const ov = card.querySelector(".gl-over"); if (ov) ov.onclick = async () => { round.s += 1 - score; score = 1; await rec(1, true); drawStats(); draw(); };
    const op = card.querySelector(".gl-open"); if (op) op.onclick = () => app.workspace.openLinkText(g.link, "", true);
    const nx = card.querySelector(".gl-next"); if (nx) { nx.onclick = next; nx.focus(); }
  };
  const rec = async (s, fix) => {
    res = await rj(GL_RES, {}); const r = res[cur.id] = res[cur.id] || { n: 0, ok: 0 }; if (!fix) r.n++; else r.ok -= r.last_s || 0; r.ok += s; r.last_s = s; r.last = Date.now(); r.ch = cur.chapter;
    await wj(GL_RES, res); if (!fix) { const a = await rj(GL_ACT, []); a.push({ t: Date.now(), k: "glossary", s, c: cur.chapter }); await wj(GL_ACT, a.slice(-20000)); }
  };
  const mark = async (ans, forced) => { given = ans.trim(); score = forced != null ? forced : glScore(given, cur.term); round.n++; round.s += score; await rec(score); if (score < 1) await ocMiss("Glossary", "Term: " + cur.full, cur.term, cur.chapter); drawStats(); draw(); };
  const next = () => {
    const P = pool(); if (!P.length) { cur = null; draw(); return; }
    const w = P.map(g => { const r = res[g.id]; return !r ? 2 : r.last_s === 1 ? (Date.now() - r.last > 5 * 864e5 ? 0.8 : 0.15) : 3; });
    let t = Math.random() * w.reduce((a, b) => a + b, 0); cur = P[P.length - 1]; for (let i = 0; i < P.length; i++) { t -= w[i]; if (t <= 0) { cur = P[i]; break; } }
    const same = G.filter(x => x.id !== cur.id && x.term !== cur.term && Math.abs(x.chapter - cur.chapter) <= 2);
    const pick3 = []; while (pick3.length < 3 && same.length) pick3.push(same.splice(Math.floor(Math.random() * same.length), 1)[0]);
    opts = [cur, ...pick3].map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    score = null; given = ""; drawStats(); draw();
  };
  sA.onchange = () => { c1 = Number(sA.value); keep(); next(); }; sB.onchange = () => { c2 = Number(sB.value); keep(); next(); };
  next();
}
