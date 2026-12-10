// Site sections. Each section shows its main pages as tabs; extra pages live inside them (and in search).
export type Item = { path: string; label: string; icon: string };
export type Group = { id: string; label: string; icon: string; items: Item[]; extra?: string[] };

export const GROUPS: Group[] = [
  { id: "home", label: "Home", icon: "CuCuCuCu", items: [{ path: "", label: "Home", icon: "CuCuCuCu" }], extra: ["session", "wrapped"] },
  { id: "progress", label: "Progress", icon: "CcCcP-P-:WwWwCcCc:----WwWw", items: [
    { path: "progress", label: "Overview", icon: "RrRrRrRr:SwSwSwSw" },
    { path: "operator", label: "Goal lines", icon: "RbRbRbRb:CrCrCrCr" },
    { path: "stats", label: "Stats", icon: "CcCcP-P-:WwWwCcCc:----WwWw" },
    { path: "steam", label: "Achievements", icon: "SySySySy" },
    { path: "history", label: "History", icon: "Cw--Cw--" },
  ], extra: ["difficulty", "totals", "plan", "hints", "records", "session", "wrapped"] },
  { id: "cards", label: "Collection", icon: "cmRmcmCm:SyScSySc", items: [
    { path: "collection", label: "Cards", icon: "cmRmcmCm:SyScSySc" },
    { path: "album", label: "Album", icon: "SySySySy:SwSwSwSw" },
    { path: "quests", label: "Quests", icon: "CgCgCgCg:Sy--Sy--" },
  ], extra: ["daily", "quiz"] },
  { id: "shapes", label: "Shapes", icon: "SrSgSbSy", items: [
    { path: "make", label: "Generator", icon: "SrSgSbSy" },
    { path: "index", label: "Index", icon: "RuCuRuCu" },
    { path: "canmake", label: "What can I make?", icon: "CgRgCgRg" },
    { path: "recipes", label: "Recipes", icon: "SbSbRbRb" },
  ], extra: ["shape", "compare"] },
  { id: "tools", label: "Tools", icon: "CwCwCwCw:RuRuRuRu", items: [
    { path: "blueprints", label: "Blueprints", icon: "RbRbRbRb" },
    { path: "platforms", label: "Platforms", icon: "CwCwCwCw:RuRuRuRu" },
    { path: "wires", label: "Wires", icon: "WgWgWgWg" },
    { path: "leaderboard", label: "Friends", icon: "SySySySy:CyCyCyCy" },
    { path: "swaps", label: "Swaps", icon: "CrCr----:----CbCb" },
    { path: "profile", label: "Profile card", icon: "CmCmCmCm:RwRwRwRw" },
  ] },
  { id: "data", label: "Settings", icon: "cwcwcwcw", items: [
    { path: "import", label: "Load save", icon: "P-P-P-P-:CuCuCuCu" },
    { path: "settings", label: "Settings", icon: "cwcwcwcw" },
  ] },
];

/** Every page with a label, including the extra ones (used by search). */
export const ALL_PAGES: Item[] = [
  ...GROUPS.flatMap(g => g.items),
  { path: "session", label: "Play session", icon: "CgCgCgCg" },
  { path: "wrapped", label: "Factory Wrapped", icon: "SmSmSmSm:CyCyCyCy" },
  { path: "records", label: "Personal records", icon: "RyRyRyRy:SwSwSwSw" },
  { path: "totals", label: "Shape totals", icon: "WyWyWyWy" },
  { path: "plan", label: "Goal planner", icon: "RyP-RyP-:SwRuSwRu" },
  { path: "hints", label: "Achievement hints", icon: "RyRyRyRy" },
  { path: "daily", label: "Daily challenge", icon: "CrCgCbCy" },
  { path: "quiz", label: "Shape quiz", icon: "RmRmRmRm" },
  { path: "compare", label: "Compare shapes", icon: "CrCr----:----CbCb" },
];

export const groupOf = (path: string) => GROUPS.find(g => g.items.some(i => i.path === path) || g.extra?.includes(path)) ?? GROUPS[0];
