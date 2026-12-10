// Spectroscopy trainer.  await dv.view("_Scripts/spectro")   data: _Data/spectro.json, results: _Data/spectro-results.json
const SP_RES = "_Data/spectro-results.json";
const SP_TECH = [["ms", "Mass spec"], ["ir", "IR"], ["h1", "¹H NMR"], ["c13", "¹³C NMR"], ["structure", "Structure"]];
const spEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const spSub = f => String(f).replace(/(\d+)/g, m => [...m].map(d => "₀₁₂₃₄₅₆₇₈₉"[d]).join(""));
if (typeof dv !== "undefined") {
  const ocAct = async (k, s, c) => { let a = []; try { if (await app.vault.adapter.exists("_Data/activity.json")) a = JSON.parse(await app.vault.adapter.read("_Data/activity.json")); } catch (e) {} a.push({ t: Date.now(), k, s, c }); await app.vault.adapter.write("_Data/activity.json", JSON.stringify(a.slice(-20000))); };
  const ad = app.vault.adapter;
  const S = JSON.parse(await ad.read("_Data/spectro.json"));
  const load = async () => { try { if (await ad.exists(SP_RES)) return JSON.parse(await ad.read(SP_RES)); } catch (e) {} return {}; };
  let res = await load(), lvl = localStorage.getItem("oc-sp") || "all", cur = null, hints = 0, shown = false, got = {};
  const root = dv.container.createDiv({ cls: "ot sp" });
  const stats = root.createDiv({ cls: "ot-panel sp-stats" });
  const bar = root.createDiv({ cls: "ot-row" });
  for (const [v, t] of [["all", "All levels"], ["1", "Level 1"], ["2", "Level 2"], ["3", "Level 3"]]) { const b = bar.createEl("button", { cls: "ot-chip", text: t }); b.dataset.v = v; b.onclick = () => { lvl = v; localStorage.setItem("oc-sp", v); next(); }; }
  const nb = bar.createEl("button", { cls: "ot-btn is-main", text: "New unknown ▶" }); nb.style.marginLeft = "auto"; nb.onclick = () => next();
  const card = root.createDiv({ cls: "ot-panel sp-card" });
  const drawStats = () => {
    bar.querySelectorAll(".ot-chip").forEach(b => b.toggleClass("is-on", b.dataset.v === lvl));
    const done = Object.values(res);
    stats.innerHTML = `<div class="ot-row sp-sh"><div><div class="ot-k">Hit rate by technique</div><div class="ot-muted">${done.length} of ${S.length} unknowns attempted</div></div></div><div class="sp-bars">${SP_TECH.map(([k, t]) => { const a = done.filter(r => r.got && k in r.got), h = a.filter(r => r.got[k]).length, p = a.length ? Math.round(100 * h / a.length) : null; return `<div class="sp-b"><span>${t}</span><div class="ot-bar"><i style="width:${p || 0}%;background:${p == null ? "transparent" : p >= 70 ? "#2dd4bf" : p >= 45 ? "#f5c542" : "#fb7185"}"></i></div><b>${p == null ? "–" : p + "%"}</b></div>`; }).join("")}</div>`;
  };
  const tbl = (head, rows) => `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const drawCard = () => {
    const u = cur, f = app.vault.getAbstractFileByPath(u.svg);
    const block = (t, html) => `<div class="sp-blk"><div class="ot-k">${t}</div>${html}</div>`;
    let h = `<div class="sp-h"><div><span class="ot-badge">Level ${u.level}</span> <span class="ot-muted">Unknown ${u.id.toUpperCase()}</span></div><div class="sp-f">${spSub(u.formula)}</div></div><div class="sp-grid">`;
    h += block("Mass spectrum", tbl(["m/z", "Ion"], u.ms.peaks.map(([m, l], i) => [`<b>${m}</b>`, shown || i === 0 ? spEsc(l) : "?"])) + (shown && u.ms.notes ? `<div class="ot-muted">${spEsc(u.ms.notes)}</div>` : ""));
    h += block("Infrared", tbl(["cm⁻¹", "Assignment"], u.ir.map(([w, l]) => [`<b>${w}</b>`, shown ? spEsc(l) : "?"])));
    h += block("¹H NMR", tbl(["δ / ppm", "H", "Split", "J / Hz", ...(shown ? ["Assignment"] : [])], u.h1.map(([d, n, m, j, a]) => [`<b>${d}</b>`, n, m, j == null ? "" : j, ...(shown ? [spEsc(a)] : [])])));
    h += block("¹³C NMR", tbl(["δ / ppm", ...(shown ? ["Carbon"] : [])], u.c13.map(([d, a]) => [`<b>${d}</b>`, ...(shown ? [spEsc(a)] : [])])));
    if (u.uv) h += block("UV–visible", `<div><b>λmax ${u.uv.lambda_max} nm</b>${u.uv.epsilon ? ` · ε ${u.uv.epsilon} dm³ mol⁻¹ cm⁻¹` : ""}${u.uv.solvent ? ` (${spEsc(u.uv.solvent)})` : ""}</div>${shown && u.uv.notes ? `<div class="ot-muted">${spEsc(u.uv.notes)}</div>` : ""}`);
    h += `</div>`;
    h += `<div class="sp-hints">${u.hints.slice(0, hints).map((x, i) => `<div class="sp-hint"><b>Hint ${i + 1}</b> ${spEsc(x)}</div>`).join("")}</div>`;
    if (!shown) h += `<div class="ot-row"><button class="ot-btn sp-hb" ${hints >= u.hints.length ? "disabled" : ""}>💡 Hint (${hints}/${u.hints.length})</button><button class="ot-btn is-main sp-rv">Reveal structure</button></div>`;
    else h += `<div class="sp-ans"><div class="ot-img">${f ? `<img src="${app.vault.getResourcePath(f)}">` : ""}</div><div><div class="sp-name">${spEsc(u.name)}</div><div class="ot-muted">${spEsc(u.class)}</div><p>${spEsc(u.explain)}</p></div></div>
      <div class="ot-row"><span class="ot-k">Which did you read correctly?</span>${SP_TECH.map(([k, t]) => `<button class="ot-chip ${got[k] ? "is-on" : ""}" data-k="${k}">${got[k] ? "✓ " : ""}${t}</button>`).join("")}<button class="ot-btn is-good sp-save">Save &amp; next ▶</button></div>`;
    card.innerHTML = h;
    const hb = card.querySelector(".sp-hb"); if (hb) hb.onclick = () => { hints++; drawCard(); };
    const rv = card.querySelector(".sp-rv"); if (rv) rv.onclick = () => { shown = true; drawCard(); };
    card.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { got[b.dataset.k] = !got[b.dataset.k]; drawCard(); });
    const sv = card.querySelector(".sp-save"); if (sv) sv.onclick = async () => {
      res = await load(); const g = {}; for (const [k] of SP_TECH) { if (k === "ir" && !u.ir.length) continue; g[k] = got[k] ? 1 : 0; }
      res[u.id] = { t: Date.now(), hints, got: g, level: u.level, cls: u.class, n: ((res[u.id] || {}).n || 0) + 1 };
      if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(SP_RES, JSON.stringify(res)); { const v = Object.values(g); await ocAct("spectro", v.length ? v.filter(Boolean).length / v.length : null); } next();
    };
  };
  const next = () => {
    const P = S.filter(u => lvl === "all" || String(u.level) === lvl);
    const fresh = P.filter(u => !res[u.id]), weak = P.filter(u => res[u.id] && Object.values(res[u.id].got).some(v => !v));
    const from = fresh.length ? fresh : weak.length ? weak : P;
    cur = from[Math.floor(Math.random() * from.length)]; hints = 0; shown = false; got = {};
    drawStats(); drawCard();
  };
  next();
}
