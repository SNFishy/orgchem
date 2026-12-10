// University multi-step synthesis problems: type your route, it is auto-marked step by step; change the mark or self-mark.  await dv.view("_Scripts/usynth")
const US_RES = "_Data/usynth-results.json";
const usEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const usMd = s => usEsc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  await dv.view("_Scripts/automark");
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const act = async (k, s, c) => { const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k, s, c }); await wj("_Data/activity.json", a.slice(-20000)); };
  const miss = async (src, q, a, c) => { const m = await rj("_Data/auto-mistakes.json", []); if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await wj("_Data/auto-mistakes.json", m.slice(-400)); };
  const D = JSON.parse(await ad.read("_Data/usynth.json"));
  const P = D.probs, TP = D.tpl;
  const img = p => { const f = p && app.vault.getAbstractFileByPath(p); return f ? app.vault.getResourcePath(f) : ""; };
  const LV = { 1: "Warm-up", 2: "Core", 3: "Exam", 4: "Hard", 5: "Challenge" };
  const TAGS = ["C–C bonds", "Protecting groups", "Stereochemistry", "Aromatic", "Condensations", "FG interconversion"];
  let res = await rj(US_RES, {});
  let lv = localStorage.getItem("oc-us-lv") || "all", tag = localStorage.getItem("oc-us-tag") || "", cur = null, hint = 0, shown = false, hist = [];
  const root = dv.container.createDiv({ cls: "ot us" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel us-bar" });
  const card = root.createDiv({ cls: "ot-panel us-card" });
  const pool = () => P.filter(x => (lv === "all" || String(x.lv) === lv) && (!tag || x.tg.includes(tag)));
  const drawStats = () => {
    const v = P.filter(x => res[x.id]);
    const by = [1, 2, 3, 4, 5].map(l => { const a = P.filter(x => x.lv === l), d = a.filter(x => res[x.id]); return `<div class="us-lvbar" title="Level ${l}: ${d.length}/${a.length} tried"><i style="width:${Math.round(100 * d.length / Math.max(1, a.length))}%"></i><span>${l}</span></div>`; }).join("");
    const good = v.filter(x => res[x.id].last === 2).length;
    stats.innerHTML = `<div class="ot-stat"><b>${v.length}<small>/${P.length}</small></b><span>problems tried</span></div><div class="ot-stat"><b>${v.length ? Math.round(100 * good / v.length) + "%" : "–"}</b><span>got it (latest)</span></div><div class="ot-stat us-lvs">${by}<span>progress by level</span></div>`;
  };
  const drawBar = () => {
    bar.innerHTML = `<div class="us-row"><span class="us-lab">Level</span>${["all", "1", "2", "3", "4", "5"].map(l => `<button class="ot-chip us-lv ${lv === l ? "is-on" : ""}" data-l="${l}">${l === "all" ? "All" : l + " · " + LV[l]}</button>`).join("")}</div>
      <div class="us-row"><span class="us-lab">Focus</span><button class="ot-chip us-tg ${!tag ? "is-on" : ""}" data-t="">Any</button>${TAGS.map(t => `<button class="ot-chip us-tg ${tag === t ? "is-on" : ""}" data-t="${t}">${t}</button>`).join("")}
      <span class="us-n">${pool().length} problems</span><button class="ot-btn us-unseen">Next unseen ▶</button><button class="ot-btn is-main us-next">Random ▶</button></div>`;
    bar.querySelectorAll(".us-lv").forEach(b => b.onclick = () => { lv = b.dataset.l; localStorage.setItem("oc-us-lv", lv); drawBar(); pick(); });
    bar.querySelectorAll(".us-tg").forEach(b => b.onclick = () => { tag = b.dataset.t; localStorage.setItem("oc-us-tag", tag); drawBar(); pick(); });
    bar.querySelector(".us-next").onclick = () => pick();
    bar.querySelector(".us-unseen").onclick = () => pick(true);
  };
  const pick = (unseen, id) => {
    let a = pool();
    if (id) cur = P.find(x => x.id === id);
    else {
      if (unseen) { const u = a.filter(x => !res[x.id]); if (u.length) a = u; }
      if (!a.length) { cur = null; draw(); return; }
      let c = a[Math.floor(Math.random() * a.length)];
      if (a.length > 1 && cur && c.id === cur.id) c = a[(a.indexOf(c) + 1) % a.length];
      if (cur) hist.push(cur.id);
      cur = c;
    }
    hint = 0; draw();
  };
  const secLink = s => { const t = TP[s.t]; return t.s ? `<a class="us-sec" data-src="${usEsc(t.src)}" data-h="${usEsc(t.s + " " + t.st)}">Book ${usEsc(t.s)} · ${usEsc(t.st)}</a>` : ""; };
  const draw = () => {
    const x = cur;
    if (!x) { card.innerHTML = `<p class="ot-muted">No problems match these filters.</p>`; return; }
    const r = res[x.id];
    const n = x.steps.length;
    const keyN = x.key.length ? [...new Set(x.key)].join(" · ") : "no new C–C bonds";
    let h = `<div class="us-head"><b>${x.id}</b><span class="us-pill lv${x.lv}">Level ${x.lv} · ${LV[x.lv]}</span>${x.tg.map(t => `<span class="us-pill">${t}</span>`).join("")}<span class="us-ch">Chapters ${x.ch.join(", ")}</span>${r ? `<span class="us-last s${r.last}">${["Missed", "Partly", "Got it"][r.last]} last time</span>` : ""}</div>
      <div class="us-q">Propose a synthesis of the <b>target</b> from <b>${usEsc(x.sn || "the starting material")}</b>. Give the reagents and conditions for every step and draw each intermediate. You may use any other reagents you need.</div>
      <div class="us-sm"><figure class="us-mol"><em>start</em><img src="${img(x.ss)}"><figcaption>${usEsc(x.sn)}<small>${x.sf}</small></figcaption></figure>
      <div class="us-arrow"><b>⟶</b><span>${hint >= 1 ? n + " steps" : "?"}</span></div>
      <figure class="us-mol is-t"><em>target</em><img src="${img(x.ts)}"><figcaption>${x.tf}${x.tc ? `<small>${usEsc(x.tc)}${x.steps.some(s => s.nt.some(t => /racemic/.test(t))) ? " as drawn; formed racemic" : ""}</small>` : ""}</figcaption></figure></div>`;
    if (hint >= 1) h += `<div class="us-hint"><b>Hint 1:</b> The model answer has <b>${n}</b> step${n > 1 ? "s" : ""}. Key bond-forming reaction${x.key.length > 1 ? "s" : ""}: ${usEsc(keyN)}.</div>`;
    if (hint >= 2) h += `<div class="us-hint"><b>Hint 2:</b> Step 1 is <b>${usEsc(TP[x.steps[0].t].n)}</b> (${usEsc(x.steps[0].r)}). ${secLink(x.steps[0])}</div>`;
    if (hint < 2) h += `<div class="ot-row us-acts"><button class="ot-btn us-h">Hint ${hint + 1}</button></div>`;
    card.innerHTML = h;
    let m = `<div class="us-ans"><div class="us-sg">${x.sg.map(p => `<p>${usMd(p)}</p>`).join("")}</div><ol class="us-steps">`;
    x.steps.forEach((s, i) => {
      const t = TP[s.t];
      m += `<li class="us-step"><div class="us-sl"><span class="us-no">${i + 1}</span><div class="us-rg"><b>${usEsc(s.r)}</b><small>${usEsc(t.n)}</small></div><figure class="us-mol sm"><img src="${img(s.p)}"><figcaption>${s.fm}</figcaption></figure></div>
        <div class="us-ex"><p><b>What happens:</b> ${usEsc(t.w)}</p><p><b>Why this step:</b> ${usEsc(t.y)}</p>${s.nt.map(n => `<p class="us-note">${usEsc(n)}</p>`).join("")}${secLink(s)}</div></li>`;
    });
    m += `</ol></div>`;
    window.ocMark.widget(card, {
      key: "oc-us-plan-" + x.id, rows: 6, levels: true,
      placeholder: "Write each step on its own line: reagents and conditions → intermediate. Name the reaction if you can (e.g. 1. NaOEt, EtOH then EtBr (malonic ester alkylation)).",
      points: x.steps.map((s, i) => ({ t: window.ocMark.synthPoint(s.r, TP[s.t].n), h: `Step ${i + 1}: <b>${usEsc(s.r)}</b> <small class="ot-muted">(${usEsc(TP[s.t].n)})</small>` })),
      model: m, extra: `<p class="us-alt">Auto-marking checks each step's reagents or the name of the reaction, not the order or the drawings. Another route is fine if every step is a reaction from the book and the regio- and stereochemistry is right: tap the steps to change the mark.</p>`,
      last: r ? `${["Missed", "Partly", "Got it"][r.last]} last time` : "",
      onSkip: () => pick(),
      onSave: async rr => {
        const v = rr.level;
        res = await rj(US_RES, {}); const q = res[x.id] = res[x.id] || { n: 0, sum: 0 }; q.n++; q.sum += v; q.last = v; q.t = Date.now(); q.got = rr.got; q.of = rr.of;
        await wj(US_RES, res); await act("usynth", v / 2, x.ch[0]);
        if (v < 2) await miss("Synthesis problem", `${x.id}: make the target from ${x.sn}`, x.steps.map((s, i) => `${i + 1}. ${s.r}`).join("; "), x.ch[0]);
        drawStats(); pick();
      },
      after: box => box.querySelectorAll(".us-sec").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.src + "#" + a.dataset.h, "", true); })
    });
    const hb = card.querySelector(".us-h"); if (hb) hb.onclick = () => { if (hint < 2) { hint++; draw(); } };
    card.querySelectorAll(":scope > .us-hint .us-sec").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.src + "#" + a.dataset.h, "", true); });
  };
  drawStats(); drawBar(); pick(true);
}
