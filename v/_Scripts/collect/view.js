// Molecule collection.  await dv.view("_Scripts/collect")
// Earn coins by revising (trainers, question banks, flashcards, Daily 10, papers, Focus timer), then spend them on packs.
// Each pack adds molecules you don't have yet. Molecules you collected before packs existed stay in your collection.
// Collection: localStorage "oc-collect" (copied to _Data/local-state.json); packs and coins: _Data/wallet.json.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib"); await dv.view("_Scripts/coins"); try { await dv.view("_Scripts/molcard"); } catch (e) {}
  if (window.ocPersist) await window.ocPersist.sync();
  const K = window.ocCoins; let W = await K.sync();
  const X = window.ocEx, D = await X.data();
  const mols = JSON.parse(await app.vault.adapter.read("_Data/m3d-mols.json"));
  const idx = JSON.parse(await app.vault.adapter.read("_Data/molindex.json"));
  const note = Object.fromEntries(idx.map(r => [r[0], r[7]])), svg = Object.fromEntries(idx.map(r => [r[0], r[3]]));
  const ex = {}; for (const m of D.motd) ex[m.sdf] = m; for (const p of D.chiral) for (const m of p.items) ex[m.sdf] = { name: m.label, formula: m.formula };
  for (const m of D.drugs) ex[m.sdf] = m; for (const m of D.poly) ex[m.sdf] = { name: m.name + " (short chain)", formula: "" };
  const root = dv.container.createDiv({ cls: "ex co" });
  const COLS = ["#22d3ee", "#34d399", "#f472b6", "#a78bfa", "#f5c542", "#fb923c", "#60a5fa", "#2dd4bf", "#f87171", "#c084fc", "#a3e635", "#fbbf24"];
  const famsOf = m => (m[4].length ? m[4] : ["Other"]);
  const famNames = (() => { const c = {}; for (const m of mols) for (const f of famsOf(m)) c[f] = (c[f] || 0) + 1; return Object.keys(c).sort((a, b) => c[b] - c[a]); })();
  const colOf = f => f === "all" ? "#22d3ee" : COLS[famNames.indexOf(f) % COLS.length];
  const RANKS = [[0, "Curious beginner"], [0.02, "Bench apprentice"], [0.08, "Lab regular"], [0.2, "Keen collector"], [0.4, "Molecule hunter"], [0.65, "Master synthesist"], [0.9, "Grand curator"], [1, "Complete collection!"]];
  let fam = "all", showN = 48, q = "";
  let lastFind = null;                                   // best pull of the pack just opened (its 3D panel is kept across redraws)
  const res = p => app.vault.adapter.getResourcePath ? app.vault.adapter.getResourcePath(p) : p;

  const RAR = K.TIERS;
  const tierOf = m => K.rarity(m[0]);
  let opening = null;                                    // {pack, got:[mol], shown:n} while the pack overlay is open
  const buy = async (pk, inFam) => {
    const C = JSON.parse(localStorage.getItem("oc-collect") || "{}");
    const pool = mols.filter(m => !C[`07 Molecules/sdf/${m[0]}.sdf`] && m[1] && (pk.id !== "family" || famsOf(m).includes(inFam)));
    if (!pool.length) { lastFind = { done: true }; draw(); return; }
    if (W.bal < pk.cost) { flash(`You need ${pk.cost - W.bal} more coins for a ${pk.name}. Revise to earn them!`); return; }
    const pick = [], left = pool.slice();
    const take = arr => { const m = arr[Math.floor(Math.random() * arr.length)]; left.splice(left.indexOf(m), 1); pick.push(m); };
    if (pk.id === "mega") { const hi = left.filter(m => tierOf(m) >= 2); if (hi.length) take(hi); }
    while (pick.length < pk.n && left.length) take(left);
    const w = await K.spend(pk.cost, `${pk.name}${pk.id === "family" ? " (" + inFam + ")" : ""}`, { kind: pk.id, fam: pk.id === "family" ? inFam : undefined, got: pick.map(m => m[0]) });
    if (!w) { flash("Not enough coins."); return; }
    W = w;
    const t = Date.now(); for (const m of pick) C[`07 Molecules/sdf/${m[0]}.sdf`] = t;
    localStorage.setItem("oc-collect", JSON.stringify(C));
    if (window.ocPersist) window.ocPersist.sync();
    pick.sort((a, b) => tierOf(a) - tierOf(b));         // best card last, for the reveal
    opening = { pk, got: pick, shown: 0 }; lastFind = { m: pick[pick.length - 1], id: String(t) };
    draw();
  };
  const flash = msg => { const f = root.querySelector(".co-flash"); if (!f) return; f.textContent = msg; f.classList.add("is-on"); clearTimeout(f.__t); f.__t = setTimeout(() => f.classList.remove("is-on"), 3500); };
  const showFind = async () => { const box = root.querySelector(".co-3d"); if (box && lastFind && lastFind.m && !box.__on) { box.__on = 1; try { await window.ocM3.mini(box, `07 Molecules/sdf/${lastFind.m[0]}.sdf`, { style: "ball", h: 220, z: 1.1 }); } catch (e) {} } };

  const draw = () => {
    const keep = lastFind && lastFind.m ? root.querySelector(`.co-find[data-id="${lastFind.id}"]`) : null;
    const C = JSON.parse(localStorage.getItem("oc-collect") || "{}");
    const has = id => !!C[`07 Molecules/sdf/${id}.sdf`];
    const got = mols.filter(m => has(m[0])), exGot = Object.keys(ex).filter(p => C[p]);
    const fams = {}; for (const m of mols) for (const f of famsOf(m)) { const o = fams[f] = fams[f] || { n: 0, g: 0 }; o.n++; if (has(m[0])) o.g++; }
    const full = Object.values(fams).filter(o => o.g === o.n).length, started = Object.values(fams).filter(o => o.g > 0).length;
    const pct = got.length / mols.length, rank = RANKS.filter(r => pct >= r[0]).pop()[1], next = RANKS.find(r => r[0] > pct);
    const R = 50, Cc = 2 * Math.PI * R;
    const ql = q.trim().toLowerCase();
    const list = got.filter(m => (fam === "all" || famsOf(m).includes(fam)) && (!ql || (m[1] + " " + m[2]).toLowerCase().includes(ql)));
    const fc = colOf(fam), fo = fam === "all" ? { n: mols.length, g: got.length } : fams[fam];
    const rar = m => { const k = tierOf(m); return `<span class="co-rar r${k}" title="${RAR[k][0]}">${RAR[k][0]}</span>`; };
    const card = m => { const c = colOf(famsOf(m)[0]); return `<a class="co-card t${tierOf(m)}" style="--c:${c};--r:${RAR[tierOf(m)][1]}" data-id="${X.esc(m[0])}" data-l="${X.esc(note[m[0]] || "")}" title="${X.esc(m[1] || m[2])}"><div class="co-img"><img src="${res(svg[m[0]] || "")}" loading="lazy">${rar(m)}</div><span class="co-nmt">${X.esc(m[1] || m[2])}</span><span class="co-f">${X.esc(m[2] || "")}</span></a>`; };
    const bal = W.bal, cheapest = Math.min(...K.PACKS.map(p => p.cost));
    const packBtn = p => { const famOK = p.id !== "family" || fam !== "all", can = bal >= p.cost && famOK;
      return `<button class="co-pack p-${p.id} ${can ? "" : "is-off"}" data-p="${p.id}" title="${famOK ? X.esc(p.blurb) : "Pick a family below first"}"><span class="co-pk-n">${p.name}</span><span class="co-pk-b">${p.id === "family" ? (famOK ? `4 new <b>${X.esc(fam)}</b>` : "pick a family below") : X.esc(p.blurb)}</span><span class="co-pk-c">🪙 ${p.cost}</span></button>`; };
    const shop = `<div class="co-shop">
        <div class="co-wallet"><div><div class="ex-k">Coins</div><div class="co-bal">🪙 ${bal.toLocaleString()}</div></div>
          <div class="co-earned">${W.earned.toLocaleString()} earned<br>${W.spent.toLocaleString()} spent</div></div>
        ${bal < cheapest ? `<div class="co-need"><div class="co-mini"><i style="width:${Math.round(100 * bal / cheapest)}%"></i></div><span>${cheapest - bal} more coins to open a pack</span></div>` : ""}
        <div class="co-packs">${K.PACKS.map(packBtn).join("")}</div>
      </div>`;
    const reveal = !opening ? "" : `<div class="co-reveal">
        <div class="co-rv-head"><div><div class="ex-k">${X.esc(opening.pk.name)} opened</div><div class="co-rv-t">${opening.got.length} new molecule${opening.got.length === 1 ? "" : "s"} added to your collection</div></div><button class="ot-btn co-rv-x">Done</button></div>
        <div class="co-rv-body"><div class="co-rv-cards">${opening.got.map((m, i) => `<div class="co-flip t${tierOf(m)}" style="--d:${i * 0.18}s;--r:${RAR[tierOf(m)][1]}">${card(m)}</div>`).join("")}</div>
        ${lastFind && lastFind.m ? `<div class="co-find" data-id="${lastFind.id}"><div class="co-3d"></div><div class="co-nm"><span class="co-new-tag">BEST PULL</span> ${rar(lastFind.m)} <b>${X.esc(lastFind.m[1])}</b> <span class="ex-sub">${X.esc(lastFind.m[2])}</span><div>${lastFind.m[3].slice(0, 4).map(n => X.ch(n)).join(" ")} ${note[lastFind.m[0]] ? `<a class="ex-ch co-open" data-l="${X.esc(note[lastFind.m[0]])}">Open page →</a>` : ""}</div></div></div>` : ""}</div>
      </div>`;
    const done = lastFind && lastFind.done ? `<div class="co-flashbox">🏆 You already have every molecule${fam === "all" ? "" : " in this family"}. No coins were spent.</div>` : "";
    const earn = `<details class="co-earn"><summary>How to earn coins</summary><div class="co-earn-b">
        <div class="co-rules">${K.RULES.map(r => `<div><span class="co-ri">${r[0]}</span><div><b>${r[1]}</b><small>${r[2]}</small></div><span class="co-rc">+${r[3]}</span></div>`).join("")}</div>
        <div class="co-log"><div class="ex-k">Recent</div>${(W.log || []).slice(0, 8).map(l => `<div><span class="${l.n < 0 ? "neg" : "pos"}">${l.n < 0 ? "−" : "+"}${Math.abs(l.n)}</span> ${X.esc(l.why)} <small>${new Date(l.t).toLocaleDateString()}</small></div>`).join("") || `<p class="ex-sub">Nothing yet. Answer a question in any trainer to earn your first coins.</p>`}</div>
        <p class="ex-sub">Rarity is just for fun: each molecule has a fixed rarity, and every pack only gives molecules you don't have yet.</p></div></details>`;
    root.innerHTML = `
      <div class="co-flash"></div>
      <div class="co-hero">
        <div class="co-ringbox">
          <svg viewBox="0 0 120 120" class="co-ring"><defs><linearGradient id="co-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs>
            <circle cx="60" cy="60" r="${R}" class="co-bg"/><circle cx="60" cy="60" r="${R}" class="co-fg" stroke-dasharray="${Cc}" stroke-dashoffset="${Cc * (1 - Math.max(pct, 0.004))}" transform="rotate(-90 60 60)"/>
            <text x="60" y="58" text-anchor="middle" class="co-n">${got.length}</text><text x="60" y="76" text-anchor="middle" class="co-of">of ${mols.length}</text></svg>
        </div>
        <div class="co-info">
          <div class="ex-k">Your molecule collection</div>
          <div class="co-rank">${rank}</div>
          <div class="co-stats">
            <div><b>${(pct * 100).toFixed(1)}%</b><span>collected</span></div>
            <div><b>${started}/${famNames.length}</b><span>families started</span></div>
            <div><b>${full}</b><span>families complete</span></div>
            <div><b>${(W.packs || []).length}</b><span>packs opened</span></div>
          </div>
          <div class="ex-sub co-blurb">Revise to earn coins, then open packs to add molecules you haven't got yet.${next ? ` <b>${Math.ceil(next[0] * mols.length) - got.length}</b> more to reach <i>${next[1]}</i>.` : ""}</div>
        </div>
        ${shop}
      </div>
      ${done}${reveal}${earn}
      <div class="co-bar"><div class="ex-k">By family</div><input class="co-q" type="search" placeholder="Search your collection…" value="${X.esc(q)}"></div>
      <div class="co-fams">
        <button class="co-fam ${fam === "all" ? "is-on" : ""}" style="--c:#22d3ee" data-f="all"><b>All</b><span>${got.length}/${mols.length}</span><i style="width:${pct * 100}%"></i></button>
        ${famNames.map(f => { const o = fams[f]; return `<button class="co-fam ${fam === f ? "is-on" : ""} ${o.g === o.n ? "is-full" : ""} ${o.g ? "" : "is-zero"}" style="--c:${colOf(f)}" data-f="${X.esc(f)}"><b>${X.esc(f)}</b><span>${o.g}/${o.n}${o.g === o.n ? " ★" : ""}</span><i style="width:${o.g / o.n * 100}%"></i></button>`; }).join("")}
      </div>
      <div class="co-sect" style="--c:${fc}"><span class="co-dot"></span><b>${fam === "all" ? "Collected" : X.esc(fam)}</b><span class="ex-sub">${list.length} shown${fam !== "all" ? ` · ${fo.g} of ${fo.n} found` : ""}</span>${fam !== "all" ? `<div class="co-mini"><i style="width:${fo.g / fo.n * 100}%"></i></div>` : ""}</div>
      <div class="co-grid">
        ${list.length ? list.slice(0, showN).map(card).join("") : `<div class="co-emptyall">${ql ? "No collected molecule matches that search." : fam !== "all" ? `No ${X.esc(fam)} molecules yet. Open a Family pack to get some.` : `Nothing here yet. Earn coins by revising, then open your first pack above.`}</div>`}
        ${fam !== "all" && !ql ? Array.from({ length: Math.min(12, fo.n - fo.g) }, () => `<button class="co-card is-q" style="--c:${fc}" title="Open a Family pack (${X.esc(fam)})"><div class="co-img"><div class="co-qm">?</div></div><span class="co-nmt">Undiscovered</span><span class="co-f">Family pack · 🪙 ${K.PACKS[1].cost}</span></button>`).join("") : ""}
      </div>
      ${list.length > showN ? `<div style="text-align:center;margin:14px"><button class="ot-btn co-more">Show more (${list.length - showN})</button></div>` : ""}`;
    if (keep) { const np = root.querySelector(".co-find"); if (np) np.replaceWith(keep); } else showFind();
    root.querySelectorAll(".co-fam").forEach(b => b.onclick = () => { fam = b.dataset.f; showN = 48; if (lastFind && lastFind.done) lastFind = null; draw(); });
    const more = root.querySelector(".co-more"); if (more) more.onclick = () => { showN += 96; draw(); };
    root.querySelectorAll(".co-pack").forEach(b => b.onclick = () => { const p = K.PACKS.find(x => x.id === b.dataset.p); if (p.id === "family" && fam === "all") { flash("Pick a family below first, then open a Family pack."); root.querySelector(".co-fams").scrollIntoView({ behavior: "smooth", block: "center" }); return; } buy(p, fam); });
    root.querySelectorAll(".co-card.is-q").forEach(b => b.onclick = () => { buy(K.PACKS[1], fam); root.scrollIntoView({ behavior: "smooth" }); });
    const rx = root.querySelector(".co-rv-x"); if (rx) rx.onclick = () => { opening = null; lastFind = null; draw(); };
    const qi = root.querySelector(".co-q"); qi.oninput = () => { q = qi.value; const pos = qi.selectionStart; draw(); const n = root.querySelector(".co-q"); n.focus(); n.setSelectionRange(pos, pos); };
    X.wire(root);
    // tap a collected molecule -> its card (facts, 3D); Ctrl/Cmd-click still opens the note
    if (window.ocCard) root.querySelectorAll(".co-card[data-id]").forEach(a => a.onclick = e => { e.preventDefault(); e.stopPropagation(); if (e.ctrlKey || e.metaKey) { X.open(a.dataset.l, e); return; } window.ocCard.mol(a.dataset.id); });
  };
  draw();
}
