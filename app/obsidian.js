// OrgChem web: the small part of Obsidian's API that the vault's tools use, rebuilt for the browser.
(function () {
  "use strict";
  const V = window.OCVault, Store = window.OCStore;

  // ---------- DOM helpers Obsidian adds to every element
  const applyOpts = (el, o) => {
    if (o == null) return el;
    if (typeof o === "string") { el.className = o; return el; }
    if (o.cls) { const c = Array.isArray(o.cls) ? o.cls : String(o.cls).split(/\s+/); for (const x of c) if (x) el.classList.add(x); }
    if (o.text != null) { if (o.text instanceof Node) el.append(o.text); else el.textContent = String(o.text); }
    if (o.title != null) el.title = o.title;
    if (o.href != null) el.setAttribute("href", o.href);
    if (o.type != null) el.setAttribute("type", o.type);
    if (o.value != null) el.value = o.value;
    if (o.placeholder != null) el.setAttribute("placeholder", o.placeholder);
    if (o.attr) for (const [k, v] of Object.entries(o.attr)) { if (v === null || v === undefined || v === false) continue; el.setAttribute(k, v === true ? "" : v); }
    if (o.parent) o.parent.append(el);
    return el;
  };
  const make = (tag, o, cb) => {
    const el = /^(svg|path|g|circle|line|rect|polyline|polygon|text|defs|marker|use|ellipse|tspan)$/.test(tag) ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
    applyOpts(el, o);
    if (o && o.prepend && o.parent) o.parent.prepend(el);
    if (cb) cb(el);
    return el;
  };
  const P = Node.prototype, E = Element.prototype, H = HTMLElement.prototype;
  const def = (proto, name, fn) => { if (!(name in proto)) Object.defineProperty(proto, name, { value: fn, writable: true, configurable: true }); };
  def(P, "createEl", function (tag, o, cb) { const el = make(tag, o, cb); if (o && o.prepend) this.prepend(el); else this.appendChild(el); return el; });
  def(P, "createDiv", function (o, cb) { return this.createEl("div", o, cb); });
  def(P, "createSpan", function (o, cb) { return this.createEl("span", o, cb); });
  def(P, "createSvg", function (tag, o, cb) { return this.createEl(tag, o, cb); });
  def(P, "empty", function () { while (this.firstChild) this.removeChild(this.firstChild); });
  def(P, "detach", function () { if (this.parentNode) this.parentNode.removeChild(this); });
  def(P, "appendText", function (t) { this.appendChild(document.createTextNode(t)); });
  def(P, "instanceOf", function (t) { return this instanceof t; });
  def(P, "setChildrenInPlace", function (ch) { this.replaceChildren(...ch); });
  def(E, "setText", function (t) { if (t instanceof Node) { this.replaceChildren(t); } else this.textContent = t == null ? "" : String(t); });
  def(E, "getText", function () { return this.textContent; });
  def(E, "addClass", function (...c) { for (const x of c.flat()) if (x) this.classList.add(...String(x).split(/\s+/).filter(Boolean)); });
  def(E, "addClasses", function (c) { this.addClass(...c); });
  def(E, "removeClass", function (...c) { for (const x of c.flat()) if (x) this.classList.remove(...String(x).split(/\s+/).filter(Boolean)); });
  def(E, "removeClasses", function (c) { this.removeClass(...c); });
  def(E, "toggleClass", function (c, v) { for (const x of [].concat(c)) this.classList.toggle(x, v === undefined ? undefined : !!v); });
  def(E, "hasClass", function (c) { return this.classList.contains(c); });
  def(E, "setAttr", function (k, v) { if (v === null || v === undefined) this.removeAttribute(k); else this.setAttribute(k, String(v)); });
  def(E, "setAttrs", function (o) { for (const [k, v] of Object.entries(o)) this.setAttr(k, v); });
  def(E, "getAttr", function (k) { return this.getAttribute(k); });
  def(E, "find", function (s) { return this.querySelector(s); });
  def(E, "findAll", function (s) { return Array.from(this.querySelectorAll(s)); });
  def(E, "matchParent", function (s, last) { return this.closest(s); });
  def(H, "show", function () { this.style.display = ""; });
  def(H, "hide", function () { this.style.display = "none"; });
  def(H, "toggle", function (v) { this.style.display = v ? "" : "none"; });
  def(H, "toggleVisibility", function (v) { this.style.display = v ? "" : "none"; });
  def(H, "isShown", function () { return this.style.display !== "none" && !!this.offsetParent; });
  def(H, "setCssStyles", function (o) { Object.assign(this.style, o); });
  def(H, "setCssProps", function (o) { for (const [k, v] of Object.entries(o)) this.style.setProperty(k.startsWith("--") ? k : "--" + k, v); });
  def(H, "onClickEvent", function (fn, opt) { this.addEventListener("click", fn, opt); this.addEventListener("auxclick", fn, opt); });
  def(H, "onNodeInserted", function (fn) { requestAnimationFrame(() => fn()); return () => {}; });
  def(DocumentFragment.prototype, "createEl", P.createEl);
  window.createEl = (tag, o, cb) => make(tag, o, cb);
  window.createDiv = (o, cb) => make("div", o, cb);
  window.createSpan = (o, cb) => make("span", o, cb);
  window.createFragment = cb => { const f = document.createDocumentFragment(); if (cb) cb(f); return f; };
  window.activeDocument = document; window.activeWindow = window;
  const AP = Array.prototype;
  if (!AP.contains) Object.defineProperty(AP, "contains", { value: function (x) { return this.includes(x); }, writable: true, configurable: true });
  if (!AP.first) Object.defineProperty(AP, "first", { value: function () { return this[0]; }, writable: true, configurable: true });
  if (!AP.last) Object.defineProperty(AP, "last", { value: function () { return this[this.length - 1]; }, writable: true, configurable: true });
  if (!AP.unique) Object.defineProperty(AP, "unique", { value: function () { return [...new Set(this)]; }, writable: true, configurable: true });
  if (!AP.remove) Object.defineProperty(AP, "remove", { value: function (x) { const i = this.indexOf(x); if (i >= 0) this.splice(i, 1); }, writable: true, configurable: true });
  if (!String.prototype.contains) Object.defineProperty(String.prototype, "contains", { value: function (x) { return this.includes(x); }, writable: true, configurable: true });

  // ---------- Notice: toast in the corner
  class Notice {
    constructor(msg, ms) {
      let box = document.getElementById("oc-toasts");
      if (!box) { box = document.createElement("div"); box.id = "oc-toasts"; document.body.append(box); }
      this.noticeEl = document.createElement("div"); this.noticeEl.className = "oc-toast";
      if (msg instanceof Node) this.noticeEl.append(msg); else this.noticeEl.textContent = String(msg == null ? "" : msg);
      box.append(this.noticeEl);
      requestAnimationFrame(() => this.noticeEl.classList.add("is-in"));
      this.noticeEl.onclick = () => this.hide();
      if (ms !== 0) this.t = setTimeout(() => this.hide(), ms || 4500);
    }
    setMessage(m) { this.noticeEl.textContent = String(m); return this; }
    hide() { clearTimeout(this.t); this.noticeEl.classList.remove("is-in"); setTimeout(() => this.noticeEl.remove(), 250); }
  }
  window.Notice = Notice;

  // ---------- events
  class Events {
    constructor() { this._ev = {}; }
    on(n, fn, ctx) { (this._ev[n] = this._ev[n] || []).push(fn); return { e: this, name: n, fn }; }
    off(n, fn) { this._ev[n] = (this._ev[n] || []).filter(f => f !== fn); }
    offref(ref) { if (ref) this.off(ref.name, ref.fn); }
    trigger(n, ...a) { for (const fn of (this._ev[n] || []).slice()) { try { fn(...a); } catch (e) { console.error(e); } } }
  }

  // ---------- app
  const adapter = {
    exists: async p => V.exists(String(p).replace(/^\/+/, "")),
    read: async p => V.read(String(p).replace(/^\/+/, "")),
    write: async (p, t) => V.write(String(p).replace(/^\/+/, ""), t),
    append: async (p, t) => { let old = ""; try { old = await V.read(p); } catch (e) {} return V.write(p, old + t); },
    mkdir: async () => {},
    remove: async p => { await Store.putFile(p, "", { del: true }); V.reindex(); },
    stat: async p => V.exists(p) ? { type: V.isFolder(p) ? "folder" : "file", size: V.size[p] || 0, mtime: Date.now(), ctime: Date.now() } : null,
    list: async dir => {
      dir = String(dir || "").replace(/\/$/, "");
      const files = [], folders = new Set();
      for (const f of V.set) {
        if (dir && !f.startsWith(dir + "/")) continue;
        const rest = dir ? f.slice(dir.length + 1) : f;
        const i = rest.indexOf("/");
        if (i < 0) files.push(f); else folders.add((dir ? dir + "/" : "") + rest.slice(0, i));
      }
      return { files, folders: [...folders] };
    },
    getResourcePath: p => V.resUrl(String(p).replace(/^\/+/, "")),
    readBinary: async p => { const r = await fetch(V.url(p)); return r.arrayBuffer(); },
  };
  const vault = Object.assign(new Events(), {
    adapter,
    getAbstractFileByPath: p => { if (p == null) return null; p = String(p).replace(/^\/+/, "").replace(/\/$/, ""); if (V.set.has(p)) return V.tfile(p); if (V.folders.has(p) || p === "") return V.tfolder(p); return null; },
    getFileByPath: p => V.set.has(p) ? V.tfile(p) : null,
    getMarkdownFiles: () => V.md.map(V.tfile),
    getFiles: () => [...V.set].map(V.tfile),
    getAllLoadedFiles: () => [...V.set].map(V.tfile),
    cachedRead: async f => V.read(typeof f === "string" ? f : f.path),
    read: async f => V.read(typeof f === "string" ? f : f.path),
    modify: async (f, t) => V.write(typeof f === "string" ? f : f.path, t),
    process: async (f, fn) => { const p = typeof f === "string" ? f : f.path; const t = fn(await V.read(p)); await V.write(p, t); return t; },
    create: async (p, t) => { await V.write(p, t); return V.tfile(p); },
    createFolder: async () => {},
    getResourcePath: f => V.resUrl(typeof f === "string" ? f : f.path),
    getName: () => "Organic Chemistry",
    getRoot: () => V.tfolder(""),
    configDir: ".obsidian",
  });
  adapter.basePath = "";
  const metadataCache = Object.assign(new Events(), {
    getFirstLinkpathDest: (link, from) => { const p = V.resolve(String(link).split("#")[0], from); return p ? V.tfile(p) : null; },
    getFileCache: f => { if (!f) return null; const p = typeof f === "string" ? f : f.path; return { frontmatter: V.frontmatter(p) }; },
    getCache: p => ({ frontmatter: V.frontmatter(p) }),
    resolvedLinks: {},
  });
  const fileManager = {
    processFrontMatter: async (f, fn) => {
      const p = typeof f === "string" ? f : f.path;
      let t = await V.read(p); const fm = V.parseFM(t) || {}; fn(fm);
      const body = t.startsWith("---\n") ? t.slice(t.indexOf("\n---", 4) + 4).replace(/^\n/, "") : t;
      const y = Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join("\n");
      await V.write(p, `---\n${y}\n---\n${body}`);
    },
    generateMarkdownLink: f => `[[${f.basename}]]`,
  };
  const leftSplit = { collapsed: true, collapse() {}, expand() {}, toggle() {} };
  const workspace = Object.assign(new Events(), {
    leftSplit, rightSplit: leftSplit,
    get activeLeaf() { return window.OC && window.OC.leaf; },
    getActiveFile: () => window.OC && window.OC.current ? V.tfile(window.OC.current) : null,
    getActiveViewOfType: () => null,
    openLinkText: (link, from, newLeaf) => window.OC.openLink(String(link), from || "", !!(newLeaf && newLeaf !== false && newLeaf !== "")),
    getLeaf: (mode) => ({ openFile: async (f, st) => window.OC.openPath(typeof f === "string" ? f : f.path, { newTab: mode === "tab" || mode === true || mode === "split" || mode === "window" }), setViewState: async () => {} }),
    getLastOpenFiles: () => (Store.meta("recent") || []).slice(0, 30),
    getLeavesOfType: () => [],
    iterateAllLeaves: () => {},
    onLayoutReady: fn => setTimeout(fn, 0),
    requestSaveLayout: () => {},
    layoutReady: true,
  });
  const commands = {
    executeCommandById: id => window.OC.command(id),
    commands: {},
  };
  window.app = { vault, metadataCache, workspace, commands, fileManager, plugins: { plugins: {}, enabledPlugins: new Set(), getPlugin: () => null }, setting: { open() {}, openTabById() {} }, isMobile: matchMedia("(max-width: 700px)").matches, loadLocalStorage: k => localStorage.getItem(k), saveLocalStorage: (k, v) => localStorage.setItem(k, v) };

  // ---------- require("obsidian")
  const renderMath = (tex, display) => {
    const el = document.createElement(display ? "div" : "span");
    el.className = "math" + (display ? " math-block" : " math-inline");
    try { window.katex.render(tex, el, { displayMode: !!display, throwOnError: false, strict: "ignore", trust: false, output: "html" }); }
    catch (e) { el.textContent = tex; }
    return el;
  };
  const obsidian = {
    Notice, Events,
    renderMath, finishRenderMath: async () => {}, loadMathJax: async () => {},
    Platform: { isMobile: window.app.isMobile, isDesktop: !window.app.isMobile, isDesktopApp: false, isMobileApp: false },
    normalizePath: p => String(p).replace(/\\/g, "/").replace(/\/+/g, "/").replace(/^\/|\/$/g, ""),
    debounce: (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; },
    setIcon: (el, name) => { el.textContent = ""; },
    TFile: Object, TFolder: Object, MarkdownRenderer: { render: async (app, md, el, src) => window.OC.renderMarkdownInto(md, el, src || "") },
    moment: window.moment,
  };
  window.require = n => { if (n === "obsidian") return obsidian; throw new Error("Cannot find module " + n); };
  window.OCObsidian = obsidian;
})();
