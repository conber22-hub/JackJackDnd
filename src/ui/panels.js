/* SIDE PANEL — one function per tab. The DM gets Story · Tokens · Bestiary · Dungeon · Build · Gaze · Table; players get Your hero · Log. */
import { classLine, originLine } from '../game/calling.js';
import { hh } from './handheld.js';
import { state, ui, tokById, dreadLevel, shiftTable, whimTable } from '../engine/state.js';
import { roomById, exitLabel } from '../engine/generator.js';
import { tableGaps, tableMax } from '../engine/tables.js';
import { FAMILIES, BEST, bestList } from '../data/bestiary.js';
import { DREAD, CONDITIONS } from '../data/dread.js';
import { ROOM_TYPES, TRAP_KINDS, DOOR_STATES } from '../data/rooms.js';
import { SHAPES } from '../engine/shapes.js';
import { outlook } from '../game/weather.js';
import { puzzleIn, PUZZLE_KINDS } from '../game/puzzles.js';
import { value as hoardValue } from '../engine/hoard.js';
import { gazeSVG } from '../engine/gaze-eye.js';
import { skySVG } from '../engine/sky-art.js';
import { moonPhase, moonLine } from '../engine/valley-calendar.js';
import { buildingKind } from '../game/interiors.js';
import { VAULTS } from '../data/vaults.js';
import { parseVault } from '../engine/vaults.js';
import { THEMES, TEMPLATES } from '../data/themes.js';
import { DEFAULT_SHIFT_TABLE, DEFAULT_WHIM_TABLE, WHIM_STEPS } from '../data/tables.js';
import { $, esc, avgDice, attacksToText } from '../util/core.js';
import { VALLEY_SUBJECTS, EXTRA_MAX, EXTRA_LEN, safetyTally } from '../engine/safety-tools.js';
import { myLv } from '../game/my-safety.js';
import { net, savedTable, peerServer, inviteLink } from '../net/table.js';
import { qrSvg, scannable } from '../util/qr.js';
import { libraryState, libraryCounts, libraryKinds, lookUp } from '../game/library.js';
import { currentTurn } from '../game/rules.js';
import { onStairs, dreadRulesLines } from '../game/actions.js';
import { undoCount } from '../game/session.js';
import { hpBar, condChips, resChips, BUILD_TOOLS } from './hud.js';
import { DIFFICULTY, gazeScale } from '../engine/encounter.js';
import { SHAPE_NAMES } from '../render/minis.js';
import { creatureSVG } from '../engine/creature-art.js';
import { gfx } from '../render/gfx.js';
import { heroStats } from '../engine/hero.js';
import { sheetHTML } from './creator.js';
import { packHTML } from './pack.js';
import { holdingsHTML } from './holdings.js';
import { myHero } from '../game/heroes.js';
import { PROPS, PROP_CATS, HOUSES, GROUNDS, CROPS } from '../data/props.js';
import { RANKS, KINDS, STRENGTHS, WEAKNESSES } from '../data/court.js';
import { court, title as courtTitle } from '../game/court.js';
import { courtBadgeSVG, courtFields } from '../engine/court-portrait.js';
import { SHARE_KINDS, shareOf } from '../game/outbox.js';
import { valleyTab, placesForSession, playerMapTab } from './valley.js';
import { modelInfo } from '../render/models.js';
import { CAMPAIGN, SESSIONS, CLOCKS, PLACES, PLACE_STATES, CAST, FORTUNE } from '../data/campaign.js';
import { portraitSVG } from '../engine/portrait.js';
import { marchOrder } from '../game/moves.js';
import { NPC_KINDS } from '../data/looks.js';
import { mapStatus, away, library } from '../game/maps.js';
import { sessionKey } from '../game/campaign.js';
import { armsReport } from '../engine/arms.js';
import { armsShelfSVG } from '../engine/relic-art.js';
import { clockSVG } from '../engine/clock-art.js';
import { printShelfHTML } from '../engine/print-shelf.js';
import { fortuneSpreadSVG } from '../engine/fortune-art.js';
import { nightSVG, nightKindOf, hashText } from '../engine/night-art.js';
import { sessionPoster } from '../engine/poster.js';
import { handoutsFor, handoutSVG } from '../engine/handouts.js';
import { BOND_FIELDS, bondRows, dinnerCourses } from '../engine/bonds.js';
import { libraryList, KIND_LABEL } from '../engine/maps.js';
import { nightState, screenCount, screenLink, partyRoom, introducible, realDice } from '../game/night.js';
import { cardHTML } from './cards.js';
import { currentAsk } from '../game/asks.js';
import { CHECKS } from '../engine/checks.js';
import { markChips } from './horror.js';
import { refugeHere, refugeVisit, REFUGE_KINDS } from '../game/refuges.js';
import { decayOf, decayLines } from '../game/decay.js';
import { bloomOf } from '../game/bloom.js';
import { BLOOM_LEVELS } from '../engine/bloom-woods.js';
import { horrorHere } from '../game/horror.js';
import { voiceTableHTML } from './voiceworkshop.js';
import { yardTableHTML, yardPillHTML } from './yard.js';
import { suggestHero, expectedTable } from '../net/passport.js';
import { DECAY_STAGES, DECAY_NAMES } from '../engine/decay.js';
import { iconSVG, inkLead } from '../engine/ui-icons.js';

const art = (key, label) => {
  const a = state.art[key];
  return `<div class="artslot">${a ? `<img src="${a}" alt="">` : '<div style="width:56px;height:56px;border-radius:8px;background:#1d1720;display:grid;place-items:center">🖼</div>'}
    <div style="flex:1">${a ? 'Art set — shows as a standee mini.' : `No image of your own yet. Choose one for ${esc(label)} if you like.`}<br>
    <label class="btn small" style="display:inline-block;margin-top:4px">Choose image<input type="file" accept="image/*" data-edit="art" data-k="${key}" hidden></label>
    ${a ? `<button class="btn small" data-act="clearArt" data-k="${key}">Clear</button>` : ''}</div></div>`;
};
const modelSlot = (key, label) => {
  const m = modelInfo(key);
  return `<div class="artslot"><div style="width:56px;height:56px;border-radius:8px;background:#1d1720;display:grid;place-items:center;font-size:22px">${m ? '🧊' : '⬚'}</div>
    <div style="flex:1">${m ? `3D model: <b>${esc(m.name)}</b> (${Math.round(m.size / 1024)} KB)` : `No 3D model. Drop a .glb for ${esc(label)} (it beats the art and the built-in mini).`}<br>
    <label class="btn small" style="display:inline-block;margin-top:4px">Choose .glb<input type="file" accept=".glb,model/gltf-binary" data-edit="model" data-k="${key}" hidden></label>
    ${m ? `<button class="btn small" data-act="clearModel" data-k="${key}">Clear</button>` : ''}</div></div>`;
};
export const gfxPanel = () => `<h3>Graphics & sound</h3>
  <div class="row"><label>Quality</label>${['low', 'medium', 'high'].map(q => `<button class="btn small ${gfx.quality === q ? 'on' : ''}" data-act="gfxQ" data-k="${q}">${q[0].toUpperCase() + q.slice(1)}</button>`).join('')}</div>
  <div class="muted">Low: fastest (phones). Medium: bloom on eyes and runes, film grain that worsens as his Gaze rises. High: torch shadows too.</div>
  <div class="row"><label>3D models</label><button class="btn small ${gfx.models !== false ? 'on' : ''}" data-act="gfxModels" title="Barrels, chests, tables and beds as ready-made 3D models (loaded once, then cached) instead of the drawn ones">${gfx.models !== false ? '🧊 Props as 3D models: on' : 'Props as 3D models: off'}</button></div>
  <div class="row"><label>Omens</label><button class="btn small ${gfx.omens !== false ? 'on' : ''}" data-act="gfxOmens">${gfx.omens !== false ? '🐦‍⬛ Ravens and eyes: on' : 'Ravens and eyes: off'}</button></div>
  <div class="row"><label>Style</label>${[['classic', 'Classic'], ['painted', '🎨 Painted']].map(([k, l]) => `<button class="btn small ${(gfx.style || 'classic') === k ? 'on' : ''}" data-act="gfxStyle" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="muted">Painted: like an illustrated poster: brush strokes, warm lights and cool shadows, a lit edge on every figure, canvas grain.${gfx.quality === 'low' ? ' <b>Needs Medium or High quality.</b>' : ''}</div>
  <div class="row"><label>Volume</label><input type="range" min="0" max="1" step=".05" value="${gfx.volume}" data-edit="gfxVol" style="flex:1">
    <button class="btn small ${gfx.music ? 'on' : ''}" data-act="gfxT" data-k="music">Drone</button><button class="btn small ${gfx.sfx ? 'on' : ''}" data-act="gfxT" data-k="sfx">Effects</button></div>
  <div class="muted">Sound starts after your first tap. The DM's sounds play on every player's device too.</div>`;
const opt = (v, label, sel) => `<option value="${esc(v)}" ${sel ? 'selected' : ''}>${esc(label)}</option>`;
const logList = (n = 999) => state.log.slice().reverse().slice(0, n).map(l => `<div${l.dm ? ' class="muted" title="Only you see this line"' : ''}>${l.dm ? '🔒 ' : ''}${esc(l.m)}</div>`).join('') || '<div class="muted">Quiet. Too quiet.</div>';

function tokensTab(){
  let h = `<h3>The party</h3><div class="row"><button class="btn small" data-act="shortRest" title="An hour: short-rest features come back; spend Hit Dice from each hero's card">☕ Short rest</button><button class="btn small" data-act="longRest" title="Eight hours: full HP, every slot and feature">🌙 Long rest</button></div>`;
  h += `<div class="row"><button class="btn small ${ui.follow !== false ? 'on' : ''}" data-act="toggle" data-k="follow" title="Outside a fight, when you move a hero the others nearby fall in behind, single file">🚶 Party follows the leader</button><button class="btn small" data-act="printMinis" title="Fold-over paper standees of the heroes and everyone on this floor, one inch to a square, for the real table">🖨 Print paper minis</button><button class="btn small" data-act="printTokens" title="Condition rings to drop over a mini's base, and an initiative tent for each hero and each creature on this floor">🖨 Rings and tents</button><button class="btn small" data-act="printCounters" title="Counters an inch across to cut out: Inspiration, the Count's eye, salt, the Bloom, light, loot, traps, locked doors, holy water, fog, and numbered discs for minis that look alike">🖨 Counters</button><button class="btn small" data-act="printCards" title="A card for each kind of creature on this floor, four to a page: painted, with its numbers, attacks and wound boxes, to keep behind the screen">🖨 Creature cards</button></div>
    <div class="muted">Listed in marching order — ⇡ moves a hero up the line; 🚩 Stays keeps them where they are.</div>`;
  for (const [n, t] of marchOrder().entries()){
    const open = ui.openPc === t.id;
    const seat = Object.entries(state.seats).find(([, id]) => id === t.id);
    h += `<div class="card ${ui.selected === t.id ? 'sel' : ''}"><div class="hd"><span class="dot" style="color:${t.color};background:${t.color}"></span>
      <span class="nm">${esc(t.name)}${t.dead ? ' ✝' : ''} <span class="muted">${t.kind === 'npc' ? 'ally' : ''} · F${t.floor + 1}${seat ? ' · 🎮 ' + esc(net.conns.get(seat[0])?.name || '') : ''}</span></span>
      ${n ? `<button class="btn small" data-act="marchUp" data-id="${t.id}" title="Earlier in the marching order">⇡</button>` : ''}<button class="btn small ${t.flags.stay ? 'on' : ''}" data-act="stay" data-id="${t.id}" title="${t.flags.stay ? 'Stays put when the party moves' : 'Follows the party'}">${t.flags.stay ? '🚩 Stays' : '🚶'}</button>
      ${t.flags.taken ? `<button class="btn small seep" data-act="restore" data-id="${t.id}">Restore</button>` : `<button class="btn small" data-act="sel" data-id="${t.id}">Select</button>`}<button class="btn small" data-act="openPc" data-id="${t.id}">${open ? '▲' : '✎'}</button></div>
      ${t.flags.taken ? `<div class="fam-seep" style="font-size:13px">☣ Taken by the Seep — a Husk walks in their skin.</div>` : ''}
      <div class="stat" style="margin-top:4px">AC ${t.ac} · HP ${t.hp}/${t.maxHp} · ${t.speed} ft · Init ${t.init >= 0 ? '+' : ''}${t.init} · PP ${t.passive}</div>${hpBar(t, true)}
      ${t.conds?.length ? `<div>${condChips(t, false)}</div>` : ''}${resChips(t, false)}${markChips(t)}
      ${open ? `<div class="row"><input class="txt" style="flex:1" value="${esc(t.name)}" data-edit="tok" data-id="${t.id}" data-f="name"><input type="color" value="${t.color}" data-edit="tok" data-id="${t.id}" data-f="color"></div>
        <div class="row">${[['ac', 'AC'], ['hp', 'HP'], ['maxHp', 'Max'], ['speed', 'Speed'], ['init', 'Init'], ['saveMod', 'Save'], ['check', 'Tools'], ['passive', 'Passive']].map(([k, l]) => `<label>${l}<br><input class="txt num" type="number" value="${t[k]}" data-edit="tok" data-id="${t.id}" data-f="${k}"></label>`).join('')}</div>
        <div class="muted">Tools = lockpicking / disarm bonus · Passive = passive Perception (spots traps and secret doors on its own)</div>
        <label class="muted">Attacks — one per line: Name | +hit | damage | type | flair (optional, {A} and {T})</label>
        <textarea class="txt" data-edit="atk" data-id="${t.id}">${esc(attacksToText(t.attacks))}</textarea>
        ${art(t.id, t.name)}
        ${modelSlot('tok:' + t.id, t.name)}
        <div class="row"><button class="btn small" data-act="placeTok" data-id="${t.id}">📍 Place on map</button><button class="btn small danger" data-act="removeTok" data-id="${t.id}">Remove</button></div>` : ''}
    </div>`;
  }
  h += `<div class="row"><input class="txt" style="flex:1" id="newName" placeholder="Name (e.g. Ireena, Father Lucian)"><button class="btn small" data-act="addPc">+ Hero</button><button class="btn small" data-act="addNpc">+ Ally NPC</button></div>`;
  // 🎲 Roll an NPC: a name, a forged mini, what the party sees, a quirk and a want
  const N = ui.npcRoll;
  h += `<h3>Roll an NPC</h3><div class="row"><select class="txt" style="flex:1" id="npcKind">${Object.entries(NPC_KINDS).map(([k, v]) => opt(k, v.n, k === (N?.kind || ui.npcKind || 'villager'))).join('')}</select><button class="btn small primary" data-act="npcRoll">🎲 Roll</button><button class="btn small" data-act="printImprov" title="The same names, trades, habits, voices, looks, wants and fears as d30 tables on three landscape pages, to roll a stranger with real dice">🖨 On paper</button></div>`;
  if (N) h += `<div class="card npc"><div class="hd">${N.img ? `<img class="npc-pt" src="${N.img}" alt="">` : ''}<div><div class="nm">${esc(N.name)}</div><div class="muted">${esc(NPC_KINDS[N.kind]?.n || '')}</div></div></div>
      <div class="look">${esc(N.line)}</div><div class="muted">They ${esc(N.quirk)}, and ${esc(N.want.replace(/^wants/, 'want'))}.</div>
      <div class="row"><button class="btn small" data-act="npcRoll">🎲 Another</button><button class="btn small primary" data-act="npcPlace">📍 Place as ally</button><button class="btn small danger" data-act="npcPlace" data-k="foe">📍 Place as foe</button></div></div>`;
  const chars = Object.values(state.characters || {});
  h += `<h3>Characters (${chars.length})</h3><div class="muted">Every sheet your players bring is kept here, in this campaign's save — even after they leave the table. A player who signs in with the same name and secret word gets theirs back on any device. 🔒 = locked to that player's secret word.</div>`;
  for (const c of chars){
    const tok = state.tokens.find(t => t.charId === c.id), st = heroStats(c);
    h += `<div class="card"><div class="hd"><span class="dot" style="color:${c.color};background:${c.color}"></span><span class="nm">${esc(c.name)} <span class="muted">${esc(originLine(c))} ${esc(classLine({ ...c, lvl:st.L }))}</span></span>
      <button class="btn small" data-act="dmSheet" data-id="${c.id}">Sheet</button><button class="btn small" data-act="printSheet" data-id="${c.id}" title="Print this sheet on one Letter page, with the portrait, for the real table">🖨</button>${c.spells?.length ? `<button class="btn small" data-act="printSpells" data-id="${c.id}" title="Print a card for each of this hero's spells, four to a page, with its sigil and their save DC">✨</button>` : ''}${tok ? `<button class="btn small" data-act="downtime" data-id="${tok.id}" title="Days off: recuperate, work, train, research, carouse">🌙</button>` : ''}${tok ? '' : `<button class="btn small" data-act="placeChar" data-id="${c.id}">Place</button>`}<button class="btn small danger" data-act="removeChar" data-id="${c.id}">✕</button></div>
      <div class="row"><label class="muted" style="flex:1">🎮 Player <input class="txt" style="width:auto" data-edit="charOwner" data-id="${c.id}" value="${esc(c.owner || '')}" placeholder="their sign-in name"></label>${c.key ? `<span title="Locked to the player's secret word">🔒</span><button class="btn small" data-act="unlockChar" data-id="${c.id}" title="They forgot their word? Clear it.">Unlock</button>` : ''}</div>
      <div class="stat">AC ${st.ac} · HP ${st.hp} · Speed ${st.spd} · PP ${st.passive}${st.dc ? ` · Spell DC ${st.dc}` : ''}${c.goBackFor ? ` · would go back for <i>${esc(c.goBackFor)}</i>` : ''}${c.homeSmell ? ` · home smells of <i>${esc(c.homeSmell)}</i>` : ''}</div>${packHTML(c)}</div>`;
  }
  h += `<div class="row"><button class="btn small primary" data-act="dmNewChar">✚ Create a character</button>${chars.length ? `<button class="btn small" data-act="printSheet" title="Every sheet, one to a Letter page, to hand round the real table">🖨 Print every sheet</button><button class="btn small" data-act="printCrib" title="A crib card for each player: a turn in a fight and the rules they meet on the front, every condition with its seal on the back. Four to a sheet, printed on both sides">🖨 Crib cards</button><button class="btn small" data-act="printSpells" title="A card for every spell each hero knows, four to a page, with its sigil and their save DC">✨ Spell cards</button><button class="btn small" data-act="printItems" title="A card for every magic thing the heroes carry, painted and glowing its rarity, to keep with their sheets">🖨 Treasure cards</button>` : ''}<button class="btn small" data-act="workshop" title="Build weapons, armour, trinkets and wagons from parts; commission the smith">🔨 Workshop</button></div>`;
  const foes = state.tokens.filter(t => t.kind === 'monster' && t.floor === ui.floor);
  h += `<h3>Horrors on this floor (${foes.filter(t => !t.dead).length})</h3>`;
  if (!foes.length) h += `<div class="muted">Nothing — yet. Use the Bestiary tab to place creatures, or Populate in the Build tab.</div>`;
  for (const t of foes) h += `<div class="card ${ui.selected === t.id ? 'sel' : ''}" data-act="sel" data-id="${t.id}" style="cursor:pointer"><div class="hd"><span class="dot" style="color:#c0303a;background:#c0303a"></span><span class="nm">${esc(t.name)}${t.dead ? ' ✝' : ''}${t.flags.rising ? ' <span class="fam-seep">(rising)</span>' : ''}${t.flags.alert ? ' <span class="muted">(alert)</span>' : ''}</span><span class="stat">AC ${t.ac} · ${t.hp}/${t.maxHp}</span></div>${hpBar(t)}${t.conds?.length ? condChips(t, false) : ''}</div>`;
  if (foes.some(t => t.dead)) h += `<div class="row"><button class="btn small" data-act="clearDead">Clear the dead</button></div>`;
  return h;
}

function bestiaryTab(){
  const fams = [['all', 'All'], ...Object.entries(FAMILIES).map(([k, v]) => [k, v.label]), ['custom', 'Custom']];
  const E = ui.enc;
  let h = `<h3>Encounter</h3><div class="card"><div class="row">${DIFFICULTY.map(k => `<span class="chip ${(ui.encDiff || 'moderate') === k ? 'on' : ''}" data-act="encDiff" data-k="${k}">${k}</span>`).join('')}
      <select class="txt" style="width:auto" data-edit="encFam"><option value="any">any creatures</option>${Object.entries(FAMILIES).map(([k, v]) => `<option value="${k}" ${ui.encFam === k ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}</select></div>
    <div class="row"><button class="btn small primary" data-act="encRoll">🎲 Roll a fight</button>${E?.group.length ? `<button class="btn small seep" data-act="encPlace">📍 Place on this floor</button>` : ''}</div>
    ${E ? `<div class="stat">Party ${E.levels.length} × level ${[...new Set(E.levels)].join('/')} · ${E.difficulty} · budget <b>${E.budget}</b> XP (Gaze ${E.gaze ?? state.dread} ×${gazeScale(E.gaze ?? state.dread).toFixed(2)})</div>
      ${E.group.length ? `<div>${E.group.map(g => `<span class="chip">${g.n} × ${esc(BEST[g.bid]?.name || g.bid)} <span class="muted">CR ${BEST[g.bid]?.cr}</span></span>`).join('')}</div><div class="muted">${E.xp} XP · placed in a room away from the party</div>` : '<div class="muted">Nothing fits that budget.</div>'}` : '<div class="muted">A fight sized to the party\'s levels. The higher his Gaze, the bigger it gets — and the more of it is his.</div>'}</div>
    <h3>Bestiary</h3><div>${fams.map(([k, l]) => `<span class="chip ${ui.bestFilter === k ? 'on' : ''}" data-act="bestFilter" data-k="${k}">${l}</span>`).join('')}</div>
    <div class="row"><input class="txt" id="bestSearch" placeholder="Search…" value="${esc(ui.bestSearch)}"></div>`;
  if (FAMILIES[ui.bestFilter]) h += `<div class="look">${esc(FAMILIES[ui.bestFilter].blurb)}</div>`;
  else if (ui.bestFilter === 'all' && !ui.bestSearch) h += `<div class="muted">The campaign's own creatures. The SRD's 330 and your books' are under their own chips, or search for one by name.</div>`;
  const q = ui.bestSearch.toLowerCase();
  // "All" is the campaign's own creatures; the SRD's 330 (and the DM's books) show under their family, or when searched for
  const wide = b => b.fam === 'srd' || (b.fam === 'library' && !b.custom);
  const list = bestList().filter(b => (ui.bestFilter === 'all' ? !wide(b) || !!q : b.fam === ui.bestFilter || (ui.bestFilter === 'custom' && b.custom)) && (!q || b.name.toLowerCase().includes(q)));
  for (const b of list){
    const open = ui.openBest === b.id, fam = FAMILIES[b.fam] || FAMILIES.dread, editing = ui.editBest === b.id;
    h += `<div class="card"><div class="hd"><span class="dot ${fam.cls}" style="background:currentColor"></span><span class="nm">${esc(b.name)}${b.custom ? ' <span class="muted">(edited)</span>' : ''}</span><span class="muted">CR ${esc(b.cr)}</span></div>
      <div class="stat">AC <b>${b.ac}</b> · HP <b>${avgDice(b.hp)}</b> (${esc(b.hp)}) · ${esc(b.spd || b.speed + ' ft.')}${b.size > 1 ? ` · ${b.size}×${b.size}` : ''}</div>
      <div class="row"><button class="btn small primary" data-act="place" data-k="${b.id}">📍 Place</button><button class="btn small" data-act="openBest" data-k="${b.id}">${open ? 'Hide' : 'Details'}</button><button class="btn small" data-act="editBest" data-k="${b.id}">${editing ? 'Close editor' : '✎ Edit'}</button></div>
      ${editing ? `<label class="muted">Statblock as JSON — same fields as src/data/bestiary.js. Shapes: ${SHAPE_NAMES.join(', ')}</label>
        <textarea class="txt" id="bestJson" style="min-height:260px;font-family:ui-monospace,monospace;font-size:12px">${esc(JSON.stringify({ ...b, custom:undefined }, null, 1))}</textarea>
        <div class="row"><button class="btn small primary" data-act="saveBest" data-k="${b.id}">Save</button><button class="btn small" data-act="cloneBest" data-k="${b.id}">Save as new creature</button>${b.custom ? `<button class="btn small danger" data-act="resetBest" data-k="${b.id}">Reset to original</button>` : ''}</div>` : ''}
      ${open ? `${(b.traits || []).map(t => `<div class="trait">${t}</div>`).join('')}
        ${(b.attacks || []).map(a => `<div class="trait"><b>${esc(a.n)}.</b> ${a.b >= 0 ? '+' : ''}${a.b} to hit, ${esc(a.d)} ${esc(a.t)}${a.on ? `; DC ${a.on.dc} ${a.on.save.toUpperCase()} or ${esc(a.on.cond)}` : ''}${a.latch ? '; latches on' : ''}.</div>`).join('')}
        ${(b.specials || []).map(s => `<div class="trait"><b>✦ ${esc(s.n)}.</b> <span class="muted">${esc(s.fx)}</span></div>`).join('')}
        <h4>What it looks like</h4><div class="cr-plate" data-act="revealCr" data-k="${b.id}" title="Reveal it on the TV">${creatureSVG(b, { w:480 })}</div>
        <div class="look">${esc(b.look)}</div>
        <div class="row"><button class="btn small primary" data-act="revealCr" data-k="${b.id}">👹 Reveal on the TV</button><span class="muted">its painted plate on the TV and a card on the players' phones (no challenge rating)</span></div>
        ${art(b.id, b.name)}
        ${modelSlot('bid:' + b.id, b.name)}` : ''}</div>`;
  }
  return h;
}

// Time since, for the shelf: "just now", "12 min ago", "3 h ago", "2 days ago".
const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };
// The map library: the map on the table, the party (here, or waiting elsewhere while the DM sets up), the shelf.
function mapsSection(){
  const w = away(), shelf = libraryList(library()), kind = KIND_LABEL[state.meta.kind] || 'Map';
  let h = `<h3>🗺 Maps</h3>`;
  if (w) h += `<div class="card sel prep"><div class="hd"><span class="nm">✎ Setting up ${esc(state.meta.name)}</span></div>
      <div class="look">The party waits in <b>${esc(w.name)}</b>. The players' screens hold still under a veil until you bring the party here or go back to them.</div>
      <div class="row"><button class="btn small primary" data-act="mode:placeParty" data-hint="Tap where the party arrives">📍 Bring the party here…</button><button class="btn small" data-act="mapBack">↩ Back to the party</button></div></div>`;
  h += `<div class="card"><div class="hd"><span class="nm">▦ ${esc(state.meta.name)}</span><span class="muted">${kind} · ${state.floors.length} floor${state.floors.length === 1 ? '' : 's'} · on the table</span></div>
      ${w ? '' : `<div class="row"><button class="btn small" data-act="mode:placeParty" data-hint="Tap where the party should gather">📍 Move the party…</button><span class="muted">tap a square: everyone regroups there in marching order</span></div>`}</div>`;
  if (shelf.length) h += `<h4>On the shelf (${shelf.length})</h4>` + shelf.map(e => `<div class="card"><div class="hd"><span class="nm">${esc(e.name)}</span><span class="muted">${KIND_LABEL[e.kind] || 'Map'} · ${e.floors.length} floor${e.floors.length === 1 ? '' : 's'} · left ${ago(e.savedAt)}</span></div>
      ${w?.mapId === e.id ? '<div class="muted">🧍 The party is here.</div>' : ''}
      <div class="row"><button class="btn small primary" data-act="mapGo" data-id="${esc(e.id)}" title="${w?.mapId === e.id ? 'Back to the party' : 'The party travels there and arrives where it last stood (or at the way in)'}">${w?.mapId === e.id ? '↩ Back to the party' : '⇢ Go there with the party'}</button>
        ${w?.mapId === e.id ? '' : `<button class="btn small" data-act="mapPrep" data-id="${esc(e.id)}" title="Open it without the party, to set it up">✎ Set it up</button><button class="btn small danger" data-act="mapForget" data-id="${esc(e.id)}" title="Throw this map away">✕</button>`}</div></div>`).join('');
  else h += `<div class="muted">Maps you leave are kept here as the party left them: fog, doors, furniture and whoever stayed behind. Session dungeons and places in the Valley come back off the shelf when you return to them.</div>`;
  return h;
}
function dungeonTab(){
  const f = state.floors[ui.floor], D = dreadLevel();
  let h = mapsSection() + `<h3>This floor</h3>
    <div class="row"><input class="txt" value="${esc(f.name)}" data-edit="floorName"></div>
    <div class="row"><label>Look</label><select class="txt" style="flex:1" data-edit="floorTheme">${THEMES.map((t, i) => opt(i, t.name, f.theme === i)).join('')}</select></div>
    <div class="row"><button class="btn primary" data-act="shiftNow">⟲ Shift the halls (d100)</button><input class="txt num" id="shiftForce" type="number" min="1" max="100" placeholder="roll"><button class="btn small" data-act="shiftForced" title="Use this number instead of rolling">Use</button></div>
    <div class="row"><button class="btn small" data-act="reveal">Reveal floor</button><button class="btn small" data-act="refog">Re-fog floor</button></div>
    <div class="muted">${D.shift ? `At Gaze ${state.dread} this floor rearranges itself at the end of each combat round (${Math.round(D.shift * 100)}% chance).` : 'At Gaze 6+ the land starts rearranging itself during combat.'}</div>
    <h4>View</h4><div class="row">
      <button class="btn small ${ui.previewFog ? 'on' : ''}" data-act="toggle" data-k="previewFog">Preview fog</button>
      <button class="btn small ${ui.roomLabels ? 'on' : ''}" data-act="toggle" data-k="roomLabels">Room labels</button>
      <button class="btn small ${ui.freeMove ? 'on' : ''}" data-act="toggle" data-k="freeMove">Free move</button>
      <button class="btn small ${ui.whispers ? 'on' : ''}" data-act="toggle" data-k="whispers">Whispers</button>
      <button class="btn small ${ui.roomPrompts !== false ? 'on' : ''}" data-act="toggle" data-k="roomPrompts" title="When the party first walks into a room, offer its read-aloud">Room prompts</button></div>
    ${siteCard(f)}
    ${buildingsCard(f)}
    ${decayCard(f)}
    ${bloomCard(f)}
    ${horrorCard()}
    ${refugeCard()}
    <h4>🖨 Print it for the table</h4>
    ${printShelfHTML()}
    <div class="row"><button class="btn small" data-act="printMap" data-k="all" title="This whole floor, one inch to a square over Letter pages, with a sheet showing how they fit together (no secret doors or traps)">🖨 Battle map</button><button class="btn small" data-act="printMap" data-k="seen" title="Only the ground the party has seen on this floor">🖨 What they've seen</button><button class="btn small" data-act="printScreen" title="A DM's screen: conditions, Strahd's Gaze 1 to 10, DCs, cover and actions on your side; the castle and the Count's eye on theirs. Two landscape pages to glue back to back and fold in three">🖨 DM's screen</button><button class="btn small" data-act="printPrimer" title="A player's primer for Session 0: one sheet printed on both sides and folded in three. The castle on the cover, the Count's Gaze, the Bloom and salt, staying alive, and lines for their name and why they came">🖨 Player primer</button><button class="btn small" data-act="printSafety" title="Two X-cards to cut out for the middle of the table, and a lines and veils sheet with the valley's hard subjects listed, to go through together at Session 0">🖨 X-card and lines</button><button class="btn small" data-act="printTraps" title="A card for each kind of trap, four to a page: the tell and the trap sprung, painted, the DCs to spot and disarm it, the save and damage, and the words to read when it goes off">🖨 Trap cards</button></div>
    <h4>Rooms (${f.rooms.length})</h4>
    <div class="row"><button class="btn small" data-act="furnishFloor" title="Furniture for every room that has none, by its type and this floor's look">🪑 Furnish empty rooms</button><button class="btn small" data-act="describeFloor" title="A read-aloud line for every room that has none">📜 Describe rooms</button></div>`;
  for (const r of f.rooms) h += `<div class="card ${ui.selRoom === r.id ? 'sel' : ''}"><div class="hd"><span class="dot" style="color:${ROOM_TYPES[r.type]?.color};background:${ROOM_TYPES[r.type]?.color}"></span>
      <input class="txt" style="flex:1" value="${esc(r.name)}" data-edit="room" data-id="${r.id}" data-f="name"><button class="btn small" data-act="goRoom" data-id="${r.id}">Go</button></div>
      ${r.hoard && !r.hoard.given ? `<div class="row"><span class="muted grow">💰 ${hoardText(r.hoard)}</span><button class="btn small" data-act="giveHoard" data-id="${r.id}">Give to the party</button></div>` : ''}
      ${r.role ? `<div class="muted">🏰 ${esc(r.role)}${r.faction ? ` · ${esc(f.site?.factions?.find(x => x.id === r.faction)?.name || r.faction)}` : ''}${r.encounter ? ` · ⚔ ${esc(r.encounter.difficulty)} (${esc(r.encounter.fam)})` : ''}${r.treasure ? ` · 💰${'•'.repeat(r.treasure)}` : ''}${r.beat ? ` · ${esc(r.beat)}` : ''}</div>` : ''}
      <div class="row"><select class="txt" data-edit="room" data-id="${r.id}" data-f="type">${Object.entries(ROOM_TYPES).map(([k, v]) => opt(k, v.label, r.type === k)).join('')}</select></div>
      ${r.outdoor ? `<div class="row"><select class="txt" title="The ground underfoot" data-edit="room" data-id="${r.id}" data-f="ground">${opt('', 'Ground: as the map', !r.ground)}${Object.entries(GROUNDS).map(([k, v]) => opt(k, v, r.ground === k)).join('')}</select>
        <select class="txt" title="A field: what grows here" data-edit="room" data-id="${r.id}" data-f="crop">${opt('', 'No crop', !r.crop)}${Object.entries(CROPS).map(([k, v]) => opt(k, v.n, r.crop === k)).join('')}</select>
        <select class="txt" title="Raised ground: a low hill, highest in the middle; its slopes are difficult terrain" data-edit="room" data-id="${r.id}" data-f="rise">${['Flat', 'A low rise', 'A knoll', 'A hill'].map((l, k) => opt(String(k), l, (+r.rise || 0) === k)).join('')}</select></div>` : ''}
      <textarea class="txt" style="min-height:44px" placeholder="Read-aloud — what the party sees, hears and smells…" data-edit="room" data-id="${r.id}" data-f="read">${esc(r.read || '')}</textarea>
      <textarea class="txt" style="min-height:44px" placeholder="DM notes — what could happen here…" data-edit="room" data-id="${r.id}" data-f="notes">${esc(r.notes || '')}</textarea>
      <div class="row"><button class="btn small" data-act="readRoom" data-id="${r.id}">📜 Read aloud</button><button class="btn small" data-act="furnishRoom" data-id="${r.id}">🪑 Furnish</button><button class="btn small" data-act="clearRoom" data-id="${r.id}">✕ Clear furniture</button></div></div>`;
  h += `
    <h3>New map</h3>
    <div class="row"><label>Name</label><input class="txt" id="ndName" value="" placeholder="(the template's name)"></div>
    <div class="row"><label>Template</label><select class="txt" style="flex:1" id="ndTemplate">${TEMPLATES.map(t => opt(t.id, t.name, t.id === state.meta.template)).join('')}</select></div>
    <div class="muted" id="ndBlurb">${esc((TEMPLATES.find(t => t.id === state.meta.template) || TEMPLATES[0]).blurb)}</div>
    <div class="row"><label>Seed</label><input class="txt" style="flex:1" id="ndSeed" value="${esc(state.meta.seed)}"></div>
    <div class="row"><label>Floors</label><select class="txt" style="width:auto" id="ndFloors">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => opt(n, n, n === state.meta.floors)).join('')}</select>
      <label>Size</label><select class="txt" style="width:auto" id="ndSize">${[32, 40, 48, 56, 64].map(n => opt(n, n, n === state.meta.size)).join('')}</select></div>
    <div class="row"><button class="btn primary" data-act="regen" data-k="bring">Generate — the party goes there</button><button class="btn" data-act="regen" data-k="prep">Generate to set up</button></div>
    <div class="muted">Either way, the map on the table now goes on the shelf above.</div>`;
  return h;
}

function buildTab(){
  const f = state.floors[ui.floor], r = ui.selRoom !== null ? roomById(f, ui.selRoom) : null;
  const tool = BUILD_TOOLS.find(t => t[0] === ui.mode);
  let h = `<h3>Build this floor</h3>
    <div class="muted">${tool ? `<b style="color:var(--candle)">${tool[2]}:</b> ${esc(tool[3])}.` : 'Pick a tool from the dock (bottom left) or here. Every change can be undone (Ctrl+Z).'} While a tool is on, right-drag (or two fingers) moves the camera. Top view (2) is easiest.</div>
    <div class="toolgrid">${BUILD_TOOLS.map(([k, , l]) => `<button class="btn small ${ui.mode === k ? 'on' : ''}" data-act="mode:${k}">${iconSVG(k, { size:14 })} ${l}</button>`).join('')}<button class="btn small" data-act="undo">${iconSVG('undo', { size:14 })} Undo${undoCount() ? ` (${undoCount()})` : ''}</button></div>`;
  h += holdingsHTML();   // 🏰 a place of the party's own (ui/holdings.js)
  if (ui.mode === 'door') h += `<h4>Door to place</h4><div>${Object.entries(DOOR_STATES).map(([k, v]) => `<span class="chip ${ui.doorState === k ? 'on' : ''}" data-act="doorKind" data-k="${k}">${v.label}</span>`).join('')}</div>`;
  if (ui.mode === 'trap') h += `<h4>Trap to hide</h4><div>${Object.entries(TRAP_KINDS).map(([k, v]) => `<span class="chip ${ui.trapKind === k ? 'on' : ''}" data-act="trapKindSel" data-k="${k}">${v.icon} ${v.n}</span>`).join('')}</div><div class="look">${esc(TRAP_KINDS[ui.trapKind].f)}</div><div class="row"><button class="btn small" data-act="printTraps" title="A card for each kind of trap, four to a page: the tell and the trap sprung, painted, the DCs to spot and disarm it, the save and damage, and the words to read when it goes off">🖨 Trap cards</button></div>`;
  if (ui.mode === 'prop') h += `<h4>Prop to place</h4><div>${Object.entries(PROP_CATS).map(([k, l]) => `<span class="chip ${ui.propCat === k ? 'on' : ''}" data-act="propCat" data-k="${k}">${l}</span>`).join('')}</div>
    <div class="propgrid">${Object.entries(PROPS).filter(([, v]) => v.cat === ui.propCat).map(([k, v]) => `<span class="chip ${ui.propKind === k ? 'on' : ''}" data-act="propKind" data-k="${k}">${esc(v.n)}<small> ${v.w}×${v.h}</small></span>`).join('')}</div>
    <div class="muted">Minis climb onto low props (tables, crates, beds: difficult terrain), hop fences and go round tall ones (shelves, statues, pillars). Props never block sight. ${(f.props || []).length} on this floor.</div>`;
  if (ui.mode === 'house') h += `<h4>House to put up</h4><div class="propgrid">${Object.entries(HOUSES).map(([k, v]) => `<span class="chip ${ui.houseKind === k ? 'on' : ''}" data-act="houseKind" data-k="${k}">${esc(v.n)}<small> ${v.w}×${v.h}</small></span>`).join('')}</div>
    <div class="row"><button class="btn small ${ui.houseDark ? '' : 'on'}" data-act="houseDark">${ui.houseDark ? '🌑 Windows dark' : '🕯 Windows lit'}</button></div>
    <div class="muted">Houses stand on solid ground (rock) and block the way, like walls. ${(f.buildings || []).length} on this floor.</div>`;
  if (ui.mode === 'stairs') h += `<h4>Which stairs</h4><div><span class="chip ${ui.stairsDir === 'down' ? 'on' : ''}" data-act="stairsDir" data-k="down">▼ Down (to floor ${ui.floor + 2})</span><span class="chip ${ui.stairsDir === 'up' ? 'on' : ''}" data-act="stairsDir" data-k="up">▲ Up (to floor ${ui.floor})</span></div>`;
  h += `<div class="row"><label>Paint rooms as</label><select class="txt" style="width:auto" id="paintType">${Object.entries(ROOM_TYPES).map(([k, v]) => opt(k, v.label, ui.paintType === k)).join('')}</select><button class="btn small ${ui.mode === 'paint' ? 'on' : ''}" data-act="paintMode">Paint</button></div>`;
  h += `<div class="row"><button class="btn small ${f.autoLink ? 'on' : ''}" data-act="autoLink">${f.autoLink ? '🔗 Auto-link ON' : '✋ Hand-built (auto-link off)'}</button></div>
    <div class="muted">${f.autoLink ? 'Rooms connect themselves and the Shift rewires them. Turn it off to freeze the corridors and edit them by hand.' : 'Corridors are exactly what you drew. The Shift still swaps rooms, moves stairs, locks doors and spawns — it just won\'t rewire.'}</div>`;
  if (r){
    h += `<h4>Selected room</h4><div class="card sel"><div class="hd"><span class="dot" style="color:${ROOM_TYPES[r.type]?.color};background:${ROOM_TYPES[r.type]?.color}"></span>
      <input class="txt" style="flex:1" value="${esc(r.name)}" data-edit="room" data-id="${r.id}" data-f="name"></div>
      <div class="row"><select class="txt" data-edit="room" data-id="${r.id}" data-f="type">${Object.entries(ROOM_TYPES).map(([k, v]) => opt(k, v.label, r.type === k)).join('')}</select>
        <select class="txt" title="The room's shape on the grid (5×5 and up; a smaller room stays a rectangle)" data-edit="room" data-id="${r.id}" data-f="shape">${Object.entries(SHAPES).map(([k, v]) => opt(k, v, (r.shape || '') === k)).join('')}</select></div>
      <div class="stat">${r.w}×${r.h} squares (${r.w * 5}×${r.h * 5} ft) at ${r.x}, ${r.y}${r.stairsUp ? ' · stairs up' : ''}${r.stairsDown ? ' · stairs down' : ''}</div>
      ${setPieceRow(r)}
      ${puzzleRow(r)}
      <textarea class="txt" style="min-height:44px" placeholder="DM notes…" data-edit="room" data-id="${r.id}" data-f="notes">${esc(r.notes || '')}</textarea>
      <div class="row"><button class="btn small" data-act="populateRoom" data-id="${r.id}">Populate room</button><button class="btn small danger" data-act="delRoom" data-id="${r.id}">Delete room</button></div></div>`;
  }
  const counts = { doors:f.doors.length, secret:f.doors.filter(d => d.state === 'secret').length, traps:f.traps.filter(t => t.armed).length, hidden:f.traps.filter(t => t.armed && !t.found).length };
  h += `<div class="muted" style="margin-top:8px">${f.rooms.length} rooms · ${counts.doors} doors (${counts.secret} secret) · ${counts.traps} armed traps (${counts.hidden} hidden)</div>
    <h3>Floors</h3>
    <div class="row"><button class="btn small" data-act="populate">👹 Populate this floor</button><button class="btn small danger" data-act="clearMonsters">Clear its monsters</button></div>
    <div class="row"><select class="txt" style="width:auto" id="newFloorTheme">${THEMES.map(t => opt(t.id, t.name, false)).join('')}</select><button class="btn small" data-act="addFloor">+ Floor below the bottom</button></div>
    <div class="row"><button class="btn small danger" data-act="removeFloor">Remove bottom floor</button></div>
    <h3>Import a map</h3>
    <div class="muted">Battle Table JSON, any grid JSON, or ASCII (<code>#</code> rock · <code>.</code> floor · <code>+</code> door · <code>'</code> open door · <code>L</code> locked · <code>S</code> secret · <code>^</code> trap · <code>&gt;</code> down · <code>&lt;</code> up; separate floors with <code>=== Name ===</code>).</div>
    <textarea class="txt" id="importText" style="min-height:110px;font-family:ui-monospace,monospace;font-size:12px" placeholder="Paste here, or choose a file…"></textarea>
    <div class="row"><label class="btn small">📄 Choose file<input type="file" accept=".json,.txt,.map" data-edit="importMap" hidden></label>
      <button class="btn small primary" data-act="importFloor">Replace this floor</button><button class="btn small danger" data-act="importDelve">Import as a new delve</button></div>
    <h3>Dungeon kit (3D models)</h3>
    <div class="muted">Free CC0 kits (Kenney, Quaternius) work well. The piece is stretched to fill one square; walls stand 7 ft tall.</div>
    ${modelSlot('kit:wall', 'walls')}${modelSlot('kit:floor', 'floor tiles')}
    <h3>Export this floor</h3>
    <div class="row"><button class="btn small" data-act="copyAscii">Copy as ASCII</button><button class="btn small" data-act="downloadFloor">⬇ Floor JSON</button></div>`;
  return h;
}

function gazeTab(){
  const sh = shiftTable(), gr = whimTable(), D = dreadLevel();
  const gapsS = tableGaps(sh.rows, 100), gapsG = tableGaps(gr.rows, 12);
  let h = `<div class="gaze-art">${gazeSVG(state.dread, { w:400 })}</div><h3>👁 Strahd's Gaze ${state.dread} · ${esc(D.n)}</h3><div class="look">${esc(D.text || '')}</div>
    <div class="trait">${dreadRulesLines(D).join(' · ') || '<span class="muted">No automatic effects at this level.</span>'}</div>
    <div class="muted">How closely the Count is watching. Raise it when they catch his eye; his creatures fight harder, the dead get up, the land moves and, from 8, his voice gets inside their heads.</div>
    <h3>🦇 The Whim Die</h3>
    <div class="row grasp"><button class="btn small" data-act="whimStep" data-k="-1">−</button>
      ${WHIM_STEPS.map(n => `<span class="die ${state.grasp.die === n ? 'on' : ''}">d${n}</span>`).join('')}
      <button class="btn small" data-act="whimStep" data-k="1">+</button></div>
    <div class="row"><button class="btn primary" data-act="whimRoll">Roll the Whim Die</button><button class="btn small ${state.grasp.auto ? 'on' : ''}" data-act="whimAuto">${state.grasp.auto ? 'Auto: each round' : 'Auto: off'}</button><button class="btn small" data-act="printTables" title="The Whim Die and the d100 Shift table as they stand in this game, a page each with their paintings and what each row does in plain words, to roll with real dice">🖨 Tables on paper</button></div>
    ${state.grasp.last ? `<div class="muted">Last: d${state.grasp.last.die} = <b>${state.grasp.last.r}</b> — ${esc(state.grasp.last.name)}</div>` : ''}
    <div class="muted">How he toys with them. Grows when one of his creatures falls (once a round) and when you press + (they refused a gift, insulted him, were brave where he could see). Shrinks when they bow, accept his hospitality or rest somewhere holy. Roll it when the night is too quiet.</div>
    ${courtPanel()}
    <h3>Gaze levels</h3>
    <div class="muted">Rename the levels and rewrite what you read out. Effects run on their own in combat.</div>`;
  for (let n = 1; n <= 10; n++){
    const L = dreadLevel(n), o = state.content.dread?.[n] || {};
    h += `<div class="card ${n === state.dread ? 'sel' : ''}"><div class="hd"><b style="color:var(--blood);width:22px">${n}</b><input class="txt" style="flex:1" value="${esc(o.n ?? '')}" placeholder="${esc(DREAD[n].n)}" data-edit="dreadName" data-k="${n}"><button class="btn small" data-act="setDread" data-k="${n}">Set</button></div>
      <textarea class="txt" style="min-height:44px" placeholder="${esc(DREAD[n].text)}" data-edit="dreadText" data-k="${n}">${esc(o.text ?? '')}</textarea>
      <div class="muted">${dreadRulesLines(L).join(' · ') || 'no automatic effects'}</div></div>`;
  }
  h += `<h3>The Shift table (d100)</h3>
    <div class="muted">One row per line: <code>range | name | read-out | effects</code>. Effects are listed at the top of src/data/tables.js. Empty the box and save to go back to the default.</div>
    <textarea class="txt" id="shiftText" style="min-height:240px;font-family:ui-monospace,monospace;font-size:12px">${esc(state.content.shift ?? DEFAULT_SHIFT_TABLE)}</textarea>
    ${sh.errors.length ? `<div class="bad">${sh.errors.map(esc).join('<br>')}</div>` : ''}${gapsS.length ? `<div class="bad">No row for: ${gapsS.slice(0, 20).join(', ')}${gapsS.length > 20 ? '…' : ''}</div>` : ''}
    <div class="row"><button class="btn small primary" data-act="saveShift">Save table</button><button class="btn small" data-act="shiftNow">Roll on this floor</button></div>
    <h3>The Whim table</h3>
    <div class="muted">Rows by Whim Die result (1–${Math.max(12, tableMax(gr.rows))}).</div>
    <textarea class="txt" id="whimText" style="min-height:200px;font-family:ui-monospace,monospace;font-size:12px">${esc(state.content.grasp ?? DEFAULT_WHIM_TABLE)}</textarea>
    ${gr.errors.length ? `<div class="bad">${gr.errors.map(esc).join('<br>')}</div>` : ''}${gapsG.length ? `<div class="bad">No row for: ${gapsG.join(', ')}</div>` : ''}
    <div class="row"><button class="btn small primary" data-act="saveWhim">Save table</button></div>`;
  return h;
}

/* The Count's Court (the nemesis system): his named servants, rank by rank, what they are good at, what kills them
   for good, whom they hate, and what they have done; the court's news; the buttons that move it. DM only. */
function courtPanel(){
  const c = court(); if (!c) return '';
  const chip = (txt, cls = '') => `<span class="chip ${cls}">${esc(txt)}</span>`;
  const onMap = new Set(state.tokens.filter(t => t.nem && !t.dead).map(t => t.nem));
  let h = `<h3>👑 The Count's Court</h3>
    <div class="muted">His named servants. They remember the party, carry their scars, rise in rank, fight each other for his favour, and come back from the dead unless killed by what they fear. A new day in the valley moves the court; those hunting the party wait on the roads as ambushes (a violet rune you spring).</div>
    <div class="row"><button class="btn small" data-act="courtDay">☾ The court moves</button><button class="btn small" data-act="watcher" title="On every screen: a tall figure at the edge of the trees, gone when you look again">👁 Let him be seen</button></div>`;
  for (const rank of [4, 3, 2, 1]){
    const list = c.members.filter(m => m.rank === rank && (m.alive || m.returning)); if (!list.length) continue;
    h += `<h4>${esc(RANKS[rank].n)}${list.length > 1 ? 's' : ''}</h4>`;
    for (const m of list){
      const K = KINDS[m.kind];
      h += `<div class="card ${m.returning ? 'dim' : ''}"><div class="hd"><span class="folk-badge">${courtBadgeSVG(courtFields(m))}</span> <b>${esc(courtTitle(m))}</b>${m.returning ? ' <span class="muted">— in the mist, coming back</span>' : ''}${onMap.has(m.id) ? ' <span class="muted">— on the map</span>' : ''}</div>
        <div class="muted">${esc(K.n)} · haunts ${esc(m.haunt)}${m.hunting ? ' · <b>hunting the party</b>' : ''}${m.grudge ? ` · hates <b>${esc(m.grudge.hero)}</b>` : ''}${m.deaths ? ` · died ${m.deaths}×` : ''}</div>
        <div class="row" style="flex-wrap:wrap;gap:4px">${m.strengths.map(k => chip(STRENGTHS[k]?.n || k)).join('')}${m.weaknesses.map(k => chip('Weak: ' + (WEAKNESSES[k]?.n || k), 'bad')).join('')}${m.scars.map(s => chip('Scar: ' + s.text, 'dim')).join('')}</div>
        ${m.history.length ? `<div class="muted" style="font-size:12px">${m.history.slice(-3).map(esc).join('<br>')}</div>` : ''}
        ${m.alive ? `<div class="row"><button class="btn small" data-act="nemPlace" data-id="${m.id}" title="On this map near the party, with its followers">⚔ Bring it here</button><button class="btn small" data-act="nemIntro" data-id="${m.id}" title="Its name and a line it says, on the TV">📣 Introduce</button><button class="btn small ${m.hunting ? 'on' : ''}" data-act="nemHunt" data-id="${m.id}" title="It waits on the party's next road">🏹 ${m.hunting ? 'Hunting' : 'Hunt them'}</button></div>` : ''}</div>`;
    }
  }
  const fallen = c.members.filter(m => !m.alive && !m.returning);
  if (fallen.length) h += `<div class="muted">Gone for good: ${fallen.map(m => `<span class="folk-badge small">${courtBadgeSVG(courtFields(m))}</span> ${esc(courtTitle(m))}`).join(' · ')}</div>`;
  if (c.news.length) h += `<h4>News of the court</h4><div class="log">${c.news.slice(-8).reverse().map(n => `<div>${n.rumour ? '🗣 ' : '🤫 '}${esc(n.text)}</div>`).join('')}</div>
    <div class="muted">🗣 the taverns are talking about it · 🤫 only you know</div>`;
  return h;
}

/* What the players see (game/outbox.js): for each kind of thing the app would show them, whether it waits for the
   DM to send it, goes at once, or never goes; and whether their screens show his Gaze, its omens, and the log. */
function sharePanel(){
  const S = shareOf(), seg = (k, v, label) => `<button class="btn small ${S[k] === v ? 'on' : ''}" data-act="share" data-k="${k}" data-v="${v}">${label}</button>`;
  let h = `<h3>🎭 What the players see</h3>
    <div class="muted">Nothing pops up on their screens unless you send it. Held things wait in 📤 at the top of your screen (and on your own card) to be sent as they are, edited first, or dropped. The map is theirs as ever: what their heroes can see.</div>`;
  for (const [k, d] of Object.entries(SHARE_KINDS)) h += `<div class="row" title="${esc(d.hint)}"><label style="min-width:70px">${esc(d.n)}</label>${seg(k, 'hold', '✋ I send')}${seg(k, 'auto', '⚡ Auto')}${seg(k, 'never', '🙈 Never')}</div>`;
  h += `<div class="row"><label style="min-width:70px">His Gaze</label>${seg('gaze', true, '👁 They see it')}${seg('gaze', false, 'Hidden')}</div>
    <div class="row" title="Ravens, eyes in the trees, the land withering"><label style="min-width:70px">Omens</label>${seg('omens', true, '🐦‍⬛ Theirs too')}${seg('omens', false, 'Mine only')}</div>
    <div class="row" title="Off: their log holds only what you sent them"><label style="min-width:70px">The log</label>${seg('log', true, '📜 All of it')}${seg('log', false, 'What I sent')}</div>`;
  return h;
}

function tableTab(){
  let h = `<h3>Play together</h3>`;
  const saved = savedTable();
  if (!net.code && net.opening) h += `<div class="code" style="opacity:.5">${esc(net.opening)}</div><div class="muted">Opening the table on ${esc(peerServer()?.host || 'the PeerJS server')}…</div>`;
  else if (!net.code) h += `<div class="muted">Open a table and give your players the code (or send them the invite link). They open this same page, choose <i>Accept the invitation</i>, sign in with their name and secret word, and join — their own heroes are seated automatically, and they come back on their own if their phone sleeps.</div>
    <div class="row"><button class="btn primary" data-act="host">${saved ? `Reopen table ${esc(saved.code)}` : 'Open table'}</button>${saved ? '<button class="btn small" data-act="hostNew" title="A new code (players will need it)">New code</button>' : ''}</div>`;
  else {
    const link = inviteLink();
    h += `<div class="code">${net.code}</div>${net.online ? '' : `<div class="muted" style="color:var(--blood)">⚠ Lost touch with the server — reconnecting. Players already here keep playing; new ones can't join until it's back.</div>`}
      ${link ? `<div class="row"><input class="txt" style="flex:1;font-size:12px" readonly value="${esc(link)}" id="inviteLink"><button class="btn small" data-act="copyInvite">📋 Copy invite</button></div>
        ${scannable(link) ? `<div class="qrrow"><div class="qr">${qrSvg(link)}</div><div class="muted">Players at the table: point the phone's camera at this. It opens the page with the code filled in.</div></div>` : '<div class="muted">Phones can\'t open this link (it only works on this computer). For a QR code to scan, open the table from the website.</div>'}` : ''}
      <h4>Players (${net.conns.size})</h4>`;
    const knocks = [...net.knocks.values()].filter(k => Date.now() - k.at < 180000);
    for (const k of knocks) h += `<div class="row knock ${k.state}"><span style="flex:1">🚪 ${esc(k.name)} ${k.state === 'stuck' ? `<b style="color:var(--blood)">can't get through</b>` : 'is knocking…'}</span>${k.ice ? `<span class="muted">${esc(k.ice)}</span>` : ''}</div>`;
    if (knocks.some(k => k.state === 'stuck')) h += `<div class="muted">Their device found your table but the two of you can't connect directly (different networks, mobile data, a strict router). Try the same Wi-Fi, or add a relay below and send them the new invite link.</div>`;
    if (!net.conns.size && !knocks.length) h += `<div class="muted">Waiting for players to join…</div>`;
    for (const [pid, s] of net.conns) h += s.screen ? `<div class="row"><span style="flex:1">${esc(s.name)}</span><span class="muted">the Night tab drives it</span></div>` : `<div class="row"><span style="flex:1">🎮 ${esc(s.name)}</span><select class="txt" style="width:auto" data-edit="seat" data-k="${pid}"><option value="">— no token —</option>${state.tokens.filter(t => t.kind !== 'monster').map(t => opt(t.id, t.name, state.seats[pid] === t.id)).join('')}</select></div>`;
    h += yardTableHTML();    // 🏮 the Lantern Yard at the start of the night (ui/yard.js)
    h += voiceTableHTML();   // 🗣 the lines players wrote for their heroes, to approve (ui/voiceworkshop.js)
    h += `<div class="row"><button class="btn small danger" data-act="unhost">Close table</button></div>`;
  }
  const ps = peerServer() || {}, stuck = [...net.knocks.values()].some(k => k.state === 'stuck');
  h += `<details class="card"${ps.turn?.urls || stuck ? ' open' : ''}><summary class="muted">Relay — for players who can't connect${ps.turn?.urls ? ' — <b>yours is on</b>' : ''}</summary>
    <div class="muted">Your table and a player's device talk directly when they can. When they can't (phones on mobile data, two different networks, strict routers) the connection needs a <b>relay</b> (a TURN server) to pass it along. Free public relays are already tried; if players still can't get through, sign up for a free TURN service (Metered's Open Relay, ExpressTURN, Cloudflare and others offer one), paste what it gives you here, Save, and send your players the invite link again — it carries the relay to them. Prefer a <code>turns:…:443</code> address: it gets through almost anything. Several addresses: separate them with commas.</div>
    <div class="row"><input class="txt" style="flex:2" id="psTurn" placeholder="turns:relay.example.com:443?transport=tcp, turn:relay.example.com:80" value="${esc(ps.turn?.urls || '')}"></div>
    <div class="row"><input class="txt" style="flex:1" id="psTurnUser" placeholder="username" value="${esc(ps.turn?.username || '')}"><input class="txt" style="flex:1" id="psTurnPass" placeholder="password / credential" value="${esc(ps.turn?.credential || '')}"></div>
    <div class="row"><button class="btn small" data-act="psSave">Save</button><button class="btn small" data-act="turnTest">Test the relay</button>${ps.turn?.urls ? '<button class="btn small" data-act="turnClear">Remove</button>' : ''}</div></details>`;
  h += `<details class="card"${ps.host ? ' open' : ''}><summary class="muted">Signalling server (advanced)${ps.host ? ` — <b>${esc(ps.host)}</b>` : ' — the free PeerJS server'}</summary>
    <div class="muted">Players find your table through a signalling server. The free public one is the default; run your own (<code>npx peer --port 9000 --key dreaddelve</code>, or any PeerJS server) if it is ever down. The invite link carries this setting to your players.</div>
    <div class="row"><input class="txt" style="flex:2" id="psHost" placeholder="host (e.g. peer.example.com)" value="${esc(ps.host || '')}"><input class="txt num" id="psPort" placeholder="443" value="${esc(ps.port || '')}"></div>
    <div class="row"><input class="txt" style="flex:1" id="psPath" placeholder="path (/)" value="${esc(ps.path || '')}"><input class="txt" style="flex:1" id="psKey" placeholder="key (peerjs)" value="${esc(ps.key || '')}"><label class="muted"><input type="checkbox" id="psSecure" ${ps.secure === false ? '' : 'checked'}> https</label></div>
    <div class="row"><button class="btn small" data-act="psSave">Save</button><button class="btn small" data-act="psTest">Test</button>${ps.host ? '<button class="btn small" data-act="psClear">Use the free server</button>' : ''}</div></details>`;
  h += `<h4>Players' rolls</h4><div class="row"><button class="btn small ${state.campaign.freeRolls ? 'on' : ''}" data-act="freeRolls">🎲 Players roll freely: ${state.campaign.freeRolls ? 'ON' : 'off'}</button></div>
    <div class="muted">Players tap an attack, spell or feature on their own hero, then a target. ${state.campaign.freeRolls ? 'It rolls at once.' : 'You get a request at the top of the screen: roll it as asked, with advantage or disadvantage, or say no.'} Your app does the rolling, so everyone sees the same card.</div>`;
  h += `<div class="row"><button class="btn ${ui.tableView ? 'on' : ''}" data-act="tableView">📺 Table view ${ui.tableView ? 'ON' : 'off'}</button></div>
    <div class="muted">Table view shows what players see — fog, no room secrets, no hidden traps or secret doors, no monster HP. Use it when the screen is cast to a TV.</div>
    ${sharePanel()}
    ${gfxPanel()}
    ${readerPanel()}
    ${booksPanel()}
    <h3>Save</h3><div class="muted">Autosaves in this browser. Export to move a delve between devices or keep backups. Your edited tables and creatures travel with the save.</div>
    <div class="row"><button class="btn" data-act="export">⬇ Export</button><label class="btn">⬆ Import<input type="file" accept=".json" data-edit="import" hidden></label><button class="btn small" data-act="startScreen">Start screen</button></div>
    <h3>Log</h3><div class="log">${logList()}</div>`;
  return h;
}

/* YOUR BOOKS — the DM's own compendium (game/library.js): import it, choose what kinds of material to use, look things up. */
function booksPanel(){
  const L = libraryState(), c = libraryCounts(), kinds = libraryKinds();
  let h = `<h3>📚 Your books</h3>`;
  if (!L.ready) return h + '<div class="muted">Opening…</div>';
  if (!L.mine) h += `<div class="muted">Import the compendium export from your character app (a <code>.prism</code> or <code>.json</code> file). It's converted and kept in <b>this browser only</b>: it never goes on the website or into the code. Its species, backgrounds, feats, subclasses and spells appear in the character creator, and on your players' phones once they join your table. Its creatures go in the Beasts tab, and everything can be looked up here.</div>${L.table ? '<div class="muted">This browser also has the books a table it joined shared with it.</div>' : ''}`;
  else h += `<div class="look"><b>${esc(L.mine.name)}</b> · imported ${esc(new Date(L.mine.at).toLocaleDateString())}<br>In use: ${c.spells} spells · ${c.species} species · ${c.backgrounds} backgrounds · ${c.feats} feats · ${c.subclasses} subclasses · ${c.monsters} creatures · ${c.items} magic items</div>
    <div class="row">${[['canon', 'Official books'], ['ua', 'Unearthed Arcana'], ['homebrew', 'Homebrew']].map(([k, l]) => `<button class="btn small ${L.mine.kinds.includes(k) ? 'on' : ''}" data-act="libKind" data-k="${k}">${L.mine.kinds.includes(k) ? '✓ ' : ''}${l} (${kinds[k] || 0})</button>`).join('')}</div>
    <div class="muted">Anything with the same name as one of the app's own (Fireball, Dwarf, Alert…) uses the app's version: that's the one the rules are wired to. Library spells roll what their description says plainly (a spell attack, a save, the dice, an area); the rest is for you to read and rule.</div>`;
  h += `<div class="row"><label class="btn small">${L.mine ? '⬆ Import again' : '⬆ Import your compendium'}<input type="file" accept=".prism,.json,application/json" data-edit="libImport" hidden></label>${L.mine ? '<button class="btn small danger" data-act="libRemove">Remove from this browser</button>' : ''}</div>`;
  return h;
}
// The rules, to read at the table: every spell, magic item, feat and class feature (and creature, for the DM), plus the DM's books.
const readerPanel = () => `<h3>📖 Look it up</h3><input class="txt" id="libQ" placeholder="${ui.role === 'dm' ? 'A spell, a magic item, a creature, a feat…' : 'A spell, a magic item, a feat, a feature…'}" value="${esc(ui.libQ || '')}"><div id="libHits">${libHits()}</div>`;
export function libHits(){
  const hits = ui.libHits = lookUp(ui.libQ || '', { creatures:ui.role === 'dm' });
  if (!ui.libQ) return '';
  return hits.length ? hits.map((x, i) => `<button class="btn pickrow" data-act="libRead" data-k="${i}"><span>${esc(x.n)}</span><span class="muted">${esc(x.kind)}</span></button>`).join('') : '<div class="muted">Nothing by that name.</div>';
}

/* GAME NIGHT — playing round one table (game/night.js): the TV, what it shows, read-alouds, faces, handouts,
   the turn timer, real dice, and the players' phones as hero cards. */
// Ask the table for a roll (game/asks.js): the form, then who has rolled (type or roll for anyone without a phone).
function askSection(){
  const F = ui.askForm ||= { check:'save:Dex', dc:13, secret:false, mode:'normal', who:null };
  const heroes = state.tokens.filter(t => t.kind !== 'monster' && t.floor === ui.floor && !t.dead && !t.flags?.gone);
  const who = F.who || new Set(heroes.filter(t => t.kind === 'pc').map(t => t.id)), A = currentAsk();
  const group = (kind, label) => `<optgroup label="${label}">${CHECKS.filter(c => c.kind === kind).map(c => opt(c.id, c.short, c.id === F.check)).join('')}</optgroup>`;
  let h = `<h4>🎲 Ask the table for a roll</h4>
    <div class="row"><select class="txt" style="flex:1" data-edit="askCheck">${group('save', 'Saving throws')}${group('skill', 'Skills')}${group('ability', 'Ability checks')}</select>
      <label class="muted">DC <input class="txt num" type="number" min="1" max="40" value="${F.dc ?? ''}" data-edit="askDc" placeholder="—"></label></div>
    <div class="row"><label class="muted"><input type="checkbox" data-edit="askSecret" ${F.secret ? 'checked' : ''}> secret DC</label>
      ${['normal', 'adv', 'dis'].map(m => `<button class="btn small ${F.mode === m ? 'on' : ''}" data-act="askMode" data-k="${m}">${m === 'adv' ? '▲ Adv' : m === 'dis' ? '▼ Dis' : 'Normal'}</button>`).join('')}</div>
    <div class="row">${heroes.map(t => `<span class="chip ${who.has(t.id) ? 'on' : ''}" data-act="askWho" data-id="${t.id}">${esc(t.name)}${Object.values(state.seats || {}).includes(t.id) ? ' 📱' : ''}</span>`).join('') || '<span class="muted">No heroes on this floor.</span>'}</div>
    <div class="row"><button class="btn small primary" data-act="askGo">🎲 Ask</button><span class="muted">📱 = it comes up on their phone; the rest, type in or roll below</span></div>`;
  if (A && !A.revealed) h += `<div class="card sel">${A.who.map(id => { const t = tokById(id), r = A.res[id];
      return `<div class="row"><span style="flex:1">${esc(t?.name || '?')}</span>${r ? `<span class="chip on">🎲 ${r.d20} → ${r.total}</span>` : `<input class="txt num" type="number" min="1" max="20" id="askIn-${id}" placeholder="d20"><button class="btn small" data-act="askEnter" data-id="${id}">✓</button><button class="btn small" data-act="askRoll" data-id="${id}" title="The app rolls for them">🎲</button>`}</div>`; }).join('')}
      <div class="row"><button class="btn small primary" data-act="askReveal">Reveal</button><button class="btn small" data-act="askCancel">Cancel</button></div></div>`;
  return h;
}
function nightTab(){
  const N = nightState(), n = screenCount(), room = partyRoom(), sess = SESSIONS.find(x => x.n === state.campaign.session);
  const seg = (act, k, on, label, title = '') => `<button class="btn small ${on ? 'on' : ''}" data-act="${act}" data-k="${k}" title="${esc(title)}">${label}</button>`;
  let h = `<h3>🕯 Game night</h3><div class="muted">For playing round one table: the map on the TV, your laptop running it, the players' phones as their hero cards (or no phones at all), and real dice.</div>
    <div class="row"><button class="btn small" data-act="chase" title="Someone runs, something follows: round by round (Codex's chase rules)">🏃 A chase</button><button class="btn small" data-act="horror" title="The dead rise, a friend falls, the Count arrives: Wisdom saves, and the marks fear leaves">😱 Horror check</button><button class="btn small" data-act="mobs" title="Thirty zombies, a village with torches: many fighting as one">👥 A mob</button></div>
    <div class="row"><button class="btn small" data-act="ledger" title="Field surveys, companions by the fire, bounties, supply runs and party votes">📒 The ledger</button><button class="btn small" data-act="ledger" data-k="vote" title="A question to the heroes' phones">🗳 A vote</button></div>
    <h4>📺 The table screen</h4>
    <div class="row"><button class="btn primary" data-act="ntOpen">📺 Open the table screen</button><span class="muted">${n ? `<b style="color:var(--candle)">${n} screen${n === 1 ? '' : 's'} connected</b>` : 'none connected'}</span></div>
    <div class="muted">A new window: drag it onto the TV or a second monitor and press ⛶ in its corner. It shows what the party sees (fog, no secrets): the turn order with the heroes' faces across the top, the party along the bottom, and a camera that follows the action and drifts slowly while they explore.</div>
    ${net.code ? `<div class="muted">On another device (a smart TV's browser, a tablet on the table): open <input class="txt" readonly id="ntLink" value="${esc(screenLink(net.code))}" style="width:100%"></div><div class="row"><button class="btn small" data-act="copy" data-k="ntLink">Copy the screen link</button>${scannable(screenLink(net.code)) ? `<button class="btn small" data-act="ntQr" title="A QR code for a tablet's camera">▦ QR</button>` : ''}<button class="btn small" data-act="ntJoin" title="The table's code and a QR on the screen, for players to scan as they sit down">📲 Join card on the screen</button></div>
      ${N.qr && scannable(screenLink(net.code)) ? `<div class="qrrow"><div class="qr">${qrSvg(screenLink(net.code))}</div><div class="muted">Scan with the tablet that will be the screen.</div></div>` : ''}` : `<div class="muted">To put the screen on another device instead (a smart TV's browser, a tablet), open the table first (Table tab); its link appears here.</div>`}
    <div class="row">${seg('ntMode', 'map', N.mode === 'map', '🗺 The map')}${seg('ntMode', 'dark', N.mode === 'dark', '🕯 Lights out', 'Black, one candle: for the moment before a reveal')}${seg('ntFollow', N.follow ? 'off' : 'on', N.follow, '🎥 Follow the action', 'The screen keeps whoever is acting in frame')}<button class="btn small" data-act="ntLook" title="The screen's camera goes where yours is (for a while)">👁 Show what I see</button></div>
    <h4>📜 Read aloud — on the screen</h4>
    <input class="txt" id="ntTitle" placeholder="A title (optional)" value="${esc(ui.ntTitle || '')}">
    <textarea class="txt" id="ntText" style="min-height:90px" placeholder="What they see, hear and smell… it fades in on the TV, big, by candlelight.">${esc(ui.ntText || '')}</textarea>
    <div class="row"><button class="btn small primary" data-act="ntNarrate">📜 Show on the screen</button><button class="btn small" data-act="ntClear">✕ Clear the screen</button></div>
    <div class="row">${room?.read ? `<button class="btn small" data-act="ntQuick" data-k="room" title="${esc(room.read)}">The room they're in: ${esc(room.name)}</button>` : ''}${sess?.open ? `<button class="btn small" data-act="ntQuick" data-k="open">Session ${sess.n}'s opening</button>` : ''}<button class="btn small" data-act="ntQuick" data-k="gaze">Strahd's Gaze</button></div>
    ${askSection()}
    <h4>🎭 Introduce someone</h4>
    <input class="txt" id="ntLine" placeholder="Their first words, or how they come in (optional)" value="${esc(ui.ntLine || '')}">`;
  const who = introducible();
  h += who.length ? who.slice(0, 14).map(t => `<div class="row"><span style="flex:1">${t.kind === 'npc' ? '🧑' : '👹'} ${esc(t.name)}</span><button class="btn small" data-act="ntIntro" data-id="${t.id}">🎭 Introduce</button></div>`).join('')
    : `<div class="muted">Nobody else on this floor. Roll an NPC in the Tokens tab: their forged face is what the table sees.</div>`;
  const phones = state.tokens.filter(t => t.kind === 'pc' && Object.values(state.seats || {}).includes(t.id));
  h += `<h4>🤫 Pass a note</h4>
    ${phones.length ? `<div class="row"><select class="txt" style="flex:1" id="ntNoteTo">${phones.map(t => opt(t.id, t.name, ui.ntNoteTo === t.id)).join('')}</select></div>
    <textarea class="txt" id="ntNote" style="min-height:60px" placeholder="For their eyes only: what their character alone sees, hears, or remembers…">${esc(ui.ntNote || '')}</textarea>
    <div class="row"><label class="muted"><input type="checkbox" id="ntNoteStrahd" ${ui.ntNoteStrahd ? 'checked' : ''}> in Strahd's voice</label><label class="muted"><input type="checkbox" id="ntNoteTell" ${ui.ntNoteTell ? 'checked' : ''}> the TV shows a note was passed</label></div>
    <div class="row"><button class="btn small primary" data-act="ntNoteSend">🤫 Pass it</button></div>`
    : `<div class="muted">Once players are on their phones (Table tab), you can slip one of them a note: it buzzes their phone, only they see it.</div>`}
    <h4>📜 Previously on…</h4>
    <div class="row"><button class="btn small" data-act="ntRecap" title="The story so far, from the log: put it in the read-aloud box above to trim, then show it">📜 Fill the read-aloud with the story so far</button></div>`;
  h += `<h4>🗺 Their map so far</h4><div class="row"><button class="btn small" data-act="ntChart" title="Only what the party has seen of this floor, inked on parchment">🗺 Show their map of this floor</button></div>
    <div class="muted">The chart they would have kept by candle: the ground they saw, the stairs they found, the rest left blank.</div>
    <h4>☕ A break</h4><div class="row"><button class="btn small" data-act="ntBreak" data-k="5" title="The TV shows the inn table and one tall candle that burns down over five minutes, with the time to be back: for the players at home too">☕ 5 minutes</button><button class="btn small" data-act="ntBreak" data-k="10">☕ 10 minutes</button><button class="btn small" data-act="ntBreak" data-k="15">☕ 15 minutes</button></div>
    <h4>👥 The company</h4><div class="row"><button class="btn small" data-act="ntCompany" title="Every hero's face in a gilt frame on a dark castle wall, their names and callings on brass plates, candles between: for the start or the end of a night">👥 Show the company</button><button class="btn small" data-act="printCompany" title="The same gallery on a landscape page to stand by the table">🖨 Print it</button></div>
    <h4>🌙 Tonight's moon</h4><div class="row"><button class="btn small" data-act="ntMoon" title="Tonight's moon large over the pines, its name and the night, and this moon's nights along the bottom with the skies they had">🌙 Show tonight's moon</button></div>`;
  h += `<h4>🖼 Handouts</h4><div class="row"><label class="btn small">⬆ Show a picture<input type="file" accept="image/*" data-edit="ntHandout" hidden></label></div>
    ${(ui.handouts || []).map((x, i) => `<div class="row"><span style="flex:1">${esc(x.title)}</span><button class="btn small" data-act="ntHand" data-k="${i}">Show again</button></div>`).join('')}
    <div class="muted">A letter, a map, a portrait: it fills the TV until you clear it. (Kept for this evening only.)</div>
    <h4>⏳ Turn timer</h4><div class="row">${[0, 30, 60, 90].map(s => seg('ntTimer', s, N.timer === s, s ? `${s} s` : 'Off')).join('')}</div>
    <div class="muted">A ring on the TV empties over each hero's turn. Nothing happens when it runs out; the table just knows.</div>
    <h4>🎲 Real dice</h4><div class="row"><button class="btn small ${realDice() ? 'on' : ''}" data-act="ntDice">🎲 Players roll real dice: ${realDice() ? 'ON' : 'off'}</button></div>
    <div class="muted">${realDice() ? 'When a hero attacks, you get twenty big buttons: tap what they rolled (or let the app roll). Players on their phones type their roll in with the attack. The app adds the bonuses, checks AC and cover, and rolls damage.' : 'Turn on to type in the d20 the players roll at the table instead of the app rolling it.'}</div>
    <h4>📱 Players' phones</h4>
    <div class="muted">Players join with the table code (Table tab), or by scanning the QR code there or on the TV's <b>📲 Join card</b>, and turn on <b>📇 Card only</b> in their Hero tab: no map on the phone (the TV has it), just their hero, big buttons, and a list of targets. The card keeps the phone's screen awake, as the TV screen does. Or skip the phones: you run the heroes from here.</div>
    <div class="row"><button class="btn small ${gfx.sfx || gfx.music ? '' : 'on'}" data-act="ntQuiet" title="Let the TV's speakers do the sound">🔇 Quiet this laptop</button></div>`;
  return h;
}
const newAtTable = () => net.host?.open && net.status === 'open' ? `<div class="row"><button class="btn small" data-act="newHeroAtTable">✚ Make a new character</button></div>` : '';
// 🤚 lines and veils on a player's own phone: their marks stay on this phone and go to the DM with no name on them
function myLinesVeils(){
  const L = myLv(), b = (i, k, label) => `<button class="btn small ${(L.marks[i] || 'fine') === k ? 'on' : ''}" data-act="lvMark" data-k="${i}:${k}">${label}</button>`;
  return `<details class="card"><summary><b>Lines and veils</b> <span class="muted">private: the DM sees what the table comes to, never who</span></summary>
    <div class="muted">A line: not in this game at all. A veil: it happens off screen.</div>
    ${VALLEY_SUBJECTS.map((s, i) => `<div class="trait">${esc(s)}<div class="row">${b(i, 'fine', 'Fine')}${b(i, 'veil', 'Veil')}${b(i, 'line', 'Line')}</div></div>`).join('')}
    ${L.extras.map((e, i) => `<div class="trait">${esc(e.t)} <span class="chip">${e.m === 'line' ? 'Line' : 'Veil'}</span> <button class="btn small" data-act="lvDel" data-k="${i}">Remove</button></div>`).join('')}
    ${L.extras.length < EXTRA_MAX ? `<div class="row"><input class="txt" id="lvText" maxlength="${EXTRA_LEN}" placeholder="Something else" style="flex:1"><button class="btn small" data-act="lvAdd" data-k="veil">Add as veil</button><button class="btn small" data-act="lvAdd" data-k="line">Add as line</button></div>` : ''}</details>`;
}

function heroTab(){
  const me = tokById(ui.myToken);
  let h = `<h3>Your hero</h3>`;
  if (net.join && net.status !== 'open') h += `<div class="card" style="border-color:var(--blood)"><div class="hd"><span class="nm">${net.status === 'closed' ? 'The DM closed the table' : net.status === 'lost' ? 'Lost the table' : 'Reconnecting to the table…'}</span></div>
    <div class="muted">${net.status === 'closed' ? 'Your heroes are saved in this browser.' : `Table ${esc(net.join.code)}. ${net.status === 'lost' ? 'It stopped answering.' : 'Your phone may have slept — this happens on its own.'}`}</div>
    <div class="row"><button class="btn small primary" data-act="rejoin">↻ Try again</button><button class="btn small" data-act="startScreen">Start screen</button></div></div>`;
  h += yardPillHTML();   // 🏮 the way back into the Lantern Yard while it's open (ui/yard.js)
  const others = (ui.tableChars || []).filter(c => c.id !== me?.charId);
  // the hero they played here last time, first (net/passport.js: only if this is the same table, and still theirs)
  const again = !me && net.join && suggestHero({ expected:expectedTable(net.join.code, net.join.expect), actual:net.tableMeta?.id, owned:others.map(c => c.id) });
  if (again) others.sort((a, b) => (b.id === again) - (a.id === again));
  const picker = others.length ? `<div class="muted">${me ? 'Your other characters at this table:' : 'Your characters at this table — who are you playing tonight?'}</div><div class="row">${others.map(c => `<button class="btn small${me ? '' : c.id === again || !again ? ' primary' : ''}" data-act="pickChar" data-id="${c.id}">${c.id === again ? '▶ ' : ''}${esc(c.name)} · ${esc(classLine(c))}${c.id === again ? ' again' : ''}</button>`).join('')}</div>` : '';
  if (!me) h += `<div class="muted">${net.host?.open ? (others.length ? '' : 'Connected. Waiting for the DM to seat you — or make your character now.') : 'Connecting to the table…'}</div>` + picker + newAtTable();
  else if (me.flags.taken) h += `<div class="card"><div class="fam-seep">☣ The Seep has taken ${esc(me.name)}. Wait for the DM.</div></div>`;
  else {
    const turn = currentTurn()?.id === me.id, st = onStairs(me);
    const sheet = ui.myHeroId && myHero(ui.myHeroId);
    h += `<div class="card sel"><div class="hd"><span class="dot" style="color:${me.color};background:${me.color}"></span><span class="nm">${esc(me.name)}${me.dead ? ' ✝' : ''}</span></div>
      <div class="stat">AC ${me.ac} · HP ${me.hp}/${me.maxHp} · Speed ${me.speed} ft${state.combat.active ? ` · moved ${(me.moved || 0) * 5} ft` : ''}</div>${hpBar(me, true)}
      ${me.conds?.length ? `<div>${condChips(me, false)}</div>` : ''}${resChips(me, false)}
      <div class="row">${ui.cardOnly ? '' : `<button class="btn small" data-act="sel" data-id="${me.id}">Select & show moves</button>`}<button class="btn small" data-act="search">🔍 Search</button>${st ? `<button class="btn small primary" data-act="stairs">${esc(exitLabel(state.floors[me.floor], st))}</button>` : ''}${turn ? `<button class="btn small primary" data-act="endMyTurn">End my turn</button>` : ''}</div></div>`;
    h += `<div class="row"><button class="btn small ${ui.cardOnly ? 'on' : ''}" data-act="cardOnly" title="At an in-person game, when the TV shows the map: no map on this phone, just your hero as a big card">📇 Card only${ui.cardOnly ? ': ON' : ' (we\'re at the table)'}</button>${hh.table === false ? '<button class="btn small" data-act="hhTable" title="Hold the phone like a pocket console: the map on its screen, the rest of it the controller">🕹 Handheld</button>' : ''}</div>`;
    if (ui.cardOnly) h += cardHTML(me);
    if (ui.notes?.length) h += `<details class="card"><summary>🤫 Notes for you (${ui.notes.length})</summary>${ui.notes.map(n => `<div class="look" ${n.strahd ? 'style="color:#f0b0b0"' : ''}>${esc(n.text)}</div>`).join('')}</details>`;
    if (sheet) h += sheetHTML(sheet) + packHTML(sheet) + `<div class="row"><button class="btn small" data-act="editHero" data-id="${sheet.id}">✎ Edit / level up</button>${net.host?.open ? `<button class="btn small" data-act="vwOpen" data-id="${sheet.id}" title="What ${esc(sheet.name)} says when they hit, miss, cast or fall: you write it, the DM approves it">🗣 Your voice</button>` : ''}</div>`;
    h += picker + newAtTable();
    if (!ui.cardOnly) h += `<div class="muted">${state.combat.active ? (turn ? '<b style="color:var(--candle)">It is your turn.</b> Tap a glowing tile to move.' : 'Combat — wait for your turn to move.') : 'Exploring — tap your hero, then a glowing tile.'}<br>Tap a door next to you to open it. Long-press or use ◎ to ping a spot for everyone.</div>`;
  }
  // 🤚 the X-card: tells the DM, and never who (engine/safety-tools.js)
  if (net.join && net.status === 'open') h += `<div class="row"><button class="btn small" data-act="xcard" title="If anything in the game is too much, tap this. The DM is told the moment should be skipped or changed, and not who tapped it. No one asks why.">🤚 X-card</button><span class="muted">Too much? Tap it. Only the DM hears, and not who.</span></div>` + myLinesVeils();
  h += readerPanel() + gfxPanel() + `<h3>Log</h3><div class="log">${logList(25)}</div>`;
  return h;
}

function storyTab(){
  const C = state.campaign, s = SESSIONS.find(x => x.n === C.session) || SESSIONS[0], done = C.done[s.n] || {};
  const name = id => BEST[id]?.name || id;
  let h = `<h3>${esc(CAMPAIGN.name)}</h3><div class="muted"><i>${esc(CAMPAIGN.tagline)}</i> · ${esc(CAMPAIGN.levels)}</div>
    <div class="sessbar">${SESSIONS.map(x => `<span class="chip ${x.n === s.n ? 'on' : ''}" data-act="session" data-k="${x.n}" title="${esc(x.title)}">${x.n}</span>`).join('')}</div>
    <div class="card sel"><div class="poster-thumb" data-act="posterTv" data-k="${s.n}" title="Show this title card on the table screen">${sessionPoster(s, { w:640, h:360 })}</div><div class="hd"><span class="nm">Session ${s.n} · ${esc(s.title)}</span></div>
      <div class="stat">Level <b>${esc(s.level)}</b> · ${esc(s.length)} · start at Gaze <b>${s.gaze}</b> <button class="btn small" data-act="sessGaze" data-k="${s.n}">Set Gaze ${s.gaze}</button></div>
      ${placesForSession(s.n).length ? `<div class="trait"><b>Where.</b> ${placesForSession(s.n).map(p => `<span class="chip" data-act="valleyGo" data-k="${p.id}">🧭 ${esc(p.name)}</span>`).join('')} <span class="muted">— plan the road in the Valley tab</span></div>` : ''}
      <div class="trait"><b>Hook.</b> ${esc(s.hook)}</div>
      <div class="row"><button class="btn small" data-act="ntTonight" data-k="${s.n}" title="To open the night: this session's title card across the TV, the day and moon in the valley, and the company's faces in gilt medallions along the bottom">📺 Tonight</button></div>
      ${SESSIONS.some(x => x.n > s.n) ? `<div class="row"><button class="btn small" data-act="ntNext" data-k="${s.n}" title="For the end of the night: the next session's title card in a gilt frame on the TV, its hook as a teaser, and when you meet again">📺 Next time…</button><button class="btn small" data-act="printInvites" data-k="${s.n}" title="Postcards for the next session, one for each hero: its title card on the front; on the back its hook, when and where, a painted stamp and lines for an address. To hand round, or post to the players at home">🖨 Invitations</button></div>` : ''}
      <div class="trait">${esc(s.premise)}</div>
      <div class="trait"><b>From your book.</b> ${esc(s.book)}</div>
      <div class="trait fam-seep"><b>Flood Edition.</b> ${esc(s.flood)}</div>
      <div class="look">${esc(s.open)}</div>
      <div class="row"><button class="btn small primary" data-act="readOpen" data-k="${s.n}">📜 Read the opening to the table</button><button class="btn small" data-act="posterTv" data-k="${s.n}" title="The painted title card, full screen on the TV">🎬 Title card on the TV</button></div></div>`;
  s.scenes.forEach((sc, k) => {
    h += `<div class="card"><div class="hd"><span class="nm">${esc(sc.t)}</span></div>
      ${sc.beats.map((b, i) => `<label class="beat"><input type="checkbox" data-edit="beat" data-k="${s.n}" data-id="${k}.${i}" ${done[`${k}.${i}`] ? 'checked' : ''}><span>${esc(b)}</span></label>`).join('')}
      ${sc.delve ? (() => { const st = mapStatus(sessionKey(s.n, k)), nm = esc((TEMPLATES.find(t => t.id === sc.delve.template) || {}).name || sc.delve.template);
        return `<div class="row">${st === 'here' ? `<span class="chip on">▦ ${nm} — on the table</span>` : `<button class="btn small primary" data-act="sessDelve" data-k="${s.n}" data-id="${k}">▦ ${st === 'shelf' ? 'Back to' : 'Build'}: ${nm}</button>`}</div><div class="muted">${esc(sc.delve.note || '')} The party comes along; the map you leave is kept in the Maps tab.</div>`; })() : ''}
      ${sc.enc ? `<div class="row"><button class="btn small seep" data-act="sessEnc" data-k="${s.n}" data-id="${k}">⚔ Place: ${esc(sc.enc.label)}</button><span class="muted">${sc.enc.group.map(([b, n]) => `${n} ${esc(name(b))}`).join(', ')} · ${sc.enc.where === 'party' ? 'near the party' : sc.enc.where === 'nest' ? 'in a nest or lair' : 'in a room'}</span></div>` : ''}
    </div>`;
  });
  if (handoutsFor(s.n).length) h += `<div class="card"><div class="hd"><span class="nm">📜 Handouts</span></div><div class="handout-row">${handoutsFor(s.n).map(o => `<div class="handout-pick"><div class="handout-thumb">${handoutSVG(o.id)}</div><div class="muted">${esc(o.note)}</div><button class="btn small" data-act="artHandout" data-k="${o.id}">📜 Send: ${esc(o.title)}</button></div>`).join('')}</div></div>`;
  h += `${s.npcs?.length ? `<div class="trait"><b>Faces.</b> ${s.npcs.map(id => esc(CAST.find(c => c.id === id)?.name || id)).join(' · ')}</div>` : ''}
    ${s.loot?.length ? `<div class="trait"><b>Loot.</b> ${s.loot.map(esc).join(' · ')}</div>` : ''}
    <div class="trait"><b>Clocks (suggested).</b> ${Object.entries(s.tick || {}).map(([k, v]) => `${esc(CLOCKS.find(c => c.id === k)?.label || k)} ${v > 0 ? '+' : ''}${v}`).join(' · ') || '—'} ${Object.keys(s.tick || {}).length ? `<button class="btn small" data-act="sessTicks" data-k="${s.n}">Apply</button>` : ''}</div>
    <div class="trait"><b>End on.</b> ${esc(s.ending)} <button class="btn small" data-act="readEnd" data-k="${s.n}">📜 Read</button></div>
    <div class="trait"><b>Level.</b> ${esc(s.levelUp)}</div>
    ${bondsDesk(C, s.n)}${beaconDesk(s.n)}${lakeDesk(s.n)}${yesterDesk(s.n)}${krezkDesk(s.n)}${wineryDesk(s.n)}${safetyDesk(C, s.n)}
    <textarea class="txt" placeholder="Session notes — what changed, who saw them, what the Count now knows…" data-edit="sessNotes" data-k="${s.n}">${esc(C.notes[s.n] || '')}</textarea>
    <div class="row"><button class="btn small" data-act="printSess" data-k="${s.n}">🖨 Print this session</button><button class="btn small" data-act="printAll">🖨 All sessions</button><button class="btn small" data-act="printLedger" data-id="${s.n}" title="One page to fill in by hand while this session is played: who came, where the Gaze began and ended, the clocks to pencil in, faces met, places gone, and a line of last time for next week">🖨 Night's ledger</button></div>
    ${handoutsFor(s.n).length ? `<div class="row"><button class="btn small" data-act="printHandouts" data-id="${s.n}" title="This session's handouts alone, one to a landscape page with nothing of yours on it, to pass across the table">🖨 Handouts for the players</button><button class="btn small" data-act="printHandouts" data-k="sofar" data-id="${s.n}" title="Every handout from Session 0 up to this one">🖨 Every handout so far</button></div>` : ''}
    <h3>The Dark Lord desk</h3>
    <div class="row"><label>Day</label><input class="txt" style="flex:1" value="${esc(C.day)}" data-edit="camp" data-f="day"></div>
    <div class="row"><label>Weather</label><input class="txt" style="flex:1" value="${esc(C.weather)}" data-edit="camp" data-f="weather" title="Write your own and it stands until the next day; or let the valley's weather run"></div>
    ${weatherDesk(C)}
    <h4>Clocks</h4>
    ${CLOCKS.map(c => `<div class="clkrow"><span class="grow" title="${esc(c.full)}">${esc(c.label)}</span><button class="btn small" data-act="clock" data-k="${c.id}" data-id="-1">−</button><span class="clock-art" title="${C.clocks[c.id] || 0} of ${c.max}">${clockSVG(c, C.clocks[c.id] || 0, { size:34 })}</span><span class="clk-n">${C.clocks[c.id] || 0}/${c.max}</span><button class="btn small" data-act="clock" data-k="${c.id}" data-id="1">+</button></div>`).join('')}
    <div class="row"><button class="btn small" data-act="printTrackers" title="The Count's Gaze as ten painted eyes to slide a coin along, and the seven clocks as pale dials to shade in pencil, on one page. What is ticked now comes out tinted">🖨 Gaze and clocks on paper</button></div>
    <div class="muted">Patience full: he arrives. Bloom fills a quarter: his Gaze +1. Riot full: the square burns. Salt runs out: the unburied dead rise Seeded.</div>
    ${armsDesk(C)}
    <h4>Roll the night</h4>
    <div class="row">${['omen', 'road', 'dinner', 'rumor', 'stain'].map(k => `<button class="btn small" data-act="night" data-k="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}<button class="btn small" data-act="printSlips" title="Every rumour and omen the story has reached so far, each on a slip with its night painting, to cut apart and hand across the table">🖨 Whispers and omens</button></div>
    ${C.lastNight ? `${nightKindOf(C.lastNight) ? `<div class="fortune-art">${nightSVG(nightKindOf(C.lastNight), { w:340, seed:hashText(C.lastNight) })}</div>` : ''}<div class="look">${esc(C.lastNight)}</div><div class="row"><button class="btn small" data-act="shareNight">Show the table</button></div>` : ''}
    <h4>Counsel</h4><div class="look">${esc(C.counsel || 'Draw a card.')}</div><div class="row"><button class="btn small" data-act="night" data-k="counsel">Draw another</button></div>
    <h4>The fortune</h4><div class="fortune-art">${fortuneSpreadSVG(FORTUNE.filter(f => (C.fortune[f.id] || '').trim()).map(f => f.id), { w:340 })}</div><div class="muted">Write down what the cards said, so it is never lost. A card turns face up once it has words.</div>
    <div class="row"><button class="btn small" data-act="showFortune">Show the table the spread</button><button class="btn small" data-act="printFortune" title="The five cards to cut, fold and glue for a reading with real cards, and slips with what each one said">🖨 Print the cards</button></div>
    ${FORTUNE.map(f => `<div class="row"><label style="width:120px">${esc(f.label)}</label><input class="txt" style="flex:1" value="${esc(C.fortune[f.id] || '')}" data-edit="fortune" data-k="${f.id}"></div>`).join('')}
    <h4>Places</h4><div class="placegrid">${PLACES.map(p => `<label>${esc(p.name)}<select class="txt" data-edit="place" data-k="${p.id}">${PLACE_STATES.map(st => opt(st, st, (C.places[p.id] || 'quiet') === st)).join('')}</select></label>`).join('')}</div>
    <h4>How the Bloom hunts</h4><div class="trait">${CAMPAIGN.seeded}</div><div class="trait">${CAMPAIGN.salt}</div>
    <div class="trait"><b>Tell before initiative.</b> Sweet rot. A cough that is not a cough. Flies that will not land. The Count's wolves will not enter the square.</div>
    <h4>Faces</h4><div class="row"><button class="btn small" data-act="printFaces" title="Every face on a card for behind the screen: what they want, fear and answer to, how they talk, and what happens if they die">🖨 DM face cards</button></div>
    ${CAST.map(c => `<details class="card"><summary><span class="face-thumb">${portraitSVG(c.id, { w:68, plate:false })}</span><b>${esc(c.name)}</b> <span class="muted">${esc(c.look)}</span></summary>
      <div class="face-big">${portraitSVG(c.id, { w:240 })}</div>
      <div class="row"><button class="btn small primary" data-act="faceIntro" data-k="${c.id}" title="Their painted portrait on the TV, and a card on the players' phones">🎭 Introduce</button><button class="btn small" data-act="printFace" data-k="${c.id}" title="Their card for the players to keep: portrait, name and lines for what they learn">🖨 Player card</button></div>
      <div class="trait"><b>Want</b> ${esc(c.want)}</div><div class="trait"><b>Fear</b> ${esc(c.fear)}</div><div class="trait"><b>Lever</b> ${esc(c.lever)}</div><div class="muted">${esc(c.line)} — ${esc(c.die)}</div></details>`).join('')}
    <h4>Pillars</h4>${CAMPAIGN.pillars.map(p => `<div class="trait">• ${esc(p)}</div>`).join('')}`;
  return h;
}

// Session 0's bonds, written down round the table and kept for the payoffs (session 11 serves each smell of home)
// 🤚 the table's lines and veils as the phones marked them: what it comes to, never who (engine/safety-tools.js)
function safetyDesk(C, n){
  const T = safetyTally(C.safety);
  if (n !== 0 && !T.phones) return '';
  const tag = r => r.call === 'line' ? `<span class="chip" style="color:#f0a0a0">Line${r.line > 1 ? ` ×${r.line}` : ''}</span>` : `<span class="chip">Veil${r.veil > 1 ? ` ×${r.veil}` : ''}</span>`;
  const marked = [...T.rows.filter(r => r.call), ...T.extras.map(e => ({ ...e, line:1, veil:1 }))];
  return `<details class="card" ${n === 0 ? 'open' : ''}><summary><b>🤚 Lines and veils</b> <span class="muted">${T.phones ? `from ${T.phones} phone${T.phones > 1 ? 's' : ''}, no names` : 'players mark them on their phones'}</span></summary>
    ${marked.length ? marked.map(r => `<div class="trait">${tag(r)} ${esc(r.label)}</div>`).join('') : `<div class="muted">${T.phones ? 'Everything is marked fine so far.' : 'Nothing marked yet. Each player has a private list under their hero; it reaches you with no name on it.'}</div>`}
    <div class="row"><button class="btn small" data-act="ntSafety" title="The lines struck through and the veils behind a drape, on the TV. No names, no counts">📺 Show the table</button><button class="btn small" data-act="printSafety" data-k="agreed" title="The X-cards and the sheet with the table's marks already ticked">🖨 As agreed</button></div></details>`;
}

// Session 16's beacon, for the TV: the three paintings of the night the dead order's fire is lit (engine/beacon-art.js)
function beaconDesk(n){
  if (n !== 16) return '';
  return `<div class="card"><div class="hd"><span class="nm">🔥 The beacon</span></div><div class="muted">On the TV when the moment comes: the cage dark on its ridge, the fire that burns wet, and the whole valley seeing it from the lake.</div>
    <div class="row"><button class="btn small" data-act="ntBeacon" data-k="dark" title="The burned hall on its ridge in falling snow, the iron cage at the top of the tower empty and black">📺 The beacon is dark</button><button class="btn small" data-act="ntBeacon" data-k="lit" title="The cage blazing white-gold and blue, the snow turning to sparks in the light, a beam thrown out over the valley. Logged">📺 The beacon burns</button><button class="btn small" data-act="ntBeacon" data-k="afar" title="From the lake shore: the beacon a star on the far ridge, its light laid across the water, the castle far off (its eye open from Gaze 6)">📺 Seen across the valley</button></div></div>`;
}

// Sessions 18 and 19's lake, for the TV: the night the water turns over (engine/lake-art.js)
function lakeDesk(n){
  if (n !== 18 && n !== 19) return '';
  return `<div class="card"><div class="hd"><span class="nm">🌊 The lake</span></div><div class="muted">Lake Zarovich on the TV: so still it holds the sky, then something breathing in far out, then the water turning over.</div>
    <div class="row"><button class="btn small" data-act="ntLake" data-k="still" title="The lake holding the whole sky: stars, the castle on its pillar, Vallaki's lights, all again upside down in the water">📺 The lake holds the sky</button><button class="btn small" data-act="ntLake" data-k="breath" title="Far out, the reflected stars go out in a ring and come back crooked, as if something very large has breathed in">📺 Something breathes in</button><button class="btn small" data-act="ntLake" data-k="turns" title="A great slow spiral opening in the middle of the lake, mist off its lip, a cold green light from very far down. Logged">📺 The water turns over</button></div></div>`;
}

// Session 17's hill, for the TV (engine/yester-art.js)
function yesterDesk(n){
  if (n !== 17) return '';
  return `<div class="card"><div class="hd"><span class="nm">🌳 Yester Hill</span></div><div class="muted">The hill on the TV: green to the knee round a tree that breathes, its heart opened, and the hill gone grey.</div>
    <div class="row"><button class="btn small" data-act="ntYester" data-k="bloom" title="The bare hill gone green, flowers opening and closing, the Bloom grafted into the tree in swollen pink flowers, the singers round it hand in hand">📺 The hill is green</button><button class="btn small" data-act="ntYester" data-k="heart" title="The graft cut back and the bark opened on the tree's own green heart, glowing">📺 The heart is still green</button><button class="btn small" data-act="ntYester" data-k="grey" title="The heart taken: the hill grey again, the flowers shut, the singers on their knees. Logged">📺 The hill goes grey</button></div></div>`;
}

// Session 12's vineyard, for the TV (engine/winery-art.js)
function wineryDesk(n){
  if (n !== 12) return '';
  return `<div class="card"><div class="hd"><span class="nm">🍇 The Wizard of Wines</span></div><div class="muted">The vineyard on the TV: the rows in the rain, the vats where the Bloom has come up, and the morning the vintage is saved.</div>
    <div class="row"><button class="btn small" data-act="ntWinery" data-k="vines" title="Rows of dark vines down the slope in the rain, the press house at the top with every shutter barred">📺 The vines</button><button class="btn small" data-act="ntWinery" data-k="cellar" title="The vats by lantern light, pink growth on the staves, rings on the must as if it were singing">📺 The vats</button><button class="btn small" data-act="ntWinery" data-k="saved" title="The morning after: casks roped onto a wagon for Krezk, smoke from the chimney">📺 The vintage saved</button></div></div>`;
}

// Session 13's village, for the TV (engine/krezk-art.js)
function krezkDesk(n){
  if (n !== 13) return '';
  return `<div class="card"><div class="hd"><span class="nm">⛪ Krezk</span></div><div class="muted">The walled village on the TV: the gate that opens for wine, the pool by the chapel, the abbey on its crag.</div>
    <div class="row"><button class="btn small" data-act="ntKrezk" data-k="gate" title="The old wall shut in daylight, a face over the top looking at the bottles, the gate opened exactly wide enough for one">📺 The gate</button><button class="btn small" data-act="ntKrezk" data-k="pool" title="The pool by the chapel, perfectly clear, the chapel held in it and a pale light on the bottom">📺 The pool</button><button class="btn small" data-act="ntKrezk" data-k="abbey" title="The abbey on its crag above the village at dusk, one window lit, the long stair up the rock">📺 The abbey above</button></div></div>`;
}

function bondsDesk(C, n){
  const pcs = state.tokens.filter(t => t.kind === 'pc').map(t => t.name), B = C.bonds || {};
  const rows = bondRows(pcs, B), wrote = rows.some(r => BOND_FIELDS.some(f => r[f.id]));
  if (n === 11){
    const courses = dinnerCourses(pcs, B);
    return `<div class="card"><div class="hd"><span class="nm">🍷 Under the silver covers</span></div>${courses.length
      ? courses.map(c => `<div class="trait"><b>${esc(c.name)}.</b> ${esc(c.home)}</div>`).join('')
      : '<div class="muted">No smells of home written down. Ask each player now, quietly, before the first cover comes up.</div>'}
      <div class="row"><button class="btn small" data-act="ntDinner" title="The long table in the great hall on the TV: a silver cover at every hero's place, Ireena among them, the empty chair at the head. Every cover down">📺 Set the table</button>${pcs.filter(p => !(ui.dinnerLifted || []).includes(p)).map(p => `<button class="btn small" data-act="ntDinner" data-k="${esc(p)}" title="Lift ${esc(p)}'s cover on the TV: steam rises, and what was under it reads across the bottom">📺 Lift ${esc(p)}'s cover</button>`).join('')}</div>
      <div class="row"><button class="btn small" data-act="printDinner" title="Place cards to fold into tents for each hero, Ireena and the empty chair, and a silver cover for each hero's plate with their smell of home on the back">🖨 Place cards and covers</button></div></div>`;
  }
  if (n !== 0 && !wrote) return '';
  if (!rows.length) return `<div class="muted">🤝 Bonds: put the heroes on the table and their rows appear here to fill in.</div>`;
  return `<details class="card" ${n === 0 ? 'open' : ''}><summary><b>🤝 Bonds from Session 0</b> <span class="muted">kept for later sessions</span></summary>
    <div class="row"><button class="btn small" data-act="printBonds" title="A card for each player to fill in by hand at Session 0: the six questions with room to write, four to a page">🖨 Blank bond cards</button>${wrote ? '<button class="btn small" data-act="printBonds" data-k="filled" title="Each hero\'s bonds as written down here, a card each">🖨 Bonds as written</button>' : ''}</div>
    ${rows.map(r => `<div class="trait"><b>${esc(r.name)}</b>${BOND_FIELDS.map(f => `<div class="row"><label style="width:120px" title="${esc(f.hint)}">${esc(f.label)}</label><input class="txt" style="flex:1" placeholder="${esc(f.hint)}" value="${esc(r[f.id])}" data-edit="bond" data-k="${esc(r.name)}" data-f="${f.id}"></div>`).join('')}</div>`).join('')}</details>`;
}

// Arc II (sessions 11–19): the arms against the Undertow, ticked off as the party wins them
function armsDesk(C){
  if (!CAMPAIGN.arms?.length) return '';
  const held = C.arms || {}, r = armsReport(CAMPAIGN.arms, held);
  if (C.session < 11 && !r.have.length) return '';
  return `<h4>Against the Undertow</h4><div class="arms-shelf">${armsShelfSVG(CAMPAIGN.arms, held, { w:340 })}</div><div class="muted">${esc(r.line)}</div><div class="row"><button class="btn small" data-act="printItems" data-k="relics" title="All six arms as cards on velvet, four to a page, to hand across the real table when the party wins one">🖨 Relic cards</button></div>
    ${CAMPAIGN.arms.map(a => `<label class="beat"><input type="checkbox" data-edit="arm" data-k="${a.id}" ${held[a.id] ? 'checked' : ''}><span><b>${esc(a.name)}</b> <span class="chip" data-act="session" data-k="${a.where}" title="Open session ${a.where}">${a.where}</span> ${esc(a.does)}</span></label>`).join('')}`;
}

export function renderPanel(){
  if (!state) return;
  $('#panel').classList.toggle('closed', !ui.panelOpen);
  const body = $('#tabBody'), scroll = renderPanel.last === ui.tab ? body.scrollTop : 0; renderPanel.last = ui.tab;
  const tabs = { story:storyTab, valley:valleyTab, tokens:tokensTab, bestiary:bestiaryTab, dungeon:dungeonTab, build:buildTab, gaze:gazeTab, table:tableTab, night:nightTab, hero:heroTab,
    map:playerMapTab,
    log:() => `<h3>What has happened</h3><div class="log" style="max-height:none">${logList()}</div>` };
  body.innerHTML = inkLead((tabs[ui.tab] || tokensTab)());   // the leading emoji on its buttons and headings, inked
  body.scrollTop = scroll;
}
export { CONDITIONS, BEST };

// Build tab → Selected room: a set piece (engine/vaults.js) for a plain room, from those that fit it either way round.
function setPieceRow(r){
  if (r.vault) return `<div class="muted">🏛 Set piece: ${esc(VAULTS.find(v => v.id === r.vault)?.name || r.vault)} (undo takes it out)</div>`;
  if (r.shape) return '';
  const fit = VAULTS.filter(v => { const p = parseVault(v); return (p.w <= r.w && p.h <= r.h) || (p.h <= r.w && p.w <= r.h); });
  if (!fit.length) return `<div class="muted">🏛 No set piece fits a room this small (most need 7×9).</div>`;
  return `<div class="row"><select class="txt" id="setPieceSel" title="A hand-designed set piece: its own layout, furniture and read-aloud">${fit.map(v => opt(v.id, v.name, false)).join('')}</select>
    <button class="btn small" data-act="setPiece" data-id="${r.id}">🏛 Set piece</button></div>`;
}

// The Dark Lord desk: what the valley's weather means at the table, and the next three days (game/weather.js).
function weatherDesk(C){
  if (C.weatherHand || !C.wx) return `<div class="row"><span class="muted grow">${C.weatherHand ? 'Your own weather: it stands until the next day.' : 'The valley\'s weather runs with its clock.'}</span><button class="btn small" data-act="valleyWeather" title="The valley's own weather for this day and hour">🌦 The valley's weather</button></div>`;
  const days = outlook(3), V = C.valley || {};
  const now = skySVG({ ...C.wx, hour:V.hour ?? 12, gaze:state.dread, moon:V.day ? moonPhase(V.day) : null }, { w:320 });   // the sky now, painted, and the next three days as tiles
  const next = days.map(w => `<span class="wx-tile">${skySVG({ ...w, gaze:state.dread }, { w:96 })}<span>${esc(w.label)}</span></span>`).join('');
  return `<div class="wx-now">${now}</div><div class="muted">🌦 ${esc(C.wx.desc)}</div>${V.day ? `<div class="muted">🌙 ${esc(moonLine(V.day))}${V.day % 28 === 15 ? '. The full moon is up tonight.' : ''}</div>` : ''}${next ? `<div class="muted">Next three days:</div><div class="wx-tiles">${next}</div>` : ''}`;
}

// Build tab → Selected room: a puzzle (game/puzzles.js) for the heroes standing in it to work from their phones.
function puzzleRow(r){
  const p = puzzleIn(ui.floor, r.id);
  if (p) return `<div class="row"><span class="muted grow">🧩 ${esc(p.name)}${p.state?.solved ? ' (solved)' : p.door != null ? ' · holds the door shut' : ''}</span><button class="btn small" data-act="openPuzzle" data-id="${esc(p.id)}">Open</button></div>`;
  return `<div class="row"><select class="txt" id="pzKind" title="A puzzle the heroes in this room work from their phones">${PUZZLE_KINDS.map(k => opt(k.id, k.name, false)).join('')}</select>
    <select class="txt" id="pzDiff" style="width:auto">${opt('1', 'Easy', false)}${opt('2', 'Fair', true)}${opt('3', 'Hard', false)}</select>
    <button class="btn small" data-act="setPuzzle" data-id="${r.id}" title="Locks the room's nearest door until it's solved">🧩 Puzzle</button></div>`;
}

// Maps tab: the floor's site, as planned (engine/sites.js): who holds it, the hook, the twist, the locks and their keys.
function siteCard(f){
  const S = f.site; if (!S) return '';
  const name = id => f.rooms.find(r => r.id === +id)?.name || '?';
  const locks = (S.locks || []).filter(l => l.kind !== 'secret' || !l.existing);
  return `<h4>🏰 The site: ${esc(S.name)}</h4><div class="card"><div class="muted">${esc(S.blurb || '')}</div>
    <div class="trait"><b>Who holds it.</b> ${S.factions.map(x => `${esc(x.name)} <span class="muted">(${esc(x.attitude)}: ${esc(x.goal)})</span>`).join('; ')}</div>
    <div class="trait"><b>Hook.</b> ${esc(S.hook)}</div>
    <div class="trait"><b>The way through.</b> ${S.route.map(name).map(esc).join(' → ')}${S.climax != null ? ` <span class="muted">(climax: ${esc(name(S.climax))})</span>` : ''}</div>
    ${locks.length ? `<div class="trait"><b>Locks.</b> ${locks.map(l => `${esc(name(l.a))} ↔ ${esc(name(l.b))}: ${esc(l.kind)}${l.key ? `, ${esc(l.key.name)} in ${esc(name(l.key.in))} (${esc(l.key.how)})` : ''}`).join('; ')}</div>` : ''}
    <div class="trait"><b>Twist.</b> ${esc(S.twist)}</div>
    ${f.garrison ? `<div class="trait"><b>The garrison.</b> ${f.garrison.groups.length} groups; ${f.garrison.groups.filter(g => g.alert >= 2).length} alert. ${f.garrison.groups.map(g => `${esc(name(g.room))} (${esc(g.posture)}${g.alert ? `, alert ${g.alert}` : ''})`).join(', ')}</div>` : ''}
    <div class="row"><button class="btn small" data-act="sitePrint">🖨 The site's page</button>${f.garrison ? `<button class="btn small" data-act="garrisonArrive" title="Bring in the groups on their way">⚔ Bring arrivals in</button>` : `<button class="btn small primary" data-act="stockSite" title="The plan's fights become creatures in their rooms: guards, sleepers, a lair, patrols. A fight then raises the alarm along the floor.">⚔ Stock the site</button>`}</div></div>`;
}

// A room's hoard in a line: its worth, its things, its keys (and the Count's own marked item).
function hoardText(h){
  const things = [...(h.items || []).map(i => `${i.n}${i.counts ? ' ⚠ his' : ''}${i.spoiled ? ' (spoiled)' : ''}`), ...(h.art || []).map(a => a.desc), ...(h.keys || []).map(k => `🗝 ${k.name}${k.how === 'carried' ? ' (carried)' : ''}`)];
  return esc(`${hoardValue(h)} gp${things.length ? ': ' + things.join('; ') : ''}`);
}

// Maps tab: the buildings on this map, each with its inside to go into (game/interiors.js).
// 🕳 Hidden refuges (game/refuges.js): hide one on this floor, give its clue, search, go in; inside, the way back out.
function refugeCard(){
  if (refugeVisit()) return `<h4>🕳 ${esc(state.meta.name)}</h4><div class="card"><div class="muted">A hidden refuge. Bring a hero back to the way in, then:</div><div class="row"><button class="btn small" data-act="refugeOut">↩ Back out</button></div></div>`;
  const s = refugeHere();
  if (!s) return `<h4>🕳 Hidden refuge</h4><div class="card"><div class="muted">Somewhere people hid from the Count, under this floor. Hide one here:</div><div class="row">${REFUGE_KINDS.map(k => `<button class="btn small" data-act="refugeHide" data-k="${k}">${{ road:'Under the road', house:'Behind a wall', roots:'Through the roots', cave:'Down the rock' }[k] || k}</button>`).join('')}</div></div>`;
  return `<h4>🕳 ${esc(s.name)}</h4><div class="card"><div class="muted">${s.found ? 'Found: its way in is on the map.' : `Hidden${s.heard ? ' (they have the clue)' : ''}, at ${s.position.x},${s.position.y}.`}${s.visited ? ' They have been inside.' : ''}</div>
    <div class="row">${s.heard ? '' : `<button class="btn small" data-act="refugeClue">📜 The clue</button>`}${s.found ? `<button class="btn small primary" data-act="refugeIn" title="The selected hero at the way in">🕳 Go inside</button>` : `<button class="btn small" data-act="refugeSearch" title="The selected hero searches where they stand">🔎 Search here</button>`}</div></div>`;
}
// 🕯 Roadside horrors (game/horror.js): the scenes staged beside this stretch of road, to show and to read.
function horrorCard(){
  const hs = horrorHere(); if (!hs.length) return '';
  return `<h4>🕯 Beside the road</h4><div class="card"><div class="muted">Staged by the road. On your map now; the players see it when you show it.</div>
    ${hs.map(s => `<div class="row"><span class="grow"><b>${esc(s.name)}</b> <span class="muted">${esc(s.beats.approach)}</span></span></div>
      <div class="row"><button class="btn small${s.shown ? '' : ' primary'}" data-act="horrorShow" data-id="${esc(s.id)}" data-k="${s.shown ? 0 : 1}">${s.shown ? '🙈 Hide it' : '👁 Show the table'}</button><button class="btn small" data-act="horrorRead" data-id="${esc(s.id)}">📖 What they find</button></div>`).join('')}</div>`;
}
// 🏚 Dead villages (game/decay.js): how far this place has fallen, and the DM's line for each house that has.
function decayCard(f){
  const lines = decayLines(); if (!lines.length) return '';
  const d = decayOf(), gone = lines.filter(l => l.stage !== 'inhabited'), icon = { inhabited:'🏠', abandoned:'🏚', infested:'🌿' };
  const stage = k => `<button class="btn small${d.stage === k ? ' primary' : ''}" data-act="decayStage" data-k="${k}">${icon[k]} ${DECAY_NAMES[k]}</button>`;
  const much = (v, n) => `<button class="btn small${Math.abs(d.intensity - v) < .01 ? ' primary' : ''}" data-act="decayMuch" data-k="${v}">${n}</button>`;
  return `<h4>🏚 The state of this place</h4><div class="card"><div class="muted">Its houses: lived in, left empty, or taken by the Moss. The players see it on the map; doors and insides are as they were.</div>
    <div class="row">${DECAY_STAGES.map(stage).join('')}</div>
    ${d.stage === 'inhabited' ? '' : `<div class="row"><span class="muted">How much of it:</span>${much(.34, 'Some')}${much(.67, 'Most')}${much(1, 'All')}</div>`}
    ${gone.slice(0, 10).map(l => `<div class="row"><span class="grow">${icon[l.stage]} ${esc(l.name)} <span class="muted">${esc(l.read)}</span></span></div>`).join('')}${gone.length > 10 ? `<div class="muted">…and ${gone.length - 10} more.</div>` : ''}</div>`;
}
// 🌿 the Bloom in the woods (game/bloom.js): only on maps with woods
function bloomCard(f){
  const th = THEMES[f.theme] || THEMES[0]; if (th.walls !== 'trees' && th.walls !== 'mixed') return '';
  const b = bloomOf(), own = Number(f.bloom) || 0, moss = b > own;
  const lv = l => `<button class="btn small${Math.abs(own - l.v) < .01 ? ' primary' : ''}" data-act="bloomWoods" data-k="${l.v}">${l.icon} ${l.name}</button>`;
  return `<h4>🌿 The Bloom in the woods</h4><div class="card"><div class="muted">How far the Bloom has got into the trees here (the orchards' too): some of them bloomed or Hunger-taken, moss at their feet. Only the look; the players see it.${moss ? ' (The Moss has this place, so some of it is there whatever you choose.)' : ''}</div>
    <div class="row">${BLOOM_LEVELS.map(lv).join('')}</div></div>`;
}
function buildingsCard(f){
  const bs = (f.buildings || []).map((b, i) => ({ b, i })).filter(({ b }) => b.w >= 2 && b.h >= 2);
  if (!bs.length) return '';
  return `<h4>🏠 Buildings (${bs.length})</h4><div class="card">${bs.slice(0, 24).map(({ b, i }) => `<div class="row"><span class="grow">${esc(b.name || 'A building')} <span class="muted">(${esc(buildingKind(b))})</span></span><button class="btn small" data-act="goInside" data-id="${i}" title="Its inside as its own map, the party at the door">🚪 Go inside</button></div>`).join('')}</div>`;
}
