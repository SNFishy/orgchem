// Derivation player.  await dv.view("_Scripts/derivplay", {mod: "EM", lec: 3})   (both optional)
// One line at a time: think of the next line, reveal it, say whether you had it. Scores feed the normal
// derivation progress (same keys as the Derivation trainers).
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, o = input || {};
  const mods = await PX.mods(), ALL = await PX.data("derivs");
  const root = dv.container.createDiv({ cls: "ot px-dp" });
  const live = mods.filter(m => ALL.some(d => d.m === m.id));
  let mod = o.mod || localStorage.getItem("px-dp-mod") || (live[0] && live[0].id), only = false, cur = null, shown = 0, marks = [], hint = false, R = await PX.results();
  if (!live.some(m => m.id === mod)) mod = live[0] && live[0].id;
  const list = () => ALL.filter(d => d.m === mod && (o.lec == null || d.l === o.lec));
  const learnt = d => PX.learnt(R["der:" + d.id]);
  if (!list().length) { root.innerHTML = `<p class="ot-muted">No derivations here yet.</p>`; return; }
  const want = localStorage.getItem("px-dp-open"); if (want) localStorage.removeItem("px-dp-open");
  cur = list().find(d => d.id === want) || list().find(d => !learnt(d)) || list()[0];

  const draw = () => {
    const L = list(), M = mods.find(m => m.id === mod), vis = L.filter(d => !only || !learnt(d)), n = cur.steps.length, done = shown >= n && marks.length >= n, had = marks.filter(x => x).length;
    const groups = {}; for (const d of vis) (groups[d.l] = groups[d.l] || []).push(d);
    root.innerHTML = `${o.mod ? "" : `<div class="px-fo-mods px-dp-mods">${live.map(m => `<button class="ot-chip ${m.id === mod ? "is-on" : ""}" data-mod="${m.id}">${m.emoji} ${m.id} <span>${ALL.filter(d => d.m === m.id && learnt(d)).length}/${ALL.filter(d => d.m === m.id).length}</span></button>`).join("")}</div>`}
      <div class="px-dp-cols ${o.lec != null ? "is-lec" : ""}"><aside class="px-w2-card"><header><b>🧩 Derivations</b><small>${L.filter(learnt).length}/${L.length} learnt</small><i></i><button class="ot-chip ${only ? "is-on" : ""} px-dp-only" title="Hide the ones you have learnt">to learn</button></header>
          <div class="px-dp-list">${Object.entries(groups).map(([l, ds]) => { const Lc = M.lectures.find(x => x.n === Number(l)); return `${o.lec != null ? "" : `<h6>${M.lp || "L"}${String(l).padStart(2, "0")} ${esc(Lc ? Lc.title : "")}</h6>`}${ds.map(d => `<button class="${d.id === cur.id ? "is-on" : ""} ${learnt(d) ? "is-ok" : ""}" data-id="${d.id}"><i>${learnt(d) ? "✓" : R["der:" + d.id] ? "•" : ""}</i>${esc(d.title)}<small>${d.steps.length}</small></button>`).join("")}`; }).join("") || `<p class="ot-muted">All learnt. 🎉</p>`}</div></aside>
        <section class="px-w2-card px-dp-main"><header><b>${esc(cur.title)}</b></header>
          ${cur.goal ? `<div class="px-dp-goal"><small>Goal</small>${esc(cur.goal)}</div>` : ""}
          <div class="px-dp-prog">${cur.steps.map((_, i) => `<i class="${i < marks.length ? (marks[i] ? "ok" : "bad") : i < shown ? "now" : ""}"></i>`).join("")}</div>
          <ol class="px-dp-steps">${cur.steps.slice(0, shown).map((s, i) => `<li class="${i < marks.length ? (marks[i] ? "ok" : "bad") : "now"}">${esc(s)}</li>`).join("")}${shown < n ? `<li class="next">${hint ? `<span class="px-dp-hint">${esc(cur.steps[shown].split(/\s+/).slice(0, 5).join(" "))} …</span>` : `<span class="px-dp-q">Line ${shown + 1} of ${n}: say or write it, then reveal.</span>`}</li>` : ""}</ol>
          ${done ? `<div class="px-dp-res ${had === n ? "ok" : ""}"><small>Result</small>${cur.result ? `<div>$$${cur.result}$$</div>` : ""}<b>${had} of ${n} lines from memory${had === n ? " · perfect" : ""}</b></div>
              <div class="ot-row"><button class="ot-btn px-dp-again">↺ Again from the top</button><button class="ot-btn is-main px-dp-next">Next derivation ›</button></div>`
            : shown > marks.length ? `<div class="ot-row px-dp-act"><button class="ot-btn is-good px-dp-had">✓ I had that line</button><button class="ot-btn is-bad px-dp-miss">✗ Missed it</button></div>`
            : `<div class="ot-row px-dp-act"><button class="ot-btn is-main px-dp-rev">👁 Reveal line ${shown + 1}</button>${hint ? "" : `<button class="ot-btn px-dp-hintb">💡 Hint</button>`}<button class="ot-btn px-dp-all" title="Just read it through">Show the whole thing</button></div>`}
          <p class="ot-muted px-dp-keys">Keys: Space reveals, Y had it, N missed it.</p></section></div>`;
    PX.renderMath(root);
    const $ = q => root.querySelector(q), on = (q, f) => { const x = $(q); if (x) x.onclick = f; };
    root.querySelectorAll("[data-mod]").forEach(b => b.onclick = () => { mod = b.dataset.mod; localStorage.setItem("px-dp-mod", mod); pick(list().find(d => !learnt(d)) || list()[0]); });
    root.querySelectorAll(".px-dp-list button").forEach(b => b.onclick = () => pick(ALL.find(d => d.id === b.dataset.id)));
    on(".px-dp-only", () => { only = !only; draw(); });
    on(".px-dp-rev", () => { shown++; hint = false; draw(); });
    on(".px-dp-hintb", () => { hint = true; draw(); });
    on(".px-dp-all", () => { shown = n; marks = cur.steps.map(() => false); marks.read = true; draw(); });
    on(".px-dp-had", () => mark(true)); on(".px-dp-miss", () => mark(false));
    on(".px-dp-again", () => pick(cur));
    on(".px-dp-next", () => { const Lz = list(), i = Lz.findIndex(d => d.id === cur.id); pick(Lz.slice(i + 1).find(d => !learnt(d)) || Lz[(i + 1) % Lz.length]); });
    const now = root.querySelector(".px-dp-steps li.now, .px-dp-steps li.next"); if (now && shown > 2 && now.scrollIntoView) now.scrollIntoView({ block: "nearest" });
  };
  const pick = d => { cur = d; shown = 0; marks = []; hint = false; draw(); };
  const mark = async ok => {
    marks.push(ok); const n = cur.steps.length;
    if (marks.length >= n) { const f = marks.filter(x => x).length / n; await PX.answer("derivs", "der:" + cur.id, f >= 0.99 ? 1 : f >= 0.6 ? 0.5 : 0, { m: cur.m, l: cur.l, q: "Derive: " + cur.title, a: cur.steps.join(" → "), tr: "derivs" }); R = await PX.results(); }
    else hint = false;
    draw();
  };
  if (!window.pxDpKeys) { window.pxDpKeys = true; document.addEventListener("keydown", e => { if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const r = document.querySelector(".px-dp"); if (!r || !r.offsetParent) return; const b = e.key === " " ? r.querySelector(".px-dp-rev") : /^y$/i.test(e.key) ? r.querySelector(".px-dp-had") : /^n$/i.test(e.key) ? r.querySelector(".px-dp-miss") : null; if (b) { e.preventDefault(); b.click(); } }); }
  draw();
}
