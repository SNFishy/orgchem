// Focus timer.  await dv.view("_Scripts/focus")
// State lives in localStorage ("px-focus") so the timer survives switching notes; a small pill in the top trail
// shows it on every page. Sessions are saved to _Data/focus.json and earn 2 XP a minute.
if (typeof dv !== "undefined") {
  if (!window.PX) await dv.view("_Scripts/core");
  const PX = window.PX, esc = PX.esc, KEY = "px-focus", FILE = "_Data/focus.json", MIN_SAVE = 5;
  const mods = await PX.mods();
  const DEF = { run: false, mode: "focus", kind: "pomo", t0: 0, acc: 0, extra: 0, len: 25, brk: 5, lbrk: 15, every: 4, longOn: true, n: 0, brkNow: 0, auto: false, sound: true, awake: false, what: "", mod: "", todo: "", id: 0 };
  const get = () => Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}"));
  const put = s => localStorage.setItem(KEY, JSON.stringify(s));
  const el = s => s.acc + (s.run ? Date.now() - s.t0 : 0);
  const total = s => s.mode === "focus" ? (s.kind === "watch" ? 0 : s.len * 60000 + (s.extra || 0)) : (s.brkNow || s.brk) * 60000;
  const fmt = ms => { const x = Math.max(0, Math.round(ms / 1000)), h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60); return (h ? `${h}:${String(m).padStart(2, "0")}` : `${m}`) + `:${String(x % 60).padStart(2, "0")}`; };
  const hm = min => min >= 60 ? `${Math.floor(min / 60)}h ${String(Math.round(min % 60)).padStart(2, "0")}m` : `${Math.round(min)}m`;
  const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const PRESETS = [["Classic", 25, 5], ["Long", 50, 10], ["Short", 15, 3], ["Deep", 90, 15]];
  const root = dv.container.createDiv({ cls: "ot px-focus px-fo2" });
  let F = await PX.rj(FILE, []), ST = await PX.settings(), todos = (await PX.rj("_Data/todo.json", [])).filter(t => !t.done);
  let tab = localStorage.getItem("px-focus-tab") || "session";

  const beep = (n = 3) => { try { const C = window.pxAudio || (window.pxAudio = new (window.AudioContext || window.webkitAudioContext)()); for (let i = 0; i < n; i++) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = i === n - 1 ? 1175 : 880; o.connect(g); g.connect(C.destination); const t = C.currentTime + i * 0.28; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24); o.start(t); o.stop(t + 0.26); } } catch (e) {} };
  const primeAudio = () => { try { const C = window.pxAudio || (window.pxAudio = new (window.AudioContext || window.webkitAudioContext)()); if (C.state === "suspended") C.resume(); } catch (e) {} };
  const wake = async on => { try { if (on && navigator.wakeLock) window.pxWake = await navigator.wakeLock.request("screen"); else if (window.pxWake) { await window.pxWake.release(); window.pxWake = null; } } catch (e) {} };

  const save = async (s, min, manual) => {
    min = Math.round(min); if (min < (manual ? 1 : MIN_SAVE)) return false;
    F = await PX.rj(FILE, []); if (!manual && F.some(x => x.id === s.id)) return false;
    const todo = todos.find(t => String(t.id || t.text) === String(s.todo));
    F.push({ id: manual ? Date.now() : s.id, t: Date.now(), min, what: s.what || (todo ? todo.text : ""), m: s.mod, kind: manual ? "manual" : s.kind });
    await PX.wj(FILE, F);
    await PX.log({ k: "focus", m: s.mod || undefined, s: null, min, xp: min * PX.XP.focusMin }); PX.toastXP(min * PX.XP.focusMin);
    return true;
  };
  const startBreak = s => { s.n = (s.n || 0) + 1; const long = s.longOn && s.every > 0 && s.n % s.every === 0; Object.assign(s, { mode: "break", brkNow: long ? s.lbrk : s.brk, isLong: long, t0: Date.now(), acc: 0, extra: 0, run: true, id: 0 }); return long; };
  const toFocus = (s, run) => Object.assign(s, { mode: "focus", acc: 0, extra: 0, t0: Date.now(), run: !!run, id: run ? Date.now() : 0, brkNow: 0, isLong: false });

  const stats = () => {
    const D0 = new Date(); D0.setHours(0, 0, 0, 0); const d0 = D0.getTime(), goal = Number(ST.dailyMin) || 60;
    const byDay = {}; F.forEach(x => { const k = dayKey(x.t); byDay[k] = (byDay[k] || 0) + x.min; });
    const days = []; for (let i = 6; i >= 0; i--) { const t = d0 - i * 864e5; days.push({ t, min: byDay[dayKey(t)] || 0 }); }
    let streak = 0; for (let i = 0; i < 400; i++) { const m = byDay[dayKey(d0 - i * 864e5)] || 0; if (m >= goal) streak++; else if (i > 0) break; }
    const today = byDay[dayKey(d0)] || 0, week = days.reduce((a, d) => a + d.min, 0), all = F.reduce((a, x) => a + x.min, 0);
    const byMod = {}; F.filter(x => x.t >= d0 - 29 * 864e5).forEach(x => { const k = x.m || "—"; byMod[k] = (byMod[k] || 0) + x.min; });
    return { goal, days, streak, today, week, all, byMod, n: F.length, avg: F.length ? all / F.length : 0, todayN: F.filter(x => x.t >= d0).length };
  };

  const clockHTML = s => {
    const e = el(s), tot = total(s), watch = !tot, left = tot - e, col = s.mode === "focus" ? "#f5c542" : "#34d399";
    const pct = watch ? Math.round(100 * ((e / 60000) % 60) / 60) : Math.round(100 * Math.min(1, e / tot));
    const end = !watch && s.run ? new Date(Date.now() + left).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }) : "";
    const label = s.mode === "focus" ? (watch ? "stopwatch" : "focus") : (s.isLong ? "long break" : "break");
    return `${PX.ring(pct, 230, col)}<div class="px-fo-t"><span>${label}</span><b>${fmt(watch ? e : left)}</b><i>${end ? `ends ${end}` : s.run ? "" : e ? "paused" : "ready"}</i></div>`;
  };

  const draw = async () => {
    const s = get(), e = el(s), tot = total(s), watch = s.kind === "watch";
    if (s.run && tot && e >= tot) {
      if (s.sound) beep(s.mode === "focus" ? 3 : 2);
      if (s.mode === "focus") { await save(s, (s.len * 60000 + (s.extra || 0)) / 60000); const long = startBreak(s); if (!s.auto) { s.run = false; } new Notice(`⏱ Focus session done. ${long ? "Long break" : "Break"} time.`, 6000); }
      else { toFocus(s, s.auto); new Notice("☕ Break over. Back to it.", 6000); }
      put(s); return draw();
    }
    const X = stats(), cyc = s.longOn && s.every > 1 ? s.every : 0, doneInCyc = cyc ? (s.n % cyc) : 0;
    const focusing = s.mode === "focus", canSave = focusing && e >= MIN_SAVE * 60000;
    const step = (k, lab, v, unit, min, max, st = 1) => `<div class="px-fo-step"><span>${lab}</span><div><button data-k="${k}" data-d="${-st}" data-min="${min}" data-max="${max}">−</button><b>${v}<small>${unit}</small></b><button data-k="${k}" data-d="${st}" data-min="${min}" data-max="${max}">+</button></div></div>`;
    const tog = (k, lab, on, hint) => `<label class="px-fo-tog ${on ? "is-on" : ""}" title="${hint || ""}"><input type="checkbox" data-k="${k}" ${on ? "checked" : ""}><i></i><span>${lab}</span></label>`;
    const maxDay = Math.max(X.goal, ...X.days.map(d => d.min), 1);
    const panels = {
      session: `<div class="px-fo-f"><label>Module</label><div class="px-fo-mods"><button class="ot-chip ${!s.mod ? "is-on" : ""}" data-mod="">Any</button>${mods.map(m => `<button class="ot-chip ${s.mod === m.id ? "is-on" : ""}" data-mod="${m.id}">${m.emoji} ${m.id}</button>`).join("")}</div></div>
        <div class="px-fo-f"><label>What are you working on?</label><input class="px-fo-what" placeholder="e.g. EM problem sheet 4" value="${esc(s.what)}"></div>
        <div class="px-fo-f"><label>Or pick from your to-do list</label><select class="dropdown px-fo-todo"><option value="">No task</option>${todos.slice(0, 40).map(t => `<option value="${esc(t.id || t.text)}" ${String(s.todo) === String(t.id || t.text) ? "selected" : ""}>${esc((t.mod ? t.mod + " · " : "") + String(t.text || "").slice(0, 60))}</option>`).join("")}</select></div>
        <div class="px-fo-f"><label>Did some work away from the timer?</label><div class="px-fo-man"><input type="number" class="px-fo-min" min="1" max="600" placeholder="minutes"><button class="ot-btn px-sm px-fo-add">＋ Log it</button></div></div>`,
      options: `<div class="px-fo-f"><label>Timer type</label><div class="px-fo-mods"><button class="ot-chip ${!watch ? "is-on" : ""}" data-kind="pomo">🍅 Pomodoro</button><button class="ot-chip ${watch ? "is-on" : ""}" data-kind="watch">⏱ Stopwatch</button></div></div>
        ${watch ? `<p class="ot-muted px-fo-note">Stopwatch counts up with no limit. Press Finish when you stop and the time is saved.</p>` : `<div class="px-fo-f"><label>Presets</label><div class="px-fo-mods">${PRESETS.map(([n, a, b]) => `<button class="ot-chip ${s.len === a && s.brk === b ? "is-on" : ""}" data-a="${a}" data-b="${b}">${n} ${a}/${b}</button>`).join("")}</div></div>`}
        <div class="px-fo-steps">${watch ? "" : step("len", "Focus", s.len, "min", 5, 180, 5)}${step("brk", "Break", s.brk, "min", 1, 60)}${watch ? "" : step("lbrk", "Long break", s.lbrk, "min", 5, 90, 5) + step("every", "Long break every", s.every, "×", 2, 8)}${step("goal", "Daily goal", X.goal, "min", 15, 600, 15)}</div>
        <div class="px-fo-togs">${watch ? "" : tog("longOn", "Long breaks", s.longOn, "A longer break after every few sessions") + tog("auto", "Auto-start next", s.auto, "Breaks and the next focus session start by themselves")}${tog("sound", "Sound when done", s.sound)}${tog("awake", "Keep screen on", s.awake, "Stops the screen sleeping while the timer runs")}</div>`,
      stats: `<div class="px-fo-nums">${[[hm(X.today), "today"], [hm(X.week), "last 7 days"], [`🔥 ${X.streak}`, "goal streak"], [(Math.round(X.all / 6) / 10) + "h", "all time"], [X.n, "sessions"], [hm(X.avg), "average"]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>
        <div class="px-fo-week">${X.days.map(d => `<div class="${d.min >= X.goal ? "is-hit" : ""}" title="${hm(d.min)}"><em>${d.min ? hm(d.min) : ""}</em><span><i style="height:${Math.round(100 * d.min / maxDay)}%"></i></span><small>${new Date(d.t).toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2)}</small></div>`).join("")}</div>
        <div class="px-fo-bymod">${Object.entries(X.byMod).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => { const m = mods.find(q => q.id === k); return `<div><span>${m ? m.emoji + " " : ""}${esc(k === "—" ? "No module" : k)}</span>${PX.bar(v, Math.max(...Object.values(X.byMod)), m && m.color)}<b>${hm(v)}</b></div>`; }).join("") || `<p class="ot-muted">Finish a session to see where your time goes.</p>`}</div>`,
      log: `<div class="px-fo-log2">${F.slice(-14).reverse().map(x => `<div><span>${new Date(x.t).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</span><b>${hm(x.min)}</b><em>${esc(x.m || "")}${x.m && x.what ? " · " : ""}${esc(x.what || "")}${x.kind === "manual" ? " (logged by hand)" : ""}</em><button class="px-fo-del" data-id="${x.id}" title="Delete this session">✕</button></div>`).join("") || `<p class="ot-muted">No sessions yet. Sessions of ${MIN_SAVE} minutes or more are saved here.</p>`}</div>`
    };
    root.classList.toggle("is-break", !focusing); root.classList.toggle("is-run", s.run);
    const zen = root.classList.contains("is-zen");
    root.innerHTML = `<div class="px-fo-main">
        <div class="px-fo-clock ${s.mode}">${clockHTML(s)}</div>
        ${cyc && !watch ? `<div class="px-fo-dots" title="Sessions until the long break">${Array.from({ length: cyc }, (_, i) => `<i class="${i < doneInCyc || (!focusing && doneInCyc === 0 && s.n > 0) ? "is-on" : i === doneInCyc && focusing && (s.run || e) ? "is-now" : ""}"></i>`).join("")}</div>` : ""}
        <div class="px-fo-ctl"><button class="ot-btn is-main px-fo-go">${s.run ? "⏸ Pause" : e ? "▶ Resume" : focusing ? "▶ Start focus" : "▶ Start break"}</button>
          ${focusing && !watch ? `<button class="ot-btn px-fo-plus" title="Add 5 minutes to this session">+5 min</button>` : ""}
          ${focusing ? (canSave ? `<button class="ot-btn is-good px-fo-fin">✓ Finish and save</button>` : "") : `<button class="ot-btn px-fo-skip">⏭ Skip break</button>`}
          ${focusing && (e || s.run) && !watch ? `<button class="ot-btn px-fo-skip" title="End this session now and go to the break">⏭ Break now</button>` : ""}
          ${e || s.run || s.n ? `<button class="ot-btn px-fo-reset" title="Stop without saving and reset the cycle">↺ Reset</button>` : ""}
          <button class="ot-btn px-fo-zen" title="Hide everything except the clock">${zen ? "✕ Exit zen" : "⛶ Zen"}</button></div>
        <div class="px-fo-goal"><div><span>Today <b>${hm(X.today)}</b> of ${hm(X.goal)}</span><span>${X.today >= X.goal ? "🎯 goal hit" : `${hm(X.goal - X.today)} to go`} · ${X.todayN} session${X.todayN === 1 ? "" : "s"}</span></div>${PX.bar(Math.min(X.today, X.goal), X.goal, X.today >= X.goal ? "#34d399" : "")}</div>
      </div>
      <div class="px-fo-side"><div class="px-fo-tabs">${[["session", "🎯 Session"], ["options", "⚙ Options"], ["stats", "📊 Stats"], ["log", "🗒 Log"]].map(([k, l]) => `<button class="${tab === k ? "is-on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div><div class="px-fo-panel">${panels[tab] || panels.session}</div></div>`;
    const $ = q => root.querySelector(q), $$ = q => root.querySelectorAll(q), on = (q, f) => { const x = $(q); if (x) x.onclick = f; };
    const upd = f => { const s = get(); f(s); put(s); draw(); };
    on(".px-fo-go", () => { primeAudio(); const s = get(); if (s.run) { s.acc = el(s); s.run = false; wake(false); } else { s.run = true; s.t0 = Date.now(); if (!s.id && s.mode === "focus") s.id = Date.now(); if (s.awake) wake(true); } put(s); draw(); });
    on(".px-fo-plus", () => upd(s => { s.extra = (s.extra || 0) + 300000; }));
    on(".px-fo-fin", async () => { const s = get(); await save(s, el(s) / 60000); if (s.kind === "watch") { toFocus(s, false); } else { startBreak(s); if (!s.auto) s.run = false; } put(s); draw(); });
    $$(".px-fo-skip").forEach(b => b.onclick = async () => { const s = get(); if (s.mode === "focus") { await save(s, el(s) / 60000); startBreak(s); } else toFocus(s, false); put(s); draw(); });
    on(".px-fo-reset", () => { wake(false); upd(s => Object.assign(s, { run: false, acc: 0, extra: 0, mode: "focus", id: 0, n: 0, brkNow: 0, isLong: false })); });
    on(".px-fo-zen", () => { root.classList.toggle("is-zen"); draw(); });
    $$(".px-fo-tabs button").forEach(b => b.onclick = () => { tab = b.dataset.tab; localStorage.setItem("px-focus-tab", tab); draw(); });
    $$("[data-mod]").forEach(b => b.onclick = () => upd(s => { s.mod = b.dataset.mod; }));
    $$("[data-kind]").forEach(b => b.onclick = () => upd(s => { if (s.kind !== b.dataset.kind) Object.assign(s, { kind: b.dataset.kind, run: false, acc: 0, extra: 0, mode: "focus", id: 0 }); }));
    $$("[data-a]").forEach(b => b.onclick = () => upd(s => { s.len = Number(b.dataset.a); s.brk = Number(b.dataset.b); s.lbrk = Math.min(30, s.brk * 3); }));
    $$(".px-fo-step button").forEach(b => b.onclick = async () => { const k = b.dataset.k, d = Number(b.dataset.d), lo = Number(b.dataset.min), hi = Number(b.dataset.max); if (k === "goal") { ST = await PX.settings(); ST.dailyMin = Math.min(hi, Math.max(lo, (Number(ST.dailyMin) || 60) + d)); await PX.saveSettings(ST); return draw(); } upd(s => { s[k] = Math.min(hi, Math.max(lo, (Number(s[k]) || 0) + d)); }); });
    $$(".px-fo-tog input").forEach(c => c.onchange = () => upd(s => { s[c.dataset.k] = c.checked; if (c.dataset.k === "awake") wake(c.checked && s.run); if (c.dataset.k === "sound" && c.checked) { primeAudio(); beep(1); } }));
    const w = $(".px-fo-what"); if (w) w.onchange = () => { const s = get(); s.what = w.value; put(s); };
    const td = $(".px-fo-todo"); if (td) td.onchange = () => { const s = get(); s.todo = td.value; const t = todos.find(t => String(t.id || t.text) === td.value); if (t && t.mod && mods.some(m => m.id === t.mod)) s.mod = t.mod; put(s); draw(); };
    on(".px-fo-add", async () => { const v = Number($(".px-fo-min").value); if (!(v >= 1 && v <= 600)) return new Notice("Type the number of minutes first."); await save(get(), v, true); draw(); });
    $$(".px-fo-del").forEach(b => { b.onclick = async () => { if (!b.classList.contains("is-sure")) { b.classList.add("is-sure"); b.textContent = "Delete?"; return; } F = (await PX.rj(FILE, [])).filter(x => String(x.id) !== b.dataset.id); await PX.wj(FILE, F); draw(); }; });
  };
  await draw();
  const iv = setInterval(() => {
    if (!root.isConnected) return clearInterval(iv);
    const s = get(); if (!s.run) return;
    const tot = total(s); if (tot && el(s) >= tot) return draw();
    const c = root.querySelector(".px-fo-clock"); if (c) c.innerHTML = clockHTML(s);
    if (!root.querySelector(".px-fo-fin") && s.mode === "focus" && el(s) >= MIN_SAVE * 60000 && el(s) < MIN_SAVE * 60000 + 1500) draw();
  }, 1000);
}
