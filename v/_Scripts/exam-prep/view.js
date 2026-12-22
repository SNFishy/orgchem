// Patched by gen_field_content.py: each branch can pass its own groups and papers.
// Exam prep trackers for the Organic Chemistry vault (adapted from the uni vault's exam-prep view).
//   Practice papers, Redo 1–5 with a score for each go:
//     await dv.view("_Scripts/exam-prep", {papers: "all"})      // every group, with tabs
//   Topic grid: await dv.view("_Scripts/exam-prep", {topics: "OC", cols: [...], rows: [["01", "Title", "[[link|label]] · ..."], ...]})
// Papers come from _Data/papers.json (written by the builder). Ticks and scores are saved in _Data/exam-prep.json.
const EP_FILE = "_Data/exam-prep.json";
const EP_REDOS = 5;
const EP_MODULES = (typeof input === "object" && input && input.modules) || [
  { code: "G1", name: "Foundations · ch 1–8", short: "1–8", icon: "🧱", color: "#60a5fa", ch: [1, 8] },
  { code: "G2", name: "Halides & spectroscopy · ch 9–14", short: "9–14", icon: "🔬", color: "#34d399", ch: [9, 14] },
  { code: "G3", name: "Aromatics to acids · ch 15–20", short: "15–20", icon: "⌬", color: "#f472b6", ch: [15, 20] },
  { code: "G4", name: "Carbonyls & amines · ch 21–24", short: "21–24", icon: "🧪", color: "#fb923c", ch: [21, 24] },
  { code: "G5", name: "Biomolecules · ch 25–29", short: "25–29", icon: "🧬", color: "#a78bfa", ch: [25, 29] },
  { code: "G6", name: "Pericyclic & polymers · ch 30–31", short: "30–31", icon: "🔁", color: "#22d3ee", ch: [30, 31] },
  { code: "SYN", name: "Synoptic papers", short: "Synoptic", icon: "🧩", color: "#f5c542" },
];
const epEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Papers per group from _Data/papers.json. Row key = paper path (scores are stored under it).
function epPapers(list) {
  const out = {};
  for (const m of EP_MODULES) out[m.code] = [];
  for (const p of list || []) {
    const g = p.chapter ? EP_MODULES.find(m => m.ch && p.chapter >= m.ch[0] && p.chapter <= m.ch[1]) : EP_MODULES.find(m => m.syn || m.code === "SYN");
    if (!g) continue;
    out[g.code].push({ key: p.paper, stem: p.code, title: `${p.code} · ${p.title}`, q: p.paper, ans: [{ path: p.ms, label: /^U/.test(p.code) ? "Model answers" : "Mark scheme" }], both: false, chapter: p.chapter });
  }
  for (const k in out) out[k].sort((a, b) => a.stem.localeCompare(b.stem, undefined, { numeric: true }));
  return out;
}

const epScoreNum = s => { if (s == null || s === "") return null; const t = String(s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (f) return (100 * Number(f[1])) / Number(f[2]); const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
const epDate = ts => new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short" });
const epRing = (v, c, size, w) => { const r = (size - w) / 2, C = 2 * Math.PI * r; return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${c}" stroke-opacity=".18" stroke-width="${w}"/><circle class="ep-arc" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}" ${v ? "" : 'opacity="0"'} transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`; };

const epBtns = (p, label, icon) => typeof window !== "undefined" && window.ocOpenBtns ? window.ocOpenBtns(p, label, icon, "ep-ox") : `<button class="ep-pdf" data-open="${epEsc(p)}">${icon} ${epEsc(label)}</button>`;
function epRenderPapers(rowsBy, data, tab, fixed) {
  const R = data.papers || {};
  const mods = EP_MODULES.filter(m => (fixed ? m.code === fixed : tab === "all" ? rowsBy[m.code].length : m.code === tab));
  const tabs = fixed ? [] : [{ id: "all", label: "All papers", icon: "🗂️", c: "#f5c542" }].concat(EP_MODULES.filter(m => rowsBy[m.code].length).map(m => ({ id: m.code, label: m.short, icon: m.icon, c: m.color })));
  const c = fixed || tab !== "all" ? (EP_MODULES.find(m => m.code === (fixed || tab)) || {}).color || "#f5c542" : "#f5c542";
  let n = 0, done = 0, sat = 0, scores = [];
  for (const m of mods) for (const r of rowsBy[m.code]) { n++; const t = R[r.key] || {}; const k = Object.keys(t).length; done += k; if (k) sat++; for (const i in t) { const v = epScoreNum(t[i].s); if (v != null) scores.push(v); } }
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  let h = `<div class="ep" style="--c:${c}">`;
  if (tabs.length) h += `<div class="ep-tabs">${tabs.map(t => `<button class="ep-tab ${t.id === tab ? "is-on" : ""}" data-tab="${t.id}" style="--c:${t.c}"><span>${t.icon}</span>${epEsc(t.label)}</button>`).join("")}</div>`;
  h += `<div class="ep-hero"><div class="ep-ring">${epRing(n ? done / (n * EP_REDOS) : 0, c, 104, 11)}<div><b>${done}</b><span>of ${n * EP_REDOS} goes</span></div></div>
    <div class="ep-stats"><div class="ep-stat"><b>${sat}<small>/${n}</small></b><span>papers tried</span></div><div class="ep-stat"><b>${avg == null ? "–" : avg + "%"}</b><span>average score</span></div><div class="ep-stat"><b>${scores.length ? Math.round(Math.max(...scores)) + "%" : "–"}</b><span>best score</span></div></div>
    <div class="ep-hint">Click a box when you finish a go at the paper, then type your mark in it (like 62% or 47/60). Click the tick again to clear it.</div></div>`;
  for (const m of mods) {
    const rows = rowsBy[m.code];
    h += `<div class="ep-mod" style="--c:${m.color}"><div class="ep-mod-head"><span class="ep-mod-ic">${m.icon}</span><div><div class="ep-mod-name">${epEsc(m.name)}</div><div class="ep-mod-sub">${rows.length} paper${rows.length === 1 ? "" : "s"}</div></div>
      <div class="ep-cols">${Array.from({ length: EP_REDOS }, (_, i) => `<span>Redo ${i + 1}</span>`).join("")}<span>Best</span></div></div>`;
    if (!rows.length) h += `<div class="ep-empty">No papers in this group yet. Run the builder again.</div>`;
    for (const r of rows) {
      const t = R[r.key] || {}, k = Object.keys(t).length;
      const sc = Object.values(t).map(x => epScoreNum(x.s)).filter(v => v != null), best = sc.length ? Math.round(Math.max(...sc)) : null;
      h += `<div class="ep-row ${k === EP_REDOS ? "is-full" : ""}">
        <div class="ep-main"><div class="ep-title">${epEsc(r.title)}</div><div class="ep-pdfs">
          ${epBtns(r.q, "Paper", "📄")}
          ${r.ans.map(a => epBtns(a.path, a.label, "✅")).join("")}${!r.both && !r.ans.length ? `<span class="ep-soon">no answers</span>` : ""}
          <button class="ep-pdf" data-open="06 Exam Prep/Mistake Log.md">✍️ Log mistakes</button></div></div>
        <div class="ep-redos">${Array.from({ length: EP_REDOS }, (_, j) => { const i = j + 1, x = t[i]; return x
          ? `<div class="ep-cell is-on" title="Redo ${i} on ${epDate(x.t)}"><button class="ep-tick" data-key="${epEsc(r.key)}" data-i="${i}" aria-label="Clear redo ${i}">✓<small>${epDate(x.t)}</small></button><input class="ep-score" data-key="${epEsc(r.key)}" data-i="${i}" value="${epEsc(x.s || "")}" placeholder="score"></div>`
          : `<div class="ep-cell"><button class="ep-tick" data-key="${epEsc(r.key)}" data-i="${i}" aria-label="Mark redo ${i} done">${i}</button></div>`; }).join("")}
          <div class="ep-best ${best != null ? "has" : ""}">${best != null ? best + "%" : "–"}</div></div></div>`;
    }
    h += `</div>`;
  }
  return h + `</div>`;
}

// rows: [id, title, links markdown]
function epRenderTopics(code, cols, rows, data) {
  const m = EP_MODULES.find(x => x.code === code) || { color: "#f5c542", short: code };
  const T = (data.topics || {})[code] || {};
  const n = rows.length * cols.length, done = rows.reduce((s, r) => s + cols.filter(c => T[`${r[0]}|${c}`]).length, 0);
  const link = md => epEsc(md).replace(/\[\[([^\]|]+)(?:\\?\|([^\]]+))?\]\]/g, (a, t, l) => `<a class="ep-link" data-link="${epEsc(t)}">${l || t}</a>`);
  let h = `<div class="ep ep-topics" style="--c:${m.color}"><div class="ep-tbar"><div class="ep-tbar-t"><b>${done}<small>/${n}</small></b><span>topic ticks</span></div>
    <div class="ep-tbar-track"><i style="width:${n ? (100 * done) / n : 0}%"></i></div>
    <div class="ep-colstat">${cols.map(c => { const d = rows.filter(r => T[`${r[0]}|${c}`]).length; return `<span title="${epEsc(c)}: ${d} of ${rows.length}"><em>${epEsc(c)}</em><i style="--p:${rows.length ? (100 * d) / rows.length : 0}%"></i></span>`; }).join("")}</div></div>
    <div class="ep-tgrid" style="--ncol:${cols.length}"><div class="ep-thead"><span>Topic</span>${cols.map(c => `<span>${epEsc(c)}</span>`).join("")}</div>`;
  for (const r of rows) {
    const k = cols.filter(c => T[`${r[0]}|${c}`]).length;
    h += `<div class="ep-trow ${k === cols.length ? "is-full" : ""}"><div class="ep-tmain"><span class="ep-wk">${epEsc(r[0])}</span><div><div class="ep-ttitle">${epEsc(r[1])}</div>${r[2] ? `<div class="ep-tlinks">${link(r[2])}</div>` : ""}</div></div>
      ${cols.map(c => { const t = T[`${r[0]}|${c}`]; return `<button class="ep-tt ${t ? "is-on" : ""}" data-row="${epEsc(r[0])}" data-col="${epEsc(c)}" title="${epEsc(c)}${t ? ": done " + epDate(t) : ""}"><span>${t ? "✓" : ""}</span><em>${epEsc(c)}</em></button>`; }).join("")}</div>`;
  }
  return h + `</div></div>`;
}

if (typeof dv !== "undefined") {
  const opts = Object.assign({}, typeof input === "object" && input ? input : {});
  const ad = app.vault.adapter;
  const load = async () => { try { if (await ad.exists(EP_FILE)) return JSON.parse(await ad.read(EP_FILE)); } catch (e) { console.error("exam prep", e); } return {}; };
  const save = async d => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(EP_FILE, JSON.stringify(d, null, 1)); window.dispatchEvent(new CustomEvent("ep-change")); };
  try { await dv.view("_Scripts/openx"); } catch (e) {}
  const openPath = p => { const f = app.vault.getAbstractFileByPath(p); if (f) app.workspace.getLeaf(false).openFile(f); };
  const sourcePath = dv.current() ? dv.current().file.path : "";
  let data = await load();
  const box = dv.container.createDiv();
  let draw;
  if (opts.topics) {
    const code = opts.topics, cols = opts.cols || [], rows = opts.rows || [];
    // Remember totals so the study dashboard can count them.
    data.meta = data.meta || {}; const tot = rows.length * cols.length;
    if (!data.meta[code] || data.meta[code].topics !== tot) { data.meta[code] = Object.assign({}, data.meta[code], { topics: tot }); await save(data); }
    draw = () => {
      box.innerHTML = epRenderTopics(code, cols, rows, data);
      box.querySelectorAll("[data-link]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.link, sourcePath, false); });
      box.querySelectorAll(".ep-tt").forEach(b => b.onclick = async e => {
        e.preventDefault(); data = await load();
        const T = ((data.topics = data.topics || {})[code] = data.topics[code] || {}), k = `${b.dataset.row}|${b.dataset.col}`;
        if (T[k]) delete T[k]; else T[k] = Date.now();
        await save(data); draw();
      });
    };
  } else {
    const fixed = opts.papers && opts.papers !== "all" ? opts.papers : null;
    const uni = opts.src === "uni";
    let plist = []; try { plist = JSON.parse(await ad.read(uni ? "_Data/unipapers.json" : "_Data/papers.json")); } catch (e) {}
    if (!uni) plist = opts.field ? plist.filter(p => p.field === opts.field).concat(opts.extra || []) : opts.everything ? plist.concat(opts.extra || []) : plist.filter(p => !p.field);
    if (uni) plist = plist.map(p => Object.assign({}, p, { title: p.title.replace(/^Synoptic Paper \d+: /, "") }));
    const rowsBy = epPapers(plist);
    let tab = fixed || "all";
    data.meta = data.meta || {}; let changed = false;
    if (!uni) for (const m of EP_MODULES) { const v = rowsBy[m.code].length * EP_REDOS; if (!data.meta[m.code] || data.meta[m.code].papers !== v) { data.meta[m.code] = Object.assign({}, data.meta[m.code], { papers: v }); changed = true; } }
    if (changed) await save(data);
    draw = () => {
      box.innerHTML = epRenderPapers(rowsBy, data, tab, fixed);
      box.querySelectorAll(".ep-tab").forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
      box.querySelectorAll("[data-open]").forEach(b => b.onclick = e => { e.preventDefault(); openPath(b.dataset.open); });
      if (window.ocOpenWire) window.ocOpenWire(box);
      box.querySelectorAll(".ep-tick").forEach(b => b.onclick = async e => {
        e.preventDefault(); data = await load();
        const P = (data.papers = data.papers || {}), t = (P[b.dataset.key] = P[b.dataset.key] || {}), i = b.dataset.i;
        if (t[i]) delete t[i]; else t[i] = { t: Date.now(), s: "" };
        if (!Object.keys(t).length) delete P[b.dataset.key];
        await save(data); draw();
        if (t[i]) { const inp = box.querySelector(`.ep-score[data-key="${CSS.escape(b.dataset.key)}"][data-i="${i}"]`); if (inp) inp.focus(); }
      });
      box.querySelectorAll(".ep-score").forEach(inp => {
        inp.onkeydown = e => { if (e.key === "Enter") inp.blur(); };
        inp.onchange = async () => { data = await load(); const t = ((data.papers || {})[inp.dataset.key] || {})[inp.dataset.i]; if (t) { t.s = inp.value.trim(); await save(data); draw(); if (window.ocDecks) window.ocDecks.missed(); } };
      });
    };
  }
  draw();
  const onChange = async () => { if (!box.isConnected) return window.removeEventListener("ep-change", onChange); data = await load(); if (!box.contains(document.activeElement)) draw(); };
  window.addEventListener("ep-change", onChange);
} else if (typeof module !== "undefined") module.exports = { epPapers, epRenderPapers, epRenderTopics, EP_MODULES };
