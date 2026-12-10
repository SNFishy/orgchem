// Study ambience screen.  await dv.view("_Scripts/ambience")
// A calm full-screen study mode: a slowly turning molecule, a focus timer, a soft background sound (made in the
// browser, no files) and a new molecule fact every few minutes.
if (typeof dv !== "undefined") {
  await dv.view("_Scripts/m3lib"); await dv.view("_Scripts/exlib");
  const X = window.ocEx, D = await X.data();
  const facts = D.motd.map(m => ({ t: m.name, d: m.blurb, sdf: m.sdf, ch: m.ch }));
  const root = dv.container.createDiv({ cls: "ex am" });
  let fi = Math.floor(Math.random() * facts.length), mode = 25, left = 25 * 60, run = false, tick = null, onBreak = false, rounds = 0;
  root.innerHTML = `<div class="am-scr"><div class="am-bg"></div><div class="am-3d"></div>
    <div class="am-top"><button class="am-b am-fs" title="Full screen">⛶ Full screen</button><button class="am-b am-snd">🔈 Sound off</button><input type="range" class="am-vol" min="0" max="100" value="35" title="Volume"><select class="am-kind"><option value="brown">Soft rain</option><option value="pink">Waves</option><option value="hum">Low hum</option></select></div>
    <div class="am-mid"><div class="am-lab">Focus</div><div class="am-time">25:00</div>
      <div class="am-ctl"><button class="am-b am-go">▶ Start</button><button class="am-b am-rs">↺</button><button class="am-b am-m" data-m="25">25 / 5</button><button class="am-b am-m" data-m="50">50 / 10</button></div>
      <div class="am-rounds"></div></div>
    <div class="am-fact"><div class="am-fk">Molecule</div><div class="am-ft"></div><div class="am-fd"></div></div></div>
    <div class="ex-note">Tip: press Full screen, then Esc to leave. The timer also counts your rounds today on this screen. Sounds are generated live (filtered noise), not recordings.</div>`;
  const scr = root.querySelector(".am-scr");
  const st = X.stage(root.querySelector(".am-3d"), 520);
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const show = async () => {
    const f = facts[fi % facts.length];
    root.querySelector(".am-ft").textContent = f.t; root.querySelector(".am-fd").textContent = f.d;
    const v = await st.show(f.sdf, { style: "ball", z: 0.85, spin: false });
    if (v) { try { v.setBackgroundColor(0x000000, 0); } catch (e) {} if (!document.body.classList.contains("oc-lk-still")) v.spin("y", 0.25); }
  };
  const paint = () => {
    root.querySelector(".am-time").textContent = fmt(left);
    root.querySelector(".am-lab").textContent = onBreak ? "Break" : "Focus";
    root.querySelector(".am-go").textContent = run ? "❚❚ Pause" : "▶ Start";
    root.querySelectorAll(".am-m").forEach(b => b.classList.toggle("is-on", Number(b.dataset.m) === mode));
    root.querySelector(".am-rounds").innerHTML = rounds ? "●".repeat(rounds) + ` <span>${rounds} round${rounds > 1 ? "s" : ""} done</span>` : "";
    scr.classList.toggle("is-break", onBreak);
  };
  const chime = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(); [660, 880].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = "sine"; g.gain.setValueAtTime(0.0001, c.currentTime + i * .25); g.gain.exponentialRampToValueAtTime(0.25, c.currentTime + i * .25 + .02); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i * .25 + 1.2); o.connect(g).connect(c.destination); o.start(c.currentTime + i * .25); o.stop(c.currentTime + i * .25 + 1.3); }); setTimeout(() => c.close(), 2500); } catch (e) {} };
  const step = () => {
    if (!root.isConnected) { clearInterval(tick); stopSound(); return; }
    left--; if (left % 240 === 0) { fi++; show(); }
    if (left <= 0) { chime(); if (!onBreak) rounds++; onBreak = !onBreak; left = (onBreak ? (mode === 25 ? 5 : 10) : mode) * 60; fi++; show(); }
    paint();
  };
  root.querySelector(".am-go").onclick = () => { run = !run; clearInterval(tick); if (run) tick = setInterval(step, 1000); paint(); };
  root.querySelector(".am-rs").onclick = () => { run = false; clearInterval(tick); onBreak = false; left = mode * 60; paint(); };
  root.querySelectorAll(".am-m").forEach(b => b.onclick = () => { mode = Number(b.dataset.m); run = false; clearInterval(tick); onBreak = false; left = mode * 60; paint(); });
  root.querySelector(".am-fs").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else scr.requestFullscreen && scr.requestFullscreen().catch(() => {}); };
  // sound: filtered noise generated with Web Audio
  let ac = null, gain = null, src = null;
  const stopSound = () => { try { src && src.stop(); ac && ac.close(); } catch (e) {} ac = src = gain = null; };
  const startSound = () => {
    stopSound(); ac = new (window.AudioContext || window.webkitAudioContext)();
    const kind = root.querySelector(".am-kind").value, n = ac.sampleRate * 4, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    let last = 0, b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1;
      if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
      else if (kind === "pink") { b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056; d[i] = (b0 + b1 + b2 + w * 0.05) * 0.9 * (0.55 + 0.45 * Math.sin(i / ac.sampleRate * Math.PI * 2 / 4)); }
      else d[i] = 0.35 * Math.sin(i / ac.sampleRate * 2 * Math.PI * 55) + 0.05 * w; }
    src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = kind === "hum" ? 300 : 900;
    gain = ac.createGain(); gain.gain.value = Number(root.querySelector(".am-vol").value) / 100 * 0.5;
    src.connect(f).connect(gain).connect(ac.destination); src.start();
  };
  const snd = root.querySelector(".am-snd");
  snd.onclick = () => { if (ac) { stopSound(); snd.textContent = "🔈 Sound off"; } else { startSound(); snd.textContent = "🔊 Sound on"; } };
  root.querySelector(".am-vol").oninput = e => { if (gain) gain.gain.value = Number(e.target.value) / 100 * 0.5; };
  root.querySelector(".am-kind").onchange = () => { if (ac) startSound(); };
  paint(); await show();
}
