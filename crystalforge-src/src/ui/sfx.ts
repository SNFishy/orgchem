// Tiny Web Audio synth for interface sounds. Everything is generated, so there are no audio files.
import { store } from "../game/store";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
function ac(): AudioContext | null {
  const s = store.save.settings;
  if (!s.sound) return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  master!.gain.value = 0.25 * (s.volume ?? 0.6);
  return ctx;
}

function tone(freq: number, dur: number, opts: { type?: OscillatorType; gain?: number; at?: number; slide?: number; attack?: number } = {}) {
  const c = ac();
  if (!c || !master) return;
  const t0 = c.currentTime + (opts.at ?? 0);
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = opts.type ?? "sine";
  o.frequency.setValueAtTime(freq, t0);
  if (opts.slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * opts.slide), t0 + dur);
  const a = opts.attack ?? 0.005;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(opts.gain ?? 0.4, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(master);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}
function noise(dur: number, gain = 0.15, at = 0, hp = 2000) {
  const c = ac();
  if (!c || !master) return;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "highpass";
  f.frequency.value = hp;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(f).connect(g).connect(master);
  src.start(c.currentTime + at);
}

const PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const note = (base: number, step: number) => base * Math.pow(2, PENT[step % PENT.length] / 12) * Math.pow(2, Math.floor(step / PENT.length));

export const sfx = {
  click: () => tone(660, 0.05, { type: "triangle", gain: 0.12 }),
  tab: () => tone(520, 0.06, { type: "sine", gain: 0.1, slide: 1.3 }),
  lockPerfect: () => { tone(1320, 0.12, { type: "triangle", gain: 0.3 }); tone(1980, 0.14, { gain: 0.15, at: 0.03 }); },
  lockGood: () => tone(990, 0.1, { type: "triangle", gain: 0.22 }),
  lockMiss: () => tone(180, 0.16, { type: "sawtooth", gain: 0.08, slide: 0.6 }),
  ignite: () => { noise(0.5, 0.06, 0, 500); tone(90, 0.5, { type: "sawtooth", gain: 0.08, slide: 1.8, attack: 0.1 }); },
  chime: (i: number) => tone(note(523, i), 0.4, { type: "sine", gain: 0.16 }),
  reveal: (tier: number) => {
    const base = 392;
    for (let i = 0; i <= Math.min(5, tier + 1); i++) tone(note(base, i * 2), 0.32, { type: "triangle", gain: 0.16, at: i * 0.06 });
  },
  variant: (v: number) => {
    const base = [523, 659, 784, 880][v & 3];
    for (let i = 0; i < 6; i++) tone(note(base, i * 2), 0.5, { type: "sine", gain: 0.2, at: i * 0.07 });
    if (v >= 4) for (let i = 0; i < 8; i++) tone(2400 + Math.random() * 1800, 0.12, { gain: 0.08, at: 0.2 + i * 0.05 });
  },
  newEntry: () => { tone(784, 0.18, { type: "triangle", gain: 0.2 }); tone(1175, 0.3, { type: "triangle", gain: 0.2, at: 0.09 }); },
  coin: () => { tone(988, 0.08, { type: "square", gain: 0.05 }); tone(1319, 0.2, { type: "square", gain: 0.05, at: 0.07 }); },
  tap: () => { noise(0.07, 0.12, 0, 1500); tone(220 + Math.random() * 60, 0.08, { type: "square", gain: 0.05, slide: 0.5 }); },
  rankUp: () => [0, 2, 4, 5, 7].forEach((s, i) => tone(note(330, s), 0.45, { type: "triangle", gain: 0.22, at: i * 0.09 })),
  achievement: () => [0, 4, 7].forEach((s, i) => tone(note(440, s), 0.5, { type: "sine", gain: 0.2, at: i * 0.08 })),
  crack: (tier: number) => { noise(0.35, 0.14, 0, 900); for (let i = 0; i <= tier; i++) tone(note(523, i * 2), 0.35, { type: "triangle", gain: 0.16, at: 0.08 + i * 0.07 }); },
  fuse: () => { tone(110, 0.3, { type: "sawtooth", gain: 0.1, slide: 0.5 }); noise(0.25, 0.08, 0.02, 600); tone(1568, 0.6, { gain: 0.15, at: 0.18 }); },
  error: () => tone(160, 0.18, { type: "square", gain: 0.08 }),
};

/** Play sounds for game toasts so actions in the store don't need to know about audio. */
export function wireToastSounds() {
  store.toastListeners.add((t) => {
    if (t.kind === "rank") sfx.rankUp();
    else if (t.kind === "ach") sfx.achievement();
    else if (t.kind === "variant") sfx.variant(t.variant ?? 1);
    else if (t.kind === "mineral") sfx.newEntry();
  });
}
