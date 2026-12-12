# Crystal Forge desktop

Windows and Mac versions of Crystal Forge, built by GitHub Actions (`.github/workflows/crystalforge-desktop.yml`)
every time the game in `crystalforge/` changes. Downloads: the **crystalforge-desktop** release on GitHub.

- Windows: `Crystal-Forge-Setup.exe` installs it with a Start menu and desktop shortcut. `Crystal-Forge-Portable.exe` runs without installing.
- Mac: `Crystal-Forge-Mac.dmg`, drag it to Applications. It isn't signed by Apple, so the first time, right-click it and choose **Open**.

The app loads the game from the live website each time it starts, so it's always the latest version without reinstalling. Every file it loads is kept on disk, so it still works offline (and on a first launch with no internet it uses the copy of the game bundled inside it). Saves stay in the app either way.

To run it locally: copy `../crystalforge` to `./app`, then `npm install` and `npm start`.
