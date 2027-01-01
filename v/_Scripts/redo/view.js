// Redo my mistakes: one queue of every question you got wrong in the trainers, banks and chapter questions
// (_Data/auto-mistakes.json) plus the paper mistakes you logged (_Data/mistakes.json).
// A mistake comes back the day after you made it. Get it right and it comes back 3 days later; get it right again
// and it is cleared. Get it wrong and it comes back the next day.
// Schedule: _Data/redo.json {key: {s: streak, due, n, last, ok, done}}. Each go logs {k:"redo"} to _Data/activity.json.
//   await dv.view("_Scripts/redo")
const RD_FILE = "_Data/redo.json", RD_DAY = 864e5;
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  await dv.view("_Scripts/automark");
  const OC = window.ocMark, esc = OC.esc;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const startOfDay = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const items = async () => {
    const auto = await rj("_Data/auto-mistakes.json", []), mine = await rj("_Data/mistakes.json", []), out = [];
    for (const m of auto) if (m && m.q && !(m.c > 31)) out.push({ key: "a" + hash((m.src || "") + "|" + m.q), src: m.src || "Trainer", q: m.q, a: m.a || "", c: m.c, t: m.t || 0 });
    for (const m of mine) if (m && (m.topic || m.right || m.wrong)) out.push({ key: "m" + (m.id || hash(JSON.stringify(m))), src: "Mistake Log" + (m.paper ? " · " + m.paper : ""),
      q: `${m.q ? "Question " + m.q + ": " : ""}${m.topic || "(no topic)"}${m.wrong ? `\n\nWhat went wrong last time: ${m.wrong}` : ""}`, a: m.right || "(no correct point written)", c: Number(m.chapter) || 0, t: m.t || m.id || 0 });
    return out;
  };
  // the sentences of the answer become the mark points
  const pts = a => { const L = String(a).replace(/\s+/g, " ").split(/(?<=[.;])\s+(?=[A-Z(*])/).map(t => t.trim()).filter(t => t.replace(/[^A-Za-z0-9]/g, "").length > 2); return (L.length ? L : [String(a)]).slice(0, 6).map(t => ({ t })); };
  const root = dv.container.createDiv({ cls: "ot rd" });
  const head = root.createDiv({ cls: "rd-head" }), card = root.createDiv({ cls: "rd-card" });
  let I = [], S = {}, cur = null, filter = localStorage.getItem("oc-rd-f") || "due";
  const st = k => S[k] || null;
  const dueOf = it => { const s = st(it.key); return s ? s.due : startOfDay(it.t) + RD_DAY; };
  const load = async () => { I = await items(); S = await rj(RD_FILE, {}); };
  const lists = () => {
    const now = Date.now(), open = I.filter(it => !(st(it.key) || {}).done);
    const due = open.filter(it => dueOf(it) <= now).sort((a, b) => dueOf(a) - dueOf(b));
    const later = open.filter(it => dueOf(it) > now).sort((a, b) => dueOf(a) - dueOf(b));
    const done = I.filter(it => (st(it.key) || {}).done);
    return { due, later, done, open };
  };
  const when = t => { const d = Math.round((startOfDay(t) - startOfDay(Date.now())) / RD_DAY); return d <= 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`; };
  const drawHead = () => {
    const L = lists();
    head.innerHTML = `<div class="rd-stats"><div class="rd-s is-main"><b>${L.due.length}</b><span>to redo now</span></div><div class="rd-s"><b>${L.later.length}</b><span>coming back later</span></div><div class="rd-s"><b>${L.done.length}</b><span>cleared</span></div></div>
      <div class="rd-tabs">${[["due", "Redo now"], ["later", "Coming back"], ["done", "Cleared"]].map(([k, t]) => `<button class="rd-tab ${filter === k ? "is-on" : ""}" data-f="${k}">${t}</button>`).join("")}</div>`;
    head.querySelectorAll(".rd-tab").forEach(b => b.onclick = () => { filter = b.dataset.f; localStorage.setItem("oc-rd-f", filter); cur = null; draw(); });
  };
  const record = async (it, ok) => {
    S = await rj(RD_FILE, {}); const s = S[it.key] || { s: 0, n: 0 };
    s.n++; s.last = Date.now(); s.ok = ok;
    if (ok) { s.s++; if (s.s >= 2) s.done = Date.now(); else s.due = startOfDay(Date.now()) + 3 * RD_DAY; }
    else { s.s = 0; delete s.done; s.due = startOfDay(Date.now()) + RD_DAY; }
    S[it.key] = s; await wj(RD_FILE, S);
    const A = await rj("_Data/activity.json", []); A.push({ t: Date.now(), k: "redo", s: ok ? 1 : 0, c: it.c || undefined }); await wj("_Data/activity.json", A.slice(-20000));
  };
  const drawList = arr => {
    if (!arr.length) { card.innerHTML = `<div class="rd-empty">${filter === "later" ? "Nothing waiting." : "Nothing cleared yet. A mistake is cleared after you get it right twice."}</div>`; return; }
    card.innerHTML = `<div class="rd-list">${arr.slice(0, 200).map(it => { const s = st(it.key) || {}; return `<div class="rd-row"><div class="rd-rq">${esc(it.q.split("\n")[0]).slice(0, 220)}</div><div class="rd-meta"><span class="rd-src">${esc(it.src)}${it.c ? " · ch " + it.c : ""}</span><span>${filter === "done" ? "cleared" : "back " + when(dueOf(it))}${s.n ? ` · ${s.n} ${s.n === 1 ? "go" : "goes"}` : ""}</span></div></div>`; }).join("")}</div>`;
  };
  const draw = () => {
    drawHead();
    const L = lists();
    if (filter !== "due") return drawList(filter === "later" ? L.later : L.done);
    if (!I.length) { card.innerHTML = `<div class="rd-empty"><b>No mistakes yet.</b><br>Every question you get wrong in the Question Bank, Daily 10, chapter questions, Mechanism Why, Synthesis and Spectroscopy problems, Pericyclic practice, Glossary, Chemical Tests, Predict the Product and Synthesis Puzzles lands here, plus anything you add to the Mistake Log.</div>`; return; }
    if (!L.due.length) { const nx = L.later[0]; card.innerHTML = `<div class="rd-empty"><b>All caught up.</b><br>${nx ? `Next mistake comes back ${when(dueOf(nx))}.` : "Every mistake is cleared."}</div>`; return; }
    if (!cur || !L.due.includes(cur)) cur = L.due[0];
    const it = cur, s = st(it.key) || {};
    card.innerHTML = `<div class="rd-top"><span class="rd-src">${esc(it.src)}${it.c ? " · Chapter " + it.c : ""}</span><span class="rd-pos">${L.due.indexOf(it) + 1} of ${L.due.length}${s.s ? " · right once, one more to clear" : ""}</span></div><div class="rd-q"></div><div class="rd-w"></div>`;
    card.querySelector(".rd-q").appendChild(dv.el("div", it.q.replace(/@@img:.*?@@/g, "(structure)")));
    OC.widget(card.querySelector(".rd-w"), {
      key: "oc-rd-a-" + it.key, q: it.q, points: pts(it.a), rows: 4,
      placeholder: "Answer it again from memory, then press Mark my answer.",
      model: `<div>${OC.md(it.a)}</div>`, modelLabel: "Answer",
      saveLabel: "Save and next ▶",
      onSave: async r => { const ok = r.of ? r.got / r.of >= 0.7 : !!r.got; await record(it, ok); new Notice(ok ? (S[it.key].done ? "Cleared ✓" : "Right. It comes back in 3 days.") : "Not yet. It comes back tomorrow."); try { localStorage.removeItem("oc-rd-a-" + it.key); } catch (e) {} cur = null; draw(); },
      onSkip: () => { const i = L.due.indexOf(it); cur = L.due[(i + 1) % L.due.length]; draw(); }
    });
  };
  await load(); draw();
}
