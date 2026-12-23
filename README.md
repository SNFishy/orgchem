# OrgChem

OCR A-level organic chemistry revision app. Live at https://snfishy.github.io/orgchem/

This repository holds the built website (static files for GitHub Pages).

Physics (UCL year 2) revision app: `physics/`, live at https://snfishy.github.io/orgchem/physics/ . It is built from the Physics
Obsidian vault and shares cloud sync with it (Supabase `progress` table, keys `phys/…`). Desktop apps: `physics-desktop/`,
built by `.github/workflows/physics-desktop.yml` onto the `physics-desktop` release. Keep `physics/` and `physics-desktop/`
when deploying the OrgChem site.

Revision launcher: `launcher/` (live at https://snfishy.github.io/orgchem/launcher/) is a hub page with a tile for each revision app
(OrgChem, Physics, AstroPhys, Maths, EngRev, Materials, CompSci). `launcher-desktop/` wraps it as a desktop app that starts each subject's installed
desktop app, built by `.github/workflows/launcher-desktop.yml` onto the `revision-launcher` release. Keep both when deploying.
