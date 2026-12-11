// Calm generative ambient music: a slow pad that drifts between chords, with soft glassy bells.
// Everything is synthesised with Web Audio, so there are no audio files to download.
import { store } from "../game/store";
import { SCALES } from "../game/extras-data";

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let timer = 0;
let playing = false;
let step = 0;
const ROOTS = [57, 53, 60, 55]; // A, F, C, G (MIDI)
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

function ensure(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  out = ctx.createGain();
  out.gain.value = 0;
  // a simple feedback delay gives the bells some space
  const delay = ctx.createDelay(1.5);
  delay.delayTime.value = 0.42;
  const fb = ctx.createGain();
  fb.gain.value = 0.35;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2400;
  out.connect(ctx.destination);
  out.connect(delay);
  delay.connect(lp).connect(fb).connect(delay);
  lp.connect(ctx.destination);
  return ctx;
}

function pad(c: AudioContext, root: number, t: number, dur: number) {
  for (const iv of [0, 7, 12, 16]) {
    const o = c.createOscillator();
    const g = c.createGain();
    const f = c.createBiquadFilter();
    o.type = "sawtooth";
    o.frequency.value = hz(root - 12 + iv);
    o.detune.value = (Math.random() - 0.5) * 12;
    f.type = "lowpass";
    f.frequency.value = 500;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.025, t + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(out!);
    o.start(t);
    o.stop(t + dur + 0.1);
  }
}
function bell(c: AudioContext, midi: number, t: number) {
  const o = c.createOscillator();
  const o2 = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o2.type = "sine";
  o.frequency.value = hz(midi);
  o2.frequency.value = hz(midi) * 2.76; // a glassy inharmonic partial
  const g2 = c.createGain();
  g2.gain.value = 0.18;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
  o.connect(g);
  o2.connect(g2).connect(g);
  g.connect(out!);
  o.start(t);
  o2.start(t);
  o.stop(t + 2.8);
  o2.stop(t + 2.8);
}

function tick() {
  const c = ctx;
  if (!c || !playing) return;
  const s = store.save.settings;
  out!.gain.setTargetAtTime(s.music ? 0.9 * s.musicVolume : 0, c.currentTime, 0.4);
  const bar = 8; // seconds per chord
  const root = ROOTS[Math.floor(step / 4) % ROOTS.length];
  const t = c.currentTime + 0.05;
  if (step % 4 === 0) pad(c, root, t, bar + 1.5);
  const scale = SCALES[Math.floor(step / 16) % 2 ? "deep" : "calm"];
  const notes = Math.random() < 0.7 ? 1 + (Math.random() < 0.35 ? 1 : 0) : 0;
  for (let i = 0; i < notes; i++) bell(c, root + 12 + scale[Math.floor(Math.random() * scale.length)] + (Math.random() < 0.3 ? 12 : 0), t + Math.random() * 1.6);
  step++;
}

/** Start or stop the music to match settings. Needs a user gesture the first time. */
export function syncMusic() {
  const s = store.save.settings;
  if (s.music && !playing) {
    const c = ensure();
    if (!c) return;
    if (c.state === "suspended") void c.resume();
    playing = true;
    tick();
    timer = window.setInterval(tick, 2000);
  } else if (!s.music && playing) {
    playing = false;
    clearInterval(timer);
    if (ctx && out) out.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
  } else if (playing && ctx && out) {
    out.gain.setTargetAtTime(0.9 * s.musicVolume, ctx.currentTime, 0.3);
  }
}
