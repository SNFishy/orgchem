// OrgChem web: spaced-repetition flashcard review (stands in for Obsidian's Spaced Repetition plugin).
// Same card format and the same <!--SR:!due,interval,ease--> schedules, written back into the deck notes.
(function () {
  "use strict";
  const V = window.OCVault, R = window.OCRender;
  const SR_RE = /<!--SR:((?:![^>]*?)+)-->/;
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today0 = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const NEW_PER_SESSION = 20;

  const decks = async () => {
    if (!window.ocDecks) {
      const fn = await R.loadView("_Scripts/decks");
      const holder = document.createElement("div");
      await fn(Object.assign({ container: holder, current: () => null }), { silent: true });
    }
    return window.ocDecks;
  };
  const scheds = c => c.sr ? [...c.sr.matchAll(/!(\d{4}-\d\d-\d\d),(\d+),(\d+)/g)].map(m => ({ due: m[1], ivl: +m[2], ease: +m[3] })) : [];
  // SR plugin defaults: base ease 250, easy bonus 1.3, lapse interval x0.5
  const schedule = (resp, s) => {
    const t0 = today0();
    let ivl = s ? s.ivl : 1, ease = s ? s.ease : 250;
    const delay = s ? Math.max(0, (t0 - new Date(s.due + "T00:00:00")) / 864e5) : 0;
    if (resp === 2) { ease += 20; ivl = ((ivl + delay / 2) * ease / 100) * 1.3; }
    else if (resp === 1) { ivl = ((ivl + delay / 4) * ease) / 100; }
    else { ease = Math.max(130, ease - 20); ivl = Math.max(1, (ivl + delay / 4) * 0.5); }
    ivl = Math.max(1, Math.min(36525, Math.round(ivl)));
    const due = new Date(t0.getTime() + ivl * 864e5);
    return { due: ymd(due), ivl, ease };
  };
  const fmtIvl = d => d < 30 ? `${d}d` : d < 365 ? `${Math.round(d / 30)}mo` : `${(d / 365).toFixed(1)}y`;

  const writeBack = async (file, card, side, s) => {
    const text = await V.read(file);
    const L = text.split("\n");
    const rawLines = card.raw.split("\n");
    const bare = l => l.replace(SR_RE, "").trimEnd();
    let at = -1;
    for (let i = 0; i <= L.length - rawLines.length; i++) {
      let ok = true;
      for (let k = 0; k < rawLines.length; k++) if (bare(L[i + k]) !== rawLines[k].trimEnd()) { ok = false; break; }
      if (ok) { at = i; break; }
    }
    if (at < 0) throw new Error("card not found in " + file);
    const all = scheds(card);
    const n = card.n || 1;
    while (all.length < n) all.push({ due: ymd(today0()), ivl: 1, ease: 250 });
    all[side] = s;
    const sr = `<!--SR:${all.map(x => `!${x.due},${x.ivl},${x.ease}`).join("")}-->`;
    card.sr = sr;
    if (rawLines.length === 1) {
      L[at] = bare(L[at]) + " " + sr;
      if (L[at + 1] && SR_RE.test(L[at + 1]) && !bare(L[at + 1]).trim()) L.splice(at + 1, 1);
    } else {
      const end = at + rawLines.length;
      if (L[end] !== undefined && SR_RE.test(L[end]) && !bare(L[end]).trim()) L[end] = sr; else L.splice(end, 0, sr);
    }
    await V.write(file, L.join("\n"));
  };

  const logAct = async (ok, ch) => {
    try {
      const p = "_Data/activity.json"; let a = [];
      if (V.exists(p)) a = JSON.parse(await V.read(p)) || [];
      a.push({ t: Date.now(), k: "cards", s: ok ? 1 : 0, c: ch || 0 });
      await V.write(p, JSON.stringify(a));
    } catch (e) {}
  };

  let open = false;
  const Review = {
    async open(opts) {
      if (open) return; open = true;
      opts = opts || {};
      const ui = document.createElement("div"); ui.className = "oc-review";
      ui.innerHTML = `<div class="oc-rv-box" role="dialog" aria-modal="true" aria-label="Flashcard review"><div class="oc-rv-top"><div class="oc-rv-title">Loading cards…</div><div class="oc-rv-count"></div><button class="oc-rv-x" aria-label="Close">✕</button></div><div class="oc-rv-bar"><i></i></div><div class="oc-rv-body"></div><div class="oc-rv-foot"></div></div>`;
      document.body.append(ui); document.body.classList.add("oc-modal-open");
      requestAnimationFrame(() => ui.classList.add("is-in"));
      const $ = s => ui.querySelector(s);
      const close = () => { open = false; document.removeEventListener("keydown", key, true); ui.classList.remove("is-in"); document.body.classList.remove("oc-modal-open"); setTimeout(() => ui.remove(), 200); if (done) window.OC.rerender(); };
      $(".oc-rv-x").onclick = close; ui.addEventListener("click", e => { if (e.target === ui) close(); });
      let done = 0, queue = [], i = 0, shown = false, title = "All decks";
      try {
        const D = await decks();
        let cards = [];
        if (opts.file) {
          const t = await V.read(opts.file);
          cards = D.parse(t).map(c => Object.assign(c, { file: opts.file }));
          title = opts.file.split("/").pop().replace(/\.md$/, "");
        } else {
          const files = V.md.filter(p => / Flashcards\.md$/.test(p) || /Deck\.md$/.test(p));
          for (const f of files) { try { for (const c of D.parse(await V.read(f))) { c.file = f; cards.push(c); } } catch (e) {} }
        }
        const td = ymd(today0());
        const due = [], fresh = [];
        for (const c of cards) {
          const S = scheds(c);
          for (let side = 0; side < (c.n || 1); side++) {
            const s = S[side];
            if (s) { if (s.due <= td) due.push({ c, side, s }); }
            else fresh.push({ c, side, s: null });
          }
        }
        due.sort((a, b) => a.s.due < b.s.due ? -1 : 1);
        queue = due.concat(fresh.slice(0, NEW_PER_SESSION));
        $(".oc-rv-title").textContent = title;
        if (!queue.length) { $(".oc-rv-body").innerHTML = `<div class="oc-rv-empty"><div class="oc-rv-big">✓</div><h2>Nothing due</h2><p>Every card in ${R.esc(title)} is scheduled for later. Come back tomorrow.</p></div>`; return; }
      } catch (e) { $(".oc-rv-body").textContent = "Couldn't load the cards: " + e.message; return; }

      const side = (it, front) => { const rev = it.side === 1; return front ? (rev ? it.c.a : it.c.q) : (rev ? it.c.q : it.c.a); };
      const render = (el, md) => { el.replaceChildren(); el.classList.add("oc-rv-text", "markdown-rendered", "oc-mathhost"); R.renderInto(String(md || ""), el, it().c.file); };
      const it = () => queue[i];
      const draw = () => {
        const left = queue.length - i;
        $(".oc-rv-count").textContent = `${left} left`;
        $(".oc-rv-bar i").style.width = `${Math.round(i / queue.length * 100)}%`;
        const body = $(".oc-rv-body"), foot = $(".oc-rv-foot");
        if (i >= queue.length) {
          body.innerHTML = `<div class="oc-rv-empty"><div class="oc-rv-big">🎉</div><h2>Session done</h2><p>You reviewed ${done} card${done === 1 ? "" : "s"}. They'll come back when they're due.</p></div>`;
          foot.innerHTML = `<button class="oc-btn" data-a="close">Finish</button>`; foot.querySelector("button").onclick = close; return;
        }
        const cur = it();
        body.innerHTML = `<div class="oc-rv-deck">${R.esc(cur.c.deck || "")}${cur.s ? "" : ` <span class="oc-rv-new">new</span>`}</div><div class="oc-rv-q"></div><div class="oc-rv-a" hidden></div>`;
        render(body.querySelector(".oc-rv-q"), side(cur, true));
        shown = false;
        foot.innerHTML = `<button class="oc-btn oc-rv-show">Show answer <kbd>Space</kbd></button>`;
        foot.querySelector("button").onclick = reveal;
      };
      const reveal = () => {
        if (shown || i >= queue.length) return; shown = true;
        const cur = it(), a = $(".oc-rv-a"); a.hidden = false; render(a, side(cur, false));
        const foot = $(".oc-rv-foot");
        const lab = ["Hard", "Good", "Easy"];
        foot.innerHTML = lab.map((l, k) => `<button class="oc-btn oc-rv-r oc-rv-r${k}" data-r="${k}"><b>${l}</b><small>${fmtIvl(schedule(k, cur.s).ivl)}</small><kbd>${k + 1}</kbd></button>`).join("");
        foot.querySelectorAll("button").forEach(b => b.onclick = () => rate(+b.dataset.r));
      };
      const rate = async r => {
        if (!shown) return;
        const cur = it(); const s = schedule(r, cur.s);
        try { await writeBack(cur.c.file, cur.c, cur.side, s); } catch (e) { new Notice("Couldn't save that card: " + e.message); }
        logAct(r > 0, cur.c.chapter);
        if (r === 0) queue.push(Object.assign({}, cur, { s, again: true }));
        done++; i++; draw();
      };
      const key = e => {
        if (!document.body.contains(ui)) return;
        if (e.key === "Escape") { e.preventDefault(); close(); }
        else if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!shown) reveal(); else rate(1); }
        else if (shown && /^[123]$/.test(e.key)) { e.preventDefault(); rate(+e.key - 1); }
      };
      document.addEventListener("keydown", key, true);
      draw();
    },
  };
  window.OCReview = Review;
})();
