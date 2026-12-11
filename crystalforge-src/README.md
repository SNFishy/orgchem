# Crystal Forge (source)

A crystal-growing collection game with 100,000 crystals: 125 minerals × 20 shapes × 40 colours, each also in Silver, Gold, Rainbow and Shiny variants. Built with React, TypeScript, Vite and three.js.

The built site lives in `../crystalforge/` and is fully static (it works offline as an installable PWA).

```bash
npm install
npm run dev      # local dev server
npm test         # vitest
npm run build    # type-check and build into ../crystalforge
```

- `src/gen/catalog.ts` the seeded catalogue: ores, traces, tints, habits, minerals, recipes
- `src/three/` crystal geometry, materials, thumbnails, the viewer and the 3D gallery
- `src/game/` save data, store and actions, upgrades, sets, achievements, saving and backups
- `src/ui/` the screens
