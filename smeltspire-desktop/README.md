# Smeltspire desktop

Windows and Mac versions of Smeltspire, built by GitHub Actions (`.github/workflows/smeltspire-desktop.yml`)
every time the game in `smeltspire/` changes. Downloads: the **smeltspire-desktop** release on GitHub.

- Windows: `Smeltspire-Setup.exe` installs it with a Start menu and desktop shortcut. `Smeltspire-Portable.exe` runs without installing.
- Mac: `Smeltspire-Mac.dmg`, drag it to Applications. It isn't signed by Apple, so the first time, right-click it and choose **Open**.

The app loads the game from the live website each time it starts, so it's always the latest version without reinstalling. Every file it loads is kept on disk, so it still works offline (and on a first launch with no internet it uses the copy of the game bundled inside it). Saves stay in the app either way.

To run it locally: copy `../smeltspire` to `./app`, then `npm install` and `npm start`.
