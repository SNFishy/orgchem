// Coins: earned by revising, spent on molecule packs.  await dv.view("_Scripts/coins")  then window.ocCoins
// Coins come from _Data/activity.json, which every trainer, question bank, flashcard deck, paper timer and the
// Focus timer already writes to. Nothing here changes that file. The wallet lives in _Data/wallet.json.
//   ocCoins.sync()          -> credits any new activity, returns the wallet {bal, earned, spent, log, packs}
//   ocCoins.spend(n, why)   -> takes n coins if you have them (returns the wallet, or null if too few)
//   ocCoins.refund(n, why)  -> gives coins back (used if a pack runs out of new molecules)
//   ocCoins.RULES           -> what each kind of revision pays, shown on the Collection page
//   ocCoins.pill(el)        -> a small "🪙 balance" button that opens the Collection
(() => {
  if (window.ocCoins && window.ocCoins.v === 1) return;
  const C = window.ocCoins = { v: 1 }, ad = app.vault.adapter, W = "_Data/wallet.json", A = "_Data/activity.json";
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, x) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(x)); };
  const ymd = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  C.RULES = [
    ["✅", "Right answer", "any trainer, question bank, Daily 10, 3D quiz or flashcard you got right", 5],
    ["🟡", "Part right", "part marks, or a flashcard you nearly had", "2–4"],
    ["✍️", "Attempt", "a wrong answer still counts, you practised it", 1],
    ["⏱️", "Focus", "per minute of a finished Focus timer session (5 min or more)", 2],
    ["📝", "Past paper", "per paper you time and score (more for a higher score)", "50–100"],
    ["📅", "Daily bonus", "the first time you revise on a new day", 20],
  ];
  C.PACKS = [
    { id: "basic", name: "Basic pack", n: 4, cost: 60, blurb: "4 new molecules" },
    { id: "family", name: "Family pack", n: 4, cost: 90, blurb: "4 new molecules from one family you choose" },
    { id: "mega", name: "Mega pack", n: 12, cost: 200, blurb: "12 new molecules, at least one Epic or better" },
  ];
  // one event -> coins
  C.earn = e => {
    if (!e || !e.k) return 0;
    if (e.k === "focus") return 2 * Math.max(0, Math.round(e.min || 0));
    if (e.k === "paper") return 50 + Math.round(50 * (typeof e.s === "number" ? Math.max(0, Math.min(1, e.s)) : 0));
    const s = e.s;
    if (typeof s !== "number" || isNaN(s)) return 2;
    if (s >= 0.999) return 5;
    if (s <= 0) return 1;
    return 2 + Math.round(2 * s);
  };
  const blank = () => ({ v: 1, bal: 0, earned: 0, spent: 0, upto: 0, days: [], log: [], packs: [] });
  const note = (w, n, why) => { w.log.unshift({ t: Date.now(), n, why }); w.log = w.log.slice(0, 200); };
  let busy = null;
  C.sync = () => busy || (busy = (async () => {
    try {
      let m = 0; try { const st = await ad.stat(A); m = st ? st.mtime : 0; } catch (e) {}
      if (C._w && C._m === m && m) return C._w;      // activity unchanged since last check
      const w = Object.assign(blank(), await rj(W, {}));
      const act = await rj(A, []); C._m = m; C._w = w;
      const fresh = act.filter(e => e && e.t > w.upto);
      if (!fresh.length && (await ad.exists(W))) return w;
      const first = !w.upto && !w.earned;
      let got = 0, n = 0, bonus = 0; const days = new Set(w.days);
      for (const e of fresh) { got += C.earn(e); n++; const d = ymd(e.t); if (!days.has(d)) { days.add(d); bonus += 20; } }
      if (fresh.length) w.upto = Math.max(w.upto, ...fresh.map(e => e.t));
      w.days = [...days].sort().slice(-500);
      if (got + bonus) {
        w.earned += got + bonus; w.bal += got + bonus;
        if (first) note(w, got + bonus, `Back pay for the ${n} answers and sessions you did before coins existed`);
        else { if (got) note(w, got, `${n} revision ${n === 1 ? "activity" : "activities"}`); if (bonus) note(w, bonus, "Daily revision bonus"); }
        C.lastGain = got + bonus;
      }
      await wj(W, w);
      return w;
    } finally { setTimeout(() => { busy = null; }, 0); }
  })());
  C.spend = async (n, why, extra) => {
    const w = await C.sync();
    if (w.bal < n) return null;
    w.bal -= n; w.spent += n; note(w, -n, why);
    if (extra) { w.packs.unshift(Object.assign({ t: Date.now(), cost: n }, extra)); w.packs = w.packs.slice(0, 300); }
    await wj(W, w); return w;
  };
  C.refund = async (n, why) => { const w = await C.sync(); w.bal += n; w.spent -= n; note(w, n, why); await wj(W, w); return w; };
  // rarity: fixed per molecule (a simple hash of its id), so a molecule is always the same rarity
  C.TIERS = [["Common", "#94a3b8", 0.62], ["Rare", "#38bdf8", 0.26], ["Epic", "#c084fc", 0.09], ["Legendary", "#f5c542", 0.03]];
  C.rarity = id => { let h = 2166136261; for (const ch of String(id)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } const r = (h >>> 0) / 4294967296; let a = 0; for (let i = 0; i < C.TIERS.length; i++) { a += C.TIERS[i][2]; if (r < a) return i; } return 0; };
  C.pill = async el => {
    const w = await C.sync();
    const b = document.createElement("a"); b.className = "oc-coins"; b.href = "#"; b.title = "Your coins: earn them by revising, spend them on molecule packs";
    b.innerHTML = `<span class="oc-coin-i">🪙</span><b>${w.bal.toLocaleString()}</b>`;
    b.onclick = e => { e.preventDefault(); const f = app.vault.getAbstractFileByPath("09 Explore/Molecule Collection.md"); if (f) app.workspace.getLeaf(e.ctrlKey || e.metaKey ? "tab" : false).openFile(f); };
    el.appendChild(b);
    if (C.lastGain) { const g = document.createElement("span"); g.className = "oc-coin-gain"; g.textContent = "+" + C.lastGain; b.appendChild(g); C.lastGain = 0; }
    return b;
  };
})();
