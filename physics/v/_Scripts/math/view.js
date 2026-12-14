// Styling ships with the scripts so it can never be older than the pages.
try { const ad = app.vault.adapter, cp = "_Scripts/core/app.css", st = await ad.stat(cp), key = st ? st.mtime + ":" + st.size : ""; if (st && (window.pxCssKey !== key || !document.getElementById("px-css"))) { window.pxCssKey = key; const css = await ad.read(cp); let el = document.getElementById("px-css"); if (!el) { el = document.createElement("style"); el.id = "px-css"; document.head.appendChild(el); } el.textContent = css; } } catch (e) {}
// Renders LaTeX written as $...$ (inline) or $$...$$ (display) inside the vault's interactive blocks
// (quizzes, flashcards, trainers). Obsidian already renders maths in ordinary note text; this covers text
// that the scripts insert themselves. Loaded once per session; a watcher then renders new text as it appears.
//   Uses Obsidian's own MathJax (renderMath). Until MathJax is ready, or where it cannot load, a light
//   built-in renderer shows sub/superscripts, fractions and Greek letters so no raw "$" is ever shown.
if (typeof window !== "undefined" && !window.ocMathObs && typeof MutationObserver !== "undefined") {
  const RE = /\$\$([^$]+?)\$\$|\$([^$\n]+?)\$/g;
  const SKIP = "code, pre, textarea, input, script, style, svg, .math, mjx-container, .oc-math, .cm-line";
  const HOST = ".block-language-dataviewjs, .oc-mathhost";

  // ---------- light fallback: TeX subset -> HTML
  const G = { alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η", theta: "θ", kappa: "κ", lambda: "λ",
    mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
    circ: "°", ddagger: "‡", dagger: "†", cdot: "·", times: "×", pm: "±", mp: "∓", approx: "≈", sim: "∼", le: "≤", leq: "≤", ge: "≥", geq: "≥",
    ne: "≠", neq: "≠", to: "→", rightarrow: "→", leftarrow: "←", Rightarrow: "⇒", leftrightarrow: "↔", rightleftharpoons: "⇌", longrightarrow: "⟶",
    infty: "∞", partial: "∂", propto: "∝", degree: "°", ldots: "…", cdots: "⋯", quad: "  ", qquad: "    ", ",": " ", ";": " ", ":": " ", "!": "",
    "%": "%", "$": "$", "{": "{", "}": "}", "#": "#", "&": "&", "_": "_", hbar: "ħ", ell: "ℓ", AA: "Å", ln: "ln", log: "log", exp: "exp", sqrt: "√",
    lbrace: "{", rbrace: "}", langle: "⟨", rangle: "⟩", uparrow: "↑", downarrow: "↓", equiv: "≡", in: "∈", sum: "Σ", int: "∫", prime: "′", nabla: "∇", oint: "∮", iint: "∬", prod: "∏", ll: "≪", gg: "≫", perp: "⊥", parallel: "∥", angle: "∠", simeq: "≃", cong: "≅", mid: "|", vert: "|", lvert: "|", rvert: "|",
    Vert: "‖", "|": "‖", star: "⋆", ast: "∗", bullet: "•", oplus: "⊕", otimes: "⊗", wedge: "∧", cap: "∩", cup: "∪", subset: "⊂", forall: "∀", exists: "∃", Re: "Re", Im: "Im", dots: "…", surd: "√",
    " ": " ", therefore: "∴", mapsto: "↦", iff: "⇔", implies: "⇒", Leftrightarrow: "⇔", Leftarrow: "⇐", emptyset: "∅", lesssim: "≲", gtrsim: "≳", notin: "∉", div: "÷", imath: "ı",
    iota: "ι", upsilon: "υ", Xi: "Ξ", Upsilon: "Υ", vartheta: "ϑ", varrho: "ϱ", varsigma: "ς", aleph: "ℵ", Box: "□", triangle: "△", ni: "∋", odot: "⊙", Longleftrightarrow: "⟺", Longrightarrow: "⟹", xrightarrow: "→", hookrightarrow: "↪", "\\": " ", limits: "", nolimits: "", displaystyle: "", textstyle: "", scriptstyle: "", not: "̸" };
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lite = (tex, up = false, scr = false) => {
    let i = 0;
    const group = () => {            // read one argument: {...} or a single token
      while (tex[i] === " ") i++;
      if (tex[i] === "{") { i++; let d = 1, s = i; while (i < tex.length && d) { if (tex[i] === "{") d++; else if (tex[i] === "}") d--; i++; } return tex.slice(s, i - 1); }
      if (tex[i] === "\\") { const m = /^\\([A-Za-z]+|.)/.exec(tex.slice(i)); i += m[0].length; return m[0]; }
      return tex[i++] || "";
    };
    let out = "";
    while (i < tex.length) {
      const c = tex[i];
      if (c === "\\") {
        const m = /^\\([A-Za-z]+|.)/.exec(tex.slice(i)); i += m[0].length; const w = m[1];
        if (w === "frac" || w === "dfrac" || w === "tfrac") { const a = group(), b = group(); out += `<span class="oc-frac"><span>${lite(a)}</span><span>${lite(b)}</span></span>`; }
        else if (w === "text" || w === "textrm" || w === "textbf") { const a = group(); out += `<span class="oc-up">${w === "textbf" ? "<b>" + esc(a) + "</b>" : esc(a)}</span>`; }
        else if (["mathrm", "operatorname", "mathbf", "rm"].includes(w)) { const a = lite(group(), true); out += `<span class="oc-up">${w === "mathbf" ? "<b>" + a + "</b>" : a}</span>`; }
        else if (w === "sqrt") { let n = ""; while (tex[i] === " ") i++; if (tex[i] === "[") { const e = tex.indexOf("]", i); n = tex.slice(i + 1, e); i = e + 1; } const a = group(); out += `${n ? `<sup>${lite(n, up, true)}</sup>` : ""}√<span class="oc-sqrt">${lite(a, up)}</span>`; }
        else if (w === "binom") { const a = group(), b = group(); out += `(<span class="oc-frac oc-binom"><span>${lite(a)}</span><span>${lite(b)}</span></span>)`; }
        else if (["dot", "ddot", "widehat", "widetilde", "check", "breve"].includes(w)) { const a = lite(group(), up); out += a + ({ dot: "̇", ddot: "̈", widehat: "̂", widetilde: "̃", check: "̌", breve: "̆" }[w]); }
        else if (["boldsymbol", "bm", "mathbb"].includes(w)) out += `<b>${lite(group(), up)}</b>`;
        else if (["mathcal", "mathscr", "mathfrak", "boxed", "underline", "underbrace", "overbrace", "mathsf", "mathtt", "mbox", "hbox", "phantom", "smash"].includes(w)) { const a = group(); if (w !== "phantom") out += (w === "mbox" || w === "hbox") ? `<span class="oc-up">${esc(a)}</span>` : lite(a, up); }
        else if (w === "begin" || w === "end" || w === "tag" || w === "label") { group(); }
        else if (["bigl", "bigr", "Bigl", "Bigr", "bigg", "Bigg", "biggl", "biggr", "Biggl", "Biggr", "bigm", "middle"].includes(w)) { }
        else if (["sinh", "cosh", "tanh", "sec", "csc", "cot", "arcsin", "arccos", "arctan", "lim", "max", "min", "det", "dim", "arg", "sup", "inf", "deg", "ker", "gcd", "Tr", "tr"].includes(w)) out += `<span class="oc-up">&#8201;${w}&#8201;</span>`;
        else if (["ln", "log", "exp", "sin", "cos", "tan", "lg"].includes(w)) out += `<span class="oc-up">&#8201;${w}&#8201;</span>`;
        else if (w === "mathit" || w === "textit") out += `<i>${esc(group())}</i>`;
        else if (w === "tilde" || w === "bar" || w === "hat" || w === "vec" || w === "overline") { const a = lite(group()); out += a + ({ tilde: "̃", bar: "̄", hat: "̂", vec: "⃗", overline: "̅" }[w]); }
        else if (w === "left" || w === "right" || w === "big" || w === "Big") { if (tex[i] === ".") i++; }
        else if (w === "ce") out += lite(group());
        else if (G[w] !== undefined) out += `<span class="oc-up">${esc(G[w])}</span>`;
        else out += esc(w);
      } else if (c === "^" || c === "_") {
        i++; const a = group(); const t = c === "^" ? "sup" : "sub";
        if (c === "^" && (a === "\\circ" || a === "\\degree")) out += "°";
        else out += `<${t}>${lite(a, up, true)}</${t}>`;
      } else if (c === "{" || c === "}") { i++; }
      else if (c === "&") { out += " "; i++; }
      else if (c === "'") { out += "′"; i++; }
      else if (/[A-Za-z]/.test(c)) { let s = i; while (i < tex.length && /[A-Za-z]/.test(tex[i])) i++; out += up ? tex.slice(s, i) : `<i>${tex.slice(s, i)}</i>`; }
      else if ("=+-<>".includes(c) && !scr) { out += `&#8202;${{ "-": "−", "<": "&lt;", ">": "&gt;" }[c] || c}&#8202;`.replace(/&#8202;/g, c === "=" || !up ? " " : ""); i++; }
      else if (c === "-") { out += "−"; i++; }
      else if (c === "~") { out += " "; i++; }
      else if (c === " " && !up) { i++; }
      else { out += esc(c); i++; }
    }
    return out;
  };

  // ---------- MathJax through Obsidian, when it is available
  let OB = null;
  try { OB = (typeof require === "function") ? require("obsidian") : null; } catch (e) { OB = null; }
  let mjReady = !!(window.MathJax && window.MathJax.tex2chtml);
  const loadMJ = async () => {
    try { if (OB && OB.loadMathJax) { await OB.loadMathJax(); } } catch (e) {}
    for (let k = 0; k < 75 && !(window.MathJax && window.MathJax.tex2chtml); k++) await new Promise(r => setTimeout(r, 200));
    mjReady = !!(window.MathJax && window.MathJax.tex2chtml);
    if (mjReady) { upgrade(document); return; }
    // still not there (slow phone): keep checking quietly for ten minutes, nudging Obsidian each time
    let tries = 0; const iv = setInterval(() => { tries++; if (window.MathJax && window.MathJax.tex2chtml) { mjReady = true; clearInterval(iv); upgrade(document); return; }
      try { if (OB && OB.loadMathJax) OB.loadMathJax(); } catch (e) {} if (tries > 200) clearInterval(iv); }, 3000);
  };
  let finishT = null;
  const finish = () => { clearTimeout(finishT); finishT = setTimeout(() => { try { if (OB && OB.finishRenderMath) OB.finishRenderMath(); else { const d = window.MathJax.startup && window.MathJax.startup.document; if (d) { d.clear(); d.updateDocument(); } } } catch (e) {} }, 30); };
  const mj = (tex, display) => {
    try {
      if (OB && OB.renderMath) return OB.renderMath(tex, display);
      return window.MathJax.tex2chtml(tex, { display });
    } catch (e) { return null; }
  };
  const upgrade = root => {
    if (!mjReady || !root.querySelectorAll) return;
    let any = false;
    root.querySelectorAll(".oc-math:not(.oc-mj)").forEach(sp => {
      const n = mj(sp.dataset.tex, sp.dataset.display === "1");
      if (n) { sp.textContent = ""; sp.append(n); sp.classList.add("oc-mj"); any = true; }
    });
    if (any) finish();
  };

  const render = root => {
    if (!root || root.nodeType !== 1) return;
    const inHost = root.closest && root.closest(HOST);
    const hosts = inHost ? [root] : Array.from(root.querySelectorAll ? root.querySelectorAll(HOST) : []);
    for (const h of hosts) {
      const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.nodeValue.indexOf("$") >= 0 && !(n.parentElement && n.parentElement.closest(SKIP))) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
      for (const n of nodes) {
        const s = n.nodeValue; RE.lastIndex = 0; let m, last = 0, hit = false;
        const frag = document.createDocumentFragment();
        while ((m = RE.exec(s))) {
          const tex = (m[1] !== undefined ? m[1] : m[2]).trim();
          if (!tex) continue;
          hit = true;
          if (m.index > last) frag.append(s.slice(last, m.index));
          const sp = document.createElement("span");
          sp.className = "oc-math" + (m[1] !== undefined ? " oc-math-d" : "");
          sp.dataset.tex = tex; sp.dataset.display = m[1] !== undefined ? "1" : "0";
          sp.innerHTML = lite(tex);
          frag.append(sp);
          last = m.index + m[0].length;
        }
        if (!hit) continue;
        if (last < s.length) frag.append(s.slice(last));
        n.replaceWith(frag);
      }
      upgrade(h);
    }
  };

  if (!document.getElementById("oc-math-css")) {
    const st = document.createElement("style"); st.id = "oc-math-css";
    st.textContent = ".oc-math{white-space:nowrap}.oc-math i{font-family:'Times New Roman',Cambria,serif;font-size:1.06em}.oc-math .oc-up{font-style:normal}" +
      ".oc-math sub,.oc-math sup{font-size:.75em;line-height:0}.oc-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.9em;margin:0 .15em}" +
      ".oc-sqrt{border-top:1px solid currentColor;padding:0 .1em}.oc-binom>span:first-child{border-bottom:0!important}.oc-frac>span:first-child{border-bottom:1px solid currentColor;padding:0 .2em}.oc-math-d{display:block;text-align:center;margin:.4em 0}.oc-math mjx-container{margin:0!important}";
    document.head.append(st);
  }
  window.ocMathRender = render;
  window.ocTexLite = lite;
  window.ocMathObs = new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === "characterData") { if (m.target.parentElement) render(m.target.parentElement); continue; }
      for (const a of m.addedNodes) { if (a.nodeType === 1) render(a); else if (a.nodeType === 3 && a.parentElement) render(a.parentElement); }
    }
  });
  window.ocMathObs.observe(document.body, { childList: true, subtree: true, characterData: true });
  render(document.body);
  if (!mjReady) {
    // nudge Obsidian into loading its MathJax: render a tiny maths snippet through the normal Markdown renderer, hidden
    try { if (typeof dv !== "undefined" && dv.el) { const h = dv.el("span", "$\\,$"); h.style.display = "none"; h.classList.add("oc-mathhost-skip"); } } catch (e) {}
    loadMJ();
  }
}
