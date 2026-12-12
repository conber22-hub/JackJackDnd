/* GAME NIGHT — the DM's side of playing in person (the Night tab). Drives the table screen on the TV
   (ui/screen.js): opens it, says what it shows (the map following the action, lights out, a read-aloud, a face
   and a name, a handout, a turn timer), and points its camera. Also: real dice — players roll their own d20s
   and the app takes the number (combat.doAttack's d20 option, the request queue, the die prompt). */
import { safetyMessage, safetyTally } from '../engine/safety-tools.js';
import { breakMessage } from '../engine/break-art.js';
import { nextTimeMessage } from '../engine/next-time.js';
import { journeyRoute } from '../engine/valley-print.js';
import { tonightMessage } from '../engine/tonight-art.js';
import { crierMessage } from '../engine/crier-print.js';
import { dinnerMessage } from '../engine/dinner-tv.js';
import { beaconMessage } from '../engine/beacon-art.js';
import { lakeMessage } from '../engine/lake-art.js';
import { yesterMessage } from '../engine/yester-art.js';
import { krezkMessage } from '../engine/krezk-art.js';
import { wineryMessage } from '../engine/winery-art.js';
import { dinnerCourses } from '../engine/bonds.js';
import { crierInputs } from './standees.js';
import { SESSIONS } from '../data/campaign.js';
import { BEST } from '../data/bestiary.js';
import { state, ui, tokById, log } from '../engine/state.js';
import { placeById } from '../engine/overland.js';
import { placeMood } from '../engine/place-mood.js';
import { $, esc } from '../util/core.js';
import { camera, controls } from '../render/scene.js';
import { toScreens, screens, sendToSeat, inviteLink, net } from '../net/table.js';
import { setStage, portrait, portraitOfObject } from '../render/forge/studio.js';
import { buildFigure, forgeLook } from '../render/minis.js';
import { toast, showCard } from '../ui/hud.js';
import { changed } from './session.js';
import { toPlayers } from './outbox.js';
import { HANDOUTS } from '../engine/handouts.js';
import { drawnPlan } from '../engine/plan-art.js';
import { THEMES } from '../data/themes.js';
import { moonNightMessage } from '../engine/moon-night.js';
import { companyMessage } from '../engine/company-art.js';
import { heroLook } from '../engine/look.js';
import { weatherFor } from '../engine/weather.js';

// What the screen is showing, so a screen that (re)connects shows the same.
const N = { mode:'map', follow:true, timer:0, over:null };
export const nightNow = () => [{ t:'scMode', mode:N.mode }, { t:'scFollow', on:N.follow }, { t:'timer', secs:N.timer }, ...(N.over ? [N.over] : [])];   // main.js hands this to net/table.js
export const nightState = () => N;

export function openScreenWindow(){
  // noopener: the screen gets its own process, so drawing the TV never slows the DM's window (it still hears
  // this one over the BroadcastChannel)
  window.open(location.pathname + '?screen', '_blank', 'noopener,popup=yes,width=1280,height=720');
  // (a tablet or phone opens it as a new tab, not a window: say how to get back)
  const touch = typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches;
  toast(touch ? 'The table screen opened in a new tab: it\'s for the TV, so it has no controls. Tap it and press ✕ Leave to come back here.'
    : 'Drag the new window onto the TV, then press ⛶ in its corner. (Nothing opened? Allow pop-ups for this page.) ✕ Leave closes it.');
}
export const screenLink = code => { const u = new URL(location.href.split('#')[0].split('?')[0]); u.searchParams.set('screen', code); return u.toString(); };

const over = m => { N.over = m.off ? null : m; toScreens(m); changed(); };
export function narrate(title, text){ if (!String(text || '').trim()) { toast('Nothing to read yet.'); return; } over({ t:'narrate', title, text }); }
// 🎬 a session's painted title card, full screen on the TV (the screen draws it from the session number)
export function showPoster(n){ over({ t:'poster', n }); }
export function showPlace(id){ over({ t:'poster', place:String(id), mood:placeMood(placeById(String(id)), state.campaign) }); }   // 🏞 a place in the valley, painted, on the TV
// 🗺 the party's own map of the floor the DM is looking at, inked on parchment, full screen on the TV (only what they saw)
export function showChart(){
  const f = state.floors[ui.floor], p = drawnPlan(f, state.explored[ui.floor], 8);
  if (!p){ toast('They have hardly seen this floor yet: nothing to draw.'); return; }
  const th = THEMES[f.theme] || {}, { cells, ...plan } = p;
  over({ t:'chart', plan:{ ...plan, c:[th.floor, th.wall, th.trim] } });
}
// 🌙 tonight's moon, full screen on the TV (engine/moon-night.js): the moon's face and name, and this moon's nights with
// the skies they had. Only the day, the Gaze and those skies go to the screen, never the valley's seed.
export function showMoon(){
  const V = state.campaign?.valley; if (!V?.day){ toast('The valley\'s clock has not started yet: no moon to show.'); return; }
  const g = Math.max(1, Math.min(10, Math.round(state.dread || 1)));
  over(moonNightMessage({ day:V.day, gaze:g, kindFor:d => weatherFor(d, { seed:String(V.seed || 'barovia'), gaze:g, hour:12 }).kind }));
}
// 👥 the company, full screen on the TV (engine/company-art.js): each hero's face in a gilt frame on the castle's wall
export function showCompany(){
  const m = companyMessage(state.tokens, { day:state.campaign?.valley?.day, gaze:state.dread || 1, lookOf:t => t.look || heroLook(state.characters?.[t.charId] || t) });
  if (!m.heroes.length){ toast('No heroes on the map yet: the frames would hang empty.'); return; }
  over(m);
}
// 🤚 the table's lines and veils on the TV (engine/safety-tools.js): the two lists only, no names, no counts
export function showSafety(){ over(safetyMessage(safetyTally(state.campaign?.safety))); }
// ☕ a short rest on the TV: one tall candle burning down, and the time to be back (engine/break-art.js)
export function showBreak(mins){ over(breakMessage(mins, state.dread || 1)); log(`☕ A ${mins}-minute break.`, true); }
// 🎬 "Next time…": the session after this one, its title card and its hook, and when the table meets again (engine/next-time.js)
export function showNextTime(cur, when = ''){
  const m = nextTimeMessage(SESSIONS, cur, when, state.dread || 1);
  if (!m){ toast('This is the last session in the book.'); return; }
  over(m);
}
// 🧭 the road so far: the party's way across the valley, day by day, in red ink on the players' map (engine/valley-print.js)
export function showRoad(){
  const V = state.campaign?.valley, route = journeyRoute(V?.days, V?.visited);
  if (route.length < 2){ toast('The party has only been one place so far: no road to draw yet.'); return; }
  over({ t:'road', visited:[...(V.visited || [])], at:V.at, route, day:V.day || 1 });
}
// 🎬 the opening of a night: tonight's title card across the TV, the day and moon, the company's faces along the bottom (engine/tonight-art.js)
export function showTonight(n){
  over(tonightMessage(Number.isInteger(+n) ? +n : state.campaign?.session ?? 0, state.tokens, { day:state.campaign?.valley?.day, gaze:state.dread || 1, lookOf:t => t.look || heroLook(state.characters?.[t.charId] || t) }));
}
// 📰 "Extra!": this week's Valley Crier spins in on the TV (engine/crier-print.js), the same words as the printed page.
export function showCrier(){
  const i = crierInputs();
  over(crierMessage({ ...i, place:i.place?.id || '', town:i.place?.name || '', rumours:i.rumours.slice(0, 3) }));
}
// 🍷 the Count's table on the TV (session 11): every place laid, and the covers lifted one at a time (engine/dinner-tv.js).
// name: the hero whose cover comes up now; none sets the table afresh, every cover down.
export function showDinner(name = ''){
  const heroes = state.tokens.filter(t => t.kind === 'pc').map(t => t.name);
  if (!heroes.length){ toast('Put the heroes on the table first: each one gets a place.'); return; }
  ui.dinnerLifted = name ? [...new Set([...(ui.dinnerLifted || []), name])] : [];
  over(dinnerMessage({ heroes, courses:dinnerCourses(heroes, state.campaign?.bonds || {}), lifted:ui.dinnerLifted, reveal:name, gaze:state.dread || 1 }));
  if (name) log(`🍷 ${name}'s cover is lifted.`, true);
}
// 🔥 Argynvostholt's beacon on the TV (session 16): dark on its ridge, burning, or seen from the lake (engine/beacon-art.js)
export function showBeacon(view = 'dark'){ over(beaconMessage(view, state.dread || 1)); if (view === 'lit') log('🔥 The beacon of Argynvostholt is lit.', true); }
// 🌊 Lake Zarovich on the TV (sessions 18 and 19): still, breathing in, or turning over (engine/lake-art.js)
export function showLake(view = 'still'){ over(lakeMessage(view, state.dread || 1)); if (view === 'turns') log('🌊 The water of Lake Zarovich turns over.', true); }
// 🌳 Yester Hill on the TV (session 17): green and breathing, the heart opened, or gone grey (engine/yester-art.js)
export function showYester(view = 'bloom'){ over(yesterMessage(view, state.dread || 1)); if (view === 'grey') log('🌳 Yester Hill goes grey.', true); }
// ⛪ Krezk on the TV (session 13): the gate, the pool, the abbey above (engine/krezk-art.js)
export function showKrezk(view = 'gate'){ over(krezkMessage(view, state.dread || 1)); }
// 🍇 The Wizard of Wines on the TV (session 12): the vines in the rain, the singing vats, the vintage saved (engine/winery-art.js)
export function showWinery(view = 'vines'){ over(wineryMessage(view, state.dread || 1)); }
export function clearScreen(){ over({ t:'narrate', off:true }); }
// The join card: the table's code and the invite as a QR, big on the TV, for players to scan as they sit down.
export function showJoin(){ if (!net.code){ toast('Open the table first (Table tab).'); return; } over({ t:'joinCard', code:net.code, url:inviteLink() }); }
export function toggleQr(){ N.qr = !N.qr; changed(); }
export function setMode(mode){ N.mode = mode; if (mode !== 'dark') N.over = null; toScreens({ t:'scMode', mode }); changed(); }
export function setFollow(on){ N.follow = on; toScreens({ t:'scFollow', on }); changed(); }
export function setTimer(secs){ N.timer = secs; toScreens({ t:'timer', secs }); changed(); }
// Send the DM's own camera to the screen (it holds there for a while, then goes back to following).
export function sendLook(){ toScreens({ t:'look', floor:ui.floor, target:controls.target.toArray(), pos:camera.position.toArray() }); toast('The screen looks where you are looking.'); }

// A face for anyone: their art, else their forged portrait, else a portrait of their mini as it stands on the map.
export function faceOf(t){
  let img = state.art?.[t.id] || state.art?.[t.bid] || null;
  const fl = !img && (t.look || forgeLook(t));   // a forged figure: head and shoulders
  if (fl){ try { setStage([fl]); img = portrait({ size:512 }); } catch { img = null; } }
  if (!img){ try { const g = buildFigure({ ...t, dead:false }); g.children.slice(0, 2).forEach(o => g.remove(o)); img = portraitOfObject(g); } catch { img = null; } }   // without its base ring
  return img;
}
// Introduce someone: their face, their name, and a line.
export function introduce(id, line = ''){
  const t = tokById(id); if (!t) return;
  const b = t.kind === 'monster' && !state.art?.[t.id] && !state.art?.[t.bid] && BEST[t.bid];
  if (b) return revealCreature({ ...b, name:t.name }, line);   // 👹 a creature with no art of its own: its painted plate
  introduceAs(t, line);
}
// Introduce a figure that needn't be on the map (one of the Count's court): its face, its name, a line.
// 🎭 a face of the campaign steps in: its painted portrait big on the TV (each screen draws it from the id), and a card on the players' phones
export function introduceFace(id, name, line = ''){
  over({ t:'intro', name, line:String(line || '').trim(), face:id });
  const c = { kind:'', title:name, flair:String(line || ''), face:id };
  showCard(c, false);                       // the DM's own screen
  toPlayers({ t:'card', c }, 'dm');          // the DM pressed it for the table: it goes at once (the TV has its own, bigger)
}
/* 👹 a horror revealed: its painted plate big on the TV and as a card on the players' phones. Only the few fields
   the plate is drawn from travel (no challenge rating: that is the DM's), so the DM's own and imported creatures work too. */
// 👑 one of the Count's court steps in: their painted portrait (engine/court-portrait.js) big on the TV, and a card on the phones
export function introduceCourt(nem, name, line = ''){
  over({ t:'intro', name, line:String(line || '').trim(), nem });
  const c = { kind:'seep', title:name, flair:String(line || ''), nem };
  showCard(c, false);
  toPlayers({ t:'card', c }, 'dm');
}
export const plateOf = b => b && { id:b.id, name:b.name, shape:b.shape, color:b.color, eye:b.eye, fam:b.fam, size:b.size };
export function revealCreature(b, line = ''){
  const cr = plateOf(b); if (!cr) return;
  line = String(line || '').trim();
  over({ t:'creature', cr, line });
  const c = { kind:'', title:b.name, flair:line, creature:cr };
  showCard(c, false);
  toPlayers({ t:'card', c }, 'dm');
}
export function introduceAs(t, line = ''){ over({ t:'intro', name:t.name, line:String(line || '').trim(), img:faceOf(t) }); }

/* A note for one player's eyes (passed across the table): it buzzes their phone and waits there to be read.
   strahd: it's his voice, not the DM's. tell: the TV shows that a note was passed (not what it says). */
export function passNote(id, text, { strahd = false, tell = false } = {}){
  const t = tokById(id), msg = String(text || '').trim(); if (!t || !msg){ toast('Pick a hero and write the note.'); return; }
  if (!Object.values(state.seats || {}).includes(id)){ toast(`${t.name} has no phone at this table — you'll have to whisper it.`); return; }
  sendToSeat(id, { t:'note', text:msg.slice(0, 1200), strahd:!!strahd });
  if (tell) toScreens({ t:'notePassed', name:t.name, strahd:!!strahd });
  log(`🤫 A note to ${t.name}: ${msg}`, true);
  toast(`Note passed to ${t.name}.`);
}

/* Previously on…: the evening's story so far, from the public log (finds, fights won, places reached, what fell),
   for the DM to trim and put on the TV at the start of the next session. */
const STORY = /finds|reaches|sets out|arrives|fight is won|is destroyed|is taken by|falls through|joins the party|enters the story|Strahd's Gaze \d|Whim d\d+ =|smashes|topples|swings the|secret door|make camp|disarms|unlocks|forces open|searches the|opens the|CRITICAL|holds back|gets back up|seeded/i;
export function recapText(max = 12){
  const lines = (state.log || []).filter(l => !l.dm && STORY.test(l.m)).map(l => l.m.replace(/^[^\p{L}\p{N}]+/u, '').trim());
  const seen = new Set(), out = [];
  for (const m of lines.reverse()){ if (seen.has(m)) continue; seen.add(m); out.unshift(m); if (out.length >= max) break; }
  return out.join('\n');
}
// A picture for the table: scaled down to travel light. → a promise
export function showHandout(file, title = ''){
  return new Promise(res => {
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1600 / Math.max(im.width, im.height)), cv = document.createElement('canvas');
        cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        const h = { title:title || file.name.replace(/\.[^.]+$/, ''), img:cv.toDataURL('image/jpeg', .86) };
        (ui.handouts ||= []).unshift(h); ui.handouts = ui.handouts.slice(0, 8);
        over({ t:'handout', ...h }); res(h);
      };
      im.src = r.result;
    };
    r.readAsDataURL(file);
  });
}
// 📜 A handout drawn in code (engine/handouts.js): made into a picture here, then sent like a photo handout, to the
// TV and the players' phones (held in the outbox if the DM holds world cards).
export function sendArtHandout(id){
  const H = HANDOUTS.find(h => h.id === id); if (!H) return;
  const im = new Image();
  im.onload = () => {
    const k = Math.min(1, 1600 / Math.max(im.width, im.height)), cv = document.createElement('canvas');
    cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
    const h = { title:H.title, img:cv.toDataURL('image/jpeg', .88) };
    (ui.handouts ||= []).unshift(h); ui.handouts = ui.handouts.slice(0, 8);
    toPlayers({ t:'handout', ...h, text:`📜 Handout: ${H.title}` }, 'world');
    log(`📜 Handout sent to the table: ${H.title}.`, true); toast(`📜 ${H.title}: on the TV and the players' phones.`);
  };
  im.onerror = () => toast('That handout could not be drawn on this device.');
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(H.draw());
}
export const reshowHandout = i => { const h = ui.handouts?.[i]; if (h) over({ t:'handout', ...h }); };
// The room the party's leader is standing in, for "read this room".
export function partyRoom(){
  const lead = state.tokens.find(t => t.kind === 'pc' && !t.dead && !t.flags?.gone); if (!lead) return null;
  const f = state.floors[lead.floor]; return (f.rooms || []).find(r => lead.x >= r.x && lead.x < r.x + r.w && lead.y >= r.y && lead.y < r.y + r.h) || null;
}
// Who's here to introduce: NPCs and creatures on this floor the party can see (named ones first).
export const introducible = () => state.tokens.filter(t => t.floor === ui.floor && !t.flags?.gone && t.kind !== 'pc').sort((a, b) => (a.kind === 'npc' ? 0 : 1) - (b.kind === 'npc' ? 0 : 1) || a.name.localeCompare(b.name));
export const screenCount = () => screens().length;

/* Real dice: a d20 typed in by the DM (or sent by a player) instead of rolled. The prompt: twenty big buttons
   and "roll it for them". cb(n) with n = 1–20, or null to roll. */
export function askD20(title, cb){
  const box = $('#dieBox'); if (!box){ cb(null); return; }
  box.innerHTML = `<h3>🎲 ${esc(title)}</h3><div class="muted">What did they roll on the d20? (After advantage or disadvantage: the die they kept.)</div>
    <div class="d20grid">${Array.from({ length:20 }, (_, i) => `<button class="btn ${i === 19 ? 'primary' : i === 0 ? 'danger' : ''}" data-die="${i + 1}">${i + 1}</button>`).join('')}</div>
    <div class="row"><button class="btn" data-die="roll">🎲 Roll it for them</button><button class="btn" data-die="cancel">Cancel</button></div>`;
  $('#dieModal').classList.remove('hidden');
  box.onclick = e => { const b = e.target.closest('[data-die]'); if (!b) return; $('#dieModal').classList.add('hidden'); box.onclick = null;
    if (b.dataset.die === 'cancel') return; cb(b.dataset.die === 'roll' ? null : +b.dataset.die); };
}
export const realDice = () => !!state?.campaign?.realDice;
