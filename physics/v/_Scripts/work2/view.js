// Working out, v2.  await dv.view("_Scripts/work2", {key, title, folder, legacy, q, a, mod, tick, kind})
//   or the mistake log:  await dv.view("_Scripts/work2", {log: true, mod: "EM"})
// Photos live as files in `folder` (same place as before, so old photos still show). Everything else
// (attempts, marks per question, mistakes, notes, photo labels) is saved in _Data/working.json.
// An older "My Working" page is never changed: its pasted pictures and notes are read and shown here.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, ad = app.vault.adapter, o = input || {}, FILE = "_Data/working.json";
  const IMG = /\.(png|jpe?g|heic|webp|gif|bmp|avif)$/i;
  const root = dv.container.createDiv({ cls: "ot px-w2" });
  const fmtD = t => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  const TYPES = { open: ["📖", "Open book"], timed: ["⏱", "Timed"], redo: ["🔁", "Redo"] };
  const ST = [["ok", "✓", "Right"], ["part", "~", "Partly"], ["bad", "✗", "Wrong"], ["nl", "?", "Not learnt yet"]];
  const GAPS = [3, 7, 21];
  const num = v => { const n = parseFloat(v); return isNaN(n) ? null : n; };
  const tot = a => { let g = 0, m = 0, n = 0; for (const q of a.qs || []) { const x = num(q.got), y = num(q.max); if (y != null) { m += y; g += x || 0; n++; } } return { g, m, n, pc: m ? Math.round(100 * g / m) : null }; };

  // ------------------------------------------------------------------ mistake log (all sheets and papers)
  if (o.log) {
    const mods = await PX.mods(); const TOP = Object.fromEntries((await PX.data("spec")).map(x => [x.id, x])); let fMod = o.mod || "all", fShow = "open";
    const draw = async () => {
      const W = await PX.rj(FILE, {}); const rows = [];
      for (const k in W) for (const a of W[k].att || []) for (const q of a.qs || []) if (q.st && q.st !== "ok") rows.push({ k, w: W[k], a, q });
      rows.sort((x, y) => (y.a.d || 0) - (x.a.d || 0));
      const now = Date.now(), stOf = q => !q.fixed ? "open" : (q.stage || 0) >= GAPS.length ? "done" : now >= q.fixed + GAPS[q.stage || 0] * 864e5 ? "due" : "wait";
      for (const r of rows) r.s = stOf(r.q);
      const vis = rows.filter(r => (fMod === "all" || r.w.mod === fMod) && (fShow === "all" || (fShow === "open" ? (r.s === "open" || r.s === "due") : fShow === "wait" ? r.s === "wait" : r.s === "done")));
      vis.sort((x, y) => (x.s === "due" ? 0 : 1) - (y.s === "due" ? 0 : 1));
      const open = rows.filter(r => r.s === "open").length, due = rows.filter(r => r.s === "due").length;
      root.innerHTML = `<div class="px-w2-logtop"><div class="px-fo-nums"><div><b>${open}</b><span>to fix</span></div><div><b>${due}</b><span>recheck due</span></div><div><b>${rows.filter(r => r.s === "wait").length}</b><span>coming back</span></div><div><b>${rows.filter(r => r.s === "done").length}</b><span>mastered</span></div></div>
        <div class="px-w2-filt">${o.mod ? "" : `<button class="ot-chip ${fMod === "all" ? "is-on" : ""}" data-m="all">All</button>` + mods.filter(m => rows.some(r => r.w.mod === m.id)).map(m => `<button class="ot-chip ${fMod === m.id ? "is-on" : ""}" data-m="${m.id}">${m.emoji} ${m.id}</button>`).join("")}<span></span>${[["open", "To do now"], ["wait", "Coming back"], ["done", "Mastered"], ["all", "Everything"]].map(([k, l]) => `<button class="ot-chip ${fShow === k ? "is-on" : ""}" data-s="${k}">${l}</button>`).join("")}</div></div>
        <div class="px-w2-log">${vis.map((r, i) => { const s = ST.find(x => x[0] === r.q.st) || ST[2]; const nextIn = r.s === "wait" ? Math.max(1, Math.ceil((r.q.fixed + GAPS[r.q.stage || 0] * 864e5 - now) / 864e5)) : 0, tp = r.q.topic && TOP[r.q.topic];
          return `<div class="px-w2-lrow st-${r.q.st} is-${r.s}"><div class="px-w2-lact">${r.s === "open" ? `<button class="ot-btn px-sm is-good" data-i="${i}" data-do="fix" title="I have redone this properly">✓ Fixed</button>` : r.s === "due" ? `<button class="ot-btn px-sm is-good" data-i="${i}" data-do="pass" title="Tried it again and still got it">✓ Still got it</button><button class="ot-btn px-sm is-bad" data-i="${i}" data-do="fail" title="Could not do it: back to the to-fix list">✗ Forgot</button>` : r.s === "wait" ? `<span class="px-w2-wait">back in ${nextIn} day${nextIn === 1 ? "" : "s"}</span>` : `<span class="px-w2-wait">🏅 mastered</span>`}</div>
            <div><b>${esc(r.w.mod || "")} · ${esc(r.w.title || r.k)} · ${esc(r.q.q || "?")}</b><em>${r.s === "due" ? "🔔 recheck " + ((r.q.stage || 0) + 1) + " of 3 · " : ""}${s[1]} ${s[2]}${r.q.max ? ` · ${esc(r.q.got || 0)}/${esc(r.q.max)}` : ""} · ${fmtD(r.a.d || Date.now())}${tp ? ` · 🚦 ${esc(tp.t)}` : ""}</em>${r.q.note ? `<p>${esc(r.q.note)}</p>` : ""}</div><a class="px-chip" data-l="${esc(r.k)}">Open</a></div>`; }).join("") || `<p class="ot-muted">${rows.length ? "Nothing in this view." : "Nothing here yet. On any sheet or paper's working page, mark a question ✗, ~ or ? and it appears here. After you fix one it comes back for a recheck after 3, 7 and 21 days."}</p>`}</div>`;
      PX.link(root);
      root.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { fMod = b.dataset.m; draw(); });
      root.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { fShow = b.dataset.s; draw(); });
      root.querySelectorAll("[data-do]").forEach(c => c.onclick = async () => { const r = vis[Number(c.dataset.i)], act = c.dataset.do; const W2 = await PX.rj(FILE, {}); const a = ((W2[r.k] || {}).att || []).find(x => x.id === r.a.id); const q = a && (a.qs || []).find(x => x.id === r.q.id);
        if (q) { if (act === "fix") { q.fixed = Date.now(); q.stage = 0; } else if (act === "pass") { q.fixed = Date.now(); q.stage = (q.stage || 0) + 1; } else { q.fixed = 0; q.stage = 0; if (q.topic) { const RG = await PX.rj("_Data/specrag.json", {}); RG[q.topic] = "r"; await PX.wj("_Data/specrag.json", RG); } } await PX.wj(FILE, W2); if (act !== "fail") { await PX.log({ k: "fixwork", m: r.w.mod, s: 1, xp: 10 }); PX.toastXP(10); } } draw(); });
    };
    await draw(); return;
  }

  // ------------------------------------------------------------------ one sheet / paper
  const key = o.key, folder = o.folder;
  let W = await PX.rj(FILE, {});
  let S = W[key] || { att: [], ph: {} };
  const preQs = () => (o.pre || []).map(([q, mx]) => ({ id: "q" + Math.random().toString(36).slice(2, 8), q: String(q), got: "", max: String(mx), st: "", note: "" }));
  if (!S.att || !S.att.length) S.att = [{ id: "a1", type: o.kind === "papers" ? "open" : "redo", d: Date.now(), qs: preQs(), notes: "" }];
  const SPEC = (await PX.data("spec")).filter(x => x.m === o.mod && x.kind === "topic"), MOD = (await PX.mods()).find(m => m.id === o.mod) || { lectures: [] };
  const topicOpts = sel => `<option value="">🚦 Topic…</option>` + MOD.lectures.map(L => { const it = SPEC.filter(x => x.l === L.n); return it.length ? `<optgroup label="${esc((MOD.lp || "L") + String(L.n).padStart(2, "0") + " " + L.title)}">${it.map(x => `<option value="${x.id}" ${sel === x.id ? "selected" : ""}>${esc(x.t)}</option>`).join("")}</optgroup>` : ""; }).join("");
  const flagTopic = async q => { if (!q.topic || !q.st || q.st === "ok") return; const RG = await PX.rj("_Data/specrag.json", {}); const want = q.st === "part" ? (RG[q.topic] === "r" ? "r" : "y") : "r"; if (RG[q.topic] !== want) { RG[q.topic] = want; await PX.wj("_Data/specrag.json", RG); new Notice(`Spec topic marked ${want === "r" ? "red" : "yellow"}`); } };
  S.ph = S.ph || {}; S.mod = o.mod; S.title = o.title; if (S.cur == null || !S.att[S.cur]) S.cur = S.att.length - 1;
  let view = localStorage.getItem("px-w2-view") || "grid", timer = null, dirty = false;
  // drag to reorder: the item lifts and follows the pointer, the others slide out of the way, and it drops into the gap.
  // Mouse: just drag. Finger: press and hold a moment, then drag (so the page still scrolls normally).
  // handle: optional selector inside an item that starts a drag at once (rows use their ⋮⋮ grip).
  const sortable = (box, sel, done, handle) => {
    if (!box) return;
    const items = () => [...box.querySelectorAll(":scope > " + sel)];
    box.querySelectorAll(":scope > " + sel).forEach(it => {
      it.addEventListener("pointerdown", e => {
        if (e.button > 0) return;
        const onGrip = handle && e.target.closest && e.target.closest(handle);
        if (handle && !onGrip) return;
        if (!handle && e.target.closest && e.target.closest("button, input, select, textarea, a")) return;
        const touch = e.pointerType !== "mouse" && !onGrip, pid = e.pointerId, sx = e.clientX, sy = e.clientY;
        let on = false, ghost = null, gx = 0, gy = 0, px = sx, py = sy, raf = 0, hold = 0, dead = false;
        const start = () => {
          if (on || dead) return; on = true;
          const r = it.getBoundingClientRect(); gx = r.left; gy = r.top;
          ghost = it.cloneNode(true); ghost.classList.add("px-w2-ghost");
          Object.assign(ghost.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
          document.body.appendChild(ghost); it.classList.add("is-ph"); document.body.classList.add("px-w2-dragging");
          if (navigator.vibrate && touch) try { navigator.vibrate(12); } catch (er) {}
          loop();
        };
        const slide = (fn) => { // FLIP: move in the DOM, then animate everyone from where they were
          const all = items().filter(x => x !== it), before = new Map(all.map(x => [x, x.getBoundingClientRect()]));
          fn();
          for (const x of all) { const a = before.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (!dx && !dy) continue;
            x.style.transition = "none"; x.style.transform = `translate(${dx}px, ${dy}px)`; x.getBoundingClientRect(); x.style.transition = "transform .16s ease"; x.style.transform = ""; }
        };
        const place = () => {
          ghost.style.transform = `translate(${px - sx}px, ${py - sy}px) scale(1.03)`;
          const under = document.elementFromPoint(px, py), tgt = under && under.closest && under.closest(sel);
          if (!tgt || tgt === it || tgt.parentNode !== box) return;
          const r = tgt.getBoundingClientRect(), list = items(), after = list.indexOf(tgt) > list.indexOf(it);
          // only swap once the pointer is past the middle of the item it's over
          const grid = getComputedStyle(box).display === "grid" && box.children.length > 1 && Math.abs(r.top - it.getBoundingClientRect().top) < r.height / 2;
          const past = grid ? (after ? px > r.left + r.width / 2 : px < r.left + r.width / 2) : (after ? py > r.top + r.height / 2 : py < r.top + r.height / 2);
          if (past) slide(() => box.insertBefore(it, after ? tgt.nextSibling : tgt));
        };
        const loop = () => { if (!on) return; const h = window.innerHeight, edge = 80; const v = py < edge ? -(edge - py) / 4 : py > h - edge ? (py - (h - edge)) / 4 : 0; if (v) window.scrollBy(0, v); place(); raf = requestAnimationFrame(loop); };
        const mv = ev => {
          if (ev.pointerId !== pid) return; px = ev.clientX; py = ev.clientY;
          const far = Math.hypot(px - sx, py - sy);
          if (!on) { if (touch) { if (far > 8) { dead = true; end(); } return; } if (far > 5) start(); return; }
          ev.preventDefault();
        };
        const tm = ev => { if (on) ev.preventDefault(); };
        const end = ev => {
          if (ev && ev.pointerId !== pid) return;
          clearTimeout(hold); cancelAnimationFrame(raf);
          window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", end); window.removeEventListener("pointercancel", end); window.removeEventListener("touchmove", tm);
          if (!on) return;
          on = false; document.body.classList.remove("px-w2-dragging");
          const r = it.getBoundingClientRect();
          ghost.style.transition = "transform .14s ease"; ghost.style.transform = `translate(${r.left - gx}px, ${r.top - gy}px)`;
          // the click that follows a drag must not open the photo
          it.addEventListener("click", ce => { ce.stopPropagation(); ce.preventDefault(); }, { capture: true, once: true });
          setTimeout(() => { ghost.remove(); it.classList.remove("is-ph"); const order = items().map(x => Number(x.dataset.i)); if (order.some((v, k) => v !== k)) done(order); }, 150);
        };
        window.addEventListener("pointermove", mv, { passive: false }); window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
        window.addEventListener("touchmove", tm, { passive: false });
        if (touch) hold = setTimeout(start, 260); else if (onGrip) { e.preventDefault(); start(); }
      });
      it.addEventListener("contextmenu", e => { if (document.body.classList.contains("px-w2-dragging")) e.preventDefault(); });
    });
  };
  const flush = async () => { clearTimeout(timer); timer = null; if (!dirty) return; dirty = false; const cur = await PX.rj(FILE, {}); cur[key] = S; await PX.wj(FILE, cur); };
  const save = (now) => { dirty = true; clearTimeout(timer); if (now) return flush(); timer = setTimeout(flush, 600); };

  // older page (never modified): pictures pasted into it + what was typed under it
  let legacyImgs = [], legacyNotes = "";
  try {
    if (o.legacy && await ad.exists(o.legacy)) {
      const txt = await ad.read(o.legacy);
      const body = txt.replace(/^---[\s\S]*?---\s*/, "").replace(/```dataviewjs[\s\S]*?```/g, "");
      const links = [...body.matchAll(/!\[\[([^\]|#]+)[^\]]*\]\]/g)].map(m => m[1]).concat([...body.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)].map(m => decodeURIComponent(m[1])));
      for (const l of links) { let f = null; try { f = app.metadataCache.getFirstLinkpathDest(l, o.legacy); } catch (e) {} const p = f ? f.path : (IMG.test(l) && await ad.exists(l) ? l : null); if (p && IMG.test(p) && !legacyImgs.includes(p)) legacyImgs.push(p); }
      legacyNotes = body.replace(/!\[\[[^\]]*\]\]/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/^#.*My working.*$/im, "").replace(/^>\s*\[!.*$/gm, "").replace(/^>.*(Questions|Answers).*$/gm, "").replace(/^##\s*Notes and mistakes\s*$/im, "").replace(/^\s*-\s*$/gm, "").replace(/^.*Physics · UCL.*$/gm, "").replace(/<[^>]+>/g, "").replace(/^\s*---\s*$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
    }
  } catch (e) { console.warn("work2 legacy", e); }
  // keep a copy of what the old page held, so it still shows even if that page is ever lost
  if (legacyImgs.length || legacyNotes) { const snap = JSON.stringify([legacyImgs, legacyNotes]); if (JSON.stringify(S.leg || null) !== snap) { S.leg = [legacyImgs, legacyNotes]; dirty = true; setTimeout(() => flush(), 50); } }
  else if (S.leg) { for (const p of S.leg[0] || []) { try { if (await ad.exists(p)) legacyImgs.push(p); } catch (e) {} } legacyNotes = S.leg[1] || ""; }

  const listPhotos = async () => {
    let L = []; for (const dir of [o.old, folder]) { try { if (dir && await ad.exists(dir)) L = L.concat((await ad.list(dir)).files.filter(f => IMG.test(f)).sort()); } catch (e) {} }
    for (const p of legacyImgs) if (!L.includes(p)) L.push(p);
    // your own order (Rearrange), then the order they were added
    const ord = S.order || [], ix = p => { const i = ord.indexOf(p); return i < 0 ? 1e9 : i; };
    return L.map((p, k) => [p, k]).sort((a, b) => ix(a[0]) - ix(b[0]) || a[1] - b[1]).map(x => x[0]);
  };
  const attOf = p => { const m = S.ph[p]; return m && S.att.some(a => a.id === m.a) ? m.a : S.att[0].id; };
  const addFiles = async (files) => {
    { let acc = ""; for (const part of folder.split("/")) { acc = acc ? acc + "/" + part : part; if (!(await ad.exists(acc))) await ad.mkdir(acc); } }
    let n = 0; for (const file of files) { if (!file.type.startsWith("image/") && !IMG.test(file.name)) continue; const buf = await file.arrayBuffer(); const ext = ((file.name || "").split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg"; const name = `${folder}/${new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19)}-${Math.random().toString(36).slice(2, 6)}.${IMG.test("x." + ext) ? ext : "png"}`; await app.vault.createBinary(name, buf); S.ph[name] = { a: S.att[S.cur].id, q: "", rot: 0 }; n++; }
    if (n) { await save(true); new Notice(`${n} photo${n === 1 ? "" : "s"} added`); } draw();
  };

  // ---- full-screen viewer: zoom, rotate, label, step through
  const viewer = (list, i) => {
    const ov = document.body.createDiv({ cls: "px-w2-ov" }); let z = 100;
    const close = () => { document.removeEventListener("keydown", onKey, true); ov.remove(); draw(); };
    const onKey = e => { if (!ov.isConnected) return; if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { if (e.key === "Escape") e.target.blur(); return; } if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "+" || e.key === "=") zoom(25); else if (e.key === "-") zoom(-25); else return; e.preventDefault(); e.stopPropagation(); };
    document.addEventListener("keydown", onKey, true);
    const go = d => { i = (i + d + list.length) % list.length; z = 100; show(); };
    const zoom = d => { z = Math.min(500, Math.max(25, z + d)); const el = ov.querySelector(".px-w2-pic > *"); if (el) el.style.width = z + "%"; ov.querySelector(".px-w2-z").textContent = z + "%"; };
    const show = () => {
      const p = list[i], m = S.ph[p] || (S.ph[p] = { a: attOf(p), q: "", rot: 0 }), old = legacyImgs.includes(p);
      ov.innerHTML = `<div class="px-w2-bar"><button data-x="prev" title="Previous (←)">‹</button><span>${i + 1} / ${list.length}</span><button data-x="next" title="Next (→)">›</button><i></i>
        <button data-x="zo" title="Zoom out (-)">−</button><span class="px-w2-z">${z}%</span><button data-x="zi" title="Zoom in (+)">+</button><button data-x="fit" title="Fit to screen">Fit</button><button data-x="rot" title="Rotate">⟳</button><i></i>
        <input class="px-w2-ql" placeholder="Question, e.g. Q3a" value="${esc(m.q || "")}" title="Which question is this?">
        <select class="dropdown px-w2-mv" title="Which attempt this photo belongs to">${S.att.map((a, j) => `<option value="${a.id}" ${attOf(p) === a.id ? "selected" : ""}>Attempt ${j + 1}</option>`).join("")}</select>
        ${old ? `<span class="px-w2-old" title="This picture is stored in your earlier My Working page">from old page</span>` : `<button data-x="del" class="px-w2-rm" title="Remove this photo (it goes to _Backups, not deleted)">🗑</button>`}<button data-x="close" title="Close (Esc)">✕</button></div>
        <div class="px-w2-pic"></div>`;
      const host = ov.querySelector(".px-w2-pic"), src = ad.getResourcePath(p), rot = ((m.rot || 0) % 360 + 360) % 360;
      if (!rot) { const im = host.createEl("img"); im.src = src; im.style.width = z + "%"; }
      else { const im = new Image(); im.onload = () => { const sc = Math.min(1, 2600 / Math.max(im.naturalWidth, im.naturalHeight)), w = im.naturalWidth * sc, h = im.naturalHeight * sc, c = host.createEl("canvas"); const sw = rot % 180 ? h : w, sh = rot % 180 ? w : h; c.width = sw; c.height = sh; const g = c.getContext("2d"); g.translate(sw / 2, sh / 2); g.rotate(rot * Math.PI / 180); g.drawImage(im, -w / 2, -h / 2, w, h); c.style.width = z + "%"; }; im.src = src; }
      const on = (x, f) => { const b = ov.querySelector(`[data-x=${x}]`); if (b) b.onclick = f; };
      on("prev", () => go(-1)); on("next", () => go(1)); on("zo", () => zoom(-25)); on("zi", () => zoom(25)); on("fit", () => { z = 100; zoom(0); }); on("close", close);
      on("rot", () => { m.rot = ((m.rot || 0) + 90) % 360; save(); show(); });
      on("del", async () => { const b = ov.querySelector("[data-x=del]"); if (!b.classList.contains("is-sure")) { b.classList.add("is-sure"); b.textContent = "Remove?"; return; } const bin = "_Backups/_removed-photos"; if (!(await ad.exists("_Backups"))) await ad.mkdir("_Backups"); if (!(await ad.exists(bin))) await ad.mkdir(bin); await ad.rename(p, `${bin}/${Date.now()}-${p.split("/").pop()}`); delete S.ph[p]; await save(true); list.splice(i, 1); if (!list.length) return close(); i = i % list.length; show(); });
      ov.querySelector(".px-w2-ql").onchange = e => { m.q = e.target.value.trim(); save(); };
      ov.querySelector(".px-w2-mv").onchange = e => { m.a = e.target.value; save(); };
      host.onclick = e => { if (e.target === host) close(); };
    };
    show();
  };

  const draw = async () => {
    const A = S.att[S.cur], T = tot(A), all = await listPhotos(), mine = all.filter(p => attOf(p) === A.id);
    const bad = (A.qs || []).filter(q => q.st && q.st !== "ok" && !q.fixed).length;
    root.innerHTML = `<div class="px-w2-top"><div class="px-w2-links">${o.q ? `<a class="ot-btn px-sm" data-l="${esc(o.q)}">📄 ${o.kind === "papers" ? "Paper" : "Questions"} ◫</a>` : ""}${o.a ? `<a class="ot-btn px-sm" data-l="${esc(o.a)}">✅ Answers ◫</a>` : ""}<a class="ot-btn px-sm" data-l="${esc(o.logPage || "Mistake Log")}">🩹 Mistake log</a></div>
        <div class="px-w2-score">${T.n ? `<b>${T.g}/${T.m}</b><span>${T.pc}%</span>` : `<span>no marks yet</span>`}${bad ? `<em>${bad} to fix</em>` : ""}</div></div>
      <div class="px-w2-atts">${S.att.map((a, j) => { const t = tot(a); return `<button class="${j === S.cur ? "is-on" : ""}" data-att="${j}">${TYPES[a.type] ? TYPES[a.type][0] : ""} Attempt ${j + 1}<small>${fmtD(a.d)}${t.n ? ` · ${t.pc}%` : ""}</small></button>`; }).join("")}<button class="px-w2-newatt" title="Start a fresh attempt (keeps the old ones)">＋ New attempt</button></div>
      <div class="px-w2-meta"><span>This attempt is</span>${Object.entries(TYPES).map(([k, v]) => `<button class="ot-chip ${A.type === k ? "is-on" : ""}" data-type="${k}">${v[0]} ${v[1]}</button>`).join("")}<input type="date" class="px-w2-date" value="${new Date(A.d - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)}">${o.tick ? `<button class="ot-btn px-sm px-w2-tick" title="Ticks this attempt on the sheet or paper checklist, with the score">✓ Tick on checklist</button>` : ""}${S.att.length > 1 ? `<button class="px-w2-delatt" title="Delete this attempt's marks and notes (photos move to attempt 1)">Delete attempt</button>` : ""}</div>
      <div class="px-w2-cols">
        <section class="px-w2-card"><header><b>📸 Photos</b><small>${mine.length}${all.length !== mine.length ? ` here · ${all.length} in all` : ""}</small><i></i><div class="px-w2-vw">${[["grid", "▦"], ["big", "▭"]].map(([k, l]) => `<button class="${view === k ? "is-on" : ""}" data-view="${k}" title="${k === "grid" ? "Small tiles" : "Large, one per row"}">${l}</button>`).join("")}</div></header>
          <div class="px-w2-grid is-${view}" title="Drag photos to reorder (on a phone: press and hold, then drag)">${mine.map((p, i) => { const m = S.ph[p] || {}; return `<figure data-i="${i}"><img loading="lazy" src="${esc(ad.getResourcePath(p))}" style="transform:rotate(${m.rot || 0}deg)">${m.q ? `<figcaption>${esc(m.q)}</figcaption>` : ""}</figure>`; }).join("")}
            <label class="px-w2-add"><input type="file" accept="image/*" multiple><span>＋</span><em>${mine.length ? "Add photos" : "Add photos of your working"}</em><small>camera, library, or paste</small></label></div></section>
        <section class="px-w2-card"><header><b>📝 Marks by question</b><small>${T.n ? `${T.g}/${T.m} · ${T.pc}%` : ""}</small><i></i><button class="px-w2-addn" title="Add several question rows at once">＋ Q1 to…</button></header>
          <div class="px-w2-qs">${(A.qs || []).map((q, i) => `<div class="px-w2-q st-${q.st || ""} ${q.fixed ? "is-fixed" : ""}" data-i="${i}"><input class="px-w2-qn" value="${esc(q.q || "")}" placeholder="Q"><input class="px-w2-got" inputmode="decimal" value="${esc(q.got == null ? "" : q.got)}" placeholder="got"><span>/</span><input class="px-w2-max" inputmode="decimal" value="${esc(q.max == null ? "" : q.max)}" placeholder="out of"><div class="px-w2-st">${ST.map(s => `<button class="${q.st === s[0] ? "is-on" : ""}" data-st="${s[0]}" title="${s[2]}">${s[1]}</button>`).join("")}</div><div class="px-w2-nt"><input class="px-w2-note" value="${esc(q.note || "")}" placeholder="${q.st && q.st !== "ok" ? "What went wrong? What to learn?" : "Note"}">${q.st && q.st !== "ok" && SPEC.length ? `<select class="dropdown px-w2-topic" title="Link this mistake to a specification topic. It turns red (or yellow for partly) on the spec.">${topicOpts(q.topic)}</select>` : ""}</div><button class="px-w2-qdel" title="Remove this row">✕</button><span class="px-w2-grip" title="Drag to reorder">⋮⋮</span></div>`).join("") || `<p class="ot-muted px-w2-empty">Add a row for each question, type your marks, and flag the ones to come back to. ✗ ~ and ? go into the Mistake log.</p>${(o.pre || []).length ? `<button class="ot-btn px-sm is-main px-w2-prefill">Fill in this paper's questions and marks</button> ` : ""}`}</div>
          <button class="ot-btn px-sm px-w2-addq">＋ Add question</button>
          <header class="px-w2-h2"><b>🗒 Notes</b></header><textarea class="px-w2-notes" placeholder="Anything to remember from this attempt: slips, formulas you forgot, what to revise.">${esc(A.notes || "")}</textarea>
          ${legacyNotes && S.cur === 0 ? `<details class="px-w2-leg"><summary>Notes from your earlier page</summary><pre>${esc(legacyNotes)}</pre><button class="ot-btn px-sm px-w2-legcopy">Copy into notes</button></details>` : ""}</section>
      </div>`;
    PX.link(root);
    const $ = q => root.querySelector(q), $$ = q => root.querySelectorAll(q);
    $$("[data-att]").forEach(b => b.onclick = async () => { await flush(); S.cur = Number(b.dataset.att); save(); draw(); });
    $(".px-w2-newatt").onclick = () => { const prev = [...S.att].reverse().find(a => (a.qs || []).length) || { qs: [] }; S.att.push({ id: "a" + Date.now().toString(36), type: o.kind === "papers" ? (S.att.length >= 1 ? "timed" : "open") : "redo", d: Date.now(), qs: (prev.qs || []).map(q => ({ id: "q" + Math.random().toString(36).slice(2, 8), q: q.q, max: q.max, got: "", st: "", note: "" })), notes: "" }); S.cur = S.att.length - 1; save(); draw(); new Notice("New attempt started. Question rows copied, marks cleared."); };
    $$("[data-type]").forEach(b => b.onclick = () => { A.type = b.dataset.type; save(); draw(); });
    $(".px-w2-date").onchange = e => { const d = new Date(e.target.value + "T12:00"); if (!isNaN(d)) { A.d = d.getTime(); save(); draw(); } };
    const da = $(".px-w2-delatt"); if (da) da.onclick = () => { if (!da.classList.contains("is-sure")) { da.classList.add("is-sure"); da.textContent = "Really delete?"; return; } for (const p in S.ph) if (S.ph[p].a === A.id) S.ph[p].a = S.att[0].id === A.id ? (S.att[1] || {}).id : S.att[0].id; S.att.splice(S.cur, 1); S.cur = Math.max(0, S.cur - 1); save(); draw(); };
    const tk = $(".px-w2-tick"); if (tk) tk.onclick = async () => {
      const Tk = await PX.ticks(), sc = T.n ? `${T.g}/${T.m}` : Date.now(); let slots = o.kind === "papers" ? (A.type === "open" ? ["ob1", "ob2", "ob3"] : ["r1", "r2", "r3", "r4", "r5"]) : ["r1", "r2", "r3"];
      const slot = A.tk && slots.includes(A.tk) ? A.tk : slots.find(s => !Tk[`${o.tick}:${s}`]); if (!slot) return new Notice("Every box on the checklist is already ticked.");
      const was = await PX.tick(`${o.tick}:${slot}`, sc); A.tk = slot; save();
      if (!was) { const ob = /^ob/.test(slot), xp = o.kind === "papers" && !ob ? PX.XP.paper : PX.XP.sheet; await PX.log({ k: ob ? "openbook" : o.kind === "papers" ? "paper" : "sheet", m: o.mod, s: null, xp }); PX.toastXP(xp); }
      new Notice(`Ticked ${o.kind === "papers" ? (/^ob/.test(slot) ? "Open " : "Go ") : "Redo "}${slot.replace(/\D/g, "")}${T.n ? ` with ${sc}` : ""}`);
    };
    $$("[data-view]").forEach(b => b.onclick = () => { view = b.dataset.view; localStorage.setItem("px-w2-view", view); draw(); });
    $$(".px-w2-grid figure").forEach(f => f.onclick = () => viewer(mine.slice(), Number(f.dataset.i)));
    // ---- rearranging photos (within this attempt) and question rows
    const setPhotos = order => { const nm = order.map(i => mine[i]); let k = 0; S.order = all.map(p => attOf(p) === A.id ? nm[k++] : p); save(true); draw(); };
    const setRows = order => { A.qs = order.map(i => A.qs[i]); save(true); draw(); };
    sortable($(".px-w2-grid"), "figure", setPhotos);
    if ((A.qs || []).length > 1) sortable($(".px-w2-qs"), ".px-w2-q", setRows, ".px-w2-grip");
    const fi = $(".px-w2-add input"); fi.onchange = () => addFiles([...fi.files]);
    const row = el => A.qs[Number(el.closest(".px-w2-q").dataset.i)];
    const bind = (sel, k) => $$(sel).forEach(i => i.onchange = () => { row(i)[k] = i.value.trim(); save(); if (k !== "note" && k !== "q") { const t = tot(A); const sm = root.querySelectorAll(".px-w2-card header small")[1]; if (sm) sm.textContent = t.n ? `${t.g}/${t.m} · ${t.pc}%` : ""; const sc = $(".px-w2-score"); if (sc && t.n) sc.innerHTML = `<b>${t.g}/${t.m}</b><span>${t.pc}%</span>`; const q = row(i); if (!q.st && num(q.got) != null && num(q.max)) { q.st = num(q.got) >= num(q.max) ? "ok" : num(q.got) > 0 ? "part" : "bad"; draw(); } } });
    bind(".px-w2-qn", "q"); bind(".px-w2-got", "got"); bind(".px-w2-max", "max"); bind(".px-w2-note", "note");
    $$(".px-w2-st button").forEach(b => b.onclick = () => { const q = row(b); q.st = q.st === b.dataset.st ? "" : b.dataset.st; if (q.st === "ok") q.fixed = 0; save(); flagTopic(q); draw(); });
    $$(".px-w2-topic").forEach(s => s.onchange = () => { const q = row(s); q.topic = s.value; save(); flagTopic(q); });
    const pf = $(".px-w2-prefill"); if (pf) pf.onclick = () => { A.qs = preQs(); save(); draw(); };
    $$(".px-w2-qdel").forEach(b => b.onclick = () => { A.qs.splice(Number(b.closest(".px-w2-q").dataset.i), 1); save(); draw(); });
    const newQ = label => ({ id: "q" + Math.random().toString(36).slice(2, 8), q: label, got: "", max: "", st: "", note: "" });
    $(".px-w2-addq").onclick = () => { A.qs = A.qs || []; const last = A.qs[A.qs.length - 1], m = last && String(last.q).match(/^(\D*)(\d+)/); A.qs.push(newQ(m ? `${m[1]}${Number(m[2]) + 1}` : `Q${A.qs.length + 1}`)); save(); draw().then(() => { const all = root.querySelectorAll(".px-w2-got"); if (all.length) all[all.length - 1].focus(); }); };
    $(".px-w2-addn").onclick = () => { const b = $(".px-w2-addn"); if (b.querySelector("input")) return; b.innerHTML = `Q1 to Q<input type="number" min="1" max="40" value="5"> <u>Add</u>`; const inp = b.querySelector("input"); inp.focus(); inp.onclick = e => e.stopPropagation(); const go = () => { const n = Math.min(40, Math.max(1, Number(inp.value) || 0)); A.qs = A.qs || []; const have = new Set(A.qs.map(q => q.q)); for (let i = 1; i <= n; i++) if (!have.has("Q" + i)) A.qs.push(newQ("Q" + i)); save(); draw(); }; b.querySelector("u").onclick = e => { e.stopPropagation(); go(); }; inp.onkeydown = e => { if (e.key === "Enter") go(); }; };
    const ta = $(".px-w2-notes"); ta.oninput = () => { A.notes = ta.value; save(); };
    const lc = $(".px-w2-legcopy"); if (lc) lc.onclick = () => { A.notes = (A.notes ? A.notes + "\n\n" : "") + legacyNotes; save(); draw(); };
  };
  root.addEventListener("paste", e => { const fs = [...(e.clipboardData ? e.clipboardData.items : [])].filter(it => it.type.startsWith("image/")).map(it => it.getAsFile()).filter(Boolean); if (fs.length) { e.preventDefault(); addFiles(fs); } });
  root.addEventListener("dragover", e => e.preventDefault());
  root.addEventListener("drop", e => { const fs = [...(e.dataTransfer ? e.dataTransfer.files : [])]; if (fs.length) { e.preventDefault(); addFiles(fs); } });
  await draw();
  const iv = setInterval(() => { if (!root.isConnected) { clearInterval(iv); flush(); } }, 1500);
}
