// 🖨 For the real table. Paper minis: the heroes and everyone on this floor, printed as fold-over standees for the real table
// (engine/standee-art.js draws them; this opens the print window). The DM's own Tokens tab button.
import { SAFETY_CSS, safetyPage, safetyTally } from '../engine/safety-tools.js';
import { INVITE_CSS, invitePage } from '../engine/invite-print.js';
import { journeyRoute, roadSub } from '../engine/valley-print.js';
import { CRIER_CSS, crierPage } from '../engine/crier-print.js';
import { gatherNotices } from '../engine/wanted-posters.js';
import { priceRow } from '../engine/price-board.js';
import { SELLER_STOCK } from '../data/trade.js';
import { weatherFor } from '../engine/weather.js';
import { moonLine } from '../engine/valley-calendar.js';
import { nextSession } from '../engine/next-time.js';
import { state, ui, whimTable, shiftTable } from '../engine/state.js';
import { toast } from '../ui/hud.js';
import { standeePage, standeeList, STANDEE_CSS } from '../engine/standee-art.js';
import { battleMapPage, BATTLEMAP_CSS } from '../engine/battlemap-print.js';
import { tableTokensPage, TOKENS_CSS } from '../engine/table-tokens.js';
import { heroSheetsPage, SHEET_CSS } from '../engine/sheet-print.js';
import { dmScreenPage, SCREEN_CSS } from '../engine/dm-screen-print.js';
import { creatureCardsPage, creatureCardList, CARD_CSS } from '../engine/creature-cards.js';
import { BEST } from '../data/bestiary.js';
import { primerPage, PRIMER_CSS } from '../engine/primer-print.js';
import { fortunePrintPage, FORTUNE_PRINT_CSS } from '../engine/fortune-print.js';
import { valleyPrintPage, VALLEY_PRINT_CSS } from '../engine/valley-print.js';
import { valley } from './overworld.js';
import { calendarPage, CAL_CSS } from '../engine/valley-calendar.js';
import { companyMessage, companyPrintPage, COMPANY_PRINT_CSS } from '../engine/company-art.js';
import { countersPage, COUNTERS_CSS } from '../engine/counters-print.js';
import { VALLEY_PLACES } from '../data/barovia-map.js';
import { playerFaceCard, dmFaceCard, faceCardsPage, FACECARD_CSS } from '../engine/face-cards.js';
import { carriedMagic, relicCardHTML, itemCardsPage, ITEMCARD_CSS } from '../engine/item-cards.js';
import { heroSpellCards, spellCardsPage, SPELLCARD_CSS } from '../engine/spell-cards.js';
import { CAMPAIGN, CAST, FORTUNE, CLOCKS, SESSIONS, PLACES, NIGHT } from '../data/campaign.js';
import { DREAD } from '../data/dread.js';
import { trackerPage, TRACKER_CSS } from '../engine/tracker-print.js';
import { roadDeckPage, ROAD_DECK_CSS } from '../engine/road-deck.js';
import { tablesPrintPage, TABLES_PRINT_CSS } from '../engine/tables-print.js';
import { trapCardsPage, TRAPCARD_CSS } from '../engine/trap-cards.js';
import { handoutPick, handoutPackPage, HANDOUT_PACK_CSS } from '../engine/handout-pack.js';
import { bondCardsPage, BONDCARD_CSS } from '../engine/bond-cards.js';
import { cribCardsPage, CRIB_CSS } from '../engine/crib-cards.js';
import { bondRows } from '../engine/bonds.js';
import { priceBoardPage, PRICE_CSS } from '../engine/price-board.js';
import { ledgerDoc, LEDGER_CSS } from '../engine/session-ledger.js';
import { slipsPage, slipLines, SLIP_CSS } from '../engine/whisper-slips.js';
import { dinnerPages, DINNER_CSS } from '../engine/dinner-print.js';
import { wantedPages, WANTED_CSS } from '../engine/wanted-posters.js';
import { bountyNotices } from '../engine/town-bounties.js';
import { TOWN_LAWS } from '../data/town-bounties.js';
import { heroCameoSVG } from '../engine/hero-portrait.js';
import { heroLook } from '../engine/look.js';
import { dinnerCourses } from '../engine/bonds.js';
import { improvPages, npcTables, IMPROV_CSS } from '../engine/improv-print.js';
import * as NPC_STARTER from '../data/npc-starter.js';
import { TRAP_KINDS } from '../data/rooms.js';
import { THEMES } from '../data/themes.js';
import { ROAD_EVENTS } from '../data/barovia-map.js';

export function printStandees(){
  const list = standeeList(state?.tokens, ui.floor);
  if (!list.length){ toast('Nobody to print yet: add the heroes or put creatures on this floor.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the paper minis.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Paper minis</title><style>${STANDEE_CSS}</style></head><body>${standeePage(list, { title:`Paper minis · ${state.floors?.[ui.floor]?.name || 'the party'}` })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The floor the DM is looking at as a battle map, one inch to a square over Letter pages: the whole floor ('all'), or
// only the ground the party has seen ('seen'). Never its secret doors or traps.
export function printBattleMap(mode = 'all'){
  const f = state?.floors?.[ui.floor]; if (!f) return;
  const seen = mode === 'seen' ? (state.explored?.[ui.floor] || new Set()) : null;
  const body = battleMapPage(f, { seen });
  if (!body){ toast(mode === 'seen' ? 'They have not seen any of this floor yet.' : 'This floor has no open ground to print.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the battle map.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Battle map · ${String(f.name || '').replace(/[<>&"]/g, '')}</title><style>${BATTLEMAP_CSS}</style></head><body>${body}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Condition rings to drop over a mini's base, and an initiative tent for each hero and each kind of creature on this
// floor (engine/table-tokens.js). Rings print even with nobody on the board.
export function printTableTokens(){
  const list = standeeList(state?.tokens, ui.floor);
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the table tokens.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Table tokens</title><style>${TOKENS_CSS}</style></head><body>${tableTokensPage(list, { title:`Table tokens · ${state.floors?.[ui.floor]?.name || 'the party'}` })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Hero sheets on paper, one to a Letter page (engine/sheet-print.js): the one asked for, or every sheet kept.
export function printHeroSheets(id){
  const all = Object.values(state?.characters || {}), list = id ? all.filter(c => c.id === id) : all;
  if (!list.length){ toast('No sheets to print yet.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the sheets.'); return; }
  const title = list.length === 1 ? String(list[0].name || 'Hero').replace(/[<>&"]/g, '') : 'Hero sheets';
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>${SHEET_CSS}</style></head><body>${heroSheetsPage(list)}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The DM's screen to print and fold (engine/dm-screen-print.js): two landscape pages, the DM's side and the players'.
export function printDmScreen(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the screen.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>DM's screen</title><style>${SCREEN_CSS}</style></head><body>${dmScreenPage({ title:CAMPAIGN?.name })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// A card for each kind of creature on this floor (engine/creature-cards.js), four to a page, with wound boxes for as many
// of that kind as stand here.
export function printCreatureCards(){
  const list = creatureCardList((state?.tokens || []).filter(t => t.floor === ui.floor && !t.flags?.gone), BEST);
  if (!list.length){ toast('No creatures on this floor to print.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the creature cards.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Creature cards</title><style>${CARD_CSS}</style></head><body>${creatureCardsPage(list, { title:`Creature cards · ${state.floors?.[ui.floor]?.name || 'this floor'}` })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// A card for every spell a hero knows (engine/spell-cards.js), four to a page: the one hero asked for, or every caster.
export function printSpellCards(id){
  const all = Object.values(state?.characters || {}), list = id ? all.filter(c => c.id === id) : all;
  const cards = list.flatMap(heroSpellCards);
  if (!cards.length){ toast(id ? 'This hero has no spells to print yet.' : 'Nobody has spells to print yet.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the spell cards.'); return; }
  const title = list.length === 1 ? `${String(list[0].name || 'Hero').replace(/[<>&"]/g, '')}'s spells` : 'Spell cards';
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>${SPELLCARD_CSS}</style></head><body>${spellCardsPage(cards, { title })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Treasure cards (engine/item-cards.js), four to a page: every magic thing the heroes carry ('carried'), or the six
// arms against the Undertow ('relics'), to hand across the table when one is won.
export function printItemCards(which = 'carried'){
  const cards = which === 'relics' ? (CAMPAIGN?.arms || []).map(relicCardHTML).filter(Boolean) : carriedMagic(Object.values(state?.characters || {}));
  if (!cards.length){ toast(which === 'relics' ? 'No relics to print.' : 'Nobody carries anything magic yet.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the treasure cards.'); return; }
  const title = which === 'relics' ? 'Arms against the Undertow' : 'Treasure cards';
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>${ITEMCARD_CSS}</style></head><body>${itemCardsPage(cards, { title })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Face cards (engine/face-cards.js): one face's card for the players, to hand across when the DM introduces them
// ('player' with an id), or every face's card for behind the screen ('dm').
export function printFaceCards(mode = 'dm', id){
  const list = id ? CAST.filter(c => c.id === id) : CAST;
  const cards = list.map(mode === 'player' ? playerFaceCard : dmFaceCard).filter(Boolean);
  if (!cards.length){ toast('No faces to print.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the face cards.'); return; }
  const title = mode === 'player' ? 'For the players' : 'Faces of Barovia, for the DM';
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>${FACECARD_CSS}</style></head><body>${faceCardsPage(cards, { title })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The valley as an ink map on parchment (engine/valley-print.js): the DM's copy with every place, or the players'
// copy with only where they have walked; one landscape page and then the same map across four pages as a poster.
export function printValleyMap(player = false, withRoute = false){
  const V = valley();
  const route = withRoute ? journeyRoute(V?.days, V?.visited) : null;
  if (withRoute && route.length < 2){ toast('The party has only been one place so far: no road to draw yet.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the map.'); return; }
  const title = withRoute ? 'The road so far' : player ? 'The valley, as far as we have walked it' : 'The Valley of Barovia';
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>${VALLEY_PRINT_CSS}</style></head><body>${valleyPrintPage({ visited:V?.visited || [], at:V?.at, player, ...(route ? { route, title, sub:roadSub(V) } : {}) }, { poster:true })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The fortune as five fold-over cards for a reading at the real table, and the DM's slips with what each card said
// (engine/fortune-print.js).
export function printFortune(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the fortune.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The fortune</title><style>${FORTUNE_PRINT_CSS}</style></head><body>${fortunePrintPage(state?.campaign?.fortune || {}, FORTUNE)}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// A player's primer to the valley (engine/primer-print.js): one sheet, both sides, folded in three. Print as many as
// there are players.
export function printPrimer(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the primer.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>What the living know</title><style>${PRIMER_CSS}</style></head><body>${primerPage({ campaign:CAMPAIGN?.name })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The X-card to cut out and the lines and veils sheet (engine/safety-tools.js), for Session 0 and every night after.
export function printSafety(k){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the X-card.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The X-card, lines and veils</title><style>${SAFETY_CSS}</style></head><body>${safetyPage({ campaign:CAMPAIGN?.name, tally:k === 'agreed' ? safetyTally(state.campaign?.safety) : null })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// ✉ Postcards for the next session (engine/invite-print.js): one for each hero on the map, two to a page, the backs
// on the next page for a long-edge flip. k: the session tonight (else the one the campaign is at).
export function printInvites(k){
  const cur = k != null && k !== '' && Number.isFinite(+k) ? +k : +(state.campaign?.session ?? 0), s = nextSession(SESSIONS, cur);
  if (!s){ toast('This is the last session in the book.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the invitations.'); return; }
  const heroes = state.tokens.filter(t => t.kind === 'pc').length;
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Invitations: session ${s.n}</title><style>${INVITE_CSS}</style></head><body>${invitePage(s, { when:ui.nextWhen || '', copies:heroes || 4, campaign:CAMPAIGN?.name })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The Count's Gaze and the seven clocks on paper (engine/tracker-print.js), picked up where the screen has them.
export function printTrackers(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the trackers.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The Gaze and the clocks</title><style>${TRACKER_CSS}</style></head><body>${trackerPage({ gaze:state.dread, clocks:state.campaign?.clocks || {}, levels:DREAD, list:CLOCKS })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Every road event as a playing card, nine to a page, with a page of backs (engine/road-deck.js).
export function printRoadDeck(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the road deck.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The road deck</title><style>${ROAD_DECK_CSS}</style></head><body>${roadDeckPage(ROAD_EVENTS, BEST)}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The Whim Die and the Shift table as this game has them (engine/tables-print.js), a page each, with their paintings.
export function printTables(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the tables.'); return; }
  const th = THEMES[state.floors?.[ui.floor]?.theme] || {}, names = Object.fromEntries(Object.entries(BEST).map(([k, b]) => [k, b?.name || k]));
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The Whim Die and the Shift table</title><style>${TABLES_PRINT_CSS}</style></head><body>${tablesPrintPage({ whim:whimTable().rows, shift:shiftTable().rows, die:state.grasp?.die || 4, colours:[th.floor, th.wall, th.trim, th.mist], names })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// A DM card for each kind of trap, four to a page (engine/trap-cards.js).
export function printTrapCards(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the trap cards.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Trap cards</title><style>${TRAPCARD_CSS}</style></head><body>${trapCardsPage(TRAP_KINDS)}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The handouts alone, one to a landscape page for the players' hands (engine/handout-pack.js): one session's, or every
// one up to the session the party is on.
export function printHandoutPack(n = state.campaign?.session || 0, which = 'session'){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the handouts.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Handouts</title><style>${HANDOUT_PACK_CSS}</style></head><body>${handoutPackPage(handoutPick(n, which))}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 700);
}

// Session 0's bond cards (engine/bond-cards.js): blank, one for each hero on the table (four at least), or each hero's
// as written down on the Story tab.
export function printBondCards(filled = false){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the bond cards.'); return; }
  const pcs = (state.tokens || []).filter(t => t.kind === 'pc').map(t => t.name);
  const body = filled ? bondCardsPage({ rows:bondRows(pcs, state.campaign?.bonds || {}) }) : bondCardsPage({ blanks:pcs.length || 4 });
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Before the mist</title><style>${BONDCARD_CSS}</style></head><body>${body}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Four crib cards for the players, a turn on the front and the conditions with their seals on the back (engine/crib-cards.js).
export function printCribCards(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the crib cards.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Crib cards</title><style>${CRIB_CSS}</style></head><body>${cribCardsPage()}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The DM's improv sheets (engine/improv-print.js): names, trades, habits, voices, looks, wants and fears as d30
// tables on three landscape pages, the same people the Tokens tab's Roll an NPC draws from.
export function printImprov(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the improv sheets.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Names in the mist</title><style>${IMPROV_CSS}</style></head><body>${improvPages(npcTables(NPC_STARTER))}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// What things cost in the valley (engine/price-board.js): the sellers' boards for the players, priced at the Gaze.
export function printPrices(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the prices.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>What things cost in the valley</title><style>${PRICE_CSS}</style></head><body>${priceBoardPage({ gaze:state.dread || 1 })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The night's ledger (engine/session-ledger.js): a page to fill in by hand while session n is played, with the heroes,
// the Gaze and the clocks as they stand now. blank: the same page with nothing written in, for any night.
export function printLedger(n = state.campaign?.session, blank = false){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the ledger.'); return; }
  const session = blank ? null : SESSIONS.find(x => x.n === +n) || null;
  const pcs = blank ? [] : (state.tokens || []).filter(t => t.kind === 'pc').map(t => t.name);
  const filled = blank ? Object.fromEntries(CLOCKS.map(c => [c.id, 0])) : (state.campaign?.clocks || {});
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The night's ledger</title><style>${LEDGER_CSS}</style></head><body>${ledgerDoc({ session, heroes:pcs, gaze:blank ? 0 : state.dread || 1, clocks:CLOCKS, filled, cast:CAST, places:PLACES })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Whispers and omens (engine/whisper-slips.js): every rumour and omen the campaign has reached, on slips to cut apart.
export function printSlips(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the slips.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Whispers and omens</title><style>${SLIP_CSS}</style></head><body>${slipsPage(slipLines(NIGHT, state.campaign?.clocks || {}))}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 700);
}

// The Count's table for session 11 (engine/dinner-print.js): a place card for each hero, Ireena and the empty chair,
// and a silver cover for each hero with their smell of home under it.
export function printDinner(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the dinner cards.'); return; }
  const pcs = (state.tokens || []).filter(t => t.kind === 'pc').map(t => t.name);
  const body = dinnerPages({ heroes:pcs, courses:dinnerCourses(pcs, state.campaign?.bonds || {}) });
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The Count's table</title><style>${DINNER_CSS}</style></head><body>${body}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Wanted posters (engine/wanted-posters.js) from the town's public notices (the ledger's Town bounties): one town, or
// every town with anyone posted. A notice that names a hero carries that hero's painted face.
export function printWanted(town = ''){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the posters.'); return; }
  const L = state.campaign?.townBounties || { cases:[] };
  const pcs = (state.tokens || []).filter(t => t.kind === 'pc');
  const likenessFor = name => {
    const t = pcs.find(p => p.name && String(name).toLowerCase().includes(p.name.toLowerCase()));
    return t ? heroCameoSVG(t.look || heroLook(state.characters?.[t.charId] || t), { name:t.name, id:t.id }, { w:384, plate:false }).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ') : '';
  };
  const towns = town && TOWN_LAWS[town] ? [town] : Object.keys(TOWN_LAWS).filter(k => bountyNotices(L, k).length);
  const body = towns.length ? towns.map(k => wantedPages(bountyNotices(L, k), { town:k, likenessFor })).join('') : wantedPages([], { town:town || 'vallaki' });
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Wanted</title><style>${WANTED_CSS}</style></head><body>${body}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// 📰 The Valley Crier (engine/crier-print.js): a broadsheet for the players from the town where the party last stopped:
// the Gaze's headline, the rumours the story has reached, the town's public notices, prices, today's sky.
// What this week's Crier says (the printed page and the TV's "Extra!" share it): the town they last stopped in, its
// notices, the rumours the story has reached, the prices at the Gaze, today's sky.
export function crierInputs(){
  const V = valley(), gaze = state.dread || 1, day = V?.day || 1;
  const place = VALLEY_PLACES.find(p => p.id === V?.at) || VALLEY_PLACES.find(p => p.id === 'village');
  const L = state.campaign?.townBounties || { cases:[] };
  const towns = TOWN_LAWS[place?.id] ? [place.id] : Object.keys(TOWN_LAWS);
  const notices = gatherNotices(towns.flatMap(k => bountyNotices(L, k)));
  const rumours = (slipLines(NIGHT, state.campaign?.clocks || {}).find(g => g.kind === 'rumor')?.lines || []).map(l => l.text);
  const prices = ['smith', 'peddler', 'priest'].flatMap(r => (SELLER_STOCK[r] || []).slice(0, 3)).map(n => priceRow(n, gaze)).filter(Boolean);
  const wx = weatherFor(day, { seed:String(V?.seed || 'barovia'), gaze, hour:12 });
  return { day, moon:moonLine(day).replace(/^(\w)/, c => c.toLowerCase()), sky:`${wx.label.toLowerCase()}, ${wx.temp}`, gaze, place, rumours, notices, prices };
}
export function printCrier(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the Crier.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The Valley Crier</title><style>${CRIER_CSS}</style></head><body>${crierPage(crierInputs())}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 600);
}

// The valley's calendar (engine/valley-calendar.js): the moon they are living through, a day to a box with its sky and
// where they arrived. players: their copy, with no likely weather for the days to come.
export function printCalendar(players = false){
  const V = valley();
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the calendar.'); return; }
  const name = id => VALLEY_PLACES.find(p => p.id === id)?.name || '';
  const where = Object.fromEntries(Object.entries(V?.days || {}).map(([d, id]) => [d, name(id)]));
  const here = V?.journey ? '' : name(V?.at);
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${players ? 'Our days in the valley' : 'The valley\'s calendar'}</title><style>${CAL_CSS}</style></head><body>${calendarPage({ day:V?.day || 1, seed:V?.seed || 'barovia', gaze:state.dread || 1, players, where, here })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The company's portraits (engine/company-art.js) on a landscape page: the heroes' faces in gilt frames on the castle's wall.
export function printCompany(){
  const m = companyMessage(state.tokens, { day:state.campaign?.valley?.day, gaze:state.dread || 1, lookOf:t => t.look || heroLook(state.characters?.[t.charId] || t) });
  if (!m.heroes.length){ toast('No heroes on the map yet to hang on the wall.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the company.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>The company</title><style>${COMPANY_PRINT_CSS}</style></head><body>${companyPrintPage(m)}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Counters an inch across to cut out (engine/counters-print.js): Inspiration, the Count's eye, salt, the Bloom and the
// rest, and numbered discs for minis that look alike.
export function printCounters(){
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the counters.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Counters for the table</title><style>${COUNTERS_CSS}</style></head><body>${countersPage()}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}
