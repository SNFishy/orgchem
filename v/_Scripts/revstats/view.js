// Progress panel for the newer tools: exam countdown, spaced review, draw the mechanism, mock exams.
//   await dv.view("_Scripts/revstats")
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const box = dv.container.createDiv({ cls: "ot rs" });
  try { await dv.view("_Scripts/srs", { lib: true }); } catch (e) {}
  const [plan, act, mocks, dm, S] = await Promise.all([rj("_Data/plan.json", {}), rj("_Data/activity.json", []), rj("_Data/mocks.json", []), rj("_Data/drawmech.json", {}), rj("_Data/srs.json", {})]);
  const srs = window.ocSRS ? await window.ocSRS.summary() : null;
  const day0 = new Date(); day0.setHours(0, 0, 0, 0);
  const left = plan.exam ? Math.round((new Date(plan.exam + "T00:00:00") - day0) / 864e5) : null;
  const since = Date.now() - 30 * 864e5;
  const sa = act.filter(a => a.k === "srs" && a.t >= since), ret = sa.length ? Math.round(100 * sa.filter(a => a.s >= 0.5).length / sa.length) : null;
  const da = act.filter(a => a.k === "drawmech"), dmv = Object.values(dm), dacc = da.length ? Math.round(100 * da.reduce((s, a) => s + (a.s || 0), 0) / da.length) : null;
  const last = mocks[mocks.length - 1], best = mocks.length ? Math.max(...mocks.map(m => Math.round(100 * m.got / m.of))) : null;
  const pct = m => Math.round(100 * m.got / m.of);
  // 14-day strip of review activity
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(day0); d.setDate(d.getDate() - 13 + i); const a = d.getTime(), b = a + 864e5; return { d, n: act.filter(x => x.t >= a && x.t < b && ["srs", "drawmech", "mock"].includes(x.k)).length }; });
  const mx = Math.max(1, ...days.map(d => d.n));
  const tile = (l, i, title, big, sub, extra) => `<a class="rs-t" data-l="${l}"><div class="rs-h"><span class="rs-i">${i}</span><span class="rs-tt">${title}</span><span class="rs-go">›</span></div><div class="rs-big">${big}</div><div class="rs-sub">${sub}</div>${extra || ""}</a>`;
  box.innerHTML = `<div class="rs-grid">
    ${tile("Study Plan", "⏳", "Exam countdown", left == null ? "–" : left < 0 ? "Done" : `${left}<small> days</small>`, left == null ? "Set your exam date on Home or in Study Plan" : new Date(plan.exam).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }))}
    ${tile("Spaced Review", "🔁", "Spaced review", srs ? `${srs.learned}<small> cards</small>` : "–", srs ? `${srs.due} due · ${srs.mature} long-term${ret != null ? ` · ${ret}% recalled (30 days)` : ""}` : "", srs ? `<div class="rs-split">${Object.entries(srs.by).map(([k, b]) => `<span><b>${b.learned}</b>/${b.total} ${window.ocSRS.DECKS[k][0].toLowerCase()}</span>`).join("")}</div>` : "")}
    ${tile("Draw the Mechanism", "✍️", "Draw the mechanism", `${dmv.length}<small> steps</small>`, `${dmv.filter(r => r.best >= 1).length} perfect${dacc != null ? ` · ${dacc}% average` : ""} · of 1,197 steps`, `<div class="rs-pb"><i style="width:${(100 * dmv.length / 1197).toFixed(1)}%"></i></div>`)}
    ${tile("Mock Exams", "⏱️", "Mock exams", mocks.length ? `${last.grade}<small> last (${pct(last)}%)</small>` : "–", mocks.length ? `${mocks.length} taken · best ${best}% · ${Math.round(mocks.reduce((s, m) => s + (m.used || m.min), 0))} min timed` : "No mocks yet: try a 15 minute one", mocks.length > 1 ? `<div class="rs-spark">${mocks.slice(-10).map(m => `<i style="height:${Math.max(6, pct(m))}%" title="${pct(m)}%"></i>`).join("")}</div>` : "")}
  </div>
  <div class="rs-strip"><span class="ot-muted">Reviews, drawings and mocks · last 14 days</span><div>${days.map(d => `<i title="${d.d.toLocaleDateString()} · ${d.n}" style="opacity:${d.n ? 0.25 + 0.75 * d.n / mx : 1}" class="${d.n ? "is-on" : ""}"></i>`).join("")}</div></div>`;
  box.querySelectorAll("[data-l]").forEach(a => a.onclick = e => { e.preventDefault(); app.workspace.openLinkText(a.dataset.l, "", false); });
}
