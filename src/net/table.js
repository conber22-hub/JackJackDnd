/* MULTIPLAYER — peer-to-peer over PeerJS. The DM hosts; players join with a 4-letter code.
   Players only send requests (move, stairs, door, search, disarm, ping, end turn); the DM's app decides. */
import { prepSVG } from '../engine/prep-art.js';
import { xcardAllowed, xcardCard, XCARD_LOG, setVotes, voterKey } from '../engine/safety-tools.js';
import { showWhisper as chorusSays, showRotStage } from '../ui/chorus.js';
import { takeChorus } from '../game/rot.js';
import { remoteBlow, remoteHeal } from '../ui/fightfx.js';
import { openVictory, setVictoryFace } from '../ui/victory.js';
import { faceOf } from '../game/night.js';
import { spellFx } from '../render/spellfx.js';
import { CAPTION_EVENTS, feedCaption } from '../ui/captions.js';
import { Peer } from 'peerjs';
import { state, setState, ui, tokById, log } from '../engine/state.js';
import { updateVision, seenNow } from '../engine/grid.js';
import { redactForPlayers } from '../engine/redact.js';
import { $, bus } from '../util/core.js';
import { puzzleAt, playPuzzle } from '../game/puzzles.js';
import { focusTile } from '../render/scene.js';
import { ensureFloorViews, buildAllFloors, buildFloor, animateGridChange, animateProp } from '../render/floors.js';
import { syncTokens, tokenViews, actOn } from '../render/minis.js';
import { turnAction, undoMove, answerOpportunity, askOpportunity, dropAsk } from '../game/moves.js';
import { showReach, spawnPing, flashArea } from '../render/effects.js';
import { toast, banner, showCard, showWhisper, renderAll, renderTop, waiting } from '../ui/hud.js';
import { renderPanel } from '../ui/panels.js';
import { serialize, deserialize, resetScene, changed } from '../game/session.js';
import { doMove, takeStairs, doPing, goFloor, select, animatePath, doorAction, search, disarmTrap } from '../game/actions.js';
import { propAction } from '../game/objects.js';
import { screenMsg, afterScreenState, screenDie, upNext, showHandoutHere } from '../ui/screen.js';
import { diceMoment } from '../ui/dicemoment.js';
import { answerAsk, askPrompt, askClosed, notePrompt } from '../game/asks.js';
import { currentTurn, canAct, endConc } from '../game/rules.js';
import { nextTurn } from '../game/combat.js';
import { applyCharacter, charactersOf, ownsCharacter, sheetForPlayer, saveMyHero, myHero } from '../game/heroes.js';
import { maybePlayerTour } from '../ui/tour.js';
import { cheb } from '../util/core.js';
import { sfx, onSfx } from '../audio/sound.js';
import { putModel, allModels, deleteModel } from '../render/models.js';
import { setSender, validAct, receiveAct, dropRequestsFrom } from '../game/requests.js';
import { tableHash, packForTable, haveTableLibrary, receiveTableLibrary } from '../game/library.js';
import { folkAt, talkTo, receiveFolk } from '../game/folk.js';
import { planTableEntry } from '../engine/table-entry.js';
import { noteTable } from './passport.js';
import { uid } from '../util/core.js';

export const net = { peer:null, conns:new Map(), knocks:new Map(), host:null, code:null, online:false, hostTries:0, hostTimer:null,
  join:null, status:'idle', tries:0, gen:0, myId:null, everOpen:false, lastSeen:0, retryTimer:null };
onSfx(name => { if (ui.role === 'dm' && net.conns.size) broadcast({ t:'sfx', name }); });
let pendingArt = null, lastTurnSeen = '', cidN = 0;

/* ---------- where the table lives: the free PeerJS server, or your own relay ---------- */
const TKEY = 'dreaddelve.table.v1', JKEY = 'dreaddelve.join.v1', SKEY = 'dreaddelve.peerserver.v1';
const load = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
const save = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const peerServer = () => load(SKEY);
export function setPeerServer(s){ save(SKEY, s?.host || s?.turn?.urls ? s : null); }   // a relay (TURN) alone is worth keeping too
/* How two devices find a way to each other (ICE). Several public STUN servers (they tell each device its own
   address), and relays (TURN) for when they can't connect directly — phones on mobile data, strict home routers,
   two different networks. PeerJS's free relays are always on the list (over UDP and TCP); a relay of the DM's own
   (Table tab → Relay) goes first, and the invite link carries it to the players. Several URLs: comma-separated. */
export const ICE_BASE = [
  { urls:['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] },
  { urls:['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478', 'turn:eu-0.turn.peerjs.com:3478?transport=tcp', 'turn:us-0.turn.peerjs.com:3478?transport=tcp'], username:'peerjs', credential:'peerjsp' },
];
export function iceServers(s = peerServer()){
  const own = s?.turn?.urls ? [{ urls:String(s.turn.urls).split(/[\s,]+/).filter(Boolean), ...(s.turn.username ? { username:s.turn.username } : {}), ...(s.turn.credential ? { credential:s.turn.credential } : {}) }] : [];
  return [...own, ...ICE_BASE];
}
// Options for new Peer(): a custom signalling server (host / port / path / key), and the ICE servers above.
export function peerOpts(){
  const s = peerServer(), o = { config:{ iceServers:iceServers(s) } };
  if (s?.host) Object.assign(o, { host:s.host, port:+s.port || 443, path:s.path || '/', key:s.key || 'peerjs', secure:s.secure ?? (typeof location === 'undefined' || location.protocol !== 'http:') });
  return o;
}
const serverName = () => peerServer()?.host || 'the PeerJS server';
// The table code survives a reload of the DM's page (players' phones keep retrying the same code).
export const savedTable = () => { const t = load(TKEY); return t && Date.now() - t.at < 12 * 3600e3 ? t : null; };
export const savedJoin = () => { const t = load(JKEY); return t && Date.now() - t.at < 12 * 3600e3 ? t : null; };
const newCode = () => Array.from({ length:4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('');
// A link that opens the player's door with the code (and the relay server, if there is one) filled in.
export function inviteLink(code = net.code){
  if (!code || typeof location === 'undefined') return '';
  const s = peerServer(), u = new URL(location.href.split('#')[0].split('?')[0]);
  u.searchParams.set('join', code);
  if (s?.host || s?.turn?.urls) u.searchParams.set('ps', btoa(JSON.stringify(s)).replace(/=+$/, ''));   // the relay travels with the link
  return u.toString();
}
// Read ?join=CODE&ps=… once at start-up: remember the server and pre-fill the code.
export function readInvite(){
  if (typeof location === 'undefined') return null;
  const q = new URLSearchParams(location.search), code = q.get('join'), ps = q.get('ps');
  if (ps) try { setPeerServer(JSON.parse(atob(ps))); } catch {}
  return code ? code.trim().toUpperCase().slice(0, 6) : null;
}

/* ---------- the DM's side ---------- */
const idKey = (name, key) => `${String(name || '').trim().toLowerCase()}|${key || ''}`;
export function hostTable({ code = savedTable()?.code || newCode(), tries = 0 } = {}){
  if (net.peer && !net.peer.destroyed && ui.role === 'dm') return;     // already open (or opening)
  const peer = net.peer = new Peer('dreaddelve-' + code.toLowerCase(), peerOpts());
  net.opening = code;
  peer.on('open', () => {
    if (net.peer !== peer) return;
    const first = net.code !== code;
    net.code = code; net.online = true; net.hostTries = 0; net.opening = null; save(TKEY, { code, at:Date.now() });
    if (state?.campaign && !state.campaign.tableId){ state.campaign.tableId = `tbl-${uid()}${uid()}`; changed(); }
    for (const pid of Object.keys(state?.seats || {})) if (!net.conns.has(pid)) delete state.seats[pid];   // seats of players from before a reload
    renderTop(); renderPanel(); if (first) toast(`Table open — code ${code}`); else toast('Table back online.');
  });
  peer.on('connection', c => {
    // someone knocked: show the DM at once, before the connection opens (if it never does, say why)
    const who = String(c.metadata?.name || 'Someone').slice(0, 30);
    net.knocks.set(c.peer, { name:who, at:Date.now(), state:'connecting', conn:c });
    if (!net.conns.has(c.peer)) toast(`🚪 ${who} is knocking…`);
    renderPanel();
    const stuck = setTimeout(() => {
      const k = net.knocks.get(c.peer); if (!k || k.conn !== c || c.open) return;
      k.state = 'stuck'; toast(`⚠ ${who} can't get through — their network and yours can't connect directly. Table tab → Relay.`); renderPanel();
    }, 9000);
    c.on('iceStateChanged', st => { const k = net.knocks.get(c.peer); if (k && k.conn === c){ k.ice = st; if (st === 'failed') k.state = 'stuck'; renderPanel(); } });
    c.on('open', () => {
      clearTimeout(stuck); if (net.knocks.get(c.peer)?.conn === c) net.knocks.delete(c.peer);
      if (net.peer !== peer) return c.close();
      const old = net.conns.get(c.peer); if (old && old.conn !== c) try { old.conn.close(); } catch {}
      net.conns.set(c.peer, { conn:c, name:'(joining)', seen:Date.now(), cid:`${c.peer}:${++cidN}` }); renderPanel(); renderTop();   // (the top bar counts who has joined)
      try { c.send({ t:'table', ...tableMeta() }); } catch {}   // which campaign this is, before they say who they are
    });
    c.on('data', m => {
      const s = net.conns.get(c.peer); if (!s || s.conn !== c) return;
      s.seen = Date.now();
      if (m?.t === 'hb'){ s.hb = true; try { c.send({ t:'hb' }); } catch {} return; }
      onHostMsg(c, m);
    });
    c.on('close', () => {
      const s = net.conns.get(c.peer); if (!s || s.conn !== c) return;      // an older connection of a player who already came back
      net.conns.delete(c.peer); dropRequestsFrom(c.peer); delete state.seats[c.peer]; net.onSeatLeave?.(s);   // (the Lantern Yard: ui/yard.js)
      toast(`${s.name || 'A player'} left`); renderPanel(); renderTop(); pushState();
    });
    c.on('error', () => {});
  });
  peer.on('disconnected', () => { if (net.peer !== peer || peer.destroyed) return; net.online = false; renderTop(); renderPanel(); retryHost(peer, code); });
  peer.on('error', e => {
    if (net.peer !== peer) return;
    if (e.type === 'unavailable-id'){
      if (net.code === code){ retryHost(peer, code); return; }              // reconnecting raced the server's memory of us
      peer.destroy(); net.peer = null;
      // after a reload the server remembers the old page for up to a minute: keep trying the same code first
      if (tries < 6 && savedTable()?.code === code){ toast(`Reopening table ${code}…`); net.hostTimer = setTimeout(() => hostTable({ code, tries:tries + 1 }), [2, 4, 8, 16, 30, 30][tries] * 1000); renderPanel(); return; }
      if (savedTable()?.code === code) toast(`Table ${code} is still taken — opening a new code.`);
      hostTable({ code:newCode() });
    }
    else if (['network', 'server-error', 'socket-error', 'socket-closed', 'disconnected'].includes(e.type)){
      net.online = false; if (!net.code) toast(`Can't reach ${serverName()} — retrying…`);
      retryHost(peer, code); renderTop(); renderPanel();
    }
    else if (e.type !== 'peer-unavailable') toast('Table: ' + e.type);
  });
}
// The DM's connection to the signalling server dropped: players already at the table keep playing, but nobody
// new could join. Re-register with the same id (or start again with the same code if the peer was lost).
function retryHost(peer, code){
  clearTimeout(net.hostTimer);
  const n = net.hostTries++, wait = Math.min(30000, 1000 * 2 ** n);
  net.hostTimer = setTimeout(() => {
    if (net.peer !== peer) return;
    if (peer.destroyed){ net.peer = null; hostTable({ code }); return; }
    if (peer.disconnected) try { peer.reconnect(); } catch { peer.destroy(); net.peer = null; hostTable({ code }); }
  }, wait);
}
export function closeTable(){
  broadcast({ t:'bye' });
  clearTimeout(net.hostTimer); save(TKEY, null);
  const p = net.peer; net.peer = null; setTimeout(() => p?.destroy(), 200);
  net.conns.clear(); net.knocks.clear(); net.code = null; net.online = false; net.opening = null; if (state) state.seats = {};
  renderTop(); renderPanel();
}
// Drop players whose phone stopped answering heartbeats (a sleeping phone's connection can stay "open" for minutes).
setInterval(() => {
  if (ui.role !== 'dm') return;
  for (const [, s] of net.conns) if (s.hb && Date.now() - s.seen > 40000) try { s.conn.close(); } catch {}
}, 10000);
// Seat a player on a token, and remember it by who they are (name + secret word), so they get it back after a reload.
export function seatPlayer(peer, tokId){
  const s = net.conns.get(peer);
  if (!tokId){ delete state.seats[peer]; if (s && state.campaign?.seatsBy) delete state.campaign.seatsBy[idKey(s.name, s.key)]; return; }
  seatAt(peer, tokId);
}
export function sendSheetToOwner(id){
  const c = state.characters[id]; if (!c) return;
  for (const [, s] of net.conns) if (s.conn.open && ownsCharacter(c, s.name, s.key)) try { s.conn.send({ t:'yours', chars:charactersOf(s.name, s.key).map(sheetForPlayer), quiet:true }); } catch {}
}
// Send to whoever sits at this token (a hero's player), if they are at the table.
export function sendToSeat(tokId, m){ for (const [pid, tid] of Object.entries(state.seats || {})) if (tid === tokId){ const s = net.conns.get(pid); if (s?.conn.open) try { s.conn.send(m); } catch {} } }
// The DM imported or changed their books: phones at the table ask for the new version.
export function offerLibrary(){ const hash = tableHash(); if (hash) for (const [, s] of net.conns) if (!s.screen && s.conn.open) try { s.conn.send({ t:'libHash', hash }); } catch {} }
// 🏆 A fight won at the table: the victory screen on this player's phone (Muse's ui/victory.js): the party's numbers,
// the awards, and the XP the fight gave each of them
function tableVictory(m){
  const party = Object.keys(m.names || {}).filter(id => { const t = tokById(id); return t && t.kind !== 'monster'; });
  const me = tokById(ui.myToken), share = Math.max(0, +m.share || 0);
  openVictory(m.s, { party, names:m.names || {}, faces:{}, callings:Object.fromEntries(party.map(tokById).filter(o => o?.calling).map(o => [o.id, { calling:o.calling, color:o.callColor }])), xp:{ before:0, after:share, next:share || 1, level:+me?.lvl || +me?.level || 1 } });
  setTimeout(() => { for (const id of party){ try { const t = tokById(id), f = t && faceOf(t); if (f) setVictoryFace(id, f); } catch {} } }, 80);
}
/* 💬 the fight's captions on the players' phones (Muse's ui/captions.js): what happens in a fight is said on each phone
   from its own player's side, so the DM's app sends each event as it happens, its creatures by id with their hit
   points and whether they're down (a phone's copy of the table can be a beat behind). Only while players are at the
   table; never from the Wanderer (it plays alone). */
const capTok = t => ({ $tok:t.id, hp:t.hp, dead:!!t.dead });
function capOut(e){
  const o = {};
  for (const [k, v] of Object.entries(e || {})){
    if (v && typeof v === 'object' && typeof v.id === 'string' && 'hp' in v) o[k] = capTok(v);
    else if (v == null || ['string', 'number', 'boolean'].includes(typeof v)) o[k] = v;
    else if (k === 'die' && Number.isFinite(v.n)) o.die = { n:v.n };   // (the d20 alone: a natural 1 is a fumble)
    else if (k === 'marks' && Number.isFinite(v.s)) o.marks = { s:v.s, f:+v.f || 0 };   // (💀 a death save's hearts and skulls)
  }
  return o;
}
for (const k of CAPTION_EVENTS) bus.on(k, e => { if (ui.role === 'dm' && !ui.wander && net.conns.size) broadcast({ t:'cap', k, e:capOut(e) }); });
// a phone: the creatures back from their ids (as the DM had them at that moment); nothing about a foe the party can't see
function capIn(k, e){
  const o = {};
  for (const [f, v] of Object.entries(e || {})){
    if (f === 'die' && v && typeof v === 'object'){ o.die = { n:+v.n || 0 }; continue; }
    if (f === 'marks' && v && typeof v === 'object'){ o.marks = { s:+v.s || 0, f:+v.f || 0 }; continue; }
    if (v && typeof v === 'object' && v.$tok){ const t = tokById(v.$tok); if (!t) return;
      if (t.kind === 'monster' && !seenNow[t.floor]?.has(t.y * (state.floors[t.floor]?.W || 0) + t.x)) return;
      o[f] = { ...t, hp:+v.hp, dead:!!v.dead }; }
    else o[f] = v;
  }
  if (k === 'aims'){ for (const id of [o.by, o.at]){ const t = tokById(id); if (t?.kind === 'monster' && !seenNow[t.floor]?.has(t.y * (state.floors[t.floor]?.W || 0) + t.x)) return; } }
  feedCaption(k, o);
}
export function broadcast(m, except){ for (const [pid, s] of net.conns) if (pid !== except && s.conn.open) try { s.conn.send(m); } catch {} }
let pushTimer = null;
// Everything a newcomer needs to draw the table: who they are, the art, the 3D models they lack, the state.
function welcome(c, have = []){
  c.send({ t:'you', peer:c.peer });
  c.send({ t:'art', art:state.art });
  const got = new Set(Array.isArray(have) ? have : []);
  for (const md of allModels()) if (!got.has(md.key)) c.send({ t:'model', key:md.key, name:md.name, buf:md.buf });
  c.send({ t:'state', s:forPlayers() });
  if (state.campaign?.away) c.send({ t:'prep', on:true, text:'The DM is setting the scene…' });
  for (const m of screenNow()) c.send(m);
}
/* A table screen in another window of this browser (net/screen.js): a connection like any player's, over a
   BroadcastChannel instead of the network, so it works with no table opened and no internet. */
export function addLocalScreen(id, send){
  const conn = { peer:id, open:true, send, close(){ this.open = false; net.conns.delete(id); renderPanel(); } };
  net.conns.set(id, { conn, name:'📺 Table screen (this computer)', screen:true, seen:Date.now() });
  welcome(conn); toast('📺 The table screen is up.'); renderPanel(); net.onSeatChange?.(net.conns.get(id), conn, 'screen');
}
export function dropLocalScreen(id){ net.conns.get(id)?.conn.close(); }
export const screens = () => [...net.conns.values()].filter(s => s.screen);
// What the screen should be showing right now (sent to a screen when it connects): set by game/night.js.
let screenNow = () => [];
export function setScreenNow(fn){ screenNow = fn; }
export function toScreens(m){ for (const s of net.conns.values()) if (s.screen && s.conn.open) try { s.conn.send(m); } catch {} }
// What players receive: the delve without the DM's campaign desk (notes, fortune, clocks), anyone's character sheets,
function forPlayers(){
  const V = state.campaign?.valley, free = !!state.campaign?.freeRolls;
  const s = redactForPlayers(serialize(false), { seen:seenNow, explored:state.explored });   // secrets stay with the DM (engine/redact.js)
  s.freeRolls = free; s.realDice = !!state.campaign?.realDice; s.weather = state.campaign?.weather || ''; s.wx = state.campaign?.wx ? { kind:state.campaign.wx.kind, ground:state.campaign.wx.ground, wind:state.campaign.wx.wind } : null; s.hour = V?.hour;
  if (V?.shared) s.valley = { at:V.at, visited:[...V.visited], journey:V.journey ? { to:V.journey.to, path:[...V.journey.path] } : null, day:V.day, hour:V.hour, weather:V.weather || '' };   // the map, if the DM shares it
  return s;
}   // (and not what waits on the road)
// While the DM sets up a map without the party (game/maps.js), the players' screens hold still under the veil.
export function pushState(){ if (ui.role !== 'dm' || !net.conns.size || state?.campaign?.away) return; clearTimeout(pushTimer); pushTimer = setTimeout(() => broadcast({ t:'state', s:forPlayers() }), 60); }

function onHostMsg(c, m){
  const seat = net.conns.get(c.peer); if (!seat || seat.conn !== c || !m) return;
  const me = tokById(state.seats[c.peer]), mine = id => state.seats[c.peer] === id;
  const near = (L, i) => me && me.floor === L && cheb(me.x, me.y, i % state.floors[L].W, (i / state.floors[L].W) | 0) <= 1;
  if (m.t === 'hello' && m.screen){   // a table screen (a TV's browser): sees what the players see, sits nowhere
    seat.name = '📺 Table screen'; seat.screen = true;
    welcome(c, m.have); toast('📺 A table screen joined.'); renderPanel(); net.onSeatChange?.(seat, c, 'screen'); return;
  }
  if (m.t === 'hello'){
    seat.name = String(m.name || 'Player').trim().slice(0, 30); seat.key = String(m.key || '').slice(0, 20);
    const last = state.campaign?.seatsBy?.[idKey(seat.name, seat.key)];
    let match = null, plan = null;
    // a sheet they bring from their device (new, or changed there): claimed on its own terms (claimSheet)
    const waiting = state.campaign?.away?.tokens || [];
    if (m.char?.id && m.char.cls && !waiting.some(t => t.charId === m.char.id)){ const t = claimSheet(c, seat, m.char); if (t && !seatTaken(c.peer, t.id)) match = t; }
    // else the table decides from what it knows (engine/table-entry.js): the hero they sat at last, or their only one
    if (!match){ plan = entryPlan(c.peer, { lastTokenId:last }); match = takeEntry(c.peer, plan); }
    // a token the DM sat them at by hand, with no sheet behind it, is theirs again
    const lastTok = tokById(last) || waiting.find(t => t.id === last);
    if (!match && lastTok && !lastTok.charId && !lastTok.flags?.gone && !seatTaken(c.peer, lastTok.id)) match = lastTok;
    // a hero the DM made for them by name, with no sheet behind it (nobody else's)
    match ||= [...waiting, ...state.tokens].find(t => t.kind === 'pc' && !t.charId && t.name.toLowerCase() === seat.name.toLowerCase() && !t.flags?.gone && !seatTaken(c.peer, t.id));
    if (match) seatAt(c.peer, match.id);
    const mineAll = charactersOf(seat.name, seat.key), heroOf = id => state.characters[id]?.name || 'their hero';
    const why = !match && plan?.kind === 'waiting' ? { 'seat-taken':` — ${heroOf(plan.heroId)} is being played from another device`, 'hero-off-map':` — ${heroOf(plan.heroId)} is off the map (dead or gone): seat them in the Table tab`, 'scene-preparing':' — they wait for the scene' }[plan.reason] || '' : '';
    if (!m.re) toast(`${seat.name} joined${match ? ` as ${match.name}` : why || (mineAll.length ? ' — choosing a character' : ' — seat them in the Table tab')}`);
    else toast(`${seat.name} is back${match ? ` (${match.name})` : why}.`);
    c.send({ t:'you', peer:c.peer });
    c.send({ t:'yours', chars:mineAll.map(sheetForPlayer), quiet:!!m.re });
    welcome(c, m.have);
    if (tableHash()) c.send({ t:'libHash', hash:tableHash() });   // the DM's books, for their character creator (game/library.js)
    renderPanel(); pushState(); net.onSeatChange?.(seat, c, 'hello');   // (the Lantern Yard lets them in: ui/yard.js)
  }
  else if (m.t === 'libWant'){   // their phone doesn't have this version of the DM's books yet: once per connection
    if (seat.libSent === tableHash() || !tableHash()) return;
    seat.libSent = tableHash();
    packForTable().then(p => { if (c.open) c.send({ t:'lib', hash:seat.libSent, ...p }); }).catch(() => {});
  }
  else if (m.t === 'pick'){
    const sheet = state.characters[m.id];
    if (!ownsCharacter(sheet, seat.name, seat.key)){ c.send({ t:'denied', text:'That character belongs to someone else.' }); return; }
    const plan = entryPlan(c.peer, { requestedHeroId:sheet.id }), t = takeEntry(c.peer, plan);
    if (t){ seatAt(c.peer, t.id); toast(`${seat.name} plays ${t.name}.`); }
    else c.send({ t:'denied', text:{ 'seat-taken':`Someone at the table is already playing ${sheet.name}.`, 'hero-off-map':`${sheet.name} isn't on the map just now: ask the DM.`, 'scene-preparing':`The DM is setting the scene: ${sheet.name} joins when it's ready.` }[plan.reason] || 'That hero can\'t sit down just now.' });
    renderPanel(); pushState(); net.onSeatChange?.(seat, c, 'pick');
  }
  else if (m.t === 'move'){ const t = tokById(m.id); if (t && mine(t.id) && canAct(t) && Number.isInteger(m.x) && Number.isInteger(m.y)) { if (!doMove(t, m.x, m.y, { path:Array.isArray(m.path) ? m.path : null }) && c.open) c.send({ t:'denied', text:'You can\'t move there.' }); } }
  else if (m.t === 'turnAct'){ const t = tokById(m.id); if (t && mine(t.id) && canAct(t) && ['dash', 'disengage', 'dodge', 'stand'].includes(m.k)) turnAction(t, m.k); }
  else if (m.t === 'undoMove'){ const t = tokById(m.id); if (t && mine(t.id)) undoMove(t, false); }
  else if (m.t === 'oaAns') answerOpportunity(String(m.id), !!m.take, c.peer);
  else if (m.t === 'stairs'){ const t = tokById(m.id); if (t && mine(t.id)) takeStairs(t); }
  else if (m.t === 'ping') doPing(m, seat.name, m.color, c.peer);
  else if (m.t === 'endturn'){ const cur = currentTurn(); if (cur && mine(cur.id)) nextTurn(); }
  else if (m.t === 'door'){
    const dr = state.floors[m.floor]?.doors.find(d => d.id === m.id);
    if (dr && dr.state !== 'secret' && near(m.floor, dr.i) && ['toggle', 'pick', 'force'].includes(m.act) && canAct(me)) doorAction(me, m.floor, m.id, m.act);
  }
  else if (m.t === 'char' && m.char?.id && m.char.cls){
    const t = claimSheet(c, seat, m.char); if (!t) return;
    seatAt(c.peer, t.id);
    c.send({ t:'yours', chars:charactersOf(seat.name, seat.key).map(sheetForPlayer), quiet:true });   // the sheet as the DM now has it
    toast(`${seat.name} updated ${m.char.name}.`); renderPanel(); pushState(); net.onSeatChange?.(seat, c, 'char');
  }
  else if (m.t === 'act'){
    const deny = text => { if (c.open) c.send({ t:'denied', text }); };
    const ok = validAct(m, mine);
    if (!ok){ deny(state.combat.active && me && !canAct(me) ? 'Wait for your turn.' : 'That can\'t be done from here.'); return; }
    receiveAct(ok, c.peer, seat.name, deny);
  }
  else if (m.t === 'search'){ if (me && canAct(me)) search(me); }
  // 🤚 the X-card from a player's phone: the DM alone hears of it, never from whom (engine/safety-tools.js). Nothing to the TV.
  else if (m.t === 'xcard'){
    const now = Date.now(); if (!xcardAllowed(seat.xcardAt, now)) return; seat.xcardAt = now;
    log(XCARD_LOG, true); showCard(xcardCard(), false);
  }
  // 🤚 their lines and veils, marked in private: kept under a scrambled key, never a name; no toast, so the timing
  // can't point at anyone either (engine/safety-tools.js)
  else if (m.t === 'lv'){ state.campaign ||= {}; setVotes(state.campaign.safety ||= {}, voterKey(idKey(seat.name, seat.key)), m); changed(); renderPanel(); }
  // a player taps one of the folk: the DM hears what they'd say, to send on (game/folk.js)
  else if (m.t === 'talk'){ const p = folkAt(m.L, m.id); if (p && me && me.floor === m.L && Math.max(Math.abs(me.x - p.x), Math.abs(me.y - p.y)) <= 6) talkTo(p, { by:me.name }); }
  else if (m.t === 'dropConc'){ if (me?.conc){ endConc(me, 'lets go'); changed(); } }
  // ☣ the Chorus's offer, taken or refused on the player's phone: only the hero it was made to, and only that offer
  else if (m.t === 'chorusTake'){ if (me?.chorusOffer && me.chorusOffer.at === m.at) takeChorus(me.id); }
  else if (m.t === 'chorusRefuse'){ if (me?.chorusOffer && me.chorusOffer.at === m.at){ delete me.chorusOffer; changed(); } }
  else if (m.t === 'askAns'){ if (mine(m.tok)) answerAsk(m.id, m.tok, Number.isInteger(m.d20) ? m.d20 : null, 'phone'); }   // their own hero only
  else if (m.t === 'prop'){
    // their own hero, beside it, on their turn; the act must be one the rules offer them there (engine/objects.js)
    const p = state.floors[m.floor]?.props?.find(q => q.id === m.id);
    if (p && me && me.floor === m.floor && !me.dead && canAct(me) && ['open', 'close', 'pick', 'force', 'push', 'topple', 'smash', 'swing'].includes(m.act)) propAction(me, m.floor, p.id, m.act);
  }
  else if (m.t === 'vote') net.onVoteCast?.(me, m);
  else if (['voiceWant', 'voiceSubmit', 'voiceWithdraw'].includes(m.t)) net.onVoiceWorkshop?.(seat, c, m);   // 🗣 their hero's lines (ui/voiceworkshop.js)   // 🗳 a ballot: the seat is the connection's own hero (ui/ledger.js)
  else if (m.t === 'yard') net.onYard?.(seat, c, m);   // 🏮 a move in the Lantern Yard (ui/yard.js)
  else if (m.t === 'puzzle'){   // a move on the puzzle in the room where their own hero stands (game/puzzles.js)
    const p = me && puzzleAt(me);
    if (p && p.id === m.id && me.floor === m.floor && canAct(me) && m.action && typeof m.action === 'object') playPuzzle(me.floor, p.id, m.action, me.id);
  }
  else if (m.t === 'disarm'){
    const tr = state.floors[m.floor]?.traps.find(t => t.id === m.id);
    if (tr && tr.found && near(m.floor, tr.i) && canAct(me)) disarmTrap(me, m.floor, m.id);
  }
}

// A token is taken only by another player who is still connected (seats saved with the delve, or left behind
// by a dropped phone, don't count) — and a player signing in again on a new device takes their own seat back.
function seatTaken(peer, tokId){
  const me = net.conns.get(peer);
  return Object.entries(state.seats).some(([pid, tid]) => {
    if (tid !== tokId || pid === peer) return false;
    const o = net.conns.get(pid); if (!o) return false;
    return !(o.key && o.key === me?.key && o.name.toLowerCase() === me?.name.toLowerCase());
  });
}
/* Where a player sits when they come in or pick a hero (engine/table-entry.js): only heroes the table says are
   theirs, only a token no other player at the table is on, never a departed one. The plan is read from
   the table as it is now; takeEntry acts on it. */
function entryPlan(peer, { requestedHeroId = null, lastTokenId = null } = {}){
  const s = net.conns.get(peer), away = state.campaign?.away;
  // (a hero at 0 hit points is down, not gone: here that's t.dead, and their player keeps the seat to roll death
  // saves; only a hero who has left the table, taken by the Seep or sent away, is the DM's to seat)
  const tokens = (away ? away.tokens || [] : state.tokens).map(t => t.kind === 'pc' && t.dead && !t.flags?.gone ? { ...t, dead:false } : t);
  return planTableEntry({ ownedHeroIds:charactersOf(s?.name, s?.key).map(c => c.id), tokens,
    occupiedTokenIds:tokens.filter(t => seatTaken(peer, t.id)).map(t => t.id), requestedHeroId, lastTokenId, preparing:!!away });
}
function takeEntry(peer, plan){
  const s = net.conns.get(peer);
  if (plan.kind === 'seat') return tokById(plan.tokenId) || state.campaign?.away?.tokens?.find(t => t.id === plan.tokenId) || null;
  if (plan.kind === 'place') return applyCharacter(state.characters[plan.heroId], { owner:s.name, key:s.key });
  return null;
}
// Seat a connection on one of their heroes through the same checks (the Lantern Yard's Set out). → the token, or null.
export function seatHero(peer, heroId){
  const s = net.conns.get(peer), sheet = state.characters[heroId];
  if (!s || !ownsCharacter(sheet, s.name, s.key)) return null;
  const t = takeEntry(peer, entryPlan(peer, { requestedHeroId:heroId }));
  if (t) seatAt(peer, t.id);
  return t;
}
// Who a connection is (name + secret word: the same on any device), and which campaign this table is.
export const seatIdOf = s => idKey(s?.name, s?.key);
export const tableMeta = () => ({ id:state?.campaign?.tableId || '', label:String(state?.meta?.name || 'Dread Delve').slice(0, 80) });
function seatAt(peer, tokId){
  for (const [pid, tid] of Object.entries(state.seats)) if (tid === tokId && pid !== peer) delete state.seats[pid];
  state.seats[peer] = tokId;
  const s = net.conns.get(peer); if (s?.name && state.campaign) (state.campaign.seatsBy ||= {})[idKey(s.name, s.key)] = tokId;
}
// A player brings or updates a sheet. A sheet already locked to someone else's secret word is refused;
// an unlocked one is claimed by whoever brings it (having the sheet is proof enough).
function claimSheet(c, seat, sheet){
  const prev = state.characters[sheet.id];
  if (prev?.key && !ownsCharacter(prev, seat.name, seat.key)){
    c.send({ t:'denied', text:`${prev.name} belongs to ${prev.owner || 'another player'} at this table.` }); toast(`${seat.name} tried to bring ${prev.name}, who belongs to ${prev.owner || 'someone else'}.`); return null;
  }
  // The DM changed this sheet since the player last saw it (levelled, edited at the table): the DM's copy wins,
  // and the player gets it back in 'yours'.
  if (prev && (sheet.updated || 0) < (prev.updated || 0)) return state.tokens.find(t => t.charId === prev.id) || applyCharacter(prev, { owner:seat.name, key:seat.key });
  return applyCharacter(sheet, { owner:seat.name, key:seat.key });
}

/* ---------- the player's side: join, and keep coming back ---------- */
// Join a table. The start page stays up (with a status line) until the DM's table answers; after that,
// a dropped connection (a phone going to sleep, a Wi-Fi blip, the DM reloading) is retried on its own.
export function joinTable(code, name, key, hero = null, { expect = null } = {}){
  leaveTable(true);
  net.join = { code:String(code).trim().toUpperCase(), name, key, hero, expect };   // expect: the campaign we think is there (net/passport.js)
  net.seatedAs = null;
  save(JKEY, { code:net.join.code, at:Date.now() });
  net.status = 'connecting'; net.tries = 0; net.everOpen = false;
  joinStatus(`Looking for table ${net.join.code}…`);
  connectHost();
}
export function leaveTable(quiet){
  net.gen++; $('#prepVeil')?.classList.add('hidden'); clearTimeout(net.retryTimer);
  try { net.host?.close(); } catch {}
  net.host = null; net.status = 'closed';
  if (!quiet){ net.join = null; net.peer?.destroy(); net.peer = null; renderNetStatus(); }
}
function ensurePeer(){
  return new Promise((res, rej) => {
    let p = net.peer;
    if (p && !p.destroyed && !p.disconnected && p.open) return res(p);
    if (!p || p.destroyed){ p = net.peer = new Peer(peerOpts()); watchPeer(p); }
    else if (p.disconnected) try { p.reconnect(); } catch { p.destroy(); p = net.peer = new Peer(peerOpts()); watchPeer(p); }
    const done = (ok, e) => { clearTimeout(t); p.off('open', onOpen); p.off('error', onErr); ok ? res(p) : rej(e || { type:'timeout' }); };
    const onOpen = () => done(true), onErr = e => done(false, e);
    const t = setTimeout(() => done(false), 9000);
    p.on('open', onOpen); p.on('error', onErr);
  });
}
function watchPeer(p){
  p.on('error', e => {
    if (net.peer !== p || net.status === 'open' || net.status === 'closed') return;
    if (e.type === 'peer-unavailable'){ net.why = 'unavailable'; try { net.host?.close(); } catch {} retry('unavailable'); }
  });
}
async function connectHost(){
  if (!net.join) return;
  const gen = ++net.gen; clearTimeout(net.retryTimer);
  let peer;
  try { peer = await ensurePeer(); }
  catch (e){ if (gen === net.gen) retry(e?.type === 'timeout' ? 'server' : e?.type || 'server'); return; }
  if (gen !== net.gen) return;
  const c = peer.connect('dreaddelve-' + net.join.code.toLowerCase(), { reliable:true, metadata:{ name:net.join.name } });
  if (!c){ retry('server'); return; }
  net.host = c; net.tableMeta = null;
  const timer = setTimeout(() => { if (gen === net.gen && !c.open){ try { c.close(); } catch {} retry(net.why || 'timeout'); } }, 10000);
  c.on('open', () => { if (gen !== net.gen) return c.close(); clearTimeout(timer); connected(c); });
  c.on('data', m => { if (gen !== net.gen) return; net.lastSeen = Date.now(); if (m?.t === 'hb'){ net.hbOk = true; return; } onClientMsg(m); });
  c.on('close', () => { clearTimeout(timer); if (gen !== net.gen || net.status === 'closed') return; net.status = 'retrying'; renderNetStatus(); retry('closed'); });
  c.on('error', () => {});
}
function connected(c){
  const first = !net.everOpen, J = net.join;
  net.everOpen = true; net.status = 'open'; net.tries = 0; net.why = ''; net.lastSeen = Date.now();
  if (first){
    ui.role = 'player'; ui.myName = J.name; ui.tab = ui.screen ? 'log' : 'hero'; ui.tableChars = [];
    $('#startModal').classList.add('hidden'); joinStatus('');
  }
  /* Say who we are once the table has said which campaign it is (a code can be reused by another DM's table):
     if it isn't the one we came back for, the hero we meant for that table stays on this device. Older tables
     don't say: after a moment, hello anyway. */
  const hello = () => {
    if (net.pendingHello !== hello) return; net.pendingHello = null;
    if (gen !== net.gen || !c.open) return;
    const meta = net.tableMeta;
    if (J.expect && meta?.id && meta.id !== J.expect){
      toast(`Table ${J.code} is someone else's table now${meta.label ? ` (${meta.label})` : ''}: your hero stays on this device until you pick one.`);
      J.hero = null; ui.myHeroId = null;
    }
    J.expect = meta?.id || J.expect;
    const hero = J.hero || (J.dirty && myHero(J.dirty)); J.hero = null; J.dirty = null;
    c.send({ t:'hello', name:J.name, key:J.key, re:!first, have:allModels().map(m => m.key), ...(hero ? { char:hero } : {}), ...(J.screen ? { screen:true } : {}) });
  };
  const gen = net.gen; net.pendingHello = hello;
  if (net.tableMeta) hello(); else setTimeout(hello, 1500);
  toast(first ? 'Connected — waiting for the DM…' : 'Back at the table.');
  renderAll(); renderNetStatus();
}
// This browser was let in at this table (and maybe seated on a hero there): remember it (net/passport.js).
function rememberHere(heroId = null){
  const meta = net.tableMeta; if (!meta?.id || !net.join || ui.screen) return;
  noteTable({ tableId:meta.id, label:meta.label || 'A table', code:net.join.code, at:Date.now(), heroId });
}
// Back off (1, 2, 4… 30 s, a little random so five phones don't knock at once). Before the first connection,
// "unavailable" just means the DM hasn't opened the table yet: keep knocking every few seconds.
function retry(why){
  if (!net.join || net.status === 'closed') return;
  clearTimeout(net.retryTimer);
  const n = net.tries++;
  if (net.everOpen && n >= 14){ net.status = 'lost'; renderNetStatus(); return; }
  const cap = !net.everOpen && why === 'unavailable' ? 4000 : 30000;
  const wait = Math.min(cap, 1000 * 2 ** Math.min(n, 5)) * (0.75 + Math.random() * 0.5);
  net.status = net.everOpen ? 'retrying' : 'connecting'; net.why = why;
  if (!net.everOpen) joinStatus(why === 'unavailable' ? `Waiting for the DM to open table ${net.join.code}… (is the code right?)` : why === 'server' ? `Can't reach ${serverName()} — trying again…`
    : n >= 2 ? `Knocking on table ${net.join.code}… The DM's table is there, but your connection can't get through to it. Try the same Wi-Fi as the DM, or ask them for an invite link with a relay (their Table tab → Relay).` : `Knocking on table ${net.join.code}…`);
  renderNetStatus();
  net.retryTimer = setTimeout(connectHost, wait);
}
export function rejoin(){ if (!net.join) return; net.tries = 0; net.status = 'retrying'; renderNetStatus(); connectHost(); }
// Wake-ups: a phone coming back to the page, or back online, tries again straight away.
if (typeof document !== 'undefined'){
  const wake = () => {
    if (!net.join || document.hidden) return;
    if (net.status === 'open'){ net.lastSeen = Date.now(); try { net.host?.send({ t:'hb' }); } catch {} return; }
    if (net.status === 'retrying' || net.status === 'lost' || net.status === 'connecting') rejoin();
  };
  document.addEventListener('visibilitychange', wake);
  addEventListener('online', wake); addEventListener('pageshow', wake);
  // heartbeat: a connection that has gone quiet for 20 s (and whose host answers heartbeats) is dead
  setInterval(() => {
    if (net.status !== 'open' || !net.host?.open || document.hidden) return;
    try { net.host.send({ t:'hb' }); } catch {}
    if (net.hbOk && Date.now() - net.lastSeen > 20000) try { net.host.close(); } catch {}
  }, 5000);
}
function joinStatus(text){ const el = $('#joinStatus'); if (el){ el.textContent = text; el.classList.toggle('hidden', !text); } }
export function renderNetStatus(){ renderTop(); if (ui.role === 'player') renderPanel(); }
// Send to the DM. Returns false (and says so) when the connection is down.
export function sendHost(m){
  if (net.host?.open && net.status === 'open'){ try { net.host.send(m); return true; } catch {} }
  toast(net.join ? 'Not connected to the table — reconnecting…' : 'Not connected to a table.');
  if (net.join && net.status !== 'open') rejoin();
  return false;
}
setSender(sendHost);
export function onClientMsg(m){
  if (!m) return;
  // what reaches this player's screen from the table, for anything that keeps a record of it (ui/chronicle.js)
  if (CHRONICLED.has(m.t)) try { bus.emit('table', m); } catch (e) { console.warn(e); }   // (a listener's trouble never stops the message)
  if (ui.screen && screenMsg(m)) return;   // narration, introductions, handouts, lights out (ui/screen.js)
  if (m.t === 'state') applyRemoteState(m.s);
  else if (m.t === 'table'){ net.tableMeta = { id:String(m.id || '').slice(0, 128), label:String(m.label || '').slice(0, 80) }; net.pendingHello?.(); }
  else if (m.t === 'yard' || m.t === 'yardSay') net.onYard?.(m);   // 🏮 the Lantern Yard (ui/yard.js)
  else if (m.t === 'propfx' && state) animateProp(m.floor, m.id, m.fx);
  else if (m.t === 'anim' && state){ animatePath(m.id, m.path, s => { const t = tokById(m.id); if (t){ t.x = s.x; t.y = s.y; } updateVision(); syncTokens(); }, null, m.id === ui.myToken); }
  else if (m.t === 'you') net.myId = m.peer;
  else if (m.t === 'libHash'){ if (!ui.screen && m.hash && !haveTableLibrary(m.hash)) sendHost({ t:'libWant' }); }
  else if (m.t === 'lib' && !ui.screen) receiveTableLibrary(m.hash, m).then(c => { toast(`📚 The DM's books are here: ${c.species} species, ${c.subclasses} subclasses, ${c.feats} feats and ${c.spells} spells for your character.`); renderPanel(); }).catch(() => {});
  else if (m.t === 'yours'){
    // The DM's copies are the real sheets (they may have been levelled or edited at the table): keep them in this browser.
    ui.tableChars = (m.chars || []).map(c => { const local = myHero(c.id); const h = { ...c, portrait:c.portrait || local?.portrait }; if (!h.portrait) delete h.portrait; saveMyHero(h); return h; });
    rememberHere();   // (the table let us in)
    if (ui.tableChars.length && !m.quiet) toast(`Welcome back — ${ui.tableChars.map(c => c.name).join(', ')} ${ui.tableChars.length > 1 ? 'are' : 'is'} at this table.`);
    renderPanel();
    maybePlayerTour();   // first seating on a hero: the walkthrough, once per device
  }
  else if (m.t === 'oa' && m.q?.id) askOpportunity(m.q);
  else if (m.t === 'folk' && state) receiveFolk(m);   // the valley's people, moving (game/folk.js)
  else if (m.t === 'area' && state && Array.isArray(m.sq)){ const ex = state.explored?.[m.floor]; flashArea(m.floor, m.sq.filter(i => ex?.has(i)), m.ty); }   // only where they've been
  else if (m.t === 'healfx' && state && m.id) remoteHeal(m.id, +m.n || 0);   // ✚ someone healed (game/combat.js heal)
  else if (m.t === 'spellfx' && state && m.fx && typeof m.fx === 'object') spellFx(m.fx);   // ✨ a spell seen (render/spellfx.js)
  else if (m.t === 'cap' && state && CAPTION_EVENTS.includes(m.k) && m.e && typeof m.e === 'object') capIn(m.k, m.e);   // 💬 a caption, said from this player's side
  else if (m.t === 'victory' && state && m.s && typeof m.s === 'object' && !ui.screen) tableVictory(m);   // 🏆 the party won (game/combat.js checkVictory)
  else if (m.t === 'oaDone') dropAsk(m.id);
  else if (m.t === 'act' && state && ['attack', 'cast', 'hit', 'miss'].includes(m.kind)){ const fx = m.fx && typeof m.fx === 'object' ? m.fx : null; actOn(m.id, m.kind, m.target, fx); remoteBlow(m.kind, m.id, m.target, fx || {}); }   // (the number, MISS, the arrow: ui/fightfx.js)
  else if (m.t === 'bye'){ net.status = 'closed'; clearTimeout(net.retryTimer); toast('The DM closed the table.'); renderNetStatus(); }
  else if (m.t === 'denied'){ waiting(null); toast(m.text); if (ui.myHeroId && !tokById(ui.myToken)) ui.myHeroId = null; const me = tokById(ui.myToken); if (me && ui.selected === me.id) showReach(me); renderPanel(); }
  // (waiting(null): something came back, so the player's 'with the DM' sign goes)
  else if (m.t === 'chorus' && typeof m.text === 'string'){ const at = m.at;   // ☣ (game/rot.js): to this hero alone
    chorusSays({ hero:tokById(ui.myToken)?.name || 'you', text:m.text, offer:m.offer || null, mine:true }, { onTake:() => sendHost({ t:'chorusTake', at }), onRefuse:() => sendHost({ t:'chorusRefuse', at }) }); }
  else if (m.t === 'rotStage' && m.args && typeof m.args === 'object') showRotStage(m.args);
  else if (m.t === 'card'){ if (ui.screen && (m.c?.ask || m.c?.face || m.c?.creature)) return; waiting(null); if (ui.screen && m.c?.die?.n) screenDie(m.c, () => showCard(m.c, false)); else { if (m.c?.die?.n){ const [a, t] = String(m.c.title || '').split(' → '); diceMoment(m.c.die, { a, t }); } showCard(m.c, false); } }
  else if (m.t === 'ping'){ spawnPing(m.floor, m.x, m.y, m.color); toast(`${m.who} pings the map`); }
  else if (m.t === 'whisper') showWhisper(m.text);
  else if (m.t === 'letter') net.onLetter?.(m.letter);   // the Count's letters (ui/letters.js sets the receiver)
  else if (m.t === 'estate') net.onEstate?.(m.estate);   // 🏰 Our place (ui/estate.js sets the receiver)
  else if (m.t === 'soundscape') net.onSoundscape?.(m);   // 🎻 the Soundscape board's mix (ui/soundscape.js)
  else if (m.t === 'soundcue') net.onSoundcue?.(m);       // 🎻 a one-shot stinger from the DM's board
  else if (m.t === 'vote') net.onVote?.(m);
  else if (m.t === 'voiceView') net.onVoiceView?.(m);      // 🗣 their hero's lines as the DM has them (ui/voiceworkshop.js)
  else if (m.t === 'voice') net.onVoice?.(m);              // 🗣 a voice line's caption (ui/voices.js)               // 🗳 the party's vote: the ballot, then the result (ui/ledger.js)
  else if (m.t === 'handout' && !ui.screen) showHandoutHere(m);   // a picture from the DM (📸 photo mode, the Night tab): the TV shows its own
  else if (m.t === 'banner') banner(m.text);
  else if (m.t === 'ask') askPrompt(m);
  else if (m.t === 'note') notePrompt(m);
  else if (m.t === 'askDone') askClosed(m);
  else if (m.t === 'prep'){ const v = $('#prepVeil'); if (v){ v.classList.toggle('hidden', !m.on); v.querySelector('.t').textContent = m.text || '';
    const art = v.querySelector('.art'); if (m.on && art && !art.innerHTML) art.innerHTML = prepSVG({ seed:Date.now() % 997, heroes:4 }, { w:560 }); } }   // 🕯 the table being set, behind the mist
  else if (m.t === 'sfx') sfx(m.name, false);
  else if (m.t === 'model'){ if (m.buf) putModel(m.key, m.buf, m.name, false).catch(() => {}); else deleteModel(m.key); }
  else if (m.t === 'art'){ if (state){ state.art = m.art || {}; syncTokens(); } else pendingArt = m.art; }
}
// A phone at the table buzzes when it's your turn (and a tap when you're next).
const buzz = p => { try { if (!ui.screen) navigator.vibrate?.(p); } catch {} };
const CHRONICLED = new Set(['card', 'whisper', 'letter', 'handout', 'note', 'banner', 'estate']);
function applyRemoteState(s){
  const prev = state, ns = deserialize(s);
  ns.art = prev?.art || pendingArt || {};
  const sameDelve = prev && prev.meta.seed === ns.meta.seed && prev.floors.length === ns.floors.length && prev.meta.size === ns.meta.size;
  const moved = [];
  if (sameDelve) ns.floors.forEach((f, L) => { if (prev.floors[L].grid.join('') !== f.grid.join('')) moved.push([L, prev.floors[L].grid]); });
  setState(ns);
  const myPrev = ui.myToken; ui.myToken = ns.seats[net.myId || net.peer?.id] || null;
  const seatedAs = ns.tokens.find(t => t.id === ui.myToken)?.charId; if (seatedAs && myHero(seatedAs)) ui.myHeroId = seatedAs;
  if (seatedAs && seatedAs !== net.seatedAs){ net.seatedAs = seatedAs; rememberHere(seatedAs); }   // (who we played here, for next time)
  if (!sameDelve){ resetScene(); ensureFloorViews(); updateVision(); buildAllFloors(); }
  else { ensureFloorViews(); updateVision(); state.floors.forEach((_, L) => { const mv = moved.find(x => x[0] === L); if (mv) animateGridChange(L, mv[1], state.floors[L].grid); else buildFloor(L); }); }
  syncTokens();
  const me = tokById(ui.myToken);
  if (me && (me.floor !== ui.floor || myPrev !== ui.myToken || !sameDelve)){ goFloor(me.floor, false); focusTile(me.floor, me.x, me.y); if (!ui.selected) select(me.id); }
  if (me && myPrev !== ui.myToken) setTimeout(maybePlayerTour, 400);   // just seated on a hero: the first-night walkthrough (once per device)
  if (ui.selected && !tokById(ui.selected)) ui.selected = null;
  const cur = currentTurn(), key = `${state.combat.round}:${state.combat.idx}`;
  if (cur && cur.id === ui.myToken && key !== lastTurnSeen){ banner('Your turn'); select(me.id); buzz([180, 90, 180]); sfx('turn', false); }
  else if (me && key !== lastTurnSeen && state.combat.active && state.combat.order[upNext()] === me.id){ toast('You\'re up next — get ready.'); buzz([60]); }   // on deck
  else if (me && ui.selected === me.id && !tokenViews.get(me.id)?.anim) showReach(me);   // what's left of their move
  lastTurnSeen = key;
  // 📳 your hero struck: the phone buzzes, harder the harder the blow; a long buzz when they go down (the handheld has
  // its own rumble: ui/handheld.js)
  const was = myPrev && myPrev === ui.myToken ? prev?.tokens?.find(t => t.id === myPrev) : null;
  if (me && was && me.hp < was.hp && !document.body.classList.contains('hh')){ const k = (was.hp - me.hp) / Math.max(1, me.maxHp);
    buzz(me.hp <= 0 ? [120, 60, 220] : k > .3 ? [70, 40, 110] : k > .12 ? [60] : [30]); }
  renderAll();
  if (ui.screen) afterScreenState();
  try { bus.emit('state', state); } catch (e) { console.warn(e); }   // a new state has arrived from the DM (the Map Book redraws on it: ui/mapbook.js)
}
