// Home dashboard for the Organic Chemistry vault.
//   await dv.view("_Scripts/home", {target: 40})
// Shows overall % complete (chapter tick-grid), cards due today with a daily target, the next chapter to study,
// the weakest chapters (from paper scores), real counts, and a "Study session" button that picks the next best task.
const HM_COLS = ["Source", "Simple", "Mechs", "Cards", "Questions", "Paper"];
const HM_PAGE = { Source: "Source Notes", Simple: "Simple Notes", Mechs: "Mechanisms", Cards: "Flashcards", Questions: "Practice Questions", Paper: "Exam Paper" };
const hmEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hmNum = s => { if (s == null || s === "") return null; const t = String(s).trim(), f = t.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (f) return (100 * Number(f[1])) / Number(f[2]); const p = t.match(/^(\d+(?:\.\d+)?)\s*%?$/); return p ? Number(p[1]) : null; };
const hmRing = (v, c, size, w) => { const r = (size - w) / 2, C = 2 * Math.PI * r; return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${c}" stroke-opacity=".18" stroke-width="${w}"/><circle class="hm-arc" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}" ${v ? "" : 'opacity="0"'} transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`; };
const hmNN = n => String(n).padStart(2, "0");

if (typeof dv !== "undefined") {
  const opts = Object.assign({ target: 40 }, typeof input === "object" && input ? input : {});
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  if (!window.ocDecks) { const f = app.vault.getAbstractFileByPath("_Scripts/decks/view.js"); if (f) { try { await dv.view("_Scripts/decks", { silent: true }); } catch (e) { console.error(e); } } }
  const D = window.ocDecks;
  const box = dv.container.createDiv({ cls: "hm" });
  const draw = async () => {
    const chapters = await rj("_Data/chapters.json", {}), papers = await rj("_Data/papers.json", []), hs = await rj("_Data/home.json", {});
    const qs = await rj("_Data/questions.json", {});
    const ep = await rj("_Data/exam-prep.json", {}), T = (ep.topics || {}).OC || {}, P = ep.papers || {};
    const chs = Object.keys(chapters).map(Number).sort((a, b) => a - b);
    // progress
    const ticks = chs.reduce((s, n) => s + HM_COLS.filter(c => T[`${hmNN(n)}|${c}`]).length, 0), tickMax = chs.length * HM_COLS.length;
    const qTot = chs.reduce((s, n) => s + (chapters[n].questions || 0), 0), qDone = Object.values(qs).reduce((s, o) => s + Object.keys(o || {}).length, 0);
    const pct = tickMax ? Math.round((100 * (ticks + qDone)) / (tickMax + qTot)) : 0;
    // cards
    let cards = [], st = { total: 0, due: 0, fresh: 0, done: 0 };
    if (D) { try { if (D.weekly) await D.weekly(false); cards = await D.all(); st = D.stats(cards); } catch (e) { console.error(e); } }
    const todo = Math.min(opts.target, st.due + st.fresh), left = Math.max(0, Math.min(opts.target, st.due + st.fresh) - st.done);
    // papers
    const best = {}, last = {};
    for (const p of papers) { const t = P[p.paper] || {}; const sc = Object.values(t).map(x => hmNum(x.s)).filter(v => v != null); if (sc.length) best[p.paper] = Math.max(...sc); const ts = Object.values(t).map(x => x.t); if (ts.length) last[p.paper] = Math.max(...ts); }
    const scored = papers.filter(p => best[p.paper] != null), avg = scored.length ? Math.round(scored.reduce((s, p) => s + best[p.paper], 0) / scored.length) : null;
    const weakest = scored.slice().sort((a, b) => best[a.paper] - best[b.paper]).slice(0, 4);
    // next chapter = first chapter with an unticked column
    const nextCh = chs.find(n => HM_COLS.some(c => !T[`${hmNN(n)}|${c}`]));
    const nextCol = nextCh ? HM_COLS.find(c => !T[`${hmNN(nextCh)}|${c}`]) : null;
    // study session pick
    let pick;
    const redo = scored.filter(p => best[p.paper] < 60 && Date.now() - (last[p.paper] || 0) > 5 * 864e5).sort((a, b) => best[a.paper] - best[b.paper])[0];
    if (st.due >= 15) pick = { label: `Review ${st.due} due flashcards`, why: "Due cards first: spacing only works if reviews happen on time.", run: () => app.commands.executeCommandById("obsidian-spaced-repetition:srs-review-flashcards") };
    else if (redo) pick = { label: `Redo ${redo.code} (best ${Math.round(best[redo.paper])}%)`, why: "Your weakest paper, last tried more than 5 days ago.", path: redo.paper };
    else if (nextCh) pick = { label: `Chapter ${nextCh}: ${HM_PAGE[nextCol]}`, why: `Next unticked step in ${chapters[nextCh].title}.`, link: `${hmNN(nextCh)} ${HM_PAGE[nextCol]}` };
    else if (st.due) pick = { label: `Review ${st.due} due flashcards`, why: "Everything is ticked – keep the cards fresh.", run: () => app.commands.executeCommandById("obsidian-spaced-repetition:srs-review-flashcards") };
    else pick = { label: "Weekly interleaved deck", why: "All done – mixed review keeps it all linked.", path: "06 Exam Prep/Weekly Interleaved Deck.md" };
    const c = "#f5c542";
    let h = `<div class="hm-hero"><div class="hm-ring">${hmRing(pct / 100, c, 128, 13)}<div><b>${pct}%</b><span>complete</span></div></div>
      <div class="hm-stats">
        <div class="hm-stat"><b>${st.due}</b><span>cards due</span></div>
        <div class="hm-stat"><b>${st.done}<small>/${todo}</small></b><span>today's target</span></div>
        <div class="hm-stat"><b>${st.fresh}</b><span>new cards</span></div>
        <div class="hm-stat"><b>${ticks}<small>/${tickMax}</small></b><span>chapter ticks</span></div>
        <div class="hm-stat"><b>${qDone}<small>/${qTot}</small></b><span>questions done</span></div>
        <div class="hm-stat"><b>${avg == null ? "–" : avg + "%"}</b><span>paper average</span></div>
      </div>
      <div class="hm-go"><button class="hm-study">▶ Study session</button><div class="hm-pick"><b>${hmEsc(pick.label)}</b><span>${hmEsc(pick.why)}</span></div>
        <div class="hm-target"><i style="width:${todo ? Math.min(100, (100 * st.done) / todo) : 0}%"></i></div><div class="hm-tsub">${left ? `${left} more card${left === 1 ? "" : "s"} to hit today's target of ${opts.target}` : "Daily card target met ✓"}</div></div></div>`;
    h += `<div class="hm-row">`;
    if (nextCh) {
      const ch = chapters[nextCh], nn = hmNN(nextCh);
      h += `<div class="hm-card hm-next"><div class="hm-k">Next chapter</div><div class="hm-t"><span class="hm-n">${nextCh}</span>${hmEsc(ch.title)}</div>
        <div class="hm-steps">${HM_COLS.map(col => `<a class="hm-step ${T[`${nn}|${col}`] ? "is-on" : ""}" data-link="${nn} ${HM_PAGE[col]}">${T[`${nn}|${col}`] ? "✓ " : ""}${col}</a>`).join("")}</div>
        <div class="hm-sub">${ch.mechanisms} mechanisms · ${ch.cards} cards · ${ch.questions} questions</div></div>`;
    } else h += `<div class="hm-card hm-next"><div class="hm-k">Next chapter</div><div class="hm-t">Every chapter ticked 🎉</div></div>`;
    h += `<div class="hm-card"><div class="hm-k">Weakest chapters (best paper score)</div>${weakest.length ? weakest.map(p => `<a class="hm-weak" data-path="${hmEsc(p.paper)}"><span>${hmEsc(p.code)}</span><em>${hmEsc(p.title.replace(/^Chapter \d+:\s*/, ""))}</em><b style="--p:${best[p.paper]}%">${Math.round(best[p.paper])}%</b></a>`).join("") : `<div class="hm-empty">No scores yet. Do a paper, then type your mark on the Exam Prep page.</div>`}</div>`;
    h += `</div>`;
    const tables = hs.tables || 0, tablesOk = hs.tablesOk || 0;
    h += `<div class="hm-counts">${[["Chapters", chs.length], ["Mechanisms", hs.mechs || 0], ["3D molecules", hs.mols || 0], ["Flashcards", st.total], ["Questions", qTot], ["Papers", papers.length], ["Data Book tables", `${tablesOk}/${tables}`], ["Definitions", chs.reduce((s, n) => s + (chapters[n].definitions || 0), 0)], ["Equations", chs.reduce((s, n) => s + (chapters[n].equations || 0), 0)]].map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join("")}</div>`;
    box.innerHTML = h;
    box.querySelector(".hm-study").onclick = () => { if (pick.run) pick.run(); else if (pick.path) { const f = app.vault.getAbstractFileByPath(pick.path); if (f) app.workspace.getLeaf(false).openFile(f); } else app.workspace.openLinkText(pick.link, "", false); };
    box.querySelectorAll("[data-link]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.link, "", false); });
    box.querySelectorAll("[data-path]").forEach(a => a.onclick = e => { e.preventDefault(); const f = app.vault.getAbstractFileByPath(a.dataset.path); if (f) app.workspace.getLeaf(false).openFile(f); });
  };
  await draw();
  const onChange = async () => { if (!box.isConnected) return window.removeEventListener("ep-change", onChange); await draw(); };
  window.addEventListener("ep-change", onChange);
}
