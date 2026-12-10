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
