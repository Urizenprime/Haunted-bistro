# Haunted Bistro

Catch it. Cook it. Try not to scream.

A cosy, slightly spooky cooking game. Catch strange creatures in the cellar, cook them up for the town's monsters, and save Grandma Wren. Up to 2 players: the chef and the cheese companion.

**Play:** https://urizenprime.github.io/Haunted-bistro/

You need a controller to play: a handheld's built-in controls, an Xbox-style pad, or a Bluetooth or clip-on phone controller. A keyboard and mouse work on a PC too. There are no touch controls.

## Install it as an app (works offline)

Open the link once while online. After that it runs with no internet.

**Android (AYN Odin, Retroid Pocket, phones):** open the link in Chrome, tap the ⋮ menu, then **Install app** (or **Add to Home screen**). Start it from the new Haunted Bistro icon.

**PC or ROG Xbox Ally (Windows, Edge or Chrome):** open the link and click the install icon at the right end of the address bar (a small monitor with a down arrow), then **Install**. It opens in its own window. Use **Full screen** on the title menu.

## Saves

Your save stays on the device you play on. To move it to another device, use **Back up save** on the title menu (it downloads a small .json file), copy the file across, then use **Load backup** on the other device.

## Updates

When a new version is out, the title screen says **New version ready - restart to update**. Press **Restart** (or close the app and open it again). A game in progress is never interrupted.

## Publishing a new version (for the grown-ups)

```
./publish.sh /path/to/Haunted-Bistro-vN-name.html
```

This copies the game to `index.html`, adds `app.js` (install + offline support), bumps the cache version in `sw.js`, then commits and pushes. GitHub Pages updates in a minute or two.
