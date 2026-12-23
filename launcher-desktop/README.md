# Revision launcher

One desktop app that opens all the revision apps: OrgChem, Physics, AstroPhys, Maths, EngRev, Materials and CompSci. Built by GitHub Actions
(`.github/workflows/launcher-desktop.yml`) onto the **revision-launcher** release.

- Windows: `Revision-Setup.exe` installs it with a Start menu and desktop shortcut. `Revision-Portable.exe` runs without installing.
- Mac: `Revision-Mac.dmg`, drag it to Applications. The first time, right-click it and choose **Open**.

Clicking an app's tile starts that app's own desktop app if it's installed (it looks in the usual install folders and Start
menu shortcuts). If it isn't, the app's website opens in a window of the launcher, and the tile offers a link to download the
desktop app. The quick links on each tile (Daily 10, Chapters, …) open that page in a launcher window. A switch at the bottom
can make every app open in a launcher window or in the web browser instead.

The launcher page is the website's `launcher/` folder (also live at https://snfishy.github.io/orgchem/launcher/, which works
as a home-screen hub on a phone). The app loads it from the website each time it starts, so new apps or changes show up
without reinstalling; offline it uses the last copy it saw, or the one bundled inside it.

To run it locally: copy `launcher/` to `./app`, then `npm install` and `npm start`.
