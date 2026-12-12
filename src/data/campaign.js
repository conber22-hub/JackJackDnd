/* CURSE OF STRAHD — FLOOD EDITION · sessions 0 to 19 (Arc I is 0–10: the Bloom and the Seep; Arc II is 11–19: the Undertow)
   A Flood-style overlay for a Barovia you already own the book for. Nothing here reprints the module:
   run the locations from your book, and use this for what is different, the beats, the read-alouds, the
   encounters (one tap puts them on the map) and the dungeons (one tap builds them).
   The desk material (faces, clocks, omens, roadside, dinner, rumours, stains, counsel) comes from your
   Battle Table's Dark Lord desk.

   THE PREMISE IN ONE BREATH
   Something fell out of the sky into the Svalich Woods: an iron vessel the size of a church, burning green.
   The Mists took it the way they take everything. What was inside climbed out. Above ground the valley calls it
   the Bloom. When it found the stolen-bones font beneath Saint Andral's in Vallaki and went into the water, it
   became the Seep, and it started to think. Strahd did not invite it. That is the whole of his interest in it.
   The Count is the weather. The Bloom is the insult. */

export const CAMPAIGN = {
  id:'cos-flood',
  name:'Curse of Strahd — Flood Edition',
  tagline:'The Count is the weather. The Bloom is the insult.',
  levels:'Level 1 → 10 across sessions 0–19 (milestone): Arc I is sessions 0–10, Arc II is 11–19',
  // Arc II: what it takes to end the Undertow, gathered round the valley (sessions 11–19)
  arms:[
    { id:'salt', name:'Salt from the Count\'s cellars', where:11, does:'Dries it. A line of it is a wall the Undertow\'s water will not cross, and a sack thrown into it is a wound that will not close.' },
    { id:'pool', name:'Water from the pool of Krezk', where:13, does:'Holy water it cannot skin over. Poured into its water, it makes a patch the Chorus cannot sing in.' },
    { id:'map', name:'The hag of Berez\'s map of the drains', where:14, does:'Where it sleeps: under Lake Zarovich, where the water turns over. Without it the party is fighting a flood, not a creature.' },
    { id:'anatomy', name:'The last hunter\'s anatomy of the Seep', where:15, does:'Where its mind sits, and how long it takes to move. One strike there, at the right moment, is worth a hundred anywhere else.' },
    { id:'flame', name:'The flame of Argynvostholt', where:16, does:'Fire that burns wet. Carried in a lantern lit from the beacon, it sets the Seep alight like oil.' },
    { id:'heart', name:'The green heart of Yester Hill', where:17, does:'The valley\'s own life, before the Bloom. Planted where the water turns over, it gives the land back its say.' },
  ],
  pillars:[
    'Gothic dread first, body horror second. The Bloom is loud; Barovia is quiet. Let them take turns.',
    'Strahd is a host, not a hunter, until he is offended. The Bloom offends him. Use that — he will help, for a price he names later.',
    'Every infection is a clock. Seeded people can be saved — with fire, faith, or Lesser Restoration — if someone cares enough to try.',
    'The land moves. His Gaze rises. His Whim grows. Make the tools on screen do the frightening.',
    'Salt is precious. The Bloom is wet and salt dries it; the valley has almost none, and he made sure of that.',
  ],
  // the "Seeded" rule, shared by Bloom and Seep (also in the bestiary and the app's combat)
  salt:'<b>Salt.</b> The Bloom is wet, and salt dries it. Bloom and Seep creatures will not willingly cross an unbroken line of salt (a sack lays about 30 ft.). A handful thrown at one (an action, ranged 10 ft.) deals 1d6 necrotic and it must use its next move to back away. A Seeded body packed in salt does not rise. Inside the mists, salt is almost impossible to buy.',
  seeded:'<b>Seeded.</b> A humanoid hit by a seeding attack (Sporeling latch, Seed Spit, a Carrier\'s Vent, a Seepling\'s Host Seed) that drops to 0 HP is Seeded: at the start of the next round it rises as a Bloom Vessel (or Seep-Husk below Saint Andral\'s) unless it gets magical healing or Lesser Restoration first, or the body takes fire or radiant damage. The app does all of this automatically.',
};

/* ---------- the clocks (Dark Lord desk) ---------- */
export const CLOCKS = [
  { id:'patience', label:'The Count\'s patience', max:6, start:2, full:'He arrives. Not to fight — to be seen. Dinner, a letter, a visit on the road.' },
  { id:'bloom', label:'Bloom tide', max:8, start:1, full:'At 4: cysts in a holy place. At 8: a Carrier walks a street in daylight. Raise his Gaze by one each time it fills a quarter: he takes it as an insult.' },
  { id:'riot', label:'Vallaki riot', max:4, start:0, full:'The square burns. The Baron\'s festival becomes a mob.' },
  { id:'abbey', label:'Abbey mercy', max:4, start:0, full:'The Abbot\'s experiments reach the Bloom. Krezk gets a Bloom farm.' },
  { id:'salt', label:'The salt runs out', max:6, start:0, full:'There is no salt left to lay on the dead. Every unburied body in the valley rises Seeded by the next dawn.' },
  { id:'undertow', label:'The Undertow wakes', max:8, start:0, full:'It turns over under Lake Zarovich. For one night every well, font and puddle in the valley sings, the drowned of Berez walk up the roads, and the Seep stops hiding: Arc II\'s finale comes to the party, ready or not.' },
  { id:'price', label:'The Count\'s price', max:4, start:0, full:'He names it. A favour that is a person: someone at his table, for one night, or forever. He has been patient. He is not any more.' },
];
export const PLACES = [
  { id:'village', name:'Village of Barovia' }, { id:'woods', name:'Svalich Woods' }, { id:'tser', name:'Tser Pool camp' },
  { id:'crash', name:'The Iron Coffin (the crash)' }, { id:'bonegrinder', name:'Old Bonegrinder' }, { id:'vallaki', name:'Vallaki' },
  { id:'standral', name:'Saint Andral\'s Church' }, { id:'krezk', name:'Krezk / the Abbey' }, { id:'winery', name:'Wizard of Wines' },
  { id:'argyn', name:'Argynvostholt' }, { id:'castle', name:'Castle Ravenloft' }, { id:'berez', name:'Berez' },
  { id:'lake', name:'Lake Zarovich' }, { id:'yester', name:'Yester Hill' }, { id:'tower', name:'The Lonely Tower' },
];
export const PLACE_STATES = ['quiet', 'watched', 'sealed', 'blooming', 'burned', 'allied'];

/* ---------- faces ---------- */
export const CAST = [
  { id:'count', name:'Strahd, the Count', look:'Tall, exact, always the most composed person in the room.',
    want:'To be chosen, not merely survived.', fear:'A story in his land that is not about him.',
    lever:'Pride. Insult the Bloom and he will help you kill it — for a price he names later.',
    line:'He speaks as if the table already agreed.', die:'If he dies the domain does not get kinder. It gets ownerless.' },
  { id:'ireena', name:'Ireena Kolyana', look:'A burgomaster\'s daughter who has already buried one life.',
    want:'A road that leaves the valley.', fear:'Becoming a costume in someone else\'s romance.',
    lever:'Protect the living in the village and she will walk into worse rooms with you.',
    line:'Short answers. She watches exits.', die:'Her death accelerates every clock. Do not spend her cheap.' },
  { id:'ismark', name:'Ismark Kolyanovich', look:'A man trying to fill a dead father\'s coat.',
    want:'To be taken seriously before he is ready.', fear:'That competence is a costume too.',
    lever:'Give him a job with a measurable end.', line:'He over-explains when frightened.', die:'Can die. The village gets meaner, not empty.' },
  { id:'eva', name:'Madam Eva', look:'Cards that have been handled too many winters.',
    want:'The reading to come true in the ugly way.', fear:'A party that refuses to be read.',
    lever:'Ask a question you are afraid of.', line:'She answers the question under the question.', die:'Do not kill her. The sandbox needs a compass.' },
  { id:'tamsa', name:'Tamsa, who keeps the Dutch Oven', look:'Flour to the elbows and a burn on every knuckle. She has not let the fire go out in nineteen years.',
    want:'The oven lit, and everyone who comes through the door fed.', fear:'The morning the fire will not catch.',
    lever:'Carry wood, or flour, or news of the road. She pays in bread and in the one story she tells.',
    line:'"The bread is always free." She says Dutcher\'s name the way you say the name of someone in the next room.', die:'Do not kill her. If she falls, someone in the village takes up the peel the same night.' },
  { id:'donavich', name:'Father Donavich', look:'A village priest whose holy symbol is worn shiny from being held, not used.',
    want:'One funeral that stays finished.', fear:'That the morning bells are a courtesy the dead no longer need.',
    lever:'Ask him to open the church at night. He will, and he will hate you for the gift.',
    line:'Soft. Then suddenly not.', die:'Can die. The churchyard goes blooming within two dawns.' },
  { id:'lucian', name:'Father Lucian (Saint Andral\'s)', look:'A careful man counting candles that keep going out.',
    want:'His church to be a sanctuary again.', fear:'Learning which of his flock did it.',
    lever:'Bring back the bones. He will owe you everything he has, which is not much.',
    line:'He blesses the water twice. It does not help.', die:'Can die. The font floods the nave by morning.' },
  { id:'vargas', name:'Baron Vargas Vallakovich', look:'A smile that is a locked gate.',
    want:'The walled town to look happy from the walls.', fear:'A festival that tells the truth.',
    lever:'Public humiliation or public praise — both work, both cost.', line:'Every sentence is for an audience.', die:'Killing him starts the Riot clock at 2.' },
  { id:'fiona', name:'Lady Fiona Wachter', look:'Mourning silk and a ledger of grudges.',
    want:'Vallaki under a hand that understands the Count.', fear:'Being caught with the wrong letter.',
    lever:'She will trade a secret about the Baron for one about the Bloom.', line:'Polite in a way that is a threat.', die:'Can die. Her sons get ideas.' },
  { id:'abbot', name:'The Abbot', look:'Kindness with the wiring exposed.',
    want:'To manufacture grace.', fear:'That mercy without wisdom is just another experiment.',
    lever:'Bring him something broken he is not allowed to touch.', line:'Gentle. Wrong.', die:'Can die. The abbey becomes a Bloom farm if you leave the bodies.' },
  { id:'van', name:'The last hunter', look:'Silvered kit that has been repaired more times than the man.',
    want:'One clean kill before the valley takes the rest.', fear:'Becoming useful to the Count.',
    lever:'Trade a true name of a Spawn for a place to sleep.', line:'He talks like a field report.', die:'Can die. Leave his journal; it is a map of mistakes.' },
  { id:'winemaker', name:'The vintner', look:'Purple under the nails, faith in the next harvest.',
    want:'The vines to answer to people again.', fear:'A season with no wedding and no wine.',
    lever:'Protect a wagon and you own a bottle that matters.', line:'He names wines like children.', die:'Can die. The cellar becomes a Bloom pantry.' },
  { id:'marta', name:'Marta Holloway (the Lantern & Ladle)', look:'Flour to the elbows, a ladle she holds like a sceptre.',
    want:'Her salt, her regulars fed, and one winter without anyone she loves going missing.', fear:'That the road is not safe any more, and never will be again.',
    lever:'Feed her a true story and she will feed you for a month.', line:'She tastes everything twice and says "hm."', die:'Session 0 only — she is outside the mists. Let her be the warm thing they remember.' },
  { id:'stranger', name:'The stranger in the Snug', look:'Pale, beautifully dressed, drinking nothing, tipping everyone.',
    want:'To see which of them would follow a friend into the dark.', fear:'Disappointing his master.',
    lever:'He answers one question honestly, then leaves while they are looking at the door.', line:'He speaks as if he has been told all their names already.', die:'He is not the Count. He works for him. He is gone before anyone can roll.' },
  // Arc II's faces
  { id:'krezkov', name:'Dmitri Krezkov, burgomaster of Krezk', look:'A big man gone quiet, with a dead son\'s coat over his own.',
    want:'Krezk shut, clean and left alone.', fear:'That the next stranger through the gate is the one who brings it in.',
    lever:'The good year\'s wine opens the gate. Only a favour opens a cask of the pool\'s water.', line:'He counts things twice: bottles, heads, the bodies he will not bury.', die:'Can die. The gate stays open the next night, and something walks in.' },
  { id:'hag', name:'The hag of Berez', look:'A grandmother out of a winter story, wet to the knees, smelling of reeds and old honey.',
    want:'To be the last one left in Berez when the water comes up.', fear:'Running out of memories to feed it.',
    lever:'She trades in memories, and she always wants the one you would least like to lose.', line:'Kind, the way a butcher is kind to a calf.', die:'Can die. Her map drowns with her unless someone has read it.' },
  { id:'knight', name:'The last knight of Argynvostholt', look:'Burned armour, a straight back, and no breath in the cold.',
    want:'The oath kept: the Count brought down, whatever it costs anyone.', fear:'That the order fell for nothing.',
    lever:'Show him a deed the order would have honoured, or the Seep in his crypt.', line:'Courteous, formal, and always slightly too loud, like a man in a hall that used to be full.', die:'He cannot die while the oath stands. He comes back in a week, angrier.' },
  { id:'singer', name:'The first singer of Yester Hill', look:'A woman with flowers in her hair and half her face gone soft and green.',
    want:'Something in the valley that answers when she sings.', fear:'Silence. The old silence, after the Count stopped listening.',
    lever:'Give her something else to sing to, and mean it.', line:'Joyful, unhurried, and never once afraid. That is the frightening part.', die:'Can die. The hill goes grey, and the singers who are left go to the castle and beg.' },
];

/* ---------- roll the night (Dark Lord desk) ---------- */
export const NIGHT = {
  omen:[
    'A church bell rings thirteen and then is ashamed.', 'Every dog in town stands up at the same second and looks west.',
    'Wine poured tonight will not catch the light.', 'A child\'s drawing of a wolf has too many joints.',
    'Mist in the shape of a dinner table, briefly, at a crossroads.', 'Crows refuse the chapel roof. They take the well instead.',
    'Someone finds a letter addressed to a player, in a hand they have seen on a castle seal.', 'A scarecrow has moved one field closer to town.',
    'The river runs uphill for the length of a held breath.', 'A cough in the pews that three people claim was theirs.',
    'Green light, very far off in the trees, the colour of nothing that burns.', 'The holy water in the font has a skin on it this morning.',
  ],
  road:[
    '3 Barovian Wolves + 1 Count\'s Wolf. They want a person, not meat. If they get a downed body they leave.',
    'A broken wagon, 2 Scarecrow Watchers pretending to be cargo. Tell: no birds.',
    'Night Spawn on the roof of a shrine, eating the bell-rope. It flees toward the castle if reduced below half.',
    'Mist Thing sits on the road. The road on the other side is not the same road (place them 2 hours off course or on a blooming pin).',
    'A vintner\'s cart, 1 vintner + 2 hirelings, pursued by 2 Bloomed Wolves. Save the cart or tick Bloom +1.',
    'Grave Ghouls (4) arguing over a coffin they have dragged into the ruts. The coffin has a living occupant.',
    'Dinner Guest on horseback, offering a shortcut. The shortcut is real. The price is a name spoken at dinner later.',
    '2 Bloom Stalkers in the canopy. They take the last person in marching order.',
  ],
  dinner:[
    'He seats the loudest player at his right. That player has Advantage on Insight and Disadvantage on leaving the room.',
    'An empty chair is set with a place. He does not say who it is for. If anyone asks, grow the Whim Die.',
    'The wine is safe. The bread is not. DC 14 Insight to notice the swap. Poison: poisoned 1 hour, and he learns a secret they speak while ill.',
    'A Dinner Guest makes a toast. Charm save or they answer one question honestly.',
    'He asks what they would burn to keep one person in the valley alive. Write the answer down. Use it in three sessions.',
    'The wolves under the table are not decoration. If steel comes out they stand first.',
    'He offers a true warning about the Bloom, free. The next favour costs a memory of a sunrise.',
    'Dessert is a letter. It is addressed to someone at the table who has not told the others their real name.',
  ],
  rumor:[
    'The burgomaster is paying extra to keep a particular grave closed.', 'A hunter came through last week with silver and left without his journal.',
    'The abbey is taking in the sick and not giving them back.', 'Something fell in the woods that was not weather. Wolves will not go near the burn.',
    'The winery\'s last wagon never arrived. The road smelled sweet.', 'Ireena walked the wall at dawn and did not look at the castle once. That is new.',
    'A Vistani reading last night ended with the reader putting the cards in the fire.', 'The priest has stopped blessing the well. He says the water is already listening.',
  ],
  stain:[
    'A silvered dagger that hums near Seeded flesh. Once per dawn it can end Seeded on a touch. The Count knows who holds it by dusk.',
    'A bottle of the good year. Drinking it together removes one level of exhaustion and ticks Patience +1.',
    'A wedding ring from an open grave. The wearer cannot be surprised by Undead. Wolves always know where they sleep.',
    'A child\'s ribbon from a Count\'s Wolf\'s teeth. Advantage on Insight against the Count. He will ask for it back, politely.',
    'A cyst-stone, cooled. As a lantern it sheds dim green light 10 ft and keeps Mist Things 15 ft away. Bloom creatures can see it through walls.',
    'A place card from dinner with a player\'s name already written. Tear it: one free success on a social roll in the castle. He writes another.',
  ],
  // Arc II: lines that join the pool as the Undertow wakes (engine/night-pool.js)
  later:{
    omen:[
      { clock:'undertow', at:1, text:'Every bucket drawn tonight comes up a little warmer than the night.' },
      { clock:'undertow', at:2, text:'A fisher\'s boat drifts in to the Vallaki shore with the nets out and nobody in it. The nets are full of keys.' },
      { clock:'undertow', at:3, text:'Rain falls upward for a moment over Lake Zarovich, and the whole town sees it.' },
      { clock:'undertow', at:4, text:'Puddles in the square hold the wrong sky: stars at noon, and one of them is moving.' },
      { clock:'undertow', at:5, text:'In every house that keeps a basin, the water has turned to face the lake.' },
      { clock:'undertow', at:6, text:'Someone hears their own name sung up out of a well in a voice they buried.' },
      { clock:'price', at:2, text:'A place is laid at a Vallaki table for a guest no one invited. The card on the plate has one of their names on it.' },
    ],
    rumor:[
      { clock:'undertow', at:1, text:'The fishermen of the lake say the catch has started swimming toward the boats.' },
      { clock:'undertow', at:2, text:'The well in the Vallaki square sang last night. The priest says it was the wind. There was no wind.' },
      { clock:'undertow', at:3, text:'A drowned man walked home to Vallaki and sat down to supper. His family let him. They are not talking.' },
      { clock:'undertow', at:4, text:'The rivers are all running to the lake now. The miller\'s wheel turns backward.' },
      { clock:'undertow', at:6, text:'There is a hole in the middle of the lake that does not fill. People row out to look at it, and some of them stay.' },
      { clock:'price', at:1, text:'The Count has been asking the burgomaster which names in town would be missed.' },
      { clock:'price', at:3, text:'A black carriage waits outside one particular house every night now. It has not taken anyone. Yet.' },
    ],
  },
  counsel:[
    'Invite them to dinner before you invite them to die. Hunger is a better leash than fangs.',
    'The Bloom is a guest who did not ask. Treat it as an insult to the house, not as a partner.',
    'If they hide in Vallaki, make the festivals louder. Peace that is performed is already rotting.',
    'Give them a victory that costs a name. They will remember the name longer than the hit points.',
    'Do not speak more than twice in a session. Arrive. Change one object. Leave a card.',
    'When they fight the Bloom, stand on a rooftop and watch. Clap once if they are brave.',
    'The woods close behind them only when they start to feel safe.',
    'Let Ireena choose. Every time you choose for her, you teach them you are the only adult.',
    'A clock that does not tick is furniture. Tick one tonight.',
    'If they ask the dead for help, the dead will help. The invoice arrives at dawn.',
    'Serve the wine first. People tell the truth while they are still flattered.',
    'A scarecrow that points is a map. Follow the finger once. Never twice.',
  ],
};

/* ---------- the fortune (fill in from your own card reading) ---------- */
export const FORTUNE = [
  { id:'tome', label:'The tome (his history)' }, { id:'symbol', label:'The holy symbol' }, { id:'sword', label:'The sword of sunlight' },
  { id:'ally', label:'The ally against him' }, { id:'lair', label:'Where he waits' },
];

/* ---------- the sessions ----------
   scene.enc  = an encounter the app can drop on the map: { label, group:[[creature id, count or dice]], where:'party'|'random'|'nest' }
   scene.delve = a dungeon the app can build: { template, floors, note }
   tick = clocks to move during or after the session (suggested) */
export const SESSIONS = [
  { n:0, title:'Session Zero — Salt for the Lantern & Ladle', level:'1', gaze:1, length:'3–4 hours',
    hook:'The salt carriage from the coast is three days late, and the best cook in Hollin\'s Ford cannot season a stew.',
    premise:'Session Zero in two halves. First the table: tone, safety, and heroes built in the app\'s character creator. Then a gentle first evening of play in the heroes\' home country, well before Barovia: a warm tavern with a bland stew, a village with too many theories, and the Old Salt Road out to where the carriage went over — and where the mists are waiting. It is the last ordinary night they will have for a long time. Make it cosy, so the fog means something.',
    book:'Nothing from the book yet. Hollin\'s Ford is outside Barovia; put it wherever your heroes come from. The mists take them at the end of this session, and session 1 opens at the Narrow House.',
    flood:'Salt matters in this edition. The Bloom is wet, and salt dries it: Bloom creatures will not cross an unbroken line of salt, a handful thrown at one burns it, and a Seeded body packed in salt does not rise. The Count knows. That is why the carriage never arrived, and why the valley inside the mists has almost none.',
    open:'Rain on the shutters, a fire that wants more wood, and eleven people in the Lantern & Ladle pretending the stew is fine. Marta Holloway stands in the kitchen doorway with her arms folded, watching you taste it. "Three days," she says, to no one in particular. "Three days late, and Aldo Brask has not been late once in twenty years." Out past the edge of the village, a dog will not stop barking at the road.',
    scenes:[
      { t:'Before we play: tone & safety', beats:[
        'Lines and veils: body horror, infection, harm to children, and being charmed or controlled (the Count does this, and it takes a hero\'s choices away for a moment). Decide what is off the table and what happens off-screen.',
        'Agree on an X-card or a simple "pause" word. The Bloom is meant to be uncomfortable, not cruel.',
        'Show them the top bar. Strahd\'s Gaze (1–10) is how closely he is watching: the mist thickens, the light reddens, his creatures fight harder, and from 8 his voice gets inside their heads. The Whim Die (🦇) is how he plays with them.',
        'Explain Seeded, and explain salt. Both are fair, and both are on screen.' ] },
      { t:'Build the heroes', beats:[
        'Each player opens the app, signs in with a name and a secret word, and uses Create a character. Level 1, standard array or point buy, SRD 5.2 classes, species and backgrounds.',
        'They join your table with the code; their sheet arrives on your Tokens tab and their token appears in the common room. You keep a copy even after they leave.',
        'Ask each player for: one person they would go back for, one thing they are ashamed of, and one reason they would walk into a fog that smells of churches.' ] },
      { t:'Bonds (go round the table)', beats:[
        'Each hero names one other hero they owe something to, and one they do not trust yet.',
        'Each hero names a smell that means home. Write them down: the Count will serve one of them at dinner, much later.' ] },
      { t:'The Lantern & Ladle', delve:{ template:'saltroad', floors:3, note:'Builds the tavern (floor 1), Hollin\'s Ford (floor 2) and the Old Salt Road (floor 3), furnished. Heroes already at the table start in the common room.' }, beats:[
        'Start with the heroes already in the common room, each with a reason to be here tonight. Read the opening.',
        'Marta Holloway has no salt: the stew is bland, the hams will spoil, and the winter meat cannot be cured. She offers 10 gp a head, and free suppers all winter, to whoever finds the carriage.',
        'Pim the stable boy saw the carriage leave the coast-house a week ago. "It wasn\'t late. Something took it." He wants to come along. Do not let him.',
        'The stranger in the Snug has drunk nothing all night and paid for everyone\'s wine. He asks one hero what they would do for a friend, answers one question honestly, and is gone when they look back.' ] },
      { t:'Hollin\'s Ford', beats:[
        'Floor 2: out through the stable-yard gate. The square is full of theories. Roll a Rumour, or use these: bandits on the coast road; wolves this far south; "the fog came down off the hills two nights ago, and it smelled like a church."',
        'Ilka Brask, the teamster\'s wife, in Brask Cottage: Aldo always stops at the wayshrine to light a candle for the road. If the candle is not lit, he never got that far.',
        'Brother Tamsin at the chapel blesses a pouch of salt for each hero who asks. Give it to them. They will need it.',
        'Halloran\'s Provisions sells everything but salt. Old Hendry at the smithy lends a crowbar and a lantern.' ] },
      { t:'The Old Salt Road', enc:{ label:'Wolves at the carriage', group:[['wolf', 3]], where:'nest' }, beats:[
        'Floor 3. An hour out of the village the road goes quiet: no birds. At the Wayshrine Clearing, Aldo\'s candle is lit, so he got this far. The toll hut is empty, and its door is open.',
        'Where the Carriage Went Over: the carriage on its side, both horses dead and bled white, the salt sacks split. The spilled salt has made a ring in the mud, and every set of tracks stops at its edge.',
        'Three wolves circle the ring and will not cross it. They are ordinary wolves, frightened and hungry. A hero who throws salt sends one yelping. Place them with the button and run a short, scrappy fight.',
        'In the carriage: Aldo\'s ledger (two sacks of salt for the Lantern & Ladle, paid), his lantern, still lit, and a calling card on black paper, unsigned, embossed with a single bat.' ] },
      { t:'The Mist Wall', beats:[
        'North of the clearing the road keeps going, into fog the colour of old pewter. Aldo\'s bootprints walk into it calmly, side by side with a second set that leaves no tread.',
        'Any hero who walks in comes out somewhere else. Any hero who turns back finds the clearing is in front of them again. The road home is gone.',
        'Raise the Gaze to 2 as the fog closes. Roll the Whim Die once, just to show them what it does.' ] },
      { t:'House rules', beats:[
        'Milestone levelling: 2 after the Narrow House\'s first night, 3 when they leave it, 4 after the Iron Coffin, 5 in Vallaki, 6 after Saint Andral\'s.',
        'Inspiration for playing fear well, and for being brave where he can see it (grow the Whim Die when they are).',
        'Death: three failed saves, as normal — unless Seeded. Raising the dead in Barovia always costs something the DM names.' ] },
    ],
    npcs:['marta', 'stranger'], loot:['Two sacks of salt from the carriage (a sack lays about 30 ft. of line, or forty handfuls)', 'A pouch of blessed salt per hero, from Brother Tamsin', 'Aldo Brask\'s ledger', 'A black calling card embossed with a bat'],
    tick:{ salt:1, patience:1 },
    ending:'End when the last hero steps into the mist. Ask each player what their hero is carrying in their left hand as they go. Then stop.',
    levelUp:'Start at 1.' },

  { n:1, title:'Into the Mists — The Narrow House', level:'1 → 2', gaze:2, length:'3–4 hours',
    hook:'Two children at the edge of the fog ask for help. Their house is very tall and very quiet.',
    premise:'The Mists take the party to the edge of a village that is not on any map. Two children beg them to save their baby brother from "the monster in the basement." The house is a gothic trap, and in the Flood Edition the old cult\'s cellar has started to grow.',
    book:'Run the Death House appendix from your book for the upper floors, the children, and the house\'s secrets. Use the app\'s Narrow House template for the map.',
    flood:'The cultists who once lived here dug their ritual chamber down toward something they called "the font beneath." The Bloom found the font first. The cellar walls are slick with grey-green membrane; the cult\'s old dead are half-absorbed into them, and some of them still move.',
    open:'The house leans over the road like a man trying to hear a secret. Every window is dark except one at the very top, where a small light moves from room to room as if someone is looking for something they lost.',
    scenes:[
      { t:'The fog and the children', beats:[
        'The road behind them is gone. The only shelter is the house. The children will not come in with them.',
        'Omen (roll one in the Campaign tab) as they cross the threshold.' ] },
      { t:'The upper house', delve:{ template:'deathhouse', floors:4, note:'Builds the whole house: two upper floors, the cellars, and the bloomed crypt. Start the party on floor 1.' }, beats:[
        'Portraits with scratched-out faces. A nursery that is too clean. Letters that tell the family\'s story (from your book).',
        'Keep the Gaze at 2. Every time they find a family secret, ask one player what their hero hears in the walls.' ] },
      { t:'Something in the walls', enc:{ label:'Rats in the walls', group:[['swarm-of-rats', 2]], where:'party' }, beats:[
        'The first fight is small and fast. Let the rats pour out of a wall that should be solid.' ] },
      { t:'The armour on the landing', enc:{ label:'Animated armour', group:[['animated-armor', 1]], where:'random' }, beats:[
        'It stands guard over a room the children told them not to open.' ] },
      { t:'The attic', enc:{ label:'The specter', group:[['specter', 1]], where:'random' }, beats:[
        'The children\'s room is here. What happened to them is in your book. Play it straight and sad.',
        'The secret way down starts here. Mark it on the map — it is a secret door until someone finds it.' ] },
    ],
    npcs:[], loot:['A family signet ring', 'Letters naming the cult and "the font beneath"', 'A silvered key'],
    tick:{ patience:1 },
    ending:'They find the way down. Something below them coughs, wetly, exactly once. End there.',
    levelUp:'Level 2 at the end of the session.' },

  { n:2, title:'The House Below — Cellars and the Font', level:'2 → 3', gaze:3, length:'3–4 hours',
    hook:'The cult dug down. Something dug up to meet them.',
    premise:'The cellars, the crypts of the family\'s cult, and the ritual chamber at the bottom. In the Flood Edition the chamber is a Bloom nest: the first time the party sees the infection up close, and the first time it sees them.',
    book:'Run the house\'s lower level from the Death House appendix — the crypts, the cult, the ritual — then swap the final monster for the Bloom nest below.',
    flood:'The "monster in the basement" was never the point. The cult\'s ritual pit is now a gestation chamber: a Bloom Vessel wearing the cult leader\'s robe, Sporelings in the bone niches, Cyst Nodes on the altar. If the party is doing well, let them hear something much bigger moving behind the far wall (a Carrier Hulk — do not send it unless they are winning easily).',
    open:'The stairs go down further than the house is tall. The air turns warm and sweet, like fruit left in a closed room. Somewhere ahead, many small things are breathing in unison.',
    scenes:[
      { t:'The crypts', beats:[
        'Floor 3 of the Narrow House delve. Use the Ossuary look. Ghouls and shadows from your book, or populate from the Build tab.',
        'Let them find a cultist\'s journal entry: "The font answers. It is not him that answers."' ],
        enc:{ label:'Crypt ghouls', group:[['ghoul', 2], ['shadow', 1]], where:'random' } },
      { t:'The first Seeded', beats:[
        'A cultist corpse in the niches is still warm and breathing. Lesser Restoration or fire saves the body from rising — or let it rise to teach the rule.',
        'Put a Seeded cultist on the map (Bestiary → Cultist), then apply the ☣ seeded condition and drop it to 0 HP. The app does the rest.' ],
        enc:{ label:'Seeded cultists', group:[['cultist', 2]], where:'random' } },
      { t:'The ritual chamber (Bloom nest)', enc:{ label:'The nest', group:[['bloom-vessel', 1], ['sporeling', 3], ['cyst-node', 2]], where:'nest' }, beats:[
        'Floor 4. Raise the Gaze to 4 when they enter: he has noticed what they found. The walls weep.',
        'The Vessel speaks the cult leader\'s last words in a voice that is not hers.',
        'Fire is the answer here. If nobody brought any, the lantern oil in the crypts is.' ] },
      { t:'If they are winning', enc:{ label:'Something bigger', group:[['carrier-hulk', 1]], where:'nest' }, beats:[
        'Only if the fight was easy. Otherwise, it stays behind the wall and the party hears it leave, going down.' ] },
      { t:'Getting out', beats:[
        'The house tries to keep them (your book has how). Let the Shift help: at Gaze 4, roll on the Shift table once as they flee.' ] },
    ],
    npcs:[], loot:['A cooled cyst-stone (see Stains)', 'The cult leader\'s robe — Bloom creatures ignore its wearer for one round', 'A map of "the font beneath" with Vallaki\'s church marked'],
    tick:{ bloom:1, salt:1 },
    ending:'Outside, the mist has parted onto a muddy road and a village under a castle on a cliff. A wolf sits in the road, watching. It does not attack. It leaves, toward the castle, to report.',
    levelUp:'Level 3 when they leave the house.' },

  { n:3, title:'The Village of Barovia — The Bloomed Chapel', level:'3', gaze:3, length:'3–4 hours',
    hook:'A dead burgomaster, a frightened daughter, and a church where the priest prays loudly to drown out the coughing below.',
    premise:'The village, the tavern, the Kolyana manor and the grieving siblings, and the church on the rise. In the Flood Edition the priest\'s secret in the undercroft is already Seeded: half vampire, half something worse, and the undercroft has bloomed.',
    book:'Run the Village of Barovia chapter: the tavern, the burgomaster\'s mansion, Ismark and Ireena, the shops, the church. Keep the story beats as written.',
    flood:'The priest\'s son was turned by the Count — and then something from the woods got into the undercroft and Seeded what was left. He is now a Night Spawn with Bloom in his veins (use Night Spawn; give him the ☣ seeded condition). If the party kills him with fire or radiant, the bloom dies with him. If not, he rises as a Vessel. The Heart\'s rest moment lives here.',
    open:'The village is quiet the way a held breath is quiet. Shutters closed at noon. One tavern with one lit window. Up on the rise, the church bell is being rung by hand, over and over, by someone who is very tired and very afraid to stop.',
    scenes:[
      { t:'The tavern and the siblings', beats:[
        'Ismark finds them. Let him over-explain. Ireena watches the exits.',
        'Roll a rumour. One of them is about the woods: something fell that was not weather.' ] },
      { t:'The village street', delve:{ template:'barovia', floors:2, note:'Floor 1 is the village street and houses, floor 2 the church undercroft.' }, beats:[
        'Zombies at the doors at night are your book\'s; the Flood twist is that one of them coughs.' ],
        enc:{ label:'Night street', group:[['zombie', 3], ['barovian-wolf', 2]], where:'party' } },
      { t:'The Dutch Oven', beats:[
        'Across the square from the tavern, the only chimney in the village that smokes all day. Tamsa keeps it: bread, a hot stone to sit on, and no questions. Read the Oven\'s story when they walk in (the app tells it); the bread is free, and always was.',
        'The legend, as the village tells it: Dutcher walked out of the Mists in a soldier\'s helm from no age anyone knew. He built the oven with his own hands and kept the village fed through the winter the sun never came. When the Seep first came up the road, he held the line at the gate until the last cart was in. Then he was gone, and the oven was still warm.',
        'The helm still sits on the dome. If one of the Drawn (a hero pulled in from another age) touches it, let them know the make without knowing how: someone from their own side of the Mists stood here first, and fed people.',
        'Nobody here will say he died. "Dutcher went back out to hold the road," Tamsa says, and puts another loaf in. His cairn is on the rise past the graveyard; folk leave bread on the top stone.' ] },
      { t:'The church and the undercroft', enc:{ label:'The priest\'s son', group:[['night-spawn', 1], ['sporeling', 3]], where:'random' }, beats:[
        'The undercroft is the Bloomed chapel. When it goes on the map, play it loud.',
        'The priest begs them not to kill his son. Let them choose. Every choice here is a bad one; let it be theirs.',
        'Raise the Gaze to 5 when the membrane on the walls starts to breathe. He is offended, and he is watching.' ] },
      { t:'The burial', beats:[
        'The burgomaster must be buried in consecrated ground — and the village\'s ground no longer is. Somebody has to bless it, or carry the coffin to a church that is still clean.',
        'The Count may appear at the edge of the churchyard (Patience full, or just because). He does not stay. He looks at the church, then at the party, and says one sentence about the Bloom.' ] },
    ],
    npcs:['ismark', 'ireena', 'donavich', 'tamsa', 'count'], loot:['Holy water ×2 from the church — burns Bloom like fire', 'The burgomaster\'s letter (your book)', 'A loaf from the Dutch Oven, wrapped in cloth: still warm a day later. Shared on the road, it is a short rest\'s comfort'],
    tick:{ salt:1, bloom:1, patience:1 },
    ending:'Ismark asks them to take his sister to Vallaki, where the walls are high and the church is "still holy." As they agree, the church bell stops. Nobody was ringing it.',
    levelUp:'Stay at 3.' },

  { n:4, title:'The Road West — Tser Pool and the Cards', level:'3 → 4', gaze:3, length:'3 hours',
    hook:'An old woman by a river has been expecting them for a very long time.',
    premise:'The road out of the village, the crossroads, the gallows, and the camp by the river where Madam Eva reads the cards. This is the session that gives the campaign its compass — and the session where the party first sees the green light in the trees.',
    book:'Run the roads and Tser Pool from the Lands of Barovia chapter, including the card reading. Record what the cards say in the Campaign tab\'s Fortune box.',
    flood:'Madam Eva will not touch one card in her deck: it has grown a skin of grey-green. She says the deck has started to read the Bloom as well as the Count, and the Bloom\'s reading is always the same — "the font." She points the party toward the burned place in the woods: "Look at what fell. Then you will understand why he is afraid."',
    open:'The road west climbs into black pines. The fog sits in the trees like wool. At the crossroads the gallows creaks, though there is no wind, and the sign points to places that are not quite where they are.',
    scenes:[
      { t:'The road', enc:{ label:'Wolves on the road', group:[['barovian-wolf', 3], ['count-s-wolf', 1]], where:'party' }, beats:[
        'Roll roadside once. If it says Bloom, use it. If not, the wolves follow from a distance and leave when the party reaches the river.' ] },
      { t:'The camp by the pool', beats:[
        'Music, wine, a fire. Let it feel safe. Then the reading.',
        'Run the card reading from your book. Write each answer in the Fortune box (Campaign tab) so it is never lost.',
        'Madam Eva\'s Bloom card: hand it to a player. It is cold and damp.' ] },
      { t:'The green light', beats:[
        'On the walk back, far off in the trees, a pulse of green light the colour of nothing that burns.',
        'Scarecrows in a field turn their heads to follow it.' ],
        enc:{ label:'Scarecrows that point', group:[['scarecrow-watcher', 2]], where:'random' } },
    ],
    npcs:['eva', 'ireena', 'ismark'], loot:['A Vistani token: safe passage at any Vistani camp', 'The reading (record it!)'],
    tick:{ patience:1 },
    ending:'Ireena, who has said almost nothing all day, asks the party what they think fell in the woods. Then she asks if they are going to look. She is.',
    levelUp:'Level 4 at the end of this session or the next.' },

  { n:5, title:'The Iron Coffin', level:'4', gaze:5, length:'3–4 hours',
    hook:'Something fell out of the sky. Everyone in the valley knows where. No one goes there.',
    premise:'The heart of the Flood Edition. A burned cut through the Svalich Woods leads to a vast iron vessel lying on its side, half buried, still humming. Inside: the Bloom\'s first nest, the last log of whoever crewed it, and a Carrier Hulk that has been waiting for company.',
    book:'Nothing in your book — this is the Flood Edition\'s own location. Build it with the Iron Coffin template.',
    flood:'The vessel is not from any world the party knows. Its crew are all here, every one of them, in the walls. Its last log (read it aloud from a cracked panel) explains nothing and everything: "Quarantine failed. Course set for the nearest dead world. Do not let it reach a living one." The Mists brought it to Barovia anyway. The Count has been watching it from the castle for a month and has not come close. Ask the players why.',
    open:'The trees stop. Not burned — pushed. A furrow a quarter-mile long has been ploughed through the forest, and at the end of it the iron thing lies on its side like a drowned cathedral. Green light pulses somewhere inside, slow as a heartbeat. The wolves that followed you all day sit down at the treeline and will not come any closer.',
    scenes:[
      { t:'The burned cut', delve:{ template:'ironcoffin', floors:4, note:'Floor 1 is the woods around the crash; floors 2–3 the buckled decks; floor 4 the nest at the heart of the wreck.' }, beats:[
        'Bloomed wolves in the cut. The forest is quiet in a way that is wrong.' ],
        enc:{ label:'Bloomed pack', group:[['bloomed-wolf', 3], ['sporeling', 2]], where:'party' } },
      { t:'The decks', beats:[
        'The vessel is on its side: floors are walls, doors are trapdoors. The Shift here is the wreck settling (roll it once per floor).',
        'Raise the Gaze one step per deck. He wants to know what they find.' ],
        enc:{ label:'Deck crew', group:[['bloom-vessel', 2], ['bloom-stalker', 1]], where:'random' } },
      { t:'The log', beats:[
        'A cracked panel still lit. Read the last log aloud. Let the players argue about what it means.',
        'Somebody\'s name is in the crew list. It is a player\'s home-smell from Session Zero, written as a word in a language they cannot read. Do not explain.' ] },
      { t:'The nest', enc:{ label:'The first nest', group:[['carrier-hulk', 1], ['cyst-node', 2], ['sporeling', 3]], where:'nest' }, beats:[
        'The Carrier Hulk is the session\'s boss. It births a Sporeling every turn (automatic).',
        'If they burn the nest: Bloom −2, and the Count sends a letter that is almost congratulations.',
        'If they flee: Bloom +1 at dawn, and the green light is brighter the next night.' ] },
    ],
    npcs:['ireena', 'count'], loot:['A cyst-stone lantern (Stains)', 'A strange iron sidearm — DM\'s call: a +1 light crossbow that never needs reloading, until it does', 'The crew list'],
    tick:{ bloom:-2, patience:1 },
    ending:'Walking out, they find the wolves gone and a carriage on the road, black, empty, door open. A card on the seat in a fine hand: "Well done. You may use my road to Vallaki." Riding in it is the safest thing they could do. That is the problem.',
    levelUp:'Level 4 (if not already).' },

  { n:6, title:'Old Bonegrinder', level:'4 → 5', gaze:4, length:'3 hours',
    hook:'A windmill on the road to Vallaki sells pastries that make the village forget its sorrows.',
    premise:'The crooked windmill and the old woman who bakes there. In the Flood Edition the hags have been buying Bloom spores from the wreck and baking them into their dream-pastries: a village of happy, Seeded sleepers.',
    book:'Run the Old Bonegrinder chapter for the mill, the hags and their trade.',
    flood:'Some pastries in the basket carry spores. Anyone who eats one makes a DC 12 Con save or gains the ☣ seeded condition (removed by Lesser Restoration). The hags think they are farming the Bloom. The Bloom thinks it is farming the hags. Both are right.',
    open:'The windmill leans like it is listening for something underground. Its sails turn although you feel no wind. A sweet smell drifts down the hill: fresh bread, honey, and underneath it, something like fruit left too long in a closed room.',
    scenes:[
      { t:'The road', enc:{ label:'Roadside', group:[['grave-ghoul', 2]], where:'party' }, beats:['Roll roadside. Ireena wants to stop at the mill: she smells bread and remembers being happy once.'] },
      { t:'The mill', delve:{ template:'bonegrinder', floors:3, note:'Ground floor, loft, and the cellar nobody mentions.' }, beats:[
        'The baker is charming. Her daughters are not here, she says. They are.' ],
        enc:{ label:'The coven (scale to taste)', group:[['night-hag', 1], ['green-hag', 1]], where:'random' } },
      { t:'The cellar', enc:{ label:'Spore cellar', group:[['sporeling', 3], ['cyst-node', 1]], where:'random' }, beats:['Sacks of grey-green flour. A ledger of buyers in Vallaki. The Baron\'s steward is on it.'] },
    ],
    npcs:['ireena'], loot:['The hags\' ledger (names in Vallaki)', 'A dream-pastry, wrapped (evidence, or a weapon)'],
    tick:{ bloom:1 },
    ending:'Vallaki\'s walls are in sight. Its gate is closing early, and the guards are checking everyone\'s throats for coughs.',
    levelUp:'Level 5 on arrival in Vallaki.' },

  { n:7, title:'Vallaki — All Will Be Well', level:'5', gaze:3, length:'3–4 hours',
    hook:'A walled town where happiness is the law and the festival is mandatory.',
    premise:'Vallaki: the Baron, his festivals, the Wachter house, the inn, and the church of Saint Andral. The party arrives as heroes of the Iron Coffin — or as suspects, if anyone saw the carriage.',
    book:'Run the Vallaki chapter: the Baron and his festivals, the Blue Water Inn, Lady Wachter, the church of Saint Andral and its stolen bones. Introduce whichever Vallaki threads you like.',
    flood:'Vallaki is the Bloom\'s target. The font beneath Saint Andral\'s connects, through old silver workings, to everything below the valley; the Bloom found it the night the bones were stolen. Father Lucian has noticed the holy water grows a skin overnight. The Riot clock starts here.',
    open:'The walls of Vallaki are high and freshly whitewashed, and someone has painted "ALL WILL BE WELL" across the gate in letters taller than a man. The paint has run in the damp. From inside comes music — a festival — played very loudly, by people who are not smiling.',
    scenes:[
      { t:'The gate and the town', delve:{ template:'vallaki', floors:1, note:'Builds Vallaki: the palisade and its gates, the square, the inn, the burgomaster\'s mansion and Saint Andral\'s.' }, beats:[
        'Throat checks at the gate. Ireena is noticed.',
        'The festival: let it be loud and wrong. Tick Riot if the party makes a scene.' ] },
      { t:'The church of Saint Andral', beats:[
        'Father Lucian. The bones are missing (your book). The font is skinned over with grey-green.',
        'Raise the Gaze to 4 inside the church. Something knocks, slowly, from under the floor.' ] },
      { t:'The town\'s secrets', beats:[
        'Lady Wachter will trade a secret about the Baron for one about the Bloom.',
        'The hags\' ledger names the Baron\'s steward. Who they tell decides how fast Riot ticks.' ] },
    ],
    npcs:['vargas', 'fiona', 'lucian', 'ireena'], loot:[], tick:{ riot:1, patience:1 },
    ending:'That night, the church bell of Saint Andral\'s rings once, from below the floor.',
    levelUp:'Level 5.' },

  { n:8, title:'The Bones of Saint Andral', level:'5', gaze:4, length:'3–4 hours',
    hook:'The bones were sold. The church is open to the dark. Find them before the font does.',
    premise:'The hunt for the stolen bones: the gravedigger who took them, the coffin maker who bought them, and the night attack on the church. In the Flood Edition, the night attack comes from both directions at once — the Count\'s spawn from the street, the Seep from the font.',
    book:'Run the Saint Andral\'s bones thread from the Vallaki chapter: the gravedigger, the coffin maker\'s shop and what waits in it, the attack on the church.',
    flood:'The coffin maker\'s upstairs room is your book\'s. His cellar is ours: a Seep-flooded crawlspace that drains toward the church. When the bones are found, the font in the church boils. The Count\'s spawn and the Seep arrive at the same time — and attack each other as well as the party. Let the party see that the Count hates the Seep as much as they do.',
    open:'The coffin maker\'s shop smells of sawdust and varnish and, faintly, of wet stone. Every coffin in the window is lidded. One of them is breathing.',
    scenes:[
      { t:'The coffin maker\'s shop', enc:{ label:'Upstairs (your book\'s spawn)', group:[['spawn', 2]], where:'random' }, beats:['Run it as written.'] },
      { t:'The cellar', enc:{ label:'The crawlspace', group:[['husk', 2], ['seepling', 3]], where:'random' }, beats:[
        'Seep-Husks of missing townsfolk. Their families are at the festival.',
        'The bones are here, in a sack, sweating silver.' ] },
      { t:'The church at night', delve:{ template:'standral', floors:5, note:'Builds Saint Andral\'s and the whole Dread Zone below. The fight is on floor 1 (the chapel).' }, beats:[
        'Spawn from the doors, Seep from the font. Three sides in one fight. Raise the Gaze to 6 — the Shift is now automatic.',
        'Returning the bones to the reliquary mid-fight: Gaze −2, and every Seep creature on floor 1 is stunned for a round.' ],
        enc:{ label:'From the font', group:[['husk', 2], ['seepling', 4], ['bloat', 1]], where:'random' } },
    ],
    npcs:['lucian', 'count', 'ireena'], loot:['The bones (return them!)', 'The coffin maker\'s ledger — he sold one finger-bone to someone else'],
    tick:{ patience:1, bloom:1, riot:1 },
    ending:'The bones are back. The church is holy again — mostly. Father Lucian shows them the crack in the font, which goes down, and down, and has steps cut into it.',
    levelUp:'Stay at 5.' },

  { n:9, title:'Beneath Saint Andral\'s — The Dread Zone', level:'5', gaze:5, length:'3–4 hours',
    hook:'The font goes down. So do they.',
    premise:'The Dread Zone: the undercroft, then the old silver workings the Khundrim dug and abandoned. This is Dread Delve\'s own dungeon — the halls shift, his Gaze climbs, and Saint Andral\'s hands are in the walls.',
    book:'Nothing in your book. Use the Saint Andral\'s delve (built last session) — floors 2 and 3.',
    flood:'Below the church the Bloom has become the Seep: it is in the water now, and it is learning to think. The Silver-Lung Miners are the Khundrim dead the Yield still clings to. Saint Andral himself is down here somewhere, half-saint, half-lich, praying over the font he can no longer keep clean.',
    open:'The steps cut into the crack are old — older than the church. Silver glitters in the walls. Far below, water is running uphill.',
    scenes:[
      { t:'The undercroft', beats:[
        'Floor 2. Candlewights, the Unbaptized, Husk-Templars of the church\'s old knights. Populate from the Build tab or place by hand.',
        'The first Shift happens behind them: the stairs up move. Use the d100 table.' ],
        enc:{ label:'Undercroft watch', group:[['candlewight', 1], ['husktemplar', 1], ['seepling', 2]], where:'random' } },
      { t:'The Silver Vein', beats:[
        'Floor 3. Silver-Lung Miners, Seep-Husks in mining kit, a Bloat-Mourner in a funeral shawl.',
        'A Khundrim hero can talk the miners down (Persuasion DC 15).' ],
        enc:{ label:'Miners', group:[['silverlung', 3], ['bloat', 1]], where:'random' } },
      { t:'The hands begin', beats:[
        'At the bottom of the vein, the walls are covered in handprints. From here on Hand-Swarms claw up out of the floor (Grasping Floor traps and Populate do it for you).' ] },
    ],
    npcs:[], loot:['Silver ore (silvered weapons for the party, given a smith in Vallaki)', 'A Khundrim miner\'s tag: Advantage on checks with the Khundrim dead'],
    tick:{ bloom:1 },
    ending:'A door of fused hands. Behind it, singing — in the voices of everyone the Seep has taken in Vallaki.',
    levelUp:'Level 6 at the end of this session or the next.' },

  { n:10, title:'The Hand-Warrens and the Undertow', level:'5 → 6', gaze:6, length:'4 hours',
    hook:'Something at the bottom of the valley is waking up. It wants to meet them.',
    premise:'The Hand-Warrens, Saint Andral, and the first sight of the Undertow. This is the end of the first arc, not of the campaign: the party cannot kill the Undertow at level 6, and should not try. The goal is to see it, survive it, and seal the font from below with what Saint Andral can give them.',
    book:'Nothing in your book. Saint Andral\'s statblock is in the Bestiary (scale him down hard, or play him as an ally who is losing).',
    flood:'Saint Andral is half-taken. He knows it. If the party reaches him while he is still himself, he will give them a choice: help him seal the font from below (he stays, and the Seep gets him), or carry him out (the font stays open and the Bloom tide jumps). Either way the Undertow wakes, speaks to them in the voice of someone they lost, and lets them go — because it wants them to carry it out.',
    open:'The tunnels are made of hands. Not carved: grown. Thousands of grey palms pressed into the clay, fingers curled toward the light of your torches, and every so often one of them closes.',
    scenes:[
      { t:'The Hand-Warrens', beats:[
        'Floor 4. Hand-Swarms split when they die. The Count is watching this fight with interest: turn the Whim Die to Auto.',
        'The Monstrosity of Hands is optional — at level 5 it is a run-away fight.' ],
        enc:{ label:'The hands', group:[['handswarm', 3]], where:'party' } },
      { t:'Saint Andral', enc:{ label:'The saint (half-taken)', group:[['andral', 1]], where:'random' }, beats:[
        'Talk first. He is lucid between sentences. Ask the party what they will do.',
        'If they fight him, he becomes Half-Taken at half HP (automatic). Do not let this be a fair fight — let them flee.' ] },
      { t:'The Undertow', beats:[
        'Floor 5. Do not roll initiative unless they insist. It is cathedral-sized and it speaks: in the voice of a hero\'s smell-of-home, in the voices of Vallaki\'s missing.',
        'It asks them to "carry it up." It offers a cure for one Seeded person they care about. The price is a cyst in their own chest.',
        'Listen to the Chorus long enough and there is a gap in it, a place where one more voice ought to be and is not. The Seep has everyone it ever met in there. It never got Dutcher. If a hero carries bread from the Dutch Oven, the singing falters around them, like a room going quiet when someone it remembers walks in.',
        'Raise the Gaze to 9, then 10 as they run. The Shift is constant. Let them get out — barely.' ],
        enc:{ label:'What it sends after them', group:[['stalker', 2], ['seepling', 4]], where:'party' } },
      { t:'Dinner', beats:[
        'Back in Vallaki, a black carriage is waiting. An invitation, in a fine hand: dinner at the castle, to discuss "our mutual guest."',
        'Roll a dinner beat. This is the start of Arc II: the Count and the party, uneasy allies against the Undertow — or not.' ] },
    ],
    npcs:['count', 'lucian', 'ireena'], loot:['A finger-bone of Saint Andral (if he gave it): once per dawn, end the Seeded condition on a touch', 'The Undertow\'s bargain — if anyone took it'],
    tick:{ bloom:2, patience:2, salt:1 },
    ending:'The carriage door opens by itself. Inside, a single place card, with a player\'s name already written on it, and under it: "Bring the girl."',
    levelUp:'Level 6.' },

  // Arc II opens: the Count and the party at one table, the Undertow between them
  { n:11, title:'The Count\'s Table — Dinner at Castle Ravenloft', level:'6', gaze:5, length:'3–4 hours',
    hook:'A black carriage with no driver, a place card with one of their names on it, and three words: "Bring the girl."',
    premise:'The first night of Arc II. The Count invites the party to dinner to talk about the thing under Saint Andral\'s, and he means it. They are guests, not raiders: nobody rolls initiative unless a guest draws steel, and if one does it is a fight about leaving, not winning. Underneath the courtesy he wants two things: the Undertow out of his valley, and to watch Ireena choose whether to sit at his table.',
    book:'Run Castle Ravenloft\'s rooms, halls and servants from your book; the app\'s Castle Ravenloft template builds the approach, the great halls, the upper keep and the dungeons. Do not run the castle as a dungeon tonight. Keep his book tactics for a night when he is offended.',
    flood:'The Seep has found his water. The cistern under the castle drains, by old cracks, toward the font beneath Saint Andral\'s, and this month his own dead have started to hum along with the Chorus. A guest in his crypt that he did not invite is the one insult he cannot answer alone. So he offers the party what he has: the way down to the font\'s lowest water from his side, and the valley\'s salt, which has been in his cellars since the night the salt carriage went over. He names his price later. He always does.',
    open:'The carriage takes the hill road without slowing, and nothing on the road looks up as it passes. There is no driver. The reins move on their own, gently, the way a man\'s hands would if he were bored. The drawbridge is already down when you reach it, and every window in the great hall is lit, as if the castle has been expecting you for a very long time and is too polite to say so.',
    scenes:[
      { t:'The carriage', beats:[
        'The carriage waits outside wherever the party slept. If they will not get in, it waits all night, and at dawn there is a second place card on the seat with a second name on it.',
        'Let Ireena choose. If she will not go, the Count\'s patience ticks +1 and he asks after her all evening. If she goes, she sits very straight and says nothing until the bridge.',
        'Roll a Road event as they climb. The carriage does not stop for it: whatever is on the road stands aside and watches them pass, which is worse.',
        'Set the Gaze to 5 at the drawbridge. He is watching closely, and he is pleased.' ] },
      { t:'The gate and the courtyard', delve:{ template:'ravenloft', floors:4, note:'Builds the approach and the courtyard (floor 1), the great halls (floor 2), the upper keep (floor 3) and the dungeons with the cistern (floor 4). Start the party by the carriage on floor 1; the halls are for walking through, not clearing.' }, beats:[
        'The stranger from the Snug in Session 0 meets them at the door, in the same beautiful coat. He remembers what each hero drank that night. He is not the Count. He works for him.',
        'He asks for nothing. "Keep your steel. It flatters him." Anyone who leaves a weapon at the door finds it cleaned and oiled when they leave.',
        'The courtyard statues have no faces. A hero who looks back at them from the steps counts one more than there were.' ] },
      { t:'The Count\'s table', beats:[
        'Floor 2, the dining hall. He seats them himself. Roll two Dinner beats now and one with dessert.',
        'Serve the courses from Session 0\'s bonds: each hero\'s smell of home arrives under a silver cover, exactly right. He watches their faces, not the food. This is the payoff of a note you made months ago; let it land in silence.',
        'He speaks of the Undertow as a host speaks of a guest who will not leave. He will not say "please". He will say what he offers: the cistern stair down to the font\'s lowest water, three nights with no wolves on the roads, and the valley\'s salt from his cellars. Write down exactly what they agree to.',
        'If anyone mentions the Dutch Oven, he is quiet a moment. "The baker. The only man in this valley who never asked me for anything." He will not say more, and the Whim Die does not grow for anything said about Dutcher tonight.',
        'His price comes later, named as a favour. If they press, give them one word of it, a name, and make it someone at the table.' ] },
      { t:'If steel comes out', enc:{ label:'The wolves under the table', group:[['count-s-wolf', 3], ['dinner-guest', 2]], where:'party' }, beats:[
        'The wolves under the table stand first. The guests set down their glasses. He does not rise.',
        'Raise the Gaze to 8. From now his voice charms a hero each round. The fight is about reaching the doors, which are exactly where they were.',
        'If they get out, the carriage is waiting in the courtyard with its door open. He sends it. He is not angry. He is disappointed, which they will learn is worse.' ] },
      { t:'The cistern', enc:{ label:'In his water', group:[['husk', 2], ['seepling', 4], ['quill', 1]], where:'random' }, beats:[
        'If they take his bargain, he walks them down himself, to floor 4. The black water of the cistern has a grey skin on it, and under the skin, singing.',
        'The Seep has been in his water long enough to stand up, and to sing in parts: a Quill-Choir leads the rest. He stays on the stair and lets them fight it. If a hero is brave where he can see it, he claps once, and the Whim Die grows.',
        'Under the water the stair keeps going down. He gives them the key to it. "When you are ready. Not before. I would not like to lose my guests."' ] },
      { t:'Dawn', beats:[
        'He never says goodnight. The carriage takes them back to Vallaki\'s gate at first light, and the salt, if they bargained for it, is already in the luggage box, sack after sack.',
        'Ask each player what their hero promised, out loud or not. Write it under the session notes. The Count has.' ] },
    ],
    npcs:['count', 'ireena', 'stranger'],
    loot:['Their place cards. Torn, each is one free success on a social roll in the castle (he writes another)', 'The key to the cistern stair: the way down to the font\'s lowest water', 'The valley\'s salt, if they took his bargain (and his price, later)'],
    tick:{ patience:1, bloom:1 },
    ending:'At Vallaki\'s gate the driver\'s seat is still empty. On it lies one more invitation in the same fine hand, sealed and addressed in silver ink: "To the Guest Beneath." He means to have it to dinner too.',
    levelUp:'Stay at 6.' },

  // Arc II: five arms against the Undertow, one place at a time (CAMPAIGN.arms)
  { n:12, title:'The Wizard of Wines — The Sweet Rot', level:'6', gaze:4, length:'3–4 hours',
    hook:'The vintner\'s last wagon never reached Vallaki. The road it took smells of fruit gone soft.',
    premise:'The vineyard on the slope west of Vallaki is the valley\'s last good thing that is not a church, and the Bloom has got into the cellars. The vintner and his family are holding the press house with pitchforks. Save the vintage and Krezk, which opens its gate only for wine, will open it for the party. Lose it and the road to the abbey stays shut.',
    book:'Run the Wizard of Wines from your book for the family, the vineyard and what the book has gone wrong there. The app\'s Wizard of Wines template builds the slope and the press house (floor 1) and the cellars (floor 2).',
    flood:'The Bloom loves sugar. It came up the drainage from the old Svalich springs into the vats, and the must is fermenting into something that sings when it is stirred. Every barrel in the cellar is a choice: break it and lose the wine, or leave it and lose a cellar to the Bloom. One cask, the oldest, has not been touched. The Bloom will not go near it, and nobody yet knows why. (It was laid down the year Dutcher came out of the Mists, and it was salted the old way.)',
    open:'Rows of dark vines run down the slope in the rain, tied to their stakes like penitents. The press house has every shutter barred. Someone inside is singing a drinking song very loudly, and badly, to keep from hearing the other singing, the one coming up through the floor.',
    scenes:[
      { t:'The road and the wagon', enc:{ label:'At the wagon', group:[['bloomed-wolf', 3], ['sporeling', 4], ['bloom-stalker', 1]], where:'party' }, beats:[
        'The wagon is on its side in the ruts, two casks split and steaming in the cold. The driver is gone; his boots are not.',
        'The Bloomed Wolves are drinking from the puddle of must. They are drunk, which makes them worse, not better.',
        'Salt thrown on the spilled wine makes it hiss and go clear. Let a player notice.' ] },
      { t:'The press house', delve:{ template:'winery', floors:2, note:'Builds the vineyard and the press house (floor 1) and the cellars (floor 2). Start the party at the foot of the slope.' }, beats:[
        'The vintner opens the door with a pitchfork and closes it again with his shoulder. He has a wife, three grown children and one grandchild, and he will not leave without all of them.',
        'He names every wine like a child and grieves the lost ones the same way. Let him list them while he bars the door.',
        'Ask the table: who goes down to the cellar, and who stays to hold the door? Then do both at once.' ] },
      { t:'The cellars', enc:{ label:'In the vats', group:[['carrier-hulk', 1], ['bloom-vessel', 2], ['cyst-node', 2], ['bloom-stalker', 1]], where:'random' }, beats:[
        'Floor 2. The vats breathe. Cyst-nodes have rooted in the barrel staves; break a node and the barrel round it goes quiet.',
        'The Bloom Stalker hangs among the racks with its knees folded wrong. It takes whoever carries the light.',
        'The biggest vat has stood up. The Carrier Hulk inside it was the cellarman; it still wears his apron.',
        'The old cask sits alone at the end of the last row. Nothing has grown within ten feet of it. The salt crusted round its bung is older than anyone alive.' ] },
      { t:'The good year', beats:[
        'If they save the press house, the vintner gives them the old cask\'s last three bottles. "Not for drinking. For Krezk. They will open the gate for this year. They will open it for nothing else."',
        'If they broke the vats to save the cellar, the family will remember both: the wine they lost and the lives they kept. Tick nothing. Let it sit.',
        'The salt on the old cask is the first clue the party has that salt is a weapon and not just a ward. Let them work out the rest.' ] },
    ],
    npcs:['winemaker'],
    loot:['Three bottles of the oldest vintage (the gate of Krezk opens for them)', 'A pruning knife that never rusts: once a day, cut a Seeded person\'s cyst out cleanly (1d6 slashing to them, Seeded ends)', 'The vintner\'s debt (he will hide one of them, once, and never tell)'],
    tick:{ bloom:1, undertow:1 },
    ending:'As they leave, the vintner pours a cup from a broken barrel onto the ground for the driver. The ground drinks it. Somewhere downhill, very faintly, something drinks it too.',
    levelUp:'Stay at 6.' },

  { n:13, title:'Krezk and the Abbey — A Pool That Holds', level:'6 → 7', gaze:4, length:'3–4 hours',
    hook:'Krezk\'s gate opens for wine. The abbey above it has been taking in the sick, and not giving them back.',
    premise:'The walled village under the mountain, the pool by its chapel, and the abbey on the crag above. The pool\'s water is the one holy water in the valley the Seep cannot put a skin on, and the party will need barrels of it. The Abbot has been treating the Seeded with something worse than the Seep. The abbey\'s mercy clock is the real enemy here.',
    book:'Run Krezk, its burgomaster, its pool and the abbey from your book. The app\'s Krezk template builds the walled village, the chapel and the pool, and the road on up to the abbey.',
    flood:'The Abbot has learned that the Seep will not touch flesh it thinks is already dead. So he has been killing the Seeded, a little, and stitching them back: not cured, but no longer interesting to the Chorus. He calls it grace. His patients call it nothing; they cannot speak. The pool below the chapel is clean because of what was drowned in it long ago, and the Abbot wants to know why. If the party tells him, the abbey clock ticks.',
    open:'Krezk\'s wall is older than its village, and its gate is shut in daylight. A face appears over it, looks at the bottles in your hands, and disappears. Then a chain runs somewhere inside the stone, and the gate opens exactly wide enough for one person at a time.',
    scenes:[
      { t:'The gate and the burgomaster', delve:{ template:'krezk', floors:1, note:'Builds Krezk: the wall and gate, the houses, the chapel and the pool, and the road up the mountain. Start the party at the gate.' }, beats:[
        'Dmitri Krezkov takes the bottles, counts them twice and lets them in. He has buried a son this year and does not want strangers who might be the reason he buries another.',
        'Krezk has had no Seeded. Everyone credits the pool. Everyone is right.',
        'Ask what the party tells him about Vallaki. Whatever they say reaches the abbey by morning.' ] },
      { t:'The pool', beats:[
        'Clear, cold, very still. A hero who looks into it sees the bottom, and the bottom is further down than it should be.',
        'A Seeded person dipped in it stops being Seeded, once. Water carried from it in a sealed cask stays holy for a month, and the Seep cannot skin it over. They will want several casks. The burgomaster wants a favour for every one.',
        'Something rests at the bottom. Leave it there. It is the reason the water holds, and taking it out would make Krezk like everywhere else.' ] },
      { t:'The abbey', enc:{ label:'The Abbot\'s patients', group:[['flesh-golem', 1], ['srd-ogre-zombie', 1], ['zombie', 8]], where:'random' }, beats:[
        'Up the switchbacks in the cloud. The bell rings for no service. The Abbot meets them on the steps with clean hands and a kind face.',
        'His patients are in the old dormitory, stitched and quiet, too many of them. One is someone the party rescued in Vallaki. Pick who would hurt most.',
        'If they confront him, his first-made rises to stand between them. He does not order it to; it loves him.',
        'Tick Abbey mercy +1 for every patient they leave. Tick it down by one if they carry a patient to the pool.' ] },
      { t:'What the Abbot knows', beats:[
        'He is the only one in the valley who has cut the Seep open on a table and watched it think. He knows it is one mind, and that it is afraid of being dry.',
        'He will trade that, and the location of the thing it is most afraid of, for the reason the pool holds. Do not let it be an easy trade.' ] },
    ],
    npcs:['krezkov', 'abbot'],
    loot:['Casks of water from the pool of Krezk (holy for a month; the Seep cannot skin it)', 'The Abbot\'s notes: the Seep is one mind, and it fears being dry', 'Krezk\'s favour, or its grudge'],
    tick:{ abbey:1, undertow:1 },
    ending:'That night, the pool in Krezk freezes in a perfect circle, and in the ice is the shape of a hand pressed up from underneath. It does not break through. Not yet.',
    levelUp:'Level 7 at the end of the session.' },

  { n:14, title:'Berez — The Drowned Map', level:'7', gaze:5, length:'3–4 hours',
    hook:'Every river in the valley runs to Berez in the end. So does the Undertow\'s water.',
    premise:'The drowned village in the river marsh, its huts on islands and its causeways rotting, and the old woman who has lived there since before it drowned. She knows where every drop of water in Barovia goes, because she has been listening to it for centuries. The party needs her map of the deep drains: where the Undertow\'s water runs, and where it can be cut.',
    book:'Run Berez and its witch from your book (use the night hag\'s numbers here if you want her to survive a first meeting). The app\'s Berez template builds the marsh, the causeways and the walking hut.',
    flood:'The Seep came down the river and the marsh would not have it. The hag has kept it out of Berez for a year with a bargain nobody else would make: she feeds it. Not people, yet. Memories, drowned in jars. The jars are nearly empty, and the Seep is hungry. She will give the party her map if they bring her one thing: a memory she can feed it that it cannot digest. Only one kind will do. Something it never got.',
    open:'The road ends in water. Grey huts sit on their islands like crows on fence posts, roofs fallen in, doors open to the reeds. Only one has smoke coming out of it. As you watch, it shifts its weight from one leg to the other.',
    scenes:[
      { t:'The causeways', enc:{ label:'What lives in the reeds', group:[['grave-ghoul', 4], ['husk', 4], ['stalker', 1]], where:'party' }, beats:[
        'Every causeway gives under someone once. Let them choose who walks first.',
        'The drowned of Berez still keep house below the waterline. Some have Seep in them, and some do not, and from the causeway you cannot tell which.',
        'Something long and pale keeps pace under the water beside the causeway. The Hollowstalker waits for the causeway to give.' ] },
      { t:'The walking hut', delve:{ template:'berez', floors:1, note:'Builds the drowned village: the islands, the causeways and the hut that walks. Start the party where the road meets the water.' }, beats:[
        'It walks toward them, slowly, the way a dog comes to a stranger. If they run it follows. If they stand still it sits down.',
        'Inside, shelves of jars, each with an inch of black water and a little light moving in it. A memory each. Most are nearly empty.',
        'She is kind to them, the way a butcher is kind to a calf.' ] },
      { t:'The bargain', enc:{ label:'If they refuse her', group:[['night-hag', 1], ['srd-shambling-mound', 1], ['grave-ghoul', 4]], where:'random' }, beats:[
        'She wants a memory the Seep cannot digest. Let the players work out that it means Dutcher: a hero who has eaten the Oven\'s bread, sat by its fire or stood at the cairn has one.',
        'The memory is not lost, only copied. But the hero who gives it forgets the taste of that bread forever, and knows it.',
        'If they will not pay, she has a second price, and it is a name from the dinner at the castle. The Count told her it would come to this.',
        'Fight her and the marsh fights with her. Win and the map drowns with her, unless someone reads it first.' ] },
      { t:'The map', beats:[
        'Drawn on a fish skin in river mud: every drain under the valley, and they all run to two places. The font beneath Saint Andral\'s, and the cistern under the Count\'s castle. Between them, under Lake Zarovich, is a knot where the water turns over. That is where the Undertow sleeps.',
        'The hag laughs when they understand it. "He never told you he was sitting on its other end? Then he wanted you to hear it from me."' ] },
    ],
    npcs:['hag', 'count'],
    loot:['The hag\'s fish-skin map of the drains (the Undertow sleeps under Lake Zarovich, where the water turns over)', 'A jar of someone\'s memory, unclaimed (Advantage on one check about Barovia\'s past)', 'The walking hut\'s regard: it will come when they whistle in the marsh, once'],
    tick:{ undertow:1, price:1 },
    ending:'That night every hero dreams of bread, except the one who paid. They dream of water, and of someone very large, deep down, chewing something it cannot swallow.',
    levelUp:'Stay at 7.' },

  { n:15, title:'The Lonely Tower — The Hunter\'s Last Notes', level:'7 → 8', gaze:5, length:'3–4 hours',
    hook:'The last hunter has locked himself in his tower on the tarn. He is writing very fast, and he has stopped answering the door.',
    premise:'The island tower south of the castle, the tarn round it, and the man inside. The last hunter has spent a year learning the Seep the way he learned every other monster: by letting it close. Now it is in him, and he is writing down what it thinks from the inside. His notes are the anatomy the party needs. Finishing them will cost him the rest of himself.',
    book:'Run the Lonely Tower and its door from your book, and the hunter\'s history (and whoever else in your book is looking for him). The app\'s Lonely Tower template builds the island, the workroom, the upper room and the roof.',
    flood:'The Seep took him slowly because he let it, and because it was curious too. The two of them have been interviewing each other through the walls of his body. He knows where its mind sits and how long it takes to move from one body of water to another; it knows everything about killing vampires. The Count wants the hunter alive and useful. The Seep wants the hunter finished and digested. The hunter wants one clean kill. They cannot all have what they want.',
    open:'The tarn is black and perfectly flat, and the tower stands up out of it on its little island like a finger raised for quiet. One window high up is lit. Inside it, a man\'s shadow is writing, stops, holds its head in both hands for a long moment, and goes back to writing.',
    scenes:[
      { t:'The tarn', enc:{ label:'The Count\'s hunters', group:[['spawn', 2], ['night-spawn', 1]], where:'party' }, beats:[
        'The Count has sent for the hunter too, politely: two of his spawn wait on the shore to escort him to the castle. They offer to escort the party as well.',
        'They will not cross running water, and the tarn is not running. Let a player wonder why the Count has not simply walked across it himself.',
        'If the party fights them, the window upstairs goes dark, and stays dark until the last spawn falls.' ] },
      { t:'The tower', delve:{ template:'tower', floors:3, note:'Builds the island and the workroom (floor 1), the upper room (floor 2) and the roof (floor 3). Start the party on the shore path.' }, beats:[
        'The door is as stubborn as your book says, and the hunter will not open it. Let the party talk to him through it. He answers like a field report, sometimes in two voices.',
        'Inside, the walls are papered with notes: diagrams of the Seep\'s body that is not a body, its pulse, its sleep. Some pages are in his hand. Some are in a hand that is not his and is getting neater.' ] },
      { t:'The interview', beats:[
        'He needs one more night to finish. By dawn the Seep will have him. He knows. He has done the sums.',
        'Choice one: sit the night with him. Every hour, one hero hears the Seep speak through him and must answer one question honestly; the Chorus learns something true about each of them. By dawn the anatomy is finished.',
        'Choice two: carry him to Krezk\'s pool tonight. He lives, clean, furious. The anatomy is half done, and he will spend the rest of the campaign trying to finish it the hard way.',
        'Whatever they choose, he asks the same thing at the end: that if it comes to it, someone makes it a clean kill. Ask who promises.' ] },
      { t:'What leaves him', enc:{ label:'What leaves him at dawn', group:[['stalker', 2], ['seepling', 4]], where:'random' }, beats:[
        'If they sat the night, the Seep leaves him at dawn all at once, through the mouth, the eyes and the ink on the walls. It is not interested in him any more. It has what it came for.',
        'The hunter, emptied, is still alive for a minute. That is the minute for the promise.' ] },
    ],
    npcs:['van', 'count'],
    loot:['The last hunter\'s anatomy of the Seep (finished, or half finished and still being written)', 'His silvered kit: a crossbow, twenty bolts, a stake that has been sharpened very many times', 'Whatever the Seep learned about each of them that night (the DM keeps the list)'],
    tick:{ undertow:1, patience:1 },
    ending:'On the roof, the party finds the hunter\'s last page weighted under a stone. It is in the neat hand. It says: "Thank you for the interview. Come and see me. I am under the lake."',
    levelUp:'Level 8 at the end of the session.' },

  { n:16, title:'Argynvostholt — The Beacon', level:'8', gaze:6, length:'3–4 hours',
    hook:'On the ridge north of the lake, the burned hall of a dead order. Its beacon has been dark for a long time.',
    premise:'The ruined hall of the knights who rode against the Count and lost, and still have not stopped riding. Their beacon, lit, burns with a fire that does not care what it lands on: it burns wet. The party needs a lantern of it. The knights will not give their fire to anyone who will not swear to use it on the Count first.',
    book:'Run Argynvostholt, its knights, its dragon and what lighting the beacon takes from your book. The app\'s Argynvostholt template builds the courtyard and great hall, the upper galleries and the crypt.',
    flood:'The Seep tried the knights first. Dead men full of water, sitting in a cold hall: it should have been easy. It could not get in. They were already full of something: the one thing they have left, which is the oath. Purpose keeps the Seep out the way salt does. The knights know it, and are proud of it, and will not hear that there is anything in the valley worse than the Count. The Seep, shut out of the knights, has gone into the crypt instead, and is working at the dragon\'s bones.',
    open:'The hall stands on its ridge with its roof gone, and snow falls straight into it. At the top of the broken tower is an iron cage, empty and black. Below, in the courtyard, a knight in burned armour stands at attention in the snow. He has been waiting a very long time. He does not look surprised to see you.',
    scenes:[
      { t:'The courtyard and the hall', delve:{ template:'argyn', floors:3, note:'Builds the courtyard and great hall (floor 1), the upper galleries (floor 2) and the crypt of the knights (floor 3). Start the party at the gate.' }, beats:[
        'The last knight of the order takes them in. He is courteous, and has not slept since the order fell. He will tell them how it fell, in his own words, once.',
        'The knights in the great hall sit at a long table with no food on it. They look up when anyone says the Count\'s name, all at once.' ] },
      { t:'The oath', enc:{ label:'If they will not swear', group:[['revenant', 3]], where:'party' }, beats:[
        'The knights will give the beacon\'s fire to those who swear to turn it on the Count. The party needs it for the Undertow. They can lie, swear and mean it, or try to change the oath.',
        'A lie works, but a hero who swore falsely here is seen by every revenant in the valley for the rest of the campaign, and the knights will come for them when the Undertow is done.',
        'Changing the oath takes something the knights respect: a deed, a confession, or proof that the Seep is in their crypt. The proof is downstairs.' ] },
      { t:'The crypt', enc:{ label:'In the dragon\'s crypt', group:[['bulwark', 1], ['husktemplar', 2], ['husk', 2]], where:'random' }, beats:[
        'Floor 3. The Seep has built itself an Ossuary Bulwark out of the crypt\'s dead, and is pressing grey hands into the great bones at the back, trying to learn the shape of a dragon.',
        'If the knights see it, they stop arguing. They come down the stairs together in the order they died.' ] },
      { t:'The beacon', beats:[
        'However they win the fire, lighting the beacon is a sight the whole valley sees. The Count sees it from his window, and the Gaze rises by one, and stays risen for a night.',
        'The flame in a lantern lit from the beacon does not go out in rain, under water, or when the Seep is thrown on it. It burns the Seep like oil. It burns anything else as well; keep it shuttered.' ] },
    ],
    npcs:['knight', 'count'],
    loot:['A lantern lit from the beacon of Argynvostholt (fire that burns wet; shuttered, it keeps)', 'The order\'s blessing or its grudge, depending on the oath', 'A scale from the dragon\'s bones: resistance to necrotic damage while carried, and the Seep can find it anywhere'],
    tick:{ undertow:1, price:1 },
    ending:'As they ride away, the beacon goes on burning on the ridge behind them. In its light, for the first time in a hundred years, the knights take their seats at the long table and begin to talk among themselves.',
    levelUp:'Stay at 8.' },

  { n:17, title:'Yester Hill — The Green Heart', level:'8 → 9', gaze:6, length:'3–4 hours',
    hook:'The singers on Yester Hill have stopped singing to the Count. They have found something new to sing to.',
    premise:'The bare hill at the valley\'s western edge, its ring of stones and the tree in the middle that is not a tree. The singers, who have kept the hill for the Count for generations, have grafted the Bloom onto their tree and called it the land\'s answer to him. Under the graft, the tree\'s own heart is still green: the valley\'s life from before the Count and before the Bloom. The party needs it, and the singers will die to keep the graft.',
    book:'Run Yester Hill, its singers and its tree from your book for their numbers and what the book has them making. The app\'s Yester Hill template builds the hilltop, the ring and the fire.',
    flood:'The Bloom offered the singers what the Count never has: a reply. When they sing to it, it sings back, and the hill is greener than it has been in three hundred years. It is green the way a wound goes green. The singers love it. The tree is drowning in it. The green heart inside it is the one thing on the hill neither the Count nor the Bloom has touched, and if the party takes it out, the hill goes grey and the singers lose the only voice that ever answered them.',
    open:'Yester Hill has been bare for as long as anyone remembers. It is not bare now. Grass up to the knee, flowers that open and close as you climb, and at the top, in the ring of stones, a tree that is breathing. The singers stand round it in a circle, hand in hand, and they are smiling.',
    scenes:[
      { t:'The hillside', delve:{ template:'yester', floors:1, note:'Builds the hilltop, the ring of stones, the singers\' fire and the tree. Start the party at the foot of the slope.' }, beats:[
        'The grass closes over their boots and does not want to let go. Ask for a Constitution save every hundred feet; failure is a level of exhaustion that ends at the next long rest.',
        'A singer comes down to meet them, gentle, joyful, half her face gone soft and green. She thanks them for coming to hear it sing.' ] },
      { t:'The singers', enc:{ label:'The singers and their guard', group:[['srd-druid', 4], ['srd-awakened-tree', 3], ['bloomed-wolf', 4]], where:'party' }, beats:[
        'They do not want to fight, and will not let anyone near the tree. Talk works on some; the first singer can be reached, the rest follow her.',
        'If the party brings salt into the ring, the singing stops for a moment. In the silence, the tree makes a sound like someone waking up in pain.' ] },
      { t:'The grafted tree', enc:{ label:'The tree, waking', group:[['srd-treant', 1], ['bloom-stalker', 2], ['sporeling', 6]], where:'random' }, beats:[
        'Cut into the graft and the tree fights back with the Bloom\'s strength and its own anger. The Bloom Stalkers drop out of its crown.',
        'The lantern from Argynvostholt, if they have it, burns the graft off clean. The tree screams in two voices, then one.',
        'Inside, where the trunk splits, is a heart of green wood the size of a fist, warm, beating very slowly. It does not want to be taken. It will go with someone who promises to plant it somewhere it is needed.' ] },
      { t:'After', beats:[
        'Without the heart the hill goes grey again in an hour. The singers sit in the dead grass and weep, or turn on the party, or turn on each other. Their first singer asks the party one question: "Now what will answer us?"',
        'Somebody at the table might have a good answer. Let them give it. If it is the Count, the Count hears.' ] },
    ],
    npcs:['singer'],
    loot:['The green heart of Yester Hill (plant it where the water turns over)', 'A singer\'s torc: once a day, Speak with Plants, and the plants always tell the truth', 'The first singer\'s friendship, or her curse'],
    tick:{ undertow:1, bloom:-1 },
    ending:'The heart beats once in its carrier\'s pack on the way down, out of time with theirs. Far off across the valley, under the lake, something feels it and turns over in its sleep.',
    levelUp:'Level 9 at the end of the session.' },

  { n:18, title:'Lake Zarovich — The Water Turns Over', level:'9', gaze:7, length:'3–4 hours',
    hook:'The fishermen of Lake Zarovich have stopped going out. The lake has started coming in.',
    premise:'The black lake beside Vallaki, where the hag\'s map says the Undertow sleeps. The party comes to make ready: lay the salt, pour Krezk\'s water, mark the place where the water turns over. The lake knows they are coming. And on the shore, at sunset, the Count is waiting to name his price.',
    book:'Run the lake and its shore from your book for who fishes there and what the book keeps in the water. The app\'s Lake Zarovich template builds the shore, the jetty, the boathouse and the fisher\'s hut.',
    flood:'The Undertow is waking, and it is not ready either. It has been sending up pieces of itself to see who is on the shore: the Budding Mind, a thing that is mostly attention, rises in the reeds and watches. Everything the party does here tonight, it remembers in the morning. Everything they hide from it, it cannot plan for. A party that has the hunter\'s anatomy knows exactly how long it takes to learn.',
    open:'The lake is so still it holds the whole sky, every star, the castle on its pillar and the lights of Vallaki along its edge. Then, a long way out, one of the stars goes out, and comes back, as if something very large has just breathed in under the surface.',
    scenes:[
      { t:'The shore', delve:{ template:'lakeshore', floors:1, note:'Builds the shore, the jetty, the boathouse and the fisher\'s hut. Start the party on the road from Vallaki.' }, beats:[
        'The fisher\'s family will row them out for the price of the boat. They will not row back. They are leaving Barovia tonight, they say, and they believe it.',
        'Laying the salt line takes the evening. Pouring Krezk\'s water marks a patch where the Chorus cannot sing. The hag\'s map shows them where the knot is: a boat\'s length across, a mile out, a thousand feet down.' ] },
      { t:'What rises to look', enc:{ label:'What rises to look', group:[['mind', 1], ['seepling', 6], ['husk', 4]], where:'party' }, beats:[
        'The Budding Mind comes up out of the reeds with the Seeplings and the Husks around it like courtiers. It does not attack at once. It asks questions, in the voices of everyone the party has lost.',
        'Every question it gets answered, it remembers. Kill it before it sinks and the Undertow wakes not knowing what they carry. Let it sink and it knows.' ] },
      { t:'The price', beats:[
        'At sunset the black carriage stops at the end of the jetty. He walks out over the water to meet them, and the water bears him up, because it is his.',
        'Now he names his price for the salt, the stair and the quiet roads. It is a person: someone at his table, for one night or forever. He will take a different name if the party offers one, but only if it costs them as much.',
        'If Ireena is with them, he asks her. He does not ask the party. Let her choose, and let the table live with it.',
        'If they refuse, he goes. He is disappointed. Fill his patience; he will come for the price his own way after the lake.' ] },
    ],
    npcs:['count', 'ireena'],
    loot:['The salt line and the patch of Krezk water, laid and waiting', 'The place where the water turns over, marked with a buoy of the fisher\'s boat', 'Whatever the Count was paid'],
    tick:{ undertow:2, price:2 },
    ending:'At midnight the lake turns over. Every well in Vallaki sings for an hour. When it stops, the surface is still again, and the stars are back, and in the middle of the lake there is a hole in the water that does not fill.',
    levelUp:'Stay at 9.' },

  { n:19, title:'The Guest Beneath — Where the Water Turns Over', level:'9 → 10', gaze:8, length:'4 hours',
    hook:'The hole in the lake goes all the way down. At the bottom, the Undertow is awake, and it has been expecting them since dinner.',
    premise:'The end of Arc II. The party goes down through the hole in the lake to the knot where every drain in the valley meets, with whatever they gathered: salt, the pool\'s water, the hag\'s map, the hunter\'s anatomy, the beacon\'s fire, the green heart. Each one they have is a door the Undertow cannot close. Each one they lack is a door it can. The Count watches from his cistern, at the other end of the water.',
    book:'Nothing in your book. The Undertow\'s statblock is in the Bestiary. The app\'s Deep Caverns template builds the way down: open caverns, side passages, the black lake at the bottom.',
    flood:'The Undertow is not evil, any more than a flood is. It is one mind made of everyone it has drowned, and it wants what every mind wants: to go on. It will offer them that too. Each hero gets one offer, in the voice of someone they lost, and each offer is real. The party wins if they plant the green heart in the knot and hold it until the land takes the water back. They do not have to kill the Undertow. They have to make it somewhere else\'s weather.',
    open:'The water stands up on either side of you like walls of black glass, and the hole goes down, and down, and the light from the lantern goes with you. Far below, something enormous is singing the song the singers on Yester Hill used to sing, and it has every one of their voices.',
    scenes:[
      { t:'The way down', delve:{ template:'caverns', floors:4, note:'Builds the way down under the lake: four floors of open caverns and side passages, the black lake at the bottom. Start the party on floor 1.' }, beats:[
        'Floor by floor, the walls are the bottom of the lake: drowned boats, drowned trees, drowned people standing upright with their eyes open. They turn their heads to follow the lantern.',
        'Each arm against the Undertow the party carries opens a way: salt makes a path it will not cross, Krezk\'s water a room it cannot sing in, the map a shortcut, the anatomy the knowledge of when it sleeps. For each arm they lack, add a floor\'s worth of Shift.' ] },
      { t:'The Chorus', enc:{ label:'The Chorus stands up', group:[['colossus', 1], ['quill', 2]], where:'party' }, beats:[
        'Floor 3. Everything the Seep ever took, built into a Reliquary Colossus, with Quill-Choirs singing it into motion. The beacon\'s fire is the fast answer here; the slow answer is to make it listen to the gap in the Chorus.',
        'If a hero carries the Oven\'s bread, the Colossus stops for one round to look at them. The whole Chorus goes quiet, the way a room does when someone it remembers walks in.' ] },
      { t:'The knot', enc:{ label:'The Undertow', group:[['undertow', 1]], where:'random' }, beats:[
        'Floor 4. The Undertow fills the cavern like a held breath. It makes its offers first: one each, in a lost voice. Anyone who takes one leaves the fight, unharmed, and is never quite theirs again.',
        'The hunter\'s anatomy says where its mind sits and when it moves. Strike there at the right moment for double damage, once a round.',
        'Plant the green heart in the knot, where the water turns over. Then hold it for three rounds while the land wakes up around it. That is the fight. Whoever holds the heart cannot be moved by the Undertow while the salt line holds.',
        'At the third round the water starts to run the right way: down and out, under the mountains, out of Barovia. The Undertow goes with it, singing, and is gone.' ] },
      { t:'The other end', beats:[
        'Coming up, the party surfaces in the Count\'s cistern, not the lake. He is on the stair, clapping, once.',
        'If he was paid, he thanks them for their company, and takes what he was promised before dawn. If he was not, he lets them go home, because he can wait, and he would like them to know he can.',
        'This is the end of Arc II. The valley is his again, all of it, with nothing in it but him. Ask the table whether that is better.' ] },
    ],
    npcs:['count', 'ireena', 'van'],
    loot:['The Undertow\'s last offer, if anyone took it', 'A drop of the water that ran out of Barovia: once, it can carry one message past the Mists', 'The valley, ownerless of anything but him'],
    tick:{ undertow:-8, bloom:-4, patience:2 },
    ending:'At dawn, for the first time since the iron thing fell out of the sky, the valley is quiet. No singing in the wells. No green light in the trees. The mist lies in the low places like a cat asleep. And from every window in the castle, a light comes on.',
    levelUp:'Level 10.' },
];
