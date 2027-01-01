// Real OCR exam questions sorted by organic spec topic, with a tick and a score for each set.
//   await dv.view("_Scripts/topicqs")
// Data: _Data/topicqs.json (links to Physics & Maths Tutor). Progress: _Data/topicqs-results.json {set id: {t, s: percent or null}}.
// The first score for a set also logs {k: "paper", s: fraction, c: "topicq-" + id} to _Data/activity.json.
const TQ_RES = "_Data/topicqs-results.json", TQ_ACT = "_Data/activity.json";
const tqEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

if (typeof dv !== "undefined") await (async () => {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const wj = (p, x) => ad.write(p, JSON.stringify(x));
  const T = (await rj("_Data/topicqs.json", { topics: [] })).topics;
  let R = await rj(TQ_RES, {});
  const box = dv.container.createDiv({ cls: "tq" }), open = new Set();
  const groups = [["Module 4 · Core organic chemistry", T.filter(t => t.id[0] === "4")], ["Module 6 · Organic chemistry and analysis", T.filter(t => t.id[0] === "6")]];

  const row = (t, s) => { const r = R[s.id];
    return `<div class="tq-row${r ? " is-done" : ""}"><button class="tq-tick" data-id="${s.id}" aria-pressed="${!!r}" aria-label="${tqEsc(`${t.title}, ${s.t}: done`)}">${r ? "✓" : ""}</button>
      <span class="tq-name">${tqEsc(s.t)}</span>
      <span class="tq-links"><a href="${tqEsc(s.qp)}" target="_blank" rel="noopener">${s.ms ? "Questions" : "Questions + answers"}</a>${s.ms ? `<a href="${tqEsc(s.ms)}" target="_blank" rel="noopener">Mark scheme</a>` : ""}</span>
      <span class="tq-score"><input type="number" inputmode="numeric" min="0" max="100" placeholder="–" data-id="${s.id}" value="${r && r.s != null ? r.s : ""}" aria-label="${tqEsc(`${t.title}, ${s.t}: your score, percent`)}"><small>%</small></span></div>`; };
  const draw = () => {
    const all = T.flatMap(t => t.sets), done = all.filter(s => R[s.id]), sc = done.map(s => R[s.id].s).filter(v => v != null);
    box.innerHTML = `<div class="tq-sum"><span><b>${done.length}<small>/${all.length}</small></b>sets done</span><span><b>${T.filter(t => t.sets.some(s => R[s.id])).length}<small>/${T.length}</small></b>topics started</span><span><b>${sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) + "%" : "–"}</b>average</span></div>` +
      groups.map(([name, ts]) => `<h3 class="tq-mod">${tqEsc(name)}</h3>` + ts.map(t => { const d = t.sets.filter(s => R[s.id]).length, main = t.sets.filter(s => !s.old), old = t.sets.filter(s => s.old);
        return `<section class="tq-sec"><header><span><em>${t.id}</em><b>${tqEsc(t.title)}</b></span><small>${d} of ${t.sets.length} done</small></header>${main.map(s => row(t, s)).join("")}
          ${old.length ? `<details data-t="${t.id}"${open.has(t.id) ? " open" : ""}><summary>Older questions, before 2016 (${old.length})</summary>${old.map(s => row(t, s)).join("")}</details>` : ""}</section>`; }).join("")).join("") +
      `<p class="tq-note">Questions and mark schemes open on Physics &amp; Maths Tutor.</p>`;
    box.querySelectorAll("details").forEach(d => d.ontoggle = () => d.open ? open.add(d.dataset.t) : open.delete(d.dataset.t));
    box.querySelectorAll(".tq-tick").forEach(b => b.onclick = async () => {
      R = await rj(TQ_RES, {}); const id = b.dataset.id;
      if (R[id]) delete R[id]; else R[id] = { t: Date.now(), s: null };
      await wj(TQ_RES, R); draw(); const again = box.querySelector(`.tq-tick[data-id="${id}"]`); if (again) again.focus();
    });
    box.querySelectorAll(".tq-score input").forEach(i => i.onchange = async () => {
      R = await rj(TQ_RES, {}); const id = i.dataset.id, was = R[id];
      if (i.value === "") { if (was) was.s = null; }
      else {
        const v = Math.max(0, Math.min(100, Math.round(+i.value)));
        if (!was || !was.logged) { const A = await rj(TQ_ACT, []); A.push({ t: Date.now(), k: "paper", s: v / 100, c: "topicq-" + id }); await wj(TQ_ACT, A.slice(-20000)); }
        R[id] = { t: Date.now(), s: v, logged: 1 };
      }
      await wj(TQ_RES, R); draw();
    });
  };
  draw();
})();
