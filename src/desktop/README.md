# OrgChem desktop

Windows and Mac versions of OrgChem, built by GitHub Actions (`.github/workflows/desktop.yml`) every time the site
changes. Downloads: the **orgchem-desktop** release on GitHub.

- Windows: `OrgChem-Setup.exe` installs it with a Start menu and desktop shortcut. `OrgChem-Portable.exe` runs without installing.
- Mac: `OrgChem-Mac.dmg`, drag it to Applications. It isn't signed by Apple, so the first time, right-click it and choose **Open**.

The app loads the site from https://snfishy.github.io/orgchem/ each time it starts, so it's always the latest version
without reinstalling. Every file it loads is kept on disk, so it still works offline (and on a first launch with no
internet it uses the copy of the site bundled inside it). Progress stays in the app; use cloud sync to share it with the website.

To run it locally: copy the built site (the repo root, without `src/`) to `./app`, then `npm install` and `npm start`.
