/* THE TABLE SCREEN — the view for the TV at an in-person game. It's a player's view (fog, no secrets) with the
   app's controls taken away and the table's things put on instead: whose turn it is across the top with the
   heroes' portraits, the party along the bottom, a camera that follows the action (or goes where the DM sends
   it), and full-screen moments the DM sends from the Night tab: read-aloud text, a face and a name, a handout,
   lights out. Opened with ?screen (a window on the DM's computer) or ?screen=CODE (another device). */
import * as THREE from 'three';
import { state, ui, tokById, dreadLevel } from '../engine/state.js';
import { seenNow } from '../engine/grid.js';
import { $, esc, clamp } from '../util/core.js';
import { controls, camTo, viewOffset, wx, wz, floorY } from '../render/scene.js';
import { goFloor } from '../game/actions.js';
import { currentTurn } from '../game/rules.js';
import { qrSvg, scannable } from '../util/qr.js';
import { keepAwake } from '../util/wake.js';
import { posterForNumber, placePoster, coverSVG } from '../engine/poster.js';
import { placeById } from '../engine/overland.js';
import { portraitSVG } from '../engine/portrait.js';
import { heroBadgeSVG } from '../engine/hero-portrait.js';
import { courtPortraitSVG } from '../engine/court-portrait.js';
import { checkEmblemSVG } from '../engine/check-emblem.js';
import { creatureSVG, creatureBadgeSVG } from '../engine/creature-art.js';
import { gazeBadgeSVG } from '../engine/gaze-eye.js';
import { condSeals } from '../engine/cond-seals.js';
import { skySVG } from '../engine/sky-art.js';
import { moonPhase } from '../engine/valley-calendar.js';
import { narrFrameSVG } from '../engine/narr-art.js';
import { planSVG } from '../engine/plan-art.js';
import { moonNightSVG } from '../engine/moon-night.js';
import { companySVG } from '../engine/company-art.js';
import { safetySVG } from '../engine/safety-tools.js';
import { breakSVG } from '../engine/break-art.js';
import { nextTimeSVG } from '../engine/next-time.js';
import { tonightSVG } from '../engine/tonight-art.js';
import { crierTVSVG } from '../engine/crier-print.js';
import { dinnerSVG } from '../engine/dinner-tv.js';
import { beaconSVG } from '../engine/beacon-art.js';
import { lakeSVG } from '../engine/lake-art.js';
import { yesterSVG } from '../engine/yester-art.js';
import { krezkSVG } from '../engine/krezk-art.js';
import { winerySVG } from '../engine/winery-art.js';
import { valleyPosterSVG, roadSub } from '../engine/valley-print.js';
import { noteSVG } from '../engine/note-art.js';
import { darkSVG } from '../engine/dark-art.js';
import { BEST } from '../data/bestiary.js';
import { SESSIONS } from '../data/campaign.js';

const S = { follow:true, holdUntil:0, lastKey:'', timer:0, turnKey:'', turnAt:0, dark:false };

export function bootScreenUI(){
  ui.screen = true; ui.role = 'player'; ui.panelOpen = false; ui.view = 'tilt';
  document.body.classList.add('screen');
  $('#screenHud').classList.remove('hidden');
  keepAwake(true);   // a TV that dims mid-session is no use
  setInterval(tick, 250);
  // its buttons (⛶ full screen, 🔊 sound, ✕ leave): shown clearly at first and whenever the screen is touched or the
  // mouse moves, then faded so the TV stays clean
  const btns = $('.sc-btns'); let hideAt = 0;
  const show = (ms = 5000) => { btns?.classList.add('show'); hideAt = Date.now() + ms; };
  show(9000);
  setInterval(() => { if (hideAt && Date.now() > hideAt){ btns?.classList.remove('show'); hideAt = 0; } }, 500);
  for (const ev of ['pointerdown', 'mousemove', 'keydown']) addEventListener(ev, () => show(), { passive:true });
}
// Leave the table screen: close the window if this page opened it, otherwise back to the app's start (Continue is there).
export function leaveScreen(){
  try { window.close(); } catch {}
  setTimeout(() => { location.href = location.pathname; }, 150);   // (still here: the window wasn't ours to close)
}
const visible = t => { const W = state.floors[t.floor]?.W, s = t.size || 1; if (!W) return false; for (let dy = 0; dy < s; dy++) for (let dx = 0; dx < s; dx++) if (seenNow[t.floor]?.has((t.y + dy) * W + t.x + dx)) return true; return false; };
// the valley's sky, painted, beside the weather line (what the TV was sent: the weather's kind and wind, the valley's hour)
const skyNowSVG = () => { const wx = state.campaign?.wx || state.wx; if (!wx?.kind) return '';
  const day = state.campaign?.valley?.day ?? state.valley?.day;   // (the moon's face that night, from the valley's calendar)
  return `<span class="sc-sky">${skySVG({ ...wx, hour:state.campaign?.valley?.hour ?? state.valley?.hour ?? 12, gaze:state.dread, moon:day ? moonPhase(day) : null }, { w:64 })}</span>`; };
const face = (t, big) => {
  const img = state.art?.[t.id] || state.art?.[t.bid];
  const col = t.kind === 'monster' ? '#c0303a' : t.color || '#e9a54a';
  const b = !img && t.kind === 'monster' && BEST[t.bid];   // 👹 a creature with no art of its own: its painted badge
  if (b) return `<span class="sc-face cr${big ? ' big' : ''}">${creatureBadgeSVG(b)}</span>`;
  if (!img && t.kind !== 'monster' && t.look) return `<span class="sc-face cr${big ? ' big' : ''}">${heroBadgeSVG(t.look, { name:t.name, id:t.id })}</span>`;   // a hero with no picture: their painted cameo
  return img ? `<img class="sc-face${big ? ' big' : ''}" src="${img}" alt="">` : `<span class="sc-face${big ? ' big' : ''}" style="background:${col}">${esc((t.name || '?')[0])}</span>`;
};
const hp = t => `<i class="sc-hp"><b style="width:${Math.round(100 * clamp(t.hp / (t.maxHp || 1), 0, 1))}%"></b></i>`;

// Who goes after the one acting now (skipping the dead and the gone). → an index into the order, or -1
export function upNext(){
  const c = state.combat, n = c.order.length;
  for (let k = 1; k < n; k++){ const i = (c.idx + k) % n, t = tokById(c.order[i]); if (t && !t.flags?.gone && (!t.dead || t.flags?.rising)) return i; }
  return -1;
}
// The top (whose turn, in order) and the bottom (the party): redrawn with every state.
export function renderScreen(){
  if (!ui.screen || !state) return;
  const c = state.combat, f = state.floors[ui.floor], D = dreadLevel();
  $('#scTitle').innerHTML = `${esc(f?.name || '')}${state.weather ? ` <span>· ${skyNowSVG()}${esc(state.weather)}</span>` : ''}<span class="sc-gaze" title="Strahd's Gaze"><span class="gz-badge">${gazeBadgeSVG(state.dread, { h:30 })}</span> ${state.dread} <i>${esc(D.n)}</i></span>`;
  if (c.active){
    const nextIdx = upNext();
    $('#scRibbon').innerHTML = `<span class="sc-round">Round ${c.round}</span>` + c.order.map((id, i) => {
      const t = tokById(id); if (!t || t.flags?.gone) return '';
      const hidden = t.kind === 'monster' && !visible(t);
      return `<span class="sc-ini ${i === c.idx ? 'cur' : ''} ${i === nextIdx ? 'next' : ''} ${t.dead ? 'dead' : ''}">${hidden ? '<span class="sc-face" style="background:#333">?</span>' : face(t)}<span class="nm">${hidden ? 'Something' : esc(t.name)}</span>${hidden ? '' : `<span class="cd">${condSeals(t, { size:20 })}</span>`}</span>`;
    }).join('');
  } else $('#scRibbon').innerHTML = '';
  const party = state.tokens.filter(t => t.kind !== 'monster' && !t.flags?.gone);
  $('#scParty').innerHTML = party.map(t => `<span class="sc-hero ${t.dead ? 'dead' : ''} ${c.active && currentTurn()?.id === t.id ? 'cur' : ''}">${face(t, true)}<span class="nm">${esc(t.name)}${t.dead ? ' ✝' : ''}</span>${hp(t)}<span class="cd">${condSeals(t, { size:28 })}</span></span>`).join('');
}

// Keep the action in frame: the creature whose turn it is (if the party can see it), else the party.
export function frameAction(force = false){
  if (!ui.screen || !state || !S.follow || performance.now() < S.holdUntil) return;
  const c = state.combat, cur = c.active ? currentTurn() : null;
  const party = state.tokens.filter(t => t.kind !== 'monster' && !t.dead && !t.flags?.gone);
  let L, x, y;
  if (cur && !cur.dead && (cur.kind !== 'monster' || visible(cur))) ({ floor:L, x, y } = cur);
  else if (party.length){
    const floors = {}; for (const t of party) floors[t.floor] = (floors[t.floor] || 0) + 1;
    L = +Object.entries(floors).sort((a, b) => b[1] - a[1])[0][0];
    const here = party.filter(t => t.floor === L); x = here.reduce((s, t) => s + t.x, 0) / here.length; y = here.reduce((s, t) => s + t.y, 0) / here.length;
  } else return;
  const key = `${L}:${Math.round(x / 3)}:${Math.round(y / 3)}:${cur?.id || ''}`;
  if (key === S.lastKey && !force) return;
  S.lastKey = key;
  if (L !== ui.floor) goFloor(L, false);
  camTo(new THREE.Vector3(wx(Math.round(x)), floorY(L), wz(Math.round(y))), viewOffset().multiplyScalar(.68), 1.1);   // north-up and closer than the DM's view (it's across the room)
}
export function afterScreenState(){
  renderScreen(); frameAction();
  const c = state.combat, key = c.active ? `${c.round}:${c.idx}` : '';
  if (key !== S.turnKey){ S.turnKey = key; S.turnAt = performance.now(); }
  controls.autoRotate = false;   // north stays up, as the phones' move pad says
}

// The turn timer: a ring that empties over a hero's turn (cosmetic: nobody is stopped when it runs out).
const breakNow = () => { const b = S.brk; return breakSVG({ left:Math.max(0, (b.until - Date.now()) / 1000), secs:b.secs, gaze:b.gaze, at:new Date(b.until).toLocaleTimeString([], { hour:'numeric', minute:'2-digit' }) }, { w:1600 }); };
function tick(){
  // ☕ the break's candle, drawn again every few seconds while it is on screen (and once more when it goes out)
  if (S.brk){ const el = document.getElementById('scBreak'); if (!el) S.brk = null; else if (Date.now() - S.brk.drawn > 5000){ el.innerHTML = breakNow(); S.brk.drawn = Date.now(); if (Date.now() > S.brk.until + 6000) S.brk = null; } }
  const el = $('#scTimer'), cur = state?.combat.active && currentTurn();
  if (!S.timer || !cur || cur.kind === 'monster'){ el.classList.add('hidden'); return; }
  const left = Math.max(0, S.timer - (performance.now() - S.turnAt) / 1000);
  el.classList.remove('hidden'); el.classList.toggle('out', left <= 0);
  el.style.setProperty('--k', String(left / S.timer));
  el.querySelector('b').textContent = left > 0 ? Math.ceil(left) : '⌛';
}

/* The dice moment: an attack's d20 tumbles across the TV and lands — gold on a 20, blood on a 1 — then the card.
   c: the card ({ die:{ n, crit, hit } }); show: shows the card. */
export function screenDie(c, show){
  const el = $('#scDie'), n = c.die.n; if (!el || !n){ show(); return; }
  el.className = 'sc-die spin'; el.querySelector('b').textContent = '';
  const flick = setInterval(() => { el.querySelector('b').textContent = 1 + Math.floor(Math.random() * 20); }, 70);
  setTimeout(() => {
    clearInterval(flick); el.querySelector('b').textContent = n;
    el.className = `sc-die land ${n === 20 || c.die.crit ? 'n20' : n === 1 ? 'n1' : c.die.hit ? 'hit' : 'miss'}`;
    setTimeout(() => { el.classList.add('aside'); show(); }, 650); setTimeout(() => { el.className = 'sc-die hidden'; }, 4200);   // it steps aside for the card
  }, 950);
}

// What the DM sends from the Night tab. → true if it was one of these
export function screenMsg(m){
  const over = $('#scOver');
  const show = html => { over.innerHTML = html; over.classList.remove('hidden'); over.classList.remove('fade'); void over.offsetWidth; over.classList.add('in'); };
  switch (m.t){
    case 'narrate':
      if (m.off){ over.classList.add('hidden'); return true; }
      show(`<div class="sc-frame">${narrFrameSVG({ gaze:state?.dread || 1, seed:String(m.text || '').length })}</div><div class="sc-narr">${m.title ? `<h2>${esc(m.title)}</h2>` : ''}<p class="type">${esc(m.text || '').replace(/\n/g, '<br>')}</p></div>`);
      return true;
    case 'intro':
      show(`<div class="sc-frame">${narrFrameSVG({ gaze:state?.dread || 1, seed:String(m.name || '').length + 3 })}</div><div class="sc-intro">${m.face ? `<div class="sc-face">${portraitSVG(String(m.face), { w:520 })}</div>` : m.nem ? `<div class="sc-face">${courtPortraitSVG(m.nem, { w:520 })}</div>` : m.img ? `<img src="${m.img}" alt="">` : ''}<div><h2>${esc(m.name || '')}</h2>${m.line ? `<p>${esc(m.line)}</p>` : ''}</div></div>`);
      return true;
    case 'creature':   // 👹 a horror revealed: its painted plate, drawn here from the few fields sent
      if (!m.cr){ over.classList.add('hidden'); return true; }
      show(`<div class="sc-creature">${creatureSVG(m.cr, { w:1440 })}${m.line ? `<p>${esc(m.line)}</p>` : ''}</div>`);
      return true;
    case 'poster': {   // 🎬 a session's title card (drawn here from its number)
      const svg = Number.isInteger(m.n) ? posterForNumber(SESSIONS, m.n, { w:1920, h:1080 }) : m.place ? placePoster(placeById(m.place), { w:1920, h:1080, mood:String(m.mood || '') }) : '';
      if (!svg){ over.classList.add('hidden'); return true; }
      show(`<div class="sc-poster">${svg}</div>`);
      return true; }
    case 'break': {   // ☕ a short rest: the candle burns down as the minutes go; counted from this screen's own clock (game/night.js showBreak)
      S.brk = { until:Date.now() + (+m.secs || 600) * 1000, secs:+m.secs || 600, gaze:+m.gaze || 1, drawn:0 };
      show(`<div class="sc-chart" id="scBreak">${breakNow()}</div>`); S.brk.drawn = Date.now();
      return true;
    }
    case 'nextTime': {   // 🎬 the next session's title card and its hook, at the end of a night (game/night.js showNextTime)
      const s = SESSIONS.find(x => x.n === +m.n); if (!s){ over.classList.add('hidden'); return true; }
      show(`<div class="sc-chart">${nextTimeSVG(s, m, { w:1600 })}</div>`);
      return true;
    }
    case 'road': {   // 🧭 the party's road so far, on their own map (game/night.js showRoad): only places they have been
      const svg = valleyPosterSVG({ visited:Array.isArray(m.visited) ? m.visited.map(String) : [], at:String(m.at || ''), player:true, route:Array.isArray(m.route) ? m.route.map(e => ({ day:Number.isInteger(e?.day) ? e.day : null, id:String(e?.id || '') })) : [], title:'The road so far', sub:roadSub({ day:m.day }) });
      show(`<div class="sc-chart">${svg.replace(/width="1000" height="640"/, 'width="1600" height="1024"')}</div>`);
      return true;
    }
    case 'tonight': {   // 🎬 the night begins: its title card, the day, the company (game/night.js showTonight)
      const s = SESSIONS.find(x => x.n === +m.n); if (!s){ over.classList.add('hidden'); return true; }
      show(`<div class="sc-chart">${tonightSVG(s, m, { w:1600 })}</div>`);
      return true;
    }
    case 'winery':  // 🍇 the vineyard, the vats, the saved vintage (game/night.js showWinery)
      show(`<div class="sc-chart">${winerySVG(m, { w:1600 })}</div>`);
      break;
    case 'krezk':   // ⛪ Krezk's gate, its pool, its abbey (game/night.js showKrezk)
      show(`<div class="sc-chart">${krezkSVG(m, { w:1600 })}</div>`);
      return true;
    case 'yester':   // 🌳 Yester Hill, green, its heart opened, or grey (game/night.js showYester)
      show(`<div class="sc-chart">${yesterSVG(m, { w:1600 })}</div>`);
      return true;
    case 'lake':   // 🌊 Lake Zarovich, still, breathing in, or turning over (game/night.js showLake)
      show(`<div class="sc-chart">${lakeSVG(m, { w:1600 })}</div>`);
      return true;
    case 'beacon':   // 🔥 Argynvostholt's beacon, dark, burning, or seen from the lake (game/night.js showBeacon)
      show(`<div class="sc-chart">${beaconSVG(m, { w:1600 })}</div>`);
      return true;
    case 'dinner':   // 🍷 the Count's table, covers lifted one by one (game/night.js showDinner)
      show(`<div class="sc-chart">${dinnerSVG(m, { w:1600 })}</div>`);
      return true;
    case 'crier':   // 📰 "Extra!": this week's Crier spins in out of the dark (game/night.js showCrier)
      show(`<div class="sc-chart sc-crier">${crierTVSVG(m, m.place ? placeById(String(m.place)) : null, { w:1600 })}</div>`);
      return true;
    case 'safety':   // 🤚 the table's lines struck through and veils behind a drape (game/night.js showSafety)
      show(`<div class="sc-chart">${safetySVG(m, { w:1600 })}</div>`);
      return true;
    case 'company':   // 👥 the heroes' faces in gilt frames on the castle's wall (game/night.js showCompany)
      show(`<div class="sc-chart sc-company">${companySVG(m, { w:1600 })}</div>`);
      return true;
    case 'moon':   // 🌙 tonight's moon and this moon's nights (game/night.js showMoon)
      show(`<div class="sc-chart sc-moon">${moonNightSVG(m, { w:1600 })}</div>`);
      return true;
    case 'chart':   // 🗺 the party's map of a floor, as they drew it
      if (!m.plan || typeof m.plan !== 'object'){ over.classList.add('hidden'); return true; }
      show(`<div class="sc-chart">${planSVG(m.plan, { w:1600 })}</div>`);
      return true;
    case 'joinCard':   // players sitting down: scan to join (or type the code)
      show(`<div class="sc-cover">${coverSVG({ w:1600, h:900 })}</div><div class="sc-join">${scannable(m.url) ? `<div class="qr">${qrSvg(m.url)}</div>` : ''}<div><h2>Join the table</h2><p>${scannable(m.url) ? 'Point your phone\'s camera here' : 'Open Dread Delve on your phone'}, choose <i>Accept the invitation</i>, and the code is</p><div class="code">${esc(m.code || '')}</div></div></div>`);
      return true;
    case 'handout':
      show(`<div class="sc-frame">${narrFrameSVG({ gaze:state?.dread || 1, seed:7 })}</div><div class="sc-hand">${m.title ? `<h2>${esc(m.title)}</h2>` : ''}<img src="${m.img}" alt=""></div>`);
      return true;
    case 'scMode':
      S.dark = m.mode === 'dark';
      $('#scDark').classList.toggle('hidden', !S.dark);
      if (S.dark) $('#scDark').innerHTML = `<div class="dk">${darkSVG({ gaze:state?.dread || 1, seed:Date.now() % 97 })}</div>`;   // 🕯 one candle, and eyes in the dark
      if (m.mode !== 'dark') over.classList.add('hidden');
      afterScreenState(); return true;
    case 'scFollow': S.follow = !!m.on; if (S.follow) frameAction(true); afterScreenState(); return true;
    case 'timer': S.timer = +m.secs || 0; S.turnAt = performance.now(); return true;
    // ask the table (game/asks.js): who's still rolling, then everyone's result at once
    case 'askState': {
      const el = $('#scAsk'); el.classList.remove('hidden');
      el.innerHTML = `${m.check ? `<span class="ask-emblem small">${checkEmblemSVG(m.check, { w:64 })}</span>` : ''}<b>🎲 ${esc(m.label)}</b>${m.dc != null ? ` <span>DC ${m.dc}</span>` : ''}<div>${m.who.map(w => `<span class="${w.done ? 'done' : ''}">${esc(w.name)}${w.done ? ' ✓' : ' …'}</span>`).join('')}</div>`;
      return true;
    }
    case 'askClear': $('#scAsk').classList.add('hidden'); return true;
    case 'notePassed': {   // a note changes hands: the table sees that, not what it says
      const el = $('#scAsk'); el.classList.remove('hidden');
      el.innerHTML = `<span class="ask-emblem small">${noteSVG({ strahd:!!m.strahd }, { w:72 })}</span>` + (m.strahd ? `<b style="color:#e46a6a">👁 Someone hears a voice</b><div><span>${esc(m.name)} looks up, very still.</span></div>` : `<b>✉ A note passes to ${esc(m.name)}</b><div><span>for their eyes only</span></div>`);
      clearTimeout(S.noteT); S.noteT = setTimeout(() => el.classList.add('hidden'), 6000);
      return true;
    }
    case 'askReveal': {
      $('#scAsk').classList.add('hidden');
      const rows = m.rows.map((r, i) => { const t = tokById(r.id) || { name:r.name };
        return `<div class="sc-roll ${r.ok === true ? 'ok' : r.ok === false ? 'no' : ''} ${r.d20 === 20 ? 'n20' : r.d20 === 1 ? 'n1' : ''}" style="animation-delay:${.35 + i * .45}s">${face(t, true)}<b>${r.total}</b><span>🎲 ${r.d20} ${r.bonus >= 0 ? '+' : '−'} ${Math.abs(r.bonus)}</span><i>${esc(r.name)}${r.ok === true ? ' ✓' : r.ok === false ? ' ✗' : ''}</i></div>`; }).join('');
      show(`<div class="sc-frame">${narrFrameSVG({ gaze:state?.dread || 1, seed:m.rows.length })}</div><div class="sc-reveal">${m.check ? `<div class="ask-emblem big">${checkEmblemSVG(m.check, { w:170, ok:m.group ?? (m.rows.length === 1 ? m.rows[0].ok : null) })}</div>` : ''}<h2>${esc(m.label)}${m.dc != null ? ` <span>DC ${m.dc}</span>` : ''}</h2><div class="sc-rolls">${rows}</div>${m.group == null ? '' : `<h3 style="animation-delay:${.6 + m.rows.length * .45}s">${m.group ? 'They make it — together.' : 'Not enough of them.'}</h3>`}</div>`);
      clearTimeout(S.revealT); S.revealT = setTimeout(() => over.classList.add('hidden'), 14000);
      return true;
    }
    case 'look':
      if (!state) return true;
      S.holdUntil = performance.now() + 25000;
      if (m.floor !== ui.floor) goFloor(m.floor, false);
      { const t = new THREE.Vector3(...m.target), p = new THREE.Vector3(...m.pos); camTo(t, p.sub(t), 1.4); }
      return true;
  }
  return false;
}

/* A handout on a player's phone (a photo from the DM's 📸, a picture from the Night tab): shown over the table,
   tap anywhere to put it away. The TV shows its own (screenMsg 'handout'). */
export function showHandoutHere(m){
  if (!m?.img) return;
  let ov = $('#handoutView');
  if (!ov){ ov = document.createElement('div'); ov.id = 'handoutView'; ov.className = 'modal'; document.body.appendChild(ov);
    ov.addEventListener('click', () => ov.classList.add('hidden')); }
  ov.innerHTML = `<div class="box" style="text-align:center">${m.title ? `<h2>${esc(m.title)}</h2>` : ''}<img src="${m.img}" alt="" style="max-width:100%;max-height:70vh;border-radius:12px"><div class="muted" style="margin-top:8px">Tap to put it away.</div></div>`;
  ov.classList.remove('hidden');
}
