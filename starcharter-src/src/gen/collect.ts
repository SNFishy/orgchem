// Catalogues for the collection layer: mutations, seeds and mini planets, moons, creatures,
// minerals, ring styles, constellations, mythic and seasonal worlds, hybrids, lore, card frames,
// museum pedestals and collectors. Everything is deterministic from ids so saves stay tiny.
import { hash32, Rng } from "./rng";
import { ARCHETYPES, ARCH_BY_ID, morphsFor, type ArchetypeId } from "./catalog";
import type { PlanetDef } from "./universe";

export const RARITIES = [
  { id: 0, name: "Common", color: "#9fb3c8" },
  { id: 1, name: "Uncommon", color: "#5fd39a" },
  { id: 2, name: "Rare", color: "#4ea8ff" },
  { id: 3, name: "Epic", color: "#b27cff" },
  { id: 4, name: "Legendary", color: "#ffc247" },
  { id: 5, name: "Mythic", color: "#ff5c8a" },
  { id: 6, name: "Secret", color: "#e8e8e8" },
] as const;
export const rarityName = (r: number) => RARITIES[Math.min(6, r)].name;
export const rarityColor = (r: number) => RARITIES[Math.min(6, r)].color;

const pickW = <T,>(rng: Rng, items: T[], w: (t: T) => number): T => {
  const tot = items.reduce((a, t) => a + w(t), 0);
  let x = rng.next() * tot;
  for (const t of items) if ((x -= w(t)) < 0) return t;
  return items[items.length - 1];
};

// ---------------------------------------------------------------- mutations
/** pattern: how the texture is changed. 0 veins, 1 spots, 2 frost, 3 bands, 4 aura, 5 facets, 6 swirl, 7 speckle, 8 invert, 9 hue */
export interface Mutation { id: number; key: string; name: string; rarity: number; color: string; pattern: number; icon: string; blurb: string; mult: number }
const MUT_RAW: [string, number, string, number, string, string][] = [
  // name, rarity, color, pattern, icon, blurb
  ["Molten", 0, "#ff7a2f", 0, "🔥", "Rivers of magma glow through cracks in the crust."],
  ["Frosted", 0, "#cfefff", 2, "❄️", "A skin of frost crystals covers everything."],
  ["Spotted", 0, "#ffd36b", 1, "🟡", "Strange round blotches dot the surface."],
  ["Striped", 0, "#ffffff", 3, "〰️", "Bold stripes wrap the world from pole to pole."],
  ["Glowing", 0, "#9fffcf", 4, "💡", "A soft halo surrounds the whole planet."],
  ["Rusty", 0, "#c0582c", 1, "🟠", "Iron oxide has stained it a deep rust."],
  ["Mossy", 0, "#6fcf5a", 1, "🌿", "Patches of green moss cling to every surface."],
  ["Sandy", 0, "#e8c88a", 7, "🏜️", "Golden sand has blown over everything."],
  ["Smoky", 0, "#77707a", 6, "💨", "Smoke swirls endlessly through the sky."],
  ["Salted", 0, "#f2f2f2", 7, "🧂", "White salt crusts sparkle in the light."],
  ["Muddy", 0, "#7a5a3a", 1, "🟤", "Thick mud flats cover the lowlands."],
  ["Pale", 0, "#e6e6f0", 9, "🤍", "All of its colour has drained away."],
  ["Inky", 0, "#30304a", 6, "🖋️", "Dark ink-like clouds pool in the valleys."],
  ["Windswept", 0, "#bcd6e6", 3, "🌬️", "Endless winds carve long streaks across it."],
  ["Sunburnt", 0, "#ff9b5a", 9, "☀️", "Scorched orange by a harsh sun."],
  ["Electric", 1, "#7fd0ff", 0, "⚡", "Lightning crawls over the surface in veins."],
  ["Toxic", 1, "#a8ff3a", 1, "☣️", "Bubbling green pools leak from below."],
  ["Bubbly", 1, "#ff9fe0", 1, "🫧", "Huge bubbles of gas rise and pop."],
  ["Coral", 1, "#ff7f7f", 5, "🪸", "Branching coral reefs grow across its face."],
  ["Mirror", 1, "#dfe8f5", 8, "🪞", "Its colours are reflected inside out."],
  ["Sparkling", 1, "#fff3a0", 7, "✨", "Glitter-like crystals catch every ray of light."],
  ["Thorny", 1, "#3f8f3a", 5, "🌵", "Spiny ridges jut out of the ground."],
  ["Candy", 1, "#ff8ad8", 3, "🍬", "Pastel pink and white swirls, like a sweet."],
  ["Honeyed", 1, "#ffb52e", 6, "🍯", "Amber goo flows slowly over the land."],
  ["Ashfall", 1, "#5a5a5a", 7, "🌋", "Volcanic ash rains down without end."],
  ["Neon", 1, "#3affd8", 0, "🟩", "Neon lines trace the planet's fault lines."],
  ["Cloudy", 1, "#ffffff", 6, "☁️", "Pillowy white clouds hide the surface."],
  ["Crystal", 2, "#b6f0ff", 5, "💎", "Huge crystal facets cover the surface."],
  ["Galactic", 2, "#9a6bff", 6, "🌌", "A tiny galaxy swirls in its clouds."],
  ["Starry", 2, "#ffffff", 7, "⭐", "The night side glitters like a starfield."],
  ["Ghostly", 2, "#c9f7ff", 4, "👻", "Faint, translucent and eerily quiet."],
  ["Plasma", 2, "#ff4fd8", 0, "🌀", "Pink plasma arcs between the poles."],
  ["Jade", 2, "#3fd18a", 5, "🟢", "Polished green stone covers the crust."],
  ["Lunar", 2, "#d9d9e6", 1, "🌙", "Covered in perfect pale craters."],
  ["Blossom", 2, "#ffb3d1", 1, "🌸", "Pink blossoms carpet the entire world."],
  ["Thunder", 2, "#ffe14a", 0, "🌩️", "Storms of golden lightning never stop."],
  ["Prismatic", 2, "#ff9fe0", 9, "🔮", "Its colours shift as it turns."],
  ["Obsidian", 3, "#4a2a6a", 5, "🖤", "Black volcanic glass with violet seams."],
  ["Aurora", 3, "#7dffb5", 4, "🌈", "Curtains of aurora wrap it completely."],
  ["Nebula", 3, "#ff6bd0", 6, "🌫️", "It sits inside its own glowing nebula."],
  ["Solar", 3, "#ffcf4a", 4, "🌞", "It shines almost like a small sun."],
  ["Abyss", 3, "#1a2a6a", 8, "🌑", "Deep blue darkness with something glowing below."],
  ["Radiant", 3, "#fffbe0", 4, "💫", "Brilliant white light pours off it."],
  ["Celestial", 3, "#a8c8ff", 7, "🪐", "Constellations glow on its surface."],
  ["Void-touched", 4, "#5a2aff", 8, "🕳️", "The void has started to eat at its edges."],
  ["Phoenix", 4, "#ff5a2a", 0, "🐦‍🔥", "Burning wings of fire circle the planet."],
  ["Diamond", 4, "#e8fbff", 5, "💠", "Every surface is cut diamond."],
  ["Eclipse", 4, "#ff9a3a", 4, "🌘", "A permanent ring of eclipse fire surrounds it."],
  ["Singularity", 5, "#d0b0ff", 6, "⚫", "Space bends around it like a black hole."],
  ["Genesis", 5, "#ffffff", 9, "🌟", "A newborn world still glowing from creation."],
];
const MUT_W = [10, 5, 2, 0.7, 0.2, 0.05];
const MUT_MULT = [1.5, 2.2, 3.5, 6, 12, 30];
export const MUTATIONS: Mutation[] = MUT_RAW.map(([name, rarity, color, pattern, icon, blurb], i) => ({
  id: i + 1, key: name.toLowerCase().replace(/[^a-z]/g, ""), name, rarity, color, pattern, icon, blurb, mult: MUT_MULT[rarity],
}));
export const mutationOf = (id: number | undefined) => (id ? MUTATIONS[id - 1] : undefined);
/** Base chance any find is mutated. */
export const MUTATION_ODDS = 30;
export function rollMutation(rng: Rng, luck = 1, forced = false): number {
  if (!forced && rng.next() > luck / MUTATION_ODDS) return 0;
  // luck tilts the weights toward rarer mutations a little
  return pickW(rng, MUTATIONS, (m) => MUT_W[m.rarity] * (m.rarity >= 2 ? Math.min(3, luck) : 1)).id;
}

// ---------------------------------------------------------------- sizes, void, editions
export const SIZES = [
  { id: 0, name: "Normal", mult: 1, scale: 1 },
  { id: 1, name: "Tiny", mult: 2, scale: 0.6, odds: 30 },
  { id: 2, name: "Huge", mult: 6, scale: 1.35, odds: 150 },
  { id: 3, name: "Titanic", mult: 40, scale: 1.7, odds: 2000 },
] as const;
export const VOID_ODDS = 20000;
export const MINT_GRADE = 95;

// ---------------------------------------------------------------- seeds & mini planets
export interface Seed { id: number; name: string; rarity: number; icon: string; color: string; arch: ArchetypeId[]; grow: number; blurb: string }
const SEED_RAW: [string, number, string, string, ArchetypeId[], string][] = [
  ["Pebble Seed", 0, "🪨", "#9a979e", ["barren", "desert"], "Grows little grey rocks. Everyone starts here."],
  ["Dune Seed", 0, "🏜️", "#e8c88a", ["desert"], "A dry husk that sprouts sandy worlds."],
  ["Puddle Seed", 0, "💧", "#4ea8ff", ["ocean"], "Plant it and a tiny ocean wells up."],
  ["Sprout Seed", 0, "🌱", "#5fd39a", ["terran", "jungle"], "The classic green mini world."],
  ["Snowdrop Seed", 0, "❄️", "#cfefff", ["ice", "tundra"], "Frosty seeds that grow snowballs."],
  ["Ember Seed", 0, "🔥", "#ff7a2f", ["lava"], "Warm to the touch. Grows little lava balls."],
  ["Bubble Seed", 0, "🫧", "#ffb3e6", ["gas"], "Floats away if you don't plant it fast."],
  ["Moss Seed", 0, "🌿", "#6fcf5a", ["jungle", "tundra"], "Fuzzy green spores."],
  ["Clay Seed", 0, "🏺", "#c0582c", ["desert", "iron"], "Earthy and reliable."],
  ["Mist Seed", 0, "🌫️", "#bcd6e6", ["icegiant"], "Grows soft, misty baby giants."],
  ["Acorn Seed", 0, "🌰", "#a0703a", ["terran"], "A nutty seed with a tiny planet inside."],
  ["Gravel Seed", 0, "⚫", "#77707a", ["barren", "carbon"], "Dark and dusty."],
  ["Coral Seed", 1, "🪸", "#ff7f7f", ["ocean", "living"], "Grows reef-covered waterworlds."],
  ["Thunder Seed", 1, "⚡", "#ffe14a", ["gas", "toxic"], "Crackles quietly in its packet."],
  ["Frost Seed", 1, "🧊", "#a8e0ff", ["ice", "icegiant"], "Colder than space itself."],
  ["Magma Seed", 1, "🌋", "#ff4a1a", ["lava", "iron"], "Leaks a little lava when squeezed."],
  ["Toxin Seed", 1, "☣️", "#a8ff3a", ["toxic"], "Handle with gloves."],
  ["Jungle Seed", 1, "🌴", "#2f9f4a", ["jungle"], "Grows dense green mini worlds."],
  ["Storm Seed", 1, "🌀", "#7fa8ff", ["gas", "icegiant"], "Spins on its own."],
  ["Rust Seed", 1, "🔩", "#b0603a", ["iron"], "Heavy and metallic."],
  ["Glass Seed", 1, "🔍", "#d9f2ff", ["crystal", "barren"], "Clear as glass."],
  ["Eyelet Seed", 1, "👁️", "#ffb070", ["eyeball"], "Grows tidally locked eye worlds."],
  ["Crystal Seed", 2, "💎", "#b6f0ff", ["crystal"], "A seed made of pure crystal."],
  ["Carbon Seed", 2, "🖤", "#3a3a44", ["carbon"], "Grows diamond-rich mini worlds."],
  ["Bloom Seed", 2, "🌸", "#ffb3d1", ["living", "jungle"], "Smells of alien flowers."],
  ["Aurora Seed", 2, "🌈", "#7dffb5", ["icegiant", "tundra"], "Shimmers green at night."],
  ["Lantern Seed", 2, "🏮", "#ffcf4a", ["city"], "Grows worlds with tiny city lights."],
  ["Shard Seed", 2, "🔷", "#7fa8ff", ["shattered"], "Grows worlds that are already broken."],
  ["Cyclone Seed", 2, "🌪️", "#9ad0ff", ["gas"], "Grows giants with huge storms."],
  ["Geode Seed", 2, "🪨", "#c08aff", ["crystal", "iron"], "Rough outside, sparkling inside."],
  ["Tidal Seed", 2, "🌊", "#3a7fff", ["ocean", "eyeball"], "Sloshes when you shake it."],
  ["Nebula Seed", 3, "🌌", "#9a6bff", ["gas", "icegiant", "living"], "Contains a speck of nebula."],
  ["Lumen Seed", 3, "💡", "#fffbe0", ["city", "living"], "Glows in the dark."],
  ["Obsidian Seed", 3, "🌑", "#4a2a6a", ["lava", "carbon"], "Black volcanic glass."],
  ["Comet Seed", 3, "☄️", "#bfe8ff", ["ice", "barren"], "Trails a tiny tail of ice."],
  ["Heart Seed", 3, "💗", "#ff6bd0", ["living"], "Beats slowly, like a heart."],
  ["Clockwork Seed", 3, "⚙️", "#c0a060", ["city", "iron"], "Ticks. Nobody knows why."],
  ["Prism Seed", 3, "🔮", "#ff9fe0", ["crystal", "shattered"], "Splits light into rainbows."],
  ["Tempest Seed", 3, "🌩️", "#5a7aff", ["gas", "toxic"], "Rumbles with thunder."],
  ["Solar Seed", 4, "🌞", "#ffcf4a", ["lava", "desert", "gas"], "Warm as a tiny sun."],
  ["Eclipse Seed", 4, "🌘", "#ff9a3a", ["eyeball", "shattered"], "Half light, half shadow."],
  ["Starlight Seed", 4, "⭐", "#ffffff", ["crystal", "icegiant"], "Collected from a dying star."],
  ["Celestial Seed", 4, "🪐", "#a8c8ff", ["gas", "living", "city"], "Grows worlds with rings and moons."],
  ["Dragon Seed", 4, "🐉", "#ff4a4a", ["lava", "jungle"], "Hot, scaly and very rare."],
  ["Phoenix Seed", 5, "🐦‍🔥", "#ff5a2a", ["lava", "living"], "Reborn from its own ashes."],
  ["Galaxy Seed", 5, "🌠", "#b27cff", ["gas", "crystal", "living", "city"], "There is a whole galaxy inside."],
  ["Genesis Seed", 5, "🌟", "#fff6c0", ["terran", "ocean", "living"], "Said to have seeded the first worlds."],
  ["Void Seed", 6, "🕳️", "#2a1a4a", ["shattered", "carbon"], "Secret. It shouldn't exist."],
  ["Paradox Seed", 6, "♾️", "#e8e8e8", ["crystal", "eyeball"], "Secret. It grew before it was planted."],
  ["Origin Seed", 6, "🫧", "#fff", ["living", "terran", "gas"], "Secret. The seed every seed came from."],
];
/** grow time in minutes per rarity */
export const GROW_MIN = [5, 15, 45, 120, 240, 480, 720];
export const SEEDS: Seed[] = SEED_RAW.map(([name, rarity, icon, color, arch, blurb], i) => ({ id: i, name, rarity, icon, color, arch, grow: GROW_MIN[rarity], blurb }));
/** drop weights per seed rarity when a seed drops while scanning */
export const SEED_DROP_W = [60, 25, 10, 4, 0.9, 0.1, 0.012];
export const SEED_DROP_CHANCE = 1 / 5;
export function rollSeed(rng: Rng, luck = 1, minRarity = 0): number {
  const pool = SEEDS.filter((s) => s.rarity >= minRarity);
  return pickW(rng, pool, (s) => (SEED_DROP_W[s.rarity] / SEEDS.filter((x) => x.rarity === s.rarity).length) * (s.rarity >= 3 ? Math.min(3, luck) : 1)).id;
}
export const MINIS_PER_SEED = 1000;
export const MINI_TOTAL = SEEDS.length * MINIS_PER_SEED; // 50,000
/** rarity of mini planet idx within a seed (the mini's own tier, 0..5; secret seeds give 6) */
const MINI_TIER_W = [50, 25, 13, 7, 4, 1];
export function miniTier(seedId: number, idx: number): number {
  if (SEEDS[seedId].rarity === 6) return 6;
  // deterministic ladder: the first entries are common and the tail is rare
  const t = idx / MINIS_PER_SEED;
  let acc = 0;
  const tot = MINI_TIER_W.reduce((a, b) => a + b, 0);
  for (let i = 0; i < MINI_TIER_W.length; i++) {
    acc += MINI_TIER_W[i] / tot;
    if (t < acc) return i;
  }
  return 5;
}
export function rollMiniIdx(rng: Rng, seedId: number, luck = 1): number {
  // pick a tier first, then an index inside that tier's band
  const tiers = SEEDS[seedId].rarity === 6 ? [6] : [0, 1, 2, 3, 4, 5];
  const tier = tiers.length === 1 ? 6 : pickW(rng, tiers, (t) => MINI_TIER_W[t] * (t >= 3 ? Math.min(2.5, luck) : 1));
  const band = miniBand(seedId, tier);
  return band[0] + Math.floor(rng.next() * (band[1] - band[0]));
}
const bandCache = new Map<string, [number, number]>();
export function miniBand(seedId: number, tier: number): [number, number] {
  const k = `${seedId}:${tier}`;
  let b = bandCache.get(k);
  if (!b) {
    let lo = -1, hi = 0;
    for (let i = 0; i < MINIS_PER_SEED; i++) if (miniTier(seedId, i) === tier) { if (lo < 0) lo = i; hi = i + 1; }
    b = [Math.max(0, lo), hi];
    bandCache.set(k, b);
  }
  return b;
}
const MINI_A = ["Pip", "Bo", "Mo", "Zu", "Li", "Ki", "Nu", "Fi", "Wo", "Pa", "Ru", "To", "Gi", "Ya", "Vo", "Su", "Do", "Xi", "Ce", "Ha", "Lo", "Mi", "Qu", "Te"];
const MINI_B = ["bble", "nko", "mble", "zzle", "ppy", "ndle", "rlo", "tsy", "mmo", "ggle", "dget", "nnet", "ffin", "sko", "lly", "dle", "mp", "rk", "nx", "lio", "tto", "bbin"];
export function miniName(seedId: number, idx: number): string {
  const r = new Rng(hash32("mininame", seedId, idx));
  return `${r.pick(MINI_A)}${r.pick(MINI_B)}${idx % 7 === 0 ? "" : " " + (idx % 97 + 1)}`;
}
const miniCache = new Map<number, PlanetDef>();
/** A tiny pseudo planet so the existing texture and portrait code can draw minis. */
export function miniPlanet(seedId: number, idx: number): PlanetDef {
  const key = seedId * MINIS_PER_SEED + idx;
  let p = miniCache.get(key);
  if (p) return p;
  const seed = SEEDS[seedId];
  const r = new Rng(hash32("mini", seedId, idx));
  const arch = ARCH_BY_ID[r.pick(seed.arch)];
  const sub = r.pick(arch.subtypes);
  const kind = sub.look.kind === "gas" ? "gas" : "terrain";
  const tier = miniTier(seedId, idx);
  const morphs = morphsFor(kind);
  const morph = morphs[Math.min(morphs.length - 1, Math.floor(r.next() * (4 + tier * 2)))];
  const ringy = r.chance(arch.giant ? 0.5 : 0.12 + tier * 0.05);
  p = {
    id: `mini-${seedId}-${idx}`, g: -1, s: -1, p: idx, seed: hash32("miniseed", seedId, idx), name: miniName(seedId, idx),
    archetype: arch.id, subtype: sub.key, codexId: `${arch.id}.${sub.key}.${morph.key}`,
    radius: 0.2, mass: 0.01, orbit: 0, period: 0, day: 0, temp: 0, atmosphere: "", tilt: 0,
    rings: ringy ? { inner: 1.3, outer: 1.9 + r.next() * 0.4, color: seed.color, opacity: 0.8, tilt: r.range(-0.4, 0.4) } : null,
    moons: [], traits: [], faint: 0, quality: 0.5, morph: morph.key, colossal: false, basePoints: tier,
  };
  miniCache.set(key, p);
  if (miniCache.size > 4000) miniCache.delete(miniCache.keys().next().value!);
  return p;
}

// ---------------------------------------------------------------- moons, creatures, minerals, rings
export interface SimpleItem { id: number; name: string; rarity: number; icon: string; color: string; blurb: string; where?: string }
const mk = (rows: [string, number, string, string, string, string?][]): SimpleItem[] => rows.map(([name, rarity, icon, color, blurb, where], id) => ({ id, name, rarity, icon, color, blurb, where }));
export const MOON_TYPES = mk([
  ["Grey Moonlet", 0, "🌑", "#9a979e", "A small cratered rock."], ["Ice Moon", 0, "🧊", "#cfefff", "A ball of dirty ice."],
  ["Captured Asteroid", 0, "🥔", "#8a7360", "Lumpy and potato-shaped."], ["Dusty Moon", 0, "🌕", "#d8c8a8", "Covered in fine dust."],
  ["Twin Moon", 0, "♊", "#c0c0d0", "Shares its orbit with a sibling."], ["Red Moon", 0, "🔴", "#c0582c", "Rusty red all over."],
  ["Volcanic Moon", 1, "🌋", "#ff7a2f", "Squeezed by tides until it erupts."], ["Ocean Moon", 1, "🌊", "#4ea8ff", "A hidden ocean beneath the ice."],
  ["Glass Moon", 1, "🔍", "#d9f2ff", "Smooth as glass."], ["Striped Moon", 1, "〰️", "#ffffff", "Bright stripes of fresh ice."],
  ["Shepherd Moon", 1, "🐑", "#e0e0e0", "Herds ring particles into neat lanes."], ["Retrograde Moon", 1, "↩️", "#a0a0ff", "Orbits backwards."],
  ["Geyser Moon", 2, "⛲", "#bfe8ff", "Sprays water into space."], ["Hollow Moon", 2, "🥚", "#d0c0a0", "Rings like a bell when hit."],
  ["Crystal Moon", 2, "💎", "#b6f0ff", "Made of a single crystal."], ["Haze Moon", 2, "🌫️", "#e0b070", "Has a thick orange sky."],
  ["Binary Moon", 2, "⚖️", "#c8c8ff", "Two moons orbiting each other."], ["Ringed Moon", 2, "💍", "#ffd36b", "A moon with its own ring."],
  ["Living Moon", 3, "🌿", "#5fd39a", "Covered in alien moss."], ["Diamond Moon", 3, "💠", "#e8fbff", "Pure diamond, glittering."],
  ["Ghost Moon", 3, "👻", "#c9f7ff", "Hard to see even when you're looking."], ["Magnet Moon", 3, "🧲", "#ff6b81", "Pulls compasses off course."],
  ["Mirror Moon", 4, "🪞", "#ffffff", "Reflects its planet perfectly."], ["Ancient Moon", 4, "🏛️", "#c0a060", "Older than its planet."],
  ["Moonmoon", 4, "🌝", "#fff3a0", "A moon with its own moon."], ["Star-eater Moon", 5, "🌘", "#9a6bff", "Something on it is hungry."],
]);
export const CREATURES = mk([
  ["Puddle Skipper", 0, "🐸", "#5fd39a", "Hops between tide pools.", "ocean"], ["Moss Grazer", 0, "🐛", "#6fcf5a", "Munches moss all day.", "jungle"],
  ["Sand Hopper", 0, "🦗", "#e8c88a", "Jumps away when scanned.", "terran"], ["Reef Drifter", 0, "🐠", "#ff9f7f", "Drifts with the currents.", "ocean"],
  ["Canopy Glider", 0, "🦇", "#8a7aaa", "Glides between giant trees.", "jungle"], ["Tundra Puff", 0, "🐹", "#e0d0c0", "A fluffy round grazer.", "tundra"],
  ["Shell Crawler", 0, "🦀", "#ff7a5a", "Scuttles sideways.", "ocean"], ["Glow Worm", 0, "🪱", "#9fffcf", "Glows faintly at night.", "living"],
  ["Meadow Bounder", 0, "🐇", "#d0c0a0", "Bounces across the plains.", "terran"], ["Bog Bloater", 0, "🐡", "#a0c060", "Inflates when nervous.", "toxic"],
  ["Spore Floater", 1, "🎈", "#ffb3d1", "Floats on the breeze.", "living"], ["Tusked Strider", 1, "🦣", "#a08060", "Walks the ice plains in herds.", "tundra"],
  ["Ink Squid", 1, "🦑", "#5a5aaa", "Hides in clouds of ink.", "ocean"], ["Lantern Moth", 1, "🦋", "#ffcf4a", "Drawn to city lights.", "terran"],
  ["Vine Serpent", 1, "🐍", "#3f8f3a", "Coils through the canopy.", "jungle"], ["Acid Slug", 1, "🐌", "#a8ff3a", "Leaves a fizzing trail.", "toxic"],
  ["Rock Muncher", 1, "🦔", "#8a8a8a", "Eats pebbles for breakfast.", "terran"], ["Bubble Whale", 1, "🐋", "#7fb0ff", "Sings in deep water.", "ocean"],
  ["Thorn Beetle", 1, "🪲", "#4a7a3a", "Armoured and grumpy.", "jungle"], ["Frost Fox", 1, "🦊", "#e8f4ff", "White coat, sharp eyes.", "tundra"],
  ["Sky Ray", 2, "🛸", "#9ad0ff", "Flies high above the clouds.", "living"], ["Crystal Crab", 2, "🦞", "#b6f0ff", "Its shell is pure crystal.", "ocean"],
  ["Thunder Ox", 2, "🐂", "#ffe14a", "Charges during storms.", "terran"], ["Mirror Lizard", 2, "🦎", "#dfe8f5", "Reflects light to hide.", "jungle"],
  ["Choir Jelly", 2, "🪼", "#ff9fe0", "Thousands sing together.", "ocean"], ["Ember Salamander", 2, "🔥", "#ff7a2f", "Lives near hot springs.", "toxic"],
  ["Woolly Titan", 2, "🦬", "#a08060", "Bigger than a house.", "tundra"], ["Spiral Snail", 2, "🐚", "#ffd0a0", "Its shell has no end.", "living"],
  ["Night Prowler", 2, "🐆", "#4a4a6a", "Only seen at dusk.", "jungle"], ["Hover Hound", 2, "🐕", "#c0a080", "Floats a hand above the ground.", "terran"],
  ["Star Whale", 3, "🐳", "#9a6bff", "Swims through the upper air.", "living"], ["Garden Golem", 3, "🗿", "#7a9a6a", "A walking hillside.", "jungle"],
  ["Prism Peacock", 3, "🦚", "#3fd18a", "Feathers split light into rainbows.", "terran"], ["Abyss Angler", 3, "🎣", "#1a3a6a", "Lures prey with its glowing rod.", "ocean"],
  ["Aurora Elk", 3, "🦌", "#7dffb5", "Its antlers glow with aurora.", "tundra"], ["Plague Moth", 3, "🦟", "#a8ff3a", "Its wings shed toxic dust.", "toxic"],
  ["Hive Mind", 3, "🐝", "#ffcf4a", "A whole forest thinks as one.", "living"], ["Cloud Dragon", 4, "🐉", "#bfe8ff", "Lives in the storms.", "living"],
  ["Sea Leviathan", 4, "🐲", "#3a7fff", "Older than the ocean.", "ocean"], ["Ancient Treant", 4, "🌳", "#3f8f3a", "Walks very, very slowly.", "jungle"],
  ["Glacier Wyrm", 4, "🐉", "#cfefff", "Tunnels through the ice.", "tundra"], ["Phoenix", 5, "🐦‍🔥", "#ff5a2a", "Seen once a century.", "living"],
  ["World Serpent", 5, "🐍", "#b27cff", "Wraps around the whole planet.", "ocean"], ["The Gardener", 5, "🧚", "#ffb3d1", "Nobody knows what it is.", "jungle"],
]);
export const CREATURE_ARCH: Partial<Record<ArchetypeId, string>> = { ocean: "ocean", terran: "terran", jungle: "jungle", tundra: "tundra", living: "living", toxic: "toxic", city: "terran" };
export const MINERALS = mk([
  ["Basalt", 0, "🪨", "#5a5a5a", "Cooled lava rock."], ["Quartz", 0, "🔹", "#e0e8f0", "Common but pretty."], ["Hematite", 0, "⚫", "#6a3a3a", "Heavy iron ore."],
  ["Gypsum", 0, "🤍", "#f2f2f2", "Soft and white."], ["Olivine", 0, "🟢", "#8ab04a", "Green crystals from deep below."], ["Sulfur", 0, "🟡", "#e8e04a", "Smells awful."],
  ["Water Ice", 0, "🧊", "#cfefff", "Frozen water."], ["Rust Dust", 0, "🟠", "#c0582c", "Fine iron oxide."], ["Obsidian Shard", 1, "🖤", "#2a1a3a", "Sharp volcanic glass."],
  ["Methane Ice", 1, "❄️", "#a8e0ff", "Only solid when it's very cold."], ["Malachite", 1, "🟩", "#3fd18a", "Banded green stone."], ["Pyrite", 1, "✨", "#d8b040", "Fool's gold."],
  ["Amethyst", 1, "🟣", "#9a6bff", "Purple crystal clusters."], ["Salt Crystal", 1, "🧂", "#f8f8f8", "Perfect cubes."], ["Jade", 1, "🍀", "#3f9f6a", "Polished green stone."],
  ["Graphite", 1, "✏️", "#3a3a44", "Soft black carbon."], ["Garnet", 2, "🔴", "#a02040", "Deep red gems."], ["Sapphire", 2, "🔷", "#2a5aff", "Blue and very hard."],
  ["Opal", 2, "🌈", "#ffd0f0", "Flashes every colour."], ["Lapis", 2, "🔵", "#2a3a9a", "Blue with gold flecks."], ["Ammonia Frost", 2, "🌫️", "#d0f0ff", "Fragile white crystals."],
  ["Topaz", 2, "🟨", "#ffcf4a", "Golden and clear."], ["Emerald", 3, "💚", "#2fbf6a", "Rich green gemstone."], ["Ruby", 3, "❤️", "#ff2a4a", "Glows red under starlight."],
  ["Diamond", 3, "💎", "#e8fbff", "Rained down from the sky."], ["Moonstone", 3, "🌙", "#e0e8ff", "Glows softly blue."], ["Meteorite Iron", 3, "☄️", "#8a8a9a", "Fell from space."],
  ["Star Sapphire", 4, "⭐", "#5a7aff", "A six-pointed star shines inside."], ["Living Crystal", 4, "🔮", "#ff9fe0", "It grows a little every day."], ["Neutronium Flake", 4, "⚛️", "#d0b0ff", "Impossibly heavy."],
  ["Void Glass", 5, "🕳️", "#3a1a6a", "Looking into it is like looking into space."], ["Heart of a Star", 5, "🌟", "#fff6c0", "Still warm."],
]);
export const MINERAL_ARCH: Record<string, number[]> = {
  barren: [0, 3, 26, 30], desert: [3, 13, 7, 21], ocean: [6, 13, 20], terran: [1, 4, 10, 22], jungle: [4, 14, 22], tundra: [6, 9, 25], ice: [6, 9, 20, 25],
  lava: [0, 8, 16, 27], toxic: [5, 11, 18], gas: [9, 20, 29], icegiant: [9, 20, 25], eyeball: [0, 8, 23], crystal: [1, 12, 17, 18, 28], carbon: [15, 24, 29],
  iron: [2, 7, 11, 26], living: [10, 14, 22, 28], city: [11, 21, 19, 31], shattered: [26, 29, 30, 31],
};
export const RING_STYLES = mk([
  ["Dust Ring", 0, "⭕", "#c8b89a", "Fine grey dust."], ["Ice Ring", 0, "💍", "#cfefff", "Bright water ice."], ["Rocky Ring", 0, "🪨", "#8a8070", "Chunky boulders."],
  ["Thin Ring", 0, "➖", "#e0e0e0", "A single thin band."], ["Banded Rings", 1, "〰️", "#e8d8b0", "Many neat bands."], ["Gold Rings", 1, "🟡", "#ffd36b", "Glints like metal."],
  ["Tilted Ring", 1, "↗️", "#d0d0ff", "Steeply tilted."], ["Double Ring", 2, "♾️", "#c0e0ff", "Two separate rings."], ["Braided Ring", 2, "🧶", "#ffb070", "Twisted strands."],
  ["Glowing Ring", 3, "💫", "#7dffb5", "Faintly lit from within."], ["Shattered Moon Ring", 3, "🌘", "#a090c0", "The remains of a moon."], ["Rainbow Ring", 4, "🌈", "#ff9fe0", "Every colour at once."],
]);
const ringW = [10, 10, 10, 10, 5, 5, 5, 2, 2, 0.7, 0.7, 0.2];
export function ringStyleOf(pid: string): number {
  const r = new Rng(hash32("ringstyle", pid));
  let x = r.next() * ringW.reduce((a, b) => a + b, 0);
  for (let i = 0; i < ringW.length; i++) if ((x -= ringW[i]) < 0) return i;
  return 0;
}
const moonW = MOON_TYPES.map((m) => [10, 5, 2, 0.7, 0.2, 0.05][m.rarity]);
export function moonTypeOf(pid: string, i: number): number {
  const r = new Rng(hash32("moontype", pid, i));
  let x = r.next() * moonW.reduce((a, b) => a + b, 0);
  for (let k = 0; k < moonW.length; k++) if ((x -= moonW[k]) < 0) return k;
  return 0;
}
export function creatureOf(pid: string, arch: ArchetypeId): number | null {
  const habitat = CREATURE_ARCH[arch];
  if (!habitat) return null;
  const r = new Rng(hash32("creature", pid));
  if (!r.chance(0.45)) return null;
  const pool = CREATURES.filter((c) => c.where === habitat);
  return pickW(r, pool, (c) => [10, 5, 2, 0.7, 0.2, 0.05][c.rarity]).id;
}
export function mineralOf(pid: string, arch: ArchetypeId): number | null {
  const r = new Rng(hash32("mineral", pid));
  if (!r.chance(0.35)) return null;
  const pool = (MINERAL_ARCH[arch] ?? [0]).map((i) => MINERALS[i]);
  return pickW(r, pool, (c) => [10, 5, 2, 0.7, 0.2, 0.05][c.rarity]).id;
}

// ---------------------------------------------------------------- constellations
const CON_NAMES = ["The Lantern", "The Heron", "The Twin Keys", "The Wanderer", "The Crown", "The Hourglass", "The Whale", "The Archer", "The Lighthouse", "The Kite",
  "The Fox", "The Anchor", "The Comet's Tail", "The Harp", "The Owl", "The Bridge", "The Serpent", "The Teapot", "The Sleeping Giant", "The Compass",
  "The Bell", "The Moth", "The River", "The Forge", "The Crow", "The Spiral", "The Gate", "The Stag", "The Quill", "The Last Star"];
export interface Constellation { id: number; name: string; g: number; systems: number[]; rarity: number }
const conCache = new Map<number, Constellation[]>();
export function constellations(seed: number, galaxyCount: number, systemCount: (g: number) => number): Constellation[] {
  let c = conCache.get(seed);
  if (c) return c;
  c = CON_NAMES.map((name, id) => {
    const r = new Rng(hash32(seed, "const", id));
    const g = id < 10 ? 0 : id < 18 ? 1 + (id % 2) : Math.min(galaxyCount - 1, 2 + (id % (galaxyCount - 2)));
    const n = systemCount(g);
    const size = 4 + (id % 4);
    const start = Math.floor(r.next() * n);
    const systems: number[] = [];
    // walk through nearby indices (systems are generated spatially in blocks, so neighbours are near)
    let k = start;
    while (systems.length < size) {
      k = (k + 1 + Math.floor(r.next() * 9)) % n;
      if (!systems.includes(k)) systems.push(k);
    }
    return { id, name, g, systems, rarity: Math.min(5, Math.floor(size / 2) - 2 + (g > 1 ? 1 : 0) + (id > 25 ? 1 : 0)) };
  });
  conCache.set(seed, c);
  return c;
}

// ---------------------------------------------------------------- mythic & seasonal worlds, hybrids
export interface SpecialWorld { id: number; name: string; arch: ArchetypeId; sub: number; morph: number; color: string; blurb: string; mut: number; variant: number }
export const MYTHS: SpecialWorld[] = [
  ["Eden", "terran", 0, 0, "#5fd39a", "The perfect world from the oldest stories.", 0, 2],
  ["Atlantis Prime", "ocean", 1, 3, "#3a7fff", "A sunken civilisation still glows beneath the waves.", 0, 1],
  ["Pyre of Kaal", "lava", 0, 10, "#ff4a1a", "A world that has burned for a billion years.", 46, 2],
  ["The Glass Throne", "crystal", 0, 9, "#b6f0ff", "Pure crystal, shaped like a crown.", 47, 1],
  ["Hollow Earth", "barren", 0, 5, "#c0a060", "Empty inside, with a tiny sun at its core.", 41, 0],
  ["The Sleeping God", "gas", 0, 9, "#b27cff", "Its storm looks exactly like a closed eye.", 40, 3],
  ["Yggdra", "jungle", 0, 8, "#2f9f4a", "One single tree covers the whole world.", 36, 1],
  ["Cradle of Ice", "ice", 0, 6, "#cfefff", "Something frozen inside is still alive.", 31, 0],
  ["Clockwork Sphere", "city", 0, 9, "#c0a060", "Gears the size of continents turn slowly.", 30, 2],
  ["The Shattered Crown", "shattered", 0, 10, "#ff9fe0", "Seven pieces, still orbiting together.", 45, 3],
  ["Heart of the Void", "carbon", 0, 12, "#5a2aff", "Light goes in. Nothing comes out.", 49, 3],
  ["Genesis", "living", 0, 12, "#fff6c0", "The first world that ever lived.", 50, 3],
].map(([name, arch, sub, morph, color, blurb, mut, variant], id) => ({ id, name, arch, sub, morph, color, blurb, mut, variant }) as SpecialWorld);
export const MYTH_CLUES = 3;
export const SEASONAL: (SpecialWorld & { month: number })[] = [
  ["Frostbound Yule", "ice", 0, 6, "#cfefff", "Only in December. Snow that never melts.", 2, 0, 11],
  ["New Dawn", "terran", 0, 0, "#ffd36b", "Only in January. A sunrise that lasts all year.", 15, 0, 0],
  ["Heartworld", "living", 0, 2, "#ff6bd0", "Only in February. Covered in pink blossoms.", 35, 0, 1],
  ["Clover Isle", "jungle", 0, 1, "#3fd18a", "Only in March. Lucky green all over.", 7, 0, 2],
  ["Rainfall", "ocean", 0, 3, "#7fb0ff", "Only in April. It never stops raining.", 27, 0, 3],
  ["Bloomworld", "jungle", 0, 0, "#ffb3d1", "Only in May. Flowers the size of mountains.", 35, 0, 4],
  ["Midsummer", "desert", 0, 0, "#ffcf4a", "Only in June. The longest day in the galaxy.", 41, 0, 5],
  ["Starfall", "gas", 0, 9, "#b27cff", "Only in July. Meteors every night.", 30, 0, 6],
  ["Heatwave", "lava", 0, 0, "#ff7a2f", "Only in August. Shimmering with heat.", 1, 0, 7],
  ["Harvest Moon", "tundra", 0, 5, "#ff9a3a", "Only in September. Orange fields forever.", 8, 0, 8],
  ["Spectre", "toxic", 0, 8, "#9fffcf", "Only in October. Ghostly green fog.", 31, 0, 9],
  ["Ember Night", "carbon", 0, 7, "#ff4a1a", "Only in November. Sparks fill the sky.", 46, 0, 10],
].map(([name, arch, sub, morph, color, blurb, mut, variant, month], id) => ({ id, name, arch, sub, morph, color, blurb, mut, variant, month }) as SpecialWorld & { month: number });
export const SEASONAL_ODDS = 120;

const swCache = new Map<string, PlanetDef>();
export function specialPlanet(kind: "myth" | "season" | "hybrid", w: SpecialWorld): PlanetDef {
  const k = `${kind}:${w.id}:${w.name}`;
  let p = swCache.get(k);
  if (p) return p;
  const arch = ARCH_BY_ID[w.arch];
  const sub = arch.subtypes[Math.min(arch.subtypes.length - 1, w.sub)];
  const kindT = sub.look.kind === "gas" ? "gas" : "terrain";
  const morph = morphsFor(kindT)[Math.min(12, w.morph)];
  p = {
    id: `${kind}-${w.id}`, g: -1, s: -1, p: w.id, seed: hash32(kind, w.id, w.name), name: w.name, archetype: arch.id, subtype: sub.key,
    codexId: `${arch.id}.${sub.key}.${morph.key}`, radius: 1, mass: 1, orbit: 1, period: 1, day: 1, temp: 0, atmosphere: "", tilt: 0,
    rings: arch.giant || kind === "myth" ? { inner: 1.35, outer: 2, color: w.color, opacity: 0.85, tilt: 0.2 } : null,
    moons: [], traits: [], faint: 0, quality: 1, morph: morph.key, colossal: false, basePoints: 10,
  };
  swCache.set(k, p);
  return p;
}
/** Hybrids: one per unordered pair of archetypes, discovered in the Fusion lab. */
export const HYBRID_ARCHES = ARCHETYPES.map((a) => a.id);
export interface Hybrid extends SpecialWorld { a: ArchetypeId; b: ArchetypeId }
export const HYBRIDS: Hybrid[] = (() => {
  const out: Hybrid[] = [];
  for (let i = 0; i < HYBRID_ARCHES.length; i++)
    for (let j = i + 1; j < HYBRID_ARCHES.length; j++) {
      const a = ARCH_BY_ID[HYBRID_ARCHES[i]], b = ARCH_BY_ID[HYBRID_ARCHES[j]];
      const id = out.length;
      const r = new Rng(hash32("hybrid", id));
      const rarity = Math.min(5, Math.floor((a.base + b.base) / 3));
      out.push({ id, a: a.id, b: b.id, name: `${a.name.split(" ")[0]}-${b.name.split(" ")[0]} Hybrid`, arch: r.chance(0.5) ? a.id : b.id, sub: r.int(0, 3), morph: r.int(0, 12),
        color: b.subtypes[0].look.land?.[2] ?? b.subtypes[0].look.bands?.[1] ?? "#ffffff", blurb: `Part ${a.name.toLowerCase()}, part ${b.name.toLowerCase()}. It shouldn't work, but it does.`, mut: 1 + r.int(0, 49), variant: rarity >= 4 ? 1 : 0 });
    }
  return out;
})();
export const hybridRarity = (h: Hybrid) => Math.min(5, Math.floor((ARCH_BY_ID[h.a].base + ARCH_BY_ID[h.b].base) / 3));
export const hybridFor = (a: ArchetypeId, b: ArchetypeId) => HYBRIDS.find((h) => (h.a === a && h.b === b) || (h.a === b && h.b === a));

// ---------------------------------------------------------------- lore
export const LORE: { title: string; text: string }[] = [
  ["The First Charter", "Long before the survey ships, someone mapped every star in these galaxies. Their charts were lost. Yours are the first since."],
  ["Signal Zero", "Every scanner on every ship picks up the same faint signal at startup. Engineers call it noise. Old pilots call it a greeting."],
  ["The Gardeners", "Mini planets don't grow from seeds by accident. Somebody designed the seeds. Nobody knows who."],
  ["A Note in the Ice", "A message was found frozen in a comet: 'We planted them all. Look after them.'"],
  ["The Hollow Choir", "Some anomalies hum on frequencies that match old songs from a hundred different worlds."],
  ["Why Gold?", "Gold worlds aren't made of gold. Their crust bends light in a way scientists still argue about."],
  ["The Rainbow Problem", "Rainbow worlds shouldn't exist. Their colours come from a layer of crystal only a few atoms thick."],
  ["Shine", "Shiny worlds sparkle because tiny crystals in the upper air catch the light of their star. Nobody has ever found one being made."],
  ["The Void Below", "Void-touched worlds are slowly disappearing. Not shrinking: disappearing, a little more each year."],
  ["The Collectors", "The traders who buy your planets never say where they take them. One said 'home', then laughed."],
  ["Cartographer's Oath", "Chart what you find. Name what you love. Leave every world as you found it."],
  ["The Museum", "The first museum of worlds was built inside a hollow moon. Its pedestals still stand, empty."],
  ["Mutations", "Mutations aren't damage. Something is changing these worlds on purpose, one at a time."],
  ["The Eye", "Every eyeball world faces its star. Every one. Even the ones whose stars have died."],
  ["Constellations", "Old pilots drew pictures in the stars. Chart their systems and the pictures light up on your map."],
  ["Seasons", "Some worlds only appear in certain months. Scientists think they aren't hiding. They're migrating."],
  ["The Myth of Eden", "Every culture in the old charts talks about a perfect world. The clues to find it are scattered through the anomalies."],
  ["Hybrids", "Fusing two worlds should destroy them both. In the lab, it makes something new instead."],
  ["Titanic", "A titanic world is a normal planet that simply never stopped growing."],
  ["The Secret Seeds", "Three seeds appear in no catalogue. Pilots who've grown one won't talk about what came out."],
  ["Moons", "Count the moons around any world and you'll find a pattern. Count enough worlds and the pattern becomes a map."],
  ["The Bestiary", "Life is everywhere, but it's shy. A good scanner finds it. A great pilot leaves it alone."],
  ["The Mineral Trade", "Before Stardust, pilots traded rocks. Some still do."],
  ["Rings", "Most rings are young. A few are older than their planets, which makes no sense at all."],
  ["Ancient Engines", "Some anomalies are machines. Very old machines, still running."],
  ["The Dyson Builders", "Whoever built the Dyson swarms left no bodies, no ruins, no writing. Just the swarms."],
  ["Echoes", "Scan an echo anomaly twice and you'll get two different results. Scan it a third time and you'll get your own ship."],
  ["The Mirror World", "There's a planet that looks exactly like yours. It's on the other side of the universe."],
  ["The Last Star", "One constellation points at a star that isn't there anymore. Charting it shows where it went."],
  ["First Editions", "The first copy of anything is special. Even planets."],
  ["Auction Night", "Every two hours, the auction houses open. The bidders never show their faces."],
  ["The Passport", "Every galaxy stamps your passport differently. The twelfth stamp has never been seen."],
  ["Singularity", "Singularity worlds bend space so much that time runs slower on their surface."],
  ["Genesis", "The Genesis mutation is a world being born again. It's beautiful, and nobody knows what triggers it."],
  ["The Orrery", "Building your own system was once forbidden. The rule was forgotten, not repealed."],
  ["Heart of the Void", "The darkest myth: a world that swallowed its own sun. Its clues are the hardest to find."],
  ["The Origin Seed", "If the stories are true, the Origin Seed is where all the other seeds came from."],
  ["The Final Page", "If you're reading this, you've found every page. The first cartographers would be proud."],
].map(([title, text]) => ({ title, text }));

// ---------------------------------------------------------------- card frames
export const FRAMES = [
  { id: "std", name: "Standard", rarity: 0, css: "#3a4050" },
  { id: "foil", name: "Foil", rarity: 1, css: "linear-gradient(135deg,#c0c8d8,#fff,#c0c8d8)" },
  { id: "holo", name: "Holo", rarity: 2, css: "linear-gradient(135deg,#7fd0ff,#ff9fe0,#fff3a0,#7fd0ff)" },
  { id: "gold", name: "Gold Foil", rarity: 2, css: "linear-gradient(135deg,#c88a10,#ffe48a,#c88a10)" },
  { id: "galaxy", name: "Galaxy", rarity: 3, css: "linear-gradient(135deg,#1a1040,#6a3aff,#ff6bd0,#1a1040)" },
  { id: "prism", name: "Prism", rarity: 3, css: "conic-gradient(#ff7aa0,#ffc46b,#8be0a8,#7cc6ff,#b99bff,#ff7aa0)" },
  { id: "aurora", name: "Aurora", rarity: 4, css: "linear-gradient(135deg,#0a3a2a,#7dffb5,#3a7fff,#0a3a2a)" },
  { id: "void", name: "Void", rarity: 5, css: "radial-gradient(circle,#5a2aff,#000 70%)" },
] as const;
export const FRAME_BY_ID = Object.fromEntries(FRAMES.map((f) => [f.id, f])) as Record<string, (typeof FRAMES)[number]>;

// ---------------------------------------------------------------- museum pedestals
/** Pedestal tiers: they unlock as your collection level rises. */
export const PEDESTALS = [
  { tier: 0, name: "Common", color: "#9fb3c8", need: 0, slots: 4, mult: 1 },
  { tier: 1, name: "Uncommon", color: "#5fd39a", need: 30, slots: 4, mult: 1.6 },
  { tier: 2, name: "Rare", color: "#4ea8ff", need: 90, slots: 4, mult: 2.6 },
  { tier: 3, name: "Epic", color: "#b27cff", need: 200, slots: 4, mult: 4.5 },
  { tier: 4, name: "Legendary", color: "#ffc247", need: 400, slots: 3, mult: 8 },
  { tier: 5, name: "Mythic", color: "#ff5c8a", need: 750, slots: 3, mult: 14 },
  { tier: 6, name: "Celestial", color: "#9ff3ff", need: 1300, slots: 2, mult: 25 },
  { tier: 7, name: "Secret", color: "#ffffff", need: 2200, slots: 1, mult: 50 },
] as const;
export const PEDESTAL_COUNT = PEDESTALS.reduce((a, p) => a + p.slots, 0);
export const MUSEUM_CAP_H = 8;

// ---------------------------------------------------------------- collectors
export const COLLECTORS = [
  { id: 0, name: "Old Marlo", icon: "🧓", likes: "planets", blurb: "Has collected worlds for sixty years." },
  { id: 1, name: "Pip the Botanist", icon: "🧑‍🌾", likes: "minis", blurb: "Grows mini planets in a greenhouse moon." },
  { id: 2, name: "Countess Vey", icon: "👸", likes: "variants", blurb: "Only wants the shiniest things." },
  { id: 3, name: "Dr. Oxx", icon: "🧪", likes: "mutations", blurb: "Studies mutations. Pays very well." },
  { id: 4, name: "Rook", icon: "🦝", likes: "anything", blurb: "Will take anything. Asks no questions." },
  { id: 5, name: "The Curator", icon: "🎩", likes: "rare", blurb: "Runs the grand museum on the far side of the void." },
] as const;
