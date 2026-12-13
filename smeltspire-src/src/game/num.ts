// Numbers: cash and prices can pass 1e308, so they are Decimals (mantissa + exponent).
// Ore values inside the factory stay ordinary numbers; the global multiplier is kept as a power of ten.
import Decimal from "break_infinity.js";
export { Decimal };
export type DecLike = Decimal | number | string;
export const D = (x: DecLike) => (x instanceof Decimal ? x : new Decimal(x));

const SUFFIX = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "UDc", "DDc", "TDc", "QaDc", "QiDc", "SxDc", "SpDc", "OcDc", "NoDc",
  "Vg", "UVg", "DVg", "TVg", "QaVg", "QiVg", "SxVg", "SpVg", "OcVg", "NoVg", "Tg", "UTg", "DTg", "TTg", "QaTg", "QiTg", "SxTg", "SpTg", "OcTg", "NoTg",
  "Qd", "UQd", "DQd", "TQd", "QaQd", "QiQd", "SxQd", "SpQd", "OcQd", "NoQd", "Qq", "UQq", "DQq", "TQq", "QaQq", "QiQq", "SxQq", "SpQq", "OcQq", "NoQq",
  "Sg", "USg", "DSg", "TSg", "QaSg", "QiSg", "SxSg", "SpSg", "OcSg", "NoSg", "St", "USt", "DSt", "TSt", "QaSt", "QiSt", "SxSt", "SpSt", "OcSt", "NoSt",
  "Og", "UOg", "DOg", "TOg", "QaOg", "QiOg", "SxOg", "SpOg", "OcOg", "NoOg", "Ng", "UNg", "DNg", "TNg", "QaNg", "QiNg", "SxNg", "SpNg", "OcNg", "NoNg", "Ce"];

export const numFmt = { mode: "suffix" as "suffix" | "sci" };

/** 1.23K, 45.6Qa, 7.89e1234 */
export function fmt(x: DecLike, digits = 3): string {
  const d = D(x);
  if (!isFinite(d.mantissa) || isNaN(d.mantissa)) return "∞";
  if (d.lt(0)) return "-" + fmt(d.neg(), digits);
  const e = d.exponent + Math.log10(Math.max(d.mantissa, 1e-300));
  if (d.eq(0)) return "0";
  if (e < 3) {
    const n = d.toNumber();
    return n < 10 && n % 1 ? n.toFixed(2).replace(/\.?0+$/, "") : Math.floor(n).toString();
  }
  const tier = Math.floor(e / 3);
  if (numFmt.mode === "sci" || tier >= SUFFIX.length) {
    const ex = Math.floor(e);
    return `${Math.pow(10, e - ex).toFixed(2)}e${ex}`;
  }
  const m = Math.pow(10, e - tier * 3);
  const s = m >= 100 ? m.toFixed(Math.max(0, digits - 3)) : m >= 10 ? m.toFixed(Math.max(0, digits - 2)) : m.toFixed(Math.max(0, digits - 1));
  return `${s.replace(/\.0+$/, "")}${SUFFIX[tier]}`;
}
export const money = (x: DecLike) => "$" + fmt(x);
/** log10 of a Decimal, safe for 0. */
export const lg = (x: DecLike) => { const d = D(x); return d.lte(0) ? -Infinity : d.log10(); };
export const pow10 = (e: number) => Decimal.pow(10, e);

export function fmtTime(ms: number): string {
  if (!isFinite(ms)) return "never";
  const s = Math.floor(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ${s % 60}s`;
  const h = Math.floor(m / 60);
  if (h < 48) return `${h}h ${m % 60}m`;
  const d = Math.floor(h / 24);
  return `${d}d ${h % 24}h`;
}
export function ordinal(n: number): string {
  const v = n % 100;
  if (v >= 11 && v <= 13) return n + "th";
  return n + (["th", "st", "nd", "rd"][n % 10] ?? "th");
}
export const pct = (x: number, d = 1) => (x * 100).toFixed(d) + "%";
export const int = (n: number) => Math.floor(n).toLocaleString("en-GB");
