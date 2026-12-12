// 🖨 Everything Dread Delve prints for a real table, in one place (the Maps tab's print shelf), grouped by when and
// where it is used: before Session 0, behind the DM's screen, on the table, in the players' hands. Each entry names
// the button's action (ui/events.js), what it makes, roughly how much paper and where the same button also lives,
// so a DM getting ready for game night can work down the list. printShelfHTML() draws it. Pure: strings only.
const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

export const PRINT_SHELF = [
  { g:'Before Session 0', items:[
    { act:'printPrimer', label:'Player primer', about:'A trifold for each player: the castle on the cover, the Gaze, the Bloom and salt, staying alive, lines for their name', paper:'1 sheet each, both sides', home:'Maps tab' },
    { act:'printSafety', label:'X-card, lines and veils', about:'Two X-cards to cut out for the middle of the table, and a sheet of the valley\'s hard subjects to mark fine, veil or line together', paper:'2 pages', home:'Maps tab' },
    { act:'printSheet', label:'Every hero sheet', about:'Each hero on one page: portrait, scores in shields, hit point boxes, slot and use bubbles, Session 0 answers', paper:'1 page a hero', home:'Tokens tab' },
    { act:'printBonds', label:'Bond cards', about:'Six questions for each player to answer by hand: the smell of home, who they owe, who they would go back for', paper:'4 to a page', home:'Story tab' },
    { act:'printValley', k:'players', label:'Players\' valley map', about:'Only where they have been, with a question mark down roads to places they have heard of', paper:'1 page', home:'Valley tab' },
    { act:'printAll', label:'The whole DM guide', about:'Every session with its painted title card and cut-out handouts', paper:'a few pages a session', home:'Story tab' },
  ] },
  { g:'Behind your screen', items:[
    { act:'printScreen', label:'DM\'s screen', about:'Conditions, the Gaze 1 to 10, DCs, cover and actions on your side; the castle on theirs', paper:'2 pages to glue and fold', home:'Maps tab' },
    { act:'printLedger', label:'Night\'s ledger', about:'This session\'s page to fill in by hand as you play: who came, the Gaze, the clocks, faces met, places, loose threads', paper:'1 page a night', home:'Story tab' },
    { act:'printLedger', k:'blank', label:'Blank ledger', about:'The same page with nothing written in, for any night', paper:'1 page a night', home:'Maps tab' },
    { act:'printTrackers', label:'Gaze and clocks', about:'Ten painted eyes to slide a coin along and seven dials to pencil in', paper:'1 page', home:'Story tab' },
    { act:'printTables', label:'Whim Die and Shift table', about:'Every row with its painting and what it does in plain words', paper:'2 pages', home:'Gaze tab' },
    { act:'printTraps', label:'Trap cards', about:'The tell and the trap sprung, the DCs and the words to read', paper:'2 pages', home:'Maps tab' },
    { act:'printCards', label:'Creature cards', about:'Everyone on this floor with stats, attacks and wound boxes', paper:'4 to a page', home:'Tokens tab' },
    { act:'printImprov', label:'Improv sheets', about:'Names for the folk and the Vistani, then trades, habits, voices, looks, wants and fears, all d30 tables to roll a stranger', paper:'3 pages, sideways', home:'Tokens tab' },
    { act:'printFaces', label:'DM face cards', about:'All eighteen faces: wants, fears, voice, if they die', paper:'5 pages', home:'Story tab' },
    { act:'printCalendar', label:'The valley\'s calendar', about:'This moon a day to a box: the moon\'s face, the sky painted, where they arrived, and the next three days\' likely weather', paper:'1 page', home:'Valley tab' },
    { act:'printValley', label:'The valley map', about:'Every place in ink on parchment, one page and a four-page poster', paper:'5 pages', home:'Valley tab' },
  ] },
  { g:'On the table', items:[
    { act:'printCompany', label:'The company', about:'Every hero\'s face in a gilt frame on the castle\'s wall, names on brass plates, to stand by the table', paper:'1 page', home:'Night tab' },
    { act:'printWanted', label:'Wanted posters', about:'Every town\'s posted notices as posters on stained paper, with the hero\'s face when the notice names them', paper:'1 page a name', home:'the ledger\'s Town bounties' },
    { act:'printDinner', label:'The Count\'s table', about:'For session 11: place cards to fold for each hero, Ireena and the empty chair, and silver covers with each smell of home underneath', paper:'2 or 3 pages', home:'Story tab, session 11' },
    { act:'printMap', k:'all', label:'Battle map', about:'This floor at an inch to a square across Letter pages, no secrets on it', paper:'depends on the floor', home:'Maps tab' },
    { act:'printMap', k:'seen', label:'What they\'ve seen', about:'Only the ground the party has explored', paper:'depends on the floor', home:'Maps tab' },
    { act:'printMinis', label:'Paper minis', about:'Fold-over standees for every hero and each creature on this floor', paper:'a few pages', home:'Tokens tab' },
    { act:'printCounters', label:'Counters', about:'Inspiration, the Count\'s eye, salt, the Bloom, light, loot, traps, locked doors, holy water and fog, and numbered discs for look-alike minis', paper:'2 pages, card if you have it', home:'Tokens tab' },
    { act:'printTokens', label:'Rings and tents', about:'Condition rings for the bases and initiative tents', paper:'a few pages', home:'Tokens tab' },
    { act:'printRoadDeck', label:'Road deck', about:'Every road event as a playing card, with a page of backs', paper:'5 pages', home:'Valley tab' },
    { act:'printFortune', label:'The fortune', about:'Five fold-over cards and slips with what each one said', paper:'2 pages', home:'Night tab' },
  ] },
  { g:'In the players\' hands', items:[
    { act:'printValley', k:'route', label:'The road so far', about:'The players\' map with the way they went drawn on it in red ink, each day\'s number in a wax dot', paper:'1 page, or 4 as a poster', home:'Valley tab' },
    { act:'printCrier', label:'The Valley Crier', about:'A broadsheet from the town where they last stopped: a headline that follows the Gaze, rumours, notices, prices, a woodcut of the town', paper:'1 page', home:'Valley tab' },
    { act:'printInvites', label:'Invitations to the next session', about:'A postcard for each hero: the next title card on the front; on the back its hook, when and where, a painted stamp, lines for an address', paper:'2 cards a page, both sides', home:'Story tab' },
    { act:'printSlips', label:'Whispers and omens', about:'Every rumour and omen the story has reached, on slips with a night painting, to hand over one at a time', paper:'2 or 3 pages', home:'Story tab' },
    { act:'printCalendar', k:'players', label:'Their calendar', about:'The days so far, each with its moon, its sky and where they were, to pencil the story in', paper:'1 page', home:'Valley tab' },
    { act:'printPrices', label:'What things cost', about:'The smith, the peddler and the priest, their goods painted and priced at the Gaze as it stands', paper:'1 page', home:'Valley tab' },
    { act:'printCrib', label:'Crib cards', about:'A turn in a fight and the rules they meet on the front, every condition with its seal on the back', paper:'1 sheet, both sides, for four', home:'Tokens tab' },
    { act:'printSpells', label:'Spell cards', about:'Every spell a hero has, with their save DC and attack', paper:'4 to a page', home:'Tokens tab' },
    { act:'printItems', label:'Treasure cards', about:'Every magic item the party carries, painted, with charge bubbles', paper:'4 to a page', home:'Tokens tab' },
    { act:'printHandouts', k:'sofar', label:'Handouts so far', about:'Every handout up to the session they are on, one to a landscape page with nothing of yours on it', paper:'1 page each', home:'Story tab' },
    { act:'printItems', k:'relics', label:'Relic cards', about:'The six arms against the Undertow, on velvet', paper:'2 pages', home:'Story tab' },
  ] },
];
export const shelfCount = () => PRINT_SHELF.reduce((n, g) => n + g.items.length, 0);

export function printShelfHTML(){
  const groups = PRINT_SHELF.map(g => `<div class="shelf-g"><b>${esc(g.g)}</b>${g.items.map(it =>
    `<div class="shelf-row"><button class="btn small" data-act="${it.act}"${it.k ? ` data-k="${esc(it.k)}"` : ''} title="${esc(it.about)}. Also on the ${esc(it.home)}">${esc(it.label)}</button><span class="muted">${esc(it.about)} · ${esc(it.paper)}</span></div>`).join('')}</div>`).join('');
  return `<details class="shelf"><summary>Everything to print for game night (${shelfCount()})</summary>${groups}</details>`;
}
