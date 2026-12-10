// Chapter mind maps.  await dv.view("_Scripts/mindmap", {ch: 8})
// Built from each chapter's Simple Notes: sections become branches, key terms become leaves,
// and the "Links to related chapters" list becomes the cross-links on the right.
// Click a branch or a leaf to open that section of the Simple Notes (Ctrl/Cmd-click opens a new tab).
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data(), M = D.mind;
  const root = dv.container.createDiv({ cls: "ex mm" });
  const keys = Object.keys(M).map(Number).sort((a, b) => a - b).map(String);
  let ch = String((input && input.ch) || localStorage.getItem("oc-mm-ch") || keys[0]);
  if (!M[ch]) ch = keys[0];
  const COLS = ["#60a5fa", "#34d399", "#f472b6", "#a78bfa", "#f5c542", "#fb923c", "#22d3ee", "#2dd4bf", "#f87171", "#c084fc", "#a3e635", "#fbbf24"];
  const wrap = (t, n, max = 3) => { const w = String(t).split(" "), out = []; let cur = ""; for (const x of w) { if ((cur + " " + x).trim().length > n && cur) { out.push(cur); cur = x; } else cur = (cur + " " + x).trim(); } if (cur) out.push(cur); if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/.?$/, "…"); } return out; };
  const tw = (s, px) => s.length * px;                       // rough text width
  const cut = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;

  const map = (m) => {
    const W = 1420, H = 920, cx = W / 2, cy = H / 2, B = m.branches, n = B.length;
    const defs = [`<radialGradient id="mm-bg" cx="50%" cy="50%" r="65%"><stop offset="0" stop-color="#1b2236"/><stop offset="1" stop-color="#0c0f17"/></radialGradient>`,
      `<radialGradient id="mm-core" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#155e75"/><stop offset="1" stop-color="#0b1220"/></radialGradient>`,
      `<filter id="mm-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
      `<pattern id="mm-dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#ffffff" fill-opacity=".05"/></pattern>`];
    let back = `<rect width="${W}" height="${H}" fill="url(#mm-bg)"/><rect width="${W}" height="${H}" fill="url(#mm-dots)"/>`;
    back += `<ellipse cx="${cx}" cy="${cy}" rx="330" ry="250" fill="none" stroke="#ffffff" stroke-opacity=".05" stroke-dasharray="3 7"/><ellipse cx="${cx}" cy="${cy}" rx="495" ry="378" fill="none" stroke="#ffffff" stroke-opacity=".04" stroke-dasharray="3 9"/>`;
    const groups = [];
    B.forEach((b, k) => {
      const a = -Math.PI / 2 + (k + 0.5) * 2 * Math.PI / n, c = COLS[k % COLS.length];
      const st = n > 7 ? (k % 2 ? 1.1 : 0.92) : 1, bx = cx + Math.cos(a) * 330 * st, by = cy + Math.sin(a) * 250 * st;
      const link = X.esc(m.page + "#" + b.h);
      defs.push(`<linearGradient id="mm-g${k}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}"><stop offset="0" stop-color="#22d3ee" stop-opacity=".35"/><stop offset="1" stop-color="${c}"/></linearGradient>`);
      let g = `<g class="mm-g" style="--c:${c}">`;
      const mx = cx + Math.cos(a + 0.35) * 160, my = cy + Math.sin(a + 0.35) * 125;
      g += `<path class="mm-trunk" d="M${cx},${cy} Q${mx},${my} ${bx},${by}" stroke="url(#mm-g${k})"/>`;
      const span = Math.min(0.85, 2 * Math.PI / n * 0.8), lv = b.leaves.slice(0, 3), L = lv.length;
      lv.forEach((lf, j) => {
        const la = a + (L > 1 ? (j / (L - 1) - 0.5) * span : 0), lr = j % 2 ? 1.07 : 1, lx = cx + Math.cos(la) * 495 * lr, ly = cy + Math.sin(la) * 378 * lr;
        const right = Math.cos(la) >= 0, t = cut(lf, 24), w = tw(t, 6.6) + 18;
        const rx = right ? lx : lx - w;
        g += `<path class="mm-twig" d="M${bx},${by} C${(bx + lx) / 2},${by} ${(bx + lx) / 2},${ly} ${lx},${ly}"/>`;
        g += `<g class="mm-leaf" data-l="${link}"><title>${X.esc(lf)}</title><rect x="${rx}" y="${ly - 12}" width="${w}" height="24" rx="12"/><text x="${rx + w / 2}" y="${ly + 4}" text-anchor="middle">${X.esc(t)}</text></g>`;
      });
      const lines = wrap(b.t, 18), bw = Math.max(...lines.map(l => l.length)) * 7.6 + 40, bh = lines.length * 16 + 16;
      g += `<g class="mm-b" data-l="${link}"><title>Open “${X.esc(b.h)}”</title><rect x="${bx - bw / 2}" y="${by - bh / 2}" width="${bw}" height="${bh}" rx="12"/>`
        + `<circle cx="${bx - bw / 2}" cy="${by - bh / 2}" r="10" class="mm-num"/><text x="${bx - bw / 2}" y="${by - bh / 2 + 4}" text-anchor="middle" class="mm-numt">${k + 1}</text>`
        + lines.map((l, q) => `<text x="${bx}" y="${by - bh / 2 + 21 + q * 16}" text-anchor="middle" class="mm-bt">${X.esc(l)}</text>`).join("") + `</g>`;
      groups.push(g + `</g>`);
    });
    const tl = wrap(m.title, 16, 4), r = 74 + tl.length * 5;
    const core = `<g class="mm-c" data-l="${X.esc(m.page)}"><title>Open the Simple Notes</title><circle cx="${cx}" cy="${cy}" r="${r + 12}" class="mm-halo"/><circle cx="${cx}" cy="${cy}" r="${r}" class="mm-core" filter="url(#mm-glow)"/>`
      + `<text x="${cx}" y="${cy - tl.length * 9 - 8}" text-anchor="middle" class="mm-cn">CHAPTER ${ch}</text>`
      + tl.map((l, q) => `<text x="${cx}" y="${cy - tl.length * 9 + 14 + q * 19}" text-anchor="middle" class="mm-ct">${X.esc(l)}</text>`).join("") + `</g>`;
    return `<svg viewBox="0 0 ${W} ${H}" class="mm-svg"><defs>${defs.join("")}</defs>${back}${groups.join("")}${core}</svg>`;
  };

  const draw = () => {
    localStorage.setItem("oc-mm-ch", ch);
    const m = M[ch]; if (!m) { root.textContent = "No notes for this chapter."; return; }
    const terms = m.branches.reduce((s, b) => s + b.leaves.length, 0);
    root.innerHTML = `
      <div class="mm-strip">${keys.map(k => `<button class="mm-chip ${k === ch ? "is-on" : ""}" data-c="${k}" title="${X.esc(M[k].title)}">${k}</button>`).join("")}</div>
      <div class="mm-head">
        <div class="mm-badge">${ch}</div>
        <div class="mm-ht"><div class="ex-k">Chapter ${ch} mind map</div><div class="mm-title">${X.esc(m.title)}</div>
          <div class="mm-stats"><span><b>${m.branches.length}</b> sections</span><span><b>${terms}</b> key terms</span><span><b>${m.links.length}</b> linked chapters</span></div></div>
        <div class="mm-nav"><button class="ot-btn mm-prev" title="Previous chapter">◀</button><button class="ot-btn is-main mm-open">Open notes</button><button class="ot-btn mm-next" title="Next chapter">▶</button></div>
      </div>
      <div class="mm-wrap">
        <div class="mm-map">${map(m)}<div class="mm-hint">Hover a branch to focus it · click any box to jump to that section · Ctrl-click opens a new tab</div></div>
        <div class="mm-side">
          <div class="mm-card"><div class="ex-k">Sections</div>${m.branches.map((b, k) => `<a class="mm-sec" data-l="${X.esc(m.page + "#" + b.h)}" style="--c:${COLS[k % COLS.length]}"><i>${k + 1}</i><span>${X.esc(b.t)}</span></a>`).join("")}</div>
          <div class="mm-card"><div class="ex-k">Connects to</div>${m.links.length ? m.links.map(l => `<div class="mm-link" data-c="${l.n}"><b>${l.n}</b><div><div class="mm-lt">${X.esc(l.t)}</div><div class="mm-why">${X.esc(l.why)}</div></div></div>`).join("") : `<p class="ex-sub">None listed.</p>`}</div>
        </div>
      </div>`;
    const go = c => { ch = String(c); draw(); };
    root.querySelectorAll(".mm-chip").forEach(b => b.onclick = () => go(b.dataset.c));
    root.querySelector(".mm-prev").onclick = () => go(keys[(keys.indexOf(ch) - 1 + keys.length) % keys.length]);
    root.querySelector(".mm-next").onclick = () => go(keys[(keys.indexOf(ch) + 1) % keys.length]);
    root.querySelector(".mm-open").onclick = e => X.open(m.page, e);
    root.querySelectorAll(".mm-link").forEach(d => d.onclick = () => { go(d.dataset.c); root.scrollIntoView({ behavior: "smooth" }); });
    const on = root.querySelector(".mm-chip.is-on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    // hovering a section in the side list highlights its branch on the map
    const gs = root.querySelectorAll(".mm-g");
    root.querySelectorAll(".mm-sec").forEach((s, i) => { s.onmouseenter = () => { root.classList.add("is-focus"); gs[i] && gs[i].classList.add("is-hot"); }; s.onmouseleave = () => { root.classList.remove("is-focus"); gs[i] && gs[i].classList.remove("is-hot"); }; });
    X.wire(root);
  };
  draw();
}
