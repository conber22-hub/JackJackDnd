/* HUD — toasts, banners, whispers, pop-up cards, top bar, dock, initiative list, selection card. */
import { classLine } from '../game/calling.js';
import { emblemSvg } from './emblems.js';
import { rotLines } from '../game/rot.js';
import { rotBadge } from './chorus.js';
import { state, ui, tokById, isDM, dreadLevel, viewAsPlayer } from '../engine/state.js';
import { exitLabel } from '../engine/generator.js';
import { seenNow } from '../engine/grid.js';
import { BEST } from '../data/bestiary.js';
import { CONDITIONS } from '../data/dread.js';
import { TRAP_KINDS, DOOR_STATES } from '../data/rooms.js';
import { $, esc, clamp, cheb } from '../util/core.js';
import { broadcast, net } from '../net/table.js';
import { currentTurn, moveAllowance, hasCond, speedSquares } from '../game/rules.js';
import { canUndoMove, renderOA } from '../game/moves.js';
import { onStairs, selectedDoor, selectedTrap, nearestHero } from '../game/actions.js';
import { undoCount } from '../game/session.js';
import { renderPanel } from './panels.js';
import { canCast, left, slotLevels } from '../game/resources.js';
import { renderRequests } from '../game/requests.js';
import { toPlayers, cardCat, heldFor, renderOutbox } from '../game/outbox.js';
import { renderPrompts } from '../game/rooms.js';
import { legendOf, legendLeft, resistLeft, lairCreature } from '../game/combat.js';
import { selectedProp, hiddenDoor, actorFor, objectsBeside } from '../game/objects.js';
import { objectActs, objInfo, objAC, objHp, objMaxHp } from '../engine/objects.js';
import { PROPS } from '../data/props.js';
import { fightCandidates } from '../engine/fight.js';
import { renderAskBar } from '../game/asks.js';
import { sfx } from '../audio/sound.js';
import { xcardSVG } from '../engine/safety-tools.js';
import { posterForNumber, placePoster } from '../engine/poster.js';
import { placeById } from '../engine/overland.js';
import { portraitSVG } from '../engine/portrait.js';
import { folkFaceSVG } from '../engine/folk-face.js';
import { courtPortraitSVG } from '../engine/court-portrait.js';
import { blowSVG } from '../engine/blow-art.js';
import { seepSVG, SEEP_KINDS } from '../engine/seep-art.js';
import { puzzleArtSVG } from '../engine/puzzle-art.js';
import { questScrollSVG } from '../engine/quest-art.js';
import { estateSceneSVG } from '../engine/estate-art.js';
import { refugeSVG } from '../engine/refuge-art.js';
import { signpostSVG } from '../engine/signpost-art.js';
import { iconSVG, inkLead } from '../engine/ui-icons.js';
// the leading emoji on a box's buttons and headings, inked (only touches it when something changes)
export function inkEl(el){ if (!el) return; const h = el.innerHTML, n = inkLead(h); if (n && n !== h) el.innerHTML = n; }
import { horrorSVG, HORROR_ART_IDS } from '../engine/horror-art.js';
import { trailSiteSVG, TRAIL_SITE_ART } from '../engine/trail-site-art.js';
import { roadEventSVG, ROAD_EVENT_ART } from '../engine/road-event-art.js';
import { journeySVG, JOURNEY_KINDS } from '../engine/journey-art.js';
import { objectActSVG, OBJECT_ACTS } from '../engine/object-art.js';
import { creatureMomentSVG, MONSTER_MOMENTS } from '../engine/monster-moment.js';
import { checkEmblemSVG } from '../engine/check-emblem.js';
import { creatureSVG } from '../engine/creature-art.js';
import { findSVG, itemFind } from '../engine/find-art.js';
import { relicCardSVG } from '../engine/relic-art.js';
import { clockCardSVG } from '../engine/clock-art.js';
import { fortuneSpreadSVG } from '../engine/fortune-art.js';
import { nightSVG, NIGHT_KINDS } from '../engine/night-art.js';
import { restSceneSVG } from '../engine/rest-art.js';
import { wagonSVG } from '../engine/wagon-art.js';
import { trapSVG, TRAP_ART } from '../engine/trap-art.js';
import { downtimeSVG, DOWNTIME_KINDS } from '../engine/downtime-art.js';
import { gazeSVG, gazeBadgeSVG } from '../engine/gaze-eye.js';
import { condSeal, condSeals } from '../engine/cond-seals.js';
import { sigilSVG } from '../engine/spell-sigil.js';
import { talkSVG, TALK_WAYS } from '../engine/talk-art.js';
import { whimSVG } from '../engine/whim-art.js';
import { burstSVG } from '../engine/burst-art.js';
import { shoveSVG, SHOVE_OUTS } from '../engine/shove-art.js';
import { featCrestSVG } from '../engine/feat-crest.js';
import { roomSVG, ROOM_ART } from '../engine/room-art.js';
import { readSVG, READ_ART } from '../engine/read-art.js';
import { shiftSVG, SHIFT_ART } from '../engine/shift-art.js';
import { alarmSVG } from '../engine/alarm-art.js';
import { prepSVG } from '../engine/prep-art.js';
import { planSVG } from '../engine/plan-art.js';
import { SESSIONS, CLOCKS } from '../data/campaign.js';

export function toast(msg){ const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; $('#toasts').appendChild(el); setTimeout(() => el.remove(), 3800); while ($('#toasts').children.length > 5) $('#toasts').firstChild.remove(); }
export function banner(text){ const b = $('#turnBanner'); b.textContent = text; b.style.opacity = 1; clearTimeout(banner._t); banner._t = setTimeout(() => b.style.opacity = 0, 1800); }
export function showWhisper(text){ if (calmPhone()) remember({ title:'🤫 A whisper', flair:text }); const w = $('#whisper'); w.textContent = text; w.style.opacity = .9; clearTimeout(showWhisper._t); showWhisper._t = setTimeout(() => w.style.opacity = 0, 3800); }
export function sendWhisper(text){ showWhisper(text); toPlayers({ t:'whisper', text }, 'whispers'); sfx('whisper'); }
/* A player's sign that what they did is with the DM: it stays until something comes back (a card, a no) or a minute
   passes, so under the Curtain (game/outbox.js) a quiet screen never looks like a lost tap. waiting(null) clears it. */
let waitTimer = null;
export function waiting(text){
  const el = $('#waitPill'); if (!el) return;
  clearTimeout(waitTimer);
  if (!text){ el.classList.remove('show'); return; }
  el.innerHTML = `<span class="spin">⏳</span> ${esc(text)}`; el.classList.add('show');
  waitTimer = setTimeout(() => el.classList.remove('show'), 60000);
}
/* On a player's phone, one card at a time: the next waits behind it ("+2 more"), none fades before it's read (a tap
   moves on), and the last 25 are kept under 🗂 to look back at. Big screens and the DM keep the stack of three. */
const calmPhone = () => ui.role === 'player' && !ui.screen && innerWidth <= 760;
const waitingCards = [];
export const recentCards = [];
function remember(c){
  recentCards.unshift({ title:c.title, sub:c.sub || '', flair:c.flair || '', lines:(c.lines || []).slice(0, 8), big:c.big || '', at:Date.now() });
  recentCards.length = Math.min(recentCards.length, 25); recentButton();
}
function recentButton(){
  let b = $('#recentBtn');
  if (!b){ b = document.createElement('button'); b.id = 'recentBtn'; b.className = 'icon'; b.title = 'What came up'; b.onclick = openRecent; document.body.appendChild(b); }
  b.innerHTML = `🗂<span>${recentCards.length}</span>`; b.classList.toggle('hidden', !recentCards.length || !calmPhone());
}
function openRecent(){
  let m = $('#recentModal');
  if (!m){ m = document.createElement('div'); m.id = 'recentModal'; m.className = 'modal'; document.body.appendChild(m); m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-rc="x"]')) m.classList.add('hidden'); }); }
  const ago = t => { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? 'just now' : s < 3600 ? `${Math.round(s / 60)} min ago` : `${Math.round(s / 3600)} h ago`; };
  m.innerHTML = `<div class="box recent-box"><div class="row" style="align-items:center"><h2 style="flex:1;margin:0">🗂 What came up</h2><button class="btn small" data-rc="x">✕</button></div>
    ${recentCards.map(c => `<div class="recent-card"><div class="rt">${esc(c.title)} <span class="muted">· ${ago(c.at)}</span></div>${c.sub ? `<div class="muted">${esc(c.sub)}</div>` : ''}${c.flair ? `<div class="rf">${esc(c.flair)}</div>` : ''}${c.lines.map(l => `<div class="r">${l}</div>`).join('')}${c.big ? `<div class="rb">${esc(c.big)}</div>` : ''}</div>`).join('') || '<p class="muted">Nothing yet.</p>'}</div>`;
  m.classList.remove('hidden');
}
function moreChip(){ const el = $('#cardLayer')?.lastElementChild; if (!el) return; let m = el.querySelector('.more'); if (!m){ m = document.createElement('div'); m.className = 'more'; el.insertBefore(m, el.querySelector('.tap')); } m.textContent = waitingCards.length ? `+${waitingCards.length} more after this` : ''; m.style.display = waitingCards.length ? '' : 'none';
  const tap = el.querySelector('.tap'); if (tap && calmPhone()) tap.textContent = waitingCards.length ? 'tap for the next' : 'tap to close · 🗂 keeps it'; }
export function showCard(c, share = true){
  const calm = calmPhone();
  if (calm){ remember(c); if ($('#cardLayer').children.length){ waitingCards.push(c); moreChip(); return; } }
  renderCard(c, share, calm);
}
/* The picture over a card, drawn here from its few fields (each device paints it itself); the Chronicle uses it too. */
export function cardPoster(c, w = 960){
  if (!c || typeof c !== 'object') return '';
  return c.xcard ? xcardSVG({ w })   // 🤚 the X-card: someone needs the moment skipped (engine/safety-tools.js)
    : Number.isInteger(c.poster) ? posterForNumber(SESSIONS, c.poster, { w, h:Math.round(w * 9 / 16) })
    : c.place ? placePoster(placeById(String(c.place)), { w, h:Math.round(w * 9 / 16), mood:String(c.mood || '') })
    : c.creature && MONSTER_MOMENTS.includes(c.cm) ? creatureMomentSVG(c.creature, c.cm, { w })   // 👑 its great moment: legendary, resisting, its lair, bloodied, a special
    : c.creature ? creatureSVG(c.creature, { w })
    : c.find?.length ? findSVG(c.find, { w })
    : Number.isInteger(c.gaze) ? gazeSVG(c.gaze, { w })
    : c.relic ? relicCardSVG(String(c.relic), { w })
    : c.downtime && DOWNTIME_KINDS.includes(c.downtime.a) ? downtimeSVG(c.downtime.a, { col:String(c.downtime.col || ''), seed:c.downtime.seed >>> 0 }, { w })   // 🌙 days off
    : c.trap && TRAP_ART.includes(c.trap.k) ? trapSVG(c.trap.k, { sprung:!!c.trap.s, seed:c.trap.seed >>> 0 }, { w })   // 🪤 a trap, found or sprung; a secret door
    : c.wagon && typeof c.wagon === 'object' ? wagonSVG(c.wagon.p || {}, { dmg:+c.wagon.d || 0, event:String(c.wagon.e || ''), seed:7 }, { w })   // 🛞 the wagon, and trouble on the road
    : c.rest && typeof c.rest === 'object' ? restSceneSVG({ kind:String(c.rest.k), sleep:c.rest.s, watch:c.rest.w, comfort:String(c.rest.c || ''), colours:(Array.isArray(c.rest.col) ? c.rest.col : []).map(x => /^#[0-9a-f]{6}$/i.test(x) ? x : ''), mode:['long', 'short'].includes(c.rest.m) ? c.rest.m : 'night' }, { w })   // 🌙 the night's rest
    : c.puzzle && typeof c.puzzle === 'object' && c.puzzle.kind ? puzzleArtSVG(c.puzzle, { w, tap:false })   // 🧩 a puzzle, as it stood when it gave
    : c.plan && typeof c.plan === 'object' && Number.isInteger(c.plan.n) && typeof c.plan.b === 'string' ? planSVG(c.plan, { w })   // 🗺 a floor inked as a chart
    : Number.isFinite(c.prep) && c.prep > 0 ? prepSVG({ seed:c.prep * 7, heroes:c.prep }, { w })   // 🕯 the scene being set
    : c.alarm && typeof c.alarm === 'object' ? alarmSVG({ g:c.alarm.g, w:c.alarm.w, r:c.alarm.r, c:Array.isArray(c.alarm.c) ? c.alarm.c.map(String) : [] }, { w })   // 🔔 the site hears the fight
    : c.shift && typeof c.shift === 'object' && SHIFT_ART.includes(c.shift.k) ? shiftSVG({ k:c.shift.k, c:Array.isArray(c.shift.c) ? c.shift.c.map(String) : [] }, { w })   // ⟲ the halls shift
    : typeof c.read === 'string' && READ_ART.includes(c.read) ? readSVG(c.read, { w })   // 🪦 something carved, pinned or written
    : c.room && typeof c.room === 'object' && ROOM_ART.includes(c.room.t) ? roomSVG({ t:c.room.t, c:Array.isArray(c.room.c) ? c.room.c.map(String) : [], cave:!!c.room.cave, s:c.room.s | 0 }, { w })   // 🕯 a room read aloud
    : c.shove && typeof c.shove === 'object' && SHOVE_OUTS.includes(c.shove.o) ? shoveSVG({ out:c.shove.o }, { w })   // 🤚 a shove: pushed, flat, braced, against the wall
    : c.burst && typeof c.burst === 'object' ? burstSVG({ ty:String(c.burst.ty || '').toLowerCase(), ft:c.burst.ft, n:c.burst.n, s:c.burst.s }, { w })   // 💥 a blast and the ones it caught
    : c.whim && typeof c.whim === 'object' && [4, 6, 8, 10, 12].includes(c.whim.d) ? whimSVG({ d:c.whim.d, r:c.whim.r, n:String(c.whim.n || '') }, { w })   // 🦇 the Whim Die and what it brings
    : c.talk && typeof c.talk === 'object' && TALK_WAYS.includes(c.talk.a) ? talkSVG({ a:c.talk.a, ok:!!c.talk.ok, folk:c.talk.f && typeof c.talk.f === 'object' ? c.talk.f : null, now:String(c.talk.now || '') }, { w })   // 🗣 a word with one of the folk
    : typeof c.roadev === 'string' && ROAD_EVENT_ART.includes(c.roadev) ? roadEventSVG(c.roadev, { w })   // 🧭 what the road shows
    : typeof c.site === 'string' && TRAIL_SITE_ART.includes(c.site) ? trailSiteSVG(c.site, { w })   // 🍂 a side road's place
    : c.horror && typeof c.horror === 'object' && HORROR_ART_IDS.includes(c.horror.id) ? horrorSVG(c.horror.id, c.horror.b, { w })   // 🕯 a roadside horror: the approach, the reveal
    : c.sign && typeof c.sign === 'object' ? signpostSVG({ ways:(Array.isArray(c.sign.w) ? c.sign.w : []).map(a => ({ to:String(a?.[0] ?? ''), dir:String(a?.[1] ?? '') })), scraped:!!c.sign.x }, { w })   // 🪧 a signpost and its roads
    : c.refuge && typeof c.refuge === 'object' && typeof c.refuge.k === 'string' ? refugeSVG(c.refuge.k, c.refuge.s, { w })   // 🕳 a hidden refuge: the spot, found, inside
    : c.estate && typeof c.estate === 'object' && typeof c.estate.kind === 'string' ? estateSceneSVG(c.estate, { w })   // 🏰 the party's holding: the week, a raid coming, how it went
    : c.quest && typeof c.quest === 'object' && typeof c.quest.id === 'string' ? questScrollSVG(c.quest, { w })   // 📜 a quest's scroll: its picture, its steps, its seal
    : c.seep && SEEP_KINDS.includes(c.seep.k) ? seepSVG(c.seep.k, { w, seed:c.seep.s >>> 0 })   // 🌿 the Seep shows itself: seeded, twitching, rising, bursting, taking the body
    : c.obj && OBJECT_ACTS.includes(c.obj.a) ? objectActSVG({ a:c.obj.a, m:String(c.obj.m || 'wood'), ok:c.obj.ok !== false, hit:!!c.obj.h, seed:7 }, { w })   // ✋ hands on things: a lid, a lock, a shove, a smash
    : JOURNEY_KINDS.includes(c.journey) ? journeySVG(c.journey, { w, seed:c.seed >>> 0 })   // 🌫 the Wanderer's road: waking, falling, winning, a level
    : NIGHT_KINDS.includes(c.night) ? nightSVG(c.night, { w, seed:c.seed >>> 0 })   // 🌙 the valley by night
    : Array.isArray(c.fortune) ? fortuneSpreadSVG(c.fortune.filter(x => typeof x === 'string'), { w })   // 🃏 the fortune's spread
    : c.clock && CLOCKS.find(k => k.id === c.clock) ? clockCardSVG(CLOCKS.find(k => k.id === c.clock), 99, { w }) : '';   // ⏱ a clock of the campaign, full   // 🏺 one of Arc II's arms, won
}
/* A small picture for a card kept in the Chronicle: its poster, or its face, or its sigil. */
export function cardThumb(c, w = 360){
  if (!c || typeof c !== 'object') return '';
  try { return cardPoster(c, w) || (c.face ? portraitSVG(String(c.face), { w:Math.round(w / 3) }) : '') || (c.folk ? folkFaceSVG(c.folk, { w:Math.round(w / 3) }) : '') || (c.nem ? courtPortraitSVG(c.nem, { w:Math.round(w / 3) }) : '') || (c.sigil ? sigilSVG(c.sigil, { w:Math.round(w / 3) }) : '') || (c.feat ? featCrestSVG(c.feat, { w:Math.round(w / 3) }) : '') || (c.blow ? blowSVG(c.blow, { w:Math.round(w / 3) }) : '') || (c.check ? checkEmblemSVG(c.check.id, { w:Math.round(w / 3), ok:c.check.ok }) : ''); } catch { return ''; }
}
function renderCard(c, share, calm){
  const layer = $('#cardLayer'), el = document.createElement('div');
  el.className = 'pop ' + (c.kind || '');
  // a picture over the card, drawn here from a few fields: 🎬 a session's title card, 🏞 a place in the valley,
  // 👹 a creature's plate, 💰 what was found on a candle-lit table, 👁 the Count's eye open as wide as his Gaze
  const poster = cardPoster(c, 960);
  if (poster) el.classList.add('has-poster');
  const face = poster ? '' : c.face ? portraitSVG(String(c.face), { w:320 }) : c.folk ? folkFaceSVG(c.folk, { w:280 }) : c.nem ? courtPortraitSVG(c.nem, { w:280 }) : '';   // 🎭 a face of the campaign, painted here from its id
  if (face) el.classList.add('has-face');
  const sigil = poster || face ? '' : c.sigil ? sigilSVG(c.sigil, { w:150 }) : c.feat ? featCrestSVG(c.feat, { w:150 }) : c.blow ? blowSVG(c.blow, { w:150 }) : c.check ? checkEmblemSVG(c.check.id, { w:150, ok:c.check.ok }) : '';   // ✨ a spell's sigil, glowing in its colour; ⚔ or the blow, painted
  if (sigil) el.classList.add('has-sigil');
  el.innerHTML = `${poster ? `<div class="poster">${poster}</div>` : ''}${face ? `<div class="face-portrait">${face}</div>` : ''}${sigil ? `<div class="sigil-art">${sigil}</div>` : ''}<div class="t">${esc(c.title)}</div>${c.sub ? `<div class="s">${esc(c.sub)}</div>` : ''}${c.flair ? `<div class="f">${esc(c.flair)}</div>` : ''}${(c.lines || []).map(l => `<div class="r">${l}</div>`).join('')}${c.big ? `<div class="big">${esc(c.big)}</div>` : ''}<div class="tap">tap to dismiss</div>`;
  const born = performance.now();
  el.onclick = () => { if (performance.now() - born > 400){ el.remove(); if (calm && waitingCards.length){ renderCard(waitingCards.shift(), false, true); moreChip(); } } };   // the tap that made it (a cast on a phone) mustn't also dismiss it
  // (on the Wanderer's handheld screen only the newest card: the dice and the captions tell the blows, and a stack of
  // three covered the whole fight) — in a fight only, and never a card that waits to be read (the wake card says how to play)
  const B = document.body, most = ui.wander && B.classList.contains('hh') && B.classList.contains('wd-fighting') ? 1 : 3;
  if (c.stay) el.dataset.stay = '1';
  layer.appendChild(el);
  while (layer.children.length > most){ const old = [...layer.children].find(n => n !== el && !n.dataset.stay) || (layer.children.length > 3 ? layer.firstChild : null); if (!old) break; old.remove(); }
  if (calm) moreChip();
  else if (!c.stay) setTimeout(() => el.remove(), 8000);   // (stay: it waits to be dismissed, like the Wanderer's first card)
  // the players see it only if the DM sends it (game/outbox.js): a held card says so, with a Send button on it
  if (share && ui.role === 'dm' && !ui.wander && toPlayers({ t:'card', c }, cardCat(c)) === 'held'){   // (🗡 the Wanderer has no players to send to)
    const o = heldFor(c), row = document.createElement('div'); row.className = 'r held';
    row.innerHTML = `<span class="muted">The players haven't seen this.</span> <button class="btn small primary" data-act="outSend" data-id="${o.id}">📤 Send</button>`;
    el.insertBefore(row, el.querySelector('.tap'));
  }
}

export function renderTop(){
  if (!state) return;
  const f = state.floors[ui.floor], D = dreadLevel();
  $('#floorLabel').innerHTML = `${esc(f.name)}<small>Floor ${ui.floor + 1} of ${state.floors.length}</small>`;
  $('#dreadNum').textContent = state.dread; $('#dreadName').textContent = D.n; $('#dread').value = state.dread;
  const pv = ui.role === 'player';
  // players see his Gaze only if the DM shows it to them (Table tab → What the players see)
  $('#dreadBox').classList.toggle('hide', pv); $('#dreadRO').classList.toggle('hide', !pv || !(state.share || state.campaign?.share)?.gaze);
  $('#dreadRO').innerHTML = `<span class="gz-badge">${gazeBadgeSVG(state.dread, { h:18 })}</span> Gaze <b style="color:var(--blood)">${state.dread}</b> · <i>${esc(D.n)}</i>`;
  $('#whimBadge').classList.toggle('hide', viewAsPlayer());
  $('#whimBadge').innerHTML = `🦇 d${state.grasp.die}`;
  const ns = net.status === 'open' ? '' : net.status === 'lost' ? ' · ⚠ disconnected' : net.status === 'closed' ? ' · table closed' : ' · reconnecting…';
  $('#roleBadge').textContent = pv ? `Player · ${ui.myName}${net.join ? ns : ''}` : ui.tableView ? 'Table view' : net.code ? `DM · table ${net.code}${net.online ? '' : ' (offline)'} · ${net.conns.size} joined` : net.opening ? `DM · opening ${net.opening}…` : 'DM';
  $('#roleBadge').classList.toggle('warn', pv ? !!net.join && net.status !== 'open' : !!net.code && !net.online);
}
export function renderTabs(){
  const tabs = ui.role === 'player' ? [['hero', 'Your hero'], ...(state?.valley ? [['map', 'Map']] : []), ['log', 'Log']]
    : [['story', 'Story'], ['valley', 'Valley'], ['tokens', 'Tokens'], ['bestiary', 'Beasts'], ['dungeon', 'Maps'], ['build', 'Build'], ['gaze', 'Gaze'], ['table', 'Table'], ['night', 'Night']];
  if (!tabs.some(t => t[0] === ui.tab)) ui.tab = tabs[0][0];
  const bar = $('#tabs');
  bar.innerHTML = tabs.map(([k, l]) => `<button data-act="tab" data-k="${k}" class="${ui.tab === k ? 'on' : ''}">${iconSVG(k, { size:15 })}${l}</button>`).join('');   // 🖋 inked, not emoji
  const on = bar.querySelector('.on');   // on a phone the tabs are a strip that swipes: keep the open one in view
  if (on && bar.scrollWidth > bar.clientWidth){ const l = on.offsetLeft - 16, r = on.offsetLeft + on.offsetWidth + 16 - bar.clientWidth; if (bar.scrollLeft > l) bar.scrollLeft = l; else if (bar.scrollLeft < r) bar.scrollLeft = r; }
}
export const BUILD_TOOLS = [
  ['room', iconSVG('room', { size:20 }), 'Room', 'Drag a room to move it · drag a corner to resize · drag on bare rock to draw a new room · tap a room to select it'],
  ['corridor', iconSVG('corridor', { size:20 }), 'Hall', 'Trace a corridor with your finger or mouse'],
  ['door', iconSVG('door', { size:20 }), 'Door', 'Tap a square to place a door (tap again to cycle or remove)'],
  ['trap', iconSVG('trap', { size:20 }), 'Trap', 'Tap a square to hide a trap (tap again to remove)'],
  ['stairs', iconSVG('stairs', { size:20 }), 'Stairs', 'Tap where the stairs down should be — the floor below follows'],
  ['prop', iconSVG('prop', { size:20 }), 'Props', 'Tap a square to place the chosen prop · tap a prop to turn it · Erase removes it'],
  ['house', iconSVG('house', { size:20 }), 'Houses', 'Tap bare rock to put up a house (it fills squares to the right and down) · tap a house to turn its door · Erase takes it down'],
  ['erase', iconSVG('erase', { size:20 }), 'Erase', 'Tap a prop, door, trap, hand-drawn corridor or dug square to remove it'],
  ['dig', iconSVG('dig', { size:20 }), 'Dig', 'Tap or drag across rock to dig'],
  ['fill', iconSVG('fill', { size:20 }), 'Fill', 'Tap or drag across floor to fill it with stone'],
  ['rough', iconSVG('rough', { size:20 }), 'Rough', 'Tap or drag to make difficult terrain (mud, rubble, deep water: 2 squares to cross) · start on rough ground to clear it'],
  ['mist', iconSVG('mist', { size:20 }), 'Mist', 'Tap or drag to lay deep mist (it hides what is in it and beyond it) · start on mist to clear it'],
];
export function renderDock(){
  const dm = isDM();
  const b = (act, icon, label, on, extra = '') => `<button data-act="${act}" class="${on ? 'on' : ''}" title="${esc(label)}" ${extra}><span>${icon}</span>${label}</button>`;
  const I = k => iconSVG(k, { size:20 });   // the dock's tools, inked (engine/ui-icons.js)
  let h = b('mode:select', I('select'), 'Select', ui.mode === 'select') + b('mode:ping', I('ping'), 'Ping', ui.mode === 'ping') + b('focus', I('focus'), 'Focus');
  if (dm && ui.tab === 'build') h += BUILD_TOOLS.map(([k, i, l, hint]) => b(`mode:${k}`, i, l, ui.mode === k, `data-hint="${esc(hint)}"`)).join('') + b('undo', I('undo'), `Undo${undoCount() ? ` ${undoCount()}` : ''}`);
  else if (dm) h += b('mode:noise', I('noise'), 'Noise', ui.mode === 'noise') + b('shiftNow', I('shift'), 'Shift') + b('whimRoll', I('whim'), `Whim d${state?.grasp.die ?? 4}`);
  $('#dock').innerHTML = h;
  $('#dock').classList.toggle('wide', !ui.panelOpen);
  $('#dock').classList.toggle('twocol', dm && ui.tab === 'build');
}
export const hpBar = (t, pc) => `<div class="hpbar ${pc ? 'pc' : ''}"><i style="width:${Math.round(100 * clamp(t.hp / t.maxHp, 0, 1))}%"></i></div>`;
export const condChips = (t, removable) => (t.exhaustion ? `<span class="chip on" style="border-color:${CONDITIONS.exhaustion.color}" ${removable ? 'data-act="rmCond" data-k="exhaustion" title="One level less"' : ''}>${condSeal('exhaustion', { size:15 })} exhaustion ${t.exhaustion}</span>` : '') + (t.conds || []).map(c => `<span class="chip on" style="border-color:${CONDITIONS[c.n]?.color || '#888'}" ${removable ? `data-act="rmCond" data-k="${esc(c.n)}" title="Remove"` : ''}>${condSeal(c.n, { size:15 })} ${esc(c.n)}${c.r > 0 ? ` ${c.r}r` : ''}${removable ? ' ✕' : ''}</span>`).join('');

// Can the party see any square of this creature's space?
const seesAny = t => { const W = state.floors[t.floor].W, s = t.size || 1; for (let dy = 0; dy < s; dy++) for (let dx = 0; dx < s; dx++) if (seenNow[t.floor]?.has((t.y + dy) * W + t.x + dx)) return true; return false; };
export function renderInit(){ const r = renderInitRaw(); inkEl($('#initBtns')); return r; }
function renderInitRaw(){
  if (!state) return;
  const bar = $('#initBar'), c = state.combat, pv = viewAsPlayer();
  bar.classList.toggle('hidden', !c.active && ui.role === 'player'); bar.classList.toggle('idle', !c.active);   // idle: on a phone, just the Start button
  $('#roundLbl').textContent = c.active ? `Round ${c.round}` : '';
  if (!c.active){
    $('#initList').innerHTML = `<div class="muted" style="padding:8px">No fight yet. Start one to pick who's in it: the party, and the creatures they can see or are close to.</div>`;
    $('#initBtns').innerHTML = ui.role === 'dm' ? `<button class="btn primary" data-act="rollInit">⚔ Start a fight…</button>` : '';
    return;
  }
  const dmv = ui.role === 'dm';
  $('#initList').innerHTML = c.order.map((id, i) => {
    const t = tokById(id); if (t?.unseen) return `<div class="ini ${i === c.idx ? 'cur' : ''}"><span class="dot" style="color:#555;background:#555"></span><span class="n muted">something unseen</span></div>`;
    if (!t || t.flags.gone) return '';
    if (pv && t.kind === 'monster' && !seesAny(t)) return `<div class="ini ${i === c.idx ? 'cur' : ''}"><span class="dot" style="color:#555;background:#555"></span><span class="n muted">something unseen</span></div>`;
    const color = t.kind === 'monster' ? '#c0303a' : t.color;
    const cs = condSeals(t, { size:15 });   // the conditions' painted seals
    const bar = dmv || t.kind !== 'monster' ? `<span class="ihp ${t.kind === 'monster' ? '' : 'pc'}"><i style="width:${Math.round(100 * clamp(t.hp / (t.maxHp || 1), 0, 1))}%"></i></span>` : '';
    const extra = dmv ? `${i === c.idx && c.order.length > 1 && c.idx < c.order.length - 1 ? '<b class="dl" data-act="delayTurn" title="Hold back: the next one goes first">⏭</b>' : ''}<b class="x" data-act="leaveFight" data-id="${t.id}" title="Out of the fight">✕</b>` : '';
    return `<div class="ini ${i === c.idx ? 'cur' : ''} ${t.dead ? 'dead' : ''}" data-act="sel" data-id="${t.id}"><span class="dot" style="color:${color};background:${color}"></span><span class="n">${esc(t.name)} <span class="muted">${cs}</span>${bar}</span>${extra}<span class="v">${t.initRoll ?? ''}</span></div>`;
  }).join('');
  const cur = currentTurn();
  const lair = ui.role === 'dm' && lairCreature();
  $('#initBtns').innerHTML = ui.role === 'dm'
    ? `${c.won ? `<button class="btn primary" data-act="endCombat">🏆 End the fight</button>` : ''}${lair ? `<button class="btn small seep" data-act="lair" title="${esc(lair.name)}'s lair acts on initiative 20">🏰 Lair</button>` : ''}${cur?.kind === 'monster' && !cur.dead && !c.won ? `<button class="btn small" data-act="autoTurn" title="It hits whoever it can reach (the most hurt first), or shoots, or closes in and then hits">🤖 Its turn</button>` : ''}<button class="btn ${c.won ? '' : 'primary'}" data-act="nextTurn">Next ▶</button><button class="btn small" data-act="rollInit" title="Re-roll initiative for everyone in it">↻</button>${c.won ? '' : '<button class="btn small danger" data-act="endCombat">End</button>'}`
    : (cur && cur.id === ui.myToken ? `<button class="btn primary" data-act="endMyTurn">End my turn</button>` : '');
}

export function renderSel(){ const r = renderSelRaw(); inkEl($('#selCard')); return r; }
function renderSelRaw(){
  const el = $('#selCard');
  if (!state){ el.classList.remove('show'); return; }
  if (ui.selDoor) return renderDoorCard(el);
  if (ui.selTrap) return renderTrapCard(el);
  if (ui.selProp) return renderPropCard(el);
  const t = ui.selected && tokById(ui.selected);
  if (!t){ el.classList.remove('show'); return; }
  const dm = isDM(), mine = t.id === ui.myToken, b = BEST[t.bid];
  const showStats = dm || t.kind !== 'monster';
  const color = t.kind === 'monster' ? '#c0303a' : t.color;
  const stairs = onStairs(t);
  let acts = '';
  // attacks, spells and features: the DM rolls them directly; a player's taps on their own hero become requests
  if ((dm || mine) && !t.dead){
    acts += `<button class="btn small ${ui.atkMode !== 'normal' ? 'on' : ''}" data-act="atkMode" title="Advantage / disadvantage for the next roll">${ui.atkMode === 'adv' ? '▲ Adv' : ui.atkMode === 'dis' ? '▼ Dis' : '◆ Normal'}</button>`;
    acts += t.attacks.map((a, i) => `<button class="btn small ${a.l && !canCast(t, a.l, a.sn || a.n, a.again) ? 'off' : ''}" data-act="atk" data-i="${i}">🗡 ${esc(a.n)} <span class="muted">${a.b >= 0 ? '+' : ''}${a.b} · ${esc(a.d)}${a.l ? ` · L${a.l}` : ''}</span></button>`).join('');
    // 🤚 a shove, in a fight (game/combat.js shove): pick, then tap who's beside them
    if (state.combat.active && t.kind !== 'monster') acts += `<button class="btn small" data-act="shove" data-k="push" title="In place of a strike: they save (Strength or Dexterity) or are pushed 5 feet away">🤚 Shove</button><button class="btn small" data-act="shove" data-k="prone" title="In place of a strike: they save (Strength or Dexterity) or fall prone">🤚 Knock prone</button>`;
    if (dm && b?.specials) acts += b.specials.map((s, i) => `<button class="btn small seep" data-act="special" data-i="${i}">✦ ${esc(s.n)}</button>`).join('');
    const lg = dm && legendOf(t);
    if (lg?.legendary) acts += `<span class="chip on" title="Back at the start of its turn">⚜ ${legendLeft(t)}/${lg.legendary.n}</span>` + lg.legendary.acts.map((a, i) => `<button class="btn small ${legendLeft(t) < (a.cost || 1) ? 'off' : ''}" data-act="legend" data-i="${i}" title="${esc(a.f || '')}">⚜ ${esc(a.n)}${a.cost > 1 ? ` <span class="muted">(${a.cost})</span>` : ''}</button>`).join('');
    if (lg?.resist) acts += `<button class="btn small ${resistLeft(t) ? '' : 'off'}" data-act="lres">🛡 Legendary Resistance ${resistLeft(t)}/${lg.resist}</button>`;
    // a monster's save actions (breath weapons and the like, data/monster-play.js): ⟳ while it can, greyed once spent;
    // the stat block's own words in the tip, for the parts the app leaves to the DM
    const spent = s => s.mon && s.recharge && t.spent?.[s.n];
    if (t.casts?.length) acts += t.casts.map((s, i) => `<button class="btn small ${spent(s) || !canCast(t, s.l, s.sn || s.n, s.again) ? 'off' : ''}" data-act="cast" data-i="${i}" title="${s.k === 'heal' ? 'Heal' : s.d ? `${esc(s.d)} ${esc(s.ty || '')}` : esc(s.cond || s.k)}${s.sv ? ` · DC ${s.dc} ${s.sv.toUpperCase()}` : ''}${s.rad ? ` · ${s.rad * 5} ft.` : ''}${s.note ? ` — ${esc(s.note)}` : ''}">${s.mon ? '🐉' : '✨'} ${esc(s.n)}${s.l ? ` <span class="muted">L${s.l}</span>` : ''}${s.recharge ? ` <span class="muted">${spent(s) ? 'spent' : `⟳${s.recharge}–6`}</span>` : ''}</button>`).join('');
    acts += (t.resources || []).filter(r => !r.slot).map(r => `<button class="btn small ${left(t, r.id) ? '' : 'off'}" data-act="feat" data-k="${r.id}" title="${esc(r.text || '')}">${r.use === 'hitdie' ? '🎲' : '✦'} ${esc(r.id === 'hd' ? (t.calling ? 'Rest die' : 'Hit Die') : r.n)} <span class="muted">${left(t, r.id)}/${r.max}</span></button>`).join('');
  }
  if (dm){
    acts += `<span style="display:inline-flex;gap:4px;align-items:center"><input class="txt num" id="hpAmt" type="number" value="5" min="0"><button class="btn small danger" data-act="dmg">− HP</button><button class="btn small" data-act="heal">+ HP</button></span>`;
    acts += `<select class="txt" style="width:auto" data-edit="addCond"><option value="">+ condition…</option>${Object.keys(CONDITIONS).map(k => `<option value="${k}">${CONDITIONS[k].icon} ${k}</option>`).join('')}</select>`;
    if (t.dead && t.kind !== 'pc' && (t.kind === 'npc' || b?.tags?.includes('host'))) acts += `<button class="btn small seep" data-act="infest">☣ Infest</button>`;
    if (state.combat.active && !state.combat.order.includes(t.id)) acts += `<button class="btn small" data-act="joinInit">+ Initiative</button>`;
  }
  // moving: a fight's movement actions, taking a move back, the DM's helpers for moving several at once
  if ((dm || mine) && !t.dead){
    const fight = state.combat.active, turn = !fight || currentTurn()?.id === t.id;
    if (fight && (dm || turn)){
      acts += `<button class="btn small ${t.dashed ? 'on' : ''}" data-act="turnAct" data-k="dash" title="Your action: twice your speed this turn">🏃 Dash</button>`;
      acts += `<button class="btn small ${t.disengaged ? 'on' : ''}" data-act="turnAct" data-k="disengage" title="Your action: moving away provokes no opportunity attacks this turn">🛡 Disengage</button>`;
      acts += `<button class="btn small ${t.dodge ? 'on' : ''}" data-act="turnAct" data-k="dodge" title="Your action: attacks against you have disadvantage until your next turn">🌀 Dodge</button>`;
    }
    if (hasCond(t, 'prone') && turn) acts += `<button class="btn small" data-act="turnAct" data-k="stand" title="${fight ? `Costs half your speed (${Math.ceil(speedSquares(t) / 2) * 5} ft)` : 'Get up'}">⤒ Stand up</button>`;
    if (canUndoMove(t, dm)) acts += `<button class="btn small" data-act="undoMove" title="Take back the last move this turn">↶ Undo move</button>`;
    if (dm && t.kind === 'monster') acts += `<button class="btn small" data-act="closeIn" title="Walk to the nearest foe, as close as its move allows">🐾 Close in</button>`;
    if (dm && t.kind === 'monster' && fight && currentTurn()?.id === t.id) acts += `<button class="btn small primary" data-act="autoTurn" title="It hits whoever it can reach (the most hurt first), or shoots, or closes in and then hits">🤖 Its turn</button>`;
    if (dm){
      const g = [...(ui.group || [])].filter(id => tokById(id));
      acts += g.length ? `<span class="grp">👥 +${g.length} moving with it <button class="btn small" data-act="groupClear">✕</button></span>`
        : `<button class="btn small" data-act="${t.kind === 'monster' ? 'groupKin' : 'groupParty'}" title="Move them together, keeping their places (or Shift-click creatures to add them)">👥 ${t.kind === 'monster' ? 'Select its kind' : 'Select party'}</button>`;
    }
  }
  if (!t.dead && t.kind !== 'monster' && (dm || mine)) acts += `<button class="btn small" data-act="search">🔍 Search</button>`;
  // the furniture beside it: tap to open its card (open, push, topple, smash…)
  if (!t.dead && (dm || mine)) acts += objectsBeside(t).slice(0, 4).map(p => `<button class="btn small" data-act="selProp" data-k="${p.id}" title="What ${esc(t.name)} can do with it">🪑 ${esc(PROPS[p.k]?.n || p.k)}${p.lock ? ' 🔒' : ''}</button>`).join('');
  if (stairs && (dm || mine) && !t.dead) acts += `<button class="btn small primary" data-act="stairs">${esc(exitLabel(state.floors[t.floor], stairs))}</button>`;
  if (mine && currentTurn()?.id === t.id) acts += `<button class="btn small primary" data-act="endMyTurn">End my turn</button>`;
  acts += `<button class="btn small" data-act="focus">⌖ Focus</button>`;
  if (dm) acts += `<button class="btn small danger" data-act="remove">✕ Remove</button>`;
  const move = state.combat.active && showStats ? ` · ${moveAllowance(t) * 5} ft left${t.dashed ? ' (dashing)' : ''}${t.disengaged ? ' · disengaged' : ''}${t.dodge ? ' · dodging' : ''}${t.reacted ? ' · reaction used' : ''}` : '';
  const flags = [t.flags.rising && '<span class="fam-seep">rising…</span>', t.flags.seeded && '<span class="fam-seep">☣ seeded</span>', t.flags.latchedBy && !t.dead && tokById(t.flags.latchedBy) && !tokById(t.flags.latchedBy).dead && '<span class="fam-seep">a Seepling is latched on</span>', t.flags.alert && dm && 'alerted'].filter(Boolean);
  el.innerHTML = `<div class="top"><span class="dot" style="color:${color};background:${color}"></span><span class="nm">${esc(t.name)}${t.dead ? ' ✝' : ''}${mine ? ' <span class="muted">(you)</span>' : ''}${t.cls ? ` <span class="muted" style="font-size:13px">${t.callName ? `<span class="cr-emb" style="color:${esc(t.callColor || 'currentColor')}">${emblemSvg(t.calling, { size:15 })}</span>${esc(classLine(t))}` : esc(t.cls)}</span>` : ''}</span>
    ${b ? `<span class="muted">CR ${b.cr}</span>` : ''}<button class="btn small" data-act="deselect">✕</button></div>
    ${showStats ? `<div class="stat">AC <b>${t.ac}</b> · HP <b>${t.hp}/${t.maxHp}</b>${t.ward?.max > 0 ? ` · ⛨ Ward <b>${t.ward.now}/${t.ward.max}</b>` : ''}${t.thp > 0 ? ` · <b>+${t.thp}</b> temp` : ''} · Speed <b>${t.speed} ft</b>${move}${flags.length ? ' · ' + flags.join(' · ') : ''}</div>${hpBar(t, t.kind !== 'monster')}` : (b ? `<div class="look">${esc(b.look)}</div>` : '')}
    ${dm && t.notes ? `<div class="look">${esc(t.notes)}</div>` : ''}
    ${(dm || mine) ? (r => r ? `<div class="look fam-seep"><span class="rot-badge" data-rot="${esc(t.id)}"></span> <b>${esc(r.name)}</b> (${r.marks} mark${r.marks === 1 ? '' : 's'}) · <i>${esc(r.text)}</i>${r.rules.length ? `<br>${r.rules.map(esc).join(' · ')}` : ''}${r.signs ? `<br><span class="muted">A priest: ${esc(r.signs.priest)} The Count: ${esc(r.signs.count)}</span>` : ''}</div>` : '')(rotLines(t, dm)) : ''}
    ${t.conds?.length || t.conc ? `<div>${t.conc ? `<span class="chip on" style="border-color:#8a7ad8" ${dm || mine ? 'data-act="dropConc" title="Concentrating — tap to end it"' : 'title="Concentrating"'}>🌀 ${esc(t.conc.shown || t.conc.n)}${dm || mine ? ' ✕' : ''}</span> ` : ''}${condChips(t, dm)}</div>` : ''}
    ${showStats ? resChips(t, dm) : ''}
    <div class="acts">${acts}</div>`;
  inkEl(el);   // (before the rot badges are drawn into it, so they're never redrawn)
  for (const b of el.querySelectorAll('.rot-badge')) rotBadge(b, tokById(b.dataset.rot)?.seepMarks || 0);   // ☣ (Dot's ui/chorus.js)
  el.classList.add('show');
}
// Spell slots as pips (the DM can nudge any resource up or down).
export function resChips(t, dm){
  const rs = (t.resources || []).filter(r => r.slot || dm); if (!rs.length) return '';
  return `<div class="res">${rs.map(r => `<span class="chip" title="${esc(r.n)}">${esc(r.slot ? (r.id === 'pact' ? `Pact L${r.slot}` : `L${r.slot}`) : r.id === 'hd' ? (t.calling ? 'Rest' : 'HD') : r.n)} ${r.slot || r.max <= 6 ? `<span class="pip">${'●'.repeat(left(t, r.id))}${'○'.repeat(Math.max(0, r.max - left(t, r.id)))}</span>` : `${left(t, r.id)}/${r.max}`}${dm ? ` <b data-act="resAdj" data-k="${r.id}" data-n="-1">−</b> <b data-act="resAdj" data-k="${r.id}" data-n="1">+</b>` : ''}</span>`).join('')}</div>`;
}
function renderDoorCard(el){
  const dr = selectedDoor(); if (!dr){ ui.selDoor = null; el.classList.remove('show'); return; }
  const L = ui.selDoor.floor, f = state.floors[L], x = dr.i % f.W, y = (dr.i / f.W) | 0, dm = isDM();
  const me = tokById(ui.myToken), near = me && me.floor === L && cheb(me.x, me.y, x, y) <= 1;
  const hero = dm ? nearestHero(L, x, y) : me;
  let acts = '';
  if (dm){
    acts += Object.entries(DOOR_STATES).map(([k, v]) => `<button class="btn small ${dr.state === k ? 'on' : ''}" data-act="doorSet" data-k="${k}">${v.label}</button>`).join('');
    acts += `<label class="muted">DC <input class="txt num" type="number" value="${dr.dc}" data-edit="doorDc"></label>`;
    if (hero && dr.state === 'locked') acts += `<button class="btn small" data-act="doorDo" data-k="pick">🗝 ${esc(hero.name)} picks</button><button class="btn small" data-act="doorDo" data-k="force">💥 ${esc(hero.name)} forces</button>`;
    acts += `<button class="btn small danger" data-act="doorDel">✕ Remove door</button>`;
  } else {
    if (!near) acts += `<span class="muted">Stand next to the door to use it.</span>`;
    else if (dr.state === 'locked') acts += `<button class="btn small" data-act="doorDo" data-k="pick">🗝 Pick the lock</button><button class="btn small" data-act="doorDo" data-k="force">💥 Force it</button><button class="btn small" data-act="doorDo" data-k="toggle">Try the handle</button>`;
    else acts += `<button class="btn small primary" data-act="doorDo" data-k="toggle">${dr.state === 'open' ? 'Close' : 'Open'}</button>`;
  }
  el.innerHTML = `<div class="top"><span class="dot" style="color:${DOOR_STATES[dr.state].color};background:${DOOR_STATES[dr.state].color}"></span><span class="nm">Door — ${DOOR_STATES[dr.state].label}${dr.found ? ' <span class="muted">(found)</span>' : ''}</span><button class="btn small" data-act="deselect">✕</button></div>
    <div class="acts">${acts}</div>`;
  el.classList.add('show');
}
function renderPropCard(el){
  const p = selectedProp(); if (!p){ ui.selProp = null; el.classList.remove('show'); return; }
  const L = ui.selProp.floor, f = state.floors[L], dm = isDM(), o = objInfo(p.k), who = actorFor(L, p), door = hiddenDoor(L, p);
  const acts = objectActs(f, p, who, { dm:dm && !who, door });
  let h = acts.map(a => a.act ? `<button class="btn small ${a.why ? 'off' : a.act === 'open' || a.act === 'swing' ? 'primary' : ''}" data-act="propDo" data-k="${a.act}" ${a.why ? `title="${esc(a.why)}"` : ''}>${esc(a.label)}${a.why ? ` <span class="muted">· ${esc(a.why)}</span>` : ''}</button>` : `<span class="muted">${esc(a.label)}</span>`).join('');
  if (dm){
    h += `<div class="prop-dm"><label class="muted">🔒 Lock DC <input class="txt num" type="number" min="0" value="${p.lock || 0}" data-edit="propLock"></label>
      <label class="muted">Inside <input class="txt" placeholder="${o?.open || p.searched ? 'What they find (blank: roll on its table)' : 'What they find if they search it'}" value="${esc(p.contents || '')}" data-edit="propContents"></label>
      <label class="muted">Hidden stash <input class="txt" placeholder="Found with Search — e.g. a false bottom with a key" value="${esc(p.stash?.text || '')}" data-edit="propStash"></label>
      ${p.stash ? `<label class="muted">DC <input class="txt num" type="number" value="${p.stash.dc || 13}" data-edit="propStashDc"></label>${p.stash.found ? ' <span class="chip on">found</span>' : ''}` : ''}
      ${door ? `<div class="muted">Hides a secret door — ${door.state === 'secret' ? 'not yet found' : 'found'}.</div>` : ''}
      ${p.broken || p.fallen || p.swung || p.open ? `<button class="btn small" data-act="propDo" data-k="repair">↺ Set it back</button>` : ''}
      ${PROPS[p.k]?.alt ? `<button class="btn small" data-act="propDo" data-k="swap" title="The same piece, changed">⇄ ${esc(PROPS[PROPS[p.k].alt].n)}</button>` : ''}</div>`;
  }
  const state2 = [p.broken && 'broken', p.fallen && 'toppled', p.swung && 'swung aside', p.open && 'open', p.lock && 'locked'].filter(Boolean).join(' · ');
  el.innerHTML = `<div class="top"><span class="dot" style="color:#c9a246;background:#c9a246"></span><span class="nm">${esc(PROPS[p.k]?.n || p.k)}${state2 ? ` <span class="muted" style="font-size:13px">${esc(state2)}</span>` : ''}</span><button class="btn small" data-act="deselect">✕</button></div>
    ${o ? `<div class="stat">AC <b>${objAC(p)}</b> · HP <b>${objHp(p)}/${objMaxHp(p)}</b> · ${o.m}${who ? ` · <span class="muted">${esc(who.name)} acts</span>` : dm ? ' · <span class="muted">no hero beside it: your hand, no rolls</span>' : ''}</div>` : ''}
    ${p.found ? `<div class="look">Inside: ${esc(p.found)}</div>` : ''}${p.stash?.found ? `<div class="look">Hidden: ${esc(p.stash.text)}</div>` : ''}
    <div class="acts">${h}</div>`;
  el.classList.add('show');
}
function renderTrapCard(el){
  const tr = selectedTrap(); if (!tr){ ui.selTrap = null; el.classList.remove('show'); return; }
  const L = ui.selTrap.floor, f = state.floors[L], x = tr.i % f.W, y = (tr.i / f.W) | 0, k = TRAP_KINDS[tr.kind] || TRAP_KINDS.pit, dm = isDM();
  const me = tokById(ui.myToken), near = me && me.floor === L && cheb(me.x, me.y, x, y) <= 1;
  const hero = dm ? nearestHero(L, x, y) : me;
  let acts = '';
  if (dm){
    acts += `<select class="txt" style="width:auto" data-edit="trapKind">${Object.entries(TRAP_KINDS).map(([id, v]) => `<option value="${id}" ${tr.kind === id ? 'selected' : ''}>${v.icon} ${v.n}</option>`).join('')}</select>`;
    acts += `<button class="btn small ${tr.armed ? 'on' : ''}" data-act="trapToggle" data-k="armed">${tr.armed ? 'Armed' : 'Spent'}</button>`;
    acts += `<button class="btn small ${tr.found ? 'on' : ''}" data-act="trapToggle" data-k="found">${tr.found ? 'Found (players see it)' : 'Hidden'}</button>`;
    if (hero && tr.armed) acts += `<button class="btn small" data-act="trapDisarm">🛠 ${esc(hero.name)} disarms</button>`;
    if (tr.armed) acts += `<button class="btn small danger" data-act="trapFire">Set it off</button>`;
    acts += `<button class="btn small danger" data-act="trapDel">✕ Remove</button>`;
  } else if (tr.armed){
    acts += near ? `<button class="btn small primary" data-act="trapDisarm">🛠 Try to disarm (DC ${k.find})</button>` : `<span class="muted">Stand next to it to try disarming it.</span>`;
  }
  el.innerHTML = `<div class="top"><span class="dot" style="color:#d0393b;background:#d0393b"></span><span class="nm">${k.icon} ${esc(k.n)}${tr.armed ? '' : ' — spent'}</span><button class="btn small" data-act="deselect">✕</button></div>
    <div class="stat">${k.save !== 'none' ? `DC ${k.dc} ${k.save.toUpperCase()} save · ` : ''}${k.dice !== '0' ? `${esc(k.dice)} ${esc(k.type)}` : 'no damage'}${k.rad ? ` · ${k.rad * 5} ft. burst` : ''}${k.cond ? ` · ${k.cond}` : ''} · spot / disarm DC ${k.find}</div>
    ${dm ? `<div class="look">${esc(k.f)}</div>` : ''}
    <div class="acts">${acts}</div>`;
  el.classList.add('show');
}
/* The fight-setup window (⚔ Start a fight…): who's in it, ticked by engine/fight.js's guess (the party; foes in
   sight, close by or alerted), whether identical creatures share a roll, and who's surprised. */
export function openFightSetup(){
  const L = ui.floor, f = state.floors[L], cands = fightCandidates(state.tokens, L, f.W, seenNow[L]);
  if (!cands.length){ toast('No one on this floor.'); return; }
  ui.fight = { L, ids:new Set(cands.filter(c => c.in).map(c => c.t.id)), group:ui.fight?.group ?? true, surprise:'none' };
  renderFightSetup(); $('#fightModal').classList.remove('hidden');
}
export function renderFightSetup(){ const r = renderFightSetupRaw(); inkEl($('#fightBox')); return r; }
function renderFightSetupRaw(){
  const F = ui.fight; if (!F || !state) return;
  const f = state.floors[F.L], cands = fightCandidates(state.tokens, F.L, f.W, seenNow[F.L]);
  const real = !!state.campaign?.realDice;
  const row = c => { const t = c.t, col = t.kind === 'monster' ? '#c0303a' : t.color, on = F.ids.has(t.id);
    const die = real && t.kind !== 'monster' ? `<input class="txt num" type="number" min="1" max="20" placeholder="d20" title="The d20 they rolled for initiative (blank: the app rolls)" data-edit="fightD20" data-id="${t.id}" value="${F.d20?.[t.id] ?? ''}" onclick="event.stopPropagation()">` : '';
    return `<label class="fpick ${on ? '' : 'out'}"><input type="checkbox" data-edit="fightPick" data-id="${t.id}" ${on ? 'checked' : ''}><span class="dot" style="color:${col};background:${col}"></span><span class="nm">${esc(t.name)}</span><span class="why">${esc(c.why)}</span>${die}</label>`; };
  const party = cands.filter(c => c.t.kind !== 'monster'), foes = cands.filter(c => c.t.kind === 'monster');
  const n = cands.filter(c => F.ids.has(c.t.id)).length, sur = (k, l) => `<button class="btn small ${F.surprise === k ? 'on' : ''}" data-act="fightSurprise" data-k="${k}">${l}</button>`;
  $('#fightBox').innerHTML = `<h3>⚔ Start a fight</h3><div class="muted">On <b>${esc(f.name)}</b>. Ticked creatures roll initiative; the rest of the floor carries on (add them later with + Initiative on their card).</div>
    <h4>The party${real ? ' <span class="muted" style="font-weight:400">· type the d20 each rolled (blank: the app rolls)</span>' : ''}</h4>${party.map(row).join('') || '<div class="muted">No heroes on this floor.</div>'}
    <h4>Foes <span class="muted" style="font-weight:400">· <a class="lnk" data-act="fightAll" data-k="in">all</a> · <a class="lnk" data-act="fightAll" data-k="near">just the close ones</a></span></h4>${foes.map(row).join('') || '<div class="muted">No creatures on this floor.</div>'}
    <label class="fpick"><input type="checkbox" data-edit="fightGroup" ${F.group ? 'checked' : ''}><span>Identical creatures share one roll (they act together)</span></label>
    <h4>Surprise</h4><div class="row">${sur('none', 'Nobody')}${sur('party', 'The party is surprised')}${sur('foes', 'Their foes are surprised')}</div>
    <div class="muted">Surprised creatures roll initiative at disadvantage.</div>
    <div class="row" style="margin-top:10px"><button class="btn primary" data-act="fightGo" ${n ? '' : 'disabled'}>⚔ Roll initiative (${n})</button><button class="btn" data-act="fightCancel">Cancel</button></div>`;
}
/* Which slot to cast with, when there's a choice (higher slots: more dice — engine/spellcast.js). Straight on with
   the only option; otherwise a row of levels. cb(level or null for the lowest). */
// Read something from the DM's books (or any rules text): the whole of it, in the pick dialog.
export function readCard(x){ const r = readCardRaw(x); inkEl($('#pickBox')); return r; }
function readCardRaw(x){
  const paras = String(x.text || '').split(/\n{2,}/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const art = x.item ? findSVG([itemFind(x.item)], { w:520 }) : x.spell ? `<div class="sigil-head">${sigilSVG(x.spell, { w:150 })}</div>` : '';   // 💎 a magic item, painted on the table, glowing its rarity
  $('#pickBox').innerHTML = `${art ? `<div class="read-art">${art}</div>` : ''}<h3>${esc(x.n)}</h3><div class="muted">${esc([x.kind, x.sub].filter(Boolean).join(' · '))}</div><div class="readtext">${paras || '<p class="muted">No text came with it.</p>'}</div>
    <div class="row">${art && x.item && ui.role === 'dm' ? '<button class="btn" data-read="show" title="The table sees it: the TV and the players\' phones">💎 Show the table</button>' : ''}<button class="btn" data-read="close">Close</button></div>`;
  $('#pickModal').classList.remove('hidden');
  $('#pickBox').onclick = e => { const b = e.target.closest('[data-read]'); if (b){ $('#pickModal').classList.add('hidden'); $('#pickBox').onclick = null;
    if (b.dataset.read === 'show') showCard({ kind:'', title:`💎 ${x.n}`, sub:String(x.item.rarity || '').replace(/\s*\(.*$/, ''), find:[itemFind(x.item)] }); } };
}
export function pickSlot(t, lvl, name, cb){ const r = pickSlotRaw(t, lvl, name, cb); inkEl($('#pickBox')); return r; }
function pickSlotRaw(t, lvl, name, cb){
  const levels = lvl && t.sustain !== name ? slotLevels(t, lvl) : [];   // a sustained spell used again costs no slot
  if (levels.length <= 1){ cb(null); return; }
  $('#pickBox').innerHTML = `<h3>✨ ${esc(name)}</h3><div class="muted">Cast it with which slot? Higher slots make many spells stronger.</div>
    ${levels.map(l => `<button class="btn pickrow" data-slot="${l}"><span>Level ${l}${l === lvl ? ' <span class="muted">(its own level)</span>' : ''}</span><span class="muted">${(t.resources || []).filter(r => r.slot === l).map(r => `${left(t, r.id)} left`).join(' · ')}</span></button>`).join('')}
    <div class="row"><button class="btn" data-slot="cancel">Cancel</button></div>`;
  $('#pickModal').classList.remove('hidden');
  $('#pickBox').onclick = e => { const b = e.target.closest('[data-slot]'); if (!b) return; $('#pickModal').classList.add('hidden'); $('#pickBox').onclick = null;
    if (b.dataset.slot !== 'cancel') cb(+b.dataset.slot === lvl ? null : +b.dataset.slot); };
}
export function renderAll(){ document.body.classList.toggle('player', ui.role === 'player' && !ui.screen); renderTop(); renderTabs(); renderPanel(); renderInit(); renderSel(); renderDock(); renderRequests(); renderOutbox(); renderAskBar(); renderPrompts(); renderOA(); }
