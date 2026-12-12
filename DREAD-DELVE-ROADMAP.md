# Dread Delve — Roadmap

A 3D virtual tabletop for **Curse of Strahd: Flood Edition**: multi-floor maps with furniture, minis, fog of war, the Count's Gaze, players' own characters, and sessions 0–10 ready to run.

When you start a Claude Code session, say: *"Read DREAD-DELVE-ROADMAP.md, then help me with…"* and it will know how the app is put together.

---

## How to run it

- **Play online:** the site is hosted on **Vercel**, which rebuilds and republishes it on every push to the default branch (`claude/dread-delve-v0.2`). Saves live in each browser, per address: a delve saved from the offline file doesn't show up online, so use Export / Import to move it.
- **Just play offline:** double-click `dread-delve.html` (Chrome or Edge). Everything, including Three.js and PeerJS, is baked into that one file, so the 3D works offline. Multiplayer still needs internet, because players find each other through the free PeerJS server.
- **Edit it:** `npm install` once, then `npm run dev`, then open http://localhost:5173. Changes show up live.
- **Bake a new single file:** `npm run build` writes `dread-delve.html` (copied from `dist/index.html`). Commit it so players always get the latest version.
- **Tests:** `npm test` runs the engine tests (generator, stairs alignment, doors, tables, import).

---

## v2.0 (in progress): its own game, in memory of Chance

Dread Delve grows out of D&D into its own game, made in memory of Chance ("Dutcher", the Dutch Oven), who loved Halo and history. The story stays; the d20 core stays; what a hero is built from becomes our own. The design is in `docs/homebrew/callings.md`.

- **🦇 The Whim Die, painted** (`engine/whim-art.js`, `whim` card field): a roll of the Whim Die shows the die itself cut to its own shape (d4 triangle to d12 pentagon), bone-white with the number it rolled, in front of what the row brings: the back he turns, the raven, the gift and its Welcome card, the mists closing, the wolves sitting in their ring, the letter sealed in red, his voice warm as wine, a sky full of bats, a friend with his eyes, the hounds, the heartbeat he stands among you, the blood moon. A row the DM rewrote gets the die and its name over the night. The court's "will not fall" and "falls" cards and the Count's eyes card now show the court member's painted face. Preview: `docs/screens/whim-die.jpg`.
- **🗣 Talking to the folk, painted** (`engine/talk-art.js`, `talk` card field): when a hero persuades, deceives, intimidates, bribes, performs for or reads one of the valley folk, the card shows the way they tried as a painted medallion (an open hand with words rising, a half mask, a fist with a long shadow, a stack of coins, a fiddle and bow, a watching eye) beside the person's own painted face, lit by a candle when it works and cold and rainy when it does not, with how they feel now ringed in colour. An empty purse when the hero cannot pay. Preview: `docs/screens/talking-to-folk.jpg`.
- **🧭 Road events, painted** (`engine/road-event-art.js`, `roadev` card field): reading an event on the map now shows a picture. Events with a creature show its own plate; the seventeen without one are painted on the road into the mist from their own words: the body turning on its rope, the painted wagon sunk in the mud, the shrine's fresh candles, one small shoe toe-forward, the raven on the milestone, tracks round and round, names cut where the miles were, the turnips and the hat in a tree, the grey-green log, the letter sealed in red, the fresh grave, the fork, the castle's last window, the empty black carriage, the humming well, streams running to the lake, the Vistana's single card. Preview: `docs/screens/road-events.jpg`.
- **🍂 The side roads' places, painted** (`engine/trail-site-art.js`, `site` card field): all twelve landmarks a side road comes to, each from its own lines: the Cinder Orchard's apple trees with red cord on the new shoots, the Last Milestone's ring with chalk tallies, Blue Lantern Hollow's empty camp, wax on the Tallow Pool, the cut path to Reedcutter's Rest, the copper bell over the Ashen Fold, the Widow's Ford's plank path, the shelter under Charcoal House's last wall, the Black Sluice's ring of bootprints, the Quiet Jetty's three ropes, the Stone Fingers, the Split Hearth. Preview: `docs/screens/side-road-places.jpg`.
- **🕯 Roadside horrors, painted** (`engine/horror-art.js`, `horror` card field): all 13 set pieces in both their beats, from the scenes' own words. The approach as seen from the road (one warm window with the curtains drawn, a raised toll bar and its coins, three empty ropes swinging together, a bell ringing under the water, scarecrows with their backs to the road) and the reveal up close (the glow under the floorboards, the ledger with tomorrow in it, marks cut in the platform, pews facing the wrong wall, every scarecrow turned round). On the DM's show and read cards. Preview: `docs/screens/roadside-horrors.jpg`.
- **🪧 Signposts and the road at night, painted** (`engine/signpost-art.js`, `sign` card field): reading a signpost shows the post in the mist with an arm for each road out, lettered with where it goes and angled the way the road leaves (north roads on top). A post with no roads shows its arms scraped bare and the crescent cut into the wood. The night on the road shows the camp (or the wagon's bunks) with one on watch and the rest asleep in their colours, and coming out of a side road shows the place's own painting. Preview: `docs/screens/signposts.jpg`.
- **🕳 Hidden refuges, painted** (`engine/refuge-art.js`, `refuge` card field): each of the four kinds (under the road, behind the pantry, through the roots, down the crack in the rock) as the spot looks before it's found, found (the hatch on its leather loop, the panel up with cold air coming through, the woven root screen pulled back, the moss parted on the handholds) and inside (the little boots facing the ladder, the blankets hung against the noise, linen round each root, the lamp hidden behind a stone). On the rumour, search and visit cards. Preview: `docs/screens/hidden-refuges.jpg`.
- **🏰 The holding's cards, painted** (`estate` card field, `engine/estate-art.js` after-raid scenes): the day's work, the week's end, growing into a bigger place, a raid coming (torches in the trees) and the raid itself all show the party's place as it stands. Held: a banner raised and the torches going back into the trees. Fell: smoke, fire on the roofs, embers. Preview: `docs/screens/holding-cards.jpg`.
- **🔥 Short and long rests, painted** (`engine/rest-art.js` modes): the short rest card shows the party sitting in a ring round the light for an hour (one binds a wound, one smokes a pipe, one hones a blade), and the long rest card shows them all asleep in their own colours, where they most likely are (holding, inn, camp, dungeon). Preview: `docs/screens/rests-painted.jpg`.
- **🚪 The dungeon's last bare cards, painted:** a door picked or forced shows the lock springing or the bar bent; working at a trap shows the trap (sprung if it went off in your hands); a fall through the floor shows the floor coming down; a concentration save shows the Constitution seal, laurelled when it holds and cracked when it breaks; the DM's "The fight is won" shows the road quiet and a window in the castle gone dark. Preview `docs/screens/dungeon-cards.jpg`.
- **👑 The monster's great moments, painted:** a creature's legendary action, its Legendary Resistance, its lair acting on initiative 20, the change that comes over it when bloodied, and a special of its own show its painted plate with the moment laid over it: a crown of gold light for a legendary action, a pale shield with the spell breaking on it for a resistance, roots and dark closing in with dust falling for the lair, red running in and a crack across the frame when bloodied, the air stirring in its own colour for a special. The plate carries no numbers (`engine/monster-moment.js`). Preview `docs/screens/monster-moments.jpg`.
- **✋ Hands on things, painted:** what the party does to the dungeon's things gets a torchlit picture on its card, by the act, what the thing is made of and how it went: a sarcophagus lid heaved aside with a glow from inside, or barely shifted; a lock picked open with a glint, or a pick snapped; a hasp forced with splinters flying, or the bar bent; a crate shoved along its scrape marks, or boots slipping; a shelf toppled with books flying, or rocking back; a thing smashed (wood to splinters, stone to shards, iron in sparks, glass to glitter, cloth torn) or cracked, or the blow glancing off; a bookcase swung aside with cold breath from the dark. A door found behind a thing shows the secret door's seam of light (`engine/object-art.js`). Preview `docs/screens/hands-on-things.jpg`.
- **🌫 The Wanderer's road, painted:** the turns of a solo run get pictures of their own: waking in the Village of Barovia (cold stone, the wall of white behind you, one tavern window lit, the castle high above with a red haze round it), falling (the Mists closing over a still shape, a lit window far off to wake by), a fight won (the road quiet and arrows in the mud, and up the valley a window in the castle gone dark), a level reached (the hero on a rise with the lantern held high and flaring, the road behind winding back the whole way); the road to a place shows that place painted (`engine/journey-art.js`). Preview `docs/screens/the-wanderers-road.jpg`.
- **🎨 The roadside, painted:** in the Wanderer, each scene met on the road is painted at the head of its choices, and the painting changes with what you chose: the cart heaved free of the mud, its basket open, or the old woman left watching you go; the man on the rope cut down to an empty noose, left hanging, or barefoot with his boots gone; the shrine in a shaft of sun, a coin ringing in the bowl, or the bowl gone and the candle over; the peddler holding up a red bottle, or the smoke of her story taking a shape; the pup's snare sprung and empty, a still grey shape, or the pup left in it. The valley's folk show their painted faces when you talk to them (`engine/moment-art.js`). Preview `docs/screens/roadside-scenes.jpg`.
- **📜 Quests, painted:** in the Wanderer, each quest is a scroll unrolled between two dowels: an ink-and-wash picture of what it asks (the road bending west to Vallaki's lit walls, eyes in the pines, the gibbet at the crossroads, the abbey above Krezk and a candle, the Baron's ledger, the Gates with a dead wire hanging from them, the chalk ring, a bell over the Dutch Oven), its steps as marks along a dotted path (inked off when done, ringed in red where you are) and the wax seal of whoever asked it. Done, it is stamped in red and warms to gold. On the new-quest and quest-done cards and in the Chronicle; the journal shows each quest's seal; a companion's painted face is on the cards when they join you or leave (`engine/quest-art.js`). Preview `docs/screens/quest-scrolls.jpg`.
- **🧩 Puzzles, painted:** the puzzle sheet opens on a painting of the puzzle as it stands now: the mourning bells in their arch (rung ones swinging, numbered in the order rung), the mourners turned the way they face (lit when they face the altar), the reliquary's seals each showing its sign, the face in the door (the door open and gold once answered), the scale with the gifts on its pan and its needle, and the silver panes as a board the light runs across, which is now the control itself: tap a pane to turn it. Solved, it fills with gold, and the solved card carries the picture. Drawn from the public view only (`engine/puzzle-art.js`). Preview `docs/screens/puzzles-painted.jpg`.
- **🌿 The Seep, painted:** the campaign's horror has its own scenes over the card when it shows itself in a fight: a body seeded (threads blooming under the skin), one that drops and keeps twitching, one pulled back up by the collarbones, a host that bursts, a body the Seep takes and stands up, one that stands wearing a friend's face, and the dead that rise because they are his (red eyes under a blood moon). Varied per body, on every screen, kept in the Chronicle (`engine/seep-art.js`). Preview `docs/screens/the-seep.jpg`.
- **🎲 The roll's emblem:** when the DM asks the table for a check or a save, it comes with a painted emblem in its ability's colour (a warded seal for a save, a crest for a check) with a picture of what is tried: an anvil for Strength, a feather for Dexterity, a heart for Constitution, a book for Intelligence, a lantern for Wisdom, a mask for Charisma, and one of its own for each of the 18 skills. On the players' phones when they are asked, on the TV while they roll, big on the TV's reveal (laurels if they make it, a crack if they fail) and on the DM's card; kept in the Chronicle (`engine/check-emblem.js`). Preview `docs/screens/roll-emblems.jpg`.
- **⚔ Every blow, painted:** each attack card carries a medallion of what struck (sword, axe, hammer, dagger, spear, arrow, jaws, claws, fist, or a spell's bolt with its element's mark), read from the weapon or attack's name and coloured by its damage, and how it went: a hit leaves a red arc and drops, a critical bursts gold, a miss sweeps through empty air, a block rings off a shield in sparks, a natural 1 sees the weapon fall. On every screen that shows the card, and in the Chronicle (`engine/blow-art.js`). Preview `docs/screens/blows.jpg`.
- **👑 The Count's court, painted:** each of his named servants has a portrait of their own, from their kind (the werewolf's amber eyes and pelt, the spawn pale and red-eyed in a dark cape with a glass, the ghoul grey and rotting, the hag by her oven with a ladle, the revenant and the wight in old armour with cold eyes, the brigand with his cards, the mist thing under a cowl) and their name; rank is worn on the frame (one to three pips, and for his Chosen a bat crest and a blood-red rim), a scar from the party shows on the face, one coming back is half mist, one gone for good is struck through. 📣 Introduce puts it big on the TV and on the phones; the ambush card and the DM's court list show it; the Chronicle keeps it (`engine/court-portrait.js`). Preview `docs/screens/the-counts-court.jpg`.
- **🧑‍🌾 The valley's folk, painted:** every one of the folk has a painted face built from their role (what they wear, hold and stand before: the smith at the forge, the priest with a sun symbol, the watch with a blade, a pilgrim under a cowl, a child by the window) and their name (skin, hair, the cast of the face), so the same person always looks the same; the camp dog gets its own portrait by the fire. On the talk card, as a round badge in the trade window and beside hired hands, and kept in the Chronicle (`engine/folk-face.js`). Preview `docs/screens/valley-folk.jpg`.
- **🪤 Traps, painted** (pass 30): a torchlit corridor in perspective with the trap in it, on the card when someone spots it (its tell: a flagstone sitting proud, a glint of wire, a blister, a drain, seams in the walls, a tripwire up to the ceiling, fingertips between the stones, a cracked timber) and when it goes off (the floor tips into the dark, the wire sings red, the air goes green and a seepling drops out, the water whirls, the walls' teeth close, the bell swings and eyes open down the hall, the hands close, the ceiling comes down in dust). A secret door found is a door-shaped seam with light leaking round it. `src/engine/trap-art.js`; preview `docs/screens/traps.jpg`.
- **🛞 The wagons, painted** (pass 29): each wagon the party built is drawn side on from its Workshop parts: handcart, cart, wagon, covered wagon or painted vardo; wood or iron-rimmed wheels; a pony, a draft horse, a yoke of oxen or no team; canvas, planking or iron bands; and its fittings where you'd see them (lockbox, lanterns on hooks, spare wheel, bunks, smithy box, salt barrels, glowing ward-runes). The hidden compartment is drawn for the DM only. Damage cracks and breaks it. Trouble on the road paints over it on the card: the Mists, the Bloom, an ambush, a thief, a breakdown (a wheel off), a search by his men, a storm. On the Valley tab, the Workshop's wagon list, the players' Our place, and the event cards. `src/engine/wagon-art.js`; preview `docs/screens/wagons-on-the-road.jpg`.
- **📜 The Chronicle, illustrated** (pass 28): every card the Chronicle keeps now keeps its picture too: the session's title card, the place and its mood, the creature, the find, the Gaze, the relic, the night scene, the rest, days off, the fortune, the clock, the face or the sigil, each painted again on that device from the card's few small fields (whitelisted and size-capped, never the card's text). Shown in each entry and in the "Last time" recap. `cardPoster`/`cardThumb` in `src/ui/hud.js` (the card renderer now uses them too), `src/engine/card-art-fields.js`; preview `docs/screens/chronicle-illustrated.jpg`.
- **🌙 Days off, painted** (pass 27): each downtime activity is a scene with the hero in their own colour: recuperating in a sickbed by a misted window, minding a market stall, a master at a slate, a library desk under a candle, raising a mug at the tavern's long table, a lantern on the palisade with eyes in the trees, a workbench of tools and sparks. In the Days off window as the activity is picked, and on the result card on the TV and phones. `src/engine/downtime-art.js`; preview `docs/screens/days-off.jpg`.
- **🏰 Our place, painted** (pass 26): the party's holding drawn as a scene at dusk from what actually stands there: palisade or stone wall, ditch, salt line, gate, watchtower, cottage, hall, bunkhouse, stable, sheds, garden, well, the Morninglord's shrine, a camp's fire and tents. Work in progress stands in scaffolding; a kitchen smokes, a forge sparks, the library and alchemist's windows glow; the crew stand by the light, the wagons wait, and the castle keeps its red window behind it all. Torches come out of the trees during a raid (DM only). On the players' Our place, the TV, and the DM's holding panel. `src/engine/estate-art.js`; preview `docs/screens/our-place.jpg`.
- **🏅 Achievements struck as medals** (`engine/medal-art.js`, `tests/medal-art.test.js`): every achievement is a medal on a ribbon: its tier's metal (bronze, silver, gold) round a field in its group's colour, the group's mark at the centre (crossed blades, a d20, a road over hills, two companions, an eye) and a ring of engraving that is its own. Unearned medals are dull and unstruck, hidden ones a dark blank with a question. They show on the achievements shelf and in the banner that slides in when one is earned. Preview `docs/screens/achievement-medals.jpg`.
- **🌙 The night's rest, painted** (`engine/rest-art.js`, `tests/rest-art.test.js`): the long-rest window shows where the party sleeps (their holding's hall, an inn room, a barn loft, a camp under the trees, the wagon at the roadside, a dungeon corner) with a bedroll in each sleeping hero's colour and a standing figure for each on watch by the light; it changes as the DM picks the place and the watch, and says so when no one keeps watch. The night's card carries the same picture. Preview `docs/screens/night-rest.jpg`.
- **🏚 A place's mood on its vista** (`engine/place-mood.js`, `tests/place-mood.test.js`): the mood the DM sets for a place (Story or Valley tab) is painted over its picture everywhere it shows (the Valley tab, arrival cards, the TV): eyes in the dark when watched, bars and a padlock when sealed, the Bloom creeping in when it blooms, smoke and embers when burned, lanterns and banners when allied. Quiet stays as it was. Preview `docs/screens/place-moods.jpg`.
- **🌙 The valley by night, painted** (`engine/night-art.js`, `tests/night-art.test.js`): each kind of night card on the Story tab has its own scene (the road between dead trees with eyes in the treeline, the Count's dinner under a silver cover, a rumour whispered by the hearth, a stain spreading under a door, an omen under a blood moon), varied by the line drawn, so two roads differ. It shows above the drawn line and over the card when the DM shows the table. Preview `docs/screens/night-scenes.jpg`.
- **🃏 The fortune, painted** (`engine/fortune-art.js`, `tests/fortune-art.test.js`): the five cards of the reading (the tome, the holy symbol, the sword of sunlight, the ally, where he waits) each have a painted face and a shared back (an eye in a crescent moon). The Story tab shows the spread on a fortune-teller's cloth by candlelight, a card turning face up once the DM has written what it said; *Show the table the spread* puts it on the TV and phones, pictures only, for the DM to read aloud. Preview `docs/screens/fortune-spread.jpg`.
- **⏱ The campaign's clocks as painted dials** (`engine/clock-art.js`, `tests/clock-art.test.js`): each of the seven clocks on the Story tab is a dial cut into its steps, filling in its own colour, with its own mark at the centre (the Count's goblet, a Bloom cyst, the riot's torch, the abbey bell, a salt cellar, the Undertow's whirlpool, the scales of his price). When one fills, its card shows the dial big and glowing. Preview `docs/screens/campaign-clocks.jpg`.
- **🏺 The arms against the Undertow, painted** (`engine/relic-art.js`, `tests/relic-art.test.js`): Arc II's six arms are drawn as relics (a salt sack with the Count's seal, a flask of Krezk's pool water, the hag's drain map, the hunter's anatomy folio, the beacon lantern with its wet-burning flame, the green heart of Yester Hill). The DM's Story tab shows them on a shelf, lit when held and dark with a question when not; ticking one as won shows a card with the relic on velvet by candlelight for the TV and phones. Preview `docs/screens/arms-relics.jpg`.
- **🧑 No more letters** (`engine/token-face.js`, `tests/token-face.test.js`): every place that showed a hero's or creature's first letter when it had no picture now shows a painted face: the pocket sheet (its condition chips carry their seals too), the turn strip on phones and the handheld, the victory and defeat screens, level up and death saves. A creature gets its bestiary badge (or one drawn from its name), a hero their cameo from their look or sheet. Preview `docs/screens/painted-faces.jpg`.
- **✨ Spell sigils** (`engine/spell-sigil.js`, `tests/spell-sigil.test.js`): every spell is a glowing circle drawn in code: a ring of runes of its own (from its name), a star with a point for each level (a cantrip has a dashed ring), and at the heart the mark of its school (a shield, a portal, an eye, a heart, a burst, a mask, a skull, an alchemist's triangle), in the colour of what it does (fire orange, cold ice blue, necrotic violet, radiant gold, healing green). It turns in beside the card when a spell is cast, on the TV and the phones too, and heads the spell in Look it up. Preview: `docs/screens/spell-sigils.png`.
- **🌦 The valley's sky, painted** (`engine/sky-art.js`, `tests/sky-art.test.js`): every kind of the valley's weather is a small painted window onto Barovia: the hour sets the sky (stars and a crescent moon at night, a low sun at dawn and dusk), and the weather lays on its clouds, rain slanting with the wind, snow, sleet, fog bands, a fork of lightning, snow or frost on the ground; from Gaze 6 the Count reddens it. It sits beside the weather on the TV's title bar, and the DM's weather desk shows the sky now with the next three days as tiles. Preview: `docs/screens/valley-skies.jpg`.
- **🔰 Conditions as painted seals** (`engine/cond-seals.js`, `tests/cond-seals.test.js`): every condition and concentration is a small enamel seal in its own colour, drawn in code (a chain for restrained, a skull for frightened, a heart for charmed, a flame for raging, a cracked stone for petrified, a spiral for concentration), in place of a text symbol that was too small to read from the couch. They sit under the faces on the TV's party bar and, new, in its turn order, and in the DM's initiative list and condition chips. Preview: `docs/screens/condition-seals.png`.
- **👁 The Count's eye** (`engine/gaze-eye.js`, `tests/gaze-eye.test.js`): Strahd's Gaze is painted as an eye in the mist over the castle's spires that opens as he watches more closely: a cold amber slit at 1, warming toward red with veins creeping into the white by 5, bats and a blood-red night from 7, wide open and weeping blood at 9 and 10. It heads the card when the Gaze rises (on the TV and the phones), sits in the TV's title bar and the players' Gaze badge in place of the 👁, and tops the DM's Gaze tab. Preview: `docs/screens/gaze-eye.jpg`.
- **💰 Finds painted on the table** (`engine/find-art.js`, `tests/find-art.test.js`): what the party turns up is laid out on a candle-lit table and drawn in code: opening a chest, a coffin or a desk (the find's own words pick what to draw: a stoppered potion in its colour, a silvered dagger, letters in black ribbon, copper coins on a dead man's eyes), a hidden stash, and a room's hoard when the DM gives it to the party (its coins by metal, its things, its art, with a new card that says what it's worth and who carries it). In Look it up, every magic item has its own picture, glowing the colour of its rarity, and **💎 Show the table** puts it on the TV and the phones. Preview: `docs/screens/painted-finds.jpg`.
- **🗣 Faces in the Wanderer's conversations** (`engine/portrait.js`, `ui/wander.js`): when you talk to one of the six people the Wanderer can travel with (Ilse Varga, Brother Dorin, Tamas Holt, Ness Vale, Melas of the Quay, Rada Vesk), their painted face sits beside the words, the way the campaign's own faces already do. Each has a recipe of their own: Dorin's grey hood, Ilse's watch cloak and scar, Tamas's lamplighter's hat, Ness's armour, Melas's white beard, Rada's baker's apron. Preview: `docs/screens/companion-portraits.jpg`.
- **🧑 Every hero has a face** (`engine/hero-portrait.js`): a hero with no picture of their own gets a painted cameo drawn from the look they chose in the creator: skin, hair and its colour, beard, an elf's ears, a tiefling's horns, a hood or a hat, what they wear in their colours, a glow in the eyes. It shows on the TV's party bar and turn order and on the start page's lists of heroes (the DM's and the Wanderer's), in place of a single letter. The campaign's own cameo painter (`portraitSVG`) now takes a recipe as well as an id. Preview: `docs/screens/hero-cameos.jpg`.
- **👹 Faces in the turn order** (`creatureBadgeSVG` in `engine/creature-art.js`): on the TV's turn-order ribbon, a creature with no art of its own shows a round badge cropped from its painted plate instead of a coloured letter (hidden ones stay a ?). And 🎭 Introduce on the Night tab now reveals a creature with its painted plate on the TV and the phones, under the name it has on the map. Preview: `docs/screens/turn-order-badges.png`.
- **🏰 The castle behind the door** (`coverSVG` in `engine/poster.js`): the threshold (the start page every player, DM and solo walker sees first) rises out of a painted Castle Ravenloft on its crag under a blood moon, fading up into the old rings and fog; the TV's join card (the QR and the code) stands over the same scene. Drawn in code, no frame or title, filling any screen from the bottom. Preview: `docs/screens/threshold-cover.jpg`.
- **👹 A painted plate for every creature** (`creatureSVG` in `engine/creature-art.js`): each of the 26 mini shapes (wolf, wraith, hag, vampire, scarecrow, the Seep's husks, bloats, quill-choirs, the Budding Mind and the Undertow, the hands of Saint Andral's…) has a figure drawn in code, tinted from the creature's own colour and eyes, against a backdrop for its family (moonlit pines, the Seep's dripping mine, Andral's crypt, the graves, the road at dusk). SRD dragons and birds get their own figures, dragons coloured by name. The bestiary's Details show the plate in place of the old art prompt; **👹 Reveal on the TV** puts it big on the TV and as a card on the players' phones (no challenge rating). The DM's own and imported creatures paint too. Contact sheet: `docs/screens/creature-plates.jpg`.
- **🏞 Painted vistas of the valley's places** (`placePoster` in `engine/poster.js`): all 16 places on the Valley map paint as their own scene, including three new ones (the Mist Wall swallowing the road, the Gates of Barovia with their headless watchers and gates ajar, the gallows and leaning signpost at the crossroads). The Valley tab shows the selected place's vista (tap it, or **🏞 Show on the TV**); arriving somewhere puts it on the arrival card for the table; in the Wanderer the first sight of a place is its vista. Contact sheet: `docs/screens/valley-vistas.jpg`.
- **🎬 Arc I gets its own title cards**: sessions 0 to 10 used to share one village poster. Now each has its place drawn in code: the inn on the hill road with its smoking chimney (0), the Narrow House and its dead tree (1), the green cellar of the font (2), the Vistani wagons round the fire at Tser Pool (4), the Iron Coffin's hull buried in the forest (5), Old Bonegrinder's windmill (6), Vallaki's stake wall and lanterns (7), Saint Andral's burning rose window over the graves (8) and the red Hand-Warrens (10). Long titles shrink to fit the frame. Contact sheet of all 20: `docs/screens/session-posters.jpg`.
- **📜 Arc I handouts drawn in code** (`engine/handouts.js`): eight more props for sessions 0 to 8: the black calling card with its pressed bat, Aldo Brask's ledger ("The fog went round with us"), a cult letter half burned, the map of the font beneath with a far church marked, the Vistani token on its cord, the Iron Coffin's crew list that counts nine, the hags' ledger of who in Vallaki bought what, and the coffin maker's ledger with the bone he sold. Each shows under its session with **📜 Send**. Contact sheet: `docs/screens/arc-i-handouts.jpg`.
- **🗺 Ink icons on the valley map** (`engine/map-icons.js`, `tests/map-icons.test.js`): the places on the Valley map are marked with small ink drawings (the gallows at the crossroads, the windmill of Old Bonegrinder, the walls of Vallaki, the coffin, the hut on stilts in Berez, the grapes of the winery…) instead of emoji, which every TV and phone drew differently. Preview: `docs/screens/valley-map-icons.jpg`.
- **🎭 Painted portraits of the cast** (`engine/portrait.js`, `tests/portrait.test.js`): every face of the campaign (all 18 in the Faces list, plus the Undertow) gets a painted cameo drawn in code: a bust lit from one side with a candle-warm rim, its own hair, dress, marks (Ireena's scarf, the knight's embers, the singer's green half-face, flour on Tamsa and Marta), a thing in hand (Eva's cards, Marta's ladle, the hunter's stake) and a backdrop (the Count's arched window, church candles, the oven's mouth, the reeds of Berez), in an oval frame with a brass nameplate. The Story tab's Faces list shows each one; **🎭 Introduce** puts the portrait big on the TV and a card with it on the players' phones. Only the id travels; each screen paints it. Contact sheet: `docs/screens/cast-portraits.jpg`.
- **📜 Arc II handouts drawn in code** (`engine/handouts.js`, `tests/handouts.test.js`): five props for the table, each an SVG built in code on old paper with torn or burned edges: the Count's invitation *To the Guest Beneath* with its wax seal (session 11), the Berez hag's map of the drains running to the knot under the lake (14), the last hunter's notes on the Seep with its sketch (15), the oath of Argynvostholt under its flame (16) and a pressed leaf from the green heart (17). The Story tab shows each under its session; **📜 Send** makes it a picture and sends it like a photo handout, to the TV and the players' phones. Contact sheet: `docs/screens/arc-ii-handouts.jpg`.
- **🎬 Poster moments: painted title cards for every session** (`engine/poster.js`, `tests/poster.test.js`; the roadmap's "poster moments" from v1.13): each session has a title card drawn entirely in code as an SVG, after the old painted film posters: layered ridgelines with stands of pines, a moon with its halo and its glitter on the water, banks of mist, film grain, a frame, and the place's own silhouette (the castle on its crag, the winery and its vines, the abbey, Berez on its stilts, the tower on its tarn, Argynvostholt's beacon, the tree on Yester Hill, Vallaki on the lake, the cavern under the water), each in its own palette, with the far-off castle watching from its rock. The Story tab shows it at the top of the session (tap it, or **🎬 Title card on the TV**, to put it full screen on the table screen), and **Read the opening** now leads with it on the card the players see. Only the session's number crosses the network: every phone and TV draws the poster itself. Contact sheet: `docs/screens/session-posters.jpg`.
- **🤝 Session 0 bonds, kept** (`engine/bonds.js`, Story tab; checked by `tests/bonds.test.js`): on session 0 the Story tab opens a row per hero on the table for what they said round the fire: smell of home, who they owe, who they distrust, who they would go back for, what they are ashamed of and why they walked into the fog. It's saved with the campaign (old saves start empty) and stays on later sessions once anything is written. On session 11 it turns into **Under the silver covers**: each hero's smell of home, ready for the Count's dinner.
- **🌊 Arc II: the Undertow** (`data/campaign.js` sessions 12–19, two new clocks, six arms; `data/barovia-map.js`; checked by `tests/campaign.test.js`): the hag's map shows every drain in the valley runs to one knot under Lake Zarovich, where the Undertow sleeps. Across eight sessions the party gathers arms against it: salt (the Count's bargain), Krezk's pool water, the Berez hag's drains map, the last hunter's anatomy of the Seep (the Lonely Tower), a lantern lit from Argynvostholt's beacon, and the green heart of Yester Hill. Session 18 lays the trap on the lake and the Count names his price; session 19 goes down the hole in the water to plant the heart where the water turns over. New clocks: *The Undertow wakes* (8) and *The Count's price* (4); new faces: Dmitri Krezkov, the hag of Berez, the last knight of Argynvostholt and the first singer of Yester Hill. Every place on the Valley map now names its sessions, and a test keeps each Arc II fight between a fifth and one and a half times a high-difficulty budget for four heroes at that level. Level 6 at session 11 to level 10 at the end of 19. The Story tab's Dark Lord desk gains **Against the Undertow** from session 11 on: tick each arm as the party wins it (saved with the campaign, old saves start with none), tap its session chip to jump there, and the line on top says how many floors of Shift the finale adds for the ones still missing (`engine/arms.js`, `tests/arms.test.js`). On the roads, six new events come up as *The Undertow wakes* fills (`data/barovia-map.js` `undertow:n`, `engine/overland.js`): humming wells, ditch water that stands up, a drowned man walking home, streams running to the lake, the Chorus on the wind and a puddle with no bottom. The Story tab's Night rolls and the road camp's omen grow too: once the Undertow or the Count's price reaches a line's number, its omens and rumours join the table and come up about half the time (`NIGHT.later`, `engine/night-pool.js`, `tests/night-pool.test.js`).
- **🍷 Arc II opens: the Count's table** (`data/campaign.js` session 11, `data/barovia-map.js`; checked by `tests/campaign.test.js`): a carriage with no driver takes the party to dinner at Castle Ravenloft, built from the Castle Ravenloft template (the approach, the great halls, the upper keep and the dungeons). They are guests: the stranger from the Snug meets them at the door, each hero's smell of home from Session 0's bonds comes to the table under a silver cover, and the Count offers the cistern stair down to the font's lowest water, three quiet nights on the roads and the valley's salt, his price named later. If steel comes out, the wolves under the table stand first; if they take the bargain, the Seep is in his cistern. It ends with an invitation addressed *To the Guest Beneath*. The Valley map puts the castle on session 11, and a new test checks every session's dungeons, creatures, faces and clocks are real.
- **🛡 Crowd guards** (Dot, `data/callings.js`): the back line (the Outrider's, the Marksman's, the Bell-Keeper, the Chorus's Voice, the Heralds) gains a once-a-short-rest guard from level 6 (*Low Smoke*, *Pack Shell*, *Hedgerow Brace*, *Last Watchpost* …): invoked for a minute, it gives resistance while two or more foes are in reach. No new damage. The Vanguard's Ward is smaller early (1 point at levels 1–3, growing to 9 at level 10), and the Pit-Fighter's *Inside Elbow* is narrower. Then, from Dot's experiment, the Relicborn's shard hardens the skin a little less than a dragon's blood would (−1 to its natural armour, half the extra hit points: `engine/hero.js`), which brings its three Paths to 90–92%: **all 36 Paths now sit in the band** on the level 5 hard and level 10 deadly pools.
- **⚖ A balance check one fight can't fool** (Codex, `engine/balance.js`): each level is judged on a pool of seven fights (a swarm, a solo, a ranged line, a weapon-resistant lead, a Seep majority, a close assault, spread reinforcements), with each Path's worst and best fight, and how much it swings by fight and by partner; level 10 is judged on its deadly pool, where no Path clears 95%. The old 7% Huscarl was one fight's Black Pudding; on the pool it's 94–96%. A new trigger, `when:'surrounded'` (two or more foes in reach), for the back line's answer to a crowd (Dot's round 3).
- **⚖ The third balance pass** (Dot, `data/callings.js`, `engine/balance.js`): all 36 Paths now sit in the level 5 band (50–92% of hard fights won). The Horse-Archer shoots with advantage, takes a 30 ft. step after a shot and hits harder from 30 ft.; *Snare Wire* is a real tripline once a short rest, with sighting knots for far shots and a reaction that blunts a hit; the Carrier's dust charge costs a mark; Seepsight gains *Needle the Thread* (radiant light on a ranged hit against the Seep, a mark each time). The balance check now reads the new moves and adds a spread-out fight (the Archivist and the Relicborn are fine there: 82–90%), a Seep fight and a grave fight beside the stock ones.
- **📱 A phone on its side, in a fight** (found by playing a Saboteur through the Wanderer): the fight bar is two columns (the order, the turn's pips and its buttons; who you're going for, with what, and the odds), half its old height, so the hero, the foe and the ground between them show above it. A Calling's hero spends **rest dice**, not Hit Dice, on every screen; *Snare Wire* says in a fight that it's for out of one (it takes ten minutes to rig), and the tripline itself is easier to see (taller stakes, a pale cord, red rag knots).
- **📱 Phone fights and Barovia's landmarks** (Dot): on a phone held upright, *End turn* stays put while the weapon details scroll, and a dice roll no longer covers where you are or your health; held sideways, the opening's three doors (DM, Join, Solo) fit before the first scroll. On Low quality the woods aren't all pines any more (crooked firs, broadleaves, bare snags; no extra downloads), the Village of Barovia's tavern has one warm window and the church on the rise a belfry.
- **⚙ A second foe closing in** (`engine/mech.js`, `game/combat.js`, `engine/balance.js`): a reaction with `trigger:'closed'` fires when a foe steps into reach and it's the second there; it can step the hero up to its feet away, to the square with the fewest foes beside it, provoking none (`does:{ k:'move', feet }`), or shove the newcomer back (`does:{ k:'push', feet }`). It's in the engine for the Saboteur; no Calling uses it yet (a first try didn't lift the Saboteur in the swarm, so it's Dot's to measure).
- **🪤 New moves for the Callings** (`engine/mech.js`, `game/combat.js`, `game/actions.js`): a **tripline** (`k:'snare'`): rigged out of a fight on the square ahead, a stake-and-cord piece on the map; the first foe to cross it stops there and saves or falls prone. A **step after a ranged shot** (`when:'afterRangedAttack'`: the Horse-Archer's Rein Hand) that, written so, provokes nothing for the rest of the turn. Shots know their **distance** (`when:'longRange'`, `'far'`), and an extra-damage rider can carry a **Seep price**, charged at the table on each hit. Dot's round 2 tunes the last eleven Paths with them (`docs/dot/brief-2.md`).
- **☣ The Chorus, on screen** (Dot, `ui/chorus.js`; wired in `game/rot.js` and `net/table.js`): the Chorus no longer comes as a card. The screen's edges darken and its words arrive close and low, a line at a time, with faint repeats behind them; an offer has **Take it** (one more mark, said plainly) and **Refuse**, and the Chorus doesn't mind being refused. In the Wanderer it speaks to you; at the table it goes to that hero's phone alone, Take it comes back to the DM's app (which checks it's the offer it made, to that seat), and the DM sees a small aside. A new stage of the rot lands like a diagnosis (its name, its line, its gift and its cost, the count), and at *Taken* the DM chooses what becomes of the hero. A rot badge grows on the party cards and the token card.
- **⚖ The second balance pass** (Dot, `data/callings.js`): the Yeoman and the Long Watch are in the level 5 band now, 25 of 36 Paths in all; the Horse-Archer is better (29% to 33%) but still low; nothing that was fine at level 10 moved out.
- **🐺 More of the Callings, dressed** (`render/forge/build.js`, `data/calling-looks.js`): the Mistwalker's Wolfkin wear a wolf's pelt over the shoulders, its head for a hood (the long muzzle over the brow, the ears up, the dead eyes catching the light, the forelegs knotted at the chest); the Chaplain's Bell-Keepers carry a bronze hand bell, hanging mouth-down from the fist. Both are in the Look studio for any hero. The Pankratiast's Olympians wear a victor's wreath of gilt bay leaves, and the Relicborn's shards break the skin at the collarbone, the shoulder and the forearm, lit from inside. And Rada's night is at the Dutch Oven itself: a quest step can name its room now.
- **🧭 The companions, as Callings** (ChatGPT, `data/wander.js`; `game/wander.js`): the Wanderer's six companions are Callings now, with their Paths, Origins and backgrounds, and wait for you dressed as who they are. Ilse Varga is a Vanguard of the Hoplite Path, Brother Dorin a Chaplain Corpsman, Tamas an Outrider Saboteur. Three new ones, each with a road of their own: **Ness Vale**, a far-future Marksman, *the last voice on the wire*, at the Gallows Crossroads; **Melas of the Quay**, an ancient Pankratiast, *the wrestler with one sandal*, at Tser Pool; and **Rada Vesk** in Krezk, a Herald, *the woman who rang for bread*, who was in the valley the winter the sun never came and ate Dutcher's bread, and asks to be taken back to the village to rest a night.
- **⚖ A fairer test of the Callings** (Codex, `engine/balance.js`): fights chosen by an XP budget (easy, hard, deadly), a broken lane with cover and corners, three partners, the Pankratiast's defences and the Seep's prices paid in the fight. With it the Pankratiast and a level-10 Outrider are fine; at level 5 the Outrider, the Marksman and the Bell-Keeper are low and the Relicborn and the Archivist high (ChatGPT's second pass).
- **⚖ The first balance pass** (ChatGPT, `data/callings.js`, its report in `docs/chatgpt/callings-balance-report.md`): the Vanguard's Ward is smaller (half the level plus proficiency: 3, 5 and 9 at levels 3, 5 and 10, from 10, 14 and 24) and read from the Calling's own data now; Rotblood's and Fused's Seep prices are fair for what they give; the early summons have six fewer hit points; the Penitent's Brand is for the Seep's creatures; Last Bastion and Twisted can blunt a blow on an ally beside them; the Carrier's satchel bursts necrotic. Still low at level 10: the Outrider and the Pankratiast.
- **⚔ Weapons and armour in our words** (ChatGPT, `data/gear-words.js`; `game/calling.js` gearWords, heroWord): every weapon and armour, named as each Calling knows it. A Huscarl's longsword is *Namekeeper* and his chain mail a *Sea Hauberk*; a Vanguard's leather is a *Hangar Skin*; a Pankratiast's shield an *Aspis*. A Calling's hero sees them on the attack buttons, the cards, the log, the captions, the creator's pickers and sheet, and the pocket sheet's pack, with the item's line in its detail. The rules, the heft of a blow and the figure's weapon keep the item's own name underneath; Classic gives the SRD names back.
- **🎮 A playthrough's fixes** (a Seepbound and a Huscarl through the Wanderer on a phone held sideways, screen by screen): the fight bar is compact there (faces without names, a slim target card) and the picture lifts clear of it, so the hero and their foe stand above it; the *Your turn* band stays inside the handheld's screen; the tip leaves room for the party card; the level-up fits; a Calling's hero with no Origin set is named by the one that suits their age (a Seepbound born in the valley is a *Hearth Child*, not a Human); the d20's Heroic Inspiration is *A Second Chance* for a Calling's hero; the wake card says what L and R do now; small words (*a foe*, *1 thing*).
- **🧭 Third person, always behind the hero** (`ui/followcam.js`, `engine/wander-cam.js`): in the Wanderer and on the table's handheld the camera stands low behind the hero's back and looks a little past them the way they face, so every screen sees the same way. **L and R** (`[` `]`, a controller's shoulders) turn the hero an eighth where they stand, and the camera swings round behind them; up on the D-pad or the stick is always forward. A drag or the right stick looks round and eases back. In a fight the over-the-shoulder shot looks along their facing: turning toward a foe makes it the target, and a new target turns them to face it. The first view is *Behind*; V still cycles to *Close* and *High*. Backed up against a wall or a house, the camera tilts up over them (up to 30° more) and comes back down when there's room behind.
- **🕯 The dedication** (`ui/dedication.js`, its words in `data/memorial.js`): the game opens on a candle and *In memory of Chance, “Dutcher.” The Dutch Oven.*, once each time it's opened; it goes on its own after a few seconds or on a tap or key. The start page carries his line at its foot, always.
- **🔥 The Dutch Oven and Dutcher's cairn** (`engine/settlement.js`, `game/wander.js`, words in `data/memorial.js`): the Village of Barovia has a bakehouse and forge across the square from the tavern, the warmest room in the valley, whose great oven has never gone cold, with a soldier's helmet over its mouth. On the rise by the graveyard is Dutcher's cairn, where he held the line when the Seep first came. Step into either and the village tells you about him (once each journey). A night's rest at the Oven says so. A party that falls wakes by its fire (*You will wake at the Dutch Oven*).
- **🍞 The Oven and the cairn, made** (`render/props.js`): the Dutch Oven's great domed brick bread oven on its plinth, its fire in the mouth, a soldier's old helm resting on the dome, a lidded cast-iron Dutch oven on the ledge and two loaves cooling; and on the rise, Dutcher's cairn, field stones stacked by many hands, mossed, with a loaf on the top stone. Both are in the Build tab's Village props (*Bread oven*, *Cairn*) for any table.
- **📜 Dutcher in the story** (`data/campaign.js`, `docs/curse-of-strahd-flood-edition.md`): session 3 has a scene at the Dutch Oven, with the legend as the village tells it. Dutcher walked out of the Mists in a soldier's helm from no age anyone knew, fed the village through the winter the sun never came, and held the gate when the Seep first came up the road. A Drawn hero who touches his helm knows the make. Tamsa keeps the oven now (a new NPC: *"The bread is always free"*), and a loaf from it is on the session's loot. In session 10 the Chorus has a gap in it, the one voice the Seep never got, and it falters around a hero carrying the Oven's bread.
- **⛨ Play as a Calling** (ChatGPT's `data/callings.js` and `data/origins.js`, played by `game/calling.js`): the hero creator opens on **Dread Delve**'s own rules: the twelve Callings and their Paths (the Seep-touched one marked ☣ with its price), nine Origins (the Drawn of every age, the Barovian-born, the valley's kin) and ten backgrounds with our own origin feats. A **Classic** switch gives the D&D classes back. A Calling's hero plays with its features in every fight; the chassis's features use our names (Second Wind becomes the Vanguard's own), and the screens name the Calling (*Vanguard · Hoplite 3*). Invoked features hold for a minute and take their Seep price. The Hollowed's packed wound holds them at 1 hit point once a rest. The Carrier's satchel bursts as they drop, and the Yeoman's volley on a ranged hit.
- **🛡 Each Calling looks itself** (`render/forge/build.js`, `data/calling-looks.js`): new pieces for the figure builder. The far-future soldier's **relic armour** (gunmetal plates, faintly lit seams, the pack that keeps it running) and **sealed visor helm** with a lit band. The hoplite's **bronze cuirass** with leather strips, **crested Corinthian helm** and **great round shield** with a device in the hero's colours. The huscarl's **conical nasal helm**. The herald's **war drum** and **standard**. Choosing a Calling dresses the figure (a Vanguard in relic armour and visor, a Hoplite in bronze, a Huscarl in mail and a nasal helm, an Archivist with a lantern for the Ghostlight); the player's own choices for their mini still win.
- **☣ The rot shows** (`render/forge/build.js`, `engine/look.js`): a hero on a Seep-touched Path (the Hollowed, the Rotblood…) wears it: pale growths breaking through at the shoulder and the throat, a dark bruise under them, pods lit faintly green from inside; any Seepbound a little. Each mark of the rot a hero takes in play spreads it on their mini (the forearm, the chest, the thigh, the jaw), and the look's description says so.
- **⛨ Levelling up as a Calling** (`game/wander.js` levelGains, `engine/wander-life.js` autoLevel): the level-up fanfare lists what the Calling and its Path bring (*Shield Rim* at a Hoplite's 3rd), with new spells by our names and their lines, never the D&D class's features. A hero the game levels takes a Path at level 3, the first that isn't Seep-touched (the rot is chosen, never given). Under Dread Delve rules the Wanderer's companions stand in their class's Calling too (a Cleric companion is a Chaplain).
- **💀 The death save, on screen** (Muse, `ui/deathsave.js`): a dying hero's save is a moment in the middle of the screen. Their face goes grey, three hearts and three skulls sit under it, the d20 tumbles and lands, and a heart or a skull fills (two on a 1). A 20 is gold and they rise; a third skull turns it to ash. Any press skips it. The Wanderer holds a dying companion's turn while it plays, and the party cards carry the hearts and skulls.
- **☣ The rot** (Codex, `engine/rot.js`, `data/rot.js`; played by `game/rot.js`): the marks a Seep-touched feature leaves now carry a hero through five stages (*Untouched*, *Tinged* at 3, *Rooted* at 8, *Near Taken* at 16, *Taken* at 30). Each comes with a card, its line and its rules, which cut both ways. From *Rooted* on, the Chorus whispers at a rest, a fall or a kill, sometimes offering hit points or a reroll for one more mark (*Take it* on the card; at the table the whisper goes to that player's phone alone and the DM holds the button). The token card and the pocket sheet show the stage; the DM also sees what a priest and the Count would see. At *Taken* the DM chooses what becomes of them: it isn't death. A night at the Dutch Oven takes a mark, once a visit: the Seep never got Dutcher, and it doesn't like the smell of his bread.
- **⚖ The balance of the Callings** (Codex, `engine/balance.js`, `node scripts/callings-balance.mjs`): every Calling and Path in 200 duels at levels 3, 5 and 10, against the real feature engine, with win rates, damage, the Seep price and what fired. Round 12 added the casters' spells (slots, upcasting, concentration, healing) and a two-hero party fight: with them the casters hold their own, and what stands out is the Vanguard's Ward and Rotblood (too strong), the Outrider (low), and the Pankratiast's staying power at level 10.
- **🗣 Each Calling's own voice** (ChatGPT, `data/calling-voices.js`; `engine/action-voices.js`): 384 lines, two or more for every moment of a fight for each of the twelve Callings. A Huscarl's *"For the hall I left!"* and an Archivist side by side no longer sound alike. On each of the twelve Seep-touched Paths the Chorus slips in when they're hurt, go down, land a critical or rally ("we" where "I" should be). A player's own written lines still come first; a Classic hero keeps the old ones.
- **🐺 Summons** (`data/summons.js`, `engine/mech.js` summonToken, `game/mechfx.js`, `game/combat.js`): the seven Path features that call something now do. The Wolfkin's *Answering Howl* brings a mist wolf; the Librarian of Ashes, the Whispered Archive and the Lattice call a ghostlight; the Swarm, the Bloom and the Mycelial a spore-form. It rises on the open square nearest its caller, in their colour, and fights for the party right after them in the turn order (the Wanderer's tactics run it; at the table, the DM). Its hit points are five per level; it strikes at its caller's proficiency and best ability. One at a time: calling another sends the first back. It goes after a minute (ten rounds), or when the fight it was called in ends. A Seep-touched one takes its price as it comes.
- **💀 Death saves** (ChatGPT's `engine/death-saves.js`): a hero who drops is dying, not gone. On each of their turns they roll a death save (a natural 20 is back up, three successes stable, three failures gone), each with its words on a card. A blow while they're down is a failure, two on a critical. Any healing brings them back. A blow that leaves their whole maximum past zero kills outright.
- **⚙ The Callings' features, ready in the fights** (`engine/mech.js`, `game/mechfx.js`): every kind of feature the Callings' data can describe now works in a fight. *Advantage* on attacks or saves shows in the odds before the swing. *Extra damage* lands on a hit (once a turn when it says so; doubled on a crit) and is named on the card. *Resistances* apply in or out of a fury. *Temporary hit points* come at the start of a turn or for a kill, and take blows before the hit points. The Vanguard's **Ward** soaks blows before anything else, breaks, and comes back after a round untouched. Each takes a condition (*fury*, *bloodied*, *alone*, *beside an ally*, *against the Seep*, *first hit each turn*…); one the game doesn't know never fires. The party cards show the Ward as a pale-blue line over the health bar and temporary hit points in violet.
- **⛨ The Callings** (ChatGPT, `docs/chatgpt/callings.md`): twelve in place of the D&D classes, warriors from every age pulled in by the Mists (the Vanguard, Huscarl, Outrider, Marksman, Warden, Chaplain, Archivist, Relicborn, Seepbound, Herald, Mistwalker and Pankratiast), each with three Paths, the third Seep-touched (our Flood parallels).
- **🧭 Origins, backgrounds and feats** (ChatGPT, `docs/chatgpt/origins-feats.md`): *The Drawn* of every age, the Barovian-born and the valley's stranger kin, in place of the species; our own backgrounds and feats.
- **✦ Every spell in our own words** (ChatGPT, `data/rites.js`; played by `game/calling.js`): all 339 spells have a name and a line in the voice of each Calling that casts them, eight traditions in all: the Archivist's *Protocols*, the Chaplain's *Rites*, the Seepbound's *Gifts*, the Relicborn's *Shardworks*, the Herald's *Cadences*, the Mistwalker's *Mistcraft*, the Warden's *Vows* and the Marksman's *Fieldcraft*. A Calling's hero sees them everywhere: the creator's list (the line on hover), the sheet, the pocket sheet, the spell menus on the handheld and at the table, the cast cards, the log, concentration, and the captions, which say the spell's line. Magic Missile is *The Unerring Errata*, Fire Bolt *Burn After Reading*, Eldritch Blast *Take This Rib of Ours*. A Calling without a tradition (a Vanguard's borrowed spell) reads it as a casting tradition does. The rules keep the spell's own name underneath, so slots, concentration, effects and looks are untouched, and the Classic switch gives the D&D names back.
- **⛨ Choose your Calling** (Muse, `ui/callingpicker.js`, `ui/emblems.js`): the hero creator's Calling button opens a picker of the twelve, each a card with its own emblem, its era and who they are, filtered by *The Drawn* or *Born in Barovia*. A card turns over to its signature and its three Paths, the Seep-touched one marked with its price, and **Choose** takes the Calling and, if picked, the Path. It works by tap, keys, or the handheld's D-pad and Ⓐ/Ⓑ. The twelve emblems (a shield and spear, an axe and hall, a hooded rider, a drawn bow, a sworn hand, a bell, a lantern with an eye of light, a shard, a spore-bloom, a drum, a wolf in fog, a laurel and fist) stand by a Calling's hero on the sheet, the token card, the turn-order faces and the victory screen, in the Calling's colour.
- **The memorial and the wiring** (Claude): the dedication, the Dutch Oven, the legend of Dutcher; the Callings in the hero, the sheet and the fights, with their new mechanics (the Vanguard's recharging Ward first); the D&D classes behind a Classic switch until the set is complete; old saves keep loading.

## v1.42 — what struck, and who you're going for

- **🤚 Shove** (SRD 5.2's Unarmed Strike Shove: `engine/shove.js`, `game/combat.js` `shove`; the Wanderer: Ⓧ Actions → *Shove: push back* or *Shove: knock prone*, in place of a strike, at the foe you're aiming at when it's beside you): it saves with the better of Strength and Dexterity against 8 + your Strength + your proficiency, or is pushed 5 feet straight away from you (out of reach, into the open, never through a wall) or knocked prone (your blows from beside it then have advantage). No more than one size larger than you. The shove is seen (a lunge, a knock, SHOVED or STANDS FIRM over it), on a card with the save, and in the captions. At the table, a hero's sheet has 🤚 *Shove* and 🤚 *Knock prone* in a fight: pick one and tap who's beside them (a player's is a request, run by the DM's table).
- **🙃 Fumbles** (`render/punch.js` `stumble`): a natural 1 has the attacker overreach and stumble back, FUMBLE rises over them, and the captions say *Vasha fumbles, and misses the wolf.*, on every screen.
- **🖼 Faces in the party list** (the Wanderer: `ui/targetinfo.js` `faceFor`): each hero's card in the party list shows their portrait (drawn a moment after the list, then kept), greyed when they're down; it jolts with the card when they're struck.
- **🩸 Bloodied** (`game/combat.js` `applyDamage` → the `hurt` event's `bloodied`): the blow that takes a foe to half its hit points or below is marked: BLOODIED rises over it after the number, and the captions say *The wolf is bloodied.* (on the players' phones too), once.
- **🧹 A clearer fight screen** (found by playing a fight on a desktop and a phone): the gold *Your turn* banner waits until the last dice roll has left the screen (the two landed in the same place), and the Wanderer no longer also flashes the old *Vasha's turn* text (the turn order says it). A tip (*Your companions and foes act now…*) is a small pill under the turn order on a desktop (it was a bar across the top, over the portraits), and it goes when the turn changes hands instead of staying into yours. On the handheld the fight bar fits its lower screen (a later rule made it wider than the phone, so the target card ran off the edge); a fight's card is a small note low on the left, one at a time (three full cards used to stack over the whole fight, under the dice); the hero's voice line sits on the screen instead of over the B button. And *Wolf 2's turn* no longer has a gap before the *'s*.
- **🌫 When the party falls** (Muse's `ui/defeat.js`, opened by `game/wander.js` `fallen()`): a lost fight no longer flashes a card and quietly reloads. The screen dims from the edges to a grey-violet mist, *The Mists close over you* rises with a low bell, and the fight's headline and verdict come with a quiet line from the Mists (the same fight always says the same one). Each hero is shown greyed with what they dealt and took, and the blow that felled them. One line says where you'll wake (the place of the last safe save, or the road you were on), and it waits for **Rise** (Ⓐ, Ⓑ, Space, Escape or a tap) before the game carries on from there.
- **🥁 Music for the fight** (ChatGPT's `engine/battle-music.js` and `data/battle-music.js`: six loops and two endings; played by `ui/regionmusic.js` in the Wanderer): a fight no longer hushes the music: it has its own, chosen by how it's going: a *skirmish* (a heartbeat drum), a *clash*, *peril* when it turns against you (faster, higher), a *last stand* when your hero is alone near death (at once), the Count's *court*, or the wrong, wet music of the *Seep*. It changes as the fight turns (never more often than every four bars), a little faster as the danger rises. When it ends, a short phrase (relief, or a falling figure if you fell), then the region's loop comes back.
- **⚠ Risky squares** (the Wanderer: `ui/wander.js`, `render/fightzone.js`, by the game's own rule in `engine/movement.js` `provokers`): of the squares your hero can still walk to on their turn, those that would take them out of a foe's reach, giving it a free swing at them as they go, are tinted red; the safe ones stay gold. After a Disengage, none are red.
- **🪓 What struck matters** (ChatGPT's `engine/weapon-heft.js` and `data/weapon-heft.js`: every SRD weapon, the natural attacks by kind, and a fallback by damage type; `render/punch.js`, `render/trails.js`): a blow is felt by what struck, not only how much it took. A dagger barely pauses the world and leaves a thin quick streak; a longsword is in between; a maul or a greataxe stops the world dead, throws them back and sweeps a wide, slow arc in its own colour; a giant's slam outweighs a wolf's bite. The attacker drives in by its weapon's weight too. A critical hit's caption says what it felt like underneath (*The whole yard shudders.*). The players' phones feel the same weight (the blow's message carries what struck).
- **🎯 The target card** (Muse's `ui/targetcard.js`, round 15, over `ui/targetinfo.js`): the fight bar's line for the foe you're going for is now a card: its portrait ringed in the colour of how hurt it is, its name, its health in words (*Unhurt*, *Scratched*, *Hurt*, *Bloodied*, *Near death*, *Down*: never numbers), its conditions as small chips, and what the party has learned of its kind (*Resists slashing*, *AC 12*, or *Not yet known*). In the Wanderer, and at the table on the handheld when the phone knows the foe's health.

## v1.41 — every spell its own look, and the fight in words

- **✨ Every spell its own look** (ChatGPT's `engine/spell-looks.js` and `data/spell-looks.js`, 229 spells and the eight schools, drawn by `render/spellfx.js` `lookOf`): a spell is drawn in its own colours and manner, not just its element's: Fire Bolt a spitting mote, Burning Hands an orange fan, Bless gold halos, Bane a sickly violet, Hold Person grey chains, Sleep pale motes drifting down. A spell with no look of its own and no damage type takes its school's. The game still decides how a spell travels from its area; a look only chooses between a pillar and a touch for a spell on one creature.
  - **🔖 Its mark**: what it leaves on whoever it's on rises round them as it lands, drawn on the map (chains, a halo, a web, a cloud, a shield, stars, runes, roots, flames, frost, eyes, hands, a bubble).
  - **🌫 Its linger**: a spell that hangs about (a web, a cloud, a wall) stays on the ground for a while, dimmer, then goes (up to 20 seconds).
- **👁 Through their eyes** (the Wanderer's fight camera: `engine/wander-cam.js` `eyesShot`, `ui/followcam.js`): V (or the right stick's click) from over the shoulder now looks through your hero's eyes: the camera at their eye height, just behind their head, looking at the foe's chest, their own figure hidden. V again goes up above the fight, and again back over the shoulder.
- **📳 A blow you feel in your hand**: a seated player's phone buzzes when their hero is struck (harder the harder the blow, a long buzz when they go down: `net/table.js`), and in the Wanderer a phone buzzes on a blow whether the handheld's shell is on or not (`ui/handheld.js` `rumble`).
- **💬 Captions on the players' phones** (`net/table.js` 'cap', `ui/captions.js` `feedCaption`): at the table, the DM's app sends each thing that happens in a fight to the seated players, and each phone says it from its own player's side (their hero is "you": *The wolf misses you.*); a foe the party can't see is never captioned. On a phone the captions sit just above the hero's sheet, and a hero's spoken line (🗣 voices) now rises above the sheet and the captions too, instead of over the buttons.
- **⏩ Fight pace** (🎨 Look → Fights → *Fight pace*, per device: `engine/pace.js`, read by `game/wander.js` `fightTick`): Normal, Quick or Brisk. When you play alone, it shortens a foe's wind-up and the waits between turns (about 2.5 s a foe at Normal, 1.5 at Quick, under a second at Brisk). The blow that ends a fight keeps its slow motion.
- **💬 Captions** (Muse's `ui/captions.js`, round 14; 🎨 Look → Fights → *Captions*, per device; off by default, on in the Wanderer where the device asks for less motion): a short line for each thing in a fight, low on the screen above the fight bar: *Vasha hits the wolf for 7.* · *The wolf misses you.* · *The wolf falls.* · *Your turn.* · *The wolf goes for you!*, at most three at a time, gold for your good news and red for what's done to you. A spell's line names it with what it looks like underneath (*Moon-white strands stitch a sagging silver net.*), and a blocked blow says so (*You block the wolf.*).

## v1.40 — the victory screen at the table, and the numbers on every phone

- **🏆 A fight won at the DM's table ends on every player's phone with the victory screen** (Muse's `ui/victory.js`; `game/record.js` now records the table's fights too, from the first roll of initiative; `game/combat.js` `checkVictory` sends it: `victory`): the fight's headline and verdict, its MVP, each hero's numbers counting up (dealt, taken, healed, kills, crits), the awards, and the XP the fight gave each of them. Ⓐ goes on through it, Ⓑ or Escape puts it away; on the handheld it takes every press while it's up. A fight called off without a win sends nothing. The TV's card-only screen keeps its card.
- **📱 The blows' numbers, and the heroes' healing, on the players' phones** (`ui/fightfx.js` `remoteBlow`, from the blow's own message: `game/combat.js` `animate` now carries the damage and whether it was a shot or a throw): a seated player sees what the DM sees: the number rising over whoever took it (a gold CRIT), MISS, the arrow or javelin crossing and staying where it went, a spell that strikes in its own colours; a hero or companion healed, the green number and ring (a monster's own healing stays the DM's).

- **👁 The foe kept in sight over the shoulder** (`render/seethrough.js`, `ui/followcam.js`): the see-through hole that keeps your hero from being lost behind a wall or a tree now has a second one for whoever they face, so a trunk or a corner between the camera and the foe is thinned away too.

- **⬆ From the victory screen straight to the level-up** (the Wanderer): when the victory screen closes and the hero has a level to take, the menu opens on the level-up page instead of a card saying where to find it.
- **⚔ Weapons up** (`main.js` `fightStance`, `render/forge/anim.js`): in a fight, a forged figure that stands easy (heroic, sly) stands on guard instead, and relaxes when it's over; the stiff, the shambling, the regal and the spellcaster keep their own way of standing. A change of stance eases over a moment instead of snapping.

- **🎬 A beat on the big moments** (the Wanderer, over the shoulder: `ui/followcam.js` `camBeat`): your critical hit or your killing blow pushes the camera in close as it lands, then eases back out.
- **💨 A Dash looks fast** (`render/trails.js`): a creature running on its Dash leaves a faint gold sheet behind it, feet to shoulders, as it goes.
- **🛡 Blocked** (`engine/punch.js` `missLook`, `render/punch.js` `block`, from `game/combat.js`): a miss that came within 4 of the AC of someone with a shield, heavy armour or a hard hide (a creature's AC of 16 or more) is a block, not a dodge: they brace with a short shove back, sparks fly off where it struck, and BLOCKED rises over them instead of MISS, on every screen. A spell, or a natural 1, is never blocked.
- **✨ What a foe was worth** (the Wanderer: `ui/wander.js`): as a fallen foe settles, a gold "+N XP" rises from it with a gold ring on the ground and a chime (the XP is still shared out when the fight is won).
- **💓 The music goes far away near death** (`audio/sound.js` `muffle`, from `ui/followcam.js` with the red pulse): at a quarter of your hero's hit points or less, the music and the drone go muffled through a low-pass, further still at an eighth, and come back clear as they're healed. The fight's own sounds stay sharp.
- **🧭 Where the blow came from** (`render/punch.js` `hitDir`, `engine/punch.js` `arcAngle`): when your hero is struck, a red arc at the edge of the view points towards whoever struck them, measured from the hero and turned with the camera, so a foe behind you or off to the side over the shoulder isn't missed. It shows on your own screen only, in the Wanderer and on a player's phone.
- **🌫 Dust** (`render/deathfx.js` `dust`): a body hitting the ground, a critical or heavy blow driving someone back, and a Dash's first stride each kick up a low puff of grey-brown dust that rolls outward and settles.
- **⚔ "Your turn"** (`ui/turnbanner.js`): when the turn comes round to you (the Wanderer's hero, or a seated player's own hero on the handheld at the table), a gold band sweeps across the top of the screen with the words, and the round's number when a new round has begun. It waits for the fight's opening and for any screen or menu that's up, holds a moment and goes, without taking a press. (Calm effects: it only fades.)
- **🏁 The blow that ends the fight** (`render/punch.js`, `engine/punch.js` `impactOf` `last` and `lastOfSide`): when the last foe still up falls (or the last hero), the world holds a beat longer and then runs at a fifth of its speed for over a second as it goes down, two rings of force run out across the ground from it, and in the Wanderer the camera pushes in close and holds there, whoever's blow it was. The victory screen waits for the fall to finish. (Calm effects: no slow motion.)
- **Fixed: the Wanderer's victory screen** (`game/wander.js` `finishFight`): a fight won in the Wanderer showed the plain "The fight is over" card instead of the victory screen, and counted as a fight lost for the achievements ("Another Day"), since the table's victory screen came in. The fight's scorecard is now taken before the fight is ended.
- **💔 A health bar that drains** (`render/hpchip.js`, over `render/scene.js` `drawHpBar`): a name plate's bar doesn't just jump when a blow lands. The part it took stays, flashes white, holds a moment as pale gold and then drains away to the new length, the way a fighting game's does, so how much a blow took reads at a glance; a heal climbs to its new length towards a pale green ghost of where it's going. (Wherever the bar is shown: every hero's, and a foe's on the DM's screen.) The bars on the screen drain the same way (`ui/hpbar.js`): the party's, and your target's in the fight bar, in the Wanderer and on the handheld at the table. A hero's card in the party list jolts with a red edge when they're struck and glows green when they're healed (`barMood`).
- **🕊 Calm effects** (🎨 Look → Fights, per device; on by default where the device asks for less motion): no screen flashes, no camera shake or punch-in, no pause or slow motion on a blow, and a steady red edge near death instead of a pulse. Everything else (the knockback, the sparks, the spells, the deaths) stays.

## v1.39 — what's left in the fight

- **🏹 Arrows and javelins stay where they went** (`render/fightzone.js` `streak`): a shot or a throw that hits stays in them, at the angle it came in, for a few seconds (and goes with them if they fall); one that misses stays in the ground past them, slanting the way it flew, until the fight's over.
- **🔊 Deaths you hear** (`render/deathfx.js`): the Seep's wet burst, the dead's crunch of bone and dust, a ghost's last whisper, a swarm's skitter, straw going up.
- **🔆 Whose turn it is**: a ring pulses under whoever's turn it is as it begins, gold for the party, red for a foe (`combat.js` `startTurn` → `turnStart`, `ui/fightfx.js`).

## v1.38 — the wounded, and what's coming

- **🩸 A bloodied foe drips** (`render/condfx.js`): a creature at half its hit points or less drips as it stands: blood, the Seep's rot, the dead's dust, a ghost's cold light. It stops when it's healed above half.
- **⚠ A foe shows what it means to do** (the Wanderer: `game/wander.js`, drawn by `render/punch.js` `windUp`): when a creature's turn comes, it draws back for half a second while a red arrow runs along the ground to whoever it's going for, with a pulsing red ring round them (and a **!** over your hero if it's you); then it does just that (`combat.js` `planFor`, the plan it showed, handed to `autoTurn`).
- **💓 Near death, the screen pulses** (`ui/followcam.js`, the Wanderer and every handheld at the table): with your hero at a quarter of their hit points or less, the screen's edges pulse red in time with the heartbeat already heard, faster and stronger at an eighth; gone when they're whole again.

## v1.37 — what they're under, how they die, and the swing's arc

- **🌀 Conditions shown on the figures** (`render/condfx.js`, on every screen, for as long as they last): prone or unconscious, the figure lies on its side, and gets up again; invisible, a faint see-through shimmer; poisoned, green bubbles rising; frightened, trembling over a cold violet ring; restrained or grappled, bands turning round them; paralyzed, stunned or incapacitated, stars circling their head; petrified, grey and still; charmed, pink motes drifting round; raging, a red glow and embers; blessed or hasted, gold motes rising; dodging, a pale blue shield; concentrating, a slow ring of runes at their feet; seeded, a sick green pulse. The name plate's icons and the word that floats up once stay as they were.
- **☠ Each creature dies in its own way** (`render/deathfx.js`, how in `engine/punch.js` `bloodOf`; on every screen): a beast or a person falls and a dark pool spreads out under them; the Seep bursts, sags and sinks into a black-green puddle; the walking dead sink into the ground in a cloud of dust and leave a grey heap; ghosts, wisps and the Mist lift into the air, thin to light and are gone; a swarm breaks apart into a hundred small dark things; a scarecrow goes up in sparks and slumps to ash. Whatever doesn't fall leaves no body, base or name on the map (unless the Seep's Unfinished Death is still deciding). What's left on the ground fades once the fight is over. A hero only ever falls.
- **🗡 A swing leaves its arc** (`render/trails.js`): a forged figure's sword, axe, mace or claws leave a bright smear through the air from the weapon's middle to its tip as they swing, the newest part brightest, fading as the swing ends.
- **💥 A spell's hits land on every screen**: whatever an area or Magic Missile hurts is knocked back (away from the blast) on the players' phones too, not just the DM's and the Wanderer's. (A blow told twice in the same instant lands once.)

## v1.36 — spells you see

- **✨ Every spell is seen** (`render/spellfx.js`, its look in `engine/spellfx.js`; from `game/combat.js` `castSpell`, and on every screen at the table: `spellfx`). Each damage type has its colours and its manner: fire's embers rise, frost's shards fall, lightning cracks in a jagged bolt, thunder and force throw a shockwave, radiance comes down as a pillar, necrotic and poison hang as a dark cloud and give no light. A healing spell gathers on the one it heals.
  - **A burst** (Fireball, Shatter): a ball of it flies from the caster's hands to the spot and goes off. A flash lights everything round it, a dome swells and fades, a shockwave runs along the ground, the ground it covers glows, and its motes fly.
  - **A cone** (Burning Hands, a breath): it pours out of the caster across the cone, the nearest squares first. **A line** (Lightning Bolt): a jagged, flickering bolt from the caster's hands down the line. **From where they stand** (Thunderwave): out all round them.
  - **On one** (Sacred Flame): a column of light comes down on them. **Darts** (Magic Missile): one bright dart for each missile, curving in one after another. **Toll the Dead, a hold, a blessing:** it gathers on them, in rings and motes.
  - Whatever an area catches is knocked away from its middle (`render/punch.js` `setBlast`), and a spell that strikes (Fire Bolt) lands in its own colours.
  - The flash comes from two lights kept in the scene from the start, so a spell never stalls the frame rebuilding materials.
- **⚔ The shoulder shot sits higher**: the hero stands in the near foreground clear of the fight bar, with the foe beyond.

## v1.35 — the screens between the fights

Muse's four screens (round 13) over ChatGPT's fight summary, achievements and bestiary lore, recorded by `game/record.js` from what the fight already says on the game's bus. The Wanderer's run only: never the DM's table.
- **🏆 The victory screen** (`ui/victory.js`, from `game/wander.js` `finishFight`): a won fight ends on its headline and verdict (*The dust has barely risen. A short fight, cleanly ended.*), the MVP and why, each hero's numbers counting up (dealt, taken, healed, kills, crits), up to four awards flipping in (*The Reaper: Vasha ended 2 foes*), the XP bar filling (and **Level up** if it crosses the line), the loot, and Ⓐ Carry on. Ⓐ finishes a beat and goes on; Ⓑ closes. A lost fight keeps its own card. How the companions took the fight follows on a card of its own.
- **✦ The level-up fanfare** (`ui/levelup.js`, from `levelUpHero`): the new level, the hit points climbing, and each thing it brings flipping in (features, new spells, spell slots, ability raises), worked out from the sheet before and after (`levelGains`).
- **📕 The bestiary** (`ui/bestiary.js`; the menu's 📕 line): the 40 creatures the valley's lore tells of, and any other the party has met, by family. Unseen ones are a dark *???*; seen, a face and a name and the first sighting; fought, how it fights and its numbers (AC, roughly its HP, speed, what it shrugs off); killed often enough, its story in someone's voice and a tip. Faces are drawn one at a time once the book is open.
- **🏆 Achievements** (`ui/trophies.js`; the menu's 🏆 line): 46 of them, counted from fights, kills, natural 20s and 1s, heals, Dodge, arrivals, quests, gold and levels. Each one earned slides a banner in at the top with a chime. The shelf shows them by group, earned ones bright with their bronze, silver or gold rim, the rest with their progress, the hidden ones as *???* with a hint.
- Kept in the run's save (`w.trophies`, `w.beasts`; older saves start empty: `upgradeWander`). Award lines with a count of one read as one (*1 foe*, *Dodge once*).
- In a list or one of these screens, the arrow keys and the stick move straight up and down whatever angle the fight camera stands at.

## v1.34 — a blow you feel, from over your shoulder

- **💥 Every blow lands on the map** (`render/punch.js`, the numbers in `engine/punch.js`; on every screen: the Wanderer, the DM, the table's handhelds and phones). Every figure feels it, whatever it's made of: forged, a model, a paper standee, an old shape.
  - **The attacker lunges** in to meet the blow (a shot or a spell kicks back a touch instead).
  - **The hit-stop:** at the instant it lands the world holds still for a few hundredths of a second. Swings, models' clips and everything in the blow pause, longer for a heavy blow (by the share of their hit points it took) and longer still for a crit.
  - **The one struck** flashes white and is knocked back along the line of the blow, then springs home. A slash of light crosses them (a gold cross on a crit), sparks and blood spray out the far side, and a splash of it stays on the ground until the fight ends, then fades. What comes out depends on what they are: black-green rot from the Seep, dust and bone chips from the dead, straw from a scarecrow, a cold light and no stain from a ghost.
  - **The camera's view punches in**, harder for a crit and harder again for a kill. A crit flashes the screen. Your own hero hurt reddens the screen's edges (darker when they go down).
  - **A killing blow:** a longer hold, then slow motion. The figure stands until the blow lands, is thrown back, and lies where it fell, and a pale wisp rises out of it. The victory card waits until the last one has fallen.
  - **A miss:** they sway aside, away from the blow, and back.
  - A spell's area, a trap or a burst lands the same way, knocked away from the blast's middle (since v1.36), on every screen since v1.37.
  - Players' screens get the share of hit points a blow took, rounded to an eighth, never the hit points themselves.
- **⚔ The fight over your shoulder** (`ui/followcam.js`, the shot in `engine/wander-cam.js` `shoulderShot`; the Wanderer and every handheld at the table). Once a fight's opening is past, the camera comes down low behind your hero, just off their right shoulder, and looks past them at what they face: the foe you're aiming at, a foe on its turn, or a face you point at in the turn order. Your hero is big in the near corner of the screen and the fight is beyond them. It swings round behind them as they turn to a new foe.
  - **L / R** swap shoulders. The right stick sideways peeks round, and eases back when let go. **V** (the right stick's click, View) or craning out goes up above the fight; **V** again comes back down behind them. When the fight ends, the camera goes back to the view you had before it.
  - Backed against a wall, the camera creeps in closer and rises over their head. Walls and trees between it and the hero are thinned away as they already were.
  - Name plates and the odds over a foe keep the same size on screen however close the camera comes, and your own hero's plate is hidden while you're looking over their shoulder.
- **🔊 A little sound for everything in a fight** (ChatGPT's `engine/fight-sfx.js` and `data/fight-sfx.js`, wired in `ui/fightsfx.js`): a swing as the blow is thrown (steel, a club, a bowstring, a claw, a bite, a spell in its element's colour), then as it lands the hit by what it hit: bare skin, leather, hide, mail, plate or bone; a parry or a whiff on a miss; a crit on top. Healing, a spell cast by its school, Dash, Dodge, Disengage, getting up, a feature, a condition, a kill and a hero down each have their own. They play where the fight is run (the DM's app, the Wanderer); players' screens still hear the plain hit, miss and crit.

## v1.33 — the dice, and who's next

- **🎲 The dice moment** (`ui/dicemoment.js`): every attack's d20 tumbles for a breath at the top of the screen and lands. With advantage or disadvantage, the die it beat or lost to sits dimmed beside it. Then comes the sum (*14 +5 = 19 vs AC 13*) and the word: **HIT** in green, **MISS** in grey, a gold **CRITICAL** with rays bursting from the die on a 20, and a cracked red **FUMBLE** on a 1. A blow that lands on the party reads red, so a hit on you never looks like good news. Scorching Ray and the like say how many of their rays hit, and a roll made with real dice at the table says so.
  - It comes from the roll itself: `game/combat.js` puts the whole roll on the card's die and the `acted` event. The Wanderer and the DM's app show it from the event, and a player's phone from the card the DM sends (`net/table.js`). The TV keeps its own, bigger d20 (`ui/screen.js`). Blows close together queue and play quicker instead of landing on top of each other.
- **⏳ The turn order as faces** (`ui/orderstrip.js`): portraits in the order they'll act, starting with whoever's acting now (larger, in a gold ring). The next one is marked *NEXT*, and *↻ 2* shows where the next round starts. Under each face is a health bar and over it what they're under (⤓ prone, ☠ poisoned, 🛡 dodging, 🌀 concentrating…). The fallen are greyed with a ✝.
  - The faces are each figure's own portrait (`game/night.js` `faceOf`: art, a forged face, or a portrait of its mini). They're made one at a time after the strip first draws, so a fight breaking out doesn't stutter, with a letter in the meantime.
  - Pointing at a face lights its figure on the map with rings rising round it (`render/fightzone.js` `showHover`), and a tap on a foe aims at it.
  - In the Wanderer it runs across the top of the screen. On the handhelds (the Wanderer's and the table's) it sits small in the fight panel, and at the table a monster's health isn't shown, because the players don't know it.

## v1.32 — know before you commit

- **◆ What's left of your turn** (`ui/turnpips.js`, on the Wanderer's fight bar and the table handheld's): four pips, **◆ Action** (with the strikes left in it), **▲ Bonus**, **👣 the feet still to walk** and **⟲ Reaction**, each going dim when it's spent. The cost tags on the choices dim with them, so once the bonus action is gone, Second Wind's **Bonus** tag is struck through too.
  - The bonus action is now a thing of its own (`game/resources.js` `BONUS_FEATS`, `game/wander.js`): Second Wind, Rage, Bardic Inspiration, Wild Shape, a potion and bonus-action spells (Healing Word, Misty Step…) spend it, not the action, and only one goes a turn. An action spell and a bonus-action spell can share a turn.
- **🎯 The odds of a blow** (`engine/odds.js`, pure and tested; `game/combat.js` `attackEdge`): what stands for and against an attack is worked out by the same code that rolls it, before it's rolled. Advantage and disadvantage and why, cover, the bonus against the AC give the chance to hit (a natural 1 always misses and a 20 always hits; advantage keeps the higher of two) and the damage on average, misses counted.
  - **On the fight bar:** *Longsword +5 to hit · 1d8+3 slashing · in reach · **70%***, and a line under it with the edge in words (*⇈ advantage: prone*, *⇊ disadvantage: long range*, *⇅ they cancel*).
  - **On every attack row** (Actions, Strike, a spell that strikes like Fire Bolt): the chance as a tag, green, amber or red. Highlighted, it says the number the d20 needs, the chance of a critical, the damage on average and any cover.
  - **On the map** (`render/fightzone.js` `showOdds` / `showMarks`): the chance floats over the one aimed at, just above its name, with a turning gold ring under it (red and *out of reach* if the blow can't get there); every other foe it would reach gets a softer ring. Whatever's highlighted in the menu is what's shown, so stepping from the longsword to the javelin shows the javelin's reach.
  - At the table the handheld shows the edge and why but no percentage, because players don't see a monster's AC.
- **✺ A spell's area before it's cast** (`render/fightzone.js` `showAreaSquares`, `engine/targeting.js`): highlight Burning Hands, Thunderwave or a Fireball and the squares it would cover light violet on the ground, aimed where casting it would aim it. Each foe inside gets a pulsing violet ring and each friend an orange one. The row says *catches 3 foes · ⚠ Ireena too*, and its tone turns to a warning.

## v1.31 — every choice says what it is, every action shows

- **🎴 Choices that explain themselves** (`ui/optrow.js`, `ui/actrows.js`, on both handhelds): each choice in a list has an icon, a line of what it does and tags for what it costs: **Action**, **Bonus**, **Free**, **½ move**, a spell's slot (**L1**), **Conc.**, a check (**🎲 Persuasion 12**). Lists come in groups with small headers, and the highlighted choice says a little more under the list.
  - **Actions** (Ⓧ): *Strike* (each weapon: its bonus, damage and whether it reaches the target), *Magic* (Spells…, with the slots left), *Move & defend* (Dash, Disengage, Dodge, Stand up, each saying what it does), *Your gifts* (Second Wind, Action Surge, Rage…, with what's left), *Items* (a potion), then End your turn.
  - **Spells** by level (*Cantrips*, *Level 1 · 2 of 2 slots*): each with its damage and save or attack and range (*1d8 radiant · Dex save · 60 ft.*), what it heals, or the first line of what it does; highlighted, the spell's own words and how long it lasts.
  - In a fight these lists dock at the side, clear of the fight, the list scrolling inside, and the cards go to the top left. On the handheld they fit its screen.
  - **Talking:** each line has an icon for what kind it is (asking, a favour, a pitch, leaving) and its check as a tag.
  - The menu (☰) has an icon for each line.
- **✨ Every action shows on the map** (`ui/fightfx.js`, for every view: the Wanderer, the DM, the table): healing rises green over whoever got it (*+6*) with a green ring on the ground; **DASH**, **DODGE**, **DISENGAGE** and **UP** rise in their colours with a ring; a feature used (**SECOND WIND**, **ACTION SURGE**) in gold; a spell that isn't an attack in violet over the caster (*✦ Bless*), a ring on whoever it's on; a condition taken on (**PRONE**, **POISONED**, **BLESSED**) over them. Several at once stack instead of overlapping. The fight bar says what the turn's action went on (*🛡 dodging*, *💨 dashing*, *✦ cast*).

## v1.30 — a fight you see start, and a blow you choose

A fight used to arrive as a bar at the bottom of the screen, and Ⓐ, still held from walking or closing a card, struck at once with whatever weapon reached, its card popping up over the very swing it described.
- **⚔ A fight breaks out** (`game/wander.js` `beginFight` / `opening`, `ui/wander.js`): two seconds of its own before anyone acts. Bars close in at the top and bottom, a red slash crosses the screen with what started it (**Ambush!**, **Seen!**, a road event's name) and a line of why, who's there, the order they'll go in and who goes first, with a sting (`fightBegins`). The camera rises and draws back over the ground it's fought over, then comes back to the hero. Presses in that moment (Ⓐ, Ⓧ, Ⓨ, the triggers) do nothing; whatever card was up is put away.
- **The ground it's fought over** (`render/fightzone.js`): the squares round the fight take on a faint grid, a red line pulses round its edge, and the ground outside goes dark, sweeping out from the middle. It grows if someone goes past its edge. On the hero's turn the squares they can still walk to are lit.
- **Choosing the blow:** on the hero's turn Ⓐ (*Attack Wolf…*) opens **Strike**: each attack the hero has, with its bonus, its damage and whether it reaches from here (*in reach*, *in range*, *long range: at disadvantage*, *out of reach (5 ft.; it's 15 ft. away)*), the one that would be used at the top. Ⓐ again strikes with it; *Another target* changes who; Ⓑ puts it away with nothing spent. A tap on a foe aims; a second tap opens the choice. The fight bar shows the weapon to hand (⚔ Javelin +5 to hit · 1d6+3 piercing · in range). The same on the table's handhelds (`ui/tablehh.js`).
- **Seeing it land:** the damage rises over whoever took it (*−7*, a gold *CRIT −14*, or *MISS*), for every blow in the fight, theirs too; a throw, a shot or a spell crosses to its target as a streak (a spell in its own colour); the hero's own blows, and those on the hero, jolt the camera. In the Wanderer the card waits until the blow has landed and sits at the top of the screen, smaller, clear of the two of them.

## v1.29 — the world joined up: ways between places, things to find, how walking feels, the valley's hours

The valley played like a set of separate boards. Now it plays like one place you walk through, the way the old pocket-console adventures joined their towns and routes. All of it in the Wanderer; the table's handhelds get the crossings, the names and the footsteps too.
- **🚪 The ways between places** (`game/ways.js`, pure `engine/ways.js`, `ui/passage.js`):
  - **Ways out:** every road that leaves a place has its way out on the side of the map it goes (`placeWays`: the walkable square farthest that way, a road out preferred), drawn as a way-out light, with a signpost beside it to read (Ⓐ: the roads out and how far). Step onto it and the road begins.
  - **The road:** a journey's stretches now join edge to edge and carry on the same way (`journeySpecs`: the next stretch comes in at the opposite edge, level with where the last ran off; `layoutFloor` honours a stretch's own way in, `lay.upOwn`). Walk off the end and the next stretch is there; walk back off its start and the last one is (`offTheEdge`); back off the first and you are home beside the way you left by, the journey called off. Stairs between floors now land on the next floor's own way in when it isn't directly below (`takeStairs`), so DM nights travel the same roads.
  - **Arriving:** in at the way that road comes by, a step or two in, the companions behind (`inAtWay`).
  - **Buildings:** walk into a front door from its doorstep and the party is inside (`frontDoor`, `doorWalkedInto`; the house's inside from `engine/interiors.js`, arriving at its front doorway); step out of the doorway (`outOfDoorway`), or Ⓐ **Go outside**, and they're back on the doorstep. A tap on a house walks to its door and in. Boarded-up houses stay shut.
  - **Each crossing:** the fog closes in from the edges and clears (`veil`), the place's name, the hour and the weather slide in at the top (`banner`, with a line on the first visit), and a sound. A player's handheld at the table gets the clearing and the name when the DM moves the party (`placeWatch` in `ui/tablehh.js`).
  - The menu's **Travel** lists the roads out of here and anywhere already walked to.
- **✨ Finding things** (`game/finds.js`, ChatGPT's `engine/finds.js` and `data/finds.js`, `render/glints.js`): **glints** on the ground (some seen only up close by a sharp-eyed hero, against their passive Perception) to pick up: coins, keepsakes, a healing draught, or **torn pages** for the journal (**Pages found**, a writer's pages in order); **gravestones, shrines, statues, wells, milestones, notices and carvings** to read; **barrels, crates, sacks, chests, desks** and the like worth one search (mostly nothing, said in a way worth reading). Placed once a floor, kept with the map, nothing on the squares where you come in. The words are ChatGPT's (`docs/chatgpt/finds.md`): 134 inscriptions (Vallaki and Krezk have their own notices), 30 keepsakes and three ten-page threads of lore.
  - **A "!"** over a creature that sees the party, and a held breath before the fight; **a "?"** over the hero when something unseen is close.
  - **Danger has a place:** ambushes on the road come out of cover (`coverAround`: trees, brush, dead trees and fog round the hero make them up to twice as likely; the open road a third as likely). A new hero's first ambush still comes.
- **👣 How walking feels** (`engine/underfoot.js`, `render/stepfx.js`, sounds in `audio/sound.js`): each step leaves what's underfoot (a puff off a dry road, a spatter in the wet, droplets and a ring in a ford or a puddle, footprints in the snow that fade over a while, leaves flicked up from brush and crops) with its own sound; walking into a wall is a bump, heard, with a small shake, the hero facing the way they tried; the camera leans a little ahead of the walk and follows the figure where it is, mid-step too; stepping stones lie across the fords. A walk glides, square to square, at a walker's pace (the figure's own stride bobs it): only a hop up onto a table or a crate is a jump, and a rise is walked up. A key held down walks on from the first step. The ground keeps its look as the fog draws back (each square has its own shade and turn, `render/floors.js`). The table's handhelds too, for the player's own hero.
- **🔔 The valley's hours:** in a village or a town the church bell tolls for dusk and the shutters close; the lampposts are lit with the windows at dusk and put out at dawn; on the road at night the mist comes up out of the trees.
- **🎼 Region music** (ChatGPT's `engine/region-music.js` and `data/region-music.js`, played by `ui/regionmusic.js` through `audio/sound.js` `loopTune`): each part of the valley has its own original eight-bar loop: the village by day and after dark, the road and the road at night, the woods, Vallaki, Krezk, the Vistani camp, the lake, the windmill, a church, a tavern, a house, a crypt, the castle, the Mists. One hands over to the next with a fade (a long cross-fade between road and night road; a breath of quiet before a church); a fight hushes it; as the Gaze rises the loops slow and drop. Only with the music on and the handheld's chiptunes on.
- **🐈 The valley's animals** (Muse's `render/critters.js`, put down by `ui/wander.js`): dogs, cats, ravens, goats and rats in the villages, ravens and goats on the roads, bats in the woods and crypts, rats indoors, and one crow that takes an interest in the party. The same map has the same animals; they scatter from the party, keep in at night and in the rain, and change no rule.

## v1.28 — one button, one job; touch; Action Surge; clear doorways

From the first table night on the handhelds.
- **One button, one job** (the table, `ui/tablehh.js`, and the Wanderer, `ui/wander.js`; a controller and the keys the same). Having different buttons do different things at different moments was confusing, so now:
  - **D-pad:** walk, or move through a menu or a conversation.
  - **A:** does what the line on the screen says, and in a menu, chooses. In a fight that's **Strike** the target; once the action is spent, **End your turn** (a second press straight after a strike doesn't end it, so a double tap can't throw away the move). Out of a fight: talk, the stairs, a door, climb, look.
  - **B:** back, put a card away, let a fleeing foe go. It never ends the turn.
  - **X:** the **Actions** menu: each attack (at the target; the one chosen is what A strikes with after), **Spells…**, Dash, Disengage, Dodge, Stand up, features (Second Wind, Action Surge, Rage…), a potion (Wanderer), Search (table), and **End your turn** (first in the list once the action is spent).
  - **Y:** the next target (Tab on the keys, Shift+Tab the one before). **L / R:** turn the camera, always.
  - **Select:** your hero's sheet (in the Wanderer too; the pack is on the menu). **Start:** the menu. **View:** the next camera view.
  - The legends under the buttons don't change any more (A is **OK**, X **Actions**, Y **Target** when there's a foe). The keys keep a few shortcuts: **G** spells, **H** a potion, **J** the journal, **N** end your turn. The coach's tips (ChatGPT's `data/coach.js`) were reworded for the new buttons.
- **⚡ Action Surge:** a fighter couldn't use it. The table's handheld counts the turn's strikes itself, and spending Action Surge didn't give them back. Now it does, once a turn, however it was used (the handheld's Actions, the classic card, or the DM's app). The handheld watches the count go down. The Wanderer had no features at all; its Actions menu now has them (`heroFeatures`, `heroFeature` in `game/wander.js`), and Action Surge resets the turn's strikes and cast there too. Dash, Disengage and Dodge spend the action without ending the turn.
- **👆 Touch, everywhere on the screen:** checked with real taps on a phone, upright and sideways: the ground walks, a foe aims (again to strike), the fight bar's buttons, every menu line, the prompt, the pocket sheet's arrows. The pocket sheet (Muse's) had no way to close it by touch; it now has a ✕, and its footer line does what B does.
- **🚪 Nothing in front of a door:** a pass after every map is made (`keepDoorwaysClear` in `engine/dressing.js`, run by `genDelve` for both hand-built and generated floors). Nothing you'd climb, hop or go round may stand on a door, on the squares either side of it, or on or beside the stairs. Such a piece moves to the nearest free square in the same room (a hearth or a shelf goes to one with a wall at its back), or is taken away if there's nowhere for it. A shelf hiding a secret door stays, and so does anything with a stash or a lock. The fixed furniture spots in the villages' houses and taverns (`engine/settlement.js`) were putting hearths and barrels in doorways; a test checks every template.

## v1.27 — everyone at the table holds a handheld

A player's phone, seated at the DM's table, is now a pocket console by default: the same shell as the Wanderer's (`ui/handheld.js`), with the map on its screen and the rest of the phone as the controller (`ui/tablehh.js`). Everything still goes to the DM as before: the same requests, the DM's app still rolls and decides, and nothing new crosses the table.
- **When it shows:** on a seated player's touch screen with no controller plugged in. It doesn't show on the TV, in card-only mode, or in the Lantern Yard. The DM's laptop keeps the desk. A player with a controller plugged in (or who turns it on) can use it on a laptop too.
- **The buttons:**
  - **D-pad:** a step per press, and holding it keeps walking (each step waits for the DM's app to move the hero). Up is away from the camera.
  - **A:** strikes the target with the first attack that reaches it. Out of a fight, A takes the stairs you're standing on, opens or shuts a door beside you, or puts a card away.
  - **B:** ends your turn in a fight. Otherwise it's back, or puts a card away.
  - **X:** spells, which then ask who to aim at and which slot, as card-only mode does.
  - **Y:** actions: Dash, Disengage, Dodge, Stand up, an attack of your choice, features, and Search.
  - **L / R:** the next target in a fight. Otherwise they turn the camera.
  - **Select:** the hero's sheet (the Hero tab) over everything, with notes, letters and the rest. B, or **🕹 Back to the handheld**, closes it.
  - **View:** the camera's next view.
  - **Start:** the menu.
- **Taps:** taps on the screen still work. Tap a foe to aim at it, and tap it again to strike. Tap your hero for A, or the ground to walk there. Doors and objects work as before.
- **On the screen:** the place and the round, whose turn it is, and the party's health. In a fight there's a bar with the order, your move left, the target and the buttons (under the screen on a phone held upright). The follow camera, seeing through walls, the Lantern light and the buzz on a hit work as in the Wanderer.
- **The classic screen:** the menu's **Handheld & camera → The classic screen** brings back the map with the panels on that phone. **🕹 Handheld** on the Hero tab brings the handheld back. This is kept per device, along with the shell, pixel screen, full screen and seeing through.
- **Fighting from the handheld** (play-tested at a table, a cleric against two zombies, with nothing but the buttons):
  - **The turn's action:** the DM's app leaves the count of attacks to the DM, so the handheld keeps it, as a player would. The fight bar says what's left ("1 strike left", "struck", "action spent"), and a second strike or a spell after a strike is refused on the phone with "B ends your turn".
    - Extra Attack counts: Fighters, Barbarians, Paladins, Rangers and Monks from level 5; Fighters three at 11 and four at 20.
    - Dash, Disengage and Dodge spend the action too.
  - **A** strikes with the reaching attack that does the most, not just the first in the list.
  - **Spells from the buttons alone:**
    - **X** lists them with what each will do ("cantrip · at Zombie", "heals", "an area").
    - **A** casts at the target, or an area aimed at its square, with a range check.
    - Healing and help go to a friend chosen on the screen (yourself first; out-of-reach friends greyed).
    - When there's more than one slot level to spend, the slot is chosen on the screen too.
    - No tap-only lists any more.
  - **Reactions:** when a foe walks out of the hero's reach, the handheld asks on the screen ("⚔ Zombie is getting away: your reaction?"): **A** strikes, **B** lets it go, with a buzz. (On the classic phone this was the top panel, which the handheld hid, so the question never reached the player.)
  - **Feedback:**
    - Your turn coming round gives a buzz and a tune, and clears last turn's "with the DM…".
    - A hit, a heal, a fight won and falling each have their tune.
    - The camera frames the hero and the target on a strike, a cast or an aim.
  - **A fix:** the handheld's menus kept scrolling themselves back to the highlighted row several times a second, so a finger couldn't scroll a long one. They now scroll only when the highlight moves.
- **📖 The pocket sheet** (Muse's `ui/pocketsheet.js`): **Select** opens the hero's sheet as five small pages on the handheld's screen, like an old handheld game's status screens.
  - **The pages:**
    - **Hero:** portrait, AC, HP, speed, conditions, the six abilities.
    - **Fighting:** attacks; spells by level with slot pips; features with uses left.
    - **Saves & skills.**
    - **Pack:** gear, what's worn, coins.
    - **Notes:** the DM's notes, Strahd's in red; letters, which open in full.
  - **The buttons:** L and R (or the ◀ ▶ arrows) turn the pages, the D-pad moves through the rows, A opens a spell's or a feature's text or a letter, and B goes back. It only reads.
  - **The classic sheet:** the menu's **The full sheet** is the old Hero tab over everything (for the voice workshop, the letters to act on and the rest).
  - **In the Wanderer:** it's **Your hero** in the menu (Select stays the pack there).
- **🎨 Shells and stickers** (Muse's `ui/shells.js`):
  - **Shells:** eight more: Ravenloft obsidian, Vistani painted, Amber Temple, Krezk whitewash, Moonlit frost, Svalich pine, Wedding of the Count, Bloodmoon. Thirteen in all, cycled from the Handheld & camera page.
  - **Stickers:** sixteen hand-drawn vinyl ones (a bat, a rose, a raven, a candle, a d20, a skull, a Vistani wheel, a sun, a moon, an amber shard, garlic, a holy symbol, a wolf, a coffin, a "Don't wake the Count" scroll, a little ghost). The same page's **Stickers…** opens the sticker book.
    - **Placing:** drag one onto your shell, move it, twist it, scale it, peel it back off. Twelve at most.
    - **Kept** per device, apart for portrait and landscape.
    - **Never in the way:** never over the screen, and never in the way of a press.
- **🎵 Chip tunes** (ChatGPT's `engine/chiptune.js` and `data/chiptune.js`, played by `playTune` in `audio/sound.js`): twenty original minor-key jingles for four voices (two pulse waves with their duty, a triangle bass, a noise drum).
  - **When they play:** switching on, your turn, a level gained, a fight won or lost, a quest taken or finished, a save state written or loaded, the menu's blips, a door, the stairs, a heal, a hit.
  - **Settings:** on the effects bus, so the player's sound settings hold. **Chip tunes: On/Off** on the Handheld & camera page.
- **💡 The coach** (ChatGPT's `engine/coach.js` and `data/coach.js`, shown by `ui/hhlife.js`): now and then, one short tip that fits the moment, as a line on the handheld's screen ("Your foe is out of reach. Move closer: the D-pad.").
  - **Wording:** for the handheld, a controller or the keys, whichever the player is holding.
  - **Repeats:** never the same tip twice. Tips stop once the player has shown they know the thing (a strike, a cast, an aim, ending a turn, the camera, the menu, the sheet, a door, the stairs).
  - **Settings:** any press or a tap puts a tip away. It's kept per device, and **Tips: On/Off** is on the Handheld & camera page.
  - **Where:** at the table and in the Wanderer. In tests it's muted unless asked (`preparePage(page, { coach:true })`).
- **Shared code:** the follow camera, seeing through and the felt hits moved into `ui/followcam.js`, shared by the Wanderer and the table. The handheld picks its *host* (the Wanderer or the table) each frame.
- **Tests:** a seated phone in the tests keeps the classic screen unless the test asks for the handheld (`preparePage(page, { handheld:true })`). `preparePage` now also waits for the start page to be drawn, so a test that sets up its own map can't have the start page come back over it.

## v1.26 — the workshop, and a place of their own

Codex's round 7 (#23 crafting, #24 holdings). Pictures: `docs/screens/workshop.jpg`, `docs/screens/holding.jpg`, `docs/screens/keep-props.jpg`.
- **🔨 The Workshop** (`src/ui/workshop.js`; Tokens tab → 🔨 Workshop, Ctrl+K "workshop", or 🔨 Commission on a smith's card). A builder like a shipyard's:
  - pick what to make (⚔ weapon, 🛡 armour, 🛡 shield, ✦ trinket, 🛞 wagon), then a part for each slot (frame, head, grip, material, finish, rune; or wheels, axle, team, cover, armour and fittings for a wagon)
  - the picture (a figure holding or wearing it in its metal, or the wagon itself, `src/render/workshop.js`), the numbers and the generated name change as you go; give it a name of its own
  - who makes it: a hero with the tools in their pack and proficiency (a tick the DM sets), at a forge or carpenter's bench on the map or at their holding; or a smith of the valley's folk, on commission (their forge, their iron, a 25% fee; they work 8 hours each new day). "DM's ruling" lets anything through.
  - the work: hours of it, each stretch a tool check; a miss loses the hours, a 1 ruins material that must be replaced. The party's stock and rune dust are kept here (`state.campaign.materials`), and the jobs (`.jobs`).
  - finished pieces go into the hero's pack with their own numbers: a crafted battleaxe attacks as itself, a +1 rune counts like any +1 weapon (`engine/gear.js`, `engine/hero.js`). Wagons join the party's wagons (`.transport`), and "Bring it here" puts one on the map.
  - smiths also sell pieces they've made this week, 🔨 in the trade window; crafted things sell back at half what went into them.
- **Coins** are paid the way people do (`src/engine/coins.js`): small coins first, the change in gold and silver, never turned into platinum.
- **🌙 Days off** (ChatGPT's #28, `src/engine/downtime.js`; `src/ui/downtime.js`, `src/game/downtime.js`; the 🌙 on a hero's card in the Tokens tab, 🌙 Days off here in the holding section, or Ctrl+K "days off"):
  - pick a hero, where they are (a village, a town, the party's holding, the road), the activity and the days
  - activities: recuperate, work for pay, train (a teacher among the folk), research, carouse, keep watch, craft
  - the window shows the cost and the check before anything happens; a real d20 can be entered
  - the result lands on the sheet: coins, a level of exhaustion gone, a tool or language learned, a villager made a friend, a watch kept at the holding (an extra defender in a raid), hours given to their work in the 🔨 Workshop
  - the days can pass for everyone
- **🏰 Hired hands** (ChatGPT's #29, `src/engine/hirelings.js`; the Crew list in the holding section, `src/game/holdings.js`):
  - hired from the folk on the map: a wage by role, a skill (labour, guard, craft, cook, scout), loyalty from their mood and the pay
  - wages come from the stores every day; the unpaid lose loyalty and may walk off
  - in a raid each hand faces it (morale, harder as his Gaze rises, easier behind a ward); those who stay defend, guards fully, the devoted twice
  - each week: loyalty grows if paid in full, comfortable and raids beaten off together; at 18 they're devoted ⭐, and a devoted spy turns
  - a spy among them may slip each day (likelier with a hero keeping watch, 🌙 Days off): the DM gets a 👁 card and the crew list marks them; dismiss them, or keep them and feed them lies
- **🛞 The wagon on the road** (ChatGPT's #30, `src/engine/wagons.js`; `src/game/wagons.js`, the Valley tab):
  - when the party sets out, 🛞 Take picks one of their wagons; the road's hours become the wagon's (the road, the weather, the load, the damage), with the reasons shown
  - on the road, the wagon's card has a button for each kind of trouble (the Bloom, the Mists, an ambush, a theft, a breakdown, a search, a storm): its fittings answer it (salt barrels, a spare wheel, a lockbox, a hidden compartment, ward-runes), with damage to the wagon and delays added to the journey
  - ⛺ Make camp says who sleeps in a bunk, and the smithy box mends the wagon overnight
- **🏰 Our place, on the players' phones** (Muse's #31, `src/ui/estate.js`): the DM sends it with 📤 Show the players in the holding section, or Ctrl+K "Show the players our place". Each player gets a 🏰 Our place section on their Your hero tab:
  - the holding's name, kind, beds, comfort and defence; what stands, and what's being built (with how far along)
  - the crew (⭐ for the devoted), the wagons and their fittings, the party's gold, and their own hero's Workshop jobs
  - never the spies, the raids, the watch, the DM's log or another hero's jobs: the summary copies only what a player may see
  - each player's own version goes to them alone (`deliver` in `src/game/outbox.js`); the TV gets the party's
- **🌙 A night's rest** (ChatGPT's #32, `src/engine/rest.js`; `src/ui/rest.js`, `src/game/rest.js`): 🌙 Long rest (the party panel, or Ctrl+K "A night's rest") asks where they sleep (their holding, an inn, a village, a camp, the road in the wagon, a dungeon) and who keeps watch, and shows the odds and the comfort first.
  - the holding's walls, a shrine's ward and a salt line make it safer; his Gaze and rain or snow in the open make it worse; nobody on watch means a surprise
  - the night: quiet, a noise, a scare, or a fight (which breaks the rest: nobody recovers); at Gaze 6 or more, someone dreams
  - poor shelter gives back full HP but only half the Hit Dice and no exhaustion; a fine room gives one hero Heroic Inspiration
  - ⛺ Make camp on the road uses it too (a camp, or the road in the wagon's bunks); "Just rest" keeps the old, no-questions long rest
- **🧊 Props as 3D models** (`src/data/prop-models.js`, `src/render/propmodels.js`; pictures: `docs/screens/props-3d.jpg`, `docs/screens/props-3d-village.jpg`): barrels, kegs, crates, chests (the lid still opens), tables, long tables, chairs, stools, beds and candelabra (KayKit Dungeon Remastered), and in the village and on the road gravestones, shrines, benches and dead trees (KayKit Halloween Bits) and fences, dry-stone walls, carts, sacks, woodpiles and boulders (KayKit Medieval Hexagon), and below ground coffins (the lid slides aside), bones and pillars (`docs/screens/props-3d-crypt.jpg`). **The woods** are models too: every pine and dead tree round an outdoor map and on past its edge, drawn as one instanced mesh each, the pines recoloured fir green and white-topped in snow (`docs/screens/woods-3d.jpg`; low quality keeps the drawn trees), all by Kay Lousberg, CC0, served beside the app from `public/assets/props/` and loaded the first time a prop needs one; the floors redraw when they arrive. Scaled to the app's own heights, so standing on a table or a barrel still lines up. The offline file, a failed load or the switch (Table tab → 3D models) keep the drawn props. Sources and licences: `docs/assets.md`.
- **🎨 The Look panel and 📸 photo mode** (Muse's #34, `src/ui/look.js`): the 🎨 button in the top bar (or Ctrl+K "Look"), on every device, and in the TV's own corner:
  - quality low / medium / high / **ultra** (`src/render/gfx.js`, `post.js`, `minis.js`: up to eight torches cast shadows, with sharper shadow maps, at the device's full resolution), style classic / painted, omens, sound, and 📱 Phone / 💻 Laptop / 📺 TV presets
  - an fps watcher that offers, never forces, a step down when a screen struggles, or ultra to a big screen that keeps up
  - 📸 photo mode: everything but the view hidden, a PNG of it (`capture()` in `src/render/post.js` renders a frame and reads it at once, so it's never blank) with an optional frame and caption, and for the DM 📜 Send to the table: the TV and the players' phones show it (`showHandoutHere` in `src/ui/screen.js`)
- **The table screen never traps anyone:** tap it and ⛶, 🔊, 🎨 and ✕ Leave show; Leave goes back to the app (Continue is there).
- **🪨 Real stone, wood and earth** (ChatGPT's #33, `src/engine/texgen.js`; `src/render/textures.js`): floors, walls, the rock round a dungeon and the outdoor cobbles and dirt now have physically based materials generated in code (an albedo the theme tints, a normal map, roughness and ambient occlusion), tiling seamlessly: flagstones, cobbles, planks, cave rock, earth, mud, brick, castle ashlar, plaster, snow and an ossuary's bone wall. Medium quality and above; phones on low keep the painted look, as do the fleshy and hedge walls with no twin. Before and after: `docs/screens/pbr-before-after.jpg`.
- **✉ The Count's letters** (Muse's #25, `src/ui/letters.js`; the ✉ button by the help button, or Ctrl+K "letter"): the DM writes a letter (six openings in his voice to start from, or anything), seals it with his crest, plain wax or none, and sends it through the Curtain. It arrives on the players' phones and the TV as parchment with a seal to break, and stays in each player's 📜 Letters list. A letter to one hero goes to that player alone (`src/game/outbox.js` `deliver`, through `sendToSeat`); the DM keeps copies in `state.campaign.letters`.
- **🏰 A place of their own** (Build tab → 🏰 A place of their own; `src/ui/holdings.js`, `src/game/holdings.js`):
  - found a camp, house or outpost around the party (its bounds are the gold line); pick a piece and tap the map: green where it can go, red and why where it can't; R turns it
  - walls and gates on the edge, shelter and grounds inside, workshops inside a finished cottage, hall or bunkhouse; drawn with the Camp & keep props (a woodpile marks work under way, debris what a raid broke)
  - days of work: the party (when there) and hired folk (1 gp a day from the stores; one of them may be the Count's eyes); building costs come from the stores (timber, stone, salt, gold). The work goes on by itself as days pass, with the week's income and upkeep.
  - what it gives: defence, a ward, beds, storage, comfort, workshops (for the Workshop); grow it into the next kind once it has what that needs (a camp into an outpost, a fort into a keep)
  - the Count notices a rich, lightly held place: a raid by one of his court waits for the DM, met by the defenders there or not; damage, loot and the raider's fate go into the court's memory. 🔧 repairs.
  - state: `state.campaign.holdings` (never sent to players; they see what's built on the map).

---

## v1.25 — monsters that think; the folk's trade and troubles

Codex's round 6 (#22 tactics, #21 trade and troubles). Picture: `docs/screens/trade.jpg`.
- **A monster's turn on its own** (⚡ Auto, `autoTurn` in `src/game/combat.js`) now thinks first (`src/engine/tactics.js` `planTurn`), and the DM sees why ("🧠 Young Black Dragon: its save action catches 3 foes and no ally"):
  - a ready breath weapon aimed where it catches the most heroes and none of its friends
  - focus on the wounded, the concentrating and the easy to hit
  - the court's servants keep away from the hero who deals what they've learned to fear
  - cowards run when badly hurt; archers step back from a blade; it Dodges rather than walk into free strikes
  - the Count's wolves drag a fallen hero away
  - It acts through the app's own moves and attacks (opportunity attacks and all), and falls back to the old close-in-and-swing if a plan can't be carried out.
- **Legendary Resistance** is spent on a failed save against a spell when it matters: a hold, or a heavy blow (`resistWorthIt`).
- **🛒 Trade.** Tap the smith, the peddler or the priest; the DM's card has 🛒 Trade.
  - The window (`src/ui/trade.js`) shows the day's goods at the catalogue's price, dearer as his Gaze rises. Pick the hero who's buying, 🗣 Haggle (their Persuasion against the seller), then Buy; or sell from their pack at half price.
  - Coins and pack change on the hero's sheet and go back to the player. What's sold stays sold that day (`state.campaign.stock`).
- **❗ Troubles.** Folk ask for help (`src/game/trade.js`): a lost child, a captive, a farm raided by one of the Count's court (from the court's own raid news), someone gone missing (who may be one of his eyes, and comes back asking questions).
  - A ❗ hangs over the asker, on every screen.
  - Tapping them puts the trouble on the card for the outbox. The DM's card says what it leads to and the reward, with ✓ Put right / ✗ Failed / Left alone.
  - Settling moves the asker's mood and names the reward; a raid left unanswered makes its court member bolder.
  - Troubles live in the campaign (`state.campaign.troubles`), never sent to players.

## v1.24 — day and night in the valley

Picture: `docs/screens/hours.jpg` (dawn, midday, dusk, midnight).
- **The light follows the valley's clock outdoors** (`src/engine/daylight.js`, applied in `main.js`):
  - a pale grey day under the clouds; amber-and-rose dawns and dusks; a moonlit blue night
  - the light's colour and strength change, and the sun crosses the sky low from east to west, so the shadows turn
  - Under a roof and underground, nothing changes.
  - **Lighting pass**: midday now reads as day (an overcast one) and midnight as moonlight you can play in, where both used to be near dark. `daylight.js` gives `day`, `sunK` (the sun or moon's own strength) and `fill` (the sky's fill, lifted at night).
  - **Sun and moon shadows** at High and Ultra (`sunShadow` in `main.js`): the light follows where you're looking, so trees, houses and minis throw shadows that turn with the hour and stretch at dusk.
  - **Fire reaches further** (`render/ambience.js`): hearths, torches and lanterns light more of the room, and phones (Low) get two of them where they had none.
  - **The DM's room colours are an outline** (`render/floors.js`): a sanctuary or a trap room is tinted along its edge, so the floor keeps its own colour. The selected room still fills.
- **🌬 The wind** (`render/wind.js`): the woods, the grass and the crops sway as hard as the day's weather blows (the weather engine's wind: still, a breeze, a brisk wind, a gale; or the DM's own words: "a howling gale", "still and grey"). The whole wood leans one way and gusts travel across the map. It's a few lines in the vertex shader, shared by every tree, so it costs nothing, phones included. Players' devices are sent the wind with the weather.
- **🌲 The woods aren't all pines** (`WOODS_MIX` in `render/floors.js`, `instancedLoose` in `render/propmodels.js`; models from ChatGPT's terrain pack, `public/assets/terrain`): among the pines stand black firs and windworn firs, crooked oaks, stands of birch, brambles, a stump or a fallen log, and once in a long while a witch tree; the tall ones go on into the woods past the map's edge. Each kind is one instanced draw call (its parts' colours baked into the vertices, tinted darker to sit with the pines), and they sway too. Only the look: those squares were already woods. Medium quality and up; a square keeps its pine until the model has come.
- **🌉 River bridges** (`engine/bridges.js`, drawn in `render/floors.js`; the timber bridge from ChatGPT's road kit, `public/assets/roads`): where a road crosses a river, one timber bridge with posts and rails stands over the water, in place of the flat squares of planks, and the river runs on under it. The planks are still there underneath as far as the rules go (walk over). The river now meets the road only where it runs straight for three squares either side (`engine/overland.js`), so it is always a clean crossing and never a boardwalk down the river. Each river road has its own kind of bridge (`bridge:` in `data/barovia-map.js`; the floor's `f.bridge`): a mossy **stone** bridge on the Old Svalich Road, a **footbridge** on the Tser Pool path, a sagging **boardwalk** on the river path to Berez and a **rope bridge** on the tarn path; a road that says nothing gets timber, a path a footbridge, a trail a rope bridge. The DM's note for the stretch names it. The rest of the road kit is whole 8-by-8 squares of land with the road on them, which doesn't fit roads that wind square by square.
- **🚪 Town gates** (`towngate`, `stonegate` and `postern` in `data/props.js`, drawn in `render/props.js`): a gatehouse stands in each gap of a town's wall, the street running under it and its doors swung open into the town. A palisade town (the generated kind, and the gate you arrive at on the road) gets timber towers with a roofed walk and a lantern; a walled village (Krezk) gets stone piers, an arch and battlements; hand-built Vallaki's three one-square gates get tall gate posts with a lantern on the town's side. All three are walked through, and are in the Build palette under Barovia. Drawn in code, so they are there offline and on phones too (the road kit's own gates are a pair of posts and a beam: these are better). Maps made before this keep their plain gaps.
- **🏚 Dead villages** (`engine/decay.js` over ChatGPT's planner `engine/barovia-dead-villages.js`; `game/decay.js`; drawn in `render/props.js`; Maps tab → The state of this place): the DM says how far a place has fallen: **Lived-in**, **Abandoned** or **Taken by the Moss**, and how much of it (some, most or all of the houses). The planner rolls once for each house from the map's seed, so going from some to most keeps the same empty houses and adds more. An abandoned house is grey, its door and windows boarded, its windows dark at night, a hole through the roof and the chimney fallen in; a moss-taken one is that and overgrown, pads of moss heaped on the roof, up the walls and over the ground at their foot, with pale spires, all faintly alight. The DM gets the planner's line for each ("There is no chimney smoke."); the players are sent each house's state and nothing else. Only the look: doors, walls and insides are as they were. Each house carries its state (`b.decay`), so it saves with the map. The pack's own house models (`public/assets/dead-villages`) aren't used: the houses here are drawn, so the decay is drawn on them, offline and on phones too.
- **🌲 The ground pass** (`engine/terrain-dress.js`, drawn in `render/floors.js`; the rest of ChatGPT's terrain pack, `public/assets/terrain`): on outdoor maps the treeline beside the open ground is dressed by what is near it. By water, cattail reeds and sodden hummocks (in a marsh they stand in the open water, off the bank); by a graveyard, old graves, a ring of sentry stones, a ruined arch, an empty gallows; under a rise, loose scree and a shale cliff; by the fields, a tumbled field wall and a leaning split-rail fence; now and then beside a road, a lost milestone, a wayside shrine or a cold watchfire (two at most); and drifts where snow lies. Only on woods squares, never near an exit, a building, a prop or a Road Watch, so it changes nothing but the look: the trees step back to make a glade for each piece. Seeded by the map, so every device dresses it alike; the players see a piece once they have seen a square of it. Medium quality and up.
- **🌿 The Bloom in the woods** (`engine/bloom-woods.js`, `game/bloom.js`, drawn in `render/floors.js`; Maps tab → The Bloom in the woods): the woods now have broadleaves too (the wilds pack's copper beeches and marsh willows, `terrain/barovian-wilds`, in their own painted colours). How far the Bloom has got into a map's trees is the floor's `f.bloom`, 0 to 1: the DM sets it (**Untouched**, **Creeping**, **Rampant**), a road laid while the Bloom is loose starts with some (more the harder the Count looks), and a place given to the Moss (🏚 above) has it too. Where it is, some of the firs are Hunger-taken, the beeches and willows are their bloomed twins, moss spires stand among the trees and Hunger Moss lies at their feet, in the woods on the map and the woods beyond its edge. The same trees turn at every device, and only more of them as it grows. Only the look; the players see it.
- **🍎 Orchards** (`engine/orchard.js`, drawn in `render/floors.js`): a field can be an orchard (crop **Apple trees**, in the Build tab's field list too). Villages plant one now and then among their fields, and an open-country field beside a road can be one. It stands in grass, with no scarecrow. Its apple trees (the wilds pack's orchard apple) stand where four squares meet, two squares apart and every other row set over by one, so heroes walk between them; the squares stay open ground. Where the Bloom is in the trees (🌿 above) some of the apples are its bloomed twin, and when the Count looks hard enough for the fields to blight, some of the trees stand dead.
- **🕯 Roadside horrors** (`engine/horror-roads.js` over ChatGPT's set pieces `render/barovia-horror-*.js`, models in `public/assets/horror`; `game/horror.js`; Maps tab → Beside the road): about a third of a journey's stretches, more as his Gaze grows, have a scene staged in a clearing beside the road, picked for that road's country: an inn with one warm window, a toll with no keeper, three empty nooses, a chapel ringing under the water, a cottage that breathes (the Bloom's only once it is loose). Never on the road or in a clearing the party walks; the trees are cleared where it stands. The DM sees it from the start, labelled, with its three beats to read (what they see coming, what they find, what is different when they come back) and a line only the DM knows; **👁 Show the table** puts it on the players' map (its pieces, never its words), **🙈 Hide it** takes it off. Its little lights and sways come from the pack's own stagecraft. Only the look and the words: no encounter, no rolls. Needs the models (the hosted site).
- **🏔 The valley in 3D** (Muse, PR #87; `render/atlas.js`): a 🗺 3D button on the Valley tab swaps the map for the valley's relief model, the sixteen places standing on it, the roads draped over the hills (the party's route lit), the party's lantern and the castle's red glow. Drag to turn it, tap a place to select it as on the map. Only a view; it needs the models beside the app, so the offline file and models-off devices keep the flat map, and if the models haven't come after 20 seconds it says so and offers the map back.
- **💀 Death clip** (Muse, PR #88; `render/forge/clips.js`, `render/minis.js`): a forged figure that dies plays the animation pack's real fall and stays down, instead of the quick topple (still there offline).
- **🕳 Refuge entrances as models** (Muse, PR #89; `data/hidden-refuges.js`, `engine/hidden-refuges.js`): a found refuge's way in is drawn with the hidden-sites pack: the road hatch, the inn cellar, the hollow oak, the moss curtain, a 3×3 or 4×4 patch beside the spot. Where there is no clear patch the spot keeps the small one-square entrance as before (so every kind can still be hidden wherever it could), the tall oak and curtain never stand on a road, and the hatch and cellar are walked over.
- **🌫 Ground mist** (`render/groundfog.js`, over ChatGPT's Living Valley II in `render/barovia-living-*.js`): on fog days, and at a still dawn, banks of mist lie over an outdoor map and roll slowly; heroes and trees stand up out of them. It thickens and lifts with the weather over a few seconds, takes the hour's colour, and is only the look (sight in fog is the weather engine's).
- **🌨 The Living Valley** (`render/living.js`, `engine/hunger-moss.js`, the rest of ChatGPT's Living Valley II): three more things on outdoor maps, only the look.
  - **Snow on the wind:** falling snow blows downwind, the way the woods lean, and drives harder the harder it blows. A blizzard is thicker. The flakes move on the graphics card now, not one by one each frame.
  - **Blackwater:** rivers, ponds, lakes, fords and flooded rooms are one dark sheet that ripples with the wind and catches the sun and moon on the ripples. The water in a dungeon barely stirs. It darkens towards blood when his Gaze is 7 or more. Medium quality and above; Low keeps the still water.
  - **Hunger Moss on the open ground:** where the Bloom is in the woods (🌿 above), its moss creeps out of the treeline over the grass: low dark pads with glowing buds that pulse. A few trees at the woods' edge start it, picked the same at every device, and more of them as it grows. It never lies on a road, a door, the stairs, water, a bridge, a building, a prop, a field's rows or a rise. When the DM turns the Bloom up, the new moss grows out over a few seconds. The players see it only where they have explored.
- **The sky** (`render/omens.js`) takes the hour's colours, with a warm band at dusk.
- **Windows** are dark glass by day and candlelit after dark (`render/props.js windowGlow`).
- **The Mists creep closer and thicker at night.**
- **The folk go home at dusk** and come out at dawn (game/folk.js notices the change).
- **The DM sets the hour:** the Valley tab's 🌅 Dawn · ☀ Midday · 🌇 Dusk · 🌙 Midnight · +1 hour, or the palette ("Time: Dusk").
  - Always forward, so a new day comes round properly, and the Count's court moves with it.
- **Players' screens get the hour** (`state.hour`, engine/redact.js), so their sky and light match the DM's; nothing else of the campaign.

## v1.23 — Wick, the ghost who shows the DM what's next

Muse's guide (#20, `src/ui/ghost.js`). Pictures: `docs/screens/wick-start.jpg`, `docs/screens/wick-dm.jpg`.
- A little ghost with a candle floats beside whatever the DM most likely wants to press next, with one line:
  - take the Count's seat; Session Zero, or Continue
  - tonight's session, read the Hook
  - open the table, show the players the code, seat whoever joined
  - send what's in the outbox, approve a player's request ✓📤
  - creatures in sight: start a fight; a monster's turn: its actions, or Next turn
  - the fight's won: rest, or the Gaze tab
  - on the road, travel on; a road planned, set out
  - and when it's quiet: the notebook, or Ctrl+K for anything
  - If the button's in a tab that isn't open, he points at the tab first.
- Tap him: **Got it** (that step won't come back) or **Show me** (opens the tab, scrolls to it, makes it glow).
- **🕯 Wick** in the help window turns him on and off; Ctrl+K "What next?" brings him back for one step.
- Players get four steps of their own: tap your hero; the glowing tiles; your turn; your request is with the DM. None in Card only.
- He keeps quiet in the first-night tour, over any window but the start screen, and on the TV. On a phone he sits in a corner. He respects reduced motion.
- Claude's follow-ups: he finds a spot that covers none of the DM's other buttons (he sat over the panel's other tabs, and the player's door); "Open the Table tab", not "Open Table".

## v1.22 — the folk of Barovia, and the Count's eyes among them

Codex's folk engine (#19, `src/engine/folk.js`, `src/data/folk.js`) and Claude's figures (`src/render/folk.js`), joined in `src/game/folk.js`. Pictures: `docs/screens/folk-roles.jpg`, `docs/screens/folk-village.jpg`.
- **Who lives here.**
  - A Valley place's map, a village-themed floor or the open road fills with people the first time the party comes: farmers, the smith, children, elders, the watch, the priest and beggars in villages and towns; peddlers, pilgrims and lost children on the road; the travelling Reedwheel folk and their dogs at camp.
  - Fewer as his Gaze rises, fewer at night, and the faces turn wary, then afraid.
  - Dungeons and cellars stay empty.
- **Their day.** A step a second on the DM's browser: from home to the well, the market and the church door; home at dusk; running for their doors when a fight starts (a step a turn). At dawn and dusk, those still out keep their place.
  - The players' screens get the moves as a small message, and only where the party has been (`receiveFolk`).
- **The figures.** A hand-painted figure for each role, with its tell: the farmer's pitchfork, the watchman's helm and spear, the priest's holy symbol, the peddler's pack, the beggar's bowl, the dog.
  - They walk from square to square, turn to face the way they go, and look paler when afraid. An adult stands as tall as a hero's mini.
- **Talking to them.** Tap one.
  - The DM hears what they say, and often a rumour about the Count's court: where one of them haunts, recent news, a hint at a weakness (sometimes wrong, more often as his Gaze rises). It goes to the outbox to send on, like any card.
  - A card for the DM's eyes says whether the rumour is true.
  - A player who taps one asks the DM, who hears what they'd say.
- **The Count's eyes.** With his Gaze at 1, one in twenty is a spy; at 5, one in five. Each reports to a living member of his court, a hunter by preference.
  - The DM sees a faint red glint over each one, and the card says whom they serve.
  - When one sees the party arrive, start a fight, cast a spell or kill, word goes to its master (a card: "👁 The Count's eyes saw that"). The master learns where the party is, who they are and, from a kill or a spell, how they fight. It starts hunting, and on the next road out it's more likely to be waiting (`pickAmbushers`).
  - A spy's rumour lies, and steers the party towards its master's haunt.
  - A killing seen by ordinary folk becomes a rumour in the valley.
- **Players never see who spies, or what anyone has seen** (`engine/redact.js`).
- Claude's follow-ups to the engine: darker surnames for the valley; rumours name places as the valley does ("Vallaki", not "vallaki").

## v1.21 — conditions that matter, holds that end, the DM's notebook

Codex's round 4 (#14 conditions, #15 condition timing, #16 Barovian defences) and Muse's notebook (#17). Pictures: `docs/screens/notebook.jpg`, `docs/screens/palette.jpg`.
- **What conditions do** (`src/engine/conditions.js`, the 2024 rules), on every attack and save:
  - Invisible attackers and targets, unconscious, petrified, restrained, blinded, prone near and far, frightened.
  - A paralysed or unconscious creature hit from 5 ft. takes a **critical**. It used to be hit automatically; now it has to be hit first.
  - Paralysed, stunned, petrified and unconscious creatures **fail Strength and Dexterity saves** outright; restrained ones save Dexterity at disadvantage. Every save path uses `rules.js saveRoll`.
  - **Exhaustion** (😩 in the condition menu, a level each time; tap the chip for one less): −2 on every d20 test and 5 ft. less speed a level, the sixth kills, a long rest takes one away (`combat.js exhaust`).
  - Petrified gives resistance to all damage.
  - New in the menu: unconscious, invisible, petrified, deafened.
  - Stunned and incapacitated creatures can move again, as in the 2024 rules; grappled, restrained, paralysed, petrified and unconscious ones can't.
- **How holds end** (`src/data/spell-effects.js`, and the creatures' actions in `monster-play.js`):
  - **Hold Person / Hold Monster:** the save again at the end of each of the target's turns, on a card: "shakes off paralyzed".
  - **Charm Person / Charm Monster / Animal Friendship:** end when the caster's side hurts the target.
  - **Invisibility:** ends when the invisible creature attacks, casts or deals damage. Casting Invisibility now actually makes the target invisible (attacks against them at disadvantage, theirs at advantage).
  - **Color Spray, Sunbeam, a Thunderclap, a Horrific Visage:** last "until the end of your next turn", tied to the right creature's turn.
  - Grabs and swallows a creature's action can't resolve on its own say so on the card: the DM's call.
  - `rules.js`: `timingFor`, `condPhase` (start and end of a turn), `endOn`.
- **The Barovian creatures' defences** (`src/data/bestiary-barovia.js`, `bestiary.js`):
  - 26 are linked to their SRD stat blocks (`srd:`), so the Barovian skeleton is immune to poison.
  - 10 homebrew ones have their own (`def:`).
  - The DM's rulings for the rest (the note at the top of `bestiary-barovia.js`; `tests/homebrew-defenses.test.js`):
    - Swarms resist blades and shrug off grabs.
    - The undead don't feel poison or tire; ghouls can't be charmed.
    - Vampire kin (Night Spawn, the Dinner Guest) resist necrotic.
    - The Mist Thing lets blades, cold and grabs pass through.
    - The Scarecrow Watcher burns.
    - Saint Andral stands like a lich, but not immune to necrotic: his duality answers it.
    - The Seep can't be poisoned, and its minds can't be charmed or frightened.
    - The Bloom burns.
    - Folk and wolves are only folk and wolves.
- **📓 The DM's notebook** (Muse, `src/ui/notebook.js`). A slide-out drawer on the DM's screen only:
  - Open it with the 📓 button, or **N** outside a fight (in a fight N is still next turn).
  - Notes are tagged 👤 NPC, 💰 Loot, 🪝 Hook, ⚔ Fight, 📍 Place, ❗ To do, by tapping or typing `#npc`; filter, search, pin, tick off; delete with undo.
  - **📋 Tonight's notes** gives this session's notes grouped by tag, for a recap.
  - Notes are saved with the campaign (`state.campaign.notebook`) and never sent to players.
  - Claude's follow-ups: the N that opens it no longer lands in the note box; a more solid drawer.
- **🔎 The command palette** (Muse, `src/ui/palette.js`):
  - **Ctrl+K** (⌘K), or **/**, opens it; on a phone, the 🔎 button.
  - Type a few letters ("lng rst") and Enter: any command (tabs, start a fight, next turn, rests, send the outbox), place a creature at the selected square, open a spell, item or feat in Look it up, switch maps, select and frame a hero.
  - Players get their own short list: their attacks, spells and features, Look it up, Ping, Card only.
  - **?** shows every keyboard shortcut.
  - Other modules add commands with `registerCommands([...])`.
  - Claude's follow-ups:
    - The notebook and "Exhaustion: one more level" are in it.
    - It ranks matches in a command's name above its description, so "gh" finds the ghouls, not a Berserker Axe.
    - Creatures say whether they're the SRD's or Barovia's.

## v1.20 — the rules bite: defences, breath weapons, the pack

Codex's three rules-engine PRs (#11, #12, #13) are merged and wired in. Pictures: `docs/screens/breath-weapon.jpg`, `docs/screens/pack-dm.jpg`.
- **Resistances, immunities and vulnerabilities** (`src/engine/defenses.js`, read from each SRD creature's stat block).
  - Every hit, spell, breath, trap and area applies them: a skeleton takes nothing from poison and double from a hammer.
  - The card says why: "is resistant to fire: 18 → 9".
  - Rage now goes through the same path.
  - A creature immune to a condition doesn't take it ("immune to poisoned" on the card). The DM can still add one by hand, with a warning.
  - `rules.js`: `defencesOf(t)` (its kind's, its own `t.def`, Rage), `defend()`, `immuneTo()`.
- **Breath weapons and other save actions** (`src/data/monster-play.js`) for 75 SRD creatures.
  - They appear on the DM's action bar as 🐉 buttons. Aim them like a spell: a cone or a line, with the save, the DC, half on a success, and any condition.
  - **Recharge 5–6:** once used it shows *spent*, and a d6 at the start of the creature's turn brings it back (logged for the DM only). A new fight starts with every breath ready.
  - The stat block's own words are in the button's tip, for the parts the app leaves to the DM.
  - Legendary Action and Legendary Resistance counts for 30 and 32 more creatures.
  - Creatures already on a map in an old save get their actions when it loads.
- **The pack** (🎒, `src/ui/pack.js`; Codex's `src/engine/inventory.js`; `src/engine/gear.js`).
  - Every hero sheet has a pack: on the player's hero tab, and under each character in the DM's Tokens tab.
  - **Wear, wield, attune** (three at most; a shield and a two-handed weapon can't go together), one more, one fewer, add anything by name (the box suggests every item in the rules, and +1/+2/+3 armour and weapons).
  - Coins, weight against Strength × 15, what it's all worth.
  - **Magic that's a number counts on the token:** +N armour, weapons and shields, a Cloak or Ring of Protection (attuned), Bracers of Archery, spell DC and attack items. Worn items it can't put a number on are listed for the DM to rule on.
  - An old sheet gets its pack from its armour, shield and weapons the first time it's opened. The creator's armour and weapon menus still work and update the pack (keeping a +1 longsword as "Longsword").
  - The DM's changes go back to the player's copy; a player's go to the DM, like any edited sheet.
- **Fix:** a Large or bigger creature's cone or line now starts at the edge of its space; it was a square short.

## v1.19 — polish for every session

- **Muse's two features are in.**
  - **Saves in IndexedDB** (PR #9): the autosave keeps its portraits and handouts, with no 5 MB ceiling. An old save moves across once, and if IndexedDB fails it falls back to the old storage.
  - **A first-night walkthrough** (PR #10, driver.js): a player's first seating shows a short tour (your hero, strike, tap a target, moving, Card only, Look it up), once per device. The help modal's **🧭 Show me around** gives the DM a tour of the Night, Table, Beasts and Story tabs.
  - Claude's follow-ups:
    - The tour now starts when the player is seated, whichever of the table's messages comes last.
    - It no longer looks for a hero before the map has arrived (that was a crash after a reload).
    - Its "tap a target" step says the DM tells you how it went.
- **At the table, under the Curtain:**
  - A player who acts sees **⏳ With the DM…** until a result or a no comes back, so a quiet screen never looks like a lost tap.
  - The DM's request card has **✓📤 & show**: approve, roll, and send the result in one tap.
  - Only the latest turn banner waits in the outbox; whose turn it is doesn't pile up.
- **Fixes:**
  - The DM's top bar counts who has joined as they join and leave (it said "0 joined" until something else redrew it).
  - On a phone, the initiative list steps aside while a player aims, so the "tap the target" bar no longer sits on it.
  - The tip beside the finger (reach, cost, out of range) flips to the left near the screen's edge instead of being cut off.
- **Codex has the rules-engine tasks** (`docs/codex/rules-engine.md`): damage defenses, monster actions such as breath weapons, and inventory.

## v1.18 — the Curtain: players see only what the DM sends

Nothing pops up on a player's phone or on the TV unless the DM sends it (`src/game/outbox.js`). Pictures: `docs/screens/curtain-*.jpg`.
- **The outbox.** Every card the app would have shown the players (a roll, a death, a trap found, the Mists turning someone round, a servant of the court falling), every turn banner, and every whisper of the Count waits in **📤** at the top of the DM's screen. A held card also says so on the DM's own copy, with a **📤 Send** button on it.
  - From the outbox: **Send** it as it is, **✎ Edit** the title and text first (say less than the app would), **✕ Drop** it, or **Send all**.
  - What was sent is what the players' log shows.
- **Table tab → What the players see.**
  - For each kind (Rolls, Turns, The world, Whispers): ✋ I send (the default), ⚡ Auto (straight out, as before), or 🙈 Never (the DM's screen only).
  - And for what their screens work out for themselves: **His Gaze** (their top bar shows it, or not), **Omens** (ravens, eyes and the withering land on their maps, or the DM's only), **The log** (all of it, or only what was sent). All three start hidden.
  - The settings are kept in the campaign, so they travel with the save.
- What the DM does on purpose for the table still goes at once: **Reveal** on a table roll, read-alouds and introductions on the TV, notes passed, the questions of "Ask the table", **👁 Let him be seen**.
- Strahd showing himself on his own (Gaze 4+) now happens on the DM's screen only. The players see him when the DM lets them.
- The map itself is unchanged: players see what their heroes can see.

## v1.17 — the Count's Court, his face, and the Mists

Pictures: `docs/screens/court-panel.jpg`, `strahd-glimpsed.jpg`, `mists-wall.jpg`.
- **The Count's Court: a nemesis system** (`src/engine/nemesis.js` for the rules, `src/game/court.js` for the table, `src/data/court.js` for the names, kinds, strengths, weaknesses and lines).
  - Strahd keeps a court of named servants: three hunters, two captains, a warlord, and at Gaze 7+ one of his Chosen.
  - Each is built on a real creature (a werewolf, vampire spawn, a ghoul, a hag, a revenant, a brigand, a wight, a mist thing) with followers of its kind. Rank makes it tougher (HP, AC, to hit, damage, more followers).
  - **Strengths** play at the table: Thick hide, Brutal, Pack-master, Relentless (stays up at 1 HP once a fight), His favour (heals 5 a turn). Ambusher, Cunning and Mist-walker are for the DM.
  - **A weakness:** fire or radiant doubles that damage; silver, holy water, vanity, a true name or running water are for the DM.
  - **Memory:** it remembers who hurt it and where, and says so.
    - When it falls, the mist takes the body, and on a later day it **comes back**, scarred and resisting what killed it, hunting the one who did it.
    - Only a death by its weakness, or the third death, keeps it down.
    - Surviving the party (it got away, or a hero fell) makes it stronger, and it rises in rank.
  - **The court moves on its own** each new day in the valley (or on the DM's ☾ button). They hunt the party, raid villages (news the taverns hear), fight each other for his favour (one wins, one is never seen again), and new names rise to fill the gaps.
  - **In the world:** those hunting the party wait on the next journey's road as an ambush (a violet rune the DM springs). A place one haunts has its mark on the map when the party enters it.
  - **The Gaze tab → The Count's Court:** every servant with its rank, kind, haunt, strengths, weakness, scars, grudge and last deeds. Buttons bring it to the map (in the party's sight, five to eight squares off), introduce it on the TV with what it says to them now, or set it hunting. The court's news is marked 🗣 when the taverns know it and 🤫 when only the DM does.
- **Strahd, glimpsed.** A tall cloaked figure with a pale face and red eyes stands at the edge of the trees (or of the light underground) for a few seconds, and is gone if the camera comes close.
  - **👁 Let him be seen** (Gaze tab) shows him on every screen.
  - From Gaze 4 he also shows himself now and then, on his own.
- **The Mists.**
  - Deep mist is heavily obscured: you can see into the edge of a bank, not into it or through it, so it hides what waits there.
  - The **Mist Wall** stands across the far side of the place where the road ends at the valley's edge. Walk into it and it turns you round: you come out where you went in, with a Constitution save (DC 20) against exhaustion.
  - Banks of it lie across the road from the Mists to the Gates.
  - The DM can lay or clear it with the new **🌫 Mist** brush in the Build tab.
  - Floor data: `mists` and `mistWall`; layouts can list both.

## v1.16 — the valley answers his Gaze

On the outdoor maps of Barovia the land itself shows how closely Strahd is watching (`src/render/omens.js`). Every screen (the DM's, the TV, a player's phone) works it out from the Gaze, so nothing new is sent. Pictures: `docs/screens/omens-*.jpg`.
- **Always:** the valley's walls. Two rings of jagged mountains stand black against a faint, bruised glow on the horizon, under a dark sky, and the Mists stand in slow banks beyond the woods, thicker as the Gaze rises.
- **Gaze 2+, "A Raven Lingers":** ravens circle over the party, one more a level. Now and then one drops low.
- **Gaze 3+, "The Wolves Know Your Scent":** pairs of eyes open in the treeline, blink, and are gone; two more pairs a level. They're amber, and red from Gaze 8.
- **Gaze 5+, "The Land Rearranges":** the land withers.
  - More of the trees die, on the map and past its edge.
  - The grass and the earth go grey.
  - From Gaze 7 the fields blight, square by square.
  - The outdoor maps redraw when it changes.
- **Gaze 9+:** the horizon goes red behind the clouds, and the Mists close in.
- A device can turn the moving omens (ravens and eyes) off: Table tab → Graphics & sound → Omens.

## v1.15 — water, chasms, weather and hills

More to the places the party explores. Pictures: `docs/screens/places-*.jpg`.
- **Rooms with something of their own** (`src/engine/features.js`), rolled by the floor's theme. There's at most one a room, never in a stair room, and nothing that could be walked to is ever cut off.
  - **Flooded**: black water to the knee across most of the floor; difficult terrain.
  - **A chasm**: a crack across the room, one or two squares wide, with a rope bridge over it. It's the only way across, you can see over it, and the DM's notes carry the fall.
  - **A ceiling fall**: rock come down against a wall, with rubble spilling out.
  - **Pillared**: two rows of pillars down a big hall, giving cover.
  - Each adds a line to the room's read-aloud and the DM's notes. Furniture keeps out of the water and off the bridge.
  - Floor data: `shallow` (walkable water, also in `rough`), `chasm` (a drop, kept solid), `span` (the bridge).
- **Brooks and fords.** About a third of the road stretches that have no river get a winding brook, which the road wades at a ford: knee-deep, difficult, with nothing standing in it. The DM's notes for the stretch say so. Layouts can list `shallow` squares too.
- **The valley's weather** (`engine/weather.js` and `src/data/weather.js`, by ChatGPT; `game/weather.js`): the sky is the valley's own and runs with its clock. It's worked out from the valley's seed, the day, the hour and his Gaze, so the DM, the players and the TV see the same sky.
  - Spells of weather last a few days, the seasons turn (day 1 is early autumn), morning fog lifts by noon, snow lies and melts, and the ground stays wet after rain.
  - At Gaze 6 and up, fair days give way to fog and the light dims. From Gaze 4 the weather line sometimes carries a sign of him.
  - It sets the weather line, what lies on the ground and what's falling on outdoor maps, the wagons' and a night's rest's reading, and the pace on foot (mud, snow and fog slow a journey).
  - The Dark Lord desk shows what it means at the table (sight, pace, what's underfoot) and the next three days. The DM's own words in the Weather box stand until the next day; 🌦 brings the valley's back.
- **Weather on the ground** (outdoors), from the day's weather:
  - snow whitens the ground, the fields and the land past the edge, and lies on the pines
  - frost gives a pale rime
  - rain darkens and wets the ground and leaves puddles, most on the roads
  - The maps redraw when the weather changes (a new day, or the DM's desk).
- **Hills.** An open-air room can be a rise (`rise` 1–3): a dome of ground in levels, highest in the middle.
  - Its slopes are difficult terrain, so climbing costs extra.
  - Minis, furniture, crops and every overlay stand on the raised ground, and tapping a square allows for its height.
  - Yester Hill's top is a three-level rise; the roads have bare knolls with a view, and standing stones on a mound.
  - The DM can raise or flatten any open-air room in the Maps tab.
  - Floor data: `height` { square: level } and `slope`, worked out from the rooms by `riseHeights()` in `src/engine/generator.js`. Players get the heights of what they've seen.

## v1.14 — places to explore

The ground the party walks on, under and over. Before and after: `docs/screens/land-*.jpg`.
- **Dungeons cut into rock.** On the deep floors (the Undercroft, the Silver Vein, the Hand-Warrens, the Undertow, the Ossuary, the Womb, the cellars, the castle dungeons, the Iron Coffin), a rock top covers every solid square and runs on past the map's edge. The wall tops become a pale lip round each room and tunnel, so corridors read as cuts in the earth, not strips in a void.
  - For players, every square they haven't found yet is rock too, so the map opens up as they explore.
  - The stacked view leaves the rock out so you can still look down through the floors.
- **Natural caves** (`src/engine/caves.js`). The mine, the warrens, the Undertow and the Womb are dug, not built:
  - Room edges are eaten away and bulge into the rock. Tunnels wander wider and narrower. Walls are heaped boulders, and there are fewer doors.
  - Every square can still be reached, the stairs stay put, and the room rectangles don't move, so furnishing, labels, read-alouds and the Build tools all work.
  - It only uses the floor's own `dug` and `filled` lists, and has its own dice, so the other floors of a seed don't change.
  - A theme turns it on with `cave:` (0–1, how ragged) in `src/data/themes.js`.
- **Outdoor ground.** Grass in the clearings, dirt on the roads, and cobbles in the streets of villages and towns. Boards go inside open-sided buildings. The land and the woods go on past the edge of the map, thinning into the mist.
  - An open-air room can name its own `ground`: grass, moor, bare earth, mud, cobbles, furrows, flagstones or boards. Village squares, Hollin's Ford's market and the Vistani camp already do.
  - The DM can change it in the Maps tab, on any open-air room.
- **Fields and farmland.**
  - An open-air room can grow a `crop`: wheat, barley, cabbages, pumpkins, ploughed earth, or a blighted field of grey stalks (`CROPS` in `src/data/props.js`). It's drawn as rows of plants on furrowed ground.
  - Villages get one to three fields at their edges, walled with drystone or fenced, with a track to the street, a scarecrow and hay.
  - The roads pass wheat, cabbage and pumpkin fields behind fieldstone walls, empty pastures, and the scarecrow field (now barley).
  - The new **drystone wall** prop can be climbed over like a fence.
  - The DM can plant or change a field in the Maps tab.

## v1.13 — the painted style (prototype)

A second look for the world, after hand-painted 1970s film posters (inspired by, not a copy): **Table tab → Graphics & sound → Style → 🎨 Painted**. Medium or High quality only. Before and after: `docs/screens/painted-*.jpg`.
- **Oil paint**: a Kuwahara filter turns flat areas (floors, walls, roofs, trees) into brush-stroke patches. Fine detail stays crisp, so minis, faces, weapons and runes keep their shape. Edges darken a little, like a painter's line.
- **Poster grade**: warm lights glow amber, cool lights and shadows go teal-violet, and the blacks lift to ink rather than a void.
- **Airbrushed glow**: the bloom is wider and softer.
- **Rim light**: a warm light behind the scene from the camera's view, so figures stand out from the dark.
- **Canvas**: a fine weave and a slow mottle over everything.
- **Name plates** sit on their own layer (`LABELS` in `render/scene.js`), so the paint never smears them. They are drawn on top, so a plate behind a wall stays readable.
- In `render/post.js` (`PaintShader`), `render/gfx.js` (`gfx.style`, `painted()`) and `main.js` (the rim light).
- Next, if the direction is right: hand-painted textures for stone, wood and roofs, and "poster moments" on the TV (a framed, painted still with a title when a boss appears or a session starts).

## v1.12 — the whole SRD at the table

- **Codex's PR #6**: the SRD's equipment: 38 weapons (Lance, Blowgun, Musket and Pistol are new in the creator), armour (with Padded), tools, gear and packs, and **258 magic items** with their full text (`src/data/srd-items.js`).
- **Codex's PR #7**: **all 330 SRD creatures**, monsters and animals, as a new "SRD 5.2.1" family in the Beasts tab (`src/data/srd-monsters.js`). They come with their full stat lines, saves, senses and 423 parsed attacks; their other actions are traits to read.
- Claude's side:
  - A placed SRD creature carries its own saving throws and passive Perception.
  - Random encounters on "any creatures" keep to the campaign's own; pick the SRD family to roll from it.
  - The Beasts tab's "All" lists the campaign's creatures (the SRD's are under their chip, or found by search), so the tab stays quick.
- **📖 Look it up** (Table tab for the DM, Hero tab for players): every spell, magic item, feat and class feature, the DM's books, and for the DM every creature. Read in full.

## v1.11 — regal glass

A new look for the DM and the players, after Apple's glass design with a gothic court's gold:
- **Glass surfaces**: every floating surface is frosted glass with a lit top edge, soft deep shadows and a gold hairline catching the light. That covers the top bar, side panel, initiative, hero card, tool dock, roll cards, banners and dialogs.
- **Capsule controls**: the top bar is a row of glass pills; the view switch and the panel's tabs are capsule segmented controls. On desktop every tab is in sight; on a phone they swipe.
- **Gold and type**: buttons are glass, with small ones as capsules, and the primary ones gilded. Inputs are glass wells with a gold focus ring and gold chevrons. Champagne gold replaces the orange accent. **Inter** is the interface face; Cormorant Garamond and Cinzel are for titles and small-caps section labels.
- **Motion**: springy and quick; cards rise, banners drop from the top like a phone's, buttons give under a tap.
- **On a phone**: the top bar is one swipeable row instead of three, the panel is a bottom sheet with a grabber, and "Start a fight" is one gold pill until a fight begins. Card-only heroes get round step keys.
- The start screen's panels and doors share the same glass and gold.
- All in `index.html`'s stylesheet. The tokens at the top (`--glass`, `--gold`, `--spec`, `--lift`, `--r-*`, `--spring`) restyle everything at once.

## v1.10 — heroes to level 20

- **Codex's PR #4**: all 12 classes and their SRD subclasses go to **level 20**:
  - slots, preparation and cantrips, and proficiency +5 at 13 and +6 at 17
  - the features' scaling: Rage, Bardic Inspiration, Channel Divinity, Wild Shape, Action Surge, Indomitable, Eldritch Blast beams, cantrip dice, Monk speed and dice
  - capstones, and Warlock **Mystic Arcanum** (once a long rest, never a pact slot)
  - `src/data/srd-features.js` holds the SRD text of every class feature
- **Codex's PR #5**: all 17 SRD feats with their category, prerequisite and full text (`src/data/srd-feats.js`), including the 7 **Epic Boons** (their +1 can go to 30) and repeatable feats.
- The creator's side (Claude):
  - spells up to level 9
  - Mystic Arcanum as its own "choose one" group, outside the prepared count
  - the feat pick grouped by category (General, Origin, Fighting Style, Epic Boon from level 19, your books)
  - prerequisites shown, and each feat's text under "What it does"
  - **📖 What your features do** on every sheet: the SRD's words for each class feature (its own class's section of a shared one like Extra Attack), plus species traits and the DM's books
- Rests: Arcane Recovery never restores a slot of level 6 or higher, and Eldritch Master (Warlock 20) brings back all pact slots.

## v1.9 — your books, at your table

- **📚 Your books** (Table tab, DM): import the compendium export from your character app (a `.prism` file, or its JSON). `src/engine/library.js` converts it; `src/game/library.js` keeps it in **this browser's IndexedDB** (idb-keyval) and merges it into the app's tables at start-up. None of it is in the code, the built page or the website, and `.gitignore` keeps `*.prism` files out of git.
  - **Spells**: about 210 that the SRD doesn't have (Xanathar's, Tasha's and the rest), with their full text. They roll what the description says plainly: a spell attack, a save, the dice and damage type, half on a success, a condition on a failed save, an area. Upcasting reads their higher-level sentence like the SRD's. Everything else is `util`, for the DM to read.
  - **Species** (with subraces as options), **backgrounds**, **feats** (with their +1 choices) and **subclasses** join the character creator in a "📚 Your books" group. A library subclass replaces the class's own subclass features on the sheet (the built-in one stays the default, since its mechanics are wired in), and comes at its first feature's level. **📖 What your features do** on the sheet shows the text.
  - **Creatures** go in the Beasts tab (family "📚 Your books"): AC, HP, speed, CR and XP, with attacks read from the stat block (several damage parts, ranges). The rest of the actions, traits, reactions and legendary actions become traits. When an attack's damage didn't come through in the export, a stand-in die is used and the creature says so. A placed creature is copied into the delve, so players' screens and the save have it. Random encounters on "any creatures" stay with the campaign's own; choose the family to use the books.
  - **Look it up**: a search box for every spell, magic item, creature, feat, species, background and subclass, read in full.
  - **Choose what to use**: Official books / Unearthed Arcana / Homebrew toggles (official and UA by default). The app's own entries win any name clash (Fireball, Dwarf, Alert…), because those are the ones the rules are wired to.
  - **Players' phones**: when a player joins, the DM's app offers the version it has (a hash). A phone that lacks it asks once, and gets the creator's part (no creatures or items) gzipped over the table connection. The phone keeps it for next time.
- Not yet: the compendium's classes (Artificer, Blood Hunter…). Since v1.10 the app goes to level 20. Magic items are for reading and handing out by hand; there's no inventory yet.

## v1.8 — every spell, cast properly, and a table that's easy to join

- **The whole SRD spellbook** (Codex's PR #3): `src/data/srd-spells.js` holds all 339 SRD 5.2.1 spells, levels 0–9, with school, casting time, range, components, duration, Concentration, Ritual, the full text and the higher-level line. It also has 4 extra spells (`extra-spells.js`) and 10 Flood homebrew spells (`flood-spells.js`). Codex's PR #2 added the NPC name tables (`npc-starter.js`).
- **Spells at the table** (`src/data/spell-play.js`): the import marks anything it can't model exactly as manual (`util`). That's honest, but Magic Missile, Spirit Guardians, Hold Person, Moonbeam and about 20 more had stopped rolling. This layer restores their dice, save and condition on top of the faithful data (`srd.js` applies it), with notes for what the dice can't carry. Spells that really are the DM's call stay manual: Bane, Command, Heal, Meteor Swarm, Power Word Kill, Sorcerous Burst.
- **Upcasting** (`src/engine/spellcast.js`): with more than one slot level left, casting asks which slot to use. The extra dice are read from the spell's higher-level line ("increases by 1d6 for each slot level above 3"): Fireball at 5 rolls 10d6, Cure Wounds adds 1d8 a level, Magic Missile adds a dart, Scorching Ray adds a ray. This works from the DM's card, a player's request and a card-only phone, and the card says "cast at level N".
- **🌀 Concentration** (`game/rules.js` `startConc` / `endConc`):
  - A caster holds one concentration spell at a time.
  - Damage calls for a Constitution save at DC 10 or half the damage (up to 30); the app rolls it and shows a card.
  - Incapacitating conditions and death end it.
  - When it ends, the conditions it imposed (tagged `conc:<caster>`) lift from everyone.
  - A 🌀 chip on the hero's card lets go on purpose, and 🌀 shows in the initiative list and on the TV.
- **Joining by QR** (`src/util/qr.js`, [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT): the Table tab shows the invite link as a QR code. The Night tab's **📲 Join card** puts the code and the QR big on the TV for players sitting down, and a ▦ QR for the screen link sets up a tablet as the screen. Links only this computer can open (the offline file, localhost) get no QR.
- **Staying awake** (`src/util/wake.js`, the Screen Wake Lock API): the TV screen and card-only phones don't dim or lock mid-session. It is asked for again whenever the page comes back. This needs https (the Vercel site); elsewhere it quietly does nothing.
- **Installable**: `public/manifest.webmanifest` and the icons (the Gaze in a blood moon) let phones "Add to Home Screen" from the Vercel site and open it full-screen like an app. Vite copies `public/` next to the page; the offline file doesn't need them.
- More libraries worth adding, and why some aren't: `docs/libraries.md`.

## v1.7 — game night, part two

- **🎲 Ask the table for a roll** (`src/engine/checks.js`, `src/game/asks.js`).
  - The DM picks any save, skill or ability check, a DC (shown or secret), advantage or disadvantage, and who rolls.
  - Seated players get a prompt on their phone (twenty buttons for their real d20, or "roll for me"). For everyone else the DM types the die or lets the app roll.
  - A bar at the top of the DM's screen shows who has rolled. **Reveal** rolls the rest and shows everyone's result: a card for the table, and on the TV a staggered reveal with faces, totals, ✓/✗ and the group verdict (half or more succeed).
  - Hero tokens now carry their skill bonuses and ability modifiers (`heroToken` → `skills`, `mods`; older saves are filled in by `deserialize()`).
- **Real-dice initiative**: with real dice on, the fight picker has a d20 box for each hero (`rollOrder`'s `fixed`).
- **The dice moment**: every attack card carries its d20, and the TV tumbles a die across the screen that lands on it (gold on a 20, blood on a 1), then steps aside for the card.
- **Turns**: phones buzz on their hero's turn and tap when they're next ("up next" on the TV's ribbon too).
- **🤫 Pass a note**: one player's phone buzzes with something only they see, optionally in Strahd's voice. The TV can show that a note changed hands, not what it says. Players keep their notes in the Hero tab.
- **📜 Previously on…**: the story so far from the public log (fights won, places reached, finds, what fell), dropped into the read-aloud box to trim and show.
- **A face for everyone**: introducing a creature without art or a sheet portrait uses its forged figure's head and shoulders. If it has no forged figure, it uses a portrait of its mini (`studio.portraitOfObject`).

## v1.6 — game night: playing in person

- **The table screen** (`src/ui/screen.js`, `src/net/screen.js`): the view for the TV.
  - **Night tab → 📺 Open the table screen** opens a window to drag onto the TV or a second monitor (⛶ goes full screen). It talks to the DM's window over a BroadcastChannel, so it needs no internet and no open table. It opens with `noopener`, so drawing the TV never slows the DM's window.
  - On another device (a smart TV's browser, a tablet), it joins with the table code: `?screen=CODE`, and the link is in the Night tab.
  - It's a player's view (redacted the same way, no seat).
  - The initiative ribbon across the top shows faces (the heroes' portraits); the party is along the bottom with HP and conditions.
  - The camera follows the action north-up and closer in: the creature whose turn it is, if seen, else the party. Turn banners and dice cards are bigger.
- **The Night tab** (`src/game/night.js`):
  - the map, or 🕯 lights out (black, one candle)
  - follow the action on or off, and 👁 show what I see (the TV takes the DM's camera for a while)
  - read-aloud text on the TV, typed in or taken from the party's room, the session's opening or the Gaze
  - 🎭 introduce someone: their forged portrait (or art), their name and a line
  - handouts: a picture, scaled down, shown full screen and kept for the evening
  - a turn timer (a ring that empties on the TV over each hero's turn)
  - 🔇 quiet this laptop (let the TV's speakers do the sound)
- **Real dice**: the d20 the players roll at the table, used instead of the app's.
  - When a hero attacks, the DM gets twenty big buttons (or "roll it for them"). Players' requests can carry their roll, and the request queue has a d20 box.
  - `combat.doAttack`'s `d20` option uses the die and still adds the bonuses, cover, AC and damage. Cards say "🎲 at the table".
- **📇 Card only** (`src/ui/cards.js`), a player's phone when the TV has the map:
  - no 3D (the render loop skips drawing), just the hero as a big card
  - attacks, spells and features as big buttons, with a list of targets (what's in reach first; area spells centre on the one picked)
  - their real d20 if the table uses real dice
  - a pad to step one square at a time, north-up like the TV

## v1.5 — maps you can move between, and smoother fights

- **The map library** (`src/engine/maps.js`, `src/game/maps.js`; the Dungeon tab is now the **Maps** tab).
  - Every map the table leaves goes on a shelf in the campaign (`state.campaign.maps`), with its fog, doors, furniture, dead and living creatures, and where the party stood.
  - Session dungeons (Story tab), Valley places and generated delves all switch through it. A map built before (same key: `session:<n>:<template>`, `place:<id>:<map>`) comes back off the shelf instead of being rebuilt: the Story and Valley buttons say **Back to…**.
  - Road maps are trimmed to the last three.
  - The party (heroes, and NPCs unless 🚩 Stays) travels with the table. It arrives where it last stood on that map, else at the way in (the stairs up, the road's start), else the first room, laid out in marching order.
- **Setting up** a map without the party (✎ Set it up, or Generate to set up).
  - The party waits in `state.campaign.away`. The players' screens hold still under a "The DM is setting the scene…" veil: state pushes pause, and a reconnecting player is seated on their waiting hero.
  - It ends when the DM brings the party over (📍 tap where they arrive) or goes back to them.
- **📍 Move the party**: tap a square and the party regroups there in marching order. Outside a fight, the party follows whoever takes the stairs (🚩 Stays keeps one behind).
- **Fights** (`src/engine/fight.js`).
  - **⚔ Start a fight…** opens a picker. The party and the creatures in sight, within 12 squares or alerted are ticked; the far end of the map stays out.
  - Identical creatures can share one roll. Surprise gives that side disadvantage on initiative (2024 rules).
  - **🤖 Its turn** runs a monster's turn: hit whoever it can reach (the most hurt first), else shoot, else close in and hit.
  - **⏭** holds back the current creature and **✕** takes one out of the fight. HP bars show in the initiative list.
  - When every foe in the fight is down, a card calls the win with its XP, and **🏆 End the fight** takes the place of Next.

## v1.4 — furniture you can use

- **Objects** (`src/data/objects.js`, `src/engine/objects.js`, `src/game/objects.js`): tap a piece, or a 🪑 chip on a hero's card for what's beside them.
  - **Open and shut** chests, coffins, sarcophagi (Strength to heave the lid), wardrobes, desks, barrels, crates and cages. The first opening shows what's inside: the DM's text, or a roll on its table in `data/loot.js`.
  - **Pick or force** a lock (forcing is noisy).
  - **Push** a piece a square away from you. Light things just move; heavier ones need Athletics DC 10 or 15. It never goes into a wall, a doorway, a person or another piece.
  - **Topple** a tall one (shelf, bookshelf, wardrobe, statue, suit of armour, banner, candelabra, brazier): it falls one or two squares away from you. Anyone there makes a DC 13 Dex save or takes its damage and falls prone. It then lies there as climbable rubble, and a shelf spills its books or bottles.
  - **Smash** anything solid: an attack against its AC (by material), damage against its HP (by size, from the SRD object rules). It breaks into debris (rough ground), spilling its contents.
- **Secrets**: the dresser locks some chests, desks, wardrobes and cages, tucks hidden stashes into some furniture (found with Search), and stands a bookshelf or wardrobe in front of some secret doors. Find the door and the shelf swings aside on its hinge; push, topple or smash the shelf and the door is exposed. A whole-floor check makes sure a hiding shelf never walls anything else off.
- **DM controls** on the prop card: lock DC, what's inside, a hidden stash and its DC, and ↺ to set a piece back.
- Players' moves arrive as `{ t:'prop' }` and are checked on the DM's side: their own hero, beside the piece, on their turn, with an action the rules offer them. What's inside, unfound stashes and which shelf hides a door are stripped from what players receive. Animations (lids, slides, falls, swings, smashes) play on every screen.
- **For Codex**: `docs/codex/rules-data.md` (the full SRD 5.2.1, and a private library format for the DM's own books, kept out of this public repo). **Art**: `docs/assets.md` (CC0 sources and how they'd plug in).

## v1.3 — first playtest fixes

- **Joining from anywhere**: every table now uses relays (STUN and a public TURN) by default, so a player behind a phone carrier or a strict router can get through. The DM sees each knock in the Table tab and a toast; a player who can't get through after 9 s is flagged ("can't get through") with a pointer to **Table tab → Relay**, where the DM can add their own TURN relay (URLs, username, credential), test it, and send it out in the invite link. Players don't need to be accepted: a knock that connects comes straight in.
- **Phones and foldables**: the creator's 3D preview no longer swallows swipes (it lets vertical scrolls through and is capped in height), modals scroll inside themselves, and the creator puts the preview inside the Looks section on narrow screens. Tested on a Z Fold's folded and unfolded sizes.
- **Feats** (SRD 5.2): at each Ability Score Improvement level choose +2 / +1 +1 or a feat: Alert, Grappler, Magic Initiate (Cleric, Druid or Wizard), Savage Attacker, Skilled, Archery, Defense, Great Weapon Fighting, Two-Weapon Fighting, or Other (write in any feat, with its +1 and extra HP per level). Their effects flow into the sheet, attacks, initiative, skills and spell lists.
- **Furniture you can climb**: minis go round tall props (shelves, statues, pillars, hearths, trees), climb onto low ones and stand on top (tables, chairs, crates, beds, altars; difficult terrain), and hop fences, with a jump in their step. The room dresser never lets a tall piece wall off part of a room, and every template is checked for that.

## v1.2 — forged minis

- **Every hero, ally and humanoid foe is a forged mini** (`render/forge/`): a jointed figure — hips, waist, chest, neck, head, shoulders, elbows, wrists, knees, feet — sculpted from lathed and shaped parts, with skinned arms, legs and torso that bend smoothly at the joints. Faces (eyes, brows, nose, mouth, ears by folk), ten hair styles, beards, horns, tails, a dragonborn's muzzle and crest, an orc's tusks, a vampire's fangs, glowing eyes for the dead and the fiendish.
- **Built from the sheet** (`engine/look.js`): folk sets the body (a stocky dwarf, a small halfling, a tall goliath…); armour sets the outfit (robes, leathers, hide and fur, mail and tabard, breastplate, full plate, a monk's gi, vestments); weapons go in the hands (22 sculpted weapons — swords, axes, maces, spears, glaives, staves with glowing crystals, bows, crossbows…), a shield, a book, an orb, a holy symbol or a torch in the other, and a lantern at the belt. Class sets the stance and the cloak, hood, mantle or hat. Change the sheet and the mini changes.
- **The Look studio** in the character creator: the hero turns on a candlelit stage at the top of the sheet; drag to spin them, ⚔ / ✨ / 🚶 to see them swing, cast and walk. Skin, hair, beard, eyes, horns, height, build, shoulders, clothes and trim, cloak and its colour, headwear, stance, and outfit / weapon overrides. 🎲 Surprise me; ↺ Back to my sheet. **📸 Take it from my mini** makes the hero's portrait from the figure. Players can still choose to stand their own picture on the map instead.
- **They come to life**: breathing and small shifts of weight; a walk with a stride, a bob and a cloak that streams behind; they turn to face where they go and what they fight. Attacks by weapon — a slash with a wrist snap, an overhead smash, a thrust, a drawn bow, a zombie's claw — a spellcaster's raised hands, a flinch when hit, a sprawl when they fall. Cloaks ripple, torches flicker, staves, spears and lanterns stay upright. Players see every swing.
- **Foes and folk**: bandits, cultists, guards, scouts, veterans, nobles, priests, zombies, ghouls, revenants, skeletons, wights and the Count have presets (`src/data/looks.js`); any humanoid creature holds what it fights with; every one varies by its own seed — height, skin, hair, rags, the tilt of a head — so a pack of zombies is a pack, not one zombie copied. Wolves, swarms and the Seep's things keep their own shapes; creature art and dropped-in GLB models still win.
- **🎲 Roll an NPC** (Tokens tab): villager, Vistani, guard, priest, noble, bandit, cultist, hunter or adventurer — a name, a portrait from their mini, one line of what the party sees (`describeLook`), a quirk and a want; place them as an ally or as a foe. The DM sees their notes on their card. Starter tables in `src/data/npc-starter.js`.
- Materials: cloth, leather, chainmail and brushed-metal bump textures painted at load, a painted surrounding for metal to reflect, and a soft cold rim light on every forged figure so minis read against dark floors. Parts that don't bend are merged per joint and material (~35–50 draw calls a figure).
- Tests: `tests/look.test.js`, `tests/e2e/forge.spec.js`.

## v1.1 — targeting and areas

- **Reach and range** (`engine/targeting.js`): melee needs reach (5 ft., 10 ft. with a glaive, halberd, pike, lance or whip); weapons use their SRD normal/long range (beyond normal: disadvantage); spells their SRD range (`SPELL_RANGE` in `src/data/srd.js`). A ranged attack with a hostile creature beside the attacker has disadvantage; a prone target is easy up close and hard far off. Picking an attack or spell shades its reach on the map.
- **Cover** by the grid rule: from the attacker's best corner, lines to the target square's four corners; walls and closed doors block (a seam through solid wall counts, an edge doesn't). 1–2 lines: half cover (+2 AC), 3: three-quarters (+5), 4: total (can't be targeted); a creature in the way gives half. Hovering a target draws the lines (green / gold / red) with a tip: distance, cover, disadvantage.
- **Area spells you aim**: spheres and cylinders centred on a square in range and sight; cubes (from the caster, or centred); cones and lines from the caster in the direction you point; auras around the caster that spare friends; walls (Wall of Fire) across your line of sight. The template follows the pointer, rings everyone it would catch (friends in gold) and stops at walls. On a phone, tap to place and tap again to cast. A creature with cover from the blast adds +2/+5 to its Dexterity save. The squares flash in the spell's colour for everyone (players only see the flash where they've been).
- **Players can't take shots they can't make** (out of reach, behind total cover, out of sight); the DM's table checks every request again. The DM can, with a second tap — the card notes it was the DM's call.
- Saves from before keep working: heroes' weapons and spells get their range, reach and area by name (`addRanges` in `engine/hero.js`).
- Tests: `tests/targeting.test.js` (engine), `tests/e2e/targeting.spec.js` (browser: cover tip, second tap, Fireball, touch).

## v1.0 — moving

- **Drag your mini** along the way you want it to walk (back over the route shortens it; a jump is bridged the shortest way). A dotted path and a tip show the cost in feet, what's left of the move, rough ground, and a warning if the route leaves an enemy's reach. With a mouse, hovering any square you can reach shows the same. Arrow keys and the number pad step one square, up the screen. Players' traced routes are checked by the DM's table (`engine/movement.js` `checkPath`) before they walk.
- **The party follows its leader**: outside a fight, when the DM moves a hero, the others within 8 squares fall in behind single file in marching order (Tokens tab: ⇡ to reorder, 🚩 Stays, 🚶 Party follows on/off). **Groups**: Shift-click creatures, or 👥 Select party / Select its kind, and they move with the selected one in formation, each finding its own way.
- **Battle movement**: the reach glow is two-tone (the move left, then the Dash zone — walking into it takes the Dash). The card has 🏃 Dash, 🛡 Disengage, 🌀 Dodge (attacks against it at disadvantage until its next turn), ⤒ Stand up (half its speed), and ↶ Undo move (the DM any time this turn; a player while the move revealed nothing).
- **Opportunity attacks**: leaving an enemy's reach (1 square, 2 with a glaive, halberd, pike, lance or whip) stops the walk at the edge of it. The DM gets *"⚔ X leaves Y's reach — Strike / Let them go"*; when Y is a hero, its player gets the prompt for their own reaction. A strike uses the best melee attack and spends the reaction (back at the start of its turn); then the walk carries on unless the mover dropped. Disengaging, being stunned, paralysed or restrained, or having no melee attack means no strike.
- **🐾 Close in** (DM, on a monster): walks it to the nearest hero, as close as its move allows, ending within reach when it can.
- Code: `engine/movement.js` (pure, tested in `tests/movement.test.js`), `game/moves.js` (groups, turn actions, undo, opportunity attacks, key steps).

## v0.9 — Castle Ravenloft

- **The castle is a place you can walk into** (`engine/castle.js`, the **Castle Ravenloft** template, 56×56 squares): five hand-shaped floors instead of generated ones, every room named, furnished and given a read-aloud, every room reachable.
  1. **The Approach** — the cliff road, a drawbridge over a bottomless chasm, the gatehouse between two round towers, and a fog-filled courtyard of statues and dead trees under the keep's walls, with the stables, the black carriage, and the chapel spire.
  2. **The Great Halls** — the Hall of Arrival, the Great Hall, the Count's dining room and its pipe organ, the chapel (with a secret door into the vestry), guardrooms, the gallery, the kitchens and larder, the Hall of Arms and the Grand Stair.
  3. **The Upper Keep** — the audience hall and its throne, a locked treasury, the library and study, the hall of portraits, guest rooms, the Bride's Room, the Moon Terrace and the Servants' Stair.
  4. **The Dungeons** — a row of twelve cells, the Question Room, the oubliette, wine vaults, storerooms, a black cistern, and the Crypt Stair.
  5. **The Catacombs** — a grid of crypts (32 names, new each delve) around the Tomb of the Count behind four locked doors, with traps in the aisles.
- **The keep stands on the courtyard map**: a 3D keep with battlements, corner towers, a spire and one red window; round turrets with slate cones for the gate and the chapel.
- **It is always on the horizon** (`render/skyline.js`): on every outdoor map in the valley — a road, a village, a landmark — the castle stands in a band along the top of the view, in its true direction from where the party is. It slides like a compass as the camera turns, looms larger when you face it and the nearer you are, glows redder as Strahd's Gaze rises, and at Gaze 6+ lightning breaks behind it. It steps aside indoors, in Stack view, and at the castle itself.
- **On the Valley map** the castle is drawn on its crag above the village, its windows glowing with the Gaze; at Gaze 3+ a red thread runs from it to the party's lantern.
- **On the road**: "The castle lights up" (Gaze 2+) and "The black carriage" (Gaze 3+) join the road events.
- New floor themes: **The Approach to Ravenloft** (`grounds`) and **The Dungeons of Ravenloft** (`dungeon`).

## v0.8 — maps that feel lived in

- **Rooms in shapes** (`engine/shapes.js`; picture: `docs/screens/room-shapes.jpg`): not every room is a rectangle. A room can be **round** (or oval), **eight-sided**, a **cross** or an **L** (any corner cut away); the grid stays square, so moving, reach and areas still count 5-ft squares, and the cut-away corners are rock. Generated floors make about a third of their rooms shaped, more of them round and eight-sided in the chapels, crypts, ossuaries and the castle; the dug caves stay ragged instead. Round and eight-sided rooms are drawn with their walls on the slant, so they read as curves, not steps. The DM reshapes any room 5×5 or bigger from the Build tab (Selected room → shape; undo puts it back), and the players' copy keeps the shape. Hand-built layouts can name a shape per room (`{ shape:'round' }`).
- **📜 The Chronicle** (`src/ui/chronicle.js`, by Muse; picture: `docs/screens/chronicle.jpg`): each device's own record of the story as it reached them, kept across sessions: the cards the DM shows, handout pictures (the latest 30 kept small), the Count's letters on parchment, whispers and secret notes. Grouped into nights by the valley's day and place, with search, filters (cards, letters, whispers, pictures, notes) and an optional "keep rolls". "Previously…" builds a recap of the last night to read out; "Save as text" and "Save night as picture" export it. The DM's copy records what was sent and to whom ("to all", "to Ada"). Nothing in it is ever sent anywhere.
- **🗺️ The Map Book** (`src/ui/mapbook.js`, by Muse; picture: `docs/screens/mapbook.jpg`): each player's own hand-drawn record of where the party has been, on parchment, one page per floor (‹ › or a swipe; it opens on the party's floor). Ink walls with a steady wobble, slanted strokes for round and eight-sided rooms, door bars, hatched stairs with ▲ ▼, wavy water, a cross-hatched drop, and a dot for each hero. Pinch and drag to zoom and pan. Tap a square for a private pin with a note (kept on that device only); "Save as picture" downloads the page. The DM gets the same book, with "Show the whole floor" faint for preparing. It redraws as new maps arrive.
- **🏰 Adventure sites** (`engine/sites.js` and `src/data/sites.js`, by ChatGPT; `engine/sitegraph.js`): every generated floor gets a plot. The planner reads the floor as rooms and the ways between them and writes the site: what kind of place it is (a crypt the dead have woken in, a Seep-taken mine, a hag's larder, a smugglers' cellar, a forgotten shrine, a spawn's nest…), who holds it (one to three factions, with their goals, signs and leaders; more of the Count's own as his Gaze rises), each room's part (entry, guardpost, lair, shrine, treasury, prison, a place to rest, a clue, a vista, an empty room for pacing), fights that grow harder along the way to the climax, locked and sealed doors with their keys always reachable first, clues that point on, a hook and a twist.
  - The rooms take their parts: the read-aloud opens with the site's line, and the DM's notes carry the room's business, its clue and any key kept there. Locked doors name their key; sealed ones are harder to force.
  - The Maps tab shows the site: who holds it, the hook, the way through to the climax, the locks and where their keys are, the twist, and "🖨 The site's page" to print. Each room card shows its part, its faction, its fight and its treasure.
  - Players are sent only the site's name. A floor the planner can't make sense of simply has no plan.
- **🐺 Built-in creature models** (ChatGPT's animated packs in `public/assets/creatures/`; `render/models.js`): the sporeling, bloom vessel, carrier hulk, cyst node, bloom stalker and bloomed wolf, and the valley's stag, boar and raven (healthy, or taken by the Bloom when seeded or rising) stand as their own animated minis. Each device fetches them for itself; a model the DM drops on a creature still wins; the offline file keeps the forge minis.
- **🕳 Hidden refuges** (`game/refuges.js` over ChatGPT's `engine/hidden-refuges.js`; Maps tab): the DM hides a refuge on a floor (under the road, behind a wall, through the roots, down the rock), gives its clue (a rumour that makes the search easier), and the selected hero searches where they stand (Wisdom (Perception)). Found, its way in appears on the map (the new hatch, pantry passage, root screen or fissure); "Go inside" opens it as its own map (built rooms or a natural cave) with a dilemma for the DM; "Back out" returns them to where they stood.
- **🗡️ Forge animation clips** (Muse, PR #86; `render/forge/clips.js`, the Quaternius Universal Animation Library, CC0, extracted to `public/assets/anim/quaternius.json`): the forged figures walk, swing a sword, jab, cross, cast and take a hit with motion-captured clips blended over their poses; smash and shoot keep the hand-keyed poses; the offline file falls back to them all.
- **📱 A calmer phone for players** (`ui/hud.js`): on a player's phone the cards come one at a time (the next waits behind it: "+2 more after this"), none fades before it's tapped, and the last 25 (whispers too) are kept under 🗂 in the corner to read again. The DM and big screens keep the stack of three.
- **🗣 Action voices** (`ui/voices.js` over ChatGPT's `engine/action-voices.js`): when a hero, a guard or a mob attacks, hits, misses, lands a critical, casts or heals, a short line comes up as a caption over the map ("Come back to us" on Healing Word); wolves growl, ravens caw. The engine's cooldowns keep the table from drowning. Players see the caption for a creature they can see. Each device chooses captions, spoken aloud (the browser's voice, and the beasts' sounds), or off: 🗣 Voices in the palette.
- **🗣 The voice workshop** (`ui/voiceworkshop.js`, `game/voiceworkshop.js` over ChatGPT's `engine/voice-workshop.js`): players write their own hero's lines.
  - **On the phone:** Your hero → **🗣 Your voice**. Pick the moment (hits, misses, lands a critical, casts a spell, heals someone, is hurt, goes down), with any weapon or spell or one of the hero's own. Write the line; `{target}` is who they're aiming at and `{action}` the weapon or spell. Choose how the hero sounds (steady, quick, low and slow, hushed) or that they say nothing. 🔊 hears a line on the phone first.
  - **Send to the DM:** the lines go to the DM's Table tab under **🗣 Voices**. The DM approves them or sends them back, and the player sees which. A player can change their lines and send again, or take them back while they wait.
  - **At the table:** only approved lines are spoken, and only for the hero's current owner. A hero handed to another player starts without them. Heroes now also speak when they are hurt or go down.
  - The lines live in the campaign, which never goes to the players.
- **🗡 The Wanderer: walk the valley alone** (`game/wander.js`, `ui/wander.js`, the director `engine/wander.js`, the controller `engine/pad.js`, the companions `data/wander.js`; the start page's third door, **Walk the valley alone**): playing instead of directing, BG3-style, with the game keeping the DM's side.
  - Pick a hero from this browser (or make one) and wake in the Village of Barovia, the camera low behind them. Walk with a gamepad's left stick or D-pad (the right stick turns the camera, and up is always away from you), WASD or the arrows, or tap where to go. Ⓐ (Space) talks, climbs and looks; ☰ (M) is the menu.
  - **Companions** wait in their places: Ilse Varga, the last of the village watch (Fighter, in the village square); Brother Dorin, a priest who stopped praying (Cleric, by the church); Tamas Holt, a lamplighter with light fingers (Rogue, at Vallaki's gate). Talk to them; the pitch is a skill check the game rolls (the better of two skills against their number), and one who says no wants to see you fight first. Once won over, they walk behind you and fight on their own.
  - **The director**: a creature in sight starts a fight; what's on the road is read out (or springs); on the road something comes out of the trees, never in the first ten steps after a fight or a new stretch, likelier with every step, at night and under the Gaze, and a new hero's first ambush comes before long and is gentle. Packs come from the encounter budget out of the road's own creatures, ahead of you along the road, and may catch the party by surprise (their Stealth against your best Perception).
  - **Fights**: initiative as usual; the companions and the creatures take their own turns (⚡ Auto's tactics; opportunity attacks always taken). On your turn: walk, Ⓐ strike (the weapon that reaches), RB/LB (Tab) the next target, Ⓨ another weapon, Ⓧ dodge, Ⓑ end the turn. Three rounds with nobody hurt and the rest slip away. After: the XP is counted, the fallen get up at 1 HP; if the whole party falls, the Mists take you back to the last safe moment.
  - **Travel and rest** from the menu: any place the valley's roads reach, nearest first; walk each stretch to its end (the next one follows, and the last arrives). Rest the night in a place, or an hour by the road.
  - **Saves**: its own slot (`dreaddelve.wander.v1`, and a safe checkpoint at each start, arrival, won fight, setting out and rest), never the DM's campaign; a Wanderer's run never carries into a DM's new delve. **Carry on** from the start page.
  - **The long road** (`engine/wander-life.js`, quests, scenes and likes in `data/wander.js`):
    - **Spells**: LT (G) opens the spell list, with the slots left. In a fight a spell is the turn's action: at the target, an area centred on it, healing on the most hurt of the party within reach. Out of a fight, healing and help only. Spells that are attacks (Fire Bolt) strike like a weapon.
    - **Levels**: XP is shared by the party and follows the 5e table. Companions level up by themselves. The hero's ⬆ badge and the menu's **Level up** let the game choose (+2 to the class's main ability at an increase level, then Constitution past 18; new spells, healing and harm first) or open the character sheet to choose.
    - **The pack** (the View button, I): what the hero carries, coins too. Wield or wear gear, drink a Potion of Healing or give it to someone beside you (in a fight, RT/H drinks one as the bonus action). Fights leave coins and now and then a potion or something worth carrying; towns sell potions at 50 gp.
    - **Quests** (the journal: left stick click, J): **The road west** from the start, **Thin the wolves** from the village's folk, and each companion's own (Ilse's last post at the crossroads, Dorin's candle for Krezk, Tamas's look at the Baron's ledger). Steps are counted from what happens: arriving, winning fights on the roads, a night's rest. A finished quest pays XP, coin, items and approval.
    - **Approval**: each companion likes some deeds and hates others (mercy, cruelty, greed, faith, the law, cleverness, courage, coldness). Every won fight counts as courage. Talk to one who's along (Ⓐ beside them) to hear how they feel (Wary, Warm, Devoted, Cold) and, once Warm, to ask for their quest. At −60 they leave, to be won over again later.
    - **Roadside scenes**: now and then on a quiet road (once a stretch, each once a run) the director stages a scene with a choice: a cart in the mud, a hanged thief still alive, a shrine, a peddler, a wolf pup in a snare. Some choices are a skill check the game rolls; each has its gains or costs (XP, coin, a potion, a bite, the Count's attention) and the companions' reactions.
  - **🎥 The follow camera** (`ui/wander.js`, the numbers in `engine/wander-cam.js`): the camera eases after the hero every frame and keeps however it has been turned. In a fight, on another's turn, it looks halfway to whoever is acting.
    - **Turning**: the right stick turns it freely. LB / RB out of a fight (L / R on the handheld), or **[ ]** / **, .**, turn it an eighth, so the turns land square to the map. Up on the stick, the D-pad or the keys always walks away from the camera.
    - **Craning**: up and down on the right stick, or **- =**, swing it down and close or up and back, inside limits (never under the ground, never so far the hero is a speck).
    - **Views**: the right stick's click, **V**, or the handheld's View button cycles **Close** (how a run begins), **Over the shoulder** and **High**. A drag or a pinch on the map still works and is kept.
    - **Framing**: when the hero strikes or casts at someone, the camera frames the two of them for a moment, as it does on another's turn.
    - **Seeing through** (`render/seethrough.js`): whatever stands between the camera and the hero (a wall, a roof, a tree) thins away in a dithered hole round the hero, so the hero is never lost. The ground, roads and water at the hero's feet are never cut, and neither are the minis. It only works while the Wanderer plays, so the DM's table never sees it. It can be switched off on the menu's **Handheld & camera** page.
  - **🕹 The handheld** (`ui/handheld.js`): on a phone with no controller, the Wanderer is held like a pocket console of its own design. The world is drawn into the shell's screen (`render/scene.js` `setViewRect`; the effects and taps follow it) and the rest of the phone becomes the controller.
    - **The buttons**: the D-pad walks (slide a thumb round it for the diagonals; held, it keeps walking) and moves through menus. **A** acts or strikes. **B** goes back or ends the turn. **X** is the spells. **Y** is the journal, or in a fight a potion. **L / R** turn the camera, or in a fight pick the next target. **Select** is the pack, **View** the next camera view, **Start** the menu. The legends under X, Y, A and B change with the moment, and the fight bar names the handheld's buttons. Weapon and Dodge are tapped on the screen.
    - **The look**: landscape is laid out wide, with the screen between the D-pad and the buttons; portrait has the screen on top. The HUD, the pop-up cards and the banners shrink to fit the screen. Each press gives a small buzz where the phone can.
    - **The menu's Handheld & camera page**: **Auto / On / Off** (Auto shows it on a touch screen with no controller plugged in; On also works on a desktop, with the keys and the mouse), five shells (Dusk violet, Bone, Old blood, Bog moss, Smoke glass), and a **Pixel** screen (about 200 lines of chunky pixels with scan lines). It also cycles the camera view. These choices are kept per device.
    - **Switching on**: it boots with an eye opening in the dark (his: it looks left, then right), then the name, and a two-note chime (with the sound effects on). The shell's buttons click. Any press skips it. The first press fills the whole screen where the phone allows it (**Full screen** on the page above turns that off), and the phone is kept awake while it's on.
    - **The Lantern light** by the screen is the hero's health: green, amber under half, then a quick red blink under a quarter, and the hero's heartbeat is heard (faster near death; in any Wanderer, not only the handheld). A hit buzzes the phone (harder for a harder hit) and flashes the bezel red. A controller rumbles on a hit too, where the browser allows it.
    - **In portrait, in a fight**: the screen gets a little shorter and the fight bar moves onto a second panel under it, so nothing in the fight is covered.
  - **💾 Save states** (the menu's **Save states**; **Select + Start** on the handheld, **View + Start** on a controller, **K** on the keys): three slots of the player's own, apart from the run's autosave, each showing who, where, the day and how long ago. Saving needs a quiet moment (not a fight or a conversation); loading asks first, then puts the run back exactly there, mid-fight or not.
- **🏮 The Lantern Yard** (`ui/yard.js`, `game/yard.js` over ChatGPT's `engine/party-lobby.js` and `engine/lantern-drill.js`): a place to gather at the start of the night.
  - **Opening it:** Table tab → **🏮 Open the yard**, once the table is open. Every phone at the table, and the TV, shows the yard from above: the fire by the gate, low walls, three practice dummies (the Straw Guard, the Shield Stand, the Lantern Target).
  - **On the phone:** as each player finishes or picks their hero, the hero walks in. Tap the ground to walk; pick one of the hero's attacks or spells and tap a dummy to try it. The DM's app rolls (reach, range, line of sight, criticals, the dummy's save), and the player sees the roll. Healing and other spells say they work at the table. Nothing costs a hit point, a slot or an item. **I'm ready**; **↺ Rebuild my hero** goes back to the creator.
  - **The Lantern Gate drill** (the DM turns it on): one hero stands on the plate to open the shutter while a different hero puts out the lit lanterns in order. Only a hit that does damage on the lit one counts; leaving the plate shuts the shutter, and someone else can take it over.
  - **Setting out:** when everyone is ready, **▶ Set out** (or **Set out with the N ready**): the heroes sit down at the table through the usual seat checks, and the yard closes everywhere. A player who has gone for the night can be let go from the DM's card. Nothing in the yard is saved.
- **🧭 The remembered table** (`net/passport.js` over ChatGPT's `engine/table-entry.js`; `net/table.js`): each campaign has its own id, and the table says which campaign it is before a player says who they are. A player's browser remembers the last tables it was let into (the campaign's name, the code, the hero they played there), and the start page offers **Back to a table** in one tap. If the code now leads to someone else's table, their hero stays on their device. At the table, the hero they played there last comes first in the chooser.
  - **Who sits where** is now decided in one place: only heroes the table says are a player's own, never a token another player at the table is on (the same player on a second device is fine), never a hero who has left the table (the DM seats those by hand; a hero who is down still goes to their player). A hero the DM made for a player by name, with no sheet behind it, still goes to them.
- **🍂 Side trails** (`game/trails.js` over ChatGPT's `engine/road-exploration.js`; Valley tab): halfway along most roads a narrow track leaves the road (a road event the DM sees). When the party reaches it, "Take the side trail" opens the fork's choices (an unknown track shows only its sign); the chosen leg is its own map, the main road waiting on the shelf ("Back to the road"). "They reach the end" walks the leg: the clock moves, the place (an orchard of burned stones, a ring of mileposts, a camp under a blue lantern…) is read in, and the next choice comes up. Some trails come out at another road's place. (Fixed 9 Nov: trail maps now keep their own road layout.) Forks found and trails walked are drawn on the Valley map.
- **🛤 The Road Watches** (Codex's 36 roadside models, `engine/road-watches.js`, `src/data/road-watches-bounds.js`): every journey and side-road map is dressed beside the road with wagon-rut shoulders, ditches, milestones, ribbon cairns, fingerposts, wayside shrines, an abandoned camp, a toll ruin, and Hunger Moss that grows from early fingers to advanced crowns as His Gaze rises. They stand off the walkable squares (the trees cleared for them) and never change movement; the offline file leaves them out.
- **🪦 The Barovian prop packs** (`src/data/prop-packs.js`; ChatGPT's original models in `public/assets/props/barovian*`): 47 pieces in the Build tab's palette, under Road & wild, Crypt & ritual, Battlefield, Things that watch, Barovia and more: road hatches, fork signs, raven milestones, a broken wagon, crypt gates, votive altars, braziers, spike grates, breastworks, a ballista, tarnished mirrors, veiled mourners, a drowned well, a Hunger Moss bloom, Saint Andral's font, a wine press, cellar shutters. Paired pieces (a gate shut and raised, a mirror still and reaching, the font clear and with the Seep in it) change from the DM's prop card (⇄). The models load beside the app; the offline file draws the nearest built-in prop.
- **⚡ Hero starters** (`engine/hero-starters.js` and its data, by ChatGPT; `ui/creator.js`): a new hero's creator opens with six ready-made heroes (the Road Warden, the Lockrunner, the Chapel Lantern, the Mist Scholar, the Briar Guide, the Last Song). One tap fills class, species, background, skills and gear as a draft the player can change; their name stays.
- **📒 The ledger** (Night tab or the palette; `ui/ledger.js`, with ChatGPT's `engine/field-surveys.js`, `camp-bonds.js`, `town-bounties.js`, `supply-runs.js`, `party-votes.js` and their data): five DM tools in one sheet.
  - **🔎 Surveys:** details to stage at the village, the woods and three more places; tick each when the party notices it, and the full set unlocks a lead. "Send the field notes" puts what they've found on their phones.
  - **🔥 By the fire:** give an allied NPC an outlook (Keeper, Sworn, Wayfarer), record the choices they witnessed, and after a long rest a scene of friction, trust or bond is offered; its opening line can go to the table screen.
  - **⚖ Bounties:** an offence in Barovia, Vallaki or Krezk counts once a witness reports it; the town questions, detains or hunts by the total; a wanted notice can go on the screen; the fine comes out of the hero's purse, or a pardon.
  - **🛞 Supply runs:** a wagon hauls timber, stone or salt between two holdings along the valley's roads (a quote first: hours and the chance of trouble). It arrives as the valley clock passes its hour, or goes missing: a rescue scene, then the crew and cargo saved or written off.
  - **🗳 A vote:** a question to the heroes' phones, one ballot each (abstaining allowed; the DM can vote for a hero with no phone), the result on the screen.
- **🚪 Going inside** (`engine/interiors.js` and its data, by ChatGPT; `game/interiors.js`, the `interior` template in `engine/generator.js`): on a village or town map, the Maps tab lists the buildings ("🏠 Buildings"), each with "🚪 Go inside". The building's kind comes from its name and shape (tavern, church, mansion, shop, mill, tower, barn, hut, hall, longhouse, cottage, house); its inside is built storey by storey (cellar, ground floor, upper floors), each a map floor with its rooms, doors, stairs and furniture, and the party comes in at the front door. The same building always has the same inside; the village waits on the shelf (Maps tab → Go to go back).
- **🎭 The people's lives** (`engine/people.js` and its data, by ChatGPT; `game/folk.js`): every one of the folk has a life: a name, a look, a voice to play them with, what they want, fear and hide, and ties to their neighbours (who they love, owe, hate, fear, serve, inform on). The DM's card for them shows it all (🎭 voice and look, wants and fears, 🤫 the secret, 🔗 ties, 💡 a hook), and the first meeting reads them in. Newcomers get a life of their own. Players never receive any of it.
- **😱 Fear** (`engine/horror.js` and its data, by Codex; `ui/horror.js`): Night tab → 😱 Horror check (or the palette) when the dead rise, a friend falls, the Count arrives, the Seep grows, a betrayal, a child in danger, the impossible. Each hero who saw it makes a Wisdom save (advantage if they've faced it before; His Gaze above 5 adds to the DC). A small fail frightens them for a minute; a worse one leaves a mark until a long rest; the worst a lasting mark (Keep the Lamp, Black Water, Open Door…), with a small rule (disadvantage on a skill in a moment, no long rest without a light, a save to enter water) and a cure: a night at a holy place, a ritual, a service, facing the source, or *Greater Restoration*. Marks show on the party list; a seated player gets the mark's line on their phone. Optional stress: three fails since a long rest and the next leaves a lasting mark; a meal, a prayer, a song or a friend's hand eases it. At Gaze 7+ the Count may whisper through some marks, once a session.
- **👥 The mob** (`engine/mobs.js` and its data, by Codex; `ui/mobs.js`, crowd figures in `render/folk.js`): Night tab → 👥 A mob (or the palette). Raise one from any SRD statblock (thirty zombies, fifty bats), or "🔥 A rising": the village with a leader, a grievance, torches and a demand, to talk down or face. It stands on the map as a crowd of figures round the selected creature (the risen dead, villagers with torches and pitchforks, the watch, dark shapes); players see the crowd, not its hit points. It attacks a hero without thirty rolls (only the members who can reach, no more than fit round them), a blow kills members one by one and an area hits every member in it, and it checks morale as it thins or when its leader falls. The dead never break, except to Turn Undead.
- **🎻 The Soundscape** (`ui/soundscape.js`, by Muse): the DM's sound board (🎻 in the top bar): layers of sound made in code, scenes, one-shot cues that reach the players' phones; "Let the map choose" hands the ambience back to the map.
- **🗣 Talking, and 🏃 the chase** (`engine/social.js`, `engine/chase.js` and their data, by Codex; `game/folk.js`, `ui/chase.js`):
  - **Talking.** The DM's card for one of the folk shows how they feel about the party (friendly, indifferent, hostile, or terrified: no help at all until what they fear is dealt with), darkened by his Gaze and coloured by what they remember. Persuade, deceive, intimidate, bribe (5 gp from the hero's purse), perform or read them (their want and their fear): the selected hero rolls against the SRD's bands, a good result warms them, a bad one sours them, an intimidation is witnessed (and the Count's eyes may report it). They remember: a rescue keeps someone friendly for weeks; a found-out lie lingers; a promise is a debt that never fades.
  - **The chase** (Night tab → 🏃 A chase, or the palette): pick who runs and who follows from the creatures on the floor and the ground (from the map's look; the light and the weather from the valley's). Round by round each runner runs, dashes (past their free dashes, a Constitution check or exhaustion), hides (only with a lead and cover: woods, night, mist), knocks something down, helps a slower friend, or gives up; the ground throws up its own Barovian trouble each round. It ends when they get away or are caught: "⚔ Fight" rolls initiative.
- **⚔ The garrison, and 💰 the hoards** (`engine/garrison.js`, `engine/hoard.js` and their data, by Codex; `game/garrison.js`): a planned site lives.
  - **Stock the site** (Maps tab, on the site's card): the plan's fights become creatures in their rooms, each group with a posture: on guard, asleep, in its lair, at a ritual, on patrol.
  - **A fight raises the alarm.** When a fight starts on a stocked floor, the noise spreads along the floor's ways (a closed door muffles it, a secret one more). The DM gets a card: who heard, runners sent, allies on their way and when they arrive, rivals waiting to pick off the winner, and the beaten falling back. "⚔ Bring them in now" sets the arrivals in the room and into the fight. When the fight ends the garrison calms, back at their posts and warier.
  - **Hoards.** Every room the plan gives treasure has a hoard, by who holds it: coins for the party's level, SRD items no rarer than their level allows, invented valuables; grave goods for the dead, things half-rotted by the Seep, the Count's tithes (one item marked as his: taking it raises his Gaze). The keys the plan's locks name are in the rooms that keep them. The room card shows the hoard; "Give to the party" shares the coins among the heroes on the floor and puts the things and keys in a pack.
- **🧩 Puzzles** (`engine/puzzles.js` and `src/data/puzzles.js`, by ChatGPT; `game/puzzles.js`, `ui/puzzles.js`; picture: `docs/screens/puzzle-mirrors.jpg`): the DM sets a puzzle in a room from the Build tab (Selected room → kind and difficulty → 🧩 Puzzle): bells to ring in order, mourning statues to turn (each turns its neighbours), seals of symbols to set from the clues, a riddle door, silver panes to turn until the light finds the eye, and a scale to load with the right gifts. Every one is solvable. When the room has a door, the puzzle holds it locked until it's solved.
  - Heroes standing in the room get the 🧩 button and work it from their phones; the DM's app checks each move (their own hero, in the room, on their turn in a fight) and plays it.
  - A wrong move may set off a trap (darts, a pit, gas, a blade, an alarm): the DM gets a card to resolve it.
  - The DM's sheet shows the answer, three hints to give for a good check, Reset and Remove. Players are sent only what the puzzle shows, never its solution.
- **The Deep Caverns** (`engine/caverns.js` and `src/data/caverns.js`, by ChatGPT; picture: `docs/screens/caverns.jpg`): a template of true caverns, grown by cellular automata, not built: a warren of side passages, a black lake with a shallow rim (deep water can't be crossed; the rim is difficult ground), a drop crossed by a single bridge, and a great hall. The wide places are the rooms (named and typed like any other), the stairs line up from floor to floor (a passage is dug when the way down above lands on rock), and everything joins up from the way in. The vaults and the room features leave them alone. (Floor data: `cavern`, the preset; `necks`, the narrow gaps between wide places.)
- **Set pieces** (`engine/vaults.js`, `src/data/vaults.js`, by ChatGPT): fourteen hand-designed rooms drawn as small maps: the Listening Niches (a crypt of coffin niches), the Drowned Offering (stepping stones across black water to an altar), the Missing Catalogue (a library half fallen into a chasm), the Bellless Drop (a pit with a ledge round it), the Rent of Iron (cages in stone bays), the Broken Compass (salt lines and braziers) and more. A generated floor stamps one into a big enough plain room now and then (never the same one twice on a floor), turned and placed so every way in, the stairs and the middle stay joined up; the room takes the set piece's name and read-aloud, and the features and the furniture leave it alone. The DM puts one into any plain room from the Build tab (Selected room → 🏛 Set piece; undo takes it out).
- **Every generated room is furnished** (`engine/dressing.js`, kits in `src/data/dressing.js`): by its type (a crypt's coffins and sarcophagi, a shrine's altar and pews, a treasure room's chests, a Seep nest's growths and black puddles, a sanctuary's brazier and salt) and by its floor (the mine's rails, carts, pit props and silver ore; the ossuary's bones; the mill's sacks; the cellar's barrels; the wreck's hull plates). Wall pieces stand with their backs to a wall, doorways, stairs and doors stay clear, nothing overlaps, and big rooms get more. Rooms in **the Narrow House** become bedrooms, a library, a dining room, a parlour, a nursery (cradle, dollhouse), a kitchen and servants' rooms; in **castles** and **Argynvostholt** a great hall, a chapel with pews and an organ, a library, bedchambers, an armoury, a gallery of statues and the cells — each named to match, each use once a floor before any repeats.
- **New props**: bookshelf, wardrobe, writing desk, cradle, dollhouse, throne, banner, suit of armour, pew, pipe organ, statue, sarcophagus, cobwebs, cage, rack, mine cart, rails, silver ore, pit props, pale fungus, black puddle.
- **Read-aloud for every room** (`src/data/descriptions.js`): a line from what the room is and a line from the air of the floor. The Dungeon tab shows it (editable) with **📜 Read aloud**, **🪑 Furnish** and **✕ Clear furniture** per room, and **Furnish empty rooms** / **Describe rooms** for a whole floor (older saves, hand-drawn rooms).
- **Room prompts**: the first time a hero walks into a room, the DM gets *"📜 The party enters the Nursery — Read it aloud / Not now"* at the top of the screen (Dungeon tab → Room prompts to turn it off). Players never receive the read-aloud text or room names until it is read.
- **Candles and fires give light**: the nearest few candelabras, braziers, hearths, lanterns, lamp posts, campfires and altars light the room around them with a flicker (4 lights on Medium, 8 on High, none on Low).
- **Weather you can see**: rain, drizzle, sleet or snow falls on outdoor maps when the day's weather says so (the Dark Lord desk, or the weather rolled for a journey); players see it too.
- **Day and night outdoors**: on outdoor maps the valley's clock sets the light — grey day, dim dawn and dusk, dark night.
- **Each place sounds like itself**: under the drone, rain on outdoor maps when it's raining (wind when it isn't), a crackling hearth in the tavern, slow drips in stone halls, deep water in the Undertow, the cellars and the Bloom.
- **Search the furniture**: a hero who searches next to a chest, coffin, sarcophagus, desk, bookshelf, wardrobe, crate, barrel, sack, cradle, dollhouse, altar, cage, mine cart, ore or Vistani wagon opens it — one roll on its table in `src/data/loot.js` (coins, potions, letters, keys, scrolls, salt, garlic, and the odd thing that is still warm). Lines starting "DM:" go to the DM alone (the occupant opens its eyes; a child hiding in the wardrobe); everyone else sees only that something isn't right. Each container opens once.

## v0.7 — multiplayer you can rely on (Phase 6, done)

- **Phones that sleep come back on their own.** A player whose connection drops (phone locked, Wi-Fi blip, the DM reloading) reconnects by itself: it backs off (1, 2, 4… 30 s, a little random), tries again the moment the phone wakes or comes back online, and keeps a 5-second heartbeat so a dead connection is noticed. Their name, secret word and seat come back with them. The badge says *reconnecting…*; after a few minutes of nothing, the Hero tab offers **↻ Try again**. When the DM closes the table, players are told.
- **Joining before the DM is ready works**: the start page stays up with a status line ("Waiting for the DM to open table HX7Q…") and keeps knocking.
- **The table keeps its code.** The DM's code is remembered in the browser for 12 hours: reloading and choosing *Return to the table* reopens the same table, and everyone's phone finds it again with no one typing anything. (The server can remember the old page for up to a minute; the app keeps retrying the same code before giving up and picking a new one.) If the DM's own link to the signalling server drops, it re-registers by itself; players already at the table never notice.
- **Seats are remembered by who you are** (name + secret word), DM-side, so a player always gets their hero back — even one the DM seated by hand. Someone typing a hero's name can no longer take a hero that's locked to another player's secret word.
- **The DM's copy of a sheet wins** when it's newer (levelled up or edited at the table), and edits reach the player's browser straight away.
- **Players' browsers no longer receive secrets** (`engine/redact.js`): only the explored map plus one square of edge (everything else is solid rock to them), no secret doors or unfound traps, no room types or notes, no names of floors they haven't seen, monsters only while the party can see them — and then without HP, AC, attacks or hidden flags — and a blank *something unseen* for hidden monsters in the fight. The Shift and Whim tables stay home, and DM-only log lines (🔒 in the DM's log: what a noise woke, rolled encounters, what waits on the road) aren't sent.
- **Invite link**: Table tab → 📋 Copy invite. It opens the player's door with the code filled in (and carries the relay server setting).
- **Your own relay server** (Table tab → Relay server): host, port, path, key, https, plus an optional TURN server for phones on mobile data. **Test** checks it answers. Run one with `npx peer --port 9000 --key dreaddelve` (any PeerJS server works).

## v0.6 — deeper rules (Phase 5, done)

- **Players roll from their own device.** A player selects their hero and taps an attack, a spell or a feature, then a target. The DM gets a request at the top of the screen: **✓ Roll it**, **▲ Adv**, **▼ Dis** or **✕ No** (the player hears "the DM says no"). The DM's app does the rolling, so every screen gets the same card. **Table tab → Players roll freely** skips the approval. In a fight a player can only act on their own turn.
- **Spell slots and class resources** on every hero from the creator: slots by level, pact slots, Rage, Bardic Inspiration, Channel Divinity, Lay on Hands (5 HP a tap from the pool), Wild Shape, Second Wind, Action Surge, Indomitable, Focus Points, Sorcery Points, Favored Enemy (a free Hunter's Mark), Arcane Recovery and Magical Cunning (slots back), Heroic Inspiration, and Hit Dice. Casting spends the lowest slot that fits (and refuses when none is left). Slots show as pips on the hero's card; the DM can nudge any of them ± on the Tokens tab. **Rage** halves bludgeoning, piercing and slashing damage and adds rage damage to melee hits. Buff and utility spells now have buttons too (they show a card and spend the slot); Divine Smite lands as radiant damage (+1d8 against the undead); Lesser and Greater Restoration clear Seeded, Blinded, Paralyzed and Poisoned.
- **Rests**: Tokens tab → ☕ Short rest (short-rest features back; one charge of the one-a-rest ones) and 🌙 Long rest (full HP, everything back, conditions gone except Seeded). Making camp on the road is a long rest.
- **True line of sight** (`lineClear` / `canSee` in `engine/grid.js`): a square is seen if a straight line reaches it from the viewer's square (to its middle or near a corner) without crossing rock, a building, a tree or a closed door, out to 60 ft. (a token's own `sight` in squares overrides it; Blinded is 1). Buildings and trees cast real shadows in the villages and woods.
- **Legendary and lair actions** (`src/data/legendary.js`): the Count, Saint Andral (both forms), the Budding Mind and the Undertow. Their card shows the legendary actions left this round (back at the start of their turn) with a button for each — attacks then ask for a target — and **🛡 Legendary Resistance** (3 a day). When a lair creature is in the fight, each new round puts a **🏰 Lair** button in the initiative list: one lair action on initiative 20, never the same one twice running.
- **Encounter generator** (Beasts tab → Encounter; `engine/encounter.js`): low / moderate / high, any creatures or one family. The budget is the 2024 XP budget for the party's levels (from their sheets, or the session's level), raised by his Gaze (×1.06 per step above 1); at Gaze 4+ his own creatures turn up more often. A leader plus its kind, no bosses, at most two per hero. **Place on this floor** drops it in a room away from the party.
- **Noise carries** (`game/noise.js`): starting a fight, forcing a door, a trap going off, and thunder or fire spells with an area wake creatures nearby and on the floors above and below (very loud ones two floors away). The DM sees a red ping where the sound arrives on the other floors and a toast of who heard it. **📢 Noise** in the dock makes a noise wherever you tap.
- **Difficult terrain** (`f.rough`): costs 2 squares to cross; movement and the reach glow follow it (it takes the cheaper way round). **Build tab → ≋ Rough** paints it (start a stroke on rough ground to clear it). Berez's banks are mud. Drawn as dark wet ground with stones.

## v0.5 — the Valley: a Barovian overworld

- **The Valley tab** (DM) shows a map of Barovia: 16 places (the Mist Wall, the Gates, the Village, the Gallows Crossroads, Castle Ravenloft, the Iron Coffin, Tser Pool, Old Bonegrinder, Vallaki, Lake Zarovich, Argynvostholt, Berez, the Wizard of Wines, Krezk, Yester Hill, the Lonely Tower) joined by 15 named roads, paths and trails, with forests, the river, the lakes and mist around the edge. A lantern marks the party; places they haven't reached are dim. **⤢ Enlarge** opens it big.
- **Travel.** Tap a place, then **Set out**: the app finds the way along the roads and builds it as a chain of maps (one per stretch of road, at most six), with the party at the start. Each stretch is generated from modules (`src/engine/overland.js`): a winding road with bends, sometimes a river and a bridge, and roadside set pieces (a wolf den, a scarecrow field, a hanging tree, roadside graves, an abandoned Vistani wagon, a wayside shrine, a raven's tree, a black pond, a lonely farmstead, standing stones, a bank of mist, a fork that wasn't there). The road's **shape** is seeded by the road, so it's the same road every time; **what's on it** is rolled per journey from `ROAD_EVENTS` (wolves, the Count's hounds, ghouls dragging a coffin, the Mist Thing, a rider in fine clothes, the Bloom once it's loose…), and the Gaze unlocks the nastier ones.
- **The road's events** are violet runes on the map (DM only) and cards in the Valley tab: 📜 read it out, ⚔ spring it (drops the creatures there), ◎ show it, ✓ done. **✦ Something on the road** rolls a new one somewhere ahead of the party.
- **Arriving.** The last stretch ends at the destination's landmark: the Gates with their headless guardians, the village street in the mist, the gallows at the crossroads, the Vistani camp and its pool, the windmill, a palisade town with its gate, the burned furrow and iron plates of the crash, a castle gatehouse, a lake jetty, a burned hall, a drowned hut, vineyard rows, a ring of stones, a tower in a tarn. **Arrive** marks it on the map and reads the place out; **Enter** builds the place's own map where there is one (the Village → the Village of Barovia, Old Bonegrinder, the Iron Coffin, Vallaki → Saint Andral's, Castle Ravenloft).
- **Sessions know where they happen**: the Story tab shows a 🧭 link to each session's place.
- **A map for every place** (`src/engine/settlement.js`): procedural villages (main street, square and well, the church on a rise with its graveyard and the stairs to its undercroft, walk-in tavern and shop, the burgomaster's house, streets of houses and back houses, the Narrow House at the edge of the Village of Barovia), a palisade town with gates (Vallaki — or Saint Andral's, sessions 8–10), a stone-walled village with the abbey road (Krezk), a drowned village of huts on islands and causeways (Berez), the Vistani camp with the reader's tent and the pool (Tser Pool), the vineyard, press house and storehouse over the wine cellars (the Wizard of Wines), a lakeshore with a walkable jetty (Lake Zarovich), the stone ring on Yester Hill, a three-floor tower on an island in a tarn, Argynvostholt (a burned hall), and Castle Ravenloft. The Gates, the crossroads and the Mist Wall use the road's landmark as a map of their own. Layouts can mark stone-wall squares (`masonry`) and bare squares (`clear`, for a palisade prop).
- **Share the map with the table**: players get a Map tab with only the places they have reached, rumours ("?") of the places next door, the roads between, the lantern, the day and the weather.
- **Time and weather**: each stretch takes 2–4 hours (road, path, trail); arriving moves the clock on (Day N · dusk); each journey rolls Barovian weather onto the Dark Lord desk; **⛺ Make camp** passes eight hours, reads an omen, and (at Gaze 3+) brings something to the fire.
- **Build tab → 🏠 Houses**: cottage, house, longhouse, hall, barn, hut, tower and windmill, on bare rock; tap to turn the door, Erase takes it down.
- **Woods**: some of the trees are dead and grey; grass tufts in the clearings and stones on the roads.
- New props: the Gates of Barovia, gallows, scarecrow, mist bank, campfire, Vistani wagon, bridge planks, ravens, palisade, rubble, iron hull plate, rowing boat, standing stone, Bloom growth, vine rows. Floors can carry **water** (rivers, ponds, lakes — impassable, drawn as water rather than trees), solid squares, and windmills and towers among the houses.

## v0.4 — a new campaign: Session 0, Strahd's Gaze, props

- **The threshold.** The start page is now the Dark Powers' invitation: a slow crimson spiral, drifting fog, a pair of eyes that open now and then, and lines in their voice. Two arched doors: *Take the Count's seat* (DM: continue, **Begin Session Zero**, or pick any dungeon from Foundry-style world cards) and *Accept the invitation* (players: sign in, hero cards, join with the code). It remembers which door you used last.
- **Strahd's Gaze replaces the Dread** (top bar, 1–10; still `state.dread` in code and saves). How closely the Count is watching: thicker mist and redder light as it rises, and in combat his creatures (the Barovia family) regenerate and hit harder, the fallen get up as his zombies, the land rearranges itself, and from 8 his voice charms one hero each round (Wisdom save). Rename or rewrite levels in the **Gaze tab**.
- **The Whim Die replaces Andral's Grasp Die** (🦇, d4 → d12; kept in `state.grasp`). How he toys with the heroes: a raven, a gift, the mists closing, wolves, an invitation, a charm, bats, a borrowed friend, his hounds, him, and finally the end of the game. It grows once a round when one of his creatures falls, and when the DM presses +. `W` rolls it. Old saves drop the hands' table automatically.
- **Props** (Build tab → 🪑 Props): 48 pieces — tavern furniture, a bar, hearths, barrels, a well, market stalls, carts, a carriage and an overturned one, fallen horses, split salt sacks, pines, dead trees, altars, coffins and more. Tap to place, tap again to turn, Erase removes. Minis climb up onto low pieces and stand on top (tables, crates, beds, altars: difficult terrain to get onto), hop fences, and walk round tall ones (shelves, statues, pillars, hearths), which block movement. No prop blocks sight. The room dresser never lets a tall piece wall off part of a room. Saved with the delve and in floor JSON.
- **Outdoor floors.** Themes can set `walls:'trees'` (the edges are forest, several rows deep) or `walls:'mixed'` (walls next to indoor rooms are buildings, the rest is forest). Floors can carry solid **houses** with gabled roofs, chimneys and lit windows. Overland exits get a soft beacon instead of a stairwell, and named buttons ("▼ Take the Old Salt Road").
- **Hand-built maps in templates.** A template floor can carry a `layout` (rooms, paths, doors, houses, props, exits) instead of being generated — see `layoutFloor` in `src/engine/generator.js` and `src/data/session0.js`.
- **Session 0 — Salt for the Lantern & Ladle.** The salt carriage never arrived. Three furnished maps: the Lantern & Ladle tavern (common room, kitchen, larder with empty salt crocks, the Snug, stable yard, stables), the village of Hollin's Ford (market square, chapel, provisioner, smithy, cottages), and the Old Salt Road (wayshrine clearing, the overturned carriage in a ring of spilled salt, the Mist Wall). New faces (Marta Holloway, the stranger in the Snug), a wolves encounter, and a **salt** rule: the Bloom is wet and salt dries it. A new clock, *The salt runs out*.
- The tribute from the earlier campaign was removed for this new one (it's in git history). The GitHub Pages workflow was removed now that the site is on Vercel.
- Fixed: the moon and sky light never dimmed with the Gaze (a comment had swallowed the code), and lighting now eases at the same speed at any frame rate.

## What v0.2 does

Everything from v0.1 is still there: seeded multi-floor generation, the Tilt/Top/Stack views, Dread 1–10, the Shift, 16 horrors with Grok prompts, initiative and attacks, multiplayer with fog of war, art standees, autosave and export. On top of that:

### Phase 1 — Made it yours (done: Flood-style Seep campaign)
- **Dread levels 1–10 renamed and given rules.** The levels track the Seep's infestation: Uneasy Gloom → Damp Stone → Spore Drift → Weeping Walls → The Tide Stirs → Shifting Halls → Biomass Bloom → The Seep Rises → Choir of the Taken → Reality Collapse. Each level has read-aloud text and **automatic effects in combat**: Seep regeneration, a Seep to-hit bonus, a chance each round that a Seepling buds, a chance each round that unclaimed corpses get taken, and the Shift chance. Rename or rewrite any level in the **Dread tab**.
- **Full statblocks** for the Monstrosity of Hands (CR 9) and Saint Andral (CR 21). Andral gets a second phase, *Saint Andral, Half-Taken* (CR 22), which triggers automatically at half HP. Both bosses have legendary and lair actions.
- **New Seep creatures:** Husk-Templar (CR 4, a taken church knight), the Budding Mind (CR 10, the proto-mind), and the Reliquary Colossus (CR 12, the juggernaut form). Each has its own 3D mini. That makes 22 creatures.
- **Seep mechanics that run on their own:**
  - *Host Seed:* a Seepling latches on when it hits. If the host dies while it's latched, the host rises as a Husk next round unless healed first; a fallen PC becomes "Husk of Gribbles".
  - *Pack Tide* gives advantage automatically.
  - *Burst Sac:* any single hit of 5+ pops a Seepling.
  - *Unfinished Death* now also ends to fire, not just radiant.
  - *All Flesh Returns* heals the Undertow when Seep die near it.
  - *Overmind Link* stuns the floor's Seep when the Mind dies.
- **On-hit saves and conditions:** attacks carry an `on:{save, dc, cond}` field, such as the Bellmouth's paralysis, Sinew Line's restraint, and Silver Cough's blindness. Conditions show on the minis and the cards, count down by round, stop movement (restrained, grappled, paralyzed, stunned), and grant advantage or disadvantage automatically.
- **The d100 Shift table.** Every Shift rolls d100 and applies a row: rewire, rooms swap, forgetting halls, doors lock or fly open, a room becomes a nest, the stairs wander, hidden traps grow, the party is scattered, and more. The whole table is plain text you can edit in the Dread tab, or use the "roll" box to call a specific result.
- **The Grasp Die** (d4 → d12) escalates Andral's hands. It grows when Hands die (unless radiant killed them) and shrinks when the Monstrosity dies. It auto-rolls at round end while hands are present, and the Monstrosity makes it roll twice and keep the higher. The 12-row Grasp table is editable too. The ✋ badge in the top bar opens it.
- **Party:** Gribbles, Mulan, Milson, Alexander and Vlad gained *Tools* (lockpicking/disarm bonus) and *Passive Perception* (spots traps and secret doors). **Their numbers are still placeholders.** Put the real sheets in the Tokens tab.
- **Bestiary editor:** ✎ Edit on any creature opens its statblock as JSON. *Save* overrides it in this delve; *Save as new creature* adds one. Edits travel with the save and reach players.
- **Copy every Grok prompt** in one click (Bestiary tab).

### Phase 2 — Build floors by hand (done)
- **Build tab** (or press **B**). Its tools sit in the dock:
  - **Room:** drag a room to move it (tokens, traps and stairs come along, and the floor below follows the stairs); drag a corner to resize; drag on bare rock to draw a new room; tap a room to select, rename, retype, populate or delete it.
  - **Hall:** trace a corridor with your finger or mouse.
  - **Door:** open, closed, locked or secret.
  - **Trap:** Hinged Floor (drops you a floor), Silver Wire, Spore Vent (spawns Seeplings), Drowning Font, Bone Grinder, Tolling Bell (Dread +1 and alerts the floor), Grasping Floor (rolls the Grasp Die), Collapsing Shaft.
  - **Stairs:** move them; the next floor lines up.
  - **Erase**, **Dig**, **Fill** (drag to paint), and **Undo** (Ctrl+Z).
- **Auto-link on/off.** Turning it off freezes the generated corridors into hand-drawn ones you can erase and redraw. The Shift then stops rewiring that floor but keeps doing everything else.
- **Doors in play:** closed doors open as you walk through and block sight; locked doors need a Pick (Tools vs DC) or a Force (noisy: it alerts the floor); secret doors look like wall to players until found.
- **Traps in play:** they fire when a party member steps on them. Heroes whose passive Perception beats the trap's DC spot it on their own and stop before walking in. **Search** actively checks 15 ft; **Disarm** uses Tools, and failing by 5 or more sets the trap off. Players only ever see traps they've found.
- **Templates:**
  - *The Descent of Saint Andral*
  - *Castle above, crypt below, mine under that* (chapel → ossuary → silver vein)
  - *Outbreak* (pre-populated; Budding Mind in the Womb, Undertow at the bottom)
  - *Andral's Labyrinth* (small rooms, many locked and secret doors, double traps)
  - *Blank stone* (build by hand)

  There are three new floor looks: the Chapel, the Ossuary Deeps and the Budding Womb.
- **Populate** a floor or a single room from its theme's denizens. **Add a floor** below the bottom, or remove the bottom one.
- **Import maps.** The importer accepts Battle Table JSON and any grid JSON, whether cells are numbers, strings, booleans, objects or a sparse `{x,y,type}` list. It picks up rooms, doors, traps, stairs and tokens (matched to the bestiary by name). It also takes **ASCII**: `#` rock, `.` floor, `+` door, `'` open, `L` locked, `S` secret, `^` trap, `>` down, `<` up, with `=== Name ===` between floors. You can **replace this floor** or **import a whole delve**. Stairs are re-aligned so the stack still lines up, and the import card lists anything it changed.
- **Export a floor** as ASCII (to edit in a text editor and paste back) or as JSON.

  > ⚠ I didn't have a sample Battle Table export to test against. If yours isn't recognized, drop one file in this folder and ask Claude Code to teach the importer its format (`src/engine/importer.js`).

### Phase 3 — Split into a project (done)
v0.1's single file is now a Vite project. `npm run build` bakes it back into one HTML file to hand to players.

---

## v0.3 — Curse of Strahd: Flood Edition, Phase 4, and the character creator

### The campaign (Story tab)
- **Sessions 0–10 of Curse of Strahd: Flood Edition**, built from your Battle Table's Dark Lord desk and Bloom bestiary. The premise: an iron vessel fell into the Svalich Woods carrying the Bloom; when it reached the font beneath Saint Andral's in Vallaki, it became the Seep. Strahd did not invite it, and that is the whole of his interest in it.
  - **0:** Session zero.
  - **1–2:** The Narrow House.
  - **3:** The Village of Barovia, and the Bloomed chapel.
  - **4:** Tser Pool and the cards.
  - **5:** The Iron Coffin.
  - **6:** Old Bonegrinder.
  - **7:** Vallaki.
  - **8:** The Bones of Saint Andral.
  - **9:** Beneath Saint Andral's.
  - **10:** The Hand-Warrens and the Undertow, ending on the Count's dinner invitation.
- **Each session has:**
  - a hook and a premise;
  - what to run from your book, and what the Flood Edition changes;
  - a read-aloud you can push to every player's screen;
  - scenes with checkable beats, a **one-tap dungeon build** and **one-tap encounters**;
  - the faces involved, loot, suggested clock ticks, an ending, levelling, notes, and a print button.

  **Nothing reprints the module** — run the locations from your own book.
- **The Dark Lord desk:**
  - clocks: the Count's patience, the Bloom tide (each quarter raises the Dread), Vallaki riot, Abbey mercy, Heart's rest;
  - places and their states, the gaze, day and weather;
  - the card reading, recorded so it is never lost;
  - Roll the night: omen, roadside, dinner, rumour, stain, plus counsel;
  - the faces, and how the Bloom hunts.

  Players never receive the desk.
- **`docs/curse-of-strahd-flood-edition.md`** is the whole guide as a document (`npm run campaign-doc` regenerates it).
- **52 more creatures** from the Battle Table: the Bloom (Sporeling, Bloom Vessel, Carrier Hulk, Cyst Node, Bloom Stalker, Bloomed Wolf), the Barovian originals (Barovian Wolf, Count's Wolf, Scarecrow Watcher, Night Spawn, Mist Thing, Grave Ghoul, Dinner Guest), and SRD 5.2 undead and folk, with new minis for each.
- **Seeded:** Bloom attacks can seed humanoids, who rise as Bloom Vessels next round unless healed or burned.
- **New floor looks:** the Narrow House, the Svalich Woods, the Iron Coffin, Old Bonegrinder, the Village of Barovia, Castle Halls. Each has its own campaign template.
- **Battle Table import:** real Battle Table saves come across. Levels become floors, pieces become rooms with shared walls, connections become doors, secret doors and openings, stairwells become stairs, and the roster lands on its level.

### Phase 4 — Make it beautiful (done)
1. **GLB models:** creature, hero and dungeon-kit (wall and floor) slots. They are kept in the browser's IndexedDB and sent to players; animations play.
2. **Textures:** procedural per floor look, with bump maps and wet roughness. Nothing to download.
3. **Post-processing:** bloom, film grain, vignette and colour fringe that worsen with the Dread. Torch shadows on High. Quality is set per device in the Table tab.
4. **Sound:** synthesised. A drone that thickens with the Dread, plus grinding on the Shift, bell tolls, hand-skitter, door creaks, trap clicks, hits and misses, Bloom bursts and whispers. The DM's sounds play on every player's device.
5. **Animated minis:** swaying tendrils and fingers, hands that climb walls, breathing, prowling wolves.

### The character creator (done)
- **On the start screen**, players use **Create a character**: SRD 5.2, 12 classes (each with its SRD subclass), 9 species, 4 backgrounds, levels 1–10.
  - Ability scores by standard array, point buy, manual entry, or 4d6.
  - Ability score increases, skills and expertise, armour, shield, weapons, fighting style and invocation.
  - Spells, with cantrip and prepared limits; subclass and species spells are added automatically.
  - A portrait, and the Session Zero questions (who they'd go back for, what they're ashamed of, why they walk into the fog, the smell of home).
  - A live character sheet as they build.
- **Heroes are kept in the player's browser.** When they join a table, the sheet is sent to the DM: the token appears with the right AC, HP, speed, initiative, per-ability saves, passive Perception, attacks, and castable spells.
- **Signing in.** Players type a name and a secret word on the start screen. The DM's campaign save remembers which sheets belong to whom (only a key made from the word is stored, never the word).
  - Next session, on any phone or computer, they join with the same name and word and choose **★ My characters at the DM's table**. With one character they're seated straight away; with several, they pick from their Your hero tab, which can also make a new character mid-session.
  - Their sheets are copied back into that browser, including any changes the DM made.
  - Locked sheets (🔒) can't be taken by someone else typing the same name. In Characters the DM can change a sheet's player, or **Unlock** it if someone forgets their word.
  - This is table-level privacy, not real accounts: there is no server, so the DM's browser (or an exported save) is where the characters live. Export the campaign now and then as a backup.
- **The player can level up** from their Your hero tab, and the DM's token updates while keeping damage.
- **The DM's Tokens tab → Characters** keeps every sheet in the campaign save. From there you can open it, edit it, place it, or create characters yourself.
- **New campaigns start with an empty party** (tick the demo-party box for Gribbles and friends).
- **Heroes' spells are buttons** on their card: save spells, area spells centred on a target, heals and auto-hits all resolve with the hero's own DC.

### Phase 5 — Deeper rules (done — see v0.6 above)
Still open, for later: concentration, upcasting damage, reactions (Shield, Hellish Rebuke) as prompts, auras as terrain (the Monstrosity of Hands, the Bloat-Mourner's slick trail), and a "Dread Zone switch" that brings back the old Dread levels and the Grasp hand when the campaign goes deep.

### Phase 6 — Harden multiplayer (done — see v0.7 above)
Later, maybe: a self-hosted relay in this repo (a tiny PeerJS server on Vercel/Fly), spectators (a read-only TV view that joins like a player), and end-to-end checks that players can't send moves for tokens they don't own (the DM's app already refuses them).

---

## Code map

```
index.html              page markup + all CSS
src/main.js             boot + the render loop (fog, flicker, mist, whispers)
src/debug.js            window.DreadDelve console handle (also used by the smoke tests)
src/util/core.js        dice, seeded random, tiny event bus
src/util/qr.js          invite links as QR codes (qrcode-generator)
src/game/library.js     your books in this browser (IndexedDB): merge at start-up, share the creator's part with the table, look up
src/util/wake.js        keep the TV and card-only phones awake (Screen Wake Lock)
src/data/               ← the content. Edit freely.
  dread.js              Strahd's Gaze 1–10 (look + rules + read-aloud), whispers, conditions
  legendary.js          legendary actions, Legendary Resistance and lair actions
  props.js              PROPS (furniture & scenery for the Build tab), footprints, which ones block / can be climbed / hopped
  objects.js            what furniture is made of (AC, HP), how heavy, what opens or topples, hidden-stash text
  session0.js           Session 0's hand-built maps: tavern, village, the Old Salt Road
  barovia-map.js        the Valley: places, roads, and what the road throws at travellers
  bestiary.js           FAMILIES, BESTIARY, default party
  monster-play.js       (Codex, generated) SRD creatures' breath weapons and save actions, Legendary counts, condition timing
  spell-effects.js      (Codex, generated) how a spell's condition ends: repeated saves, what breaks it, how long
  looks.js              forged minis' parts, palettes, class styles and creature presets
  npc-starter.js        names, quirks and wants for Roll an NPC
  themes.js             floor themes (+ denizens, Grok prompts) and TEMPLATES
  rooms.js              room types & names, TRAP_KINDS, DOOR_STATES
  tables.js             the d100 Shift table and the Whim Die table (+ the effect list)
src/engine/             pure logic: no DOM, no Three.js, unit-tested
  state.js              state + ui, token factories, newState
  generator.js          floors, rooms, corridors, carve(), doors, traps, stairs, populate
  caves.js              dug floors: ragged rooms and wandering tunnels, always joined up (cavify)
  features.js           a room's own thing: flooded, a chasm with a rope bridge, a ceiling fall, pillars
  nemesis.js            the Count's Court: named servants with ranks, strengths, weaknesses, memory; the court's moves
  defenses.js           (Codex) resistances, immunities, vulnerabilities from a stat block, applied part by part
  inventory.js          (Codex) the pack: items, +N variants, equipping and attunement rules, magic bonuses, coins, load
  gear.js               what a hero wears and wields, from the pack; keeps the creator's fields in step
  conditions.js         (Codex) what conditions do: attack and save modifiers, auto-crits, speed, actions, exhaustion
  tactics.js            (Codex) a monster's turn, thought through: planTurn (breathe, focus, flee, keep distance, drag), resistWorthIt
  trade.js              (Codex) a seller's day of stock, haggling, buying and selling; the folk's troubles and how they're settled
  folk.js               (Codex) the valley's people: populate a place, a step of their day, witnesses, the Count's eyes reporting, rumours
  grid.js               movement (difficult terrain), line of sight, passive Perception
  importer.js           Battle Table / grid JSON / ASCII import, ASCII & JSON export
  tables.js             roll-table parser
  overland.js           the Valley: routes, journeys, and procedural stretches of road from modules
  encounter.js          XP budgets and the encounter generator
  look.js               a figure's recipe: from a sheet, a creature's preset (varied), an NPC roll; describeLook
  targeting.js          reach and range, cover (grid corner rule), area templates and who they catch
  fight-sfx.js          (ChatGPT) a fight's chiptune sounds: which one for a swing, a landing by armour, a spell, a heal, an act
  fight-summary.js      (ChatGPT) a fight's scorecard, highlights and awards (the victory screen)
  achievements.js       (ChatGPT) 46 achievements and their progress
  bestiary-lore.js      (ChatGPT) what the party knows of each creature, by sightings, fights and kills
  spellfx.js            what a spell looks like (spellLook: its element's colours and motes), how it travels (spellPath), a cone's order (wavesFrom)
  punch.js              how hard a blow lands: hit-stop, slow motion, knockback, camera kick (impactOf, speedAt, moveAt), what bleeds out (bloodOf)
  odds.js               the odds of a blow before it's struck: chance to hit and to crit (advantage, a 1 and a 20), damage on average, the edge in words
  movement.js           dragged routes, threat & opportunity attacks, following in marching order, formations, Close in
  castle.js             Castle Ravenloft's five hand-shaped floors (approach, halls, upper keep, dungeons, catacombs)
  dressing.js           furnishing generated rooms (kits in src/data/dressing.js, read-aloud in src/data/descriptions.js); locks, stashes, shelves over secret doors; doorways kept clear on every map
  objects.js            furniture rules: beside, push / topple targets, damage, what a hero can do with a piece
  maps.js               the map library: who travels, packing a map for the shelf, where the party arrives
  fight.js              who's in a fight, initiative (grouped, surprise, real dice), victory and XP
  checks.js             checks & saves at the table: bonuses from a sheet, a roll against a DC, group checks
  library.js            your books: a compendium export (.prism) → spells, species, backgrounds, feats, subclasses, creatures, items (pure)
  spellcast.js          upcasting (dice per slot level from the higher-level text, extra rays) and the Concentration DC
  settlement.js         the Valley's places: villages, towns, Krezk, Berez, the camp, the vineyard, the lake, the hill, the tower
src/game/               rules that touch the scene and UI
  combat.js             initiative, attacks, damage, death hooks, the fx language, round-end Gaze effects
  shift.js              the Shift (rolls the d100 table)
  whim.js               the Whim Die
  resources.js          spell slots, class features, Hit Dice, short and long rests
  requests.js           players' attack / spell / feature requests and the DM's approval queue
  fights.js             rolling and placing an encounter
  noise.js              noise that carries to nearby creatures and the floors above and below
  moves.js              the party following, groups, Dash / Disengage / Dodge / Stand up, undo, opportunity-attack prompts, arrow keys
  npcgen.js             🎲 Roll an NPC: name, look, line, quirk, want; place as ally or foe
  rooms.js              read a room aloud, furnish by hand, the DM's prompt when the party enters a room
  overworld.js          travelling: set out, the road's events, arrive, enter a place
  outbox.js             the Curtain: what reaches the players' screens waits for the DM (send, edit, drop; per kind)
  court.js              the Count's Court at the table: bringing them on, fights, ambushes on the roads, haunts, a new day
  actions.js            select, move (doors / traps), stairs, falling, doors, search, disarm, floors, dread
  objects.js            open / pick / force / push / topple / smash / swing furniture, stashes, the DM's prop edits
  asks.js               ask the table for a roll: the DM's bar, the phones' prompt, the reveal; notes passed to one player
  night.js              game night: driving the table screen, read-alouds, introductions, handouts, timer, real dice (the d20 prompt)
  maps.js               switching maps (shelve, restore, build), setting up without the party, the players' veil, moving the party
  build.js              Build tools, templates, populate, add/remove floors, import
  rules.js              movement allowance, conditions
  session.js            save / load / export, v1 save migration, undo, changed()
src/render/             Three.js
  scene.js              renderer, camera, lights, tweens, labels
  omens.js              the valley answers the Gaze: mountains, sky, the Mists, ravens, eyes in the trees (and witherLevel)
  floors.js             the ground (rock round the deep places, grass/roads/cobbles outdoors, crops, the land past the edge), walls (stone, boulders or forest), stairs / exits, doors, traps, houses, props, mist, the Shift animation
  props.js              the 3D props, houses with roofs, the instanced pine
  minis.js              procedural 3D minis (SHAPES) + syncing tokens
  effects.js            selection ring, reach glow, pings, bursts, Build overlays
  trails.js             🗡 a swing's arc: a ribbon from the weapon's middle to its tip
  deathfx.js            ☠ deaths by kind: fall and a pool, melt, crumble, fade, scatter, burn
  condfx.js             🌀 conditions on the figures: lying down, see-through, bubbles, bands, stars, shields, runes
  spellfx.js            ✨ spells seen: bursts, cones, bolts, pillars, darts, heals; a flash light kept ready
  punch.js              💥 a blow felt: lunge, hit-stop (worldSpeed, read by main.js), flash, knockback, slash, spray, splashes, kill wisp, screen flash, camera punch-in
  ambience.js           candle and fire light from props, rain and snow outdoors
  living.js             the Living Valley: snow on the wind, rippling blackwater, the Hunger Moss creeping with the Bloom
  forge/                forged minis: build.js (the jointed, sculpted figure), geo.js (shapes, skinning), mat.js (materials, rim light),
                        anim.js (stances, walk, actions, cloaks), studio.js (the creator's live stage, portraits)
  skyline.js            Castle Ravenloft on the horizon of every outdoor valley map, by compass bearing
src/net/table.js        multiplayer: host, join, reconnect, heartbeats, seats by identity, relay settings, invite links
src/engine/redact.js    what players are sent (the delve with the DM's secrets taken out)
src/audio/sound.js      synthesised drone and sound effects
src/data/campaign.js    Curse of Strahd: Flood Edition — sessions, clocks, faces, the night tables
src/data/bestiary-barovia.js  creatures ported from the Battle Table
src/data/srd.js         SRD 5.2 classes, species, backgrounds, weapons, armour; SPELLS = the library + table play
src/data/srd-spells.js  every SRD 5.2.1 spell, 0–9, with full text (generated by scripts/import-srd-spells.mjs; Codex's)
src/data/spell-play.js  the combat fields the table rolls with, over the faithful spell data
src/data/srd-features.js  the SRD text of every class feature, by the names the sheets use (Codex's)
src/data/srd-feats.js   the 17 SRD feats: category, prerequisite, text, flags (Codex's)
src/data/srd-items.js   SRD weapons, armour, tools, gear and 258 magic items (Codex's)
src/data/srd-monsters.js  all 330 SRD creatures in the bestiary format, family 'srd' (Codex's)
src/data/npc-starter.js names, Vistani names, quirks and wants for generated NPCs (Codex's)
src/engine/hero.js      character sheet → stats, attacks, spells, token (pure, tested)
src/game/campaign.js    building session dungeons, placing encounters, clocks, printing the guide
src/game/heroes.js      players' heroes (their browser) and the DM's character roster
src/game/voiceworkshop.js  🗣 the players' hero lines on the DM's side: submit, approve or send back, the approved lines for each hero
src/ui/voiceworkshop.js    🗣 the players' line editor (Your hero → Your voice) and the DM's 🗣 Voices card in the Table tab
src/engine/terrain-dress.js 🌲 the ground pass: which of the terrain pack's pieces dress an outdoor map's treeline, and where
src/game/yard.js           🏮 the Lantern Yard on the DM's side: let heroes in, walk, practise, the Lantern Gate drill, set out
src/ui/yard.js             🏮 the yard from above on phones, the TV and the DM's Table tab; its network messages
src/game/wander.js         🗡 the Wanderer: start, walk, followers, the director's checks, fights with the AI turns, talk, travel, rest, saves
src/ui/wander.js           🗡 the Wanderer's start-page door, HUD, conversation, menu, fight bar; gamepad, keys and taps
src/engine/wander.js       🗡 the director's rules: ambush odds and packs, winning companions over, followers, the road's end, standoffs
src/engine/wander-life.js  🗡 the long road: XP and levels, levelling a sheet by itself, loot, quests, approval, roadside choices
src/engine/pad.js          🎮 a gamepad (or the keys) read as steps and presses: dead zone, repeat, camera-turned stick
src/engine/wander-cam.js   🎥 the follow camera's numbers (orbit, eighth turns, crane, views, glide), the touch D-pad, when the handheld shows
src/ui/handheld.js         🕹 the handheld skin: the shell, its touch D-pad and buttons, the world drawn into its screen, the boot, the Lantern light, its hosts
src/ui/tablehh.js          🕹 the handheld at the table: a seated player's phone as the controller (HUD, D-pad steps, strikes, menu, sheet)
src/ui/followcam.js        🎥 the follow camera (over the shoulder in a fight), seeing through walls and a hit felt, for one hero (the Wanderer's and the table's)
src/game/record.js         🏆 the Wanderer's record: each fight blow by blow (→ the victory screen), achievements, the bestiary journal
src/ui/victory.js, levelup.js, bestiary.js, trophies.js   (Muse) the screens between the fights
src/ui/fightsfx.js         🔊 a fight's chiptune sounds, played from the bus (ChatGPT's engine/fight-sfx.js)
src/ui/hhlife.js           🕹 the handheld's tunes (engine/chiptune.js) and its coach's tips (engine/coach.js)
src/ui/pocketsheet.js      📖 Muse's pocket sheet: the hero's sheet as pages on the handheld's screen (Select)
src/ui/shells.js           🎨 Muse's shells pack and the sticker book
src/engine/coach.js        💡 ChatGPT's coach: one tip that fits the moment, worded for the handheld, a controller or the keys
src/engine/chiptune.js     🎵 ChatGPT's chiptune parser and scheduler (the jingles in data/chiptune.js)
src/render/seethrough.js   👁 the Wanderer's hero seen through walls and trees: a dithered hole added to a floor's materials
src/data/wander.js         🗡 the companions (their sheets, words and likes), their quests and the others, the roadside scenes, the narration
src/net/passport.js        🧭 the tables this browser has joined, and the hero played at each
src/ui/creator.js       the character creator
src/ui/valley.js        the Valley tab and its map (SVG)
src/ui/screen.js        the table screen for the TV (?screen): ribbon, party, follow camera, read-alouds, faces, handouts, lights out
src/render/folk.js      the folk drawn: a hand-painted billboard per role, walking, the spies' glint (DM only); pickFolk for taps
src/game/folk.js        the folk at the table: which floors get them, the step timer, witnesses → the court, talking, the players' copy
src/ui/palette.js       (Muse) 🔎 the command palette (Ctrl+K, /) and the shortcuts sheet (?); registerCommands
src/ui/ghost.js         (Muse) 🕯 Wick, the guide: STEPS (what the DM most likely wants next), placement, Got it / Show me
src/ui/notebook.js      (Muse) 📓 the DM's notebook: tagged notes, search, Tonight's notes
src/ui/trade.js         🛒 the trade window (buy, haggle, sell); src/game/trade.js: stock kept per day, troubles, settling them
src/ui/workshop.js      🔨 the workshop window (parts, preview, crafter, jobs, materials, wagons); src/game/workshop.js: quotes, payment, work, finishing; src/render/workshop.js: the preview
src/ui/holdings.js      🏰 the holding builder in the Build tab + map placement; src/game/holdings.js: founding, placing, drawing modules as props, days of work, raids
src/engine/coins.js     paying and being paid in sensible coins
src/ui/pack.js          🎒 the pack: wear, wield, attune, add, coins (player's hero tab, DM's Tokens tab)
src/ui/cards.js         card only: a player's phone at an in-person game (big buttons, target list, move pad)
src/net/screen.js       the table screen's local wire (BroadcastChannel) between the DM's window and the TV's
src/render/textures.js · post.js · models.js · gfx.js   Phase 4: textures, post-processing, GLB models, quality settings
src/ui/                 hud.js (top bar, dock, cards) · panels.js (tabs) · input.js (taps & drags) · events.js (buttons)
tests/engine.test.js · hero.test.js · overland.test.js · encounter.test.js · redact.test.js · movement.test.js · targeting.test.js · look.test.js · e2e/ (Playwright: npm run e2e)    node --test
```

## Adding a monster
Copy any entry in `src/data/bestiary.js`, or use **✎ Edit → Save as new creature** in the app. The useful levers:

- `shape` picks the mini: seepling, husk, templar, bloat, stalker, quill, bulwark, colossus, mind, undertow, hand, handmass, lich, wraith, bellghoul, weaver, candle, dwarf or vampire. Ask Claude Code for a new one if none fit.
- `attacks[].on` is a save-or-condition on hit, e.g. `{ save:'con', dc:12, cond:'paralyzed', rounds:1 }`. `latch:true` latches on (Host Seed).
- `pack:true` gives Pack Tide advantage.
- `specials` are buttons on the creature's card, written in the fx language:
  - `spawn:husk:2@corpse` (the `@` part is optional: `near`, `party`, `nest`, `corpse` or `random`)
  - `aoe:2:con:12:2d6:poison:poisoned` (radius in squares, save, DC, damage, type, condition); `aoeall` hits allies too
  - `party:str:13:1d6:bludgeoning:restrained:random` (the party on this floor saves; the condition can be `pit`)
  - `condall:seep:stunned:1` · `heal:2d10` · `heal:seep:2d10` · `shift` · `dread+1` (Gaze) · `whim:roll` · `whim+1` · `morph:quill` · `alert` · `whisper`
- `hooks.onDeath`, `hooks.onTurnStart` and `hooks.onBloodied` use the same fx language, plus `divide` and `unfinished`.

## Prompts that work well with Claude Code
- "Read DREAD-DELVE-ROADMAP.md. Put in the real stats for Gribbles: [paste sheet]."
- "Here is a Battle Table export [file]. Make the importer understand it."
- "Add a new monster: [paste your statblock]. Give it a new 3D shape that looks like …"
- "Make Phase 4 step 4 happen: a drone per Dread level and a grinding sound on Shift."
- "Automate legendary actions with a counter on the initiative bar."

Small asks, one at a time, and run `npm run dev` after each change to check it. Run `npm run build` when you're happy, so `dread-delve.html` is up to date.
