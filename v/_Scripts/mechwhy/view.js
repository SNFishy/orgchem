// Mechanism "why" questions (five levels): type an answer, it is auto-marked against the mark scheme; change the mark or self-mark.  await dv.view("_Scripts/mechwhy")
const MW_RES = "_Data/mechwhy-results.json";
const mwEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mwMd = s => mwEsc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
if (typeof dv !== "undefined") {
  if (!window.ocEmojiObs) { try { await dv.view("_Scripts/icons"); } catch (e) {} }
  await dv.view("_Scripts/automark");
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = async (p, o) => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(p, JSON.stringify(o)); };
  const act = async (k, s, c) => { const a = await rj("_Data/activity.json", []); a.push({ t: Date.now(), k, s, c }); await wj("_Data/activity.json", a.slice(-20000)); };
  const miss = async (src, q, a, c) => { const m = await rj("_Data/auto-mistakes.json", []); if (!m.some(x => x.q === q)) m.push({ t: Date.now(), src, q, a, c }); await wj("_Data/auto-mistakes.json", m.slice(-400)); };
  const D = JSON.parse(await ad.read("_Data/mechwhy.json"));
  const Q = D.qs, SECS = D.secs;
  const LV = { 1: "Warm-up", 2: "Core", 3: "Exam", 4: "Hard", 5: "Challenge" };
  const LVD = { 1: "one key idea", 2: "one mechanism, explained", 3: "a typical exam question", 4: "two ideas combined", 5: "several ideas from different chapters" };
  const CHS = [...new Set(Q.map(x => x.ch))].sort((a, b) => a - b);
  let res = await rj(MW_RES, {});
  let lv = localStorage.getItem("oc-mw-lv") || "all", ch = localStorage.getItem("oc-mw-ch") || "all", cur = null;
  const root = dv.container.createDiv({ cls: "ot us mw" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const bar = root.createDiv({ cls: "ot-panel us-bar" });
  const card = root.createDiv({ cls: "ot-panel us-card" });
  const pool = () => Q.filter(x => (lv === "all" || String(x.lv) === lv) && (ch === "all" || String(x.ch) === ch));
  const drawStats = () => {
    const v = Q.filter(x => res[x.id]);
    const by = [1, 2, 3, 4, 5].map(l => { const a = Q.filter(x => x.lv === l), d = a.filter(x => res[x.id]); return `<div class="us-lvbar" title="Level ${l}: ${d.length}/${a.length} tried"><i style="width:${Math.round(100 * d.length / Math.max(1, a.length))}%"></i><span>${l}</span></div>`; }).join("");
    const pts = v.reduce((s, x) => s + res[x.id].got, 0), tot = v.reduce((s, x) => s + res[x.id].of, 0);
    stats.innerHTML = `<div class="ot-stat"><b>${v.length}<small>/${Q.length}</small></b><span>questions tried</span></div><div class="ot-stat"><b>${tot ? Math.round(100 * pts / tot) + "%" : "–"}</b><span>marking points (latest)</span></div><div class="ot-stat us-lvs">${by}<span>progress by level</span></div>`;
  };
  const drawBar = () => {
    bar.innerHTML = `<div class="us-row"><span class="us-lab">Level</span>${["all", "1", "2", "3", "4", "5"].map(l => `<button class="ot-chip us-lv ${lv === l ? "is-on" : ""}" data-l="${l}" title="${l === "all" ? "" : LVD[l]}">${l === "all" ? "All" : l + " · " + LV[l]}</button>`).join("")}</div>
      <div class="us-row"><span class="us-lab">Chapter</span><select class="dropdown mw-ch"><option value="all">All chapters</option>${CHS.map(c => `<option value="${c}" ${String(c) === ch ? "selected" : ""}>Chapter ${c}</option>`).join("")}</select>
      <span class="us-n">${pool().length} questions</span><button class="ot-btn us-unseen">Next unseen ▶</button><button class="ot-btn is-main us-next">Random ▶</button></div>
      ${lv !== "all" ? `<div class="sp-lvd">Level ${lv}: ${LVD[lv]}</div>` : ""}`;
    bar.querySelectorAll(".us-lv").forEach(b => b.onclick = () => { lv = b.dataset.l; localStorage.setItem("oc-mw-lv", lv); drawBar(); pick(true); });
    bar.querySelector(".mw-ch").onchange = e => { ch = e.target.value; localStorage.setItem("oc-mw-ch", ch); drawBar(); pick(true); };
    bar.querySelector(".us-next").onclick = () => pick();
    bar.querySelector(".us-unseen").onclick = () => pick(true);
  };
  const pick = unseen => {
    let a = pool();
    if (unseen) { const u = a.filter(x => !res[x.id]); if (u.length) a = u; }
    if (!a.length) { cur = null; draw(); return; }
    let c = a[Math.floor(Math.random() * a.length)];
    if (a.length > 1 && cur && c.id === cur.id) c = a[(a.indexOf(c) + 1) % a.length];
    cur = c; draw();
  };
  const record = async (x, r) => {
    res = await rj(MW_RES, {}); const of = x.p.length, got = Math.min(of, r.got);
    const prev = res[x.id] || { n: 0 };
    res[x.id] = { n: prev.n + 1, got, of, t: Date.now(), auto: r.auto, mode: r.mode };
    await wj(MW_RES, res); await act("mechwhy", got / of, x.ch);
    if (got < of) await miss("Mechanism why question", `${x.id}: ${x.q}`, x.p.filter((_, i) => !r.ticks[i]).join("; "), x.ch);
    drawStats();
  };
  const draw = () => {
    const x = cur;
    if (!x) { card.innerHTML = `<p class="ot-muted">No questions for this level and chapter.</p>`; return; }
    const r = res[x.id], sec = SECS[x.s];
    card.innerHTML = `<div class="us-head"><b>${x.id}</b><span class="us-pill lv${x.lv}">Level ${x.lv} · ${LV[x.lv]}</span><span class="us-pill">Chapter ${x.ch}</span>${r ? `<span class="us-last ${r.got === r.of ? "s2" : r.got * 2 >= r.of ? "s1" : "s0"}">${r.got}/${r.of} last time</span>` : ""}</div>
      <div class="us-q mw-q">${mwMd(x.q)}</div>`;
    const link = `<div class="sp-secs"><span>Read in the book:</span><a class="us-sec" data-src="${mwEsc(sec[1])}" data-h="${mwEsc(x.s + " " + sec[0])}">${mwEsc(x.s)} · ${mwEsc(sec[0])}</a></div>`;
    window.ocMark.widget(card, {
      key: "oc-mw-w-" + x.id, q: x.q, points: x.p.map(t => ({ t })), rows: 6,
      placeholder: "Explain in full sentences. Name the intermediate, say what stabilises or destabilises it, and say why that decides the outcome.",
      hint: `Everything you need is in <b>${mwEsc(x.s)} ${mwEsc(sec[0])}</b>.`,
      model: `<div class="mw-model">${mwMd(x.a)}</div>`, extra: link,
      onSave: async rr => { await record(x, rr); pick(true); }, onSkip: () => pick(),
      after: box => box.querySelectorAll(".us-sec").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.src + "#" + a.dataset.h, "", true); })
    });
  };
  drawStats(); drawBar(); pick(true);
}
