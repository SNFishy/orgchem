// Flashcards, one at a time (or as a tidy list). Reads the Spaced Repetition card text below the
// [!cardsrc] marker in the current note, so the plugin's decks and scheduling keep working.
//   await dv.view("_Scripts/fcards")
if (typeof dv !== "undefined") {
  const file = dv.current().file.path, KEY = "oc-fc-" + file;
  const raw = await app.vault.adapter.read(file);
  const src = raw.split(/^> \[!cardsrc\].*$/m)[1] || "";
  const clean = s => s.replace(/<!--SR:[^>]*-->/g, "").trim();
  const cards = []; let deck = "Cards";
  src.split(/^## /m).forEach((sec, si) => {
    let body = sec;
    if (si > 0) { const nl = sec.indexOf("\n"); deck = (nl < 0 ? sec : sec.slice(0, nl)).trim(); body = nl < 0 ? "" : sec.slice(nl + 1); }
    body = body.replace(/^#flashcards\S*\s*$/gm, "").replace(/^> \[!pagefoot\][\s\S]*$/m, "");
    for (const blk of body.split(/\n\s*\n/)) {
      const L = blk.split("\n").filter(x => x.trim());
      const qi = L.findIndex(x => /^\?\??\s*$/.test(x.trim()));
      if (qi > 0) { cards.push({ d: deck, q: clean(L.slice(0, qi).join("\n")), a: clean(L.slice(qi + 1).join("\n")) }); continue; }
      for (const ln of L) {
        const m = ln.match(/^(.*?):::?(.*)$/);
        if (m && m[1].trim() && m[2].trim()) cards.push({ d: deck, q: clean(m[1]), a: clean(m[2]) });
      }
    }
  });
  const decks = [...new Set(cards.map(c => c.d))];
  let st = Object.assign({ deck: "all", i: 0, mode: "card", known: {}, only: false, view: "due" }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  const save = () => localStorage.setItem(KEY, JSON.stringify(st));
  // Ratings also go to _Data/fcards-results.json {file: {question: {k, t, n}}} and each rating logs {k:"cards"} to
  // _Data/activity.json, so Progress, All-Time Stats and badges count them.
  const FR = "_Data/fcards-results.json", ad = app.vault.adapter;
  const qk = q => String(q || "").replace(/\s+/g, " ").trim();
  const chm = file.match(/(?:^|\/)(\d\d) Flashcards\.md$/), CH = chm ? Number(chm[1]) : undefined;
  let RES = {}; try { if (await ad.exists(FR)) RES = JSON.parse(await ad.read(FR)) || {}; } catch (e) { RES = {}; }
  const R = RES[file] = RES[file] || {};
  const writeRes = async () => { let all = {}; try { if (await ad.exists(FR)) all = JSON.parse(await ad.read(FR)) || {}; } catch (e) {} all[file] = R; await ad.write(FR, JSON.stringify(all)); };
  const logAct = async s => { let a = []; try { if (await ad.exists("_Data/activity.json")) a = JSON.parse(await ad.read("_Data/activity.json")); } catch (e) {} a.push({ t: Date.now(), k: "cards", s, c: CH }); await ad.write("_Data/activity.json", JSON.stringify(a.slice(-20000))); };
  const id = c => c.d + "|" + c.q;
  // bring over cards marked known before ratings were saved to the vault
  { let moved = 0; for (const c of cards) if (st.known[id(c)] && !(R[qk(c.q)] && R[qk(c.q)].k)) { R[qk(c.q)] = { k: 1, t: Date.now(), n: 1 }; moved++; }
    for (const c of cards) { const r = R[qk(c.q)]; if (r && r.k) st.known[id(c)] = 1; else if (r && !r.k) delete st.known[id(c)]; }
    if (moved) await writeRes(); }
  // Spaced repetition: Again / Hard / Good / Easy set when the card is due next (days). {k, t, n, due, iv, ef}
  const DAY = 864e5, sod = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const rOf = c => R[qk(c.q)];
  const dueOf = r => r ? (r.due != null ? r.due : sod(r.t || 0) + DAY) : null;
  const isDue = c => { const r = rOf(c); return !r || dueOf(r) <= Date.now(); };
  const plan = (r, g) => { // g: 0 again, 1 hard, 2 good, 3 easy -> {iv (days), ef}
    const fresh = !r || r.iv == null; let iv = fresh ? 0 : r.iv, ef = r && r.ef ? r.ef : 2.5;
    if (g === 0) return { iv: 0, ef: Math.max(1.3, ef - 0.2) };
    if (g === 1) return { iv: fresh ? 1 : Math.max(1, Math.round(iv * 1.2)), ef: Math.max(1.3, ef - 0.15) };
    if (g === 2) return { iv: fresh ? 1 : iv < 2 ? 3 : Math.round(iv * ef), ef };
    return { iv: fresh ? 4 : Math.max(4, Math.round(iv * ef * 1.3)), ef: ef + 0.15 };
  };
  const ivLabel = d => d === 0 ? "<10m" : d < 31 ? d + "d" : d < 365 ? Math.round(d / 30) + "mo" : (d / 365).toFixed(1) + "y";
  const rate = (c, g) => { const r = R[qk(c.q)] || { n: 0 }, p = plan(r, g), ok = g > 0;
    r.k = ok ? 1 : 0; r.t = Date.now(); r.n = (r.n || 0) + 1; r.iv = p.iv; r.ef = Math.round(p.ef * 100) / 100;
    r.due = p.iv === 0 ? Date.now() + 10 * 60e3 : sod(Date.now()) + p.iv * DAY + 4 * 36e5; R[qk(c.q)] = r;
    if (ok) st.known[id(c)] = 1; else delete st.known[id(c)]; writeRes().catch(e => console.error(e)); logAct(ok ? 1 : 0).catch(e => console.error(e)); };
  const list = () => { const L = cards.filter(c => (st.deck === "all" || c.d === st.deck) && (st.view !== "due" || isDue(c)));
    if (st.view === "due") L.sort((a, b) => (rOf(a) ? 0 : 1) - (rOf(b) ? 0 : 1) || (dueOf(rOf(a)) || 0) - (dueOf(rOf(b)) || 0)); return L; };
  const md = (txt, el) => { el.empty(); dv.el("div", txt, { container: el, cls: "fc-md" }); };
  const root = dv.container.createDiv({ cls: "fc" }); root.tabIndex = 0;
  const bar = root.createDiv({ cls: "fc-bar" }), chips = root.createDiv({ cls: "fc-chips" }), stage = root.createDiv({ cls: "fc-view" });
  let open = false;
  const btn = (p, t, cls, fn) => { const b = p.createEl("button", { text: t, cls }); b.onclick = e => { e.stopPropagation(); fn(); }; return b; };
  const draw = () => {
    save(); const L = list(); if (st.i >= L.length) st.i = 0;
    const known = cards.filter(c => st.known[id(c)]).length, dueN = cards.filter(c => rOf(c) && isDue(c)).length, newN = cards.filter(c => !rOf(c)).length;
    bar.empty();
    const pr = bar.createDiv({ cls: "fc-prog" });
    pr.createEl("b", { text: `${known}/${cards.length}` }); pr.createSpan({ text: "known" });
    pr.createDiv({ cls: "fc-meter" }).createEl("i").style.width = (100 * known / Math.max(1, cards.length)) + "%";
    const dn = pr.createSpan({ cls: "fc-due" }); dn.createEl("b", { text: String(dueN) }); dn.appendText(" due · "); dn.createEl("b", { text: String(newN) }); dn.appendText(" new");
    const sw = bar.createDiv({ cls: "fc-seg" });
    btn(sw, "Cards", st.mode === "card" ? "is-on" : "", () => { st.mode = "card"; draw(); });
    btn(sw, "List", st.mode === "list" ? "is-on" : "", () => { st.mode = "list"; draw(); });
    const tools = bar.createDiv({ cls: "fc-tools" });
    const vw = tools.createDiv({ cls: "fc-seg" });
    btn(vw, "Due & new", st.view === "due" ? "is-on" : "", () => { st.view = "due"; st.i = 0; open = false; draw(); });
    btn(vw, "All cards", st.view !== "due" ? "is-on" : "", () => { st.view = "all"; st.i = 0; open = false; draw(); });
    btn(tools, "Shuffle", "", () => { cards.sort(() => Math.random() - .5); st.i = 0; draw(); });
    chips.empty();
    for (const d of ["all", ...decks]) {
      const n = cards.filter(c => d === "all" || c.d === d).length;
      const b = btn(chips, "", "fc-chip" + (st.deck === d ? " is-on" : ""), () => { st.deck = d; st.i = 0; open = false; draw(); });
      b.createSpan({ text: d === "all" ? "All" : d }); b.createEl("em", { text: String(n) });
    }
    stage.empty();
    if (!L.length) { const nx = cards.map(c => dueOf(rOf(c))).filter(Boolean).sort((a, b) => a - b)[0]; const d = nx ? Math.max(0, Math.round((sod(nx) - sod(Date.now())) / DAY)) : null;
      stage.createDiv({ cls: "fc-empty", text: `All done for now. ${d == null ? "" : d === 0 ? "More cards come back later today." : d === 1 ? "Next cards are due tomorrow." : `Next cards are due in ${d} days.`} Switch to “All cards” to browse them all.` }); return; }
    if (st.mode === "list") {
      const ul = stage.createDiv({ cls: "fc-list" });
      L.forEach((c, k) => {
        const row = ul.createDiv({ cls: "fc-row" + (st.known[id(c)] ? " is-known" : "") });
        const qh = row.createDiv({ cls: "fc-rq" }); qh.createSpan({ cls: "fc-n", text: String(k + 1) }); md(c.q, qh.createDiv());
        const ah = row.createDiv({ cls: "fc-ra" }); let shown = false;
        row.onclick = () => { shown = !shown; row.toggleClass("is-open", shown); if (shown && !ah.childElementCount) md(c.a, ah); };
      });
      return;
    }
    const c = L[st.i];
    const card = stage.createDiv({ cls: "fc-card" + (open ? " is-open" : "") });
    const top = card.createDiv({ cls: "fc-top" }); top.createSpan({ text: c.d }); top.createSpan({ text: `${st.i + 1} / ${L.length}` });
    md(c.q, card.createDiv({ cls: "fc-q" }));
    const ans = card.createDiv({ cls: "fc-a" });
    if (open) md(c.a, ans); else ans.createDiv({ cls: "fc-hint", text: "Think of the answer, then tap the card or press Space" });
    card.onclick = () => { if (!open) { open = true; draw(); } };
    const nav = stage.createDiv({ cls: "fc-nav" });
    const go = d => { st.i = (st.i + d + L.length) % L.length; open = false; draw(); };
    btn(nav, "←", "fc-arrow", () => go(-1));
    if (open) {
      const r0 = rOf(c);
      [["Again", "fc-again", 0], ["Hard", "fc-hard", 1], ["Good", "fc-good", 2], ["Easy", "fc-easy", 3]].forEach(([t, cl, g]) => {
        const b = btn(nav, "", "fc-rate " + cl, () => { rate(c, g); if (st.view === "due") { open = false; draw(); } else go(1); });
        b.createSpan({ text: t }); b.createEl("small", { text: ivLabel(plan(r0, g).iv) }); b.title = `${t} (key ${g + 1})`;
      });
    } else btn(nav, "Show answer", "fc-show", () => { open = true; draw(); });
    btn(nav, "→", "fc-arrow", () => go(1));
    if (Object.keys(st.known).length) btn(nav, "Reset", "fc-reset", () => { if (confirmReset) { st.known = {}; for (const k of Object.keys(R)) delete R[k]; writeRes().catch(e => console.error(e)); confirmReset = false; draw(); } else { confirmReset = true; new Notice("Press Reset again to clear every rating on this page"); } });
  };
  let confirmReset = false;
  root.addEventListener("keydown", e => {
    if (st.mode !== "card") return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!open) { open = true; draw(); } else { const L = list(); st.i = (st.i + 1) % L.length; open = false; draw(); } }
    if (e.key === "ArrowRight") { const L = list(); st.i = (st.i + 1) % L.length; open = false; draw(); }
    if (open && ["1", "2", "3", "4"].includes(e.key)) { const L = list(), c = L[st.i]; if (c) { rate(c, Number(e.key) - 1); if (st.view === "due") { open = false; draw(); } else { st.i = (st.i + 1) % L.length; open = false; draw(); } } }
    if (e.key === "ArrowLeft") { const L = list(); st.i = (st.i - 1 + L.length) % L.length; open = false; draw(); }
  });
  draw();
}
