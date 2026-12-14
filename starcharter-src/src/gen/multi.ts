// Content shared across the multiverse: rift worlds, weekly limited mutations and companions.
import type { ArchetypeId } from "./catalog";

/** Rift worlds: they only appear once you've been to all four universes. */
export interface RiftWorld { id: number; name: string; arch: ArchetypeId; sub: number; morph: number; color: string; blurb: string; mut: number; variant: number; realms: [number, number] }
export const RIFTS: RiftWorld[] = [
  { id: 0, name: "Seam of Worlds", arch: "shattered", sub: 0, morph: 12, color: "#ff9fe0", blurb: "Half Prime rock, half Verdant forest, stitched along a glowing seam.", mut: 37, variant: 1, realms: [0, 1] },
  { id: 1, name: "The Kiln Garden", arch: "jungle", sub: 2, morph: 7, color: "#ff8a3a", blurb: "Fire ferns from Ember growing in Verdant soil.", mut: 46, variant: 2, realms: [1, 2] },
  { id: 2, name: "Ashen Mirror", arch: "crystal", sub: 1, morph: 10, color: "#9a6bff", blurb: "An Ember crystal world reflected into the Abyss.", mut: 45, variant: 1, realms: [2, 3] },
  { id: 3, name: "Lantern of Prime", arch: "city", sub: 0, morph: 12, color: "#ffd36b", blurb: "A Prime city world shining into the dark of the Abyss.", mut: 43, variant: 2, realms: [3, 0] },
  { id: 4, name: "Overgrown Furnace", arch: "lava", sub: 3, morph: 11, color: "#b6ff5c", blurb: "Lava rivers choked with Verdant vines that refuse to burn.", mut: 40, variant: 1, realms: [1, 2] },
  { id: 5, name: "Hollow Bloom", arch: "living", sub: 0, morph: 9, color: "#c9f7ff", blurb: "A living world that grew in Verdant and dreams in the Abyss.", mut: 41, variant: 3, realms: [1, 3] },
  { id: 6, name: "Prime Ember", arch: "iron", sub: 0, morph: 7, color: "#ff7a3a", blurb: "A Prime iron world, still glowing from an Ember star.", mut: 44, variant: 2, realms: [0, 2] },
  { id: 7, name: "The Doubled Eye", arch: "eyeball", sub: 1, morph: 8, color: "#7fd0ff", blurb: "Two eyes, from two universes, staring at one another.", mut: 47, variant: 3, realms: [0, 3] },
  { id: 8, name: "Riftstorm", arch: "gas", sub: 1, morph: 10, color: "#ff6bd0", blurb: "A storm that blows between all four universes at once.", mut: 48, variant: 5, realms: [0, 3] },
  { id: 9, name: "Four-Season World", arch: "terran", sub: 3, morph: 12, color: "#7dffb5", blurb: "Each quarter of it belongs to a different universe.", mut: 49, variant: 6, realms: [1, 2] },
  { id: 10, name: "The Crossroads", arch: "shattered", sub: 1, morph: 11, color: "#fff3a0", blurb: "Where every universe touches. Pilots leave messages here.", mut: 50, variant: 7, realms: [2, 3] },
  { id: 11, name: "Origin Rift", arch: "crystal", sub: 2, morph: 12, color: "#ffffff", blurb: "The first tear between universes, still open.", mut: 50, variant: 7, realms: [0, 1] },
];
export const RIFT_ODDS = 120;

/** Weekly events: each week two limited mutations can turn up on new finds, in any universe. */
export interface LimitedMut { id: number; name: string; color: string; blurb: string }
export const LIMITED: LimitedMut[] = [
  { id: 0, name: "Frostfire", color: "#7fd0ff", blurb: "Ice that burns blue. Only seen during the Frostfire week." },
  { id: 1, name: "Harvest Gold", color: "#ffcf4a", blurb: "Golden fields ripen across its surface." },
  { id: 2, name: "Starfall", color: "#fff3a0", blurb: "Shooting stars rain down on its night side." },
  { id: 3, name: "Bloodmoon", color: "#ff4a4a", blurb: "Lit red by a moon that isn't there." },
  { id: 4, name: "Candyfloss", color: "#ff9fe0", blurb: "Pink sugary clouds wrap the whole world." },
  { id: 5, name: "Thunderwake", color: "#ffe14a", blurb: "Storms trail behind it like a wake." },
  { id: 6, name: "Mirrorshard", color: "#dfe8f5", blurb: "Its surface shattered into perfect mirrors." },
  { id: 7, name: "Lanternlight", color: "#ffb070", blurb: "Thousands of floating lanterns drift in its sky." },
  { id: 8, name: "Glacier Glow", color: "#b6f0ff", blurb: "Glaciers glowing from within." },
  { id: 9, name: "Spectral Tide", color: "#c9f7ff", blurb: "A ghostly tide washes over it every hour." },
  { id: 10, name: "Comet Tail", color: "#bfe8ff", blurb: "A comet's tail wraps around it twice." },
  { id: 11, name: "Neon Night", color: "#3affd8", blurb: "Neon outlines its every coastline." },
  { id: 12, name: "Rift Scar", color: "#b27cff", blurb: "A scar where another universe pushed through." },
  { id: 13, name: "Solstice Crown", color: "#ffd36b", blurb: "A crown of light sits on its north pole." },
  { id: 14, name: "Snowglobe", color: "#ffffff", blurb: "Snow falls upwards, forever." },
  { id: 15, name: "Eclipse Bloom", color: "#ff9a3a", blurb: "Flowers that only open during an eclipse." },
];
export const LIMITED_ODDS = 35;
const WEEK = 7 * 86400000;
/** Weeks since the event calendar started (a Monday). */
export const eventWeek = (now = Date.now()) => Math.floor((now - Date.UTC(2024, 0, 1)) / WEEK);
export const featuredLimited = (now = Date.now()): LimitedMut[] => { const w = eventWeek(now); return [LIMITED[(w * 2) % LIMITED.length], LIMITED[(w * 2 + 1) % LIMITED.length]]; };
export const eventEndsIn = (now = Date.now()) => WEEK - ((now - Date.UTC(2024, 0, 1)) % WEEK);

/** Companions: found while harvesting. Each universe has six of its own. One can travel with you at a time. */
export type PetBoost = "shiny" | "mutation" | "seeds" | "growth" | "dust" | "silver" | "gold" | "rainbow" | "mini" | "size";
export interface Pet { id: number; name: string; realm: number; rarity: number; color: string; glyph: string; boost: PetBoost; blurb: string }
const P = (id: number, name: string, realm: number, rarity: number, color: string, glyph: string, boost: PetBoost, blurb: string): Pet => ({ id, name, realm, rarity, color, glyph, boost, blurb });
export const PETS: Pet[] = [
  P(0, "Pebble Pup", 0, 0, "#9fb3c8", "paw", "dust", "Fetches stray Stardust."),
  P(1, "Orbit Owl", 0, 1, "#c8b0ff", "moon", "silver", "Spots Silver planets from far away."),
  P(2, "Comet Kit", 0, 2, "#bfe8ff", "comet", "shiny", "Its tail sparkles near Shiny worlds."),
  P(3, "Nova Newt", 0, 3, "#ffcf4a", "star", "gold", "Glows brighter near Gold."),
  P(4, "Gravity Gecko", 0, 4, "#9a6bff", "magnet", "size", "Pulls in Huge and Titanic worlds."),
  P(5, "Prism Phoenix", 0, 5, "#ff9fe0", "flame", "rainbow", "Splits starlight into Rainbows."),
  P(6, "Moss Mouse", 1, 0, "#6fcf5a", "leaf", "seeds", "Sniffs out seeds."),
  P(7, "Petal Pony", 1, 1, "#ffb3d1", "flower", "growth", "Helps plots grow."),
  P(8, "Dew Frog", 1, 2, "#7dffb5", "drop", "mini", "Hops between tiny worlds."),
  P(9, "Fern Fox", 1, 3, "#3fd18a", "clover", "mutation", "Finds strange growths."),
  P(10, "Bloom Bear", 1, 4, "#ff9fe0", "heart", "growth", "Sleeps in the garden, which helps somehow."),
  P(11, "Elder Stag", 1, 5, "#b6ff5c", "crown", "seeds", "The forest follows it."),
  P(12, "Cinder Cat", 2, 0, "#ff7a2f", "flame", "dust", "Purrs like a furnace."),
  P(13, "Spark Beetle", 2, 1, "#ffe14a", "bolt", "gold", "Its shell is gold-plated."),
  P(14, "Slag Slug", 2, 2, "#c0582c", "drop", "size", "Slow, heavy and very sure."),
  P(15, "Forge Golem", 2, 3, "#ffb070", "shield", "silver", "Hammers out Silver."),
  P(16, "Magma Drake", 2, 4, "#ff4a1a", "flame", "mutation", "Breathes mutating fire."),
  P(17, "Sun Salamander", 2, 5, "#ffcf4a", "star", "gold", "Born in a star's heart."),
  P(18, "Null Moth", 3, 0, "#b0a0ff", "eye", "dust", "Drawn to faint light."),
  P(19, "Static Sprite", 3, 1, "#5ae0ff", "bolt", "shiny", "Flickers near Shiny worlds."),
  P(20, "Echo Wisp", 3, 2, "#c9f7ff", "ghost", "mini", "Repeats everything you say."),
  P(21, "Void Kitten", 3, 3, "#5a2aff", "orb", "size", "Brings back Void worlds, sometimes."),
  P(22, "Glitch Fox", 3, 4, "#ff6bd0", "dice", "rainbow", "Its fur flips through colours."),
  P(23, "The Watcher", 3, 5, "#ffffff", "eye", "shiny", "It has always been watching."),
];
export const PET_MULT = [1.1, 1.15, 1.2, 1.3, 1.4, 1.5];
export const PET_ODDS = 12;
export const PET_BOOST_LABEL: Record<PetBoost, string> = {
  shiny: "Shiny odds", mutation: "Mutation chance", seeds: "Seed drops", growth: "Garden growth", dust: "Stardust from scans",
  silver: "Silver odds", gold: "Gold odds", rainbow: "Rainbow odds", mini: "Mini variants", size: "Special size odds",
};
