// Molecule collection.  await dv.view("_Scripts/collect")
// Every molecule you open in 3D anywhere in the vault (chapter pages, 3D Models, Daily 10, Explore) is added here automatically.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib");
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
  let lastFind = null;                                   // keeps the "just discovered" panel across redraws
  const res = p => app.vault.adapter.getResourcePath ? app.vault.adapter.getResourcePath(p) : p;

  const discover = async (inFam) => {
    const C = JSON.parse(localStorage.getItem("oc-collect") || "{}");
    const pool = mols.filter(m => !C[`07 Molecules/sdf/${m[0]}.sdf`] && m[1] && (inFam === "all" || famsOf(m).includes(inFam)));
    if (!pool.length) { lastFind = { done: true }; draw(); return; }
    lastFind = { m: pool[Math.floor(Math.random() * pool.length)], id: String(Date.now()) };
    draw();
    const box = root.querySelector(".co-3d");
    if (box) await window.ocM3.mini(box, `07 Molecules/sdf/${lastFind.m[0]}.sdf`, { style: "ball", h: 220, z: 1.1 });
    draw();                                              // opening it in 3D added it: refresh the counts (the 3D panel is kept)
  };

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
    const card = m => { const c = colOf(famsOf(m)[0]); return `<a class="co-card" style="--c:${c}" data-l="${X.esc(note[m[0]] || "")}" title="${X.esc(m[1] || m[2])}"><div class="co-img"><img src="${res(svg[m[0]] || "")}" loading="lazy"></div><span class="co-nmt">${X.esc(m[1] || m[2])}</span><span class="co-f">${X.esc(m[2] || "")}</span></a>`; };
    const findHtml = !lastFind ? `<div class="co-find is-empty"><div class="co-dice">🎲</div><div class="ex-sub">Roll the dice to meet a molecule you haven't seen yet.</div></div>`
      : lastFind.done ? `<div class="co-find is-empty"><div class="co-dice">🏆</div><div class="ex-sub">You have every molecule${fam === "all" ? "" : " in this family"}!</div></div>`
      : `<div class="co-find" data-id="${lastFind.id}"><div class="co-3d"></div><div class="co-nm"><span class="co-new-tag">NEW</span> <b>${X.esc(lastFind.m[1])}</b> <span class="ex-sub">${X.esc(lastFind.m[2])}</span><div>${lastFind.m[3].slice(0, 4).map(n => X.ch(n)).join(" ")} ${note[lastFind.m[0]] ? `<a class="ex-ch co-open" data-l="${X.esc(note[lastFind.m[0]])}">Open page →</a>` : ""}</div></div></div>`;
    root.innerHTML = `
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
            <div><b>${exGot.length}/${Object.keys(ex).length}</b><span>Explore specials</span></div>
          </div>
          <div class="ex-sub co-blurb">Every molecule you turn in 3D, anywhere in the vault, lands here automatically.${next ? ` <b>${Math.ceil(next[0] * mols.length) - got.length}</b> more to reach <i>${next[1]}</i>.` : ""}</div>
          <button class="ot-btn is-main co-new">🎲 Discover a new one${fam === "all" ? "" : ` (${X.esc(fam)})`}</button>
        </div>
        ${findHtml}
      </div>
      <div class="co-bar"><div class="ex-k">By family</div><input class="co-q" type="search" placeholder="Search your collection…" value="${X.esc(q)}"></div>
      <div class="co-fams">
        <button class="co-fam ${fam === "all" ? "is-on" : ""}" style="--c:#22d3ee" data-f="all"><b>All</b><span>${got.length}/${mols.length}</span><i style="width:${pct * 100}%"></i></button>
        ${famNames.map(f => { const o = fams[f]; return `<button class="co-fam ${fam === f ? "is-on" : ""} ${o.g === o.n ? "is-full" : ""} ${o.g ? "" : "is-zero"}" style="--c:${colOf(f)}" data-f="${X.esc(f)}"><b>${X.esc(f)}</b><span>${o.g}/${o.n}${o.g === o.n ? " ★" : ""}</span><i style="width:${o.g / o.n * 100}%"></i></button>`; }).join("")}
      </div>
      <div class="co-sect" style="--c:${fc}"><span class="co-dot"></span><b>${fam === "all" ? "Collected" : X.esc(fam)}</b><span class="ex-sub">${list.length} shown${fam !== "all" ? ` · ${fo.g} of ${fo.n} found` : ""}</span>${fam !== "all" ? `<div class="co-mini"><i style="width:${fo.g / fo.n * 100}%"></i></div>` : ""}</div>
      <div class="co-grid">
        ${list.length ? list.slice(0, showN).map(card).join("") : `<div class="co-emptyall">${ql ? "No collected molecule matches that search." : fam !== "all" ? `No ${X.esc(fam)} molecules yet. Click a ? card or 🎲 to roll one.` : `Nothing here yet. Open any molecule in 3D (try 🎲 above, a chapter page or the 3D Models tab) and it appears here.`}</div>`}
        ${fam !== "all" && !ql ? Array.from({ length: Math.min(12, fo.n - fo.g) }, () => `<button class="co-card is-q" style="--c:${fc}" title="Discover a ${X.esc(fam)} molecule"><div class="co-img"><div class="co-qm">?</div></div><span class="co-nmt">Undiscovered</span><span class="co-f">click to roll</span></button>`).join("") : ""}
      </div>
      ${list.length > showN ? `<div style="text-align:center;margin:14px"><button class="ot-btn co-more">Show more (${list.length - showN})</button></div>` : ""}`;
    if (keep) { const np = root.querySelector(".co-find"); if (np) np.replaceWith(keep); }
    root.querySelectorAll(".co-fam").forEach(b => b.onclick = () => { fam = b.dataset.f; showN = 48; draw(); });
    const more = root.querySelector(".co-more"); if (more) more.onclick = () => { showN += 96; draw(); };
    root.querySelector(".co-new").onclick = () => discover(fam);
    root.querySelectorAll(".co-card.is-q").forEach(b => b.onclick = () => { discover(fam); root.scrollIntoView({ behavior: "smooth" }); });
    const qi = root.querySelector(".co-q"); qi.oninput = () => { q = qi.value; const pos = qi.selectionStart; draw(); const n = root.querySelector(".co-q"); n.focus(); n.setSelectionRange(pos, pos); };
    X.wire(root);
  };
  draw();
}
