# Star Charter

A collection game: scan a procedurally generated universe of 12 galaxies (about 7,000 star systems and 35,000 planets) and fill your Atlas with every kind of world.

Live at https://snfishy.github.io/orgchem/starcharter/ once merged. Standalone; it doesn't share anything with the chem site or the Shapez tracker.

## Develop

```
npm install
npm run dev     # local dev server
npm test        # generator, game loop and save tests
npm run build   # type-check and build into ../starcharter
```

## Layout

- `src/gen` – seeded RNG and noise, the catalogue (rarities, stars, archetypes, traits, Codex), universe generation, planet texture generation (runs in a worker pool).
- `src/game` – game state and actions, economy (upgrades, contracts, achievements), saving (IndexedDB, backups, slots, export/import, tab guard).
- `src/three` – the 3D map (universe, galaxy, system) and the planet inspector.
- `src/ui` – screens: Map, scan minigame, reveal, Atlas, Exchange, Shipyard, Goals, Stats, Settings.

Everything in the universe is a pure function of the save's seed and an address, so saves only store the seed and the player's choices.
