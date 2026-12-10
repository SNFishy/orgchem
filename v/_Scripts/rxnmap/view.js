// Reaction map + route finder.  await dv.view("_Scripts/rxnmap")   (data: _Data/reactions.json)
const rmEsc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
if (typeof dv !== "undefined") {
  const R = JSON.parse(await app.vault.adapter.read("_Data/reactions.json"));
  const N = Object.fromEntries(R.nodes.map(n => [n.id, n]));
  const st = JSON.parse(localStorage.getItem("oc-rm") || "{}");
  let sel = st.sel || null, aOnly = !!st.a, from = st.from || "alkene", to = st.to || "ester", path = null;
  const save = () => localStorage.setItem("oc-rm", JSON.stringify({ sel, a: aOnly, from, to }));
  const E = () => R.edges.filter(e => !aOnly || e.level === "A-level");
  const root = dv.container.createDiv({ cls: "ot rm" });
  // route finder bar
  const bar = root.createDiv({ cls: "ot-panel rm-route" });
  bar.createDiv({ cls: "ot-k", text: "Route finder" });
  const row = bar.createDiv({ cls: "ot-row" });
  const mkSel = v => { const s = row.createEl("select", { cls: "dropdown" }); for (const n of R.nodes.slice().sort((a, b) => a.label.localeCompare(b.label))) s.createEl("option", { text: n.label, value: n.id }); s.value = v; return s; };
  const sF = mkSel(from); row.createSpan({ cls: "rm-arrow", text: "→" }); const sT = mkSel(to);
  const go = row.createEl("button", { cls: "ot-btn is-main", text: "Find routes" });
  const chal = row.createEl("button", { cls: "ot-btn rm-chal", text: "🎲 Challenge me" });
  const lab = row.createEl("label", { cls: "rm-tog" }); const cb = lab.createEl("input", { attr: { type: "checkbox" } }); cb.checked = aOnly; lab.appendText(" A-level only");
  const routes = bar.createDiv({ cls: "rm-routes" });
  // map + side panel
  const wrap = root.createDiv({ cls: "rm-wrap" });
  const mapBox = wrap.createDiv({ cls: "ot-panel rm-map" });
  const side = wrap.createDiv({ cls: "ot-panel rm-side" });
  const legend = root.createDiv({ cls: "ot-row rm-legend" });
  for (const [g, c] of Object.entries(R.groups)) { const s = legend.createSpan({ cls: "rm-lg" }); s.style.setProperty("--c", c); s.setText(g.replace("-", " ")); }
  const open = l => app.workspace.openLinkText(l, "", false);

  const draw = () => {
    const edges = E();
    const hiE = new Set(), hiN = new Set();
    if (path) for (const e of path) { hiE.add(e); hiN.add(e.from); hiN.add(e.to); }
    else if (sel) for (const e of edges) if (e.from === sel || e.to === sel) { hiE.add(e); hiN.add(e.from); hiN.add(e.to); }
    const pairs = {};
    for (const e of edges) { const k = [e.from, e.to].sort().join("|"); (pairs[k] = pairs[k] || []).push(e); }
    let svg = `<svg viewBox="0 0 ${R.W} ${R.H}" class="rm-svg"><defs><marker id="rmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#f5c542"/></marker></defs>`;
    for (const k in pairs) {
      const [a, b] = k.split("|"), A = N[a], Bn = N[b];
      const on = pairs[k].some(e => hiE.has(e)), dim = (sel || path) && !on;
      const dx = Bn.x - A.x, dy = Bn.y - A.y, L = Math.hypot(dx, dy) || 1;
      const off = Math.abs(dx) < 1 ? 28 + L * 0.18 : 14, mx = (A.x + Bn.x) / 2 - dy / L * off, my = (A.y + Bn.y) / 2 + dx / L * off;
      const pe = path && pairs[k].find(e => hiE.has(e));
      const [s, t] = pe ? [N[pe.from], N[pe.to]] : [A, Bn];
      const ex = t.x - (t.x - mx) / Math.hypot(t.x - mx, t.y - my) * 26, ey = t.y - (t.y - my) / Math.hypot(t.x - mx, t.y - my) * 26;
      svg += `<path d="M${s.x},${s.y} Q${mx},${my} ${pe ? ex : t.x},${pe ? ey : t.y}" class="rm-e ${on ? "on" : ""} ${dim ? "dim" : ""}" ${pe ? 'marker-end="url(#rmA)"' : ""}><title>${rmEsc(pairs[k].map(e => `${N[e.from].label} → ${N[e.to].label}: ${e.reagents}`).join("\n"))}</title></path>`;
    }
    const cols = {}; for (const n of R.nodes) cols[n.group] = n.x;
    for (const [g, x] of Object.entries(cols)) svg += `<text x="${x}" y="22" text-anchor="middle" class="rm-g" fill="${R.groups[g]}">${rmEsc(g.replace("-", " ").toUpperCase())}</text>`;
    for (const n of R.nodes) {
      const deg = edges.filter(e => e.from === n.id || e.to === n.id).length, r = 9 + Math.min(10, deg * 0.7);
      const on = hiN.has(n.id) || n.id === sel, dim = (sel || path) && !on;
      svg += `<g class="rm-n ${n.id === sel ? "sel" : ""} ${dim ? "dim" : ""}" data-id="${n.id}" transform="translate(${n.x},${n.y})"><circle r="${r}" fill="${n.color}" fill-opacity=".22" stroke="${n.color}" stroke-width="2"/><text y="${r + 14}" text-anchor="middle">${rmEsc(n.short || n.label)}</text><title>${rmEsc(n.label)}</title></g>`;
    }
    mapBox.innerHTML = svg + "</svg>";
    mapBox.querySelectorAll(".rm-n").forEach(g => g.onclick = () => { sel = sel === g.dataset.id ? null : g.dataset.id; path = null; save(); draw(); });
    // side panel
    if (!sel) { side.innerHTML = `<div class="ot-k">How to use</div><p class="ot-muted">Click any functional group to list every reaction that makes it or uses it. Hover a link to see its reagents. Use the route finder above to plan a synthesis.</p><div class="ot-stats"><div class="ot-stat"><b>${R.nodes.length}</b><span>groups</span></div><div class="ot-stat"><b>${edges.length}</b><span>reactions</span></div><div class="ot-stat"><b>${edges.filter(e => e.mlink).length}</b><span>with mechanism</span></div></div>`; return; }
    const n = N[sel];
    const card = e => `<div class="rm-rx"><div class="rm-rx-h"><b>${rmEsc(N[e.from].label)} → ${rmEsc(N[e.to].label)}</b>${e.level === "A-level" ? '<span class="ot-badge is-teal">A-level</span>' : '<span class="ot-badge is-violet">degree</span>'}</div>
      <div class="rm-rx-n">${rmEsc(e.name || "")}</div><div><span class="ot-k">Reagents</span> ${rmEsc(e.reagents)}</div>${e.conditions ? `<div><span class="ot-k">Conditions</span> ${rmEsc(e.conditions)}</div>` : ""}
      ${e.selectivity ? `<div class="ot-muted">⚠ ${rmEsc(e.selectivity)}</div>` : ""}<div class="ot-row rm-rx-l">${e.mlink ? `<a class="ot-link" data-l="${rmEsc(e.mlink)}">⚗️ mechanism</a>` : ""}<a class="ot-link" data-l="${String(e.chapter).padStart(2, "0")} Simple Notes">📘 ch ${e.chapter} §${rmEsc(e.section || "")}</a></div></div>`;
    const ins = edges.filter(e => e.to === sel), outs = edges.filter(e => e.from === sel);
    side.innerHTML = `<div class="rm-side-h" style="--c:${n.color}">${n.svg ? `<img src="${app.vault.adapter.getResourcePath ? app.vault.adapter.getResourcePath(n.svg) : ""}">` : ""}<div><div class="rm-side-t">${rmEsc(n.label)}</div><div class="ot-muted">e.g. ${rmEsc(n.example)} · chapters ${(n.chapters || []).join(", ")}</div></div></div>
      <div class="ot-row"><button class="ot-chip is-on" data-tab="out">Uses (${outs.length})</button><button class="ot-chip" data-tab="in">Ways to make it (${ins.length})</button></div><div class="rm-list"></div>`;
    const list = side.querySelector(".rm-list");
    const show = t => { list.innerHTML = (t === "in" ? ins : outs).map(card).join("") || `<p class="ot-muted">None${aOnly ? " at A-level" : ""}.</p>`; list.querySelectorAll("[data-l]").forEach(a => a.onclick = () => open(a.dataset.l)); side.querySelectorAll("[data-tab]").forEach(b => b.toggleClass("is-on", b.dataset.tab === t)); };
    side.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => show(b.dataset.tab));
    show("out");
  };

  // k shortest routes (by steps), up to 5, max 5 steps
  const findRoutes = () => {
    const edges = E(), out = {};
    for (const e of edges) (out[e.from] = out[e.from] || []).push(e);
    const res = []; let frontier = [[from, []]];
    for (let depth = 0; depth < 5 && res.length < 6; depth++) {
      const next = [];
      for (const [node, p] of frontier) for (const e of out[node] || []) {
        if (p.some(x => x.from === e.to) || e.to === from) continue;
        const np = p.concat([e]);
        if (e.to === to) res.push(np); else next.push([e.to, np]);
      }
      frontier = next.slice(0, 4000);
      if (res.length) { if (depth > 0 || res.length >= 6) break; }
    }
    // collapse routes that differ only by reagent at one step: keep variety
    const seen = new Set(), uniq = [];
    for (const r of res) { const k = r.map(e => e.to).join(">"); if (!seen.has(k) || uniq.length < 3) { seen.add(k); uniq.push(r); } if (uniq.length >= 6) break; }
    return uniq;
  };
  const showRoutes = () => {
    from = sF.value; to = sT.value; save();
    if (from === to) { routes.innerHTML = `<p class="ot-muted">Pick two different groups.</p>`; return; }
    const rs = findRoutes();
    if (!rs.length) { routes.innerHTML = `<p class="ot-muted">No route within 5 steps${aOnly ? " using A-level reactions only" : ""}.</p>`; path = null; draw(); return; }
    routes.innerHTML = rs.map((r, i) => `<div class="rm-r ${i === 0 ? "is-on" : ""}" data-i="${i}"><div class="rm-r-h"><b>Route ${i + 1}</b><span class="ot-muted">${r.length} step${r.length === 1 ? "" : "s"}</span></div><ol>${r.map(e => `<li><b>${rmEsc(N[e.from].label)} → ${rmEsc(N[e.to].label)}</b> <span class="ot-muted">${rmEsc(e.reagents)}${e.conditions ? "; " + rmEsc(e.conditions) : ""}</span></li>`).join("")}</ol></div>`).join("");
    path = rs[0]; sel = null; draw();
    routes.querySelectorAll(".rm-r").forEach(d => d.onclick = () => { routes.querySelectorAll(".rm-r").forEach(x => x.toggleClass("is-on", x === d)); path = rs[Number(d.dataset.i)]; draw(); });
  };
  go.onclick = showRoutes;
  // challenge: a random start and target that need 2-3 steps; think of a route, then reveal
  chal.onclick = () => {
    const edges = E(), out = {}; for (const e of edges) (out[e.from] = out[e.from] || []).push(e);
    const dist = s0 => { const d = { [s0]: 0 }, q = [s0]; while (q.length) { const x = q.shift(); for (const e of out[x] || []) if (!(e.to in d)) { d[e.to] = d[x] + 1; q.push(e.to); } } return d; };
    let tries = 0, a2, b2, k;
    do { a2 = R.nodes[Math.floor(Math.random() * R.nodes.length)].id; const d = dist(a2); const c = Object.keys(d).filter(t => d[t] >= 2 && d[t] <= 3); if (c.length) { b2 = c[Math.floor(Math.random() * c.length)]; k = d[b2]; } } while (!b2 && ++tries < 50);
    if (!b2) return;
    sF.value = a2; sT.value = b2; path = null; sel = null; draw();
    routes.innerHTML = `<div class="rm-ch"><b>Challenge:</b> turn <b>${rmEsc(N[a2].label)}</b> into <b>${rmEsc(N[b2].label)}</b> in ${k} steps. Work out the reagents for each step on paper, then reveal.<div class="ot-row" style="margin-top:8px"><button class="ot-btn is-main rm-rev">Reveal routes</button></div></div>`;
    routes.querySelector(".rm-rev").onclick = showRoutes;
  };
  cb.onchange = () => { aOnly = cb.checked; save(); path ? showRoutes() : draw(); };
  draw();
}
