// Tiny synthesised sound effects (no audio files).
let ctx: AudioContext | null = null;
export const sound = { on: localStorage.getItem("ss:sound") !== "0" };
export function setSound(on: boolean) { sound.on = on; localStorage.setItem("ss:sound", on ? "1" : "0"); }
type Kind = "place" | "remove" | "deny" | "buy" | "rebirth" | "prestige" | "crate" | "click";
const SPEC: Record<Kind, [number, number, number, OscillatorType]> = {
  place: [520, 0.06, 0.05, "triangle"], remove: [240, 0.08, 0.05, "square"], deny: [140, 0.12, 0.05, "sawtooth"], buy: [740, 0.08, 0.05, "triangle"],
  rebirth: [330, 0.5, 0.08, "sine"], prestige: [220, 0.9, 0.1, "sine"], crate: [880, 0.25, 0.06, "triangle"], click: [660, 0.03, 0.03, "sine"],
};
export function sfx(k: Kind) {
  if (!sound.on) return;
  try {
    ctx ??= new AudioContext();
    const [f, dur, vol, type] = SPEC[k];
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    if (k === "rebirth" || k === "prestige" || k === "crate") o.frequency.exponentialRampToValueAtTime(f * 2, ctx.currentTime + dur);
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch { /* no audio */ }
}
