// Spaced review beyond flashcards: mechanisms, reagents and every question you got wrong, on one SM-2 style schedule.
//   await dv.view("_Scripts/srs")               -> the review page
//   await dv.view("_Scripts/srs", {lib: true})  -> only defines window.ocSRS (used by the countdown and progress panels)
// Schedule: _Data/srs.json {id: {d: due (ms), i: interval days, e: ease %, n: reviews, l: lapses, t: last review, ok: good reviews}}
// New cards per day: localStorage "oc-srs-new" {day, n}; settings: localStorage "oc-srs" {deck, ch, per}
// Activity: _Data/activity.json {t, k: "srs", s: 0 | 0.5 | 1, c: chapter, d: deck}
const SRS_FILE = "_Data/srs.json";
const srsEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const DECKS = { m: ["Mechanisms", "⚙️"], r: ["Reagents", "🧪"], x: ["Missed questions", "🔁"] };

  if (!window.ocSRS) {
    // ------------------------------------------------------------------ library
    const items = async () => {
      const [mechs, anim, reag, auto, manual] = await Promise.all([rj("_Data/mechanisms.json", []), rj("_Data/mechanim.json", []), rj("_Data/reagents.json", []), rj("_Data/auto-mistakes.json", []), rj("_Data/mistakes.json", [])]);
      const A = {}; for (const a of anim) A[a.id] = a;
      const out = [];
      for (const m of mechs) { const a = A[m.id]; out.push({ id: "m:" + m.id, deck: "m", ch: m.chapter, m, a }); }
      for (const r of reag) out.push({ id: "r:" + r.id, deck: "r", ch: (r.chapters || [])[0] || null, r });
      const seen = new Set();
      for (const x of auto) { if (!x || !x.q || x.c > 31) continue; // over 31: from the old non-organic sections
        const id = "x:" + hash(x.q); if (seen.has(id)) continue; seen.add(id); out.push({ id, deck: "x", ch: x.c || null, x: { q: x.q, a: x.a, src: x.src, t: x.t } }); }
      for (const x of manual) { if (!x || !x.q) continue; const id = "x:" + hash(x.q); if (seen.has(id)) continue; seen.add(id); out.push({ id, deck: "x", ch: x.chapter || null, x: { q: x.q + (x.wrong ? `\n\n*You wrote:* ${x.wrong}` : ""), a: x.right || "", src: "Mistake Log" + (x.paper ? " · " + x.paper : ""), t: x.t } }); }
      return out;
    };
    const load = async () => ({ items: await items(), S: await rj(SRS_FILE, {}) });
    const isDue = (s, now) => s && s.d <= (now || endOfToday());
    const newLeft = per => { let o = {}; try { o = JSON.parse(localStorage.getItem("oc-srs-new") || "{}"); } catch (e) {} return Math.max(0, (per || 15) - (o.day === ymd(new Date()) ? o.n || 0 : 0)); };
    const useNew = () => { let o = {}; try { o = JSON.parse(localStorage.getItem("oc-srs-new") || "{}"); } catch (e) {} const d = ymd(new Date()); o = o.day === d ? { day: d, n: (o.n || 0) + 1 } : { day: d, n: 1 }; localStorage.setItem("oc-srs-new", JSON.stringify(o)); };
    // grade: 0 again, 1 hard, 2 good, 3 easy. Returns the new state (does not save).
    const next = (s, g, now) => {
      now = now || Date.now();
      s = s ? Object.assign({}, s) : { i: 0, e: 250, n: 0, l: 0, ok: 0 };
      const fresh = !s.n;
      let ivl;
      if (g === 0) { if (!fresh) { s.l = (s.l || 0) + 1; s.e = Math.max(130, s.e - 20); } ivl = 0; }
      else if (fresh) ivl = g === 1 ? 1 : g === 2 ? 1 : 4;
      else if (g === 1) { s.e = Math.max(130, s.e - 15); ivl = Math.max(1, Math.round(s.i * 1.2)); }
      else if (g === 2) ivl = Math.max(s.i + 1, Math.round(s.i * s.e / 100));
      else { s.e += 15; ivl = Math.max(s.i + 2, Math.round(s.i * s.e / 100 * 1.3)); }
      ivl = Math.min(365, ivl);
      s.i = ivl; s.n = (s.n || 0) + 1; s.t = now; if (g >= 2) s.ok = (s.ok || 0) + 1;
      if (ivl === 0) s.d = now + 10 * 60 * 1000;
      else { const d = new Date(now); d.setHours(4, 0, 0, 0); d.setDate(d.getDate() + ivl); s.d = d.getTime(); }
      return s;
    };
    const ivlText = d => d === 0 ? "10 min" : d === 1 ? "1 day" : d < 31 ? d + " days" : d < 365 ? Math.round(d / 30) + " mo" : "1 yr";
    const summary = async () => {
      const { items: I, S } = await load(), now = endOfToday(), per = (JSON.parse(localStorage.getItem("oc-srs") || "{}").per) || 15;
      const by = {}; for (const k of Object.keys(DECKS)) by[k] = { due: 0, learned: 0, total: 0, fresh: 0 };
      for (const it of I) { const s = S[it.id], b = by[it.deck]; b.total++; if (s) { b.learned++; if (isDue(s, now)) b.due++; } else b.fresh++; }
      const due = Object.values(by).reduce((a, b) => a + b.due, 0), learned = Object.values(by).reduce((a, b) => a + b.learned, 0);
      const ss = Object.values(S), mature = ss.filter(s => s.i >= 21).length;
      return { by, due, learned, mature, newLeft: newLeft(per), total: I.length };
    };
    window.ocSRS = { v: 1, DECKS, items, load, next, isDue, newLeft, useNew, ivlText, summary, FILE: SRS_FILE };
  }
  const L = window.ocSRS;

  if (!(input && input.lib)) {
    // ------------------------------------------------------------------ page
    const res = p => { const f = app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
    const rich = s => srsEsc(s).replace(/@@img:(.+?)\|(.*?)@@/g, (_, p, c) => `<img class="srs-img" src="${res(p)}" alt="${srsEsc(c)}">`).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+?)\*/g, "$1<i>$2</i>").replace(/\n/g, "<br>");
    let cfg = {}; try { cfg = JSON.parse(localStorage.getItem("oc-srs") || "{}"); } catch (e) {}
    cfg = Object.assign({ deck: "all", ch: "all", per: 15 }, cfg);
    const saveCfg = () => localStorage.setItem("oc-srs", JSON.stringify(cfg));
    const root = dv.container.createDiv({ cls: "ot srs" });
    let I = [], S = {}, queue = [], cur = null, shown = false, done = 0, again = 0;
    const pool = () => I.filter(it => (cfg.deck === "all" || it.deck === cfg.deck) && (cfg.ch === "all" || String(it.ch) === cfg.ch));
    const build = () => {
      const now = endOfToday(), P = pool();
      const due = P.filter(it => L.isDue(S[it.id], now)).sort((a, b) => S[a.id].d - S[b.id].d);
      // new cards: missed questions first (newest), then the other decks interleaved by chapter
      const nl = L.newLeft(cfg.per);
      const fresh = P.filter(it => !S[it.id]);
      const fx = fresh.filter(it => it.deck === "x").sort((a, b) => (b.x.t || 0) - (a.x.t || 0));
      const fo = fresh.filter(it => it.deck !== "x").sort((a, b) => (a.ch || 99) - (b.ch || 99) || (a.deck < b.deck ? -1 : 1));
      queue = due.concat(fx.concat(fo).slice(0, nl));
    };
    const reload = async () => { const d = await L.load(); I = d.items; S = d.S; build(); };
    const head = root.createDiv();
    const card = root.createDiv({ cls: "ot-panel srs-card" });
    const drawHead = () => {
      const now = endOfToday(), P = pool();
      const dueN = P.filter(it => L.isDue(S[it.id], now)).length, learned = P.filter(it => S[it.id]).length;
      const wk = Date.now() - 30 * 864e5, recent = Object.values(S).filter(s => s.t >= wk && s.n > 1);
      const chs = [...new Set(I.map(i => i.ch).filter(Boolean))].sort((a, b) => a - b);
      head.innerHTML = `<div class="ot-stats"><div class="ot-stat"><b>${dueN}</b><span>due now</span></div><div class="ot-stat"><b>${Math.min(L.newLeft(cfg.per), P.filter(it => !S[it.id]).length)}</b><span>new left today</span></div><div class="ot-stat"><b>${learned}<small>/${P.length}</small></b><span>cards started</span></div><div class="ot-stat"><b>${P.filter(it => S[it.id] && S[it.id].i >= 21).length}</b><span>long-term (21+ days)</span></div></div>
        <div class="ot-panel ot-row srs-filt"><span class="ot-k">Review</span>${[["all", "Everything", "✨"], ...Object.entries(DECKS).map(([k, v]) => [k, v[0], v[1]])].map(([k, t, i]) => `<button class="ot-chip srs-dk ${cfg.deck === k ? "is-on" : ""}" data-k="${k}">${t} <small>${k === "all" ? "" : I.filter(x => x.deck === k && L.isDue(S[x.id], now)).length || ""}</small></button>`).join("")}
        <select class="dropdown srs-ch"><option value="all">All chapters</option>${chs.map(c => `<option value="${c}" ${cfg.ch === String(c) ? "selected" : ""}>Chapter ${c}</option>`).join("")}</select>
        <label class="srs-per">New a day <select class="dropdown srs-pn">${[5, 10, 15, 20, 30, 50].map(n => `<option ${cfg.per === n ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>`;
      head.querySelectorAll(".srs-dk").forEach(b => b.onclick = () => { cfg.deck = b.dataset.k; saveCfg(); build(); pick(); });
      head.querySelector(".srs-ch").onchange = e => { cfg.ch = e.target.value; saveCfg(); build(); pick(); };
      head.querySelector(".srs-pn").onchange = e => { cfg.per = Number(e.target.value); saveCfg(); build(); pick(); };
    };
    const front = it => {
      if (it.deck === "m") {
        const m = it.m;
        return `<div class="srs-kind">⚙️ Mechanism · Chapter ${m.chapter}${m.section ? " · " + srsEsc(m.section) : ""}</div><div class="srs-q">${srsEsc(m.name)}</div>
          <div class="srs-meta">${(m.reagents || []).length ? `<span><b>Reagents</b> ${srsEsc(m.reagents.join(", "))}</span>` : ""}${m.conditions ? `<span><b>Conditions</b> ${srsEsc(m.conditions)}</span>` : ""}${(m.type || []).length ? `<span><b>Type</b> ${srsEsc(m.type.join(", "))}</span>` : ""}</div>
          <div class="srs-ask">Recall the overall equation and the curly arrows of each step (${m.steps} step${m.steps === 1 ? "" : "s"}). Sketch it on paper, then check.</div>`;
      }
      if (it.deck === "r") {
        const r = it.r;
        return `<div class="srs-kind">🧪 Reagent · ${srsEsc(r.category || "")}</div><div class="srs-q">${srsEsc(r.name)} <span class="srs-f">${srsEsc(r.formula || "")}</span></div>
          <div class="srs-ask">What does it do, what does it leave alone, and under what conditions?</div>`;
      }
      return `<div class="srs-kind">🔁 You missed this${it.x.src ? " · " + srsEsc(it.x.src) : ""}${it.ch ? " · Chapter " + it.ch : ""}</div><div class="srs-q srs-q-x">${rich(it.x.q)}</div><div class="srs-ask">Answer it in your head (or on paper), then check.</div>`;
    };
    const back = it => {
      if (it.deck === "m") {
        const m = it.m, a = it.a;
        let h = m.overall ? `<div class="srs-ov">${srsEsc(m.overall)}</div>` : "";
        if (a && a.steps) h += `<div class="srs-steps">${a.steps.map((s, i) => `<figure><img src="${res(s[0])}" loading="lazy"><figcaption><b>Step ${i + 1}.</b> ${srsEsc(s[1])}</figcaption></figure>`).join("")}</div>`;
        h += `<div class="ot-row"><a class="ot-link srs-open" data-l="${srsEsc(m.page)}">Open in ${srsEsc(m.page)} ›</a>${a ? `<a class="ot-link srs-draw" data-id="${srsEsc(m.id)}">Draw the arrows ›</a>` : ""}</div>`;
        return h;
      }
      if (it.deck === "r") {
        const r = it.r;
        return `<ul class="srs-does">${(r.does || []).map(d => `<li>${srsEsc(d)}</li>`).join("")}</ul>${(r.leaves_alone || []).length ? `<div class="srs-sub"><b>Leaves alone:</b> ${srsEsc(r.leaves_alone.join("; "))}</div>` : ""}${r.conditions ? `<div class="srs-sub"><b>Conditions:</b> ${srsEsc(r.conditions)}</div>` : ""}${r.watch_out ? `<div class="srs-sub srs-warn"><b>Watch out:</b> ${srsEsc(r.watch_out)}</div>` : ""}`;
      }
      return `<div class="srs-ans">${rich(it.x.a || "(no answer saved)")}</div>`;
    };
    const pick = () => { cur = queue.shift() || null; shown = false; draw(); };
    const draw = () => {
      drawHead();
      if (!cur) {
        const nextDue = Object.entries(S).filter(([id]) => pool().some(p => p.id === id)).map(([, s]) => s.d).filter(d => d > Date.now()).sort((a, b) => a - b)[0];
        card.innerHTML = `<div class="srs-empty"><div class="srs-big">${done ? "🎉" : "✅"}</div><b>${done ? `Done for now: ${done} card${done === 1 ? "" : "s"} reviewed.` : "Nothing due here right now."}</b><div class="ot-muted">${nextDue ? "Next card due " + new Date(nextDue).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" }) + "." : ""} ${L.newLeft(cfg.per) ? "" : "You have used today's new cards: raise “New a day” for more."}</div>
          <div class="ot-row" style="justify-content:center;margin-top:10px"><a class="ot-link" data-l="Draw the Mechanism">Draw a mechanism ›</a><a class="ot-link" data-l="Mock Exams">Take a mock exam ›</a></div></div>`;
        bindLinks(); return;
      }
      const s = S[cur.id];
      let h = `<div class="srs-top"><span class="ot-badge ${s ? "" : "is-gold"}">${s ? `Review · every ${L.ivlText(s.i)}` : "New card"}</span><span class="ot-muted">${queue.length} more in this session</span></div>${front(cur)}`;
      if (!shown) h += `<div class="srs-acts"><button class="ot-btn is-main srs-show">Show answer <kbd>Space</kbd></button></div>`;
      else {
        h += `<div class="srs-back">${back(cur)}</div><div class="srs-rate">${[[0, "Again", "s0"], [1, "Hard", "s1"], [2, "Good", "s2"], [3, "Easy", "s3"]].map(([g, t, c]) => `<button class="srs-r ${c}" data-g="${g}"><b>${t}</b><small>${L.ivlText(L.next(s, g).i)}</small><kbd>${g + 1}</kbd></button>`).join("")}</div>`;
      }
      card.innerHTML = h;
      const sh = card.querySelector(".srs-show"); if (sh) sh.onclick = () => { shown = true; draw(); };
      card.querySelectorAll(".srs-r").forEach(b => b.onclick = () => rate(Number(b.dataset.g)));
      bindLinks();
    };
    const bindLinks = () => {
      card.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
      card.querySelectorAll(".srs-draw").forEach(a => a.onclick = e => { e.preventDefault(); localStorage.setItem("oc-dm-pick", a.dataset.id); app.workspace.openLinkText("Draw the Mechanism", "", false); });
    };
    const rate = async g => {
      const it = cur, wasNew = !S[it.id];
      S = await rj(SRS_FILE, {});
      S[it.id] = L.next(S[it.id], g);
      await wj(SRS_FILE, S);
      if (wasNew) L.useNew();
      const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k: "srs", s: g === 0 ? 0 : g === 1 ? 0.5 : 1, c: it.ch || undefined, d: it.deck }); await wj("_Data/activity.json", a.slice(-20000));
      done++;
      if (g === 0) { again++; queue.splice(Math.min(queue.length, 4), 0, it); }
      pick();
    };
    const key = e => {
      if (!root.isConnected) { document.removeEventListener("keydown", key); return; }
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (!cur) return;
      if (!shown && (e.key === " " || e.key === "Enter")) { e.preventDefault(); shown = true; draw(); }
      else if (shown && /^[1-4]$/.test(e.key)) { e.preventDefault(); rate(Number(e.key) - 1); }
      else if (shown && e.key === " ") { e.preventDefault(); rate(2); }
    };
    document.addEventListener("keydown", key);
    card.innerHTML = `<div class="ot-muted">Loading cards…</div>`;
    await reload();
    pick();
  }
}
