// OrgChem online: share your progress with friends. A public profile with your headline stats,
// a friend code and invite link, friend requests, and leaderboards (everyone or just friends).
// It uses the same Supabase account as progress sync (and the other apps on this site).
(function () {
  "use strict";
  // an invite link (#friend=CODE) opens the Friends page with the code filled in
  const inv = /^#friend=([A-Za-z0-9]{4,12})$/.exec(location.hash);
  if (inv) { sessionStorage.setItem("oc:invite", inv[1].toUpperCase()); history.replaceState(null, "", location.pathname + location.search + "#!friends"); }

  const OC = window.OC, Sync = window.OCSync, $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const toast = m => { try { new Notice(m); } catch (e) {} };
  const ad = () => window.app.vault.adapter;
  const rj = async (p, d) => { try { if (await ad().exists(p)) return JSON.parse(await ad().read(p)); } catch (e) {} return d; };
  const fmt = n => Math.round(+n || 0).toLocaleString("en-GB");
  const ON = "ocapp:online", wantsOnline = () => localStorage.getItem(ON) === "1";
  const ago = iso => { const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000); return m < 2 ? "just now" : m < 60 ? `${m}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : `${Math.round(m / 1440)}d ago`; };
  const siteUrl = () => (location.protocol === "app:" ? "https://snfishy.github.io/orgchem/" : location.origin + location.pathname);
  const inviteLink = code => `${siteUrl()}#friend=${code}`;

  const METRICS = [
    ["xp", "Level", p => `Lv ${p.level}`, p => `${fmt(p.xp)} XP`],
    ["streak", "Streak", p => `${p.streak} day${p.streak === 1 ? "" : "s"}`],
    ["best_streak", "Best streak", p => `${p.best_streak} days`],
    ["hours", "Hours studied", p => `${(+p.hours).toFixed(1)} h`],
    ["days", "Days studied", p => fmt(p.days)],
    ["answers", "Answers", p => fmt(p.answers)],
    ["cards", "Cards learned", p => fmt(p.cards)],
    ["spec_green", "Spec green", p => fmt(p.spec_green)],
    ["chapters", "Chapters gold", p => fmt(p.chapters)],
    ["best_paper", "Best paper", p => `${p.best_paper}%`],
    ["badges", "Badge tiers", p => fmt(p.badges)],
    ["achievements", "Achievements", p => fmt(p.achievements)]
  ];

  // ---------------------------------------------------------------- data
  let client = null;
  const sb = async () => { client = await Sync.connect(); if (!client) throw new Error("Online isn't set up for this copy of OrgChem."); return client; };
  const uid = async () => { const c = await sb(); const { data } = await c.auth.getSession(); return data && data.session ? data.session.user : null; };
  const fail = e => { if (e) { const x = new Error(e.message); x.code = e.code; throw x; } };
  const needsSetup = e => e && (/oc_profiles|oc_friendships|permission denied|does not exist|schema cache/i.test(e.message || "") || e.code === "42P01" || e.code === "42501" || e.code === "PGRST205");

  const gameData = async () => {
    if (!window.ocGame) { try { const AF = Object.getPrototypeOf(async function () {}).constructor; await new AF("dv", "input", await ad().read("_Scripts/game/view.js"))(undefined, {}); } catch (e) { console.warn(e); } }
    try { return window.ocGame ? await window.ocGame.compute() : null; } catch (e) { console.warn(e); return null; }
  };
  /** the headline numbers others can see */
  const statsOf = async () => {
    const G = await gameData(), act = await rj("_Data/activity.json", []);
    const B = k => (G && G.B.find(b => b.key === k)) || { total: 0, v: 0 };
    return {
      title: (G && G.lv.title) || "Apprentice", level: G ? G.lv.L : 0, xp: G ? Math.round(G.xp) : 0,
      streak: G ? G.cur : 0, best_streak: Math.round(B("streak").total || 0), hours: G ? Math.round(G.hours * 10) / 10 : 0,
      days: Math.round(B("days").total || 0), chapters: Math.round(B("mastery").total || 0), cards: Math.round(B("cards").total || 0),
      spec_green: Math.round(B("spec").total || 0), best_paper: Math.min(100, Math.round(B("paperbest").total || 0)),
      answers: act.filter(a => !["focus", "paper"].includes(a.k)).length,
      achievements: G ? G.A.filter(a => a.ok).length : 0, badges: G ? G.B.reduce((s, b) => s + (b.tier || 0), 0) : 0, quests: G ? G.questWeeks : 0,
      trophies: G ? G.trophies.slice(0, 6).map(b => [b.icon, b.name, b.tier]) : []
    };
  };
  let lastPush = 0;
  const pushStats = async (name, force = true) => {
    const c = await sb(), u = await uid(); if (!u) throw new Error("Not signed in");
    if (!force && Date.now() - lastPush < 120000) return myProfile();
    lastPush = Date.now();
    const row = Object.assign({ id: u.id }, await statsOf(), name ? { name: name.trim().slice(0, 24) || "Chemist" } : {});
    const { data, error } = await c.from("oc_profiles").upsert(row).select().single(); fail(error); return data;
  };
  const myProfile = async () => { const c = await sb(), u = await uid(); const { data, error } = await c.from("oc_profiles").select("*").eq("id", u.id).maybeSingle(); fail(error); return data; };
  const board = async (metric, ids) => {
    const c = await sb(); let q = c.from("oc_profiles").select("*").order(metric, { ascending: false }).order("updated_at", { ascending: true }).limit(100);
    if (ids) q = q.in("id", ids); const { data, error } = await q; fail(error); return data || [];
  };
  const placeOf = async (metric, v) => { const c = await sb(); const { count, error } = await c.from("oc_profiles").select("id", { count: "exact", head: true }).gt(metric, v); fail(error); return (count || 0) + 1; };
  const friendships = async () => { const c = await sb(); const { data, error } = await c.from("oc_friendships").select("*"); fail(error); return data || []; };
  const profilesById = async ids => { if (!ids.length) return []; const c = await sb(); const { data, error } = await c.from("oc_profiles").select("*").in("id", ids); fail(error); return data || []; };
  const accept = async req => { const c = await sb(), u = await uid(); const { error } = await c.from("oc_friendships").update({ status: "accepted" }).eq("requester", req).eq("addressee", u.id); fail(error); };
  const removeFriend = async other => { const c = await sb(), u = await uid();
    fail((await c.from("oc_friendships").delete().eq("requester", u.id).eq("addressee", other)).error);
    fail((await c.from("oc_friendships").delete().eq("requester", other).eq("addressee", u.id)).error); };
  const addFriend = async code => {
    const c = await sb(), u = await uid(), clean = String(code).trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const { data: them, error } = await c.from("oc_profiles").select("*").eq("code", clean).maybeSingle(); fail(error);
    if (!them) throw new Error("Nobody has that friend code.");
    if (them.id === u.id) throw new Error("That's your own code.");
    const { data: theirs } = await c.from("oc_friendships").select("*").eq("requester", them.id).eq("addressee", u.id).maybeSingle();
    if (theirs) { await accept(them.id); return them; }
    const r = await c.from("oc_friendships").insert({ requester: u.id, addressee: them.id });
    if (r.error && !/duplicate/i.test(r.error.message)) fail(r.error);
    return them;
  };
  const leave = async () => { const c = await sb(), u = await uid(); if (u) fail((await c.from("oc_profiles").delete().eq("id", u.id)).error); localStorage.removeItem(ON); };
  const rename = async name => { const c = await sb(), u = await uid(); fail((await c.from("oc_profiles").update({ name: name.trim().slice(0, 24) || "Chemist" }).eq("id", u.id)).error); };

  // ---------------------------------------------------------------- UI helpers
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const seg = (opts, val, on) => { const s = h("div", "oc-seg"); for (const [id, label] of opts) { const b = h("button", id === val ? "is-on" : "", esc(label)); b.onclick = () => { s.querySelectorAll("button").forEach(x => x.classList.remove("is-on")); b.classList.add("is-on"); on(id); }; s.append(b); } return s; };
  const kv = rows => `<div class="oc-fr-kv">${rows.map(([k, v]) => `<span>${esc(k)}</span><b>${esc(v)}</b>`).join("")}</div>`;
  const statRows = p => [["Level", `${p.level} · ${p.title}`], ["XP", fmt(p.xp)], ["Current streak", `${p.streak} days`], ["Best streak", `${p.best_streak} days`],
    ["Hours studied", `${(+p.hours).toFixed(1)} h`], ["Days studied", fmt(p.days)], ["Answers and reviews", fmt(p.answers)], ["Flashcards learned", fmt(p.cards)],
    ["Spec points green", fmt(p.spec_green)], ["Chapters at gold", fmt(p.chapters)], ["Best paper", p.best_paper ? `${p.best_paper}%` : "–"],
    ["Badge tiers", fmt(p.badges)], ["Achievements", fmt(p.achievements)], ["Quest weeks", fmt(p.quests)]];
  const MEDAL = ["", "🥉", "🥈", "🥇", "💎", "👑"];
  const trophiesHtml = t => (t && t.length) ? `<div class="oc-fr-tro">${t.map(([ic, n, tier]) => `<span title="${esc(n)}"><i>${esc(ic)}</i>${esc(n)} ${MEDAL[Math.min(5, tier)] || ""}</span>`).join("")}</div>` : "";
  const sheet = (title, body) => {
    let sh = $(".oc-sheet"); if (sh) sh.remove(); sh = h("div", "oc-sheet");
    sh.innerHTML = `<div class="oc-sheet-in" role="dialog" aria-label="${esc(title)}"><div class="oc-sheet-h"><b>${esc(title)}</b><button class="oc-sheet-x" aria-label="Close">✕</button></div><div class="oc-sheet-b"></div></div>`;
    sh.querySelector(".oc-sheet-b").append(body); document.body.append(sh); requestAnimationFrame(() => sh.classList.add("is-open"));
    const close = () => { sh.classList.remove("is-open"); setTimeout(() => sh.remove(), 200); };
    sh.querySelector(".oc-sheet-x").onclick = close; sh.onclick = e => { if (e.target === sh) close(); }; return close;
  };
  /** someone's profile, side by side with yours */
  const openProfile = (p, me) => {
    const b = h("div", "oc-fr-prof");
    const vs = me && me.id !== p.id ? `<h3>You vs ${esc(p.name)}</h3><div class="oc-fr-vs">${METRICS.slice(0, 10).map(([k, label, f]) => { const a = +me[k] || 0, o = +p[k] || 0, max = Math.max(a, o, 1);
      return `<div class="oc-fr-vsr"><span>${esc(label)}</span><div class="oc-fr-bars"><i class="me" style="width:${(a / max) * 100}%"></i><i style="width:${(o / max) * 100}%"></i></div><small><b class="${a >= o ? "win" : ""}">${esc(f(me))}</b> · <b class="${o > a ? "win" : ""}">${esc(f(p))}</b></small></div>`; }).join("")}</div><p class="oc-muted oc-fr-legend"><i class="me"></i> You <i></i> ${esc(p.name)}</p>` : "";
    b.innerHTML = `<div class="oc-fr-hero"><div class="oc-fr-lv"><b>${p.level}</b><small>LEVEL</small></div><div><div class="oc-fr-name">${esc(p.name)}</div><div class="oc-muted">${esc(p.title)} · ${fmt(p.xp)} XP</div><div class="oc-muted oc-fr-small">Active ${ago(p.updated_at)} · since ${new Date(p.created_at).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</div></div></div>
      ${trophiesHtml(p.trophies)}${kv(statRows(p))}${vs}`;
    sheet(me && me.id === p.id ? "Your profile" : p.name, b);
  };

  // ---------------------------------------------------------------- the page
  OC.pages.friends = {
    title: "Friends & leaderboards",
    async render(el) {
      el.innerHTML = "";
      const top = h("div", "oc-apphead", `<a class="oc-btn is-quiet" href="#!more">← More</a>`); el.append(top);
      const head = h("div", "oc-fr-head"); el.append(head);
      const body = h("div", "oc-fr"); el.append(body);
      const setHead = me => { if (me && me.name) try { localStorage.setItem("ocapp:myname", me.name); } catch (e) {} head.innerHTML = `<h1>${me ? esc(me.name) : "Friends &amp; leaderboards"}</h1><p class="oc-muted">${me ? `Your friend code is <b class="oc-fcode">${esc(me.code)}</b>. Your stats update every few minutes while you study.` : "Share your progress with friends and see how you stack up against them and everyone else."}</p>`; };
      setHead(null);
      let invite = sessionStorage.getItem("oc:invite") || "";
      if (!Sync.config()) { body.innerHTML = `<div class="oc-set-card"><h2>Online isn't switched on</h2><p class="oc-muted">This copy of OrgChem isn't connected to an online server, so friends and leaderboards are off. Everything else works as normal.</p></div>`; return; }
      body.innerHTML = `<div class="oc-set-card oc-muted">Connecting…</div>`;
      let u = null; try { u = await uid(); } catch (e) { body.innerHTML = `<div class="oc-set-card"><h2>Couldn't connect</h2><p class="oc-muted">${esc(e.message)}</p></div>`; return; }
      const setupCard = err => {
        const c = h("div", "oc-set-card", `<h2>One-time setup needed</h2><p class="oc-muted">The online tables for OrgChem friends aren't in your Supabase project yet${err ? ` (${esc(err.message)})` : ""}. Open Supabase → SQL Editor → New query, paste this in and press Run. Then come back here and reload.</p><div class="oc-set-row"><button class="oc-btn oc-fr-copysql">Copy the SQL</button><a class="oc-btn is-quiet" href="https://supabase.com/dashboard/project/_/sql/new" target="_blank" rel="noopener">Open the SQL Editor</a></div><pre class="oc-fr-sql"></pre>`);
        fetch("app/friends.sql").then(r => r.text()).then(t => { c.querySelector(".oc-fr-sql").textContent = t; c.querySelector(".oc-fr-copysql").onclick = async () => { await navigator.clipboard.writeText(t); toast("SQL copied"); }; });
        return c;
      };
      let me = null;
      if (u && wantsOnline()) { try { me = await pushStats(); } catch (e) { body.innerHTML = ""; body.append(needsSetup(e) ? setupCard(e) : h("div", "oc-set-card", `<h2>Couldn't load your profile</h2><p class="oc-muted">${esc(e.message)}</p>`)); return; } }

      // ------- online
      const drawOn = () => {
        setHead(me); body.innerHTML = "";
        const tiles = h("div", "oc-fr-tiles", [["Level", me.level], ["XP", fmt(me.xp)], ["Streak", `${me.streak} 🔥`], ["Hours", (+me.hours).toFixed(1)], ["Cards learned", fmt(me.cards)]].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join(""));
        tiles.onclick = () => openProfile(me, me); tiles.title = "See your profile"; body.append(tiles);
        const pane = h("div");
        const tabs = seg([["board", "Leaderboards"], ["friends", "Friends"], ["account", "Account"]], invite ? "friends" : "board", t => show(t));
        body.append(h("div", "oc-fr-tabs")); body.lastChild.append(tabs); body.append(pane);
        const show = t => { pane.innerHTML = ""; (t === "board" ? boards : t === "friends" ? friendsTab : account)(pane); };
        show(invite ? "friends" : "board");
      };
      const rows = (list, metric, start) => {
        const m = METRICS.find(x => x[0] === metric); if (!list.length) return h("p", "oc-muted", "Nobody here yet. Add friends with their code to fill this up.");
        const box = h("div", "oc-lb");
        list.forEach((p, i) => { const place = start + i, r = h("button", "oc-lb-row" + (p.id === me.id ? " is-me" : ""));
          r.innerHTML = `<span class="oc-lb-place">${place <= 3 ? ["🥇", "🥈", "🥉"][place - 1] : place}</span><span class="oc-lb-who"><b>${esc(p.name)}${p.id === me.id ? " (you)" : ""}</b><small>${esc(p.title)} · level ${p.level} · ${ago(p.updated_at)}</small></span><span class="oc-lb-val">${esc(m[2](p))}${m[3] ? `<small>${esc(m[3](p))}</small>` : ""}</span>`;
          r.onclick = () => openProfile(p, me); box.append(r); });
        return box;
      };
      let metric = "xp", scope = "all";
      const boards = async pane => {
        const ctl = h("div", "oc-fr-ctl"); pane.append(ctl);
        ctl.append(seg([["all", "Everyone"], ["friends", "Friends"]], scope, s => { scope = s; load(); }));
        const pills = h("div", "oc-fr-pills"); ctl.append(pills);
        METRICS.forEach(([k, label]) => { const b = h("button", k === metric ? "is-on" : "", esc(label)); b.onclick = () => { metric = k; pills.querySelectorAll("button").forEach(x => x.classList.toggle("is-on", x === b)); load(); }; pills.append(b); });
        const out = h("div", "oc-set-card oc-fr-board"); pane.append(out);
        const load = async () => {
          out.innerHTML = `<p class="oc-muted">Loading…</p>`;
          try {
            let ids; if (scope === "friends") { const fs = await friendships(); ids = [me.id, ...fs.filter(f => f.status === "accepted").map(f => f.requester === me.id ? f.addressee : f.requester)]; }
            const list = await board(metric, ids); out.innerHTML = "";
            const label = METRICS.find(x => x[0] === metric)[1];
            out.append(h("div", "oc-fr-bh", `<h2>${esc(label)}</h2><small class="oc-muted">${scope === "friends" ? "You and your friends" : "Top 100 of everyone"}</small>`));
            out.append(rows(list, metric, 1));
            if (scope === "all" && !list.some(p => p.id === me.id)) { const pl = await placeOf(metric, me[metric]); out.append(h("p", "oc-muted oc-fr-small", `You're #${fmt(pl)} overall.`)); out.append(rows([me], metric, pl)); }
          } catch (e) { out.innerHTML = `<p class="oc-muted">${esc(e.message)}</p>`; }
        };
        load();
      };
      const friendsTab = async pane => {
        const top2 = h("div", "oc-fr-grid"); pane.append(top2);
        const mine = h("div", "oc-set-card", `<h2>Your friend code</h2><div class="oc-set-row"><span class="oc-fcode big">${esc(me.code)}</span><button class="oc-btn oc-fr-share">Share invite</button><button class="oc-btn is-quiet oc-fr-copy">Copy code</button></div><p class="oc-muted oc-fr-small">Friends who open your invite link land here with your code filled in.</p>`);
        const add = h("div", "oc-set-card", `<h2>Add a friend</h2><div class="oc-set-row"><input class="oc-input oc-fr-code" maxlength="12" placeholder="Friend code" autocapitalize="characters"><button class="oc-btn oc-fr-add" disabled>Add</button></div><p class="oc-muted oc-fr-small oc-fr-msg"></p>`);
        top2.append(mine, add);
        const flash = (b, t) => { const o = b.textContent; b.textContent = t; setTimeout(() => b.textContent = o, 1600); };
        mine.querySelector(".oc-fr-share").onclick = async e => { const link = inviteLink(me.code), text = `Add me on OrgChem! My friend code is ${me.code}: ${link}`;
          try { if (navigator.share) await navigator.share({ title: "OrgChem", text, url: link }); else { await navigator.clipboard.writeText(text); flash(e.target, "Copied"); } } catch (x) {} };
        mine.querySelector(".oc-fr-copy").onclick = async e => { await navigator.clipboard.writeText(me.code); flash(e.target, "Copied"); };
        const inp = add.querySelector(".oc-fr-code"), ab = add.querySelector(".oc-fr-add"), msg = add.querySelector(".oc-fr-msg");
        inp.oninput = () => { inp.value = inp.value.toUpperCase(); ab.disabled = inp.value.trim().length < 4; };
        const doAdd = async code => { msg.textContent = ""; try { const p = await addFriend(code); msg.textContent = `Request sent to ${p.name}. You'll be friends once they accept.`; inp.value = ""; ab.disabled = true; await list(); } catch (e) { msg.textContent = e.message; } };
        ab.onclick = () => doAdd(inp.value); inp.onkeydown = e => { if (e.key === "Enter" && !ab.disabled) doAdd(inp.value); };
        const listBox = h("div"); pane.append(listBox);
        const list = async () => {
          listBox.innerHTML = `<div class="oc-set-card oc-muted">Loading…</div>`;
          try {
            const fs = await friendships(), other = f => f.requester === me.id ? f.addressee : f.requester;
            const people = Object.fromEntries((await profilesById(fs.map(other))).map(p => [p.id, p]));
            const fr = fs.filter(f => f.status === "accepted"), inc = fs.filter(f => f.status === "pending" && f.addressee === me.id), out = fs.filter(f => f.status === "pending" && f.requester === me.id);
            listBox.innerHTML = "";
            if (inc.length) { const c = h("div", "oc-set-card", `<h2>Requests <small class="oc-muted">${inc.length} waiting</small></h2>`); const lb = h("div", "oc-lb"); c.append(lb);
              inc.forEach(f => { const p = people[other(f)], r = h("div", "oc-lb-row is-static", `<span class="oc-lb-place">✉️</span><span class="oc-lb-who"><b>${esc(p ? p.name : "A student")}</b><small>${p ? `level ${p.level} · ${fmt(p.xp)} XP` : ""}</small></span><span class="oc-fr-acts"><button class="oc-btn oc-fr-ok">Accept</button><button class="oc-btn is-quiet oc-fr-no">Decline</button></span>`);
                r.querySelector(".oc-fr-ok").onclick = async () => { await accept(other(f)); toast("Friend added"); list(); }; r.querySelector(".oc-fr-no").onclick = async () => { await removeFriend(other(f)); list(); }; lb.append(r); });
              listBox.append(c); }
            const c = h("div", "oc-set-card", `<h2>Friends <small class="oc-muted">${fr.length} friend${fr.length === 1 ? "" : "s"}${out.length ? ` · ${out.length} sent` : ""}</small></h2>`); listBox.append(c);
            if (!fr.length && !out.length) { c.append(h("p", "oc-muted", "No friends yet. Share your code, or add theirs above.")); return; }
            const lb = h("div", "oc-lb"); c.append(lb);
            fr.map(f => people[other(f)]).filter(Boolean).sort((a, b) => b.xp - a.xp).forEach(p => { const r = h("button", "oc-lb-row", `<span class="oc-lb-place">⭐</span><span class="oc-lb-who"><b>${esc(p.name)}</b><small>${esc(p.title)} · ${p.streak ? `🔥 ${p.streak} · ` : ""}active ${ago(p.updated_at)}</small></span><span class="oc-lb-val">Lv ${p.level}<small>${fmt(p.xp)} XP</small></span>`); r.onclick = () => openProfile(p, me); lb.append(r); });
            out.forEach(f => { const p = people[other(f)], r = h("div", "oc-lb-row is-static is-faded", `<span class="oc-lb-place">⏳</span><span class="oc-lb-who"><b>${esc(p ? p.name : "A student")}</b><small>Request sent</small></span><button class="oc-btn is-quiet">Cancel</button>`);
              r.querySelector("button").onclick = async () => { await removeFriend(other(f)); list(); }; lb.append(r); });
          } catch (e) { listBox.innerHTML = `<div class="oc-set-card oc-muted">${esc(e.message)}</div>`; }
        };
        await list();
        if (invite) { const code = invite; invite = ""; sessionStorage.removeItem("oc:invite"); inp.value = code; ab.disabled = false; doAdd(code); }
      };
      const account = pane => {
        const c = h("div", "oc-set-card", `<h2>Your public profile</h2><p class="oc-muted">Signed in as ${esc((Sync.user && Sync.user.email) || "your account")}. Other students see your name and these numbers, never your notes or answers.</p>
          <div class="oc-set-row"><input class="oc-input oc-fr-name" maxlength="24" value="${esc(me.name)}"><button class="oc-btn oc-fr-rn">Rename</button></div>
          <div class="oc-set-row"><button class="oc-btn is-quiet oc-fr-me">See my profile</button><button class="oc-btn is-quiet oc-fr-now">Update my stats now</button><button class="oc-btn is-quiet oc-fr-card">📸 Progress card</button></div>
          <h2>Stop sharing</h2><p class="oc-muted">Deletes your public profile and friends list. Your progress stays on your devices and in sync.</p><div class="oc-set-row"><button class="oc-btn is-quiet oc-fr-leave">Stop sharing my progress</button></div>`);
        pane.append(c);
        c.querySelector(".oc-fr-rn").onclick = async () => { const n = c.querySelector(".oc-fr-name").value; try { await rename(n); me.name = n.trim().slice(0, 24) || "Chemist"; setHead(me); toast("Renamed"); } catch (e) { toast(e.message); } };
        c.querySelector(".oc-fr-me").onclick = () => openProfile(me, me);
        c.querySelector(".oc-fr-now").onclick = async e => { e.target.disabled = true; try { me = await pushStats(); toast("Stats updated"); drawOn(); } catch (x) { toast(x.message); e.target.disabled = false; } };
        c.querySelector(".oc-fr-card").onclick = () => OC.progressCard && OC.progressCard();
        c.querySelector(".oc-fr-leave").onclick = async e => { if (e.target.dataset.sure !== "1") { e.target.dataset.sure = "1"; e.target.textContent = "Tap again to confirm"; return; } try { await leave(); toast("You've stopped sharing."); OC.pages.friends.render(el); } catch (x) { toast(x.message); } };
      };

      // ------- not online yet
      async function joinCard() {
        body.innerHTML = "";
        const st = await statsOf();
        const grid = h("div", "oc-fr-grid"); body.append(grid);
        const left = h("div", "oc-set-card", `<h2>${invite ? "A friend invited you" : "Share your progress"}</h2><p class="oc-muted">You'll get a friend code to share, and appear on the leaderboards with your name and these numbers:</p>
          ${kv([["Level and title", `${st.level} · ${st.title}`], ["XP", fmt(st.xp)], ["Streak, best streak", `${st.streak} · ${st.best_streak} days`], ["Hours studied", `${st.hours} h`], ["Cards, spec green", `${fmt(st.cards)} · ${fmt(st.spec_green)}`], ["Top badges", `${st.trophies.length}`]])}
          <label class="oc-fr-lbl">Name others will see</label><input class="oc-input oc-fr-nm" maxlength="24" placeholder="Chemist"><p class="oc-muted oc-fr-small">Your notes and answers stay private. You can stop sharing at any time from Account.</p>`);
        const right = h("div", "oc-set-card"); grid.append(left, right);
        const err = h("p", "oc-fr-err"); const note = h("p", "oc-muted oc-fr-small");
        const join = async () => {
          err.textContent = "";
          try { localStorage.setItem(ON, "1"); me = await pushStats(left.querySelector(".oc-fr-nm").value || "Chemist"); }
          catch (e) { localStorage.removeItem(ON); if (needsSetup(e)) { body.innerHTML = ""; body.append(setupCard(e)); return; } err.textContent = e.message; return; }
          toast("You're online. Share your code with friends!"); drawOn();
        };
        if (u) {
          right.innerHTML = `<h2>You're signed in</h2><p class="oc-muted">As ${esc(u.email || "your account")}, the same account as progress sync.</p><div class="oc-set-row"><button class="oc-btn oc-fr-join">${invite ? "Join and add friend" : "Start sharing"}</button></div>`;
          right.querySelector(".oc-fr-join").onclick = async e => { e.target.disabled = true; e.target.textContent = "Joining…"; await join(); e.target.disabled = false; e.target.textContent = "Start sharing"; };
        } else {
          right.innerHTML = `<h2>Sign in</h2><p class="oc-muted">Use the same account as progress sync, or make one. It also keeps your progress in step between devices.</p>
            <div class="oc-fr-form"><input class="oc-input oc-fr-em" type="email" autocomplete="email" placeholder="Email"><input class="oc-input oc-fr-pw" type="password" autocomplete="current-password" placeholder="Password (6+ characters)">
            <div class="oc-set-row"><button class="oc-btn oc-fr-in" disabled>Sign in</button><button class="oc-btn is-quiet oc-fr-new" disabled>Create account</button></div></div>`;
          const em = right.querySelector(".oc-fr-em"), pw = right.querySelector(".oc-fr-pw"), bi = right.querySelector(".oc-fr-in"), bn = right.querySelector(".oc-fr-new");
          const ok = () => { const v = em.value.includes("@") && pw.value.length >= 6; bi.disabled = bn.disabled = !v; }; em.oninput = pw.oninput = ok;
          const go = async create => { bi.disabled = bn.disabled = true; err.textContent = ""; note.textContent = "";
            try { const r = await Sync.signIn(em.value.trim(), pw.value, create); if (r === "check-email") { note.textContent = "Account created. Check your email to confirm it, then sign in here."; ok(); return; } u = await uid(); await join(); }
            catch (e) { err.textContent = e.message; ok(); } };
          bi.onclick = () => go(false); bn.onclick = () => go(true); pw.onkeydown = e => { if (e.key === "Enter" && !bi.disabled) go(false); };
        }
        right.append(note, err);
      }
      if (!me) await joinCard(); else drawOn();
    }
  };

  // keep your public stats fresh while you study
  const tick = () => { if (!wantsOnline() || !Sync.config()) return; uid().then(u => u && pushStats(undefined, false)).catch(() => {}); };
  setTimeout(tick, 20000); setInterval(tick, 180000);
  addEventListener("visibilitychange", () => { if (document.hidden) tick(); });
  OC.friends = { pushStats, statsOf };
})();
