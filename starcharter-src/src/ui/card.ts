// Trading cards: a PNG of a planet with its stats, framed by rarity and variant.
import { CODEX_BY_ID, TIERS, TRAIT_BY_ID, VARIANTS, type TraitId } from "../gen/catalog";
import { planetPortrait } from "../gen/texClient";
import { getGalaxies, planetCode, type PlanetDef } from "../gen/universe";
import type { SaveData } from "../game/types";

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

export async function renderCard(s: SaveData, p: PlanetDef, v: number, tier: number, traits: TraitId[]): Promise<HTMLCanvasElement> {
  const W = 750, H = 1050;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d")!;
  const tc = TIERS[tier].color;
  const vc = v ? VARIANTS[v].color : tc;
  // frame
  const frame = x.createLinearGradient(0, 0, W, H);
  if ((v & 3) === 3) ["#ff5c8a", "#ffb84a", "#fff36b", "#5fd39a", "#5ec8ff", "#b27cff"].forEach((col, i, a) => frame.addColorStop(i / (a.length - 1), col));
  else if ((v & 3) === 2) { frame.addColorStop(0, "#fff3b0"); frame.addColorStop(0.5, "#d49a1a"); frame.addColorStop(1, "#fff3b0"); }
  else if ((v & 3) === 1) { frame.addColorStop(0, "#ffffff"); frame.addColorStop(0.5, "#8c96a6"); frame.addColorStop(1, "#eef2f8"); }
  else { frame.addColorStop(0, tc); frame.addColorStop(1, "#1a2246"); }
  x.fillStyle = frame;
  roundRect(x, 0, 0, W, H, 42);
  x.fill();
  const bg = x.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#0d1430");
  bg.addColorStop(1, "#050812");
  x.fillStyle = bg;
  roundRect(x, 18, 18, W - 36, H - 36, 30);
  x.fill();
  // stars
  for (let i = 0; i < 160; i++) {
    x.fillStyle = `rgba(255,255,255,${Math.random() * 0.6})`;
    x.fillRect(30 + Math.random() * (W - 60), 30 + Math.random() * 520, 1.5, 1.5);
  }
  // glow + planet
  const g = x.createRadialGradient(W / 2, 320, 30, W / 2, 320, 330);
  g.addColorStop(0, vc + "88");
  g.addColorStop(1, vc + "00");
  x.fillStyle = g;
  x.fillRect(0, 0, W, 660);
  const img = await loadImg(await planetPortrait(p, 400, v));
  const sz = 460 * (img.width / Math.max(img.height, 1) > 1.2 ? 1.25 : 1);
  x.drawImage(img, W / 2 - sz / 2, 330 - (sz * img.height) / img.width / 2, sz, (sz * img.height) / img.width);
  if (v >= 4) {
    x.fillStyle = "#fff";
    for (let i = 0; i < 26; i++) star4(x, 80 + Math.random() * (W - 160), 70 + Math.random() * 500, 4 + Math.random() * 12);
  }
  // header
  x.textBaseline = "top";
  x.fillStyle = tc;
  x.font = "700 26px 'Space Grotesk', Inter, sans-serif";
  x.fillText(TIERS[tier].name.toUpperCase(), 50, 46);
  if (v) {
    x.fillStyle = vc;
    x.textAlign = "right";
    x.fillText(VARIANTS[v].name.toUpperCase(), W - 50, 46);
    x.textAlign = "left";
  }
  // name plate
  x.fillStyle = "rgba(255,255,255,0.06)";
  roundRect(x, 40, 600, W - 80, 130, 20);
  x.fill();
  x.fillStyle = "#ffffff";
  x.font = "700 46px 'Space Grotesk', Inter, sans-serif";
  x.fillText(fit(x, s.worlds[p.id]?.name || p.name, W - 120), 60, 618);
  x.fillStyle = "#a9b6d8";
  x.font = "500 26px Inter, sans-serif";
  x.fillText(fit(x, CODEX_BY_ID[p.codexId].name + (p.colossal ? " · Colossal" : ""), W - 120), 60, 678);
  // stats
  const stats: [string, string][] = [
    ["Radius", `${p.radius.toFixed(1)} R⊕`],
    ["Temp", `${p.temp} K`],
    ["Moons", `${p.moons.length}`],
    ["Day", `${p.day.toFixed(1)} h`],
    ["Gravity", `${(p.mass / (p.radius * p.radius)).toFixed(1)} g`],
    ["Rings", p.rings ? "Yes" : "No"],
  ];
  stats.forEach(([k, val], i) => {
    const cx = 60 + (i % 3) * 215, cy = 760 + Math.floor(i / 3) * 72;
    x.fillStyle = "#7f8bb0";
    x.font = "500 20px Inter, sans-serif";
    x.fillText(k, cx, cy);
    x.fillStyle = "#e8eeff";
    x.font = "700 28px 'Space Grotesk', Inter, sans-serif";
    x.fillText(val, cx, cy + 24);
  });
  // traits
  x.font = "600 20px Inter, sans-serif";
  let tx = 60;
  for (const t of traits.slice(0, 5)) {
    const label = `${TRAIT_BY_ID[t].icon} ${TRAIT_BY_ID[t].name}`;
    const w = x.measureText(label).width + 24;
    if (tx + w > W - 50) break;
    x.fillStyle = TRAIT_BY_ID[t].anomaly ? "rgba(178,124,255,0.25)" : "rgba(255,255,255,0.08)";
    roundRect(x, tx, 912, w, 36, 18);
    x.fill();
    x.fillStyle = "#e8eeff";
    x.fillText(label, tx + 12, 920);
    tx += w + 10;
  }
  // footer
  x.fillStyle = "#6f7ba0";
  x.font = "500 19px ui-monospace, Menlo, monospace";
  x.fillText(`${planetCode(p)} · ${getGalaxies(s.seed)[p.g].name}`, 50, 976);
  x.textAlign = "right";
  x.fillText(`STAR CHARTER · ${s.name}`.slice(0, 40), W - 50, 976);
  return c;
}

export async function downloadCard(s: SaveData, p: PlanetDef, v: number, tier: number, traits: TraitId[]) {
  const c = await renderCard(s, p, v, tier, traits);
  const a = document.createElement("a");
  a.href = c.toDataURL("image/png");
  a.download = `${(s.worlds[p.id]?.name || p.name).replace(/[^\w-]+/g, "_")}${v ? "_" + VARIANTS[v].key : ""}.png`;
  a.click();
}

function roundRect(x: CanvasRenderingContext2D, X: number, Y: number, w: number, h: number, r: number) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + w, Y, X + w, Y + h, r);
  x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r);
  x.arcTo(X, Y, X + w, Y, r);
  x.closePath();
}
function star4(x: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  x.beginPath();
  x.moveTo(cx, cy - r);
  x.quadraticCurveTo(cx, cy, cx + r, cy);
  x.quadraticCurveTo(cx, cy, cx, cy + r);
  x.quadraticCurveTo(cx, cy, cx - r, cy);
  x.quadraticCurveTo(cx, cy, cx, cy - r);
  x.fill();
}
function fit(x: CanvasRenderingContext2D, t: string, w: number) {
  while (x.measureText(t).width > w && t.length > 4) t = t.slice(0, -2);
  return t;
}
