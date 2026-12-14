# Physics desktop

Windows and Mac versions of Physics, built by GitHub Actions (`.github/workflows/physics-desktop.yml`) every time the site
changes. Downloads: the **physics-desktop** release on GitHub.

- Windows: `Physics-Setup.exe` installs it with a Start menu and desktop shortcut. `Physics-Portable.exe` runs without installing.
- Mac: `Physics-Mac.dmg`, drag it to Applications. It isn't signed by Apple, so the first time, right-click it and choose **Open**.

The app loads the site from https://snfishy.github.io/orgchem/physics/ each time it starts, so it's always the latest version
without reinstalling. Every file it loads is kept on disk, so it still works offline (and on a first launch with no
internet it uses the copy of the site bundled inside it). Progress stays in the app; use cloud sync to share it with the website.

To run it locally: copy the built site (the `physics/` folder) to `./app`, then `npm install` and `npm start`.
