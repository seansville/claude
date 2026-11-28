# Leonida Field Map

An interactive fan map for GTA VI's state of Leonida. It pins safes with their codes, cash stashes, banks and robberies, unique weapons, free and rare cars, hidden side missions, easter eggs and collectibles.

Open `index.html` in a browser; it needs no build step. All pin data is in `data.js`.

## Base map

`leonida-map.jpg` is Rockstar's free official map of Leonida (© Rockstar Games), which Rockstar released for download at launch. Each pin's `x`/`y` in `data.js` is a pixel position on that 1882×2576 image, read off the map's printed place names. Pins with `guess:1` name only a broad area, or a place the official map doesn't label (for example Kalaga Reservoir or Wetman Bay). They sit in that area and are marked "Approximate spot".

**Move pins** lets you drag a pin to a better spot; your changes are saved in your browser. **Copy pin layout** copies your changes as JSON. Paste them into `window.RS_LAYOUT = {...}` in `data.js` to make them the default for everyone.

Safe codes may differ between playthroughs, so look for the in-world note if a code fails.
