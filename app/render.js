// OrgChem web: renders the vault's notes the way Obsidian's reading view does (callouts, wikilinks, embeds,
// maths, tags) and runs their DataviewJS blocks.
(function () {
  "use strict";
  const V = window.OCVault;
  const md = window.markdownit({ html: true, breaks: true, linkify: false, typographer: false });
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ---------- maths
  const texDone = new Map(); // the same formula comes up again and again: draw it once
  const katexStr = (tex, display) => {
    const key = (display ? "D" : "I") + tex; let h = texDone.get(key);
    if (h === undefined) { try { h = window.katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: "ignore", output: "html" }); } catch (e) { h = esc(tex); } if (texDone.size > 6000) texDone.clear(); texDone.set(key, h); }
    return h;
  };
  md.block.ruler.before("fence", "math_block", (state, start, end, silent) => {
    const pos = state.bMarks[start] + state.tShift[start], max = state.eMarks[start];
    if (state.src.slice(pos, pos + 2) !== "$$") return false;
    let first = state.src.slice(pos + 2, max), last = start, found = false, body = [];
    if (first.trim().endsWith("$$") && first.trim().length > 2) { body.push(first.trim().slice(0, -2)); found = true; }
    else {
      body.push(first);
      for (let l = start + 1; l < end; l++) {
        const s = state.src.slice(state.bMarks[l] + state.tShift[l], state.eMarks[l]);
        if (s.trim().endsWith("$$")) { body.push(s.trim().slice(0, -2)); last = l; found = true; break; }
        body.push(s);
      }
    }
    if (!found) return false;
    if (silent) return true;
    state.line = last + 1;
    const t = state.push("math_block", "div", 0); t.content = body.join("\n"); t.map = [start, state.line];
    return true;
  });
  md.renderer.rules.math_block = (tokens, i) => `<div class="math math-block">${katexStr(tokens[i].content, true)}</div>\n`;
  md.inline.ruler.after("escape", "math_inline", (state, silent) => {
    const s = state.src, p = state.pos;
    if (s[p] !== "$") return false;
    if (s[p + 1] === "$") { // inline $$..$$
      const e = s.indexOf("$$", p + 2); if (e < 0) return false;
      if (!silent) { const t = state.push("math_inline_d", "", 0); t.content = s.slice(p + 2, e); }
      state.pos = e + 2; return true;
    }
    if (/\s/.test(s[p + 1] || " ")) return false;
    let e = p + 1;
    while (true) { e = s.indexOf("$", e); if (e < 0) return false; if (s[e - 1] === "\\") { e++; continue; } break; }
    if (/\s/.test(s[e - 1]) || /\d/.test(s[e + 1] || "")) return false;
    const tex = s.slice(p + 1, e); if (tex.includes("\n\n")) return false;
    if (!silent) { const t = state.push("math_inline", "", 0); t.content = tex; }
    state.pos = e + 1; return true;
  });
  md.renderer.rules.math_inline = (t, i) => `<span class="math math-inline">${katexStr(t[i].content, false)}</span>`;
  md.renderer.rules.math_inline_d = (t, i) => `<span class="math math-block">${katexStr(t[i].content, true)}</span>`;

  // ---------- wikilinks and embeds
  md.inline.ruler.before("link", "wikilink", (state, silent) => {
    const s = state.src, p = state.pos;
    const embed = s[p] === "!";
    const o = embed ? p + 1 : p;
    if (s[o] !== "[" || s[o + 1] !== "[") return false;
    const e = s.indexOf("]]", o + 2); if (e < 0) return false;
    const inner = s.slice(o + 2, e); if (inner.includes("\n") || inner.includes("[[")) return false;
    if (!silent) {
      const t = state.push(embed ? "wikiembed" : "wikilink", "", 0);
      let bar = -1; for (let i = 0; i < inner.length; i++) if (inner[i] === "|" ) { bar = i; break; }
      let target = bar >= 0 ? inner.slice(0, bar) : inner, alias = bar >= 0 ? inner.slice(bar + 1) : null;
      if (target.endsWith("\\")) target = target.slice(0, -1);
      t.meta = { target: target.trim(), alias };
    }
    state.pos = e + 2; return true;
  });
  const curSrc = { path: "" };
  const imgExt = /\.(svg|webp|png|jpe?g|gif|avif|bmp)$/i;
  md.renderer.rules.wikilink = (tokens, i) => {
    const { target, alias } = tokens[i].meta;
    const [file, ...hs] = target.split("#"); const head = hs.join("#");
    const resolved = file ? V.resolve(file, curSrc.path) : curSrc.path;
    let label = alias;
    if (label == null) label = head ? (file ? file.split("/").pop() + " > " : "") + head.replace(/^\^/, "") : file.split("/").pop().replace(/\.md$/, "");
    const cls = "internal-link" + (resolved ? "" : " is-unresolved");
    const href = target;
    const inner = md.renderInline(label);
    if (resolved && !resolved.endsWith(".md")) return `<a class="${cls} oc-filelink" data-href="${esc(href)}" href="${esc(V.url(resolved))}" target="_blank" rel="noopener">${inner}</a>`;
    return `<a class="${cls}" data-href="${esc(href)}" href="#/${esc(encodeURI(href))}">${inner}</a>`;
  };
  md.renderer.rules.wikiembed = (tokens, i) => {
    const { target, alias } = tokens[i].meta;
    const file = target.split("#")[0];
    const p = V.resolve(file, curSrc.path);
    if (imgExt.test(file)) {
      let w = "", h = "";
      if (alias && /^\d+(x\d+)?$/.test(alias.trim())) { const m = alias.trim().split("x"); w = m[0]; h = m[1] || ""; }
      const alt = alias && !/^\d+(x\d+)?$/.test(alias.trim()) ? alias : file.split("/").pop();
      if (!p) return `<span class="internal-embed oc-missing-embed" data-src="${esc(file)}"></span>`;
      return `<span class="internal-embed media-embed image-embed is-loaded" src="${esc(file)}" alt="${esc(alt)}"><img src="${esc(V.resUrl(p))}" alt="${esc(alt)}" loading="lazy" decoding="async"${w ? ` width="${esc(w)}"` : ""}${h ? ` height="${esc(h)}"` : ""}></span>`;
    }
    if (p && p.endsWith(".md")) return `<div class="internal-embed markdown-embed inline-embed is-loaded" data-embed="${esc(p)}" data-head="${esc(target.split("#").slice(1).join("#"))}"></div>`;
    return `<a class="internal-link${p ? "" : " is-unresolved"}" data-href="${esc(target)}" href="#/${esc(encodeURI(target))}">${esc(alias || file)}</a>`;
  };

  // ---------- tags
  md.inline.ruler.after("wikilink", "ob_tag", (state, silent) => {
    const s = state.src, p = state.pos;
    if (s[p] !== "#") return false;
    if (p > 0 && !/\s/.test(s[p - 1])) return false;
    const m = /^#([A-Za-z_][\w/-]*)/.exec(s.slice(p)); if (!m) return false;
    if (!silent) { const t = state.push("ob_tag", "", 0); t.content = m[1]; }
    state.pos = p + m[0].length; return true;
  });
  md.renderer.rules.ob_tag = (t, i) => `<a href="#${esc(t[i].content)}" class="tag" target="_blank" rel="noopener">#${esc(t[i].content)}</a>`;

  // ---------- fences: dataviewjs blocks become slots that run after the page is on screen
  const defaultFence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, i, opts, env, self) => {
    const t = tokens[i], lang = (t.info || "").trim().split(/\s+/)[0];
    if (lang === "dataviewjs" && env && env.dv) { env.dv.push(t.content); return `<div class="block-language-dataviewjs node-insert-event" data-dv="${env.dv.length - 1}"></div>\n`; }
    if (lang === "dataview") return `<div class="block-language-dataview"></div>`;
    return defaultFence(tokens, i, opts, env, self);
  };
  // headings get Obsidian's data-heading
  md.renderer.rules.heading_open = (tokens, i, opts, env, self) => {
    const inline = tokens[i + 1]; const text = inline && inline.content ? inline.content.replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2") : "";
    tokens[i].attrSet("data-heading", text);
    return self.renderToken(tokens, i, opts);
  };
  md.renderer.rules.table_open = () => `<div class="table-wrapper"><table>`;
  md.renderer.rules.table_close = () => `</table></div>`;

  // ---------- callouts
  const ICONS = {
    note: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z", info: "M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
    tip: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4",
    warning: "m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3ZM12 9v4M12 17h.01",
    question: "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
    check: "M20 6 9 17l-5-5", list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  };
  const ALIAS = { summary: "info", abstract: "info", tldr: "info", hint: "tip", important: "tip", caution: "warning", attention: "warning", help: "question", faq: "question", success: "check", done: "check", todo: "check", mistake: "warning", why: "question", steps: "list", worked: "check", about: "info" };
  const icon = type => { const d = ICONS[type] || ICONS[ALIAS[type]] || ICONS.note; return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon"><path d="${d}"/></svg>`; };
  const FOLD = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>`;
  const calloutify = root => {
    const bqs = Array.from(root.querySelectorAll("blockquote")).reverse();
    for (const bq of bqs) {
      const p = bq.firstElementChild;
      if (!p || p.tagName !== "P") continue;
      const first = p.firstChild;
      if (!first || first.nodeType !== 3) continue;
      const m = /^\s*\[!([\w-]+)(?:\|([^\]\n]*))?\]([+-]?)[ \t]*/.exec(first.nodeValue);
      if (!m) continue;
      const type = m[1].toLowerCase(), meta = m[2] || "", fold = m[3];
      first.nodeValue = first.nodeValue.slice(m[0].length);
      // title = everything up to the first line break
      const titleNodes = [];
      let n = p.firstChild;
      while (n && !(n.nodeName === "BR")) { const nx = n.nextSibling; titleNodes.push(n); n = nx; }
      if (n && n.nodeName === "BR") { const nx = n.nextSibling; n.remove(); if (nx && nx.nodeType === 3) nx.nodeValue = nx.nodeValue.replace(/^\n/, ""); }
      const co = document.createElement("div");
      co.className = "callout" + (fold ? " is-collapsible" : "") + (fold === "-" ? " is-collapsed" : "");
      co.setAttribute("data-callout", type); co.setAttribute("data-callout-fold", fold); co.setAttribute("data-callout-metadata", meta);
      const title = document.createElement("div"); title.className = "callout-title";
      title.innerHTML = `<div class="callout-icon">${icon(type)}</div>`;
      const ti = document.createElement("div"); ti.className = "callout-title-inner";
      const hasTitle = titleNodes.some(x => (x.textContent || "").trim() || x.nodeType === 1);
      if (hasTitle) for (const x of titleNodes) ti.append(x); else { for (const x of titleNodes) x.remove(); ti.textContent = type.charAt(0).toUpperCase() + type.slice(1).replace(/-/g, " "); }
      title.append(ti);
      if (fold) { const f = document.createElement("div"); f.className = "callout-fold" + (fold === "-" ? " is-collapsed" : ""); f.innerHTML = FOLD; title.append(f); }
      const content = document.createElement("div"); content.className = "callout-content";
      if (fold === "-") content.style.display = "none";
      if (!p.textContent.trim() && !p.querySelector("img,span,a,svg")) p.remove();
      while (bq.firstChild) content.append(bq.firstChild);
      co.append(title);
      if (content.childNodes.length && content.textContent.trim() !== "" || content.querySelector("img,.block-language-dataviewjs,table")) co.append(content);
      else co.append(content);
      bq.replaceWith(co);
    }
  };
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest(".callout.is-collapsible > .callout-title");
    if (!t || e.target.closest("a")) return;
    const co = t.parentElement, c = co.querySelector(":scope > .callout-content"), f = t.querySelector(".callout-fold");
    const closed = co.classList.toggle("is-collapsed"); if (f) f.classList.toggle("is-collapsed", closed);
    if (c) c.style.display = closed ? "none" : "";
  });

  // ---------- page rendering
  const BLOCK = { P: "el-p", H1: "el-h1", H2: "el-h2", H3: "el-h3", H4: "el-h4", H5: "el-h5", H6: "el-h6", UL: "el-ul", OL: "el-ol", TABLE: "el-table", PRE: "el-pre", HR: "el-hr", DIV: "el-div", BLOCKQUOTE: "el-blockquote" };
  const stripFM = t => { if (!t.startsWith("---\n")) return t; const e = t.indexOf("\n---", 4); if (e < 0) return t; return t.slice(t.indexOf("\n", e + 4) + 1); };
  // Obsidian lets a wikilink's | sit unescaped inside a table row
  const fixTablePipes = t => t.replace(/^(\s*\|.*)$/gm, line => line.replace(/\[\[[^\]]*\]\]/g, m => m.replace(/(^|[^\\])\|/g, "$1\\|")));
  const toFragment = (text, path, env) => {
    curSrc.path = path;
    if (text.includes("|")) text = fixTablePipes(text);
    const html = md.render(text, env);
    const tpl = document.createElement("template"); tpl.innerHTML = html;
    calloutify(tpl.content);
    return tpl.content;
  };
  // pages already turned into HTML, so going back to one is quick
  const drawn = new Map();
  const pageFragment = (text, path, env) => {
    let d = drawn.get(path);
    if (!d || d.text !== text || d.v !== V.version) {
      const e = { dv: [] }, frag = toFragment(stripFM(text), path, e);
      drawn.delete(path); drawn.set(path, d = { text, v: V.version, frag, dv: e.dv });
      if (drawn.size > 12) drawn.delete(drawn.keys().next().value);
    }
    env.dv = d.dv;
    return document.importNode(d.frag, true);
  };
  const wrapBlocks = (frag, into) => {
    for (const node of Array.from(frag.childNodes)) {
      if (node.nodeType === 3 && !node.nodeValue.trim()) continue;
      const w = document.createElement("div");
      const tag = node.nodeType === 1 ? node.tagName : "P";
      w.className = (node.nodeType === 1 && node.classList.contains("table-wrapper")) ? "el-table" : (node.nodeType === 1 && node.classList.contains("callout")) ? "el-div" : (node.nodeType === 1 && node.classList.contains("block-language-dataviewjs")) ? "el-pre" : (BLOCK[tag] || "el-div");
      w.append(node); into.append(w);
    }
  };
  const fixImages = root => {
    for (const s of root.querySelectorAll(".oc-missing-embed")) {
      const inScan = s.closest('.callout[data-callout="scan"]');
      s.className = "oc-missing-embed";
      s.textContent = inScan ? "The photographed book page isn't included on the public website. The typed table on this page has the data." : "";
      if (!inScan) s.remove();
    }
  };

  // Dataview-style component: cleanup when you leave the page
  class Component {
    constructor() { this._c = []; this._ch = []; this.loaded = true; }
    register(fn) { this._c.push(fn); }
    registerEvent(ref) { this._c.push(() => { try { ref && ref.e && ref.e.offref(ref); } catch (e) {} }); }
    registerDomEvent(el, t, fn, o) { el.addEventListener(t, fn, o); this._c.push(() => el.removeEventListener(t, fn, o)); }
    registerInterval(id) { this._c.push(() => clearInterval(id)); return id; }
    addChild(c) { this._ch.push(c); return c; }
    removeChild(c) { this._ch = this._ch.filter(x => x !== c); try { c.unload(); } catch (e) {} }
    load() {} onload() {}
    unload() { this.loaded = false; for (const c of this._ch) { try { c.unload(); } catch (e) {} } for (const f of this._c.splice(0)) { try { f(); } catch (e) { console.warn(e); } } }
  }

  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const viewCache = new Map(), cssDone = new Set();
  const loadView = async name => {
    name = name.replace(/^\/+/, "").replace(/\/$/, "");
    if (viewCache.has(name)) return viewCache.get(name);
    const pr = (async () => {
      let jsPath = V.exists(name + "/view.js") ? name + "/view.js" : V.exists(name + ".js") ? name + ".js" : null;
      if (!jsPath) throw new Error(`Dataview: custom view not found for '${name}'`);
      const code = await V.read(jsPath);
      const cssPath = name + "/view.css";
      if (V.exists(cssPath) && !cssDone.has(cssPath)) { cssDone.add(cssPath); const css = await V.read(cssPath); const st = document.createElement("style"); st.dataset.view = name; st.textContent = css; document.head.append(st); }
      return new AsyncFunction("dv", "input", code + `\n//# sourceURL=vault/${jsPath}`);
    })();
    viewCache.set(name, pr); pr.catch(() => viewCache.delete(name));
    return pr;
  };
  const errorBox = (el, e, what) => {
    console.error(what, e);
    const b = el.createDiv({ cls: "oc-dv-error" });
    b.createEl("b", { text: "This tool hit a problem. " });
    b.appendText(String(e && e.message || e));
  };
  const makeDV = (container, path, comp, opts) => {
    const fm = V.frontmatter(path);
    const name = path.split("/").pop().replace(/\.md$/, "");
    const page = Object.assign({}, fm, { file: { path, name, basename: name, folder: path.split("/").slice(0, -1).join("/"), ext: "md", frontmatter: fm, link: { path, display: name, type: "file", toString: () => `[[${name}]]` }, tags: fm.tags || [], etags: fm.tags || [], cssclasses: fm.cssclasses || [] } });
    const dv = {
      container, component: comp, currentFilePath: path, app: window.app,
      current: () => page,
      page: p => { const r = V.resolve(String(p), path); if (!r) return undefined; const f = V.frontmatter(r); const n = r.split("/").pop().replace(/\.md$/, ""); return Object.assign({}, f, { file: { path: r, name: n, folder: r.split("/").slice(0, -1).join("/"), frontmatter: f } }); },
      pages: () => { const arr = V.md.map(p => dv.page(p)); arr.where = f => arr.filter(f); arr.values = arr; return arr; },
      view: async (n, input) => {
        let fn; try { fn = await loadView(n); } catch (e) { errorBox(container, e, n); return; }
        try { return await fn.call(undefined, dv, input); } catch (e) { errorBox(container, e, n); }
      },
      el: (tag, text, o) => {
        const el = container.createEl(tag, o && (o.cls || o.attr) ? { cls: o.cls, attr: o.attr } : undefined);
        if (text instanceof Node) el.append(text);
        else if (text != null) { curSrc.path = path; el.innerHTML = md.renderInline(String(text)); }
        if (o && o.container) o.container.append(el);
        return el;
      },
      paragraph: (t, o) => dv.el("p", t, o), span: (t, o) => dv.el("span", t, o), header: (l, t, o) => dv.el("h" + l, t, o),
      list: items => { const ul = container.createEl("ul"); for (const x of items || []) { const li = ul.createEl("li"); li.innerHTML = md.renderInline(String(x)); } return ul; },
      table: (heads, rows) => { const t = container.createEl("table"); const tr = t.createEl("thead").createEl("tr"); for (const h of heads) tr.createEl("th", { text: h }); const tb = t.createEl("tbody"); for (const r of rows) { const rr = tb.createEl("tr"); for (const c of r) { const td = rr.createEl("td"); td.innerHTML = md.renderInline(String(c == null ? "" : c)); } } return t; },
      io: { load: async p => { try { return await V.read(p); } catch (e) { return undefined; } }, csv: async () => [] },
      fileLink: (p, embed, display) => `[[${p}${display ? "|" + display : ""}]]`,
      date: s => new Date(s), func: {}, luxon: window.luxon,
      execute: async () => {}, executeJs: async () => {},
    };
    return dv;
  };
  // the tools a page uses run one after another, but their code is fetched together
  const env0 = text => [...text.matchAll(/dv\.view\(\s*["'`]([^"'`$]+)["'`]/g)].map(m => m[1].replace(/^\/+|\/$/g, ""));
  const warmViews = names => { const ps = []; for (const n of new Set(names)) if (!viewCache.has(n)) ps.push(n + "/view.js", n + "/view.css", n + ".js"); V.prefetch(ps); };
  const inView = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom >= 0 && (r.width > 0 || r.height > 0); };
  // 3D viewers are heavy to start: one that is still below the fold waits until you scroll near it
  const HEAVY = /dv\.view\(\s*["'`]_Scripts\/(motd|astro3d|e3d|model3d)["'`]/;
  const whenNear = (slot, comp, fn) => {
    slot.classList.add("oc-later");
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); slot.classList.remove("oc-later"); fn(); } }, { rootMargin: "300px 0px" });
    io.observe(slot); comp.register(() => io.disconnect());
  };
  const runBlocks = async (root, codes, path, comp, isCurrent) => {
    const slots = [...root.querySelectorAll(".block-language-dataviewjs[data-dv]")];
    for (const slot of slots) if (/silent\s*:\s*true/.test(codes[Number(slot.dataset.dv)])) slot.classList.add("oc-silent");
    for (const slot of slots) {
      if (!isCurrent()) return;
      if (OCR.onFirstScreen && !slots.some(s => s.dataset.dv && inView(s))) { OCR.onFirstScreen(); OCR.onFirstScreen = null; }
      const code = codes[Number(slot.dataset.dv)];
      slot.removeAttribute("data-dv");
      const dv = makeDV(slot, path, comp);
      const go = async () => {
        try { await new AsyncFunction("dv", "app", code)(dv, window.app); }
        catch (e) { if (isCurrent()) errorBox(slot, e, path); }
        if (!slot.firstChild) slot.classList.add("oc-silent"); // nothing to draw: drop the loading outline
      };
      if (HEAVY.test(code) && window.IntersectionObserver && !inView(slot)) { whenNear(slot, comp, go); continue; }
      await go();
    }
  };
  const embeds = async (root, depth, comp, isCurrent) => {
    if (depth > 2) return;
    for (const el of root.querySelectorAll(".markdown-embed[data-embed]")) {
      const p = el.dataset.embed; el.removeAttribute("data-embed");
      try {
        let t = stripFM(await V.read(p));
        const head = el.dataset.head;
        if (head) { const re = new RegExp("^(#+)\\s+" + head.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$", "m"); const m = re.exec(t); if (m) { const rest = t.slice(m.index); const lvl = m[1].length; const nx = new RegExp("^#{1," + lvl + "}\\s", "m"); const after = rest.slice(m[0].length); const k = after.search(nx); t = rest.slice(0, m[0].length + (k < 0 ? after.length : k)); } }
        const env = { dv: [] };
        const c = el.createDiv({ cls: "markdown-embed-content" }).createDiv({ cls: "markdown-preview-view markdown-rendered" });
        c.append(toFragment(t, p, env));
        await runBlocks(c, env.dv, p, comp, isCurrent);
      } catch (e) { el.textContent = ""; }
    }
  };

  const OCR = {
    md, Component, stripFM, esc,
    renderInline: (t, path) => { curSrc.path = path || ""; return md.renderInline(String(t)); },
    async renderPage(text, path, sizer, comp, isCurrent) {
      const env = { dv: [] };
      warmViews(env0(text));
      const frag = pageFragment(text, path, env);
      fixImages(frag);
      wrapBlocks(frag, sizer);
      await embeds(sizer, 0, comp, isCurrent);
      await runBlocks(sizer, env.dv, path, comp, isCurrent);
    },
    async renderInto(text, el, path, comp) {
      const env = { dv: [] };
      el.append(toFragment(stripFM(text), path, env));
      await runBlocks(el, env.dv, path, comp || new Component(), () => true);
    },
    loadView, warmViews, viewsIn: env0, onFirstScreen: null,
  };
  window.OCRender = OCR;
  // MathJax stand-in for tools that look for it
  window.MathJax = { tex2chtml: (tex, o) => window.OCObsidian.renderMath(tex, o && o.display), typesetPromise: async () => {}, startup: { document: { clear() {}, updateDocument() {} }, promise: Promise.resolve() } };
})();
