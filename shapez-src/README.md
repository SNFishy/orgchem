# Factory Log, a shapez 2 progress tracker

Live at https://snfishy.github.io/orgchem/shapez/ once merged to `main`. GitHub Pages serves the built files in `../shapez/`.

- **Import**: reads a `.spz2` save (a zip) in the browser. Nothing is uploaded. All guesses about field names are in `src/save/parse.ts` (`MAPPING`).
- **Operator**: goal-line levels, progress, next requirements, rewards and ETA (formulas from the shapez 2 wiki, in `src/data/game.ts`).
- **Totals**: running totals per shape from saves, goal lines and hand-logged entries.
- **Generator**: visual shape builder with validity checks.
- **Index + recipes**: milestone shapes, every single layer, and a step-by-step recipe for any code (`src/shape/solver.ts`). Each recipe is replayed through the physics model in `src/shape/physics.ts`.
- **Sync**: the OrgChem Supabase project and `progress` table, row key `s2:state`. It's the same login, so no new setup is needed.

```
npm install
npm test        # engine tests, including a verified recipe for every milestone shape
npm run build   # writes ../shapez
```

## Collection, social and live mode

- **Collection**: every shape you've delivered becomes a card (`src/collection.ts`), with a rarity from Common to Mythic based on how hard it is to make, and 10 mastery tiers. Rarer shapes need fewer copies per tier.
- **Leaderboard and recipe library** are opt-in and use two extra tables. Run `supabase/social.sql` once in the Supabase SQL editor to create them, with row-level security so people can only change their own rows.
- **Live mode** (Settings) re-reads the newest save in the connected savegames folder every minute while the app is open, and imports it when it changes. Install the app on your PC for a desktop-companion setup.
