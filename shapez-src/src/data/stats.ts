// Every stat the tracker keeps, grouped like the game. Thresholds come from the shapez 2 achievements
// (gamerblurb.com achievements guide) and shop upgrade levels (shapez2.wiki.gg Upgrades page).
// `save` lists key-name patterns the save importer tries; anything not found can be typed in.

export type StatKind = "count" | "level" | "bool" | "rate";
export interface Tier { at: number; name: string; achievement?: boolean }
export interface StatDef { id: string; name: string; group: string; kind: StatKind; unit?: string; max?: number; tiers: Tier[]; save?: RegExp[]; help?: string; derived?: boolean; /** Only tracked on this difficulty. */ only?: "regular" | "hard" | "insane" | "hexagonal" }

const t = (at: number, name: string, achievement = true): Tier => ({ at, name, achievement });

export const GROUPS: { id: string; name: string; icon: string }[] = [
  { id: "vortex", name: "Vortex & deliveries", icon: "WyWyWyWy" },
  { id: "operator", name: "Operator", icon: "RbRbRbRb:CrCrCrCr" },
  { id: "progress", name: "Milestones & research", icon: "RuRuRuRu:RuCuRuCu" },
  { id: "currency", name: "Currencies", icon: "SySySySy" },
  { id: "upgrades", name: "Shop upgrades", icon: "CgCgCgCg" },
  { id: "factory", name: "Factory & logistics", icon: "RbCbCbCb:RuCuCuCu" },
  { id: "trains", name: "Trains", icon: "RuRgRuRg:SbSbSbSb" },
  { id: "manufacture", name: "Manufacture mode", icon: "SrSrSrSr" },
  { id: "classic", name: "Classic scenarios", icon: "HuHuHuHuHuHu" },
  { id: "time", name: "Time played", icon: "Cw--Cw--" },
  { id: "tracker", name: "This tracker", icon: "CrCgCbCy" },
];

export const STATS: StatDef[] = [
  // Vortex
  { id: "vortexShapes", name: "Shapes sent into the Vortex", group: "vortex", kind: "count", tiers: [t(1e3, "Shapeshifter I"), t(1e4, "Shapeshifter II"), t(1e5, "Shapeshifter III"), t(1e6, "Shapeshifter IV"), t(1e8, "Vortex legend", false), t(1e9, "Vortex god", false)], save: [/vortex.*(delivered|shapes|count)/i, /shapes.?delivered/i, /totaldelivered/i] },
  { id: "peakRate", name: "Peak valid shapes per second", group: "vortex", kind: "rate", unit: "/s", tiers: [t(10, "Warming up", false), t(100, "Rolling", false), t(300, "Emerging Operator")], save: [/peak.*(rate|per.?sec)/i] },
  { id: "burst", name: "Most shapes delivered in 5 seconds", group: "vortex", kind: "count", tiers: [t(2500, "What happens to the Driver?")] },
  { id: "logo", name: "Delivered the shapez 2 logo", group: "vortex", kind: "bool", tiers: [t(1, "The Logo!")] },
  { id: "yellowBug", name: "Yellow Bug shapes delivered", only: "regular", group: "vortex", kind: "count", tiers: [t(5000, "Yellow Bug")] },
  // Operator (mostly worked out from goal lines)
  { id: "operatorLevel", name: "Operator Level", group: "operator", kind: "level", tiers: [t(1, "Certified"), t(10, "Promotion"), t(50, "Career"), t(100, "Marathon"), t(250, "Can't Stop")], derived: true },
  { id: "bestLine", name: "Highest goal-line level", group: "operator", kind: "level", tiers: [t(10, "Specialist"), t(20, "Min Maxer"), t(30, "Peak")], derived: true },
  { id: "bestRos", name: "Highest random-shape line level", group: "operator", kind: "level", tiers: [t(10, "MAMmon"), t(25, "MAMmoth"), t(50, "MAMma")], derived: true },
  { id: "lowestLine", name: "Lowest goal-line level (all lines)", group: "operator", kind: "level", tiers: [t(5, "Level Base"), t(10, "Jack of All Trades"), t(15, "Excellency")], derived: true },
  { id: "lineShapes", name: "Shapes delivered to goal lines", group: "operator", kind: "count", tiers: [t(1e5, "Line worker", false), t(1e6, "Line manager", false), t(1e8, "Line director", false), t(1e9, "Line tycoon", false)], derived: true },
  // Progress
  { id: "milestone", name: "Milestones completed", group: "progress", kind: "level", max: 11, tiers: [t(4, "Acceptance"), t(6, "Searching"), t(9, "Hope / I'm gonna be"), t(11, "Final Qualification", false)], save: [/milestone/i, /currentlevelindex/i] },
  { id: "researchSpent", name: "Research points spent", group: "progress", kind: "count", tiers: [t(5000, "Stience"), t(50000, "Scutoid"), t(150000, "Richard Sanchez")], save: [/research.*spent/i, /spent.*research/i] },
  { id: "shopItems", name: "Shop items unlocked", group: "progress", kind: "count", tiers: [t(10, "Shopper", false), t(30, "Collector", false), t(58, "Captain Future")], derived: true, help: "Ticked on the Shop list below." },
  { id: "achievements", name: "Steam achievements unlocked", group: "progress", kind: "count", max: 83, tiers: [t(10, "Player"), t(25, "Serious"), t(50, "Achiever"), t(83, "Platinum")], derived: true },
  // Currency
  { id: "researchPoints", name: "Research points (current)", group: "currency", kind: "count", tiers: [t(1000, "Saver", false), t(10000, "Hoarder", false)], save: [/^researchpoints$/i, /research.?(credits|points)$/i] },
  { id: "blueprintPoints", name: "Blueprint points owned", group: "currency", kind: "count", tiers: [t(35000, "3.50"), t(200000, "It's Piling Up"), t(1e6, "Rich Rich Rich")], save: [/blueprint.?(points|credits|currency)/i] },
  { id: "blueprintSpent", name: "Blueprint points spent (total)", group: "currency", kind: "count", tiers: [t(1e6, "Whale")], save: [/blueprint.*spent/i] },
  { id: "platformUnits", name: "Platform units", group: "currency", kind: "count", tiers: [t(100, "Landlord", false), t(1000, "Space mogul", false)], save: [/platform.?(units|limit)/i] },
  // Upgrades (shop levels)
  { id: "upSpeed", name: "Speed Multiplier", group: "upgrades", kind: "level", max: 3, tiers: [t(3, "Max speed", false)] },
  { id: "upVortexInputs", name: "Vortex Inputs", group: "upgrades", kind: "level", max: 5, tiers: [t(5, "Feed 'em All")] },
  { id: "upPlatformCapacity", name: "Platform Capacity", group: "upgrades", kind: "level", max: 10, tiers: [t(10, "Maxed capacity", false)] },
  { id: "upTrainSpeed", name: "Train Speed", group: "upgrades", kind: "level", max: 4, tiers: [t(4, "Hyperdrive")] },
  { id: "upTrainCapacity", name: "Train Capacity", group: "upgrades", kind: "level", max: 6, tiers: [t(6, "Full wagons", false)] },
  { id: "upShapeMultiplier", name: "Shape Multiplier", group: "upgrades", kind: "level", max: 12, tiers: [t(6, "Multiplied", false), t(12, "Maxed multiplier", false)] },
  // Factory
  { id: "spaceBelts", name: "Space belts", group: "factory", kind: "count", tiers: [t(500, "I need Trains"), t(2000, "Milky Way")], save: [/space.?belt/i] },
  { id: "platforms", name: "Machine platforms", group: "factory", kind: "count", tiers: [t(100, "Assembly Line"), t(1000, "Factory Day")], save: [/platforms?count/i, /^platforms$/i] },
  { id: "buildings", name: "Buildings placed", group: "factory", kind: "count", tiers: [t(1000, "Builder", false), t(10000, "Megabuilder", false), t(100000, "World builder", false)], save: [/buildings?(count|placed)/i] },
  { id: "wires", name: "Wires", group: "factory", kind: "count", tiers: [t(1000, "CPU")], save: [/wires?/i] },
  { id: "swappers", name: "Swappers", group: "factory", kind: "count", tiers: [t(100, "Ranma")] },
  { id: "splitters", name: "T splitters", group: "factory", kind: "count", tiers: [t(100, "Van Damme")] },
  { id: "blueprintsSaved", name: "Blueprints saved", group: "factory", kind: "count", tiers: [t(1, "Architecture"), t(25, "Librarian", false)] },
  { id: "biggestBlueprint", name: "Biggest blueprint placed (structures)", group: "factory", kind: "count", tiers: [t(1000, "Copy Pasta")] },
  { id: "simulated", name: "Simulated machines placed", group: "factory", kind: "count", tiers: [t(1, "Simulate the Simulation")] },
  { id: "islands", name: "Islands / platforms in the save", group: "factory", kind: "count", tiers: [t(50, "Archipelago", false), t(500, "Continent", false)], derived: true, help: "Counted from the island files in your save." },
  // Trains
  { id: "locomotives", name: "Locomotives", group: "trains", kind: "count", tiers: [t(3, "Choo Choo"), t(23, "Gauge"), t(100, "Railroader")], save: [/locomotive/i] },
  { id: "rails", name: "Rails", group: "trains", kind: "count", tiers: [t(2000, "Master of Logistics")], save: [/rails?(count)?$/i] },
  { id: "wagons", name: "Wagons", group: "trains", kind: "count", tiers: [t(50, "Long haul", false), t(500, "Freight king", false)], save: [/wagon/i] },
  // Manufacture
  { id: "rockets", name: "Trading rockets launched", group: "manufacture", kind: "count", tiers: [t(1, "Lift Off"), t(13, "Apollo 13"), t(100, "Katyusha"), t(1000, "Space Route 66")], save: [/rocket/i] },
  { id: "rocketRate", name: "Peak trading rockets per minute", group: "manufacture", kind: "rate", unit: "/min", tiers: [t(100, "Trading Empire")] },
  { id: "vortexPlatforms", name: "Vortex platforms launched", group: "manufacture", kind: "count", tiers: [t(1, "We're so Back"), t(2001, "A Space Odyssey")] },
  { id: "manufactureMilestone", name: "Manufacture milestone", group: "manufacture", kind: "level", tiers: [t(4, "Acceptance"), t(6, "Searching"), t(9, "Hope")] },
  { id: "challengeMilestone", name: "Challenge difficulty milestone", group: "manufacture", kind: "level", tiers: [t(5, "As you Wish")] },
  // Classic
  { id: "msRegular", only: "regular", name: "Regular: best milestone", group: "classic", kind: "level", max: 11, tiers: [t(9, "I'm gonna be"), t(11, "Regular cleared", false)] },
  { id: "msHard", only: "hard", name: "Hard: best milestone", group: "classic", kind: "level", max: 11, tiers: [t(7, "Lucky number Slevin"), t(11, "Hard cleared", false)] },
  { id: "msInsane", only: "insane", name: "Insane: best milestone", group: "classic", kind: "level", max: 11, tiers: [t(6, "Life is pain, Highness."), t(7, "Lucky number Slevin"), t(11, "Insane cleared", false)] },
  { id: "msHex", only: "hexagonal", name: "Hexagonal: best milestone", group: "classic", kind: "level", max: 11, tiers: [t(6, "Hexagons are Bestagons"), t(11, "Hexagonal cleared", false)] },
  // Time
  { id: "playHours", name: "Hours played", group: "time", kind: "count", unit: "h", tiers: [t(10, "Getting started", false), t(50, "Hooked", false), t(100, "Centurion", false), t(500, "Lifer", false), t(1000, "Shapez for life", false)], save: [/play.?time/i, /time.?played/i, /totaltime/i] },
  { id: "saves", name: "Save files", group: "time", kind: "count", tiers: [t(5, "Multi-factory", false)] },
  // Tracker (all derived)
  { id: "updates", name: "Progress updates imported", group: "tracker", kind: "count", tiers: [t(1, "Connected", false), t(10, "Regular", false), t(50, "Dedicated", false)], derived: true },
  { id: "daysActive", name: "Days with activity", group: "tracker", kind: "count", tiers: [t(7, "A week in", false), t(30, "A month in", false), t(100, "Veteran", false)], derived: true },
  { id: "bestStreak", name: "Longest day streak", group: "tracker", kind: "count", tiers: [t(7, "Week streak", false), t(30, "Month streak", false)], derived: true },
  { id: "challengesSolved", name: "Daily challenges solved", group: "tracker", kind: "count", tiers: [t(1, "Puzzler", false), t(7, "Shape detective", false), t(30, "Shape master", false)], derived: true },
  { id: "fastestChallenge", name: "Fastest challenge (seconds, lower is better)", group: "tracker", kind: "rate", unit: "s", tiers: [], derived: true },
  { id: "distinctShapes", name: "Different shapes counted", group: "tracker", kind: "count", tiers: [t(10, "Variety", false), t(50, "Collector", false), t(200, "Encyclopedia", false)], derived: true },
  { id: "loggedShapes", name: "Shapes logged by hand", group: "tracker", kind: "count", tiers: [t(1e4, "Bookkeeper", false)], derived: true },
  { id: "favourites", name: "Favourite shapes", group: "tracker", kind: "count", tiers: [t(10, "Curator", false)], derived: true },
];

// ---------- Shop checklist (wiki Upgrades page) ----------
export const SHOP: { group: string; items: string[] }[] = [
  { group: "Machines", items: ["Cutter", "Swapper", "Trash", "Reverse Rotator", "180° Rotator", "Bent Stacker", "Overflow Splitter", "3rd Machine Level", "Fluid Tank"] },
  { group: "Platforms", items: ["3x1 Platform", "4x1 Platform", "Small L-shaped (L3)", "Large L-shaped (L4)", "T-shaped (T4)", "S-shaped (S4)", "X-shaped (C5)", "2x2 Platform", "3x2 Platform", "4x2 Platform", "3x3 Platform"] },
  { group: "Trains", items: ["Fluid Wagon", "Spacer Wagon", "Wait Stop", "Wagon Transfer Platform", "Station Spacer", "Primary Colors", "Secondary Colors", "White Color", "Roller Coaster"] },
  { group: "Wires", items: ["Wire", "Wire Bridge", "Wire Transmitter", "Wire Receiver", "Belt Filter", "Belt Reader", "Pipe Gate", "Signal Producer", "Display", "Toggle Button", "AND Gate", "OR Gate", "NOT Gate", "XOR Gate", "Comparison Gate", "Transistor Gate", "Simulated Rotator", "Shape Analyzer", "Simulated Unstacker", "Simulated Stacker", "Simulated Half Destroyer", "Simulated Painter", "Simulated Pin Pusher", "Simulated Crystal Generator", "Simulated Swapper", "Global Signal Transmitter", "Global Signal Receiver", "Operator Signal Receiver"] },
  { group: "Decorations", items: ["Label"] },
];

// ---------- Achievement list (83) ----------
export const ACHIEVEMENTS: { name: string; desc: string; group: string }[] = [
  ...[["Shapeshifter I", "Send 1,000 shapes into the Vortex"], ["Shapeshifter II", "Send 10,000 shapes into the Vortex"], ["Shapeshifter III", "Send 100,000 shapes into the Vortex"], ["Shapeshifter IV", "Send 1,000,000 shapes into the Vortex"], ["Feed 'em All", "Unlock every Vortex input"], ["Emerging Operator", "Deliver over 300 valid shapes per second to the Vortex"], ["The Logo!", "Deliver the shapez 2 logo to the Vortex"], ["What happens to the Driver?", "Deliver over 2,500 valid shapes to the Vortex in under 5 seconds"]].map(([name, desc]) => ({ name, desc, group: "Vortex" })),
  ...[["Certified", "Earn your operator license"], ["Promotion", "Reach Operator Level 10"], ["Career", "Reach Operator Level 50"], ["Marathon", "Reach Operator Level 100"], ["Can't Stop", "Reach Operator Level 250"], ["Specialist", "Level 10 on any operator shape"], ["Min Maxer", "Level 20 on any operator shape"], ["Peak", "Level 30 on any operator shape"], ["MAMmon", "Level 10+ on any random operator shape"], ["MAMmoth", "Level 25+ on any random operator shape"], ["MAMma", "Level 50+ on any random operator shape"], ["Level Base", "Level 5 on all operator shapes"], ["Jack of All Trades", "Level 10 on all operator shapes"], ["Excellency", "Level 15 on all operator shapes"]].map(([name, desc]) => ({ name, desc, group: "Operator" })),
  ...[["Stience", "Spend 5,000 research credits"], ["Scutoid", "Spend 50,000 research credits"], ["Richard Sanchez", "Spend 150,000 research credits"], ["Captain Future", "Unlock all milestones and shop items"], ["Simulate the Simulation", "Place a simulated machine"]].map(([name, desc]) => ({ name, desc, group: "Research" })),
  ...[["Architecture", "Save a blueprint"], ["Copy Pasta", "Place a blueprint with 1,000+ structures"], ["3.50", "Own 35,000 blueprint credits"], ["It's Piling Up", "Own 200,000 blueprint credits"], ["Rich Rich Rich", "Own 1,000,000 blueprint credits"], ["Whale", "Spend 1,000,000 blueprint credits in total"]].map(([name, desc]) => ({ name, desc, group: "Blueprints" })),
  ...[["I need Trains", "Have 500 space belts"], ["Milky Way", "Have 2,000 space belts"], ["Assembly Line", "Have 100 machine platforms"], ["Factory Day", "Have 1,000 machine platforms"], ["Choo Choo", "Have 3 locomotives"], ["Gauge", "Have 23 locomotives"], ["Railroader", "Have 100 locomotives"], ["Master of Logistics", "Have more than 2,000 rails"], ["CPU", "Have more than 1,000 wires"], ["Ranma", "Have 100 swappers"], ["Van Damme", "Have 100 T splitters"], ["Faster", "Unlock maximum train speed"], ["Hyperdrive", "Upgrade trains to maximum speed"]].map(([name, desc]) => ({ name, desc, group: "Factory" })),
  ...[["Lift Off", "Launch 1 trading rocket"], ["Apollo 13", "Launch 13 trading rockets"], ["Katyusha", "Launch 100 trading rockets"], ["Space Route 66", "Launch 1,000 trading rockets"], ["Acceptance", "Complete milestone 4"], ["Searching", "Complete milestone 6"], ["Hope", "Complete milestone 9"], ["We're so Back", "Rebuild and launch your Vortex platform"], ["A Space Odyssey", "Launch 2,001 Vortex platforms"], ["Trading Empire", "Launch 100 trading rockets per minute"], ["As you Wish", "Reach milestone 5 in Challenge difficulty"]].map(([name, desc]) => ({ name, desc, group: "Manufacture" })),
  ...[["I'm gonna be", "Reach milestone 9 in any Classic scenario"], ["Hexagons are Bestagons", "Reach milestone 6 in Classic, Hexagonal"], ["Life is pain, Highness.", "Reach milestone 6 in Classic, Insane"], ["Lucky number Slevin", "Reach milestone 7 in Classic, Hard or Insane"], ["Yellow Bug", "Deliver 5,000 Yellow Bug shapes in Classic, Regular"]].map(([name, desc]) => ({ name, desc, group: "Classic" })),
  ...[["Player", "Unlock 10 achievements"], ["Serious", "Unlock 25 achievements"], ["Achiever", "Unlock 50 achievements"], ["Platinum", "Unlock all achievements"]].map(([name, desc]) => ({ name, desc, group: "Achievement count" })),
  ...["Rodriguez", "Alien", "Break It 'Til You Make It", "Captivity Device", "Devils", "These boots are made for walking", "Frost Companion", "Galactic Lotus", "Good Luck on This One", "Hextangles", "Let's Game It Out", "Mecha Bot", "Primitive Parasite", "Robot", "Shelled Trooper", "Third Legacy", "Toxic Blooming"].map(name => ({ name, desc: "Hidden achievement", group: "Hidden" })),
];

// ---------- XP ----------
/** XP for reaching tier k of a stat: later tiers are worth more; real achievements give a bonus. */
export const tierXp = (k: number, achievement?: boolean) => 100 * (k + 1) * (k + 1) + (achievement ? 150 : 0);
export function levelFromXp(xp: number) {
  // Level n needs 250 * n^1.6 XP in total.
  let n = 1;
  while (250 * Math.pow(n, 1.6) <= xp) n++;
  const lo = n === 1 ? 0 : 250 * Math.pow(n - 1, 1.6), hi = 250 * Math.pow(n, 1.6);
  return { level: n, into: xp - lo, need: hi - lo, frac: (xp - lo) / (hi - lo) };
}
export const TITLES = ["Belt Rookie", "Shape Apprentice", "Cutter Cadet", "Stacker Specialist", "Paint Technician", "Pin Pusher Pro", "Crystal Engineer", "Train Conductor", "Platform Architect", "Operator Elite", "Vortex Master", "Shapez Legend"];
export const titleFor = (level: number) => TITLES[Math.min(TITLES.length - 1, Math.floor((level - 1) / 3))];
