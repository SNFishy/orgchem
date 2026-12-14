// The multiverse: four universes, each with its own planets, mutations, seeds and mini planets.
// Prime is the original. Verdant, Ember and Abyss reuse the same shapes and odds (so the game
// balances the same) but every name, colour, blurb and look is their own.
//
// Which universe is active is fixed for the life of the page: it is read once from localStorage
// when the game loads, and switching universe saves and reloads. That keeps every catalogue a plain
// constant everywhere else in the code.

export interface RealmMeta {
  id: number;
  key: string;
  name: string;
  tagline: string;
  color: string;
  accent: string;
  /** Charter Rank needed to open it (each also needs the previous universe visited) */
  rank: number;
  twist: string;
  icon: string;
}
export const REALMS: RealmMeta[] = [
  { id: 0, key: "prime", name: "Prime", tagline: "The universe you started in.", color: "#7fb0ff", accent: "#b27cff", rank: 0, twist: "The original universe. Balanced odds everywhere.", icon: "galaxy" },
  { id: 1, key: "verdant", name: "Verdant", tagline: "Overgrown jungle and ocean worlds, with life everywhere.", color: "#4fdc8c", accent: "#b6ff5c", rank: 15, twist: "Garden plots grow twice as fast.", icon: "sprout" },
  { id: 2, key: "ember", name: "Ember", tagline: "Volcanic, metal and crystal worlds around hot stars.", color: "#ff7a3a", accent: "#ffcf4a", rank: 30, twist: "Gold odds are doubled, but every scan builds heat. Overheat and you must cool down or vent.", icon: "flame" },
  { id: 3, key: "abyss", name: "Abyss", tagline: "Dark matter and void, with ghostly, glitchy worlds.", color: "#9a6bff", accent: "#5ae0ff", rank: 50, twist: "Void and Shiny odds are doubled, but the map stays dark until you scan it.", icon: "hole" },
];
export const REALM_COUNT = REALMS.length;

export const REALM: number = (() => {
  try {
    const v = Number(globalThis.localStorage?.getItem("sc.realm"));
    return v >= 0 && v < REALM_COUNT ? Math.floor(v) : 0;
  } catch {
    return 0;
  }
})();
export const REALM_META = REALMS[REALM];

/** How each universe recolours the Prime looks. */
export interface Palette { tint: string; amount: number; sat: number; shade: number; hue: number; glow?: string; cracks?: string; clouds?: number; atmo?: string }
export const PALETTES: Palette[] = [
  { tint: "#ffffff", amount: 0, sat: 1, shade: 1, hue: 0 },
  { tint: "#3fdc8c", amount: 0.28, sat: 1.25, shade: 1, hue: 0.04, glow: "#9dff7a", clouds: 0.15, atmo: "#9fffcf" },
  { tint: "#ff6a2a", amount: 0.32, sat: 1.3, shade: 0.92, hue: -0.03, cracks: "#ff5a1a", atmo: "#ffb070" },
  { tint: "#5a2aff", amount: 0.38, sat: 0.9, shade: 0.62, hue: 0.08, glow: "#8a6cff", atmo: "#7a5cff" },
];

// ---------------------------------------------------------------- planets
// Per archetype, in Prime's order: [name, blurb, "Sub|blurb", ...] with one entry per Prime subtype.
type ArchRow = [string, string, ...string[]];
export const ARCH_NAMES: Record<number, ArchRow[]> = {
  1: [
    ["Mossrock World", "Bare stone slowly claimed by lichens and creeping moss.", "Lichen-pocked|Craters ringed with grey-green lichen.", "Sporedust|A fine drift of spores covers old crater fields.", "Rootsplit|Roots as wide as rivers have cracked the crust apart.", "Petrified|An ancient forest turned entirely to stone."],
    ["Savanna World", "Warm grasslands, dry riverbeds and lone giant trees.", "Grass Sea|Golden grass waves from pole to pole.", "Baobab Plain|Lone swollen trees dot endless plains.", "Bloom Flats|Dry lakebeds burst into flower after rare rains.", "Termite Mesa|Clay towers built by something very small and very busy."],
    ["Kelp World", "Oceans thick with kelp forests that rise to the surface.", "Kelp Isles|Floating rafts of kelp large enough to walk on.", "Deepweed|Kelp so tall it reaches from the sea floor to the sky.", "Lagoon|Warm shallow lagoons full of glowing weed.", "Tidewrack|Storms pile rotting seaweed into drifting mountains."],
    ["Eden World", "Mild, green and teeming. The best places to live in Verdant.", "Meadowland|Rolling meadows and slow, clear rivers.", "Orchard|Forests of fruit trees cover whole continents.", "Greatwood|A single forest wraps one huge continent.", "Paradise|A world that seems to have been tended by a gardener."],
    ["Canopy World", "Rainforest so dense the ground hasn't seen light in ages.", "Cloudforest|Mist hangs permanently between the treetops.", "Mangrove|Tangled roots wade through warm brackish water.", "Mushroom Vale|Toadstools taller than towers glow orange at dusk.", "Purpleleaf|Leaves tuned to a red sun turn the forests violet."],
    ["Heath World", "Cool moors of heather, bracken and stubborn shrubs.", "Moorland|Purple heather under low grey cloud.", "Bogland|Peat bogs thousands of years deep.", "Pinewood|Dark pine forests between snowy uplands."],
    ["Frostbloom World", "Frozen worlds where flowers grow in the ice.", "Icemoss|Glaciers furred with pale green moss.", "Lily Ice|Frozen seas dotted with flowers trapped in the ice.", "Spring Vents|Warm springs feed green oases in the snow.", "Snowflower|White petals drift down like snow forever."],
    ["Firefern World", "Hot volcanic ground where fire-loving ferns thrive.", "Ashfern|Black ash fields with red fern fronds.", "Lava Garden|Rivers of magma lined with glowing plants.", "Hotspring|Boiling pools in every colour of algae.", "Charwood|Charred forests that regrow after every eruption."],
    ["Rotbloom World", "Swamps of decay where the air is thick and sweet.", "Fungus Haze|A yellow haze of spores hides the surface.", "Bloatmarsh|Swollen marsh plants pop and hiss.", "Mildew|Grey-white rot covers everything soft."],
    ["Spore Giant", "A gas giant whose clouds are full of floating life.", "Pollen Bands|Golden pollen streams in neat bands.", "Bloomstorm|A storm made of drifting petals.", "Hothouse|Heat and damp make the upper clouds steam.", "Blossom|Soft pink and green bands, like a flower bed."],
    ["Dew Giant", "A cool giant beaded with drops of condensed mist.", "Mintmist|Pale mint haze, almost featureless.", "Rainshadow|Deep green with darker storm spots.", "Fernhaze|Teal cloud with fast white streaks."],
    ["Sunflower World", "Tidally locked. One face turns to its star forever.", "Petal Eye|A ring of green around a bright sunny face.", "Seared Eye|A scorched dayside and a frozen forest night."],
    ["Amber World", "Hardened sap and resin, with old life trapped inside.", "Copal|Clear golden resin cliffs.", "Fossil Amber|Dark amber with shapes frozen inside.", "Honeyglass|Resin that throws warm light in every direction."],
    ["Peat World", "Deep black soil built from a billion years of leaves.", "Loam|Black, rich and crumbling.", "Coal Garden|Seams of coal threaded with green crystal."],
    ["Copperleaf World", "Metallic plants pull ore from the ground into their leaves.", "Bronzewood|Forests with leaves of dull bronze.", "Root Core|The bare core of a world, still wrapped in roots."],
    ["Gaia World", "A single living organism the size of a planet.", "Glowmind|Its forests pulse with light when it thinks.", "Reefheart|Coral grows over land and sea like a heartbeat."],
    ["Arcology World", "Cities built inside giant living trees.", "Treecity|Towers grown from wood, lit green at night."],
    ["Overgrown World", "A shattered world held together by enormous vines.", "Vinebound|Plates of crust tied together with living rope.", "Seedring|A ring of debris thick with sprouting seeds."],
  ],
  2: [
    ["Slag World", "Airless rock fused and refused by endless heat.", "Slag Field|Puddles of cooled slag in every crater.", "Cinder|Black cinders drift over old impact sites.", "Heatcracked|Thermal stress has shattered the surface into tiles.", "Fused Glass|Its surface is one smooth sheet of dark glass."],
    ["Scorch World", "Bone-dry worlds baked under hot white stars.", "Ember Dunes|Red dunes that glow faintly at night.", "Furnace Gorge|Canyons hot enough to cook in.", "Ash Pans|Grey flats of fine, warm ash.", "Brimstone Mesa|Sulphur-yellow mesas under an orange sky."],
    ["Boiling World", "Oceans held just below the boil by crushing pressure.", "Steam Isles|Islands lost in rolling steam.", "Pressure Deep|A hot ocean hundreds of kilometres deep.", "Vent Reef|Black smokers build towering mineral reefs.", "Scald Storm|Hurricanes of scalding rain."],
    ["Forge World", "Rare worlds with seas, weather and furnaces of life.", "Hearth|Warm continents and copper seas.", "Ironland|Rusty continents ribbed with mountain forges.", "Anvil|One flat supercontinent under a red sky.", "Golden Age|A rich, warm world. Smiths call it the perfect forge."],
    ["Cinderwood World", "Forests of heat-proof trees with glowing bark.", "Emberwood|Trees with bark like banked coals.", "Tarmarsh|Bubbling tar pits and black reeds.", "Charcap|Fire fungus in orange and cream.", "Smoulderleaf|Leaves that smoulder without ever burning."],
    ["Ashland World", "Cool plains buried under old volcanic ash.", "Ash Steppe|Grey grass under a hazy sky.", "Cinderfrost|Frozen ash cracked into polygons.", "Soot Forest|Black conifers between grey caps."],
    ["Steamfrost World", "Ice worlds warmed from below by hidden furnaces.", "Hot Glacier|Ice sheets melting from underneath.", "Steam Shell|A cracked ice shell vents steam from every fault.", "Geyser Fields|Boiling geysers erupt into space.", "Sooted Snow|Snow grey with volcanic soot."],
    ["Inferno World", "Lava everywhere, and hotter than anywhere else.", "Rivers of Fire|Black crust split by blazing magma.", "Caldera Sea|A single ocean of churning magma.", "Mountain of Fire|Volcanoes taller than any mountain.", "Black Glass|Volcanic glass veined with live rock."],
    ["Sulphur World", "Choking yellow worlds of vents and acid.", "Brimstone Haze|Sulphur clouds over a molten surface.", "Vent Plains|Yellow plains dotted with steaming fumaroles.", "Chlorine Fire|A green sky over scorched white rock."],
    ["Blaze Giant", "A gas giant lit from within like a lantern.", "Flame Bands|Orange and gold bands racing past each other.", "Firestorm|A burning storm older than its star.", "Searing Giant|Orbiting so close its clouds catch fire.", "Copper Bands|Soft copper, rust and gold bands."],
    ["Smoke Giant", "A smoky giant of soot and slow-burning gas.", "Smokeglass|Pale grey haze, nearly featureless.", "Charcoal|Deep grey with dark burning spots.", "Rustmist|Rusty haze with fast bright streaks."],
    ["Furnace Eye World", "One face boils, the other is a frozen cinder.", "Cinder Eye|A ring of melt around a glowing dayside.", "Magma Eye|A molten face staring at its sun."],
    ["Ruby World", "Crystal worlds grown in extreme heat.", "Fire Quartz|Orange crystal spires kilometres tall.", "Garnet Field|Deep red crystals under a black sky.", "Flame Prism|Crystals that split light into fire."],
    ["Soot World", "Carbon worlds, sooty and smouldering.", "Charcoal|Black plains under tar-brown cloud.", "Black Diamond|A mantle of dark diamond laid bare."],
    ["Anvil World", "Dense metal worlds that ring like bells when struck.", "Hammered|Its surface is beaten flat in glowing stripes.", "Core Iron|The naked iron core of a boiled-off giant."],
    ["Phoenix World", "A living world that burns and is reborn.", "Emberlight|Forests that glow like coals at night.", "Flamecoral|Red coral grows over land and sea alike."],
    ["Foundry World", "One planet-wide foundry, never cooling.", "Smelter City|Towers of iron, lit orange at night."],
    ["Molten World", "A broken world bleeding magma into space.", "Split Furnace|Plates drifting apart over a white-hot core.", "Slag Ring|Debris and slag held in a molten ring."],
  ],
  3: [
    ["Hollow World", "Lifeless rock that seems thinner than it should be.", "Pitted Null|Craters that swallow light.", "Grey Static|A fizz of grey dust that never settles.", "Fault Glitch|Its crust breaks in perfect straight lines.", "Blackglass|A surface of glass so dark it looks like a hole."],
    ["Fade World", "Dry worlds that seem to fade at the edges.", "Ghost Dunes|Pale dunes that leave no shadows.", "Null Canyon|Canyons that go down further than they should.", "Bleach Pans|Colourless flats, as if painted out.", "Dim Mesa|Violet mesas under a black sky."],
    ["Abyssal World", "Black oceans lit only by things that live in them.", "Lantern Isles|Islands lit by glowing water.", "Trench|No land, just a black ocean with no floor.", "Glow Reef|Reefs that light the sea from below.", "Black Storm|Lightning flashes in a lightless sea."],
    ["Echo World", "Strangely familiar worlds, like memories of somewhere else.", "Remembered|Blue seas and green land, a little too perfect.", "Doubled|Continents that repeat on the other side.", "Single Land|One continent shaped like a closed eye.", "Mirage|A perfect world that flickers when you look away."],
    ["Shade World", "Forests that grow in the dark and glow in violet.", "Gloomwood|Black trees with violet leaves.", "Mire|Dark marsh, glowing faintly.", "Pale Caps|Colourless fungi taller than towers.", "Nightleaf|Leaves that only open in shadow."],
    ["Dusk World", "Cold, quiet plains under a starless sky.", "Grey Steppe|Ashen grass under a dim sky.", "Still Frost|Frozen ground that never cracks or moves.", "Shadow Pines|Black pines between dark ice caps."],
    ["Null Ice World", "Ice so cold it stopped reflecting light.", "Dark Glacier|Black ice sheets grinding slowly.", "Sealed Void|An ocean under ice that gives no echo.", "Cold Geyser|Geysers of something that isn't water.", "Snowblind|White snow that somehow looks dark."],
    ["Void Magma World", "Lava that glows violet instead of red.", "Rifted Dark|Black crust split by violet magma.", "Night Sea|A magma ocean that gives off no heat.", "Dark Cones|Volcanoes erupting black ash.", "Void Glass|Black glass veined with violet light."],
    ["Static World", "A crackling world of glitchy haze.", "Static Haze|A buzzing haze hides the ground.", "Glitch Plains|The surface seems to stutter.", "Null Fog|A grey-green fog with no source."],
    ["Phantom Giant", "A gas giant that is mostly not there.", "Ghost Bands|Faint pale bands, half transparent.", "Rift Storm|A storm that opens into somewhere else.", "Cold Glow|Dark clouds lit by violet heat.", "Lilac Haze|Soft violet, grey and blue bands."],
    ["Wraith Giant", "A cold, dim giant of thin dark gas.", "Pale Wraith|Pale grey, almost invisible.", "Deep Wraith|Deep indigo with black spots.", "Static Streak|Dark teal haze with flickering streaks."],
    ["Watcher World", "Tidally locked worlds that seem to stare back.", "Pale Eye|A ring of grey around a dim blind eye.", "Glowing Eye|A violet face that never blinks."],
    ["Prism Void World", "Crystal worlds that bend space around them.", "Null Quartz|Crystals that hold no reflection.", "Void Amethyst|Deep violet crystal under a black sky.", "Broken Prism|Crystals that split light into static."],
    ["Umbra World", "Carbon worlds darker than the space around them.", "Lightless|Plains that absorb every photon.", "Black Gem|A mantle of black diamond, fully exposed."],
    ["Dark Metal World", "Iron worlds with faint, cold magnetic glow.", "Field-scarred|Stripes of cold light where field lines meet.", "Dead Core|The bare core of a giant that vanished."],
    ["Dreaming World", "A living world that seems to be asleep.", "Dreamglow|Its forests flicker as if dreaming.", "Hush Reef|Pale coral that grows without sound."],
    ["Ruin World", "Cities long empty, still lit by something.", "Silent City|Grey towers to the horizon, lit violet at night."],
    ["Torn World", "A world being slowly pulled into the void.", "Rift Crust|Plates drift apart over a core of darkness.", "Null Ring|What remains of a planet, held in a ring of shadow."],
  ],
};
/** 13 terrain + 13 gas morph names per universe, in Prime's order. */
export const MORPH_NAMES: Record<number, string[]> = {
  1: ["Wild", "Burrowed", "Rooted", "Rainy", "Wilted", "Elder", "Frostbitten", "Sunscorched", "Dusky", "Dewy", "Thornwrapped", "Overgrown", "Firefly",
    "Wild", "Pollen-banded", "Gusty", "Faded", "Shaded", "Humid", "Whirling", "Frosted", "Sunset", "Shimmering", "Inverse", "Deepwood", "Sunlit"],
  2: ["Raw", "Pitted", "Faulted", "Smoky", "Sooted", "Old-forged", "Quenched", "Blistered", "Redshift", "Fire-veined", "Blackforged", "Molten", "White-hot",
    "Raw", "Seared", "Firestorm", "Bleached", "Smoked", "Smogged", "Whirlfire", "Quenched", "Kindled", "Flaring", "Reversed", "Cinder-deep", "Blazing"],
  3: ["Null", "Hollowed", "Fractal", "Static", "Grey", "Forgotten", "Rimed", "Burnt-out", "Umbral", "Glitched", "Eclipsed", "Unstable", "Phantom",
    "Null", "Striated", "Turbulent", "Washed", "Shadowed", "Fogged", "Spiral", "Rimed", "Afterglow", "Flickering", "Negative", "Bottomless", "Haloed"],
};

// ---------------------------------------------------------------- mutations
// 50 per universe, matching Prime's rarity and pattern slots: [name, colour, blurb]
type Row = [string, string, string];
export const MUT_NAMES: Record<number, Row[]> = {
  1: [
    ["Leafy", "#6fcf5a", "Broad leaves sprout from every surface."], ["Dewy", "#cfefff", "Morning dew that never dries."], ["Freckled", "#d8b070", "Little brown spots of pollen."], ["Vined", "#3f8f3a", "Vines wrap the world in stripes."], ["Blooming", "#ffb3d1", "A soft pink glow from a billion flowers."],
    ["Barky", "#8a5a3a", "Thick bark grows over the crust."], ["Lichened", "#a8c87a", "Pale lichen blotches everywhere."], ["Pollened", "#ffe07a", "A yellow dusting of pollen."], ["Misty", "#bcd6c6", "Warm mist curls through the valleys."], ["Petalled", "#ffd0e0", "Petals drift like snow."],
    ["Boggy", "#5a6a3a", "Soft wet bog covers the lowlands."], ["Sapped", "#e8e0a0", "Its colour has been drunk by roots."], ["Shaded", "#2a4a3a", "Dark leafy shade pools in valleys."], ["Breezy", "#cfe8d0", "Breezes leave long streaks in the grass."], ["Sunkissed", "#ffcf7a", "Warm golden sunlight on everything."],
    ["Firefly", "#d8ff5a", "Tiny lights trace its rivers."], ["Sporey", "#c0a0ff", "Puffs of spores burst from below."], ["Budding", "#ff9fe0", "Fat buds swell all over it."], ["Shelled", "#ff9f7f", "Spiral shells cover the shores."], ["Mirrorleaf", "#dff5e8", "Its leaves reflect the sky."],
    ["Glittermoss", "#f0ffa0", "Moss that sparkles in sunlight."], ["Bramble", "#4f7f2a", "Thorny brambles knot the land."], ["Fruity", "#ff7a7a", "Fruit hangs from every branch."], ["Nectar", "#ffb52e", "Sweet nectar flows in slow rivers."], ["Mulch", "#5a4a3a", "Rotting leaves fall forever."],
    ["Luminous Root", "#3affb8", "Roots glow along the fault lines."], ["Cottony", "#ffffff", "White cotton clouds of seed fluff."], ["Emerald", "#2fbf6a", "Polished green stone in huge facets."], ["Canopy Galaxy", "#7affb0", "A galaxy of fireflies swirls in its clouds."], ["Starseed", "#f0fff0", "Seeds glitter like stars on the night side."],
    ["Wisp", "#c9ffe0", "Faint green wisps drift around it."], ["Chlorophyll", "#5aff5a", "Green energy arcs between the poles."], ["Malachite", "#3fd18a", "Banded green stone covers the crust."], ["Seedpod", "#d9e6c0", "Covered in round, pale seed pods."], ["Sakura", "#ffb3d1", "Cherry blossom carpets the world."],
    ["Thunderbloom", "#ffe14a", "Flowers that open with a crack of thunder."], ["Iridescent", "#9fffe0", "Its leaves shift colour as it turns."], ["Heartwood", "#6a3a2a", "Dark wood veined with glowing sap."], ["Verdant Aurora", "#7dffb5", "Green curtains of light wrap it whole."], ["Pollen Nebula", "#ffe06b", "It sits inside a cloud of golden pollen."],
    ["Photosynth", "#cfff4a", "It shines like a tiny green sun."], ["Deepgreen", "#0a4a3a", "Deep green darkness with something glowing below."], ["Halo Bloom", "#f8fff0", "Brilliant white flowers pour light."], ["Starflower", "#a8ffc8", "Constellations of flowers bloom on its face."], ["Worldtree", "#3aff8a", "A single tree has begun to swallow it."],
    ["Phoenixleaf", "#ff7a2a", "Leaves of fire circle the planet."], ["Jadecut", "#c8ffe0", "Every surface is cut jade."], ["Solstice", "#ffd04a", "A permanent ring of sunrise surrounds it."], ["Overgrowth", "#20ff70", "Life bends space around it."], ["First Bloom", "#ffffff", "The first flower that ever opened."],
  ],
  2: [
    ["Searing", "#ff5a1a", "Lines of white-hot rock glow through its crust."], ["Steamed", "#e0e0e0", "A layer of steam beads on everything."], ["Scorched", "#2a1a1a", "Black scorch marks dot the surface."], ["Banded Iron", "#a05030", "Stripes of rust wrap the world."], ["Kindled", "#ffb070", "A warm halo of heat shimmer."],
    ["Oxidised", "#c0582c", "Rust has eaten every surface."], ["Sooty", "#4a4a4a", "Patches of soot cling everywhere."], ["Cindered", "#e8a060", "Warm cinders blow over everything."], ["Fumed", "#77707a", "Fumes swirl endlessly through the sky."], ["Ashen", "#d0d0d0", "Pale ash crusts sparkle in the light."],
    ["Tarry", "#2a2020", "Sticky tar flats cover the lowlands."], ["Bleached", "#f0e8e0", "Heat has bleached the colour out."], ["Smouldering", "#5a2a1a", "Smouldering clouds pool in the valleys."], ["Heatwave", "#ffd0a0", "Heat haze leaves long streaks across it."], ["Sunburnt", "#ff8a4a", "Scorched orange by a hot star."],
    ["Arcing", "#ffd04a", "Electric arcs crawl through the veins."], ["Sulphuric", "#e8e04a", "Bubbling yellow pools leak from below."], ["Boiling", "#ff9f7f", "Huge bubbles of molten rock pop."], ["Crystal Slag", "#ff6b81", "Slag crystallises into branching shapes."], ["Chromed", "#e8e8f0", "Its colours flip like hot chrome."],
    ["Sparking", "#fff0a0", "Sparks fly from every ridge."], ["Spiked", "#8a3a2a", "Jagged slag spikes jut from the ground."], ["Candied", "#ff8a6a", "Caramelised rock in sweet swirls."], ["Molten Gold", "#ffb52e", "Liquid gold flows slowly over the land."], ["Ashfall", "#5a5a5a", "Volcanic ash rains down without end."],
    ["Neon Forge", "#ff3a6a", "Neon lines trace its fault lines."], ["Smoke Plume", "#bfbfbf", "Columns of white smoke hide the surface."], ["Garnet", "#c02040", "Huge garnet facets cover the surface."], ["Firewheel", "#ff6a2a", "A wheel of fire swirls in its clouds."], ["Spark Field", "#ffe0a0", "The night side glitters with sparks."],
    ["Heat Ghost", "#ffd0c0", "A faint shimmering outline of heat."], ["Plasma Arc", "#ff4fd8", "Pink plasma arcs between the poles."], ["Carnelian", "#e06030", "Polished orange stone covers the crust."], ["Crater Forge", "#e0c0a0", "Covered in perfect glowing craters."], ["Ember Bloom", "#ff7a5a", "Fire flowers carpet the entire world."],
    ["Thunderforge", "#ffe14a", "Golden lightning hammers the surface."], ["Heat Prism", "#ffb0a0", "Its colours shimmer with heat."], ["Obsidian Fire", "#4a1a2a", "Black glass with burning red seams."], ["Corona", "#ffcf4a", "A corona of flame wraps it completely."], ["Ember Nebula", "#ff6b3a", "It sits inside its own glowing ash cloud."],
    ["Sunforged", "#ffd04a", "It shines almost like a small sun."], ["Magma Abyss", "#4a0a0a", "Deep red darkness with fire below."], ["White Heat", "#fff4e0", "Blinding white heat pours off it."], ["Starforge", "#ffc8a0", "Glowing anvils dot its surface like stars."], ["Meltdown", "#ff2a2a", "Its edges are beginning to melt into space."],
    ["Firebird", "#ff5a2a", "Burning wings circle the planet."], ["Ruby Cut", "#ff4a6a", "Every surface is cut ruby."], ["Solar Flare", "#ff9a3a", "A permanent flare arcs from its surface."], ["Supernova", "#ffe0b0", "Space buckles around its heat."], ["First Fire", "#ffffff", "The very first flame, still burning."],
  ],
  3: [
    ["Glitched", "#5ae0ff", "Lines of broken light flicker through the crust."], ["Rimed", "#c0d0e0", "A skin of black frost covers everything."], ["Dotted", "#9a8aff", "Round holes in reality dot the surface."], ["Scanlined", "#8a8aaa", "Horizontal lines wrap it from pole to pole."], ["Haloed", "#b0a0ff", "A faint dark halo surrounds the planet."],
    ["Tarnished", "#6a5a7a", "Everything looks old and dulled."], ["Lichen-null", "#6a8a8a", "Pale patches where nothing reflects."], ["Grainy", "#a0a0b0", "A grainy film covers it, like old video."], ["Smoky Void", "#40384a", "Black smoke curls through the sky."], ["Salted Static", "#e0e0f0", "White noise crusts sparkle oddly."],
    ["Murky", "#3a3048", "Murky dark flats cover the lowlands."], ["Washed Out", "#d0d0e0", "All of its colour has drained away."], ["Inkwell", "#1a1a30", "Pools of ink gather in the valleys."], ["Driftlined", "#a0b0c0", "Long streaks as if smeared by a hand."], ["Afterimage", "#c0a0ff", "A violet afterimage burned onto its face."],
    ["Flicker", "#5affff", "Lightning crawls in the wrong direction."], ["Corrupt", "#7aff9a", "Green noise leaks from below."], ["Bubbling Null", "#c08aff", "Bubbles of nothing rise and pop."], ["Fractal", "#ff8aff", "Repeating patterns grow over its face."], ["Mirror", "#e0e8ff", "Its colours are reflected inside out."],
    ["Pixel Dust", "#f0f0ff", "Pixel-like specks catch every ray of light."], ["Shardspike", "#5a4a8a", "Shards of dark glass jut out of the ground."], ["Candy Static", "#ff9ae0", "Pastel static in sweet swirls."], ["Dark Honey", "#a06a2a", "Black amber flows slowly over the land."], ["Ashen Null", "#4a4a5a", "Grey nothing rains down without end."],
    ["Neon Rift", "#6affff", "Neon rifts trace its fault lines."], ["Fogbound", "#e0e0f8", "Pale fog hides the surface."], ["Voidstone", "#6a5aff", "Huge dark crystal facets cover the surface."], ["Spiral Null", "#7a5aff", "A tiny dark galaxy swirls in its clouds."], ["Pinprick", "#ffffff", "The night side is full of pinprick stars."],
    ["Spectral", "#c9f7ff", "Faint, translucent and eerily quiet."], ["Null Arc", "#ff4fd8", "Arcs of nothing jump between the poles."], ["Onyx", "#2a2a3a", "Polished black stone covers the crust."], ["Moonless", "#c0c0d0", "Covered in perfect dark craters."], ["Ghost Bloom", "#e0d0ff", "Pale flowers bloom where nothing should grow."],
    ["Thunder Null", "#a0a0ff", "Silent violet lightning never stops."], ["Shifting", "#ff9fe0", "Its colours flicker as it turns."], ["Event Glass", "#2a1a5a", "Black glass with glowing violet seams."], ["Dark Aurora", "#7a5aff", "Curtains of dark aurora wrap it."], ["Null Nebula", "#5a3aff", "It sits inside its own dark nebula."],
    ["Blacklight", "#d0b0ff", "It shines with light you can't quite see."], ["Abyss", "#0a0a3a", "Deep blue darkness with something glowing below."], ["Overexposed", "#fffbff", "Brilliant white light pours off it."], ["Dead Stars", "#a8a8ff", "Burnt-out constellations glow on its surface."], ["Unmade", "#3a0aff", "The void has started to eat at its edges."],
    ["Wraithfire", "#8a5aff", "Ghostly fire wings circle the planet."], ["Black Diamond", "#d0e0ff", "Every surface is cut black diamond."], ["Total Eclipse", "#6a4aff", "A permanent eclipse ring surrounds it."], ["Event Horizon", "#d0b0ff", "Space bends around it like a black hole."], ["Before Time", "#ffffff", "Something from before the first star."],
  ],
};
export const MUT_MOD_NAMES: Record<number, string[]> = {
  1: ["Twin|Two layers grow over each other.", "Rampant|Spreading faster than anyone can track.", "Old-growth|A settled, ancient form.", "Fresh|Bright as new leaves.", "Feral|Patchy, as if it spread on its own.", "Regal|A rich, deep green.",
    "Hollow|Strangely thin at the centre.", "Grand|Covers more of the world than most.", "Sprouting|Only just appeared.", "Tangled|Knotted and wild.", "Moonlit|Touched by moonlight.", "Rotting|Dark and sweetly decaying.",
    "Blessed|Botanists think it's lucky.", "Blighted|Botanists won't touch it.", "Echo|It seems to repeat itself.", "Prime|The purest form ever recorded.", "Lost|Thought to be extinct.", "Evergreen|It never fades.", "Primeval|Older than the first forest."],
  2: ["Twin|Two layers forged together.", "Wild|Wilder and less predictable than usual.", "Ancient|An old, settled form.", "Bright|Unusually clear and hot.", "Feral|Patchy, as if it spread on its own.", "Imperial|A rich, royal shade.",
    "Hollow|Strangely cool at the centre.", "Grand|Covers more of the world than most.", "Newforged|Fresh from the furnace.", "Cracked|Broken into glowing shards.", "Starforged|Touched by starfire.", "Dread|Dark and smouldering.",
    "Sacred|Smiths think it's lucky.", "Cursed|Smiths won't touch it.", "Echo|It seems to repeat itself.", "Prime|The purest form ever recorded.", "Lost|Thought to be extinct.", "Undying|It never cools.", "Primordial|Older than the first star."],
  3: ["Twin|Two layers, slightly out of sync.", "Wild|Unpredictable, even for the void.", "Ancient|An old, settled form.", "Clear|Unusually sharp and defined.", "Feral|Patchy, as if it spread on its own.", "Regal|A rich, deep violet.",
    "Hollow|There's nothing at the centre.", "Grand|Covers more of the world than most.", "Neo|A fresh form that only appeared recently.", "Shattered|Broken into sharp fragments.", "Astral|Touched by dead starlight.", "Dread|Deeply unsettling.",
    "Sacred|Some pilots think it's lucky.", "Cursed|Some pilots won't land on it.", "Echo|It repeats itself, slightly wrong.", "Prime|The purest form ever recorded.", "Lost|It shouldn't exist anymore.", "Eternal|It never fades.", "Before|Older than the universe it's in."],
};

// ---------------------------------------------------------------- seeds
// 51 per universe, matching Prime's rarity and planet-kind slots: [name, colour, blurb]
export const SEED_NAMES: Record<number, Row[]> = {
  1: [
    ["Pip Seed", "#9a8a6a", "A tiny pip. Everyone in Verdant starts here."], ["Grass Seed", "#e8d88a", "Sprouts sun-dried savanna worlds."], ["Raindrop Seed", "#4ea8ff", "Plant it and it starts to rain."], ["Clover Seed", "#5fd39a", "The classic green mini world, with luck."], ["Frostbud Seed", "#cfefff", "A bud with ice on its petals."],
    ["Chilli Seed", "#ff5a2f", "Too hot to hold for long."], ["Dandelion Seed", "#fff0b0", "Floats off if you breathe on it."], ["Fern Seed", "#6fcf5a", "Curls open slowly."], ["Bean Seed", "#c08050", "Dependable and earthy."], ["Dew Seed", "#bce6d6", "Grows misty baby giants."],
    ["Hazelnut Seed", "#a0703a", "A nut with a tiny world inside."], ["Pumpkin Seed", "#e0a040", "Flat, pale and surprisingly heavy."], ["Anemone Seed", "#ff7f9f", "Grows reef worlds with waving arms."], ["Thistle Seed", "#c0a0ff", "Prickly and crackling with static."], ["Snowpea Seed", "#a8e0ff", "Cold, crisp and sweet."],
    ["Pepper Seed", "#ff4a1a", "Spicy enough to melt rock."], ["Nettle Seed", "#a8ff3a", "Stings a little. Handle with gloves."], ["Vine Seed", "#2f9f4a", "Grows dense, tangled mini worlds."], ["Whirligig Seed", "#7fe0ff", "Spins down like a helicopter."], ["Walnut Seed", "#8a5a3a", "Hard shell, rich inside."],
    ["Pearl Seed", "#e9f6ff", "Smooth as a pearl."], ["Poppy Seed", "#ff8a5a", "Grows worlds that stare at their sun."], ["Sapphire Seed", "#7ab6ff", "A seed grown from blue crystal."], ["Coffee Seed", "#4a3020", "Grows dark, rich mini worlds."], ["Orchid Seed", "#ffb3e1", "Smells of alien flowers."],
    ["Glowcap Seed", "#7dffb5", "Shimmers green at night."], ["Treehouse Seed", "#d0a060", "Grows worlds with little lit windows."], ["Pinecone Seed", "#a07050", "Grows worlds already in pieces."], ["Tornado Seed", "#9ad0ff", "Grows giants with huge leafy storms."], ["Geode Nut", "#c08aff", "Rough outside, sparkling inside."],
    ["Lotus Seed", "#3a9fff", "Floats when you drop it in water."], ["Galaxy Bean", "#9a6bff", "A speck of nebula in a bean."], ["Firefly Seed", "#f0ffa0", "Glows in the dark."], ["Blackberry Seed", "#4a2a6a", "Stains your fingers purple."], ["Snowberry Seed", "#e0f8ff", "Trails a tiny tail of frost."],
    ["Heartroot Seed", "#ff6b9d", "Beats slowly, like a heart."], ["Cuckoo Seed", "#c0a060", "Ticks every hour. Nobody knows why."], ["Rainbow Corn", "#ff9fe0", "Every kernel a different colour."], ["Storm Gourd", "#5a7aff", "Rumbles with thunder when shaken."], ["Sunflower Seed", "#ffcf4a", "Warm as a tiny sun."],
    ["Moonflower Seed", "#ffa03a", "Half light, half shadow."], ["Starfruit Seed", "#ffffff", "Shaped like a five-pointed star."], ["Skyvine Seed", "#a8c8ff", "Grows worlds with rings and moons."], ["Dragonfruit Seed", "#ff4a8a", "Hot, scaly and very rare."], ["Phoenix Pod", "#ff6a2a", "Reborn from its own compost."],
    ["Nebula Acorn", "#b27cff", "There is a whole forest inside."], ["Eden Seed", "#d0ffb0", "Said to have seeded the first gardens."], ["Hollow Seed", "#2a4a2a", "Secret. It's empty, and yet it grows."], ["Time Seed", "#e8f0e8", "Secret. It flowered before it was planted."], ["World Seed", "#ffffff", "Secret. The seed every tree came from."],
  ],
  2: [
    ["Grit Seed", "#7a6a6a", "Grows little warm rocks. Everyone in Ember starts here."], ["Cinder Seed", "#e8a06a", "A dry husk that sprouts scorched worlds."], ["Kettle Seed", "#4e88cf", "Plant it and a tiny hot sea bubbles up."], ["Hearth Seed", "#e0b060", "A warm, homely mini world."], ["Steam Seed", "#e0f0ff", "Hisses when it gets wet."],
    ["Spark Seed", "#ff7a2f", "Warm to the touch. Grows little lava balls."], ["Smoke Seed", "#c0b0b0", "Drifts away if you don't plant it fast."], ["Ashfern Seed", "#8a9a5a", "Fuzzy grey-green spores."], ["Brick Seed", "#c0582c", "Heavy and reliable."], ["Haze Seed", "#d0c0b0", "Grows soft, smoky baby giants."],
    ["Chestnut Seed", "#8a4a2a", "Roasted, with a tiny planet inside."], ["Coal Seed", "#3a3a3a", "Dark, dusty and warm."], ["Vent Seed", "#ff8f6f", "Grows worlds with black-smoker reefs."], ["Flare Seed", "#ffe14a", "Crackles quietly in its packet."], ["Quench Seed", "#a8d0ff", "Hisses as it cools."],
    ["Magma Seed", "#ff4a1a", "Leaks a little lava when squeezed."], ["Brimstone Seed", "#e8e04a", "Smells of sulphur. Handle with gloves."], ["Charwood Seed", "#6a3a2a", "Grows dense, smouldering mini worlds."], ["Gust Seed", "#ff9a7a", "Spins on its own in a hot wind."], ["Rivet Seed", "#a0705a", "Heavy and metallic."],
    ["Glassblow Seed", "#ffe0c0", "Clear as freshly blown glass."], ["Furnace Seed", "#ff9050", "Grows worlds that stare at their sun."], ["Ruby Seed", "#ff4a6a", "A seed made of pure ruby."], ["Anthracite Seed", "#2a2a30", "Grows black-diamond mini worlds."], ["Fireflower Seed", "#ff7ab0", "Smells of smoke and sugar."],
    ["Corona Seed", "#ffcf4a", "Shimmers gold at night."], ["Lamp Seed", "#ffd07a", "Grows worlds with tiny furnace lights."], ["Shrapnel Seed", "#c07a5a", "Grows worlds that are already broken."], ["Blaze Seed", "#ffaa5a", "Grows giants with huge fire storms."], ["Garnet Seed", "#c02a4a", "Rough outside, sparkling inside."],
    ["Geyser Seed", "#5a8fff", "Sloshes and steams when you shake it."], ["Ember Nebula Seed", "#ff6b3a", "Contains a speck of burning nebula."], ["Torch Seed", "#fff0c0", "Glows in the dark."], ["Obsidian Seed", "#3a1a2a", "Black volcanic glass."], ["Meteor Seed", "#ffc0a0", "Trails a tiny tail of fire."],
    ["Cinderheart Seed", "#ff4a4a", "Beats slowly, like a forge bellows."], ["Gear Seed", "#c09040", "Ticks. Nobody knows why."], ["Fire Opal Seed", "#ff8a6a", "Splits light into flames."], ["Thunderforge Seed", "#ff7a5a", "Rumbles with distant hammering."], ["Sunstone Seed", "#ffcf4a", "Warm as a tiny sun."],
    ["Eclipse Coal", "#ff9a3a", "Half glowing, half dead."], ["Starfire Seed", "#ffffff", "Taken from the heart of a dying star."], ["Crown Seed", "#ffd890", "Grows worlds with rings and moons."], ["Wyrm Seed", "#ff2a2a", "Hot, scaly and very rare."], ["Firebird Seed", "#ff5a2a", "Reborn from its own ashes."],
    ["Forge Seed", "#ffb27c", "There is a whole furnace inside."], ["Kindling Seed", "#fff0c0", "Said to have lit the first fire."], ["Cold Seed", "#4a2a2a", "Secret. It's freezing, in Ember."], ["Ash Seed", "#e8e0e0", "Secret. It burned before it was planted."], ["Spark of Origin", "#ffffff", "Secret. The spark every fire came from."],
  ],
  3: [
    ["Mote Seed", "#6a6a7a", "Grows little grey nothings. Everyone in Abyss starts here."], ["Faded Seed", "#c8c0d0", "A pale husk that sprouts faded worlds."], ["Inkdrop Seed", "#3a4aaf", "Plant it and a tiny black sea wells up."], ["Echo Seed", "#7abfa0", "A familiar mini world, a little wrong."], ["Rime Seed", "#c0d0ff", "Frosty seeds that grow dark snowballs."],
    ["Violet Ember Seed", "#b05aff", "Warm, oddly. Grows little violet lava balls."], ["Wisp Seed", "#d0c0ff", "Floats away if you don't plant it fast."], ["Mildew Seed", "#7a8a7a", "Fuzzy grey spores."], ["Slate Seed", "#5a5a6a", "Cold and reliable."], ["Fog Seed", "#a0a8c0", "Grows soft, foggy baby giants."],
    ["Husk Seed", "#7a6a5a", "Empty, but something still grows."], ["Dust Seed", "#4a4a50", "Dark and dusty."], ["Lantern Fish Seed", "#5affd0", "Grows black oceans with glowing reefs."], ["Static Seed", "#a0a0ff", "Crackles quietly in its packet."], ["Null Frost Seed", "#a8b0e0", "Colder than nothing."],
    ["Rift Seed", "#8a3aff", "Leaks a little darkness when squeezed."], ["Corrupt Seed", "#7aff9a", "Handle with gloves."], ["Gloom Seed", "#2a3a3a", "Grows dense, dark mini worlds."], ["Vortex Seed", "#7a7aff", "Spins on its own."], ["Tarnish Seed", "#6a5a7a", "Heavy and dull."],
    ["Ghostglass Seed", "#e0e8ff", "Clear as nothing."], ["Watcher Seed", "#c0a0ff", "Grows worlds that stare back."], ["Null Crystal Seed", "#9a8aff", "A seed made of void crystal."], ["Umbra Seed", "#1a1a24", "Grows lightless mini worlds."], ["Ghostbloom Seed", "#e0c0ff", "Smells of nothing at all."],
    ["Dark Aurora Seed", "#5a7aff", "Shimmers violet at night."], ["Ruin Seed", "#a090c0", "Grows worlds with tiny dead city lights."], ["Fracture Seed", "#6a5aaf", "Grows worlds that are already broken."], ["Maelstrom Seed", "#7a9aff", "Grows giants with storms that open into nothing."], ["Void Geode", "#7a4aff", "Dark outside, darker inside."],
    ["Abyss Seed", "#1a3a8a", "Sloshes, though it's dry."], ["Null Nebula Seed", "#5a3aff", "Contains a speck of dark nebula."], ["Glimmer Seed", "#e0f0ff", "Glows in the dark, barely."], ["Onyx Seed", "#2a1a3a", "Black stone, polished smooth."], ["Lost Comet Seed", "#a0c0ff", "Trails a tiny tail of shadow."],
    ["Hush Seed", "#ff6bd0", "Beats slowly, like something sleeping."], ["Loop Seed", "#a0a080", "Ticks backwards. Nobody knows why."], ["Glitch Seed", "#ff9fff", "Splits light into static."], ["Wraith Seed", "#4a5aff", "Rumbles with silent thunder."], ["Blacklight Seed", "#b0a0ff", "Warm as a tiny dead sun."],
    ["Eclipse Seed", "#6a4aff", "Half dark, half darker."], ["Dead Star Seed", "#ffffff", "Collected from a star that went out."], ["Halo Seed", "#a8a8ff", "Grows worlds with rings and moons."], ["Leviathan Seed", "#3a2aaf", "Cold, scaly and very rare."], ["Wraithbird Seed", "#8a5aff", "Reborn from its own shadow."],
    ["Pocket Void Seed", "#7a5aff", "There is a whole universe inside."], ["Null Seed", "#e0d0ff", "Said to have seeded the dark itself."], ["True Void Seed", "#0a0a1a", "Secret. It's not really there."], ["Paradox Seed", "#e8e8ff", "Secret. It grew before it existed."], ["Last Seed", "#ffffff", "Secret. The seed left when everything ends."],
  ],
};
export const SEED_MOD_NAMES: Record<number, string[]> = {
  1: ["Giant|Twice the size of a normal one.", "Wild|Found growing on its own.", "Heirloom|Passed down for generations.", "Glass|Its husk is see-through.", "Prize|Grown for village shows.", "Twin|Two seeds fused into one.",
    "Hardy|Survives anything.", "Lucky|Said to grow better worlds.", "Moonlit|Only sprouts at night.", "Sunlit|Warm in your hand.", "Frosted|Covered in a thin rime.", "Golden|Flecked with gold pollen.",
    "Starry|Tiny lights move under its skin.", "Shadow|It's darker than it should be.", "Crystal|Rings when tapped.", "Dream|You dream about it after planting.", "Elder|One of the oldest seeds known.", "Songful|It hums like bees.", "Perfect|The perfect seed of its kind."],
  2: ["Giant|Twice the size of a normal one.", "Wild|Found growing in a lava field.", "Ancient|Fossilised, but still warm.", "Glassy|Its husk is fused glass.", "Royal|Forged for kings, once.", "Twin|Two seeds welded into one.",
    "Hardy|Survives anything, even Ember.", "Lucky|Said to grow better worlds.", "Moonlit|Only sprouts when it cools.", "Blazing|Hot in your hand.", "Quenched|Hissed in cold water.", "Gilded|Flecked with molten gold.",
    "Sparking|Sparks dance across it.", "Sooted|It's darker than it should be.", "Crystal|Rings like an anvil when tapped.", "Dream|You dream of fire after planting.", "Elder|One of the oldest seeds known.", "Roaring|It roars faintly, like a furnace.", "Prime|The perfect seed of its kind."],
  3: ["Giant|Twice the size of a normal one.", "Stray|Found drifting in the dark.", "Ancient|Older than the stars around it.", "Glass|Its husk is see-through, and empty.", "Royal|Grown for kings no one remembers.", "Twin|Two seeds, one shadow.",
    "Hardy|Survives nothing, and everything.", "Lucky|Said to grow stranger worlds.", "Moonless|Only sprouts in total darkness.", "Pale|Cold in your hand.", "Rimed|Covered in black frost.", "Tarnished|Flecked with dull silver.",
    "Starless|Tiny dark spots move under its skin.", "Shadow|It's darker than the void.", "Crystal|Rings with no sound.", "Dream|You forget it after planting.", "Elder|One of the oldest seeds known.", "Whispering|It hums with distant static.", "Prime|The perfect seed of its kind."],
};
/** Mini planet name syllables per universe. */
export const MINI_SYLLABLES: Record<number, [string[], string[]]> = {
  1: [["Fen", "Bri", "Moss", "Pea", "Lil", "Tuf", "Bud", "Wil", "Hol", "Saf", "Ivy", "Nut", "Clo", "Ros", "Mel", "Daff", "Bra", "Thy", "Pop", "Lav", "Tan", "Sor", "Yew", "Ash"],
      ["let", "bloom", "sprig", "kin", "petal", "wort", "lin", "bud", "fern", "leaf", "pip", "thorn", "berry", "root", "bell", "moss", "seed", "dew", "wick", "nettle", "clover", "sap"]],
  2: [["Kin", "Bra", "Cin", "Fla", "Ash", "Ign", "Pyr", "Smo", "Cha", "Emb", "Sco", "Tor", "Vol", "Mag", "Fer", "Rus", "Sul", "Bla", "Cop", "Sme", "Ror", "Hea", "Sta", "Kil"],
      ["dle", "ze", "der", "re", "ling", "nite", "x", "ke", "rcoal", "ber", "rch", "ch", "can", "ma", "rrum", "st", "phur", "st", "per", "lt", "ar", "rth", "rk", "n"]],
  3: [["Nul", "Vo", "Umb", "Ech", "Wra", "Gla", "Hol", "Mur", "Dre", "Shi", "Pha", "Gli", "Sta", "Fae", "Noc", "Ves", "Lim", "Cry", "Dus", "Mir", "Sil", "Abs", "Zer", "Xen"],
      ["l", "id", "ra", "o", "ith", "m", "low", "k", "ad", "mmer", "ntom", "tch", "tic", "de", "t", "per", "bo", "pt", "k", "age", "ence", "ent", "o", "on"]],
};
