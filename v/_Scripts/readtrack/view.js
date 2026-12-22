// Patched by gen_field_content.py: branch topics have no mechanisms page.
// Chapter reading tracker.  await dv.view("_Scripts/readtrack", {ch: 1, page: "Source"})   (page: "Source" or "Simple")
// - A progress card: sections read, chapter questions, flashcards, recall, other practice, and the six study ticks
//   (the same ticks as the Chapters page and Exam Prep, saved in _Data/exam-prep.json under topics.OC).
// - "Mark as read" ticks every section and this page's study tick.
// - On Source Notes, every "Read 1.x" section gets its own ✓ button.
// Sections read: _Data/reading.json {"01": {secs: {"1.1": time}, ever: {...}}}. Newly read sections also go to
// _Data/activity.json (k: "read"), so they count for coins and progress. Nothing is ever deleted from activity.
if (typeof dv !== "undefined") {
  const o = input || {}, n = Number(o.ch), nn = String(n).padStart(2, "0"), page = o.page || "Source", ad = app.vault.adapter;
  const RD = "_Data/reading.json", EP = "_Data/exam-prep.json";
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, x, pretty) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, pretty ? JSON.stringify(x, null, 1) : JSON.stringify(x)); };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let COLS = [["Source", "Source Notes", "📖"], ["Simple", "Simple Notes", "📝"], ["Mechs", "Mechanisms", "⚗️"], ["Cards", "Flashcards", "🃏"], ["Questions", "Practice Questions", "❓"], ["Paper", "Exam Paper", "📄"]];
  const chapters = await rj("_Data/chapters.json", {}), info = chapters[String(n)] || {};
  if (info.field) COLS = COLS.filter(c => c[0] !== "Mechs").map(c => c[0] === "Source" ? [c[0], "Textbook", c[2]] : c);
  // the chapter's sections, from its Source Notes
  let secs = [];
  try { const f = app.vault.getAbstractFileByPath(`${info.folder}/${nn} Source Notes.md`); if (f) secs = [...(await app.vault.cachedRead(f)).matchAll(/^> \[!sec\]-? Read (.+)$/gm)].map(m => m[1].trim()).map(s => s === "the introduction" ? "Introduction" : s); } catch (e) {}
  const secName = s => s === "the introduction" ? "Introduction" : s;
  const root = dv.container.createDiv({ cls: "rt" });

  const load = async () => {
    const [R, E, Q, A, RC] = await Promise.all([rj(RD, {}), rj(EP, {}), rj("_Data/chq-results.json", {}), rj("_Data/activity.json", []), rj("_Data/recall.json", {})]);
    return { R, E, Q, A, RC, me: Object.assign({ secs: {}, ever: {} }, R[nn] || {}) };
  };
  const logRead = async ids => { if (!ids.length) return; const A = await rj("_Data/activity.json", []); const t = Date.now(); for (const id of ids) A.push({ t, k: "read", s: null, c: n, sec: id }); await wj("_Data/activity.json", A.slice(-20000)); };
  const setSecs = async (ids, on) => {
    const R = await rj(RD, {}), me = R[nn] = Object.assign({ secs: {}, ever: {} }, R[nn] || {}), fresh = [];
    for (const id of ids) { if (on) { if (!me.secs[id]) me.secs[id] = Date.now(); if (!me.ever[id]) { me.ever[id] = Date.now(); fresh.push(id); } } else delete me.secs[id]; }
    await wj(RD, R); await logRead(fresh); window.dispatchEvent(new CustomEvent("rt-change"));
  };
  const setTick = async (col, on) => {
    const E = await rj(EP, {}); const T = ((E.topics = E.topics || {}).OC = E.topics.OC || {}), k = `${nn}|${col}`;
    if (on) { if (!T[k]) T[k] = Date.now(); } else delete T[k];
    await wj(EP, E, true); window.dispatchEvent(new CustomEvent("ep-change")); window.dispatchEvent(new CustomEvent("rt-change"));
  };

  const ring = (v, S = 64, w = 6) => { const r = (S - w) / 2, C = 2 * Math.PI * r; return `<svg width="${S}" height="${S}" viewBox="0 0 ${S} ${S}" class="rt-ring"><circle cx="${S / 2}" cy="${S / 2}" r="${r}" class="rt-rb" stroke-width="${w}"/><circle cx="${S / 2}" cy="${S / 2}" r="${r}" class="rt-rf" stroke-width="${w}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - v)}" transform="rotate(-90 ${S / 2} ${S / 2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${Math.round(v * 100)}%</text></svg>`; };
  const row = (icon, label, got, of, note) => { const p = of ? Math.min(1, got / of) : (got ? 1 : 0); return `<div class="rt-row ${of && got >= of ? "is-full" : ""}"><span class="rt-ri">${icon}</span><span class="rt-rl">${label}</span><span class="rt-bar"><i style="width:${(p * 100).toFixed(1)}%"></i></span><span class="rt-rn">${of ? `${got}<small>/${of}</small>` : got}${note ? `<em>${note}</em>` : ""}</span></div>`; };

  const draw = async () => {
    const { E, Q, A, RC, me } = await load();
    const T = (E.topics || {}).OC || {};
    const read = secs.filter(s => me.secs[s]).length, N = secs.length;
    const allRead = N ? read === N : !!T[`${nn}|${page}`];
    const qTried = Object.values(Q).filter(r => r && r.ch === n).length;
    const mine = A.filter(e => e && e.c === n);
    const cards = mine.filter(e => e.k === "cards").length;
    const other = mine.filter(e => !["cards", "chq", "read", "focus", "recall"].includes(e.k));
    const sc = other.filter(e => typeof e.s === "number"), acc = sc.length ? Math.round(100 * sc.reduce((s, e) => s + e.s, 0) / sc.length) + "% right" : "";
    const rc = Object.values(RC[String(n)] || RC[nn] || {}).reduce((s, d) => s + Object.keys(d || {}).length, 0);
    const ticks = COLS.filter(c => T[`${nn}|${c[0]}`]).length;
    const parts = [N ? read / N : (allRead ? 1 : 0), info.questions ? Math.min(1, qTried / info.questions) : 0, ticks / COLS.length];
    const overall = parts.reduce((s, x) => s + x, 0) / parts.length;
    if (o.compact) {
      root.innerHTML = `<div class="rt-foot ${allRead ? "is-read" : ""}"><div><b>${allRead ? "Chapter " + n + " read ✓" : "Finished chapter " + n + "?"}</b><span>${N ? `${read}/${N} sections read` : ""}</span></div><button class="rt-mark ${allRead ? "is-on" : ""}">${allRead ? "✓ Chapter read" : "Mark as read"}</button></div>`;
      root.querySelector(".rt-mark").onclick = async () => { const on = !allRead; if (N && (page === "Source" || on)) await setSecs(secs, on); await setTick(page, on); await draw(); };
      return;
    }
    root.innerHTML = `
      <div class="rt-card ${allRead ? "is-read" : ""}">
        <div class="rt-head">
          ${ring(overall)}
          <div class="rt-ht"><div class="rt-k">${info.field ? `Topic ${info.num || n}` : `Chapter ${n}`} progress</div><div class="rt-t">${esc(info.title || "")}</div>
            <div class="rt-sub">${N ? `${read}/${N} sections read` : (allRead ? "Read" : "Not read yet")} · ${ticks}/${COLS.length} study ticks</div></div>
          <button class="rt-mark ${allRead ? "is-on" : ""}">${allRead ? "✓ Chapter read" : "Mark as read"}</button>
        </div>
        ${N ? `<div class="rt-secs">${secs.map(s => `<button class="rt-sec ${me.secs[s] ? "is-on" : ""}" data-s="${esc(s)}" title="${me.secs[s] ? "Read: click to untick" : "Mark " + esc(s) + " as read"}">${me.secs[s] ? "✓ " : ""}${esc(s === "Introduction" ? "Intro" : s === "Chemistry Matters" ? "Chem Matters" : s)}</button>`).join("")}</div>` : ""}
        <div class="rt-rows">
          ${N ? row("📖", "Sections read", read, N) : ""}
          ${row("❓", "Chapter questions tried", qTried, info.questions || 0)}
          ${row("🃏", "Flashcard reviews", cards, info.cards || 0, info.cards ? "" : "")}
          ${row("🧠", "Recall checks answered", rc, 0)}
          ${row("🎯", "Other practice answers", other.length, 0, acc)}
        </div>
        <div class="rt-ticks"><span class="rt-k">Study ticks</span>${COLS.map(c => `<button class="rt-tick ${T[`${nn}|${c[0]}`] ? "is-on" : ""}" data-c="${c[0]}" title="${esc(c[1])}">${T[`${nn}|${c[0]}`] ? "✓" : c[2]} ${esc(c[1])}</button>`).join("")}</div>
      </div>`;
    root.querySelector(".rt-mark").onclick = async () => { const on = !allRead; if (N && page === "Source") await setSecs(secs, on); else if (N && on) await setSecs(secs, true); await setTick(page, on); await draw(); decorate(); };
    root.querySelectorAll(".rt-sec").forEach(b => b.onclick = async () => { await setSecs([b.dataset.s], !b.classList.contains("is-on")); await draw(); decorate(); });
    root.querySelectorAll(".rt-tick").forEach(b => b.onclick = async () => { await setTick(b.dataset.c, !b.classList.contains("is-on")); await draw(); });
  };

  // ✓ buttons on each "Read 1.x" section of Source Notes
  let cache = {};
  const decorate = async () => { const R = await rj(RD, {}); cache = (R[nn] || {}).secs || {}; paint(); };
  const host = () => dv.container.closest(".markdown-preview-view, .markdown-reading-view, .markdown-rendered") || document;
  const paint = () => {
    host().querySelectorAll('.callout[data-callout="sec"] > .callout-title').forEach(t => {
      const inner = t.querySelector(".callout-title-inner"); if (!inner) return;
      const id = secName((inner.textContent || "").replace(/^Read\s+/, "").replace(/\s*›\s*$/, "").trim());
      if (!secs.includes(id)) return;
      let b = t.querySelector(".rt-secbtn");
      if (!b) { b = document.createElement("button"); b.className = "rt-secbtn"; t.appendChild(b); b.onclick = async e => { e.preventDefault(); e.stopPropagation(); await setSecs([id], !cache[id]); await decorate(); await draw(); }; }
      const on = !!cache[id]; b.classList.toggle("is-on", on); const say = on ? "✓ Read" : "Mark read"; if (b.textContent !== say) b.textContent = say; /* writing it every time would wake the observer below, forever */ t.parentElement.classList.toggle("rt-done", on);
    });
  };
  await draw();
  const onCh = () => { if (!document.body.contains(root)) { window.removeEventListener("rt-change", onCh); return; } draw(); if (page === "Source" && !o.compact) decorate(); };
  window.addEventListener("rt-change", onCh);
  if (page === "Source" && secs.length && !o.compact) {
    await decorate();
    const h = host(); let pend = 0;
    const mo = new MutationObserver(() => { if (pend) return; pend = 1; requestAnimationFrame(() => { pend = 0; paint(); }); });
    if (h !== document) mo.observe(h, { childList: true, subtree: true });
    const stop = setInterval(() => { if (!document.body.contains(root)) { mo.disconnect(); clearInterval(stop); } }, 5000);
  }
}
