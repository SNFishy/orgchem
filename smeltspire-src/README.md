# Smeltspire (source)

An ore-factory tycoon. Place droppers, belts, upgraders and furnaces on a grid, sell the ore, then climb four reset layers:
Rebirth → Prestige (life 1,000) → Ascension (1,000 prestiges) → Reincarnation (100 ascensions). Six difficulty modes, each with its own save.
Built with React, TypeScript, Vite and three.js (2D canvas floor plus a 3D view and 3D item previews).

The built site lives in `../smeltspire/` and is fully static (an installable PWA that works offline).

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build into ../smeltspire
MODES=normal HOURS=200 npx vitest run src/sim.test.ts   # pacing sim (ideal player)
npx vitest run src/tune.test.ts                          # fit each mode's income offset to its time factor
```

- `src/game/items.ts` every machine: shop, rebirth rewards, Tempered, supply pods, Foundry crafts, layer shops
- `src/game/econ.ts` prices, lives, layer gains and multipliers (all as powers of ten)
- `src/game/tree.ts` Prestige, Ascension and Karma upgrades
- `src/game/modes.ts` the six difficulties
- `src/game/store.ts` saves, the ore simulation and every action
- `src/game/pacing.ts` the headless pacing sim
- `src/render/` the 2D floor, the 3D floor, and the 3D item models
- `src/ui/` the panels (Build, Rebirth, Upgrades, Foundry, Stats, Modes, Awards, Online, Settings)
- `supabase/setup.sql` cloud saves and leaderboards: run once in the Supabase SQL editor
