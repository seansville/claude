# Leonida Field Map

An interactive fan map for GTA VI's state of Leonida. It pins safes with their codes, cash stashes, banks and robberies, unique weapons, free and rare cars, hidden side missions, easter eggs and collectibles.

Open `index.html` in a browser; it needs no build step. All pin data is in `data.js`.

## Using Rockstar's official map

The map isn't bundled because it's Rockstar's copyrighted artwork. To use it:

1. Download the free Leonida map from the media page of the official GTA VI site (https://www.rockstargames.com/VI).
2. In the page, choose **Rockstar map** above the map. Drop the image on the map or choose it with the file picker. It stays in your browser (IndexedDB) and is never uploaded.
3. Click the two landmarks the page asks for (Downtown Vice City, then Port Gellhorn). All pins move into place.
4. Use **Move pins** to drag any pin that's off. **Copy pin layout** copies your positions as JSON. Paste them into `window.RS_LAYOUT = {...}` in `data.js` to make them the default for everyone.

If you run the page from a local web server, you can also save the image next to `index.html` as `leonida-map.jpg` (or `.png`/`.webp`). It then loads automatically.

- **Map**: an original schematic drawing, not to scale and not Rockstar's artwork. Pins sit at the district each guide names, so their positions are approximate.
- **Data**: compiled on 27 Nov 2026 from player guides published in the game's first week (it launched on 19 Nov 2026). Each pin is rated *several guides agree*, *single guide* or *guides disagree*, and lists the guides it came from.
- **Progress**: "Mark as found" is saved in your browser's localStorage.
- **Links**: `index.html#s-janjak` opens the map on that pin.

Safe codes may differ between playthroughs, so look for the in-world note if a code fails.
