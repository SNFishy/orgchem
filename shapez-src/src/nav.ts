// Site sections and their pages.
export type Item = { path: string; label: string; icon: string };
export type Group = { id: string; label: string; icon: string; items: Item[] };
/** Broad sections; each has its own pages, shown as sub-tabs. */
export const GROUPS: Group[] = [
  { id: "home", label: "Home", icon: "CuCuCuCu", items: [{ path: "", label: "Home", icon: "CuCuCuCu" }] },
  { id: "cards", label: "Collection", icon: "cmRmcmCm:SyScSySc", items: [
    { path: "collection", label: "Cards", icon: "cmRmcmCm:SyScSySc" },
    { path: "album", label: "Album & events", icon: "SySySySy:SwSwSwSw" },
    { path: "quests", label: "Weekly quests", icon: "CgCgCgCg:Sy--Sy--" },
    { path: "daily", label: "Daily challenge", icon: "CrCgCbCy" },
    { path: "quiz", label: "Shape quiz", icon: "RmRmRmRm" },
  ] },
  { id: "progress", label: "Progress", icon: "CcCcP-P-:WwWwCcCc:----WwWw", items: [
    { path: "difficulty", label: "Overview", icon: "RrRrRrRr:SwSwSwSw" },
    { path: "session", label: "Play session", icon: "CgCgCgCg" },
    { path: "wrapped", label: "Factory Wrapped", icon: "SmSmSmSm:CyCyCyCy" },
    { path: "records", label: "Personal records", icon: "RyRyRyRy:SwSwSwSw" },
    { path: "stats", label: "Stats & level", icon: "CcCcP-P-:WwWwCcCc:----WwWw" },
    { path: "operator", label: "Operator", icon: "RbRbRbRb:CrCrCrCr" },
    { path: "totals", label: "Shape totals", icon: "WyWyWyWy" },
    { path: "history", label: "History", icon: "Cw--Cw--" },
    { path: "plan", label: "Goal planner", icon: "RyP-RyP-:SwRuSwRu" },
    { path: "steam", label: "Achievements", icon: "SySySySy" },
    { path: "hints", label: "Achievement hints", icon: "RyRyRyRy" },
  ] },
  { id: "shapes", label: "Shapes", icon: "SrSgSbSy", items: [
    { path: "make", label: "Generator", icon: "SrSgSbSy" },
    { path: "index", label: "Index", icon: "RuCuRuCu" },
    { path: "canmake", label: "What can I make?", icon: "CgRgCgRg" },
    { path: "compare", label: "Compare", icon: "CrCr----:----CbCb" },
    { path: "recipes", label: "Recipe library", icon: "SbSbRbRb" },
  ] },
  { id: "factory", label: "Factory", icon: "CwCwCwCw:RuRuRuRu", items: [
    { path: "blueprints", label: "Blueprints", icon: "RbRbRbRb" },
    { path: "platforms", label: "Platform planner", icon: "CwCwCwCw:RuRuRuRu" },
    { path: "wires", label: "Wires helper", icon: "WgWgWgWg" },
  ] },
  { id: "friends", label: "Friends", icon: "SySySySy:CyCyCyCy", items: [
    { path: "leaderboard", label: "Leaderboard", icon: "SySySySy:CyCyCyCy" },
    { path: "swaps", label: "Card swaps", icon: "CrCr----:----CbCb" },
    { path: "profile", label: "Profile card", icon: "CmCmCmCm:RwRwRwRw" },
  ] },
  { id: "data", label: "Save & settings", icon: "P-P-P-P-:CuCuCuCu", items: [
    { path: "import", label: "Import save", icon: "P-P-P-P-:CuCuCuCu" },
    { path: "settings", label: "Settings", icon: "cwcwcwcw" },
  ] },
];
