// "Where to find it" hints for things you haven't found yet.
import { ARCHETYPES, ARCH_BY_ID, type ArchetypeId } from "../gen/catalog";
import { CREATURES, CREATURE_ARCH, MINERALS, MINERAL_ARCH, MOON_TYPES, RING_STYLES, SEEDS, mutationOf } from "../gen/collect";

const list = (a: string[]) => (a.length <= 1 ? a.join("") : `${a.slice(0, -1).join(", ")} or ${a[a.length - 1]}`);
const archNames = (ids: string[]) => list(ids.slice(0, 4).map((a) => ARCH_BY_ID[a as ArchetypeId]?.name.toLowerCase() ?? a));
const rare = (r: number) => (r >= 5 ? " Extremely rare." : r >= 3 ? " Rare: keep scanning." : "");

export function findHint(ref: string): string {
  const [k, a] = ref.split(":");
  const id = Number(a);
  if (k === "mut") { const m = mutationOf(id); return `About 1 in 30 finds and harvests is mutated.${m ? rare(m.rarity) : ""}`; }
  if (k === "moon") return `Orbits worlds in any galaxy. Systems with big moon families give more chances.${rare(MOON_TYPES[id]?.rarity ?? 0)}`;
  if (k === "cr") {
    const c = CREATURES[id];
    const archs = ARCHETYPES.filter((x) => CREATURE_ARCH[x.id] === c?.where).map((x) => x.id);
    return `Lives on ${archNames(archs)} worlds.${rare(c?.rarity ?? 0)}`;
  }
  if (k === "min") {
    const m = MINERALS[id];
    const archs = Object.entries(MINERAL_ARCH).filter(([, b]) => b.includes(m?.base ?? -1)).map(([x]) => x);
    return `Found on ${archNames(archs)} worlds.${rare(m?.rarity ?? 0)}`;
  }
  if (k === "ring") return `Found around ringed worlds, most often gas and ice giants.${rare(RING_STYLES[id]?.rarity ?? 0)}`;
  if (k === "seed") return `Drops from about 1 in 5 newly charted systems.${SEEDS[id]?.rarity === 6 ? " Secret seeds are the rarest drop of all." : rare(SEEDS[id]?.rarity ?? 0)}`;
  return "Not found yet.";
}
