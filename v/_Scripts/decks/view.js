// Flashcard helpers shared by Home, Exam Prep and the deck pages.
//   await dv.view("_Scripts/decks", {silent: true})            // just load window.ocDecks
//   await dv.view("_Scripts/decks", {make: "missed"})          // button + status for the Missed Topics deck
//   await dv.view("_Scripts/decks", {make: "interleaved"})     // button + status for the Weekly Interleaved deck
// Cards use the Spaced Repetition plugin format (Q::A, or multi-line with a "?" line).
// Scheduling comments look like <!--SR:!2026-12-10,3,250--> (due date, interval in days, ease).
const OD_MISSED = "06 Exam Prep/Missed Topics Deck.md";
const OD_WEEKLY = "06 Exam Prep/Weekly Interleaved Deck.md";
const OD_MISTAKES = "_Data/mistakes.json";
const OD_EP = "_Data/exam-prep.json";
const odToday = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const odYMD = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const odWeek = () => { const d = odToday(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return `${t.getUTCFullYear()}-W${String(Math.ceil(((t - y) / 864e5 + 1) / 7)).padStart(2, "0")}`; };
const SR_RE = /<!--SR:((?:![^>]*?)+)-->/;

// Parse one note into cards: {q, a, raw (card text lines), sr (comment or ""), deck, chapter}
function odParse(text) {
  const L = text.split("\n"), cards = [];
  let deck = "", inFence = false;
  const isSR = l => SR_RE.test(l || "");
  for (let i = 0; i < L.length; i++) {
    const l = L[i];
    if (/^```/.test(l)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const tg = l.match(/^#flashcards\/(\S+)/); if (tg) { deck = tg[1]; continue; }
    if (/^#|^>|^---/.test(l) && !l.includes("::")) continue;
    if (l.includes("::") && !/^\s*</.test(l)) {
      const k = l.indexOf("::"), rev = l.slice(k, k + 3) === ":::";
      const sr = isSR(l) ? l.match(SR_RE)[0] : isSR(L[i + 1]) ? L[i + 1] : "";
      const raw = l.replace(SR_RE, "").trimEnd();
      cards.push({ q: raw.slice(0, k).trim(), a: raw.slice(k + (rev ? 3 : 2)).trim(), raw, sr, deck, n: rev ? 2 : 1 });
      if (sr && !isSR(l)) i++;
      continue;
    }
    if (l.trim() === "?" || l.trim() === "??") {
      let s = i - 1; while (s >= 0 && L[s].trim() && !/^#flashcards|^#{1,6} /.test(L[s]) && !L[s].includes("::") && !isSR(L[s])) s--;
      let e = i + 1; while (e < L.length && L[e].trim() && !isSR(L[e])) e++;
      const q = L.slice(s + 1, i).join("\n"), a = L.slice(i + 1, e).join("\n");
      const sr = isSR(L[e]) ? L[e] : "";
      cards.push({ q, a, raw: L.slice(s + 1, e).join("\n"), sr, deck, n: l.trim() === "??" ? 2 : 1 });
      i = sr ? e : e - 1;
    }
  }
  for (const c of cards) { const m = c.deck.match(/ch(\d\d)/); c.chapter = m ? Number(m[1]) : 0; }
  return cards;
}

// Due/new/reviewed-today counts from SR comments.
function odStats(cards) {
  const today = odToday(), ts = today.getTime();
  let total = 0, due = 0, fresh = 0, done = 0;
  for (const c of cards) {
    total += c.n;
    const sched = c.sr ? [...c.sr.matchAll(/!(\d{4}-\d\d-\d\d),(\d+),\d+/g)] : [];
    if (!sched.length && c.kdue) { if (c.kdue <= Date.now()) due++; continue; }
    fresh += Math.max(0, c.n - sched.length);
    for (const m of sched) {
      const d = new Date(m[1] + "T00:00:00").getTime();
      if (d <= ts) due++;
      if (d - Number(m[2]) * 864e5 === ts) done++;
    }
  }
  return { total, due, fresh, done };
}

async function odAllCards() {
  const files = app.vault.getMarkdownFiles().filter(f => / Flashcards$/.test(f.basename) || f.path === OD_MISSED || f.path === OD_WEEKLY);
  const out = [];
  let fr = {}; try { if (await app.vault.adapter.exists("_Data/fcards-results.json")) fr = JSON.parse(await app.vault.adapter.read("_Data/fcards-results.json")) || {}; } catch (e) {}
  // decks are read together, and a deck is only parsed again when its text has changed
  const kept = window.ocDeckCache = window.ocDeckCache || new Map(), texts = await Promise.all(files.map(f => app.vault.cachedRead(f)));
  for (const [i, f] of files.entries()) { const R = fr[f.path] || {}; let d = kept.get(f.path); if (!d || d.text !== texts[i]) kept.set(f.path, d = { text: texts[i], cards: odParse(texts[i]) }); for (const c0 of d.cards) { const c = Object.assign({}, c0); c.file = f.path; const r = R[String(c.q || "").replace(/\s+/g, " ").trim()]; if (r && r.k) { c.known = 1; c.kt = r.t; } if (r) { c.kdue = r.due != null ? r.due : (r.t || 0) + 864e5; c.kiv = r.iv || 0; } out.push(c); } }
  return out;
}

const odReadJSON = async (p, d) => { try { if (await app.vault.adapter.exists(p)) return JSON.parse(await app.vault.adapter.read(p)); } catch (e) { console.error(p, e); } return d; };
const odClean = s => String(s || "").replace(/::/g, ":").replace(/\n+/g, " ").trim();

// Rewrite a generated deck, keeping each card's scheduling comment if the same card was there before.
async function odWriteDeck(path, front, intro, sections) {
  const old = app.vault.getAbstractFileByPath(path);
  const keep = {};
  if (old) for (const c of odParse(await app.vault.read(old))) if (c.sr) keep[c.raw.trim()] = c.sr;
  const L = ["---", ...front, "---", "", intro, ""];
  for (const s of sections) {
    L.push(`## ${s.title}`, s.tag, "");
    for (const raw of s.cards) { L.push(raw); if (keep[raw.trim()]) L.push(keep[raw.trim()]); L.push(""); }
  }
  const txt = L.join("\n");
  if (old) await app.vault.modify(old, txt); else await app.vault.create(path, txt);
  return sections.reduce((n, s) => n + s.cards.length, 0);
}

// Missed topics: one card per logged mistake + related chapter cards that share its key words.
async function odMissed() {
  const ms = await odReadJSON(OD_MISTAKES, []);
  const all = (await odAllCards()).filter(c => c.chapter && c.file !== OD_MISSED && c.file !== OD_WEEKLY);
  const secs = [], seen = new Set();
  const own = ms.filter(m => m.right || m.wrong).map(m => `Missed (${odClean(m.paper)}${m.q ? " Q" + odClean(m.q) : ""}${m.topic ? ", " + odClean(m.topic) : ""}): ${odClean(m.wrong) || "what is the key point?"} – what is correct?::${odClean(m.right) || "(fill in the correct point in the Mistake Log)"}`);
  if (own.length) secs.push({ title: "Your mistakes", tag: "#flashcards/oc/missed/mistakes", cards: own });
  const byCh = {};
  for (const m of ms) { const ch = Number(m.chapter) || 0; if (!ch) continue; (byCh[ch] = byCh[ch] || []).push(m); }
  for (const ch of Object.keys(byCh).sort((a, b) => a - b)) {
    const words = new Set(byCh[ch].flatMap(m => `${m.topic} ${m.wrong} ${m.right}`.toLowerCase().match(/[a-zα-ω0-9]{4,}/g) || []).filter(w => !/^(what|which|that|this|with|from|have|were|when|there|their|about|should|would|correct|wrong|answer|forgot|marks?)$/.test(w)));
    const pool = all.filter(c => c.chapter === Number(ch));
    const scored = pool.map(c => ({ c, s: [...words].filter(w => (c.q + " " + c.a).toLowerCase().includes(w)).length })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    const pick = (scored.length ? scored.map(x => x.c) : pool.slice().sort(() => Math.random() - 0.5)).slice(0, 8).filter(c => !seen.has(c.raw) && seen.add(c.raw));
    if (pick.length) secs.push({ title: `Chapter ${ch} – related cards`, tag: `#flashcards/oc/missed/ch${String(ch).padStart(2, "0")}`, cards: pick.map(c => c.raw) });
  }
  const n = await odWriteDeck(OD_MISSED, ['cssclasses: ["oc-page", "oc-cards"]', 'tags: ["oc/flashcards", "oc/deck"]', `generated: "${odYMD(new Date())}"`, `mistakes: ${ms.length}`],
    "# Missed Topics Deck\n\n> [!hero] Made from your Mistake Log\n> Rebuilt automatically whenever you type a paper score in [[Exam Prep]] or save a mistake in [[Mistake Log]]. Review it with the Spaced Repetition plugin (deck `oc/missed`).\n\n```dataviewjs\nawait dv.view(\"_Scripts/decks\", {make: \"missed\"})\n```" + (ms.length ? "" : "\n\n*No mistakes logged yet – add some in [[Mistake Log]].*"), secs);
  return n;
}

// Trainer mistakes: one card per wrong answer logged by the trainers in _Data/auto-mistakes.json (newest 300).
async function odTrainer() {
  const ms = (await odReadJSON("_Data/auto-mistakes.json", [])).filter(m => !(m.c > 31)).slice(-300);
  const by = {}; for (const m of ms) (by[m.src] = by[m.src] || []).push(m);
  const secs = Object.keys(by).sort().map(src => ({ title: src, tag: `#flashcards/oc/trainer/${src.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, cards: by[src].map(m => `${odClean(m.q)}${m.c ? " (ch " + m.c + ")" : ""}::${odClean(m.a)}`) }));
  return odWriteDeck("06 Exam Prep/Trainer Mistakes Deck.md", ['cssclasses: ["oc-page", "oc-cards"]', 'tags: ["oc/flashcards", "oc/deck"]', `generated: ${Date.now()}`, `mistakes: ${ms.length}`],
    "# Trainer Mistakes Deck\n\n> [!hero] Made from questions you got wrong in the trainers\n> Question Bank, Daily 10, Glossary, Chemical Tests, Predict the Product and Synthesis Puzzles add a card here every time you miss one. The deck is rebuilt when you open this page. Review it with the Spaced Repetition plugin (deck `oc/trainer`).\n\n```dataviewjs\nawait dv.view(\"_Scripts/decks\", {make: \"trainer\"})\n```" + (ms.length ? "" : "\n\n*No trainer mistakes yet.*"), secs);
}

// Weekly interleaved deck: ~40 cards mixed across chapters, weighted towards weak and recently ticked chapters.
async function odWeekly(force) {
  const f = app.vault.getAbstractFileByPath(OD_WEEKLY), wk = odWeek();
  if (f && !force) { const fm = (app.metadataCache.getFileCache(f) || {}).frontmatter || {}; if (fm.week === wk) return 0; }
  const all = (await odAllCards()).filter(c => c.chapter && c.file !== OD_MISSED && c.file !== OD_WEEKLY);
  const ep = await odReadJSON(OD_EP, {}), T = (ep.topics || {}).OC || {};
  const started = new Set(Object.keys(T).map(k => Number(k.split("|")[0])));
  let plist = []; try { plist = JSON.parse(await app.vault.adapter.read("_Data/papers.json")); } catch (e) {}
  const weak = new Set();
  for (const p of plist) { const t = (ep.papers || {})[p.paper] || {}; const sc = Object.values(t).map(x => parseFloat(x.s)).filter(v => !isNaN(v)); if (sc.length && Math.max(...sc) < 60 && p.chapter) weak.add(p.chapter); }
  const chs = [...new Set(all.map(c => c.chapter))].filter(c => !started.size || started.has(c) || weak.has(c));
  let seed = [...wk].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const want = 40, picks = [];
  const order = chs.flatMap(c => weak.has(c) ? [c, c] : [c]);
  for (let round = 0; picks.length < want && round < 20; round++) for (const ch of order.slice().sort(() => rnd() - 0.5)) {
    if (picks.length >= want) break;
    const pool = all.filter(c => c.chapter === ch && !picks.includes(c));
    if (pool.length) picks.push(pool[Math.floor(rnd() * pool.length)]);
  }
  for (let i = picks.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [picks[i], picks[j]] = [picks[j], picks[i]]; }
  return odWriteDeck(OD_WEEKLY, ['cssclasses: ["oc-page", "oc-cards"]', 'tags: ["oc/flashcards", "oc/deck"]', `week: "${wk}"`, `chapters: [${[...new Set(picks.map(c => c.chapter))].sort((a, b) => a - b).join(", ")}]`],
    `# Weekly Interleaved Deck · ${wk}\n\n> [!hero] Mixed review across chapters\n> ${picks.length} cards drawn from ${new Set(picks.map(c => c.chapter)).size} chapters (chapters you have started, with weak-paper chapters counted twice). A new mix is made automatically each week when you open Home. Deck \`oc/interleaved\`.\n\n\`\`\`dataviewjs\nawait dv.view("_Scripts/decks", {make: "interleaved"})\n\`\`\``,
    [{ title: "This week's mix", tag: "#flashcards/oc/interleaved", cards: picks.map(c => c.raw + (c.raw.includes("\n") ? "" : "")) }]);
}

window.ocDecks = { trainer: odTrainer, parse: odParse, stats: odStats, all: odAllCards, missed: odMissed, weekly: odWeekly, week: odWeek, ymd: odYMD };

if (typeof dv !== "undefined") {
  const opts = Object.assign({}, typeof input === "object" && input ? input : {});
  if (opts.make) {
    const box = dv.container.createDiv({ cls: "od-bar" });
    const st = box.createSpan({ cls: "od-st" });
    const cur = dv.current();
    const cards = cur ? odParse(await app.vault.cachedRead(app.vault.getAbstractFileByPath(cur.file.path))) : [];
    const s = odStats(cards);
    st.setText(`${s.total} cards · ${s.due} due · ${s.fresh} new`);
    if (opts.make === "trainer") {
      const ms = await odReadJSON("_Data/auto-mistakes.json", []), fm = cur ? (app.metadataCache.getFileCache(app.vault.getAbstractFileByPath(cur.file.path)) || {}).frontmatter || {} : {};
      if (ms.length && (!fm.generated || ms.some(m => m.t > Number(fm.generated)))) { const n = await odTrainer(); st.setText(`${n} cards (just updated)`); }
    }
    const b = box.createEl("button", { cls: "od-btn", text: opts.make === "missed" ? "↻ Rebuild from Mistake Log" : opts.make === "trainer" ? "↻ Rebuild now" : "↻ New mix now" });
    b.onclick = async () => { b.disabled = true; const n = opts.make === "missed" ? await odMissed() : opts.make === "trainer" ? await odTrainer() : await odWeekly(true); new Notice(`Deck rebuilt: ${n} cards`); };
    const r = box.createEl("button", { cls: "od-btn", text: "▶ Review this deck" });
    r.onclick = () => app.commands.executeCommandById("obsidian-spaced-repetition:srs-review-flashcards-in-note");
  }
}
