// Past papers you can type into. Every answer box in the paper becomes a text box; each part is auto-marked against
// the mark scheme, you can tick/untick any mark point or self-mark instead, and the paper total fills itself in.
//   await dv.view("_Scripts/xmark", {paper, ms, code, marks})   on a paper page (a bar at the top + boxes in the paper)
//   await dv.view("_Scripts/xmark", {summary: true})              all papers: typed, marked, saved scores (Progress, Exam Prep)
//   await dv.view("_Scripts/xmark", {lib: true})                  only defines window.ocMS (used by other views)
// window.ocMS.load(msPath) -> {code, rows: [{key, q, part, answer, points: [{t, m}], marks, ao, guide, mcq}]}
// window.ocMS.score(row, text) -> {got, of, ticks, auto}
// Storage (all mirrored to _Data/local-state.json by persist): localStorage "oc-xa-<code>|<key>" = typed answer,
// "oc-xr-<code>" = {key: {got, of, ticks, adj, auto, mode, t}}. Saved scores: _Data/exam-prep.json (redo slots, as the
// timer does), _Data/paper-results.json (every save, with the per-part marks) and _Data/activity.json {k: "paper"}.
const XM_EP = "_Data/exam-prep.json", XM_RES = "_Data/paper-results.json", XM_ACT = "_Data/activity.json";
if (!window.ocMS || window.ocMS.v !== 1) {
  const norm = k => String(k || "").replace(/[\s*\\]+/g, "").toLowerCase();
  const cells = line => { const c = line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(x => x.trim()); return c; };
  const splitPoints = (ans, marks) => {
    const segs = String(ans).split(/<br\s*\/?>/i).map(x => x.trim()).filter(Boolean);
    // level-of-response questions (no ✓): every indicative point is worth 1, capped at the question's marks
    if (!/✓/.test(ans)) { const bl = segs.filter(x => /^[•\-–]/.test(x)).map(x => x.replace(/^[•\-–]\s*/, "")); if (bl.length >= 2) return bl.map(t => ({ t, m: 1 })); }
    let pts = [], lead = "";
    for (const sg of segs) {
      const n = (sg.match(/✓/g) || []).length, t = sg.replace(/\s*✓\s*/g, " ").replace(/\s+/g, " ").trim();
      if (!n) { lead += (lead ? " " : "") + t; continue; }
      pts.push({ t: (lead ? lead + " " : "") + t, m: n }); lead = "";
    }
    if (lead) { if (pts.length) pts[pts.length - 1].t += " " + lead; else pts.push({ t: lead, m: marks }); }
    const sum = pts.reduce((s, p) => s + p.m, 0);
    if (pts.length && sum < marks) pts[pts.length - 1].m += marks - sum;
    if (pts.length && sum > marks) { let over = sum - marks; for (let i = pts.length - 1; i >= 0 && over > 0; i--) { const cut = Math.min(over, pts[i].m - 1); pts[i].m -= cut; over -= cut; } }
    return pts;
  };
  const parse = (txt) => {
    const rows = []; let hdr = null;
    for (const line of String(txt).split("\n")) {
      if (!/^\s*\|/.test(line)) { hdr = null; continue; }
      const c = cells(line);
      if (/^question$/i.test(c[0])) { hdr = c.map(x => x.toLowerCase()); continue; }
      if (!hdr || /^:?-{2,}/.test(c[0])) continue;
      const m0 = c[0].match(/^(\d+)\s*(.*)$/); if (!m0) continue;
      const ai = 1; let mi = hdr.findIndex(h => /^marks?$/.test(h)); if (mi < 0) mi = 2;
      const marks = Number(String(c[mi] || "").replace(/[^\d.]/g, "")) || 1;
      const aoi = hdr.findIndex(h => /^ao/.test(h)), gi = hdr.findIndex(h => /guidance|notes/.test(h));
      const extra = c.slice(Math.max(mi, aoi, gi) + 1).filter(Boolean);       // university tables carry notes in an unlabelled 4th cell
      const guide = [gi >= 0 ? c[gi] : "", ...extra].filter(Boolean).join(" · ");
      const answer = c[ai] || "", part = m0[2].trim();
      const lm = !part && marks === 1 && (answer.match(/^\s*\**\s*([A-D])\s*\**(?:[.\s:]|$)/) || []);
      rows.push({ key: `${m0[1]}${part ? " " + part : ""}`, nk: norm(m0[1] + part), q: Number(m0[1]), part, answer, marks, ao: aoi >= 0 ? c[aoi] : "", guide,
        mcq: lm && lm[1] ? lm[1] : null, points: lm && lm[1] ? [{ t: lm[1], m: 1 }] : splitPoints(answer, marks) });
    }
    // level-of-response questions written as a bullet list under "### Question N" (no table): one row, 1 mark per point
    const have = new Set(rows.map(r => r.q)); let cur = null, buf = [];
    const flush = () => { if (cur != null && !have.has(cur)) { const bl = buf.filter(l => /^\s*[-•]\s+/.test(l)).map(l => l.replace(/^\s*[-•]\s+/, "").trim()); const rest = buf.filter(l => l.trim() && !/^\s*[-•]\s+/.test(l)).join(" ");
      if (bl.length) rows.push({ key: String(cur), nk: norm(String(cur)), q: cur, part: "", answer: bl.map(t => "• " + t).join("<br>"), marks: 0, ao: "", guide: rest.replace(/\*+/g, ""), mcq: null, points: bl.map(t => ({ t, m: 1 })), lor: true }); } buf = []; };
    for (const line of String(txt).split("\n")) { const h = line.match(/^#{2,3}\s+Question\s+(\d+)/i); if (h) { flush(); cur = Number(h[1]); continue; } if (/^#{1,2}\s/.test(line)) { flush(); cur = null; continue; } if (cur != null) buf.push(line); }
    flush();
    return rows;
  };
  // a part with no row of its own, e.g. "18 (b)(i)" when the scheme has one "18 (b)" row with "(i) … ✓ <br> (ii) … ✓"
  const subRow = (rows, key) => {
    const m = String(key).match(/^(.*\))\s*\(([ivx]+)\)$/); if (!m) return null;
    const par = rows.find(r => r.nk === norm(m[1])); if (!par) return null;
    const segs = String(par.answer).split(/<br\s*\/?>/i); let on = false; const mine = [];
    for (const sg of segs) { const lab = (sg.trim().match(/^\(([ivx]+)\)/) || [])[1]; if (lab) on = lab === m[2]; if (on) mine.push(sg.replace(/^\s*\([ivx]+\)\s*/, "")); }
    if (!mine.length) return null;
    const ans = mine.join(" <br> "), mk = (ans.match(/✓/g) || []).length || 1;
    return Object.assign({}, par, { key, nk: norm(key), part: par.part + "(" + m[2] + ")", answer: ans, marks: mk, points: splitPoints(ans, mk), sub: true });
  };
  // the answer boxes of a paper, read from its markdown: [{key, q, mcq, mk, para, lines}] in order.
  // A paragraph can hold several parts ("(i) … [1] (ii) … [1]"); "**19\*** (a) …" starts a question with a plain (a).
  const partsOf = (src) => {
    const out = []; let q = 0, L = "", r = "";
    const paras = String(src).split(/\n\s*\n/);
    for (const para of paras) {
      if (/class="xans"/.test(para)) { out.push({ key: String(q), q, mcq: true, mk: 1, para }); continue; }
      const tok = /<span class="xq">(\d+)[^<]*<\/span>|^\*\*(\d+)(?:\\\*)?\*\*(?:\s*\(([a-h])\))?|<span class="xp">\(([^)]+)\)<\/span>|<span class="xm">\[(\d+)\]<\/span>/gm;
      for (const m of para.matchAll(tok)) {
        if (m[1] || m[2]) { q = Number(m[1] || m[2]); L = m[3] || ""; r = ""; }
        else if (m[4]) { if (/^[a-h]$/.test(m[4])) { L = m[4]; r = ""; } else r = m[4]; }
        else if (m[5] && q) out.push({ key: `${q}${L ? ` (${L})` : ""}${r ? `(${r})` : ""}`, q, mcq: false, mk: Number(m[5]), para });
      }
      const al = para.match(/\[!answerlines(?:\|(\d+))?\]/); if (al) { const last = out[out.length - 1]; if (last && !last.mcq && last.lines == null) last.lines = Number(al[1] || 2); }
    }
    return out;
  };
  const cache = {};
  const MS = {
    v: 1, norm, parse, subRow, partsOf,
    load: async (path) => {
      if (cache[path]) return cache[path];
      const ad = app.vault.adapter; let txt = "";
      try { txt = await ad.read(path.endsWith(".md") ? path : path + ".md"); } catch (e) { return { rows: [] }; }
      const code = (txt.match(/^paper:\s*"?([^"\n]+)"?/m) || [])[1] || "";
      return (cache[path] = { code, rows: parse(txt) });
    },
    score: (row, text) => {
      const t = String(text || "").trim();
      if (!t) return { got: 0, of: row.marks, ticks: row.points.map(() => false), auto: 0 };
      if (row.mcq) { const L = (t.toUpperCase().match(/[A-D]/) || [])[0]; const ok = L === row.mcq; return { got: ok ? 1 : 0, of: 1, ticks: [ok], auto: ok ? 1 : 0 }; }
      const res = window.ocMark ? window.ocMark.mark(t, row.points.map(p => ({ t: p.t, m: p.m }))) : row.points.map(() => ({ ok: false }));
      const ticks = res.map(r => !!r.ok), got = Math.min(row.marks, row.points.reduce((s, p, i) => s + (ticks[i] ? p.m : 0), 0));
      return { got, of: row.marks, ticks, auto: got };
    }
  };
  window.ocMS = MS;
}
if (typeof dv !== "undefined") {
  const o = input || {}, ad = app.vault.adapter;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(x, null, 1)); };
  const getR = code => { try { return JSON.parse(localStorage.getItem("oc-xr-" + code) || "{}"); } catch (e) { return {}; } };
  const putR = (code, R) => { localStorage.setItem("oc-xr-" + code, JSON.stringify(R)); window.dispatchEvent(new CustomEvent("xr-change", { detail: code })); };
  const AK = (code, key) => `oc-xa-${code}|${key}`;
  const txtOf = (code, key) => { try { return localStorage.getItem(AK(code, key)) || ""; } catch (e) { return ""; } };
  if (!window.ocMark || (window.ocMark.v || 0) < 3) { try { await dv.view("_Scripts/automark"); } catch (e) {} }
  const pct = (g, of) => of ? Math.round(100 * g / of) : 0;
  const allPapers = async () => [...(await rj("_Data/papers.json", [])), ...(await rj("_Data/unipapers.json", []))];

  if (o.lib) { /* window.ocMS only */ }
  else if (o.summary) {
    // ------------------------------------------------------------------ every paper at a glance
    const root = dv.container.createDiv({ cls: "ot xm-sum" });
    const draw = async () => {
      const P = await allPapers(), saved = await rj(XM_RES, []);
      const rows = [];
      for (const p of P) {
        const R = getR(p.code), ks = Object.keys(R), got = ks.reduce((s, k) => s + (R[k].got || 0), 0), of = ks.reduce((s, k) => s + (R[k].of || 0), 0);
        const sv = saved.filter(x => x.code === p.code), best = sv.reduce((b, x) => Math.max(b, x.of ? x.got / x.of : 0), 0), last = sv[sv.length - 1];
        if (ks.length || sv.length) rows.push({ p, n: ks.length, got, of, best, last, tries: sv.length });
      }
      const sv = saved.filter(x => x.of), avg = sv.length ? Math.round(100 * sv.reduce((s, x) => s + x.got / x.of, 0) / sv.length) : 0;
      const bestAll = sv.reduce((b, x) => Math.max(b, x.got / x.of), 0);
      const marked = rows.reduce((s, r) => s + r.n, 0);
      root.innerHTML = `<div class="xm-h"><b>📝 Past papers</b><span class="ot-muted">typed answers, auto-marked</span></div>
        <div class="xm-tiles"><div><b>${sv.length}</b><span>papers saved</span></div><div><b>${sv.length ? avg + "%" : "–"}</b><span>average score</span></div><div><b>${sv.length ? Math.round(100 * bestAll) + "%" : "–"}</b><span>best score</span></div><div><b>${marked}</b><span>parts answered</span></div></div>
        ${rows.length ? `<div class="xm-list">${rows.sort((a, b) => ((b.last || {}).t || 0) - ((a.last || {}).t || 0)).map(r => `<a class="xm-row internal-link" data-href="${esc(r.p.paper)}" href="${esc(r.p.paper)}"><span class="xm-code">${esc(r.p.code)}</span><span class="xm-tt">${esc(r.p.title || "")}</span><span class="xm-bar"><i style="width:${r.of ? pct(r.got, r.p.marks || 100) : 0}%"></i></span><span class="xm-sc">${r.of ? `${r.got}/${r.p.marks || 100}` : "–"}</span><span class="xm-best">${r.tries ? `best ${Math.round(100 * r.best)}% · ${r.tries} save${r.tries > 1 ? "s" : ""}` : "not saved yet"}</span></a>`).join("")}</div>`
          : `<p class="ot-muted">No paper answered yet. Open any chapter's <b>Paper</b> tab, type into the boxes and press <b>Mark</b>.</p>`}`;
      root.querySelectorAll(".xm-row").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.href, "", false); });
    };
    await draw();
    const h = () => { if (!root.isConnected) { window.removeEventListener("xr-change", h); return; } draw(); }; window.addEventListener("xr-change", h);
  } else {
    // ------------------------------------------------------------------ one paper
    const code = o.code, MSd = await window.ocMS.load(o.ms), rows = MSd.rows, byK = {}; rows.forEach(r => byK[r.nk] = r);
    const total = o.marks || rows.reduce((s, r) => s + r.marks, 0);
    // where each answer box sits: read the paper's own markdown, paragraph by paragraph
    let src = ""; try { src = await ad.read(o.paper); } catch (e) {}
    const plain = s => String(s).replace(/<[^>]+>/g, "").replace(/!\[\[[^\]]*\]\]/g, "").replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2").replace(/[*_`$\\]/g, "").replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase();
    const parts = window.ocMS.partsOf(src).map(x => Object.assign(x, { fp: x.mcq ? "" : plain(x.para).slice(0, 48) }));
    const rowFor = (key) => {
      let r = byK[window.ocMS.norm(key)] || window.ocMS.subRow(rows, key) || byK[window.ocMS.norm(key.replace(/\s.*$/, ""))] || null;
      const p = parts.find(x => x.key === key);
      // "(i) … and (ii) …" written as one part: use the parent row when that is the one with the right marks
      if (r && p && p.mk && r.marks && r.marks !== p.mk) { const par = byK[window.ocMS.norm(key.replace(/\([ivx]+\)$/, ""))]; if (par && par.marks === p.mk) r = par; }
      if (r && !r.marks && p && p.mk) r = Object.assign({}, r, { marks: p.mk });            // level-of-response row: marks come from the paper
      return r;
    };
    const written = parts.filter(p => !p.mcq), mcqs = parts.filter(p => p.mcq);
    // ---------------- top bar
    const bar = dv.container.createDiv({ cls: "ot xm-bar-top" });
    let armed = 0;
    const totals = () => { const R = getR(code); let got = 0, auto = 0, n = 0, typed = 0; for (const p of parts) { const r = R[p.key]; if (r) { got += r.got || 0; auto += r.auto || 0; n++; } if (txtOf(code, p.key).trim()) typed++; } return { got, auto, n, typed }; };
    const drawBar = () => {
      const T = totals(), all = parts.length;
      bar.innerHTML = `<div class="xm-top"><div class="xm-big"><b>${T.got}</b><span>/ ${total}</span></div>
        <div class="xm-info"><b>Answer in the boxes, then mark</b><span>${T.typed} of ${all} answers typed · ${T.n} marked${T.got !== T.auto ? ` · auto-mark gave ${T.auto}, you changed it to ${T.got}` : ""}. Every mark can be changed: tap a mark point, use − / +, or self-mark.</span>
        <div class="ot-bar"><i style="width:${pct(T.got, total)}%"></i></div></div>
        <div class="xm-btns"><button class="ot-btn is-main xm-all">✓ Mark everything I've typed</button><button class="ot-btn is-good xm-save" ${T.n ? "" : "disabled"}>Save ${T.got}/${total} to Exam Prep</button><button class="ot-btn xm-new" title="Clear your answers and marks for a fresh attempt">${armed ? "Click again to clear" : "↺ New attempt"}</button></div></div><div class="xm-msg ot-muted"></div>`;
      const b = s => bar.querySelector(s);
      b(".xm-all").onclick = () => {
        const R = getR(code);
        for (const p of parts) { const row = rowFor(p.key), t = txtOf(code, p.key); if (!row || !t.trim()) continue; const old = R[p.key];
          if (old && (old.mode === "self" || old.adj || old.edited)) continue;                 // keep marks you changed yourself
          const s = window.ocMS.score(row, t); R[p.key] = { got: s.got, of: row.marks, ticks: s.ticks, adj: 0, auto: s.auto, mode: "auto", t: Date.now() }; }
        putR(code, R); redrawAll();
      };
      b(".xm-new").onclick = () => { if (!armed) { armed = 1; drawBar(); setTimeout(() => { armed = 0; if (bar.isConnected) drawBar(); }, 4000); return; }
        armed = 0; for (const p of parts) localStorage.removeItem(AK(code, p.key)); putR(code, {}); redrawAll(); };
      b(".xm-save").onclick = async () => {
        const T2 = totals(), R = getR(code);
        const d = await rj(XM_EP, {}); const PP = (d.papers = d.papers || {}), t = (PP[o.paper] = PP[o.paper] || {}); let i = 1; while (t[i] && i < 5) i++;
        if (t[i]) { b(".xm-msg").textContent = "All 5 redo slots in Exam Prep are full. Clear one there first."; return; }
        t[i] = { t: Date.now(), s: `${T2.got}/${total}`, auto: true }; await wj(XM_EP, d);
        const res = await rj(XM_RES, []); res.push({ code, paper: o.paper, t: Date.now(), got: T2.got, of: total, auto: T2.auto, parts: Object.fromEntries(Object.entries(R).map(([k, v]) => [k, [v.got, v.of]])) }); await wj(XM_RES, res);
        const a = await rj(XM_ACT, []); a.push({ t: Date.now(), k: "paper", s: T2.got / total, c: null, p: code, auto: 1 }); await ad.write(XM_ACT, JSON.stringify(a.slice(-20000)));
        window.dispatchEvent(new CustomEvent("ep-change")); window.dispatchEvent(new CustomEvent("xr-change", { detail: code })); if (window.ocDecks) try { window.ocDecks.missed(); } catch (e) {}
        b(".xm-msg").textContent = `Saved ${T2.got}/${total} as redo ${i} in Exam Prep. It counts on your Progress page.`;
      };
      // the exam timer's own score box gets the total too
      const scope = dv.container.closest(".markdown-preview-view, .markdown-reading-view, .view-content") || document;
      scope.querySelectorAll(".tm-score").forEach(x => { if (!x.dataset.touched) { x.value = T.n ? `${T.got}/${total}` : ""; x.oninput = () => x.dataset.touched = "1"; } });
    };
    // ---------------- boxes inside the paper
    const scope = () => dv.container.closest(".markdown-preview-view, .markdown-reading-view, .view-content") || document.body;
    const hosts = new Map();       // key -> {el, w}
    const modelHtml = (row) => {
      const img = s => s.replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (m, n) => { let f = null; try { f = app.metadataCache.getFirstLinkpathDest(n, o.ms); } catch (e) {} return f ? `<img class="xm-img" src="${app.vault.adapter.getResourcePath(f.path)}">` : ""; });
      const md = s => img(esc(s).replace(/&lt;br\s*\/?&gt;/gi, "<br>")).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
      return `<div class="xm-ms"><div><span class="ot-k">Mark scheme</span> ${md(row.answer)}</div>${row.guide ? `<div class="xm-g"><span class="ot-k">Guidance</span> ${md(row.guide)}</div>` : ""}</div>`;
    };
    const mkWritten = (p, blockEl) => {
      const row = rowFor(p.key);
      const host = document.createElement("div"); host.className = "xm-part"; host.dataset.k = p.key;
      let anchor = blockEl; while (anchor.nextElementSibling && anchor.nextElementSibling.classList.contains("xm-part")) anchor = anchor.nextElementSibling;
      anchor.after(host);                                                        // straight under the question text
      if (!row) { host.innerHTML = `<textarea class="am-ta" rows="${Math.max(2, p.lines || 3, (p.mk || 0) + 1)}" placeholder="Type your answer"></textarea><div class="ot-muted">No mark scheme row for ${esc(p.key)}: mark this one yourself.</div>`; const ta = host.querySelector("textarea"); ta.value = txtOf(code, p.key); ta.oninput = () => localStorage.setItem(AK(code, p.key), ta.value); return { el: host }; }
      const R = getR(code), init = R[p.key];
      const w = window.ocMark.widget(host, {
        key: AK(code, p.key), q: blockEl.textContent, points: row.points, total: row.marks, rows: Math.min(10, Math.max(2, p.lines || 3, (row.marks || 0) + 1)),
        placeholder: `Your answer to ${p.key} [${row.marks} mark${row.marks > 1 ? "s" : ""}]`, model: modelHtml(row), modelLabel: "Mark scheme",
        init: init && Array.isArray(init.ticks) && init.ticks.length === row.points.length ? init : null, saveLabel: "Keep this mark",
        onChange: r => { const R2 = getR(code), was = R2[p.key]; R2[p.key] = { got: r.got, of: r.of, ticks: r.ticks, adj: r.adj, auto: r.auto, mode: r.mode, edited: r.auto != null && r.got !== r.auto, t: Date.now() }; if (!was || was.got !== r.got || was.mode !== r.mode || JSON.stringify(was.ticks) !== JSON.stringify(r.ticks)) { localStorage.setItem("oc-xr-" + code, JSON.stringify(R2)); drawBar(); } },
        onSave: async r => { const R2 = getR(code); R2[p.key] = { got: r.got, of: r.of, ticks: r.ticks, adj: 0, auto: r.auto, mode: r.mode, edited: r.auto != null && r.got !== r.auto, t: Date.now() }; putR(code, R2); }
      });
      return { el: host, w };
    };
    const mkMcq = (p, xans) => {
      const row = rowFor(p.key), box = xans.querySelector(".xbox"); if (!box) return null;
      const inp = document.createElement("input"); inp.className = "xm-mcq"; inp.maxLength = 1; inp.placeholder = "?"; inp.value = txtOf(code, p.key);
      const badge = document.createElement("button"); badge.className = "xm-ok"; badge.title = "Auto-marked. Click to change the mark.";
      box.replaceWith(inp); inp.after(badge);
      const show = () => { const r = getR(code)[p.key]; badge.textContent = r ? (r.got ? "✓ 1" : "✗ 0") + (r.edited ? " (you)" : "") : ""; badge.className = "xm-ok " + (r ? (r.got ? "is-good" : "is-bad") : "is-none"); };
      inp.oninput = () => { inp.value = inp.value.toUpperCase().replace(/[^A-D]/g, ""); localStorage.setItem(AK(code, p.key), inp.value); const R = getR(code);
        if (!inp.value) delete R[p.key]; else if (row) { const s = window.ocMS.score(row, inp.value); R[p.key] = { got: s.got, of: 1, ticks: s.ticks, adj: 0, auto: s.auto, mode: "auto", t: Date.now() }; }
        putR(code, R); show(); };
      badge.onclick = () => { const R = getR(code), r = R[p.key]; if (!r) return; r.got = r.got ? 0 : 1; r.edited = r.got !== r.auto; putR(code, R); show(); };
      show(); return { el: inp, show };
    };
    const enhance = () => {
      const sc = scope(); if (!sc) return;
      sc.classList.add("xm-on");
      // multiple-choice: answer box after each question (key = the nearest question number above it)
      let lastQ = null;
      sc.querySelectorAll("span.xq, .xans").forEach(el => {
        if (el.matches("span.xq")) { lastQ = el.textContent.replace(/\D/g, ""); return; }
        if (el.dataset.xm || !lastQ) return; el.dataset.xm = "1"; const p = mcqs.find(x => String(x.q) === lastQ); if (p) { const h = mkMcq(p, el); if (h) hosts.set(p.key, h); }
      });
      // written parts: the paragraph holding the [n] marks, matched to the markdown by its text
      sc.querySelectorAll("span.xm").forEach(xm => {
        if (xm.closest(".xans") || xm.dataset.xm) return;
        const blk = xm.closest("p, li, td") || xm.parentElement; const holder = blk;
        const fp = (blk.textContent || "").replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase().slice(0, 48);
        const used = new Set([...hosts.keys()]);
        const p = written.find(x => !used.has(x.key) && x.fp && (x.fp.startsWith(fp.slice(0, 30)) || fp.startsWith(x.fp.slice(0, 30)))) || null;
        xm.dataset.xm = "1"; if (!p) return;
        hosts.set(p.key, mkWritten(p, holder));
      });
    };
    const redrawAll = () => { for (const [k, h] of [...hosts]) { if (h.show) h.show(); else if (h.w) { const r = getR(code)[k]; if (h.el.isConnected) { h.el.innerHTML = ""; const p = written.find(x => x.key === k); const prev = h.el.previousElementSibling; h.el.remove(); hosts.delete(k); if (prev) hosts.set(k, mkWritten(p, prev)); } } } drawBar(); };
    drawBar();
    let tries = 0; const kick = () => { enhance(); if (tries++ < 30) setTimeout(kick, tries < 10 ? 200 : 1000); }; setTimeout(kick, 50);
    // Obsidian renders long notes in pieces as you scroll: enhance new pieces as they appear
    const sc0 = scope(); if (sc0) { const mo = new MutationObserver(() => { if (!bar.isConnected) { mo.disconnect(); return; } for (const [k, h] of [...hosts]) if (!h.el.isConnected) hosts.delete(k); clearTimeout(mo._t); mo._t = setTimeout(enhance, 120); }); mo.observe(sc0, { childList: true, subtree: true }); }
    const hx = e => { if (!bar.isConnected) { window.removeEventListener("xr-change", hx); return; } if (e.detail === code) drawBar(); }; window.addEventListener("xr-change", hx);
  }
}
