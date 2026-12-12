# Crystal Forge desktop

Windows and Mac versions of Crystal Forge, built by GitHub Actions (`.github/workflows/crystalforge-desktop.yml`)
every time the game in `crystalforge/` changes. Downloads: the **crystalforge-desktop** release on GitHub.

- Windows: `Crystal-Forge-Setup.exe` installs it with a Start menu and desktop shortcut. `Crystal-Forge-Portable.exe` runs without installing.
- Mac: `Crystal-Forge-Mac.dmg`, drag it to Applications. It isn't signed by Apple, so the first time, right-click it and choose **Open**.

To run it locally: copy `../crystalforge` to `./app`, then `npm install` and `npm start`.
