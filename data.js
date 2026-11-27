/* Leonida Field Map — location data.
   Compiled 2026-11-27 from web-search summaries of player guides published after the
   19 Nov 2026 launch. Positions are approximate: guides describe places in words
   ("south of Hamlet", "Vespucci Island garage"), so each pin sits at its district on a
   schematic map, not at an exact in-game coordinate. Always verify in-game.

   conf: "multi"    = reported consistently by more than one guide
         "single"   = only one guide found
         "conflict" = guides disagree (see notes)
   x,y: 0..1000 schematic map space (north at top). */

window.SOURCES = {
  safes1: {t: "Safe & money guides (search, 27 Nov)", u: [
    ["TechWiser – safe code locations", "https://techwiser.com/gta-6-safe-code-locations/"],
    ["OutputLag – money stash locations", "https://outputlag.com/guides/gta-6-money-stash-locations/"],
    ["GTA-Xtreme – loot locations", "https://www.gta-xtreme.com/en/gta-6-loot-locations"],
    ["GTA6CollectiblesMap – hidden money", "https://gta6collectiblesmap.com/articles/gta-6-hidden-money-locations"],
    ["Aprasi – best loot spots", "https://www.aprasi.com/blogs/trending-topics/gta-6-best-loot-spots"],
    ["Tracker.gg – safes map", "https://tracker.gg/gta6/map/safes"],
    ["GTABase – safe map", "https://www.gtabase.com/gta-6/map/?feature=safe"]]},
  safes2: {t: "Safe code lists (search, 27 Nov)", u: [
    ["Dexerto – safe codes & locations", "https://www.dexerto.com/wikis/gta-6/safe-codes-and-locations/"],
    ["Space4Games – safe codes", "https://space4games.com/en/games-en/gta-6-safe-codes-combinations-locations/"],
    ["RaidDex – safe codes", "https://raiddex.com/en/gta-6/guides/safe-codes"],
    ["games.gg – safe codes list", "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-safe-codes-list/"],
    ["Metaforge – safe & door codes", "https://metaforge.app/gta-6/gta-6-safe-codes"]]},
  weapons: {t: "Early weapon guides (search, 27 Nov)", u: [
    ["KeenGamer – early unique weapons", "https://www.keengamer.com/articles/guides/gta-6-best-early-game-unique-weapon-locations/"],
    ["PC Gamer – unique weapons", "https://www.pcgamer.com/games/grand-theft-auto/gta-6-unique-weapons/"],
    ["GTABoom – 12 free early weapons", "https://www.gtaboom.com/10-best-free-early-game-weapons-in-gta-vi-e01f"],
    ["LibertyCity – weapon locations", "https://libertycity.net/guides/gta-6/10622-gta-6-weapon-locations-and-best-early.html"],
    ["Pro-Gamer – free unique weapons", "https://pro-gamer.gg/gta-6-best-unique-silenced-weapons-free-early-game-locations-guide/"]]},
  weapons2: {t: "Ambrosia & Kalaga loot (search, 27 Nov)", u: [
    ["GTABase – unique weapon map", "https://www.gtabase.com/gta-6/map/?feature=unique-weapon"],
    ["The Game Haus – unique weapons", "https://thegamehaus.com/gta-6/all-gta-6-unique-weapons-locations-how-to-find-them/2026/11/23/"],
    ["Metaforge – unique weapons", "https://metaforge.app/gta-6/gta-6-unique-weapons-locations"],
    ["GamesHorizon – Ambrosia robberies", "https://gameshorizon.com/guides/gta-6-all-ambrosia-robbery-opportunities/"],
    ["GTA6Bugs – Mount Kalaga map", "https://gta6bugs.com/map/mount-kalaga"],
    ["LootMapped – Ambrosia collectibles", "https://lootmapped.com/gta-6/collectibles/ambrosia/"]]},
  cars: {t: "Rare & free car guides (search, 27 Nov)", u: [
    ["Sportskeeda – free cars", "https://www.sportskeeda.com/gta/best-gta-6-cars-can-get-free-and-it"],
    ["FandomWire – rarest free cars", "https://fandomwire.com/rarest-cars-in-gta-6-you-can-get-for-free-ranked/"],
    ["GTAScoop – rare car locations", "https://gtascoop.com/guides/gta-6-rare-car-locations/"],
    ["GTACulture – rare cars", "https://gtaculture.com/guides/gta-6-rare-cars-locations"],
    ["TheClick – free vehicle locations", "https://www.theclick.gg/gta-6-best-free-vehicle-locations/"],
    ["ProdigyGamers – 8 rare vehicles", "https://prodigygamers.com/2026/11/27/8-rare-vehicles-in-gta-6-exact-locations-costs-how-to-keep-them/"],
    ["EZG – which viral free cars are real", "https://www.ezg.com/blog/gta-6-free-cars-locations-real-or-fake"]]},
  missions: {t: "Side mission guides (search, 27 Nov)", u: [
    ["Red Bull – best hidden side missions", "https://www.redbull.com/in-en/gta-6-best-side-missions"],
    ["KeenGamer – all side missions", "https://www.keengamer.com/articles/guides/gta-6-all-side-missions-and-questlines-walkthrough/"],
    ["PowerPyx – Strangers & Freaks", "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"],
    ["OutputLag – Strangers & Freaks", "https://outputlag.com/guides/gta-6-side-missions-strangers-freaks/"],
    ["Pro-Gamer – Shirley's questline", "https://pro-gamer.gg/gta-6-7-best-optional-side-missions-guide-shirley-key-lento-skunk-ape/"],
    ["GTABase – Strangers & Freaks", "https://www.gtabase.com/gta-6/strangers-missions/"]]},
  eggs: {t: "Easter egg guides (search, 27 Nov)", u: [
    ["MMO Culture – easter eggs", "https://mmoculture.com/tips-guides/gta-6-best-easter-eggs-hidden-locations-in-leonida/"],
    ["Mobalytics – easter eggs", "https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-easter-eggs"],
    ["ViceCityDB – 66 secrets", "https://vicecitydb.org/easter-eggs"],
    ["GameSpot – easter eggs", "https://www.gamespot.com/articles/gta-6-easter-eggs-list-and-locations/"],
    ["Metaforge – easter eggs", "https://metaforge.app/gta-6/gta-6-easter-eggs-secrets"],
    ["ShowGamer – secret locations", "https://showgamer.com/en/guides/8037-vse-sekretnye-mesta-v-gta-6-gde-nayti-nlo-tayniki-i-pashalki"]]},
  collect: {t: "Collectible guides (search, 27 Nov)", u: [
    ["Push Square – Cocaine Flamingos (WIP)", "https://www.pushsquare.com/guides/gta-6-cocaine-flamingo-locations"],
    ["PowerPyx – Cocaine Flamingos", "https://www.powerpyx.com/gta-6-all-cocaine-flamingo-locations/"],
    ["bo3.gg – Flamingos guide", "https://bo3.gg/games/articles/gta-6-cocaine-flamingos-guide"],
    ["games.gg – Flamingos", "https://games.gg/grand-theft-auto-vi/guides/all-cocaine-flamingo-locations-in-gta-6/"],
    ["The Big Lead – collectibles guide", "https://www.thebiglead.com/gta-6-collectibles-guide-cards-styles-meteorite-chunks-landmark-scans/"]]},
  heists: {t: "Bank & robbery guides (search, 27 Nov)", u: [
    ["Metaforge – bank robbery locations", "https://metaforge.app/gta-6/gta-6-bank-robbery-locations-every-bank-job-and-vault"],
    ["games.gg – all bank locations", "https://games.gg/grand-theft-auto-vi/guides/all-bank-locations-gta-6/"],
    ["AlcastHQ – robberies", "https://alcasthq.com/gta-6-robberies/"],
    ["GTABase – money making guide", "https://www.gtabase.com/articles/gta-6/how-to-make-money-in-gta-6-full-money-making-guide"]]},
  maps: {t: "Map & region references", u: [
    ["Rockstar – official GTA VI site (printable Leonida map on media page)", "https://www.rockstargames.com/VI"],
    ["PC Gamer – charting the GTA 6 map", "https://www.pcgamer.com/games/grand-theft-auto/gta6-map"],
    ["AlcastHQ – full Leonida map", "https://alcasthq.com/gta-6-map/"],
    ["Mobalytics – interactive map", "https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-interactive-map"],
    ["GTASixMap – regions explained", "https://www.gtasixmap.com/guides/gta-6-map-regions"],
    ["AllThings.how – official map & districts", "https://allthings.how/gta-6-map-leonida-official/"],
    ["GTABase – interactive map (most complete pin set)", "https://gtabase.com/gta-6/map/"]]}
};

window.CATS = {
  safe:    {n: "Safes",            c: "#e9a800"},
  money:   {n: "Cash & stashes",   c: "#1fa463"},
  heist:   {n: "Banks & robberies", c: "#f2711c"},
  weapon:  {n: "Weapons",          c: "#e23b2e"},
  vehicle: {n: "Vehicles",         c: "#2a72de"},
  mission: {n: "Hidden missions",  c: "#8c4fe0"},
  egg:     {n: "Easter eggs",      c: "#ff3d94"},
  collect: {n: "Collectibles",     c: "#0ea5a4"}
};

window.REGIONS = ["Vice City", "Leonida Keys", "Grassrivers", "Port Gellhorn", "Ambrosia", "Mount Kalaga"];

window.PINS = [
  // ---------- SAFES ----------
  {id:"s-brooks", cat:"safe", name:"Brooks Boatworks safe", region:"Port Gellhorn", area:"Port Gellhorn waterfront", x:128, y:286, code:"6823", conf:"multi", src:"safes1",
   note:"Listed in more than one safe table. Codes may differ between playthroughs, so look for a written clue nearby if 6823 fails."},
  {id:"s-kingpin", cat:"safe", name:"Kingpin Bowling office safe", region:"Port Gellhorn", area:"Kingpin Bowling (gang hideout)", x:190, y:238, code:"0300", conf:"multi", src:"safes1",
   note:"Two guides give 0300. The bowling alley is a gang hideout, so expect a fight. The Gutterball Moreland 850 shotgun is on the pool table here."},
  {id:"s-cascara", cat:"safe", name:"La Cascara Motel back-room safe", region:"Port Gellhorn", area:"La Cascara Motel", x:226, y:262, code:"6969", conf:"single", src:"safes1",
   note:"In the motel's back room. The Kolts gang guard the motel; the Firebug Dominator and the Scrapper VF5C are here too."},
  {id:"s-palmer", cat:"safe", name:"Palmer Fishing Warehouse safe", region:"Leonida Keys", area:"Bobcat Key", x:588, y:902, code:"1886", reward:"≈ $3,000", conf:"conflict", src:"safes2",
   note:"Most guides say 1886; one says 1887. Also look upstairs for a gold rifle."},
  {id:"s-cotton", cat:"safe", name:"Cottonmouth Lake trailer safe", region:"Grassrivers", area:"Cottonmouth Lake", x:552, y:606, code:"44017", conf:"single", src:"safes2",
   note:"The postcards inside the trailer are the clue to the code."},
  {id:"s-janjak", cat:"safe", name:"Janjak's Garage safe", region:"Vice City", area:"La Perle", x:806, y:592, code:"4444", conf:"multi", src:"safes2",
   note:"The code is on a note on the fridge; the safe is in the adjoining room."},
  {id:"s-marbelle", cat:"safe", name:"Marbelle Hotel safe", region:"Vice City", area:"Crosstown", x:772, y:622, code:"955214", conf:"single", src:"safes2",
   note:"The clue is an old note on the hotel roof."},
  {id:"s-casa", cat:"safe", name:"Casa Guardia safe", region:"Vice City", area:"Little Cuba", x:782, y:668, code:"1965", conf:"single", src:"safes2"},
  {id:"s-slum", cat:"safe", name:"Slum House safe", region:"Vice City", area:"Vice City (district not given)", x:752, y:648, code:"9790", conf:"single", src:"safes2",
   note:"Listed as open-world. The guide gives no district, so this pin is placed loosely."},
  {id:"s-stormy", cat:"safe", name:"Stormy's backroom safe", region:"Vice City", area:"Vice City (district not given)", x:822, y:628, code:"7869", conf:"single", src:"safes2",
   note:"Listed as open-world. The guide gives no district, so this pin is placed loosely."},
  {id:"s-watson", cat:"safe", name:"Watson Bay safe house", region:"Vice City", area:"Watson Bay", x:846, y:706, code:"1819", conf:"single", src:"safes2"},
  {id:"s-manatee", cat:"safe", name:"Manatee Motel cash safe", region:"Grassrivers", area:"South of Hamlet", x:706, y:752, conf:"single", src:"safes1",
   note:"High risk: guides warn about a tiger on the property. The Kingfishers Laird 350 sniper rifle is also here."},

  // ---------- CASH ----------
  {id:"m-apollo", cat:"money", name:"Apollo Aggregates marked bills", region:"Grassrivers", area:"Near Hamlet", x:732, y:722, reward:"$6,000 (marked)", conf:"single", src:"safes1",
   note:"A low-risk early stop. Marked bills must be fenced before you can spend them."},
  {id:"m-parrot", cat:"money", name:"Three Sheets Liquor parrot stash", region:"Leonida Keys", area:"Key Lento", x:668, y:876, reward:"$1,000–1,500", conf:"multi", src:"safes1",
   note:"The talking parrot gives the stash away. It is the best-known hidden stash, though guides disagree on the amount."},
  {id:"m-treasure", cat:"money", name:"Treasure diving with Kenton", region:"Leonida Keys", area:"Keys waters", x:520, y:948, conf:"single", src:"heists",
   note:"An early side income. It is slower than robberies but worth doing as the story progresses. The pin is general, not a single spot."},

  // ---------- HEISTS ----------
  {id:"h-lombank", cat:"heist", name:"Lombank Ocean Beach (Yasmani intro job)", region:"Vice City", area:"Ocean Beach", x:888, y:654, conf:"single", src:"heists",
   note:"Yasmani's introductory robbery uses this medium-security bank. A vault only opens when a cash van stops and a guard carries cash inside."},
  {id:"h-vaults", cat:"heist", name:"Large bank vaults (8 statewide)", region:"Vice City", area:"Downtown and other cities", x:812, y:644, reward:"Up to $205,000", conf:"multi", src:"heists",
   note:"Guides count 22 banks: 14 small banks and 8 large vaults. Vaults are very high risk and open up around Chapter 4. This pin is a stand-in, not one bank."},
  {id:"h-irons", cat:"heist", name:"Irons Building Supply robbery", region:"Ambrosia", area:"Ambrosia", x:452, y:398, conf:"single", src:"weapons2",
   note:"One of two Ambrosia robbery jobs. The Final Chapter KVGA-12 shotgun is in its gun storage room."},
  {id:"h-hogstars", cat:"heist", name:"Hog Stars Garage robbery", region:"Ambrosia", area:"Ambrosia", x:494, y:438, conf:"single", src:"weapons2"},

  // ---------- WEAPONS ----------
  {id:"w-nipper", cat:"weapon", name:"Assassin Nipper .38 (suppressed pistol)", region:"Leonida Keys", area:"Permit Keys", x:470, y:930, conf:"conflict", src:"weapons",
   note:"One guide: inside a derelict spy boat near the southern tip of the eastern Permit Keys island, by the military base. Another: a compartment in a beached wooden boat west of Maroon Key. Guides recommend getting it first."},
  {id:"w-kz59", cat:"weapon", name:"Drug Mule KZ-59 (assault rifle)", region:"Leonida Keys", area:"Edge of Riquezas Keys", x:398, y:952, conf:"multi", src:"weapons",
   note:"Beside a sunken boat on the seafloor. Take a boat; you don't need scuba gear."},
  {id:"w-gorse", cat:"weapon", name:"Smuggler Gorse 425", region:"Leonida Keys", area:"Leonida Keys (spot not given)", x:548, y:918, conf:"single", src:"weapons",
   note:"Mentioned in a suggested early route (Nipper, then Gorse 425, then KZ-59). The exact spot isn't given; the pin is general."},
  {id:"w-comshot", cat:"weapon", name:"Unpacked Comshot 12 (shotgun)", region:"Leonida Keys", area:"House in Key Lento", x:650, y:868, conf:"single", src:"weapons"},
  {id:"w-laird", cat:"weapon", name:"Hunter's Laird 350 (sniper)", region:"Grassrivers", area:"Back road near Hamlet", x:700, y:708, conf:"multi", src:"weapons",
   note:"Carried by a pair of hunters on a back road. A similar Kingfishers Laird 350 is at the Manatee Motel."},
  {id:"w-hobo", cat:"weapon", name:"Marabunta Grande Hobo (shotgun)", region:"Grassrivers", area:"Industrial storage, south of Hamlet", x:722, y:744, conf:"single", src:"weapons"},
  {id:"w-sm69", cat:"weapon", name:"Cruel Huntsman's SM-69", region:"Grassrivers", area:"Pelican Valley swamp", x:618, y:690, conf:"multi", src:"weapons",
   note:"On the boardwalk outside the wrecked hunter's cabin, next to sniper ammo."},
  {id:"w-akulus", cat:"weapon", name:"Swamp Bait Akulus Revolver", region:"Grassrivers", area:"Pelican Valley swamp", x:628, y:700, conf:"multi", src:"weapons",
   note:"On the floor inside the wrecked hunter's cabin."},
  {id:"w-w22", cat:"weapon", name:"Kingfishers W-22 (suppressed rifle)", region:"Grassrivers", area:"Wetman Bay Fishing Shacks", x:496, y:700, conf:"multi", src:"weapons",
   note:"In a weapon case inside the main shack. Bring a boat."},
  {id:"w-vf5c", cat:"weapon", name:"Scrapper VF5C", region:"Port Gellhorn", area:"La Cascara Motel, upper floor", x:236, y:252, conf:"single", src:"weapons",
   note:"In a gang hideout. Use stealth or come ready to fight."},
  {id:"w-moreland", cat:"weapon", name:"Gutterball Moreland 850 (shotgun)", region:"Port Gellhorn", area:"Kingpin Bowling, pool table", x:200, y:228, conf:"single", src:"weapons"},
  {id:"w-gold", cat:"weapon", name:"Gold rifle", region:"Leonida Keys", area:"Palmer Fishing Warehouse, upstairs", x:598, y:894, conf:"single", src:"safes1",
   note:"Upstairs in the same warehouse as the 1886 safe."},
  {id:"w-kvga", cat:"weapon", name:"Final Chapter KVGA-12 (shotgun)", region:"Ambrosia", area:"Irons Building Supply gun storage", x:442, y:406, conf:"single", src:"weapons2",
   note:"Enter the gun storage on your right, deal with the guard and take the shotgun from the wall."},
  {id:"w-twins", cat:"weapon", name:"Twin's Laird 350 (sniper)", region:"Mount Kalaga", area:"East of Kalaga Reservoir", x:470, y:140, conf:"conflict", src:"weapons2",
   note:"One listing: on the ground under a small hunting platform. Another: the reward for Bret Vogel's deer-hunting quest after Chapter 3."},
  {id:"w-drx", cat:"weapon", name:"Patriarch DRX (tactical pistol)", region:"Mount Kalaga", area:"Kalaga Reservoir, southwest, underwater", x:412, y:156, conf:"single", src:"weapons2",
   note:"Next to a sunken car. Find the luggage and debris on the bank, then dive past the algae."},

  // ---------- VEHICLES ----------
  {id:"v-ganado", cat:"vehicle", name:"Jason's '70 Vapid Ganado", region:"Leonida Keys", area:"Key Lento", x:658, y:884, conf:"multi", src:"cars",
   note:"The starter car near Jason's home in Chapter 1. Guides call it the reliable choice before registration opens."},
  {id:"v-penwhite", cat:"vehicle", name:"Shirley's white Penumbra", region:"Leonida Keys", area:"Key Lento", x:676, y:888, conf:"single", src:"cars"},
  {id:"v-ruiner", cat:"vehicle", name:"Turbo Ruiner", region:"Leonida Keys", area:"Key Lento, near Jason's place", x:646, y:890, conf:"single", src:"cars"},
  {id:"v-ff", cat:"vehicle", name:"Green Maibatsu Penumbra FF", region:"Vice City", area:"Vespucci Island villa garage", x:872, y:600, conf:"multi", src:"cars",
   note:"A Fast & Furious tribute. Free to take; register it later."},
  {id:"v-emerus", cat:"vehicle", name:"Royal Ruby Emerus", region:"Vice City", area:"Vespucci Island mansion, near Neptune Circle", x:882, y:588, reward:"≈ $33,000 value", conf:"single", src:"cars",
   note:"No tracker. It comes with nitrous."},
  {id:"v-toros", cat:"vehicle", name:"Charred Toros", region:"Vice City", area:"La Perle trap house", x:796, y:584, conf:"multi", src:"cars",
   note:"Rated the best early pick: no tracker and cheap to register."},
  {id:"v-dominator", cat:"vehicle", name:"Firebug Dominator", region:"Port Gellhorn", area:"La Cascara Motel", x:214, y:272, conf:"single", src:"cars",
   note:"Guarded by the Kolts gang. No tracker."},
  {id:"v-thrax", cat:"vehicle", name:"Truffade Thrax", region:"Vice City", area:"Boone Speedway (on a trailer)", x:742, y:604, conf:"single", src:"cars",
   note:"Not a free car: it has a tracker. The guides don't say where Boone Speedway is, so this pin's location is a guess."},
  {id:"v-hellfire", cat:"vehicle", name:"Gauntlet Hellfire", region:"Grassrivers", area:"Hamlet junkyard (M7 gang)", x:716, y:728, conf:"single", src:"cars"},

  // ---------- HIDDEN MISSIONS ----------
  {id:"q-shirley", cat:"mission", name:"Shirley's errands", region:"Leonida Keys", area:"Shirley's house, Key Lento", x:684, y:876, conf:"multi", src:"missions",
   note:"Walk past Shirley's house as Jason and agree to help. These are Chapter 1 only and permanently missable."},
  {id:"q-skunk", cat:"mission", name:"Skunk Ape hunt (Kirk)", region:"Grassrivers", area:"Flyer: Rusty Anchor (Key Lento); sighting: Cottonmouth Lake", x:566, y:620, conf:"multi", src:"missions",
   note:"The flyer is on the Rusty Anchor noticeboard and the hunt starts in Grassrivers. Some missions are night-only. For a hint, check the long bunker-like building north-east of Moses's garage in Port Gellhorn."},
  {id:"q-tourists", cat:"mission", name:"Missing Tourists", region:"Port Gellhorn", area:"Motel reception, Chapter 2", x:248, y:246, conf:"single", src:"missions",
   note:"A Missing Tourists poster in the motel reception adds the mission to your map."},
  {id:"q-ufo", cat:"mission", name:"Abandoned car / UFO abduction", region:"Port Gellhorn", area:"Roadside near your motel, at night", x:270, y:276, conf:"conflict", src:"eggs",
   note:"Drive at night near your motel and look for a car with its lights flashing and doors open. A dream later sends you to an alien facility. Guides disagree on where the facility is and report different keypad codes; the reward is said to be a permanent stat boost."},
  {id:"q-freddie", cat:"mission", name:"Freddie's hidden bunker", region:"Ambrosia", area:"Compound north of Lake Leonida", x:590, y:344, conf:"single", src:"missions",
   note:"Enter the hidden bunker and complete Freddie's first security challenge."},
  {id:"q-flush", cat:"mission", name:"The Final Flush (Dr. Merle)", region:"Vice City", area:"Any public restroom with a 'Don't Flush' poster", x:792, y:640, conf:"single", src:"missions",
   note:"Scan the QR poster with the in-game scanner; the phone camera won't work. The reward is a permanent stamina increase. The pin is general."},
  {id:"q-papa", cat:"mission", name:"Papa Audacity stunt show", region:"Vice City", area:"Ocean Beach / Vice Beach", x:894, y:632, conf:"conflict", src:"missions",
   note:"One guide says near Vice Beach, another says Ocean Beach."},
  {id:"q-bret", cat:"mission", name:"Bret Vogel deer hunt", region:"Mount Kalaga", area:"Mount Kalaga, Chapter 3+", x:520, y:118, conf:"single", src:"weapons2",
   note:"Rewards Twin's Laird 350, according to one guide."},
  {id:"q-bunker", cat:"mission", name:"Mount Kalaga bunker door", region:"Mount Kalaga", area:"Tower near the bunker", x:556, y:168, code:"69185", conf:"single", src:"weapons2",
   note:"Only one guide gives this code. It suggests climbing the tower ladder and reading the signs by the upper platform instead of guessing."},

  // ---------- EASTER EGGS ----------
  {id:"e-tower", cat:"egg", name:"Painted egg nest on the radio tower", region:"Vice City", area:"Tallest radio tower in Vice City", x:760, y:566, conf:"multi", src:"eggs",
   note:"The climb takes several minutes. Throwing an egg plays a cutscene. Parachute down afterwards."},
  {id:"e-dexter", cat:"egg", name:"Dexter references", region:"Vice City", area:"Trinity Apartments, Washington Island", x:862, y:684, conf:"single", src:"eggs",
   note:"Rooftop props and a boat at the docks."},
  {id:"e-dog", cat:"egg", name:"Jet-ski dog", region:"Vice City", area:"Gambit Bay", x:770, y:786, conf:"single", src:"eggs",
   note:"The guides don't say where Gambit Bay is; this pin's location is a guess."},
  {id:"e-arthur", cat:"egg", name:"Arthur Morgan's hat (yard sale)", region:"Port Gellhorn", area:"Yard sale in Port Gellhorn", x:162, y:262, conf:"single", src:"eggs"},
  {id:"e-meteor", cat:"egg", name:"Meteorite on Table Rock", region:"Mount Kalaga", area:"East slope of Table Rock, Lummox County", x:610, y:82, conf:"conflict", src:"weapons2",
   note:"Guides call it pink or purple; probably the same rock."},
  {id:"e-yacht", cat:"egg", name:"Michael's yacht callback", region:"Leonida Keys", area:"Leonida Keys", x:440, y:968, conf:"single", src:"eggs"},

  // ---------- COLLECTIBLES ----------
  {id:"c-belpoint", cat:"collect", name:"Cocaine Flamingos ×3", region:"Vice City", area:"Belpoint docks", x:826, y:742, conf:"single", src:"collect",
   note:"South-east docks outside the two white houses; inside and beside the burning beach container; on the yellow container offshore."},
  {id:"c-keylento", cat:"collect", name:"Cocaine Flamingo", region:"Leonida Keys", area:"Eccentric house garden, mid Key Lento", x:662, y:870, conf:"single", src:"collect",
   note:"More are reported near the Rusty Anchor and along Surfside and Sunset Drive."},
  {id:"c-capri", cat:"collect", name:"Halloween House: Flamingo + WAiNK scan", region:"Vice City", area:"Capri, south of Tortoise Lake", x:748, y:540, conf:"single", src:"collect",
   note:"The Flamingo is in the garden. The WAiNK scan is in the middle of the six-street grid. Capri's position is approximate."},
  {id:"c-meerwunder", cat:"collect", name:"Wreck of the Meerwunder: Flamingo + WAiNK", region:"Leonida Keys", area:"Featherstone Islands", x:612, y:968, conf:"single", src:"collect",
   note:"A huge shipwreck on the north side of the south-east island. A Flamingo is on the beach by the wreck (1 of 3 on these islands)."},
  {id:"c-plaque", cat:"collect", name:"WAiNK: Fatal Incursion Plaque", region:"Leonida Keys", area:"South-west point of Key Lento", x:636, y:896, conf:"single", src:"collect"},
  {id:"c-dino", cat:"collect", name:"WAiNK: Hubcap dinosaur", region:"Mount Kalaga", area:"Side road off Sassafrass Rd, north-east", x:690, y:104, conf:"single", src:"weapons2"},
  {id:"c-oceanarium", cat:"collect", name:"Vice City Oceanarium (landmark)", region:"Leonida Keys", area:"Catalan Key, north of Key Lento", x:694, y:852, conf:"single", src:"maps"}
];

window.TOTALS = [
  ["Cocaine Flamingos", "125", "100 needed for 100%", "multi"],
  ["Collectible cards", "480", "in 18 sets", "single"],
  ["Stunt jumps", "130", "", "single"],
  ["WAiNK scans", "100", "for 100%", "single"],
  ["Banks", "22", "14 small + 8 large vaults", "multi"],
  ["Safes", "35–307", "counts vary by site", "conflict"],
  ["Strangers & Freaks", "32–39", "about 10 characters", "conflict"],
  ["Unique weapons", "115", "one site's count", "single"]
];

window.TIPS = [
  ["Safe codes can differ", "Some guides say codes change between playthroughs. Before trying a published number, search the room for a note, postcard or roof sign. You can also get the code from employees during a robbery."],
  ["Fence marked bills", "Marked cash from robberies, such as the $6,000 at Apollo Aggregates, has to go through a fence. Deposit physical cash so you don't lose it."],
  ["Chapter 1 missables", "Shirley's errands in Key Lento only exist in Chapter 1. Do them before you move on."],
  ["Early weapon route", "Start in the Keys: get the suppressed Assassin Nipper .38, then the Smuggler Gorse 425, then dive for the Drug Mule KZ-59. After that, head inland to Pelican Valley for two weapons from one cabin."],
  ["Check for trackers", "Before taking a car, check whether it has a tracker and what registration costs. The Charred Toros, Emerus and Firebug Dominator have no tracker. The Truffade Thrax does."],
  ["Banks need a cash van", "A vault only opens when an armoured van stops at the bank and a guard carries cash in. Large vaults pay up to about $205,000, but come later in the story (around Chapter 4)."],
  ["Use the scanner", "QR-poster missions such as The Final Flush need the in-game scanner; the phone camera doesn't work."],
  ["Money cheat warning", "A reported money cheat only works after the story, and you can't save while it is active."],
  ["Night-only content", "The Skunk Ape strand and the abandoned-car UFO event only start at night."]
];
