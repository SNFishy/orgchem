// Reference browser for Definitions / Equations (adapted from the uni vault).
//   await dv.view("_Scripts/reference", {kind: "Definitions"})
// Put it on an "All" page. It reads every chapter page in the same folder
// (e.g. "08 Definitions.md"), takes the "## <kind> this chapter" section and shows
// each "### item" as a card, with chapter filters and a search box.
const RF_GROUP = n => n <= 8 ? "#f5c542" : n <= 14 ? "#f5c542" : n <= 20 ? "#f5c542" : n <= 24 ? "#f5c542" : n <= 29 ? "#4ade80" : "#f5c542";
const RF_COLORS = { PHAS0019: "#f5c542", PHAS0021: "#f5c542", PHAS0022: "#f5c542", PHAS0025: "#f5c542", StatPhys: "#f87171", MathsPA: "#22d3ee", PracAstro: "#4ade80", AstroProc: "#f5c542" };
const RF_ICON = { Definitions: "📖", Equations: "🧮", Derivations: "✍️" };

function rfParse(text, kind) {
  const hero = (text.match(/^> \[!hero\][^\n]*?:\s*(.+)$/m) || [])[1] || "";
  const a = text.indexOf(`## ${kind} this chapter`);
  if (a < 0 || /coming soon/i.test(hero)) return { title: hero, items: [] };
  let body = text.slice(a).split("\n").slice(1).join("\n");
  const nxt = body.search(/^## /m); if (nxt >= 0) body = body.slice(0, nxt);
  body = body.replace(/^> \[!pagefoot\][\s\S]*$/m, "");
  const items = [];
  for (const blk of body.split(/^### /m).slice(1)) {
    const nl = blk.indexOf("\n"), name = (nl < 0 ? blk : blk.slice(0, nl)).trim(), md = (nl < 0 ? "" : blk.slice(nl + 1)).trim();
    if (name) items.push({ name, md });
  }
  return { title: hero.trim(), items };
}

if (typeof dv !== "undefined") {
  const opts = Object.assign({ kind: "Definitions" }, typeof input === "object" && input ? input : {});
  const kind = opts.kind, cur = dv.current(), here = cur.file.path, folder = here.split("/").slice(0, -1).join("/");
  const fm = cur.file.frontmatter || {}, cls = [].concat(fm.cssclasses || []).join(" ");
  const code = (cls.match(/m-(\w+)/) || [])[1] || "";
  const color = RF_COLORS[code] || "#f5c542";
  const one = !!opts.chapter;                           // chapter page: just this page's items, as cards
  const files = one ? [app.vault.getAbstractFileByPath(here)] : app.vault.getMarkdownFiles().filter(f => f.parent && f.parent.path === folder && f.path !== here && new RegExp(`^\\d+ ${kind}$`).test(f.basename))
    .sort((x, y) => x.basename.localeCompare(y.basename, undefined, { numeric: true }));
  const weeks = [];
  for (const f of files) {
    const p = rfParse(await app.vault.cachedRead(f), kind);
    weeks.push({ id: String(parseInt(f.basename, 10)), file: f, title: p.title, items: p.items });
  }
  const total = weeks.reduce((s, w) => s + w.items.length, 0);
  // One chapter is drawn at a time (drawing every card at once made the page lag). Search looks through every
  // chapter but only draws the first matches, with a "Show more" button.
  const LIMIT = 30;
  try { await dv.view("_Scripts/molcard"); } catch (e) {}   // card overlay styles
  let progEl = null;
  const KEY = "oc-known", known = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const kid = (w, it) => `${kind[0]}|${String(w.id).padStart(2, "0")}|${it.name}`;
  const root = dv.container.createDiv({ cls: `rf rf-${kind.toLowerCase()}${one ? " rf-one" : ""}` });
  root.style.setProperty("--c", color);
  const bar = root.createDiv({ cls: "rf-bar" });
  const chips = bar.createDiv({ cls: "rf-chips" });
  const search = bar.createEl("input", { cls: "rf-search", attr: { type: "search", placeholder: `Search all ${total} ${kind.toLowerCase()}…` } });
  const count = root.createDiv({ cls: "rf-count" });
  progEl = bar.createDiv({ cls: "rf-prog" });
  if (one) { chips.style.display = "none"; }
  const list = root.createDiv({ cls: "rf-list" });
  const has = weeks.filter(w => w.items.length);
  let sel = localStorage.getItem(`rf:${here}`) || "";
  if (!has.some(w => w.id === sel)) sel = has.length ? has[0].id : "";
  const mkChip = (id, label, n) => { const b = chips.createEl("button", { cls: "rf-chip", text: label }); b.dataset.id = id; if (n === 0) b.addClass("is-empty"); if (n != null) b.createEl("span", { text: String(n) }); return b; };
  for (const w of weeks) mkChip(w.id, "Ch " + w.id, w.items.length);
  const nice = n => n.replace(/\$/g, "").replace(/\\(theta|Omega|omega|alpha|mu|lambda|rho|sigma|tau|phi|psi|nabla)/g, (m, g) => ({ theta: "θ", Omega: "Ω", omega: "ω", alpha: "α", mu: "μ", lambda: "λ", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", psi: "ψ", nabla: "∇" }[g]));
  for (const w of weeks) for (const it of w.items) it.text = (it.name + " " + it.md).toLowerCase();
  const head = (sec, w, n) => {
    const h = sec.createDiv({ cls: "rf-week-head" });
    const wk = h.createEl("span", { cls: "rf-wk", text: w.id }); wk.style.background = RF_GROUP(Number(w.id)); wk.style.color = "#111";
    const t = h.createEl("a", { cls: "rf-week-t", text: w.title || w.file.basename });
    t.onclick = e => { e.preventDefault(); app.workspace.getLeaf(false).openFile(w.file); };
    h.createEl("span", { cls: "rf-week-n", text: n ? `${n}` : "none" });
  };
  const plain = md => md.replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/!\[\[.*?\]\]/g, "").replace(/\$([^$]+)\$/g, (m, g) => nice("$" + g + "$")).replace(/[*_`]/g, "").replace(/\[\[(?:[^\]|]*\|)?([^\]]+)\]\]/g, "$1").replace(/\s+/g, " ").trim();
  const eqOf = md => { const m = md.match(/\$\$[\s\S]*?\$\$/); return m ? m[0] : ""; };
  const tally = () => { if (!progEl) return; const K = known(); let n = 0, N = 0; for (const w of (one ? weeks : weeks)) for (const it of w.items) { N++; if (K[kid(w, it)]) n++; } progEl.innerHTML = `<b>${n}</b>/${N} collected<span class="rf-pbar"><i style="width:${N ? 100 * n / N : 0}%"></i></span>`; };
  const openCard = (w, it, tile) => {
    const old = document.querySelector(".oc-cardov"); if (old) old.remove();
    const id = kid(w, it), ov = document.createElement("div"); ov.className = "oc-cardov";
    const c = ov.createDiv ? null : null;
    ov.innerHTML = `<div class="oc-mcard rf-mcard" style="--c:${kind === "Equations" ? "#a78bfa" : "#22d3ee"}"><button class="oc-mc-x" aria-label="Close">✕</button>
      <div class="oc-mc-top"><div class="oc-mc-k">${kind === "Equations" ? "🧮 Equation card" : "📖 Definition card"} · Chapter ${w.id}</div><div class="oc-mc-n">${nice(it.name).replace(/[&<>]/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[s]))}</div></div>
      <div class="rf-mbody"></div>
      <div class="oc-mc-act"><button class="oc-mc-3d rf-collect"></button><button class="oc-mc-open rf-open">Open in chapter →</button></div></div>`;
    ov.querySelector(".rf-mbody").appendChild(dv.el("div", it.md));
    document.body.appendChild(ov);
    const btn = ov.querySelector(".rf-collect");
    const paint = () => { const on = !!known()[id]; btn.textContent = on ? "★ Collected" : "☆ I know this: collect it"; btn.classList.toggle("is-on", on); if (tile) tile.classList.toggle("is-known", on); tally(); };
    paint();
    btn.onclick = async () => {
      const K = known(); if (K[id]) delete K[id]; else { K[id] = Date.now();
        try { const ad = app.vault.adapter; let A = []; if (await ad.exists("_Data/activity.json")) A = JSON.parse(await ad.read("_Data/activity.json"));
          const seen = JSON.parse(localStorage.getItem("oc-known-ever") || "{}"); if (!seen[id]) { seen[id] = 1; localStorage.setItem("oc-known-ever", JSON.stringify(seen)); A.push({ t: Date.now(), k: kind === "Equations" ? "eqns" : "defs", s: 1, c: Number(w.id) }); await ad.write("_Data/activity.json", JSON.stringify(A.slice(-20000))); } } catch (e) {} }
      localStorage.setItem(KEY, JSON.stringify(K)); paint();
    };
    const close = () => { ov.remove(); document.removeEventListener("keydown", esc, true); };
    const esc = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    document.addEventListener("keydown", esc, true);
    ov.onclick = e => { if (e.target === ov) close(); };
    ov.querySelector(".oc-mc-x").onclick = close;
    ov.querySelector(".rf-open").onclick = e => { close(); app.workspace.getLeaf(e.ctrlKey || e.metaKey ? "tab" : false).openFile(w.file, { eState: { subpath: "#" + it.name.replace(/[#^|\[\]]/g, " ") } }); };
  };
  const card = (grid, it, w) => {
    w = w || weeks.find(x => x.items.includes(it));
    const c = grid.createDiv({ cls: "rf-tile" + (known()[kid(w, it)] ? " is-known" : "") });
    c.createDiv({ cls: "rf-tn", text: nice(it.name) });
    if (kind === "Equations" && eqOf(it.md)) c.createDiv({ cls: "rf-teq" }).appendChild(dv.el("div", eqOf(it.md)));
    else { const pv = plain(it.md); c.createDiv({ cls: "rf-tp", text: pv.length > 110 ? pv.slice(0, 108) + "…" : pv }); }
    c.createDiv({ cls: "rf-tst" });
    c.onclick = () => openCard(w, it, c);
  };
  let shownMax = LIMIT;
  const draw = () => {
    const q = search.value.trim().toLowerCase();
    chips.querySelectorAll(".rf-chip").forEach(b => b.toggleClass("is-on", !q && b.dataset.id === sel));
    list.empty();
    if (q) {
      const hits = []; for (const w of weeks) for (const it of w.items) if (it.text.includes(q)) hits.push([w, it]);
      count.setText(`${hits.length} match${hits.length === 1 ? "" : "es"} for “${search.value.trim()}” across all chapters` + (hits.length > shownMax ? ` · showing ${shownMax}` : ""));
      let lastW = null, grid = null;
      for (const [w, it] of hits.slice(0, shownMax)) {
        if (w !== lastW) { const sec = list.createDiv({ cls: "rf-week" }); head(sec, w, hits.filter(h => h[0] === w).length); grid = sec.createDiv({ cls: "rf-grid" }); lastW = w; }
        card(grid, it);
      }
      if (hits.length > shownMax) { const m = list.createEl("button", { cls: "rf-more", text: `Show more (${hits.length - shownMax} left)` }); m.onclick = () => { shownMax += LIMIT; draw(); }; }
      return;
    }
    const w = weeks.find(x => x.id === sel);
    if (!w) { count.setText(`No ${kind.toLowerCase()} yet`); return; }
    count.setText(one ? `${w.items.length} ${kind.toLowerCase()} · click a card to study it, then collect the ones you know` : `Chapter ${w.id} · ${w.items.length} ${kind.toLowerCase()} · ${total} in all ${has.length} chapters · click a card to study and collect it`);
    const sec = list.createDiv({ cls: "rf-week" }); head(sec, w, w.items.length);
    const grid = sec.createDiv({ cls: "rf-grid" });
    if (!w.items.length) grid.createDiv({ cls: "rf-none", text: `No ${kind.toLowerCase()} in this chapter` });
    for (const it of w.items) card(grid, it);
    const i = has.indexOf(w), nav = list.createDiv({ cls: "rf-nav" });
    const go = x => { sel = x.id; localStorage.setItem(`rf:${here}`, sel); draw(); root.scrollIntoView({ block: "start" }); };
    if (has[i - 1]) { const b = nav.createEl("button", { cls: "rf-more", text: `◀ Chapter ${has[i - 1].id}` }); b.onclick = () => go(has[i - 1]); }
    if (has[i + 1]) { const b = nav.createEl("button", { cls: "rf-more", text: `Chapter ${has[i + 1].id} ▶` }); b.onclick = () => go(has[i + 1]); b.style.marginLeft = "auto"; }
  };
  chips.querySelectorAll(".rf-chip").forEach(b => b.onclick = () => { if (b.hasClass("is-empty")) return; sel = b.dataset.id; localStorage.setItem(`rf:${here}`, sel); search.value = ""; shownMax = LIMIT; draw(); });
  let tmr = null; search.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { shownMax = LIMIT; draw(); }, 250); };
  draw(); tally();
} else if (typeof module !== "undefined") module.exports = { rfParse };
