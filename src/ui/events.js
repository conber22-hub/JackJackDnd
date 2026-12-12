/* UI EVENT WIRING — every [data-act] button, [data-edit] field, and keyboard shortcut. */
import { thresholdSVG } from '../engine/threshold-art.js';
import { worldSVG } from '../engine/world-art.js';
import { heroLook } from '../engine/look.js';
import { heroBadgeSVG } from '../engine/hero-portrait.js';
import { takeChorus } from '../game/rot.js';
import { classLine, originLine } from '../game/calling.js';
import { state, setState, ui, tokById, isDM, makePC, makeNPC, dreadLevel } from '../engine/state.js';
import { ensureTourButton } from './tour.js';
import { ensureGhost } from './ghost.js';
import { ensureLettersButton } from './letters.js';
import { ensureEstate } from './estate.js';
import { ensureLook, openLookPanel } from './look.js';
import { ensureMapbook } from './mapbook.js';
import { ensurePuzzles, openPuzzle } from './puzzles.js';
import { ensureChase, openChase } from './chase.js';
import { ensureHorror, openHorror } from './horror.js';
import { ensureMobs, openMobs } from './mobs.js';
import { ensureLedger, openLedger } from './ledger.js';
import { ensureVoices } from './voices.js';
import { ensureVoiceWorkshop } from './voiceworkshop.js';
import { ensureYard } from './yard.js';
import { ensureWander, renderWanderStart } from './wander.js';
import { ensureTableHH } from './tablehh.js';
import { recentTables } from '../net/passport.js';
import { followTrailhead, takeTrail, endTrailLeg, backToRoad } from '../game/trails.js';
import { hideRefuge, refugeClue, searchForRefuge, goIntoRefuge, leaveRefugeMap } from '../game/refuges.js';
import { setDecay, decayOf } from '../game/decay.js';
import { setBloom } from '../game/bloom.js';
import { showHorror, readHorror } from '../game/horror.js';
import { setPuzzle } from '../game/puzzles.js';
import { describeSite } from '../engine/sites.js';
import { stockSite, garrisonArrive, giveHoard } from '../game/garrison.js';
import { influenceFolk } from '../game/folk.js';
import { goInside } from '../game/interiors.js';
import { ensureChronicle } from './chronicle.js';
import { ensureSoundscape } from './soundscape.js';
import { toggleNotebook } from './notebook.js';
import { togglePalette, closePalette, closeShortcuts, showShortcuts, registerCommands } from './palette.js';
import { updateVision, freeTilesNear, seenNow } from '../engine/grid.js';
import { roomById, carve } from '../engine/generator.js';
import { floorToAscii, floorToJSON } from '../engine/importer.js';
import { parseTable } from '../engine/tables.js';
import { BEST, bestList, rebuildBestiary } from '../data/bestiary.js';
import { coverSVG } from '../engine/poster.js';
import { ROOM_TYPES } from '../data/rooms.js';
import { TEMPLATES, THEMES } from '../data/themes.js';
import { $, esc, parseAttacks, clamp } from '../util/core.js';
import { focusTile, focusFloor } from '../render/scene.js';
import { buildAllFloors, buildFloor } from '../render/floors.js';
import { syncTokens } from '../render/minis.js';
import { clearReach, showReach } from '../render/effects.js';
import { toast, renderAll, renderTop, renderSel, renderDock, renderTabs, openFightSetup, renderFightSetup, pickSlot, readCard } from './hud.js';
import { renderPanel, libHits } from './panels.js';
import { packAction, setCoin } from './pack.js';
import { openTrade, tradeAct, tradeHero } from './trade.js';
import { openWorkshop } from './workshop.js';
import { openDowntime } from './downtime.js';
import { openRest } from './rest.js';
import { leaveScreen } from './screen.js';
import { setWagon, wagonMeets } from '../game/wagons.js';
import { settleTrouble } from '../game/trade.js';
import { importLibrary, setLibraryKinds, removeLibrary, libraryState } from '../game/library.js';
import { setMode } from './input.js';
import { select, takeStairs, goFloor, setView, setDread, rebuildFog, doorAction, search, disarmTrap, triggerTrap, selectedDoor, selectedTrap, nearestHero } from '../game/actions.js';
import { rollInitiative, nextTurn, endCombat, addToInit, applyDamage, heal, exhaust, infest, useSpecial, removeToken, restoreTaken, leaveFight, delayTurn, autoTurn } from '../game/combat.js';
import { fightCandidates } from '../engine/fight.js';
import { currentTurn } from '../game/rules.js';
import { addCond, removeCond, endConc, immuneTo } from '../game/rules.js';
import { shiftFloor } from '../game/shift.js';
import { whimRoll, whimStep } from '../game/whim.js';
import { changed, exportDelve, importDelve, loadLocal, loadState, deserialize, saveSoon, undo, download, snapshot } from '../game/session.js';
import { hostTable, closeTable, joinTable, sendHost, broadcast, pushState, net, rejoin, leaveTable, seatPlayer, sendSheetToOwner, savedTable, savedJoin, readInvite, inviteLink, setPeerServer, peerOpts, peerServer, offerLibrary } from '../net/table.js';
import { Peer } from 'peerjs';
import { newDelve, importMap, setAutoLink, removeRoom, populate, clearMonsters, addFloorBelow, removeBottomFloor, randomSeed } from '../game/build.js';
import { populateFloor } from '../engine/generator.js';
import { setGfx, gfx } from '../render/gfx.js';
import { courtDay, placeNemesis, member, introduceNemesis, letHimBeSeen } from '../game/court.js';
import { sendHeld, dropHeld, sendAllHeld, dropAllHeld, setShare, editsFor, renderOutbox } from '../game/outbox.js';
import { openCreator, sheetHTML } from './creator.js';
import { PROPS } from '../data/props.js';
import { propAction, selectProp, selectedProp, actorFor, editProp } from '../game/objects.js';
import { goToMap, returnToParty, forgetMap } from '../game/maps.js';
import { setCardOnly, cardAct, cardStep } from './cards.js';
import { askTable, answerAsk, revealAsk, cancelAsk, clearAsk, currentAsk } from '../game/asks.js';
import { passNote, recapText, showPoster, showPlace, sendArtHandout, introduceFace, revealCreature } from '../game/night.js';
import { saveLv } from '../game/my-safety.js';
import { openScreenWindow, setMode as nightMode, setFollow, sendLook, narrate, clearScreen, showJoin, showChart, showMoon, showCompany, showSafety, showBreak, showNextTime, showRoad, showTonight, showCrier, showDinner, showBeacon, showLake, showYester, showKrezk, showWinery, toggleQr, partyRoom, introduce, reshowHandout, setTimer, showHandout } from '../game/night.js';
import { valleyMapHTML } from './valley.js';
import { makeCamp, setHour } from '../game/overworld.js';
import { valley, travel, arrive, enterPlace, readEvent, springEvent, doneEvent, newRoadEvent, goToEvent } from '../game/overworld.js';
import { myHeroes, saveMyHero, deleteMyHero, myHero, applyCharacter, placeCharacter, removeCharacter, myProfile, saveProfile, playerKey, unlockCharacter, setCharacterOwner } from '../game/heroes.js';
import { putModel, deleteModel } from '../render/models.js';
import { buildSessionDelve, placeSessionEncounter, readAloud, tickClock, applyTicks, rollNight, shareNight, showFortune, setSessionGaze, markBeat, markArm, printSessions, sessionById, SESSIONS } from '../game/campaign.js';
import { printStandees, printBattleMap, printTableTokens, printHeroSheets, printDmScreen, printCreatureCards, printSpellCards, printItemCards, printFaceCards, printValleyMap, printFortune, printPrimer, printTrackers, printRoadDeck, printTables, printTrapCards, printHandoutPack, printBondCards, printCribCards, printImprov, printPrices, printLedger, printSlips, printDinner, printWanted, printCalendar, printCompany, printCounters, printSafety, printInvites, printCrier } from '../game/standees.js';
import { CAST } from '../data/campaign.js';
import { faceRecipe } from '../engine/portrait.js';

import { requestAct, answerRequest } from '../game/requests.js';
import { rollNPC, placeNPC } from '../game/npcgen.js';
import { setStage as forgeStage, portrait as forgePortrait } from '../render/forge/studio.js';
import { turnAction, undoMove, closeInMove, selectParty, selectKin, clearGroup, answerOpportunity, playerAnswer, marchUp, toggleStay, stepSelected } from '../game/moves.js';
import { useFeature, adjustRes, shortRest, longRest } from '../game/resources.js';
import { legendOf, legendLeft, useLegendary, useResistance, lairAction } from '../game/combat.js';
import { rollEncounter, placeEncounter } from '../game/fights.js';
import { furnish, clearFurniture, describeRooms, readRoom, answerPrompt, setPiece } from '../game/rooms.js';
import { handWeather, applyWeather } from '../game/weather.js';

const actor = () => ui.role === 'player' ? tokById(ui.myToken) : (ui.selected && tokById(ui.selected));

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, k = el.dataset.k, id = el.dataset.id, sel = ui.selected && tokById(ui.selected);
  if (a.startsWith('mode:')){
    const m = a.slice(5);
    const hint = { ping:'Tap a spot to ping it for everyone', noise:'Tap where the noise is: creatures nearby, and on the floors above and below, hear it' }[m] || el.dataset.hint || '';
    setMode(ui.mode === m ? 'select' : m, null, hint); return;
  }
  switch (a){
    case 'tab': ui.tab = k; if (k !== 'build' && ['room', 'corridor', 'door', 'trap', 'stairs', 'erase', 'dig', 'fill', 'rough', 'prop', 'house'].includes(ui.mode)) setMode('select'); renderTabs(); renderPanel(); renderDock(); break;
    case 'cancelMode': setMode('select'); break;
    case 'sel': select(id); { const t = tokById(id); if (t) focusTile(t.floor, t.x, t.y); } break;
    case 'deselect': ui.selDoor = null; ui.selTrap = null; ui.selProp = null; select(null); break;
    case 'selProp': { const who = sel || tokById(ui.myToken); if (who) selectProp(who.floor, +k); } break;
    case 'propDo': { const p = selectedProp(); if (!p) break; const L = ui.selProp.floor;
      if (k === 'repair' || k === 'swap'){ snapshot('prop'); editProp(L, p.id, k); }
      else propAction(ui.role === 'player' ? tokById(ui.myToken) : actorFor(L, p), L, p.id, k); } break;
    case 'focus': { const t = sel || tokById(ui.myToken); if (t) focusTile(t.floor, t.x, t.y); else focusFloor(); } break;
    case 'atkMode': ui.atkMode = { normal:'adv', adv:'dis', dis:'normal' }[ui.atkMode]; renderSel(); break;
    case 'atk': if (sel){ const a = sel.attacks[+el.dataset.i], i = +el.dataset.i, who = sel;
      pickSlot(who, a?.l, a?.sn || a?.n, at => setMode('attack', { attacker:who.id, i, at }, `${who.name}: ${a.n}${at ? ` (level ${at})` : ''}${ui.atkMode !== 'normal' ? ` (${ui.atkMode})` : ''} — tap the target (the shading is its reach)`)); } break;
    case 'shove': if (sel) setMode('shove', { attacker:sel.id, choice:k === 'prone' ? 'prone' : 'push' }, `${sel.name}: ${k === 'prone' ? 'knock prone' : 'shove back'} — tap who's beside them`); break;   // 🤚
    case 'dropConc': { const t = ui.role === 'player' ? tokById(ui.myToken) : sel; if (!t?.conc) break; if (ui.role === 'player') sendHost({ t:'dropConc' }); else { endConc(t, 'lets go'); changed(); } } break;
    case 'special': if (sel) useSpecial(sel, BEST[sel.bid].specials[+el.dataset.i]); break;
    case 'feat': if (sel){
      const r = sel.resources?.find(r => r.id === k); if (!r) break;
      if (r.use === 'lay') setMode('feat', { user:sel.id, res:k }, `${sel.name}: ${r.n} — tap who to heal`);
      else if (ui.role === 'player') requestAct({ kind:'feat', id:sel.id, res:k, target:sel.id });
      else useFeature(sel, k);
    } break;
    case 'legend': if (sel){ const act = legendOf(sel)?.legendary?.acts[+el.dataset.i]; if (!act) break;
      if (act.atk != null){ if (legendLeft(sel) < (act.cost || 1)) toast(`${sel.name} has no legendary actions left this round.`); else setMode('attack', { attacker:sel.id, i:act.atk, legend:+el.dataset.i }, `${sel.name}: ${act.n} (legendary) — tap the target`); }
      else useLegendary(sel, +el.dataset.i); } break;
    case 'lres': if (sel) useResistance(sel); break;
    case 'lair': lairAction(); break;
    case 'furnishFloor': furnish(ui.floor); break;
    case 'furnishRoom': furnish(ui.floor, +id); break;
    case 'clearRoom': clearFurniture(ui.floor, +id); break;
    case 'setPiece': setPiece(ui.floor, +id, $('#setPieceSel')?.value); break;
    case 'setPuzzle': setPuzzle(ui.floor, +id, $('#pzKind')?.value, $('#pzDiff')?.value); break;
    case 'openPuzzle': openPuzzle(ui.floor, id); break;
    case 'stockSite': stockSite(ui.floor); break;
    case 'chase': openChase(); break;
    case 'horror': openHorror(); break;   // 😱 a horror check (Codex's engine/horror.js)
    case 'mobs': openMobs(); break;       // 👥 a mob (Codex's engine/mobs.js)
    case 'ledger': openLedger(k || null); break;   // 📒 surveys, the fire, bounties, supply runs, a vote (ChatGPT's)
    case 'goInside': goInside(ui.floor, +id); break;
    case 'influence': { const [L, pid] = String(id).split(':'); influenceFolk(+L, pid, k); } break;
    case 'garrisonArrive': if (!garrisonArrive(ui.floor)) toast('No one is on the way.'); break;
    case 'giveHoard': giveHoard(ui.floor, +id); break;
    case 'sitePrint': { const S = state.floors[ui.floor]?.site; if (S){ const w = window.open('', '_blank'); if (w){ w.document.title = S.name; const pre = w.document.createElement('pre'); pre.style.cssText = 'white-space:pre-wrap;font:15px/1.5 Georgia,serif;max-width:760px;margin:24px auto'; pre.textContent = describeSite(S); w.document.body.appendChild(pre); } } } break;
    case 'valleyWeather': if (!applyWeather({ force:true })) toast('The valley\'s weather starts once the valley clock is running (the Valley tab).'); changed(); renderPanel(); break;
    case 'describeFloor': describeRooms(ui.floor); break;
    case 'readRoom': readRoom(ui.floor, +id); break;
    case 'promptRead': answerPrompt(+k, +id, true); break;
    case 'promptSkip': answerPrompt(+k, +id, false); break;
    case 'encDiff': ui.encDiff = k; rollEncounter(); renderPanel(); break;
    case 'encRoll': rollEncounter(); renderPanel(); break;
    case 'encPlace': placeEncounter(); break;
    case 'resAdj': if (sel) adjustRes(sel, k, +el.dataset.n); break;
    case 'reqAns': answerRequest(id, k, { show:el.dataset.show === '1' }); break;
    case 'shortRest': shortRest(); break;
    case 'longRest': openRest(); break;   // 🌙 where they sleep and who keeps watch (ui/rest.js); its Just rest is the old one
    case 'freeRolls': state.campaign.freeRolls = !state.campaign.freeRolls; changed(); renderPanel(); break;
    case 'cast': if (sel){ const sp = sel.casts[+el.dataset.i], ar = sp.area?.[0], i = +el.dataset.i, who = sel;
      const how = sp.k === 'heal' ? 'tap who to heal' : ar === 'aura' ? 'tap anywhere to cast it around them' : ar && !sp.r ? 'point it, then tap (tap twice on a phone)' : ar ? 'tap where it lands (twice on a phone)' : 'tap the target';
      pickSlot(who, sp.l, sp.n, at => setMode('cast', { caster:who.id, i, at }, `${who.name}: ${sp.n}${at ? ` (level ${at})` : ''} — ${how}`)); } break;
    case 'dmg': if (sel){ const n = +$('#hpAmt').value || 0; applyDamage(sel, n, 'manual'); changed(); } break;
    case 'heal': if (sel){ heal(sel, +$('#hpAmt').value || 0); changed(); } break;
    case 'rmCond': if (sel){ if (k === 'exhaustion') exhaust(sel, -1); else removeCond(sel, k); changed(); } break;
    case 'infest': if (sel) infest(sel); break;
    case 'restore': { const t = tokById(id); if (t) restoreTaken(t); } break;
    case 'joinInit': if (sel){ addToInit(sel); changed(); } break;
    case 'stairs': { const t = sel && (ui.role === 'dm' || sel.id === ui.myToken) ? sel : tokById(ui.myToken); if (t) takeStairs(t); } break;
    case 'hhTable': import('./handheld.js').then(m => { m.setHandheld({ table:true, mode:m.hh.mode === 'off' ? 'auto' : m.hh.mode }); if (!m.skinWantedHere()) m.setHandheld({ mode:'on' }); }); break;
    case 'search': { const t = ui.role === 'player' ? tokById(ui.myToken) : sel; if (t) search(t); } break;
    case 'remove': if (sel) removeToken(sel.id); break;
    case 'turnAct': { const t = actor(); if (!t) break; if (ui.role === 'player') sendHost({ t:'turnAct', id:t.id, k }); else turnAction(t, k); } break;
    case 'undoMove': { const t = actor(); if (!t) break; if (ui.role === 'player') sendHost({ t:'undoMove', id:t.id }); else undoMove(t, true); } break;
    case 'closeIn': if (sel) closeInMove(sel); break;
    case 'groupParty': if (sel) selectParty(sel); break;
    case 'groupKin': if (sel) selectKin(sel); break;
    case 'groupClear': clearGroup(); break;
    case 'oaTake': case 'oaPass': if (ui.role === 'player') playerAnswer(id, a === 'oaTake'); else answerOpportunity(id, a === 'oaTake'); break;
    case 'marchUp': marchUp(id); renderPanel(); break;
    case 'npcRoll': { ui.npcKind = $('#npcKind')?.value || ui.npcKind || 'villager'; const n = rollNPC(ui.npcKind);
      try { forgeStage([n.look]); n.img = forgePortrait({ size:160 }); } catch {}
      ui.npcRoll = n; renderPanel(); } break;
    case 'npcPlace': if (ui.npcRoll){ placeNPC(ui.npcRoll, k === 'foe'); ui.npcRoll = null; renderPanel(); } break;
    case 'stay': toggleStay(id); renderPanel(); break;
    case 'endMyTurn': if (ui.role === 'player') sendHost({ t:'endturn' }); else nextTurn(); break;
    case 'rollInit': if (state.combat.active) rollInitiative({ ids:[...state.combat.order], group:state.combat.group ?? true, surprise:'none' }); else openFightSetup(); break;
    case 'fightGo': { const F = ui.fight; $('#fightModal').classList.add('hidden'); if (F){ if (ui.floor !== F.L) goFloor(F.L); rollInitiative({ ids:[...F.ids], group:F.group, surprise:F.surprise, fixed:F.d20 || {} }); } } break;
    case 'fightCancel': $('#fightModal').classList.add('hidden'); break;
    case 'fightSurprise': if (ui.fight){ ui.fight.surprise = k; renderFightSetup(); } break;
    case 'fightAll': if (ui.fight){ const f = state.floors[ui.fight.L]; for (const c of fightCandidates(state.tokens, ui.fight.L, f.W, seenNow[ui.fight.L])) if (c.t.kind === 'monster'){ if (k === 'in' || c.in) ui.fight.ids.add(c.t.id); else ui.fight.ids.delete(c.t.id); } renderFightSetup(); } break;
    case 'leaveFight': leaveFight(id); break;
    case 'delayTurn': delayTurn(); break;
    case 'autoTurn': { const t = currentTurn(); if (t) autoTurn(t); } break;
    case 'nextTurn': nextTurn(); break;
    case 'endCombat': endCombat(); break;
    case 'shiftNow': shiftFloor(ui.floor, 'Barovia rearranges itself'); break;
    case 'shiftForced': { const n = clamp(+$('#shiftForce').value || 0, 1, 100); if (n) shiftFloor(ui.floor, 'The DM calls the shift', n); } break;
    // doors & traps
    case 'doorSet': { const dr = selectedDoor(); if (dr){ snapshot('door'); doorAction(null, ui.selDoor.floor, dr.id, 'set:' + k); } } break;
    case 'doorDo': { const dr = selectedDoor(); if (!dr) break; const f = state.floors[ui.selDoor.floor];
      const who = ui.role === 'player' ? tokById(ui.myToken) : nearestHero(ui.selDoor.floor, dr.i % f.W, (dr.i / f.W) | 0);
      doorAction(who, ui.selDoor.floor, dr.id, k); } break;
    case 'doorDel': { const dr = selectedDoor(); if (dr){ snapshot('remove door'); const f = state.floors[ui.selDoor.floor]; f.doors = f.doors.filter(d => d !== dr); ui.selDoor = null; buildFloor(ui.floor); updateVision(); changed(); } } break;
    case 'trapToggle': { const tr = selectedTrap(); if (tr){ tr[k] = !tr[k]; buildFloor(ui.selTrap.floor); changed(); } } break;
    case 'trapDisarm': { const tr = selectedTrap(); if (!tr) break; const f = state.floors[ui.selTrap.floor];
      const who = ui.role === 'player' ? tokById(ui.myToken) : nearestHero(ui.selTrap.floor, tr.i % f.W, (tr.i / f.W) | 0); disarmTrap(who, ui.selTrap.floor, tr.id); } break;
    case 'trapFire': { const tr = selectedTrap(); if (!tr) break; const f = state.floors[ui.selTrap.floor], x = tr.i % f.W, y = (tr.i / f.W) | 0;
      const victim = state.tokens.find(t => t.floor === ui.selTrap.floor && t.x === x && t.y === y && !t.dead) || { name:'Something', floor:ui.selTrap.floor, x, y, kind:'monster', flags:{} };
      triggerTrap(victim, tr); } break;
    case 'trapDel': { const tr = selectedTrap(); if (tr){ snapshot('remove trap'); const f = state.floors[ui.selTrap.floor]; f.traps = f.traps.filter(t => t !== tr); ui.selTrap = null; buildFloor(ui.floor); changed(); } } break;
    // the Whim Die (kept in state.grasp)
    case 'whimRoll': whimRoll(ui.floor); break;
    case 'whimStep': whimStep(+k, 'the DM'); renderPanel(); renderTop(); renderDock(); break;
    case 'whimAuto': state.grasp.auto = !state.grasp.auto; changed(); break;
    case 'setDread': setDread(+k); break;
    case 'courtDay': courtDay('The DM'); renderPanel(); break;
    case 'chorusTake': if (isDM() || ui.wander){ takeChorus(id); el.closest('.pop')?.remove(); } break;   // ☣ the Chorus's offer, taken (game/rot.js)
    case 'outSend': sendHeld(id, editsFor(id)); ui.outEdit = null; el.closest('.pop')?.querySelector('.held')?.remove(); renderOutbox(); break;
    case 'outDrop': dropHeld(id); break;
    case 'outEdit': ui.outEdit = id; ui.outOpen = true; renderOutbox(); break;
    case 'outSendAll': sendAllHeld(); document.querySelectorAll('#cardLayer .held').forEach(e => e.remove()); break;
    case 'outDropAll': dropAllHeld(); document.querySelectorAll('#cardLayer .held').forEach(e => e.remove()); break;
    case 'outToggle': ui.outOpen = !ui.outOpen; renderOutbox(); break;
    case 'share': setShare(k, el.dataset.v === 'true' ? true : el.dataset.v === 'false' ? false : el.dataset.v); renderPanel(); renderOutbox(); break;
    case 'nemPlace': { const placed = placeNemesis(id); toast(placed.length ? `${placed[0].name} is on the map.` : 'No room for it near the party.'); renderPanel(); } break;
    case 'nemIntro': introduceNemesis(id); break;
    case 'nemHunt': { const m = member(id); if (m){ m.hunting = !m.hunting; changed(); renderPanel(); } } break;
    case 'watcher': letHimBeSeen(); break;
    case 'saveShift': case 'saveWhim': {
      const box = a === 'saveShift' ? '#shiftText' : '#whimText', key = a === 'saveShift' ? 'shift' : 'grasp', txt = $(box).value.trim();
      if (!txt){ state.content[key] = null; toast('Back to the default table.'); }
      else { const p = parseTable(txt); if (!p.rows.length){ toast('No rows found — check the format.'); break; } state.content[key] = txt; toast(`Saved ${p.rows.length} rows${p.errors.length ? ` (${p.errors.length} lines skipped)` : ''}.`); }
      changed(); renderPanel(); } break;
    // panels
    case 'openPc': ui.openPc = ui.openPc === id ? null : id; renderPanel(); break;
    case 'openBest': ui.openBest = ui.openBest === k ? null : k; renderPanel(); break;
    case 'editBest': ui.editBest = ui.editBest === k ? null : k; renderPanel(); break;
    case 'saveBest': case 'cloneBest': {
      let obj; try { obj = JSON.parse($('#bestJson').value); } catch (err){ toast('That is not valid JSON: ' + err.message); break; }
      if (!obj.name || !obj.hp || !Array.isArray(obj.attacks)){ toast('A creature needs at least name, hp and attacks.'); break; }
      let nid = k;
      if (a === 'cloneBest'){ const base = String(obj.name).toLowerCase().replace(/[^a-z0-9]+/g, '') || 'creature'; nid = base; for (let n = 2; BEST[nid]; n++) nid = base + n; }
      delete obj.custom; obj.id = nid; obj.fam ||= 'dread'; obj.size ||= 1; obj.tags ||= []; obj.traits ||= [];
      state.content.bestiary[nid] = obj; rebuildBestiary(state.content.bestiary); ui.editBest = nid; ui.openBest = nid;
      toast(a === 'cloneBest' ? `${obj.name} added to the bestiary.` : `${obj.name} saved.`); syncTokens(); changed(); renderPanel(); } break;
    case 'resetBest': delete state.content.bestiary[k]; rebuildBestiary(state.content.bestiary); if (!BEST[k]) ui.editBest = null; toast('Back to the original statblock.'); changed(); renderPanel(); break;
    case 'copyAllPrompts': {
      const txt = bestList().map(b => `${b.name}\n${b.prompt}`).join('\n\n') + '\n\n— Floors —\n' + state.floors.map(f => `${f.name}\n${THEMES[f.theme]?.prompt || ''}`).join('\n\n');
      navigator.clipboard?.writeText(txt).then(() => toast('Every prompt copied.'), () => download('dread-delve-prompts.txt', txt, 'text/plain')); } break;
    case 'bestFilter': ui.bestFilter = k; renderPanel(); break;
    case 'place': setMode('place', { bid:k }, `Placing ${BEST[k].name} — tap tiles, Done when finished`); if (innerWidth < 760){ ui.panelOpen = false; renderPanel(); renderDock(); } break;
    case 'placeTok': setMode('placeTok', { id }, 'Tap where they should stand'); break;
    case 'removeTok': if (confirm('Remove this token?')) removeToken(id); break;
    case 'addPc': case 'addNpc': {
      const name = $('#newName').value.trim() || (a === 'addPc' ? 'New Hero' : 'Ally');
      const t = a === 'addPc' ? makePC({ name, color:'#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0') }) : makeNPC(name);
      const f = state.floors[ui.floor], spot = freeTilesNear(ui.floor, f.rooms[0].cx, f.rooms[0].cy, 1, true)[0] || { x:f.rooms[0].cx, y:f.rooms[0].cy };
      Object.assign(t, { floor:ui.floor, x:spot.x, y:spot.y }); state.tokens.push(t); ui.openPc = t.id; updateVision(); changed(); renderPanel(); } break;
    case 'clearDead': state.tokens.filter(t => t.kind === 'monster' && t.dead && t.floor === ui.floor).forEach(t => removeToken(t.id)); break;
    case 'clearArt': delete state.art[k]; syncTokens(); renderPanel(); saveSoon(); broadcast({ t:'art', art:state.art }); break;
    case 'copy': { const ta = $('#' + k); navigator.clipboard?.writeText(ta.value).then(() => toast('Prompt copied.'), () => { ta.select(); toast('Select-all done — copy it.'); }); } break;
    case 'toggle': ui[k] = !ui[k]; if (k === 'previewFog' || k === 'roomLabels') buildAllFloors(); if (k === 'freeMove' && sel) showReach(sel); renderPanel(); break;
    case 'reveal': { const f = state.floors[ui.floor]; f.grid.forEach((v, i) => { if (v > 0) state.explored[ui.floor].add(i); }); rebuildFog(ui.floor); changed(); toast('Floor revealed to players.'); } break;
    case 'refog': state.explored[ui.floor] = new Set(); updateVision(); rebuildFog(ui.floor); changed(); toast('Fog rolls back in.'); break;
    case 'paintMode': ui.paintType = $('#paintType').value; setMode(ui.mode === 'paint' ? 'select' : 'paint', { type:ui.paintType }, `Tap a room to make it a ${ROOM_TYPES[ui.paintType].label}`); break;
    case 'goRoom': { const r = roomById(state.floors[ui.floor], +id); if (r){ ui.selRoom = r.id; focusTile(ui.floor, r.cx, r.cy); buildFloor(ui.floor); renderPanel(); } } break;
    // graphics, sound, models
    case 'gfxQ': setGfx({ quality:k }); renderPanel(); break;
    case 'gfxModels': setGfx({ models:gfx.models === false }); renderPanel(); break;   // 🧊 props as KayKit models, or drawn (render/propmodels.js); applyQuality redraws
    case 'gfxStyle': setGfx({ style:k }); renderPanel(); break;
    case 'gfxOmens': setGfx({ omens:gfx.omens === false }); renderPanel(); break;
    case 'gfxT': setGfx({ [k]:!gfx[k] }); renderPanel(); break;
    case 'clearModel': deleteModel(k).then(() => { broadcast({ t:'model', key:k, buf:null }); renderPanel(); }); break;
    // story tab
    case 'session': state.campaign.session = +k; if (ui.tab === 'valley') ui.tab = 'story'; renderTabs(); changed(); renderPanel(); $('#tabBody').scrollTop = 0; break;
    // the valley (overworld)
    case 'valleySel': ui.valleySel = k; renderPanel(); if (!$('#valleyModal').classList.contains('hidden')) $('#valleyBox').innerHTML = valleyMapHTML(); break;
    case 'valleyAtlas': ui.atlas3d = !ui.atlas3d; renderPanel(); break;
    case 'valleyMap': $('#valleyBox').innerHTML = valleyMapHTML(); $('#valleyModal').classList.remove('hidden'); break;
    case 'valleyMapClose': $('#valleyModal').classList.add('hidden'); break;
    case 'valleyGo': ui.valleySel = k; ui.tab = 'valley'; renderTabs(); renderPanel(); $('#tabBody').scrollTop = 0; break;
    case 'valleyTravel': $('#valleyModal').classList.add('hidden'); if (!valley().journey || confirm('The party is already on a road. Set out somewhere else from where they started?')) travel(k); break;
    case 'valleyArrive': arrive(); break;
    case 'valleyCamp': makeCamp(ui.floor); break;
    case 'wagonMeets': wagonMeets(k); renderPanel(); break;   // 🛞 trouble on the road, met with the wagon's fittings (game/wagons.js)
    case 'valleyShare': valley().shared = !valley().shared; changed(); renderPanel(); toast(valley().shared ? 'The table can see the map (what they have reached).' : 'The map is hidden from the table.'); break;
    case 'goFloor': goFloor(+k); renderPanel(); break;
    case 'valleyEnter': enterPlace(k, id); break;   // the map being left goes on the shelf (Maps tab)
    case 'evRead': readEvent(+k, +id); break;
    case 'horrorShow': showHorror(el.dataset.id, k === '1'); renderPanel(); break;   // 🕯 roadside horrors (game/horror.js)
    case 'horrorRead': readHorror(el.dataset.id); break;
    case 'decayStage': setDecay(k); renderPanel(); break;   // 🏚 dead villages (game/decay.js)
    case 'decayMuch': setDecay(decayOf().stage, +k); renderPanel(); break;
    case 'bloomWoods': setBloom(+k); renderPanel(); break;   // 🌿 the Bloom in the woods (game/bloom.js)
    case 'refugeHide': hideRefuge(k); renderPanel(); break;   // 🕳 hidden refuges (game/refuges.js)
    case 'refugeClue': refugeClue(); renderPanel(); break;
    case 'refugeSearch': searchForRefuge(); renderPanel(); break;
    case 'refugeIn': goIntoRefuge(); renderPanel(); break;
    case 'refugeOut': leaveRefugeMap(); renderPanel(); break;
    case 'trailFork': followTrailhead(+k, +id); break;   // 🍂 the side trails (game/trails.js)
    case 'trailTake': takeTrail(k); break;
    case 'trailEnd': endTrailLeg(); break;
    case 'trailBack': backToRoad(); break;
    case 'evSpring': springEvent(+k, +id); renderPanel(); break;
    case 'evGo': goToEvent(+k, +id); break;
    case 'evDone': doneEvent(+k, +id); renderPanel(); break;
    case 'roadNew': newRoadEvent(ui.floor); break;
    case 'sessGaze': setSessionGaze(+k); break;
    case 'readOpen': { const se = sessionById(k); readAloud(se.title, se.open, { poster:se.n, stay:true }); } break;   // 🎬 with its title card
    case 'posterTv': showPoster(+k); break;
    case 'placeTv': showPlace(k); break;
    case 'revealCr': { const b = BEST[k] || bestList().find(x => x.id === k); if (b){ revealCreature(b, String(b.look || '').split(/[;.](\s|$)/)[0].slice(0, 180)); toast(`${b.name} is on the TV.`); } } break;   // 👹 a horror revealed
    case 'faceIntro': { const c = CAST.find(x => x.id === k); if (c) introduceFace(c.id, faceRecipe(c.id).name || c.name, c.look); } break;   // 🎭 a face steps in
    case 'artHandout': sendArtHandout(k); break;   // 📜 a handout drawn in code (Story tab)
    case 'readEnd': { const se = sessionById(k); readAloud(`End of session ${se.n}`, se.ending); } break;
    case 'sessDelve': buildSessionDelve(+k, +id); break;
    case 'sessEnc': placeSessionEncounter(+k, +id); break;
    case 'sessTicks': applyTicks(+k); break;
    case 'clock': tickClock(k, +id); renderPanel(); break;
    case 'night': rollNight(k); break;
    case 'shareNight': shareNight(); break;
    case 'showFortune': showFortune(); break;
    case 'printSess': printSessions([sessionById(k)]); break;
    case 'printMinis': printStandees(); break;
    case 'printTokens': printTableTokens(); break;
    case 'printCards': printCreatureCards(); break;
    case 'printSheet': printHeroSheets(id); break;
    case 'printSpells': printSpellCards(id); break;
    case 'printPrimer': printPrimer(); break;
    case 'printSafety': printSafety(k); break;
    case 'printInvites': printInvites(k); break;
    case 'printCrier': printCrier(); break;
    case 'ntSafety': showSafety(); break;
    case 'lvMark': { const [i, m] = String(k).split(':'); saveLv(L => { if (m === 'fine') delete L.marks[i]; else L.marks[i] = m; }); } break;
    case 'lvAdd': { const t = String($('#lvText')?.value || '').trim(); if (t) saveLv(L => { L.extras.push({ t, m:k === 'line' ? 'line' : 'veil' }); }); } break;
    case 'lvDel': saveLv(L => { L.extras.splice(+k, 1); }); break;
    case 'xcard': if (ui.role === 'player' && sendHost({ t:'xcard' }) !== false) toast('The DM has been told. Your name wasn\'t sent.'); break;
    case 'printTrackers': printTrackers(); break;
    case 'printRoadDeck': printRoadDeck(); break;
    case 'printTables': printTables(); break;
    case 'printTraps': printTrapCards(); break;
    case 'printBonds': printBondCards(k === 'filled'); break;
    case 'printCrib': printCribCards(); break;
    case 'printImprov': printImprov(); break;
    case 'printPrices': printPrices(); break;
    case 'printSlips': printSlips(); break;
    case 'printDinner': printDinner(); break;
    case 'printWanted': printWanted(k || ''); break;
    case 'printLedger': printLedger(id != null && id !== '' ? +id : undefined, k === 'blank'); break;
    case 'printHandouts': printHandoutPack(id != null && id !== '' ? +id : undefined, k === 'sofar' ? 'sofar' : 'session'); break;
    case 'printFortune': printFortune(); break;
    case 'printValley': printValleyMap(k === 'players' || k === 'route', k === 'route'); break;
    case 'ntRoad': showRoad(); break;
    case 'ntCrier': showCrier(); break;
    case 'ntDinner': showDinner(k || ''); break;
    case 'ntBeacon': showBeacon(k || 'dark'); break;
    case 'ntLake': showLake(k || 'still'); break;
    case 'ntYester': showYester(k || 'bloom'); break;
    case 'ntKrezk': showKrezk(k || 'gate'); break;
    case 'ntWinery': showWinery(k || 'vines'); break;
    case 'ntTonight': showTonight(+k); break;
    case 'printCalendar': printCalendar(k === 'players'); break;
    case 'printCompany': printCompany(); break;
    case 'printCounters': printCounters(); break;
    case 'printFace': printFaceCards('player', k); break;
    case 'printFaces': printFaceCards('dm'); break;
    case 'printItems': printItemCards(k === 'relics' ? 'relics' : 'carried'); break;
    case 'printScreen': printDmScreen(); break;
    case 'printMap': printBattleMap(k === 'seen' ? 'seen' : 'all'); break;
    case 'printAll': printSessions(SESSIONS); break;
    // build tab
    case 'undo': undo(); renderDock(); break;
    case 'doorKind': ui.doorState = k; renderPanel(); break;
    case 'trapKindSel': ui.trapKind = k; renderPanel(); break;
    case 'stairsDir': ui.stairsDir = k; renderPanel(); break;
    case 'autoLink': setAutoLink(ui.floor, !state.floors[ui.floor].autoLink); break;
    case 'delRoom': if (confirm('Delete this room?')) removeRoom(ui.floor, +id); break;
    case 'populateRoom': { snapshot('populate room'); const f = state.floors[ui.floor], r = roomById(f, +id);
      const saved = f.rooms; f.rooms = [r]; const placed = populateFloor(f, ui.floor, Math.random, false); f.rooms = saved;
      if (!placed.length){ const again = (() => { f.rooms = [{ ...r, type:'lair' }]; const p = populateFloor(f, ui.floor, Math.random, false); f.rooms = saved; return p; })(); toast(again.length ? `${again.length} creatures placed.` : 'Nothing fits there.'); }
      else toast(`${placed.length} creatures placed in ${r.name}.`);
      syncTokens(); changed(); } break;
    case 'populate': populate(ui.floor); break;
    case 'clearMonsters': if (confirm('Remove every monster on this floor?')) clearMonsters(ui.floor); break;
    case 'addFloor': { const f = addFloorBelow($('#newFloorTheme').value); goFloor(f.level); } break;
    case 'removeFloor': if (confirm(`Remove ${state.floors[state.floors.length - 1].name} and its monsters?`)) removeBottomFloor(); break;
    case 'importFloor': case 'importDelve': {
      const txt = $('#importText').value; if (!txt.trim()){ toast('Paste a map or choose a file first.'); break; }
      if (a === 'importDelve' && !confirm('Start a new delve from this map? (Export first if you want to keep the current one.)')) break;
      importMap(txt, a === 'importFloor' ? 'floor' : 'delve'); } break;
    case 'copyAscii': { const txt = floorToAscii(state.floors[ui.floor]); navigator.clipboard?.writeText(txt).then(() => toast('Floor copied as ASCII.'), () => { $('#importText').value = txt; toast('Put in the import box — copy it from there.'); }); } break;
    case 'downloadFloor': download(`${state.floors[ui.floor].name.replace(/[^\w]+/g, '-').toLowerCase()}.json`, JSON.stringify(floorToJSON(state.floors[ui.floor]), null, 1)); break;
    case 'regen': { const tpl = $('#ndTemplate').value;   // the map on the table goes on the shelf; nothing is lost
      newDelve({ name:$('#ndName').value || TEMPLATES.find(t => t.id === tpl)?.name || 'Dread Delve', seed:$('#ndSeed').value || randomSeed(), floors:+$('#ndFloors').value, size:+$('#ndSize').value, template:tpl }, true, { party:k === 'prep' ? 'stay' : 'bring' }); } break;
    case 'mapGo': goToMap({ id }); break;
    case 'mapPrep': goToMap({ id, party:'stay' }); break;
    case 'mapBack': returnToParty(); break;
    case 'mapForget': if (confirm('Throw this map away? Its fog, furniture and creatures go with it.')){ forgetMap(id); renderPanel(); } break;
    // table
    case 'host': hostTable(); renderPanel(); break;
    case 'hostNew': hostTable({ code:Array.from({ length:4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('') }); renderPanel(); break;
    case 'rejoin': rejoin(); break;
    case 'turnClear': { const ps = peerServer() || {}; delete ps.turn; setPeerServer(ps); toast('Relay removed.'); renderPanel(); } break;
    case 'turnTest': {   // does the relay hand out a relayed address? (the same check a browser makes before relaying)
      const urls = ($('#psTurn')?.value || '').split(/[\s,]+/).filter(Boolean); if (!urls.length){ toast('Paste a relay address first.'); break; }
      toast('Testing the relay…');
      let pc; try { pc = new RTCPeerConnection({ iceServers:[{ urls, username:$('#psTurnUser')?.value.trim() || undefined, credential:$('#psTurnPass')?.value.trim() || undefined }], iceTransportPolicy:'relay' }); } catch (e){ toast(`✗ ${e.message}`); break; }
      let ok = false; const end = msg => { clearTimeout(tt); try { pc.close(); } catch {} toast(msg); };
      const tt = setTimeout(() => end(ok ? '✓ The relay works.' : '✗ No answer from the relay in 8 s — check the address, username and password.'), 8000);
      pc.onicecandidate = e => { if (e.candidate && / relay /.test(e.candidate.candidate) && !ok){ ok = true; end('✓ The relay works — players who couldn\'t connect should get through now.'); } };
      pc.createDataChannel('t'); pc.createOffer().then(o => pc.setLocalDescription(o)).catch(e => end(`✗ ${e.message}`));
    } break;
    case 'copyInvite': { const link = inviteLink(); navigator.clipboard?.writeText(link).then(() => toast('Invite link copied — paste it to your players.'), () => { $('#inviteLink')?.select(); toast('Select the link and copy it.'); }); } break;
    case 'psSave': case 'psTest': {
      const v = id => $(id)?.value.trim() || '';
      const host = v('#psHost').replace(/^\w+:\/\//, '').replace(/\/.*$/, '');
      const turn = v('#psTurn') ? { urls:v('#psTurn'), username:v('#psTurnUser'), credential:v('#psTurnPass') } : null;
      setPeerServer({ ...(host ? { host, port:v('#psPort') || '', path:v('#psPath') || '', key:v('#psKey') || '', secure:$('#psSecure')?.checked !== false } : {}), ...(turn ? { turn } : {}) });
      if (a === 'psSave'){ toast(turn && !host ? 'Relay saved. Close and reopen the table, then send your players the invite link again.' : host ? `Signalling server saved: ${host}. Reopen the table to use it.` : 'Using the free PeerJS server.'); renderPanel(); break; }
      toast('Testing…'); const p = new Peer(peerOpts()); const done = msg => { toast(msg); clearTimeout(tt); setTimeout(() => p.destroy(), 100); };
      const tt = setTimeout(() => done('No answer from the server in 8 s.'), 8000);
      p.on('open', () => done(`✓ ${host || 'The free server'} answers.`)); p.on('error', e => done(`✗ ${host || 'The free server'}: ${e.type}`));
    } break;
    case 'psClear': setPeerServer(null); toast('Using the free PeerJS server.'); renderPanel(); break;
    case 'unhost': closeTable(); break;
    case 'tableView': { ui.tableView = !ui.tableView; clearReach(); if (ui.mode !== 'select') setMode('select'); buildAllFloors(); updateVision(); syncTokens(); renderAll();
      const pc = state.tokens.find(t => t.kind === 'pc' && t.floor === ui.floor) || state.tokens.find(t => t.kind === 'pc'); if (pc){ goFloor(pc.floor, false); focusTile(pc.floor, pc.x, pc.y); } } break;
    case 'export': exportDelve(); break;
    case 'startScreen': if (ui.role === 'player') leaveTable(); showStart(); break;
    case 'startNew': {
      const seed = $('#newSeed').value.trim() || randomSeed();
      newDelve({ seed, floors:+$('#newFloors').value, size:40, template:$('#newTemplate').value, party:$('#newDemoParty').checked, name:(TEMPLATES.find(t => t.id === $('#newTemplate').value) || {}).id === 'andral' ? 'Beneath Saint Andral\'s' : (TEMPLATES.find(t => t.id === $('#newTemplate').value)?.name || 'Dread Delve') }, !!state);
      toast(`Seed "${seed}" — same seed, same dungeon.`); } break;
    case 'continue': { const s = loadLocal(); if (s){ loadState(deserialize(s)); if (savedTable() && !net.code) hostTable(); } } break;   // the table from before a reload reopens with the same code
    case 'join': {
      const code = $('#joinCode').value.trim(), hero = myHero($('#joinHero').value), who = signIn();
      if (!who) return;
      if (!code){ toast('Enter the table code from your DM.'); return; }
      ui.myHeroId = hero?.id || null; joinTable(code, who.name, who.key, hero); } break;
    case 'joinRecent': {   // 🧭 back to a table this browser has joined (net/passport.js): its code, and the hero played there
      const t = recentTables().find(x => x.tableId === id), who = signIn(); if (!t || !who) return;
      const hero = t.heroId && myHero(t.heroId);
      $('#joinCode').value = t.code; if (hero) $('#joinHero').value = hero.id;
      ui.myHeroId = hero?.id || null; joinTable(t.code, who.name, who.key, hero || null, { expect:t.tableId }); } break;
    // heroes
    case 'newHero': case 'wdNewHero': openCreator(null, { onSave:h => { if (!h.player) h.player = myProfile().name || $('#pName').value.trim(); saveMyHero(h); renderHeroList(); toast(`${h.name} is ready.`); } }); break;
    case 'newHeroAtTable': openCreator(null, { saveLabel:'Bring to the table', onSave:h => { if (!h.player) h.player = ui.myName; saveMyHero(h); ui.myHeroId = h.id; if (sendHost({ t:'char', char:h })) toast(`${h.name} sent to the DM.`); else if (net.join) net.join.dirty = h.id; renderPanel(); } }); break;
    case 'editHero': { const h = myHero(id); if (h) openCreator(h, { title:`${h.name}`, onSave:h2 => { saveMyHero(h2); renderHeroList(); if (ui.role === 'player'){ if (sendHost({ t:'char', char:h2 })) toast('Sent to the DM.'); else if (net.join) net.join.dirty = h2.id; renderPanel(); } } }); } break;
    case 'delHero': if (confirm('Delete this hero from this browser?')){ deleteMyHero(id); renderHeroList(); } break;
    case 'exportHero': { const h = myHero(id); if (h) download(`${h.name.replace(/[^\w]+/g, '-').toLowerCase()}.json`, JSON.stringify(h, null, 1)); } break;
    case 'dmNewChar': openCreator(null, { title:'New character (DM)', saveLabel:'Add to the party', onSave:h => { applyCharacter(h, { owner:'DM' }); renderPanel(); } }); break;
    case 'clock': setHour(k); renderPanel(); break;   // the DM sets the hour (Valley tab)
    // 🛒 trading with the valley's smith, peddler or priest (ui/trade.js); ❗ how a trouble went (game/trade.js)
    case 'tradeOpen': openTrade(+k, id); break;
    case 'tradeHaggle': case 'tradeBuy': case 'tradeSell': case 'tradeClose': tradeAct(a, el); break;
    case 'trouble': settleTrouble(id, k); break;
    case 'workshop': openWorkshop(undefined, id || null); break;
    case 'downtime': openDowntime(id || null); break;   // 🌙 days off (ui/downtime.js)   // 🔨 the workshop (ui/workshop.js); from a smith's card, commissioning them
    // 🎒 the pack (ui/pack.js): wear, wield, attune, one more, one fewer, add
    case 'pack': { const v = k === 'add' ? $(`#packAdd-${CSS.escape(id)}`)?.value : null; if (packAction(id, k, el.dataset.i, v)) renderPanel(); } break;
    case 'dmSheet': { const h = state.characters[id]; if (h) openCreator(h, { title:`${h.name}'s sheet`, saveLabel:'Save sheet', onSave:h2 => { applyCharacter(h2, { owner:h.owner }); sendSheetToOwner(h2.id); renderPanel(); } }); } break;
    case 'placeChar': placeCharacter(id); break;
    case 'unlockChar': if (confirm('Clear this character\'s secret word? The next player to sign in with the owner\'s name gets it.')){ unlockCharacter(id); toast('Unlocked.'); renderPanel(); } break;
    case 'pickChar': if (sendHost({ t:'pick', id })) ui.myHeroId = id; renderPanel(); break;
    case 'removeChar': if (confirm('Forget this character sheet? (Its token stays on the map.)')){ removeCharacter(id); renderPanel(); } break;
    case 'propCat': ui.propCat = k; ui.propKind = Object.keys(PROPS).find(p => PROPS[p].cat === k); renderPanel(); break;
    case 'propKind': ui.propKind = k; renderPanel(); break;
    case 'houseKind': ui.houseKind = k; renderPanel(); break;
    case 'houseDark': ui.houseDark = !ui.houseDark; renderPanel(); break;
    // game night (game/night.js)
    case 'ntOpen': openScreenWindow(); break;
    case 'ntMode': nightMode(k); renderPanel(); break;
    case 'ntFollow': setFollow(k === 'on'); renderPanel(); break;
    case 'ntLook': sendLook(); break;
    case 'ntNarrate': narrate($('#ntTitle').value.trim(), $('#ntText').value); break;
    case 'ntClear': clearScreen(); break;
    case 'ntJoin': showJoin(); break;
    case 'ntChart': showChart(); break;
    case 'ntMoon': showMoon(); break;
    case 'ntCompany': showCompany(); break;
    case 'ntBreak': showBreak(+k || 10); break;
    case 'ntNext': { const when = prompt('When do you meet again? (for the TV; leave it empty to say nothing)', ui.nextWhen || ''); if (when === null) break; ui.nextWhen = when; showNextTime(+k, when); } break;
    case 'libKind': { const L = libraryState(), ks = new Set(L.mine?.kinds || []); ks.has(k) ? ks.delete(k) : ks.add(k); setLibraryKinds([...ks]).then(() => { offerLibrary(); renderPanel(); }); } break;
    case 'libRemove': if (confirm('Remove your books from this browser? (The file itself is untouched; you can import it again any time.)')) removeLibrary().then(() => { toast('Your books are no longer in this browser.'); renderPanel(); }); break;
    case 'libRead': { const x = ui.libHits?.[+k]; if (x) readCard(x); } break;
    case 'ntQr': toggleQr(); break;
    case 'ntQuick': {
      if (k === 'room'){ const r = partyRoom(); if (r) narrate(r.name, r.read); }
      else if (k === 'open'){ const se = sessionById(state.campaign.session); if (se) narrate(`Session ${se.n} — ${se.title}`, se.open); }
      else { const D = dreadLevel(); narrate(`Strahd's Gaze — ${D.n}`, D.text); } } break;
    case 'ntIntro': introduce(id, $('#ntLine')?.value || ''); break;
    case 'ntHand': reshowHandout(+k); break;
    case 'ntNoteSend': passNote($('#ntNoteTo')?.value, $('#ntNote')?.value, { strahd:$('#ntNoteStrahd')?.checked, tell:$('#ntNoteTell')?.checked }); ui.ntNote = ''; renderPanel(); break;
    case 'ntRecap': { const r = recapText(); if (!r){ toast('Nothing worth retelling in the log yet.'); break; } ui.ntTitle = 'Previously…'; ui.ntText = r; renderPanel(); $('#ntText')?.scrollIntoView({ block:'center' }); toast('The story so far is in the read-aloud box: trim it, then Show on the screen.'); } break;
    case 'ntTimer': setTimer(+k); renderPanel(); break;
    case 'ntDice': state.campaign.realDice = !state.campaign.realDice; changed(); renderPanel(); break;
    case 'ntQuiet': { const quiet = gfx.sfx || gfx.music; setGfx({ sfx:!quiet, music:!quiet }); renderPanel(); } break;
    // ask the table for a roll (game/asks.js)
    case 'askMode': ui.askForm.mode = k; renderPanel(); break;
    case 'askWho': { const F = ui.askForm, heroes = state.tokens.filter(t => t.kind !== 'monster' && t.floor === ui.floor && !t.dead && !t.flags?.gone);
      F.who ||= new Set(heroes.filter(t => t.kind === 'pc').map(t => t.id)); if (F.who.has(id)) F.who.delete(id); else F.who.add(id); renderPanel(); } break;
    case 'askGo': { const F = ui.askForm, heroes = state.tokens.filter(t => t.kind !== 'monster' && t.floor === ui.floor && !t.dead && !t.flags?.gone);
      const who = [...(F.who || new Set(heroes.filter(t => t.kind === 'pc').map(t => t.id)))].filter(id => heroes.some(t => t.id === id));
      askTable({ check:F.check, dc:Number.isFinite(F.dc) ? F.dc : null, secret:F.secret, mode:F.mode, who }); } break;
    case 'askEnter': { const n = +$(`#askIn-${id}`)?.value; if (n >= 1 && n <= 20) answerAsk(currentAsk()?.id, id, Math.round(n), 'dm'); else toast('A number from 1 to 20.'); } break;
    case 'askRoll': answerAsk(currentAsk()?.id, id, null); break;
    case 'askReveal': revealAsk(); break;
    case 'askCancel': cancelAsk(); break;
    case 'askClear': clearAsk(); break;
    case 'cardOnly': setCardOnly(!ui.cardOnly); renderAll(); break;
    case 'cardAct': cardAct(k, +el.dataset.i, el.dataset.res); break;
    case 'cardStep': { const [dx, dy] = k.split(',').map(Number); cardStep(dx, dy); } break;
    case 'scFull': (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())?.catch?.(() => {}); break;
    case 'scSound': toast('Sound is on for this screen.'); break;   // the tap itself unlocks the browser's audio
    case 'scLeave': leaveScreen(); break;   // ✕ out of the table screen (ui/screen.js)
    case 'scLook': openLookPanel(); break;   // 🎨 the TV's own look: quality up to ultra (ui/look.js)
    case 'closeHelp': $('#helpModal').classList.add('hidden'); break;
    case 'help': $('#helpModal').classList.remove('hidden'); break;
    // the threshold (start page)
    case 'thRole': showRole(k); break;
    case 'pickTpl': pickTemplate(k); break;
    case 'beginS0': {
      if (loadLocal() && !confirm('Begin a new campaign at Session Zero? The delve saved on this device will be replaced — Export it first if you want to keep it.')) return;
      setState(null);   // a new campaign: nothing carries over
      newDelve({ name:'Session Zero — Salt for the Lantern & Ladle', seed:'flood-s0-saltroad', floors:3, size:40, template:'saltroad', party:$('#newDemoParty').checked }, false);
      state.campaign.session = 0; ui.tab = 'story'; ui.panelOpen = true; renderAll(); changed();
      toast('Session Zero is on the table. The Story tab has the beats.'); } break;
  }
});
document.addEventListener('change', e => {
  const el = e.target.closest('[data-edit]'); if (!el) return;
  const kind = el.dataset.edit, t = el.dataset.id && tokById(el.dataset.id), sel = ui.selected && tokById(ui.selected);
  if (kind === 'tok' && t){ const fld = el.dataset.f; t[fld] = el.type === 'number' ? (+el.value || 0) : el.value; if (fld === 'maxHp') t.hp = Math.min(t.hp, t.maxHp); if (t.hp > 0 && t.dead && t.kind !== 'monster') t.dead = false; changed(); }
  else if (kind === 'encFam'){ ui.encFam = el.value; rollEncounter(); renderPanel(); }
  else if (kind === 'charOwner'){ setCharacterOwner(el.dataset.id, el.value); renderPanel(); }
  else if (kind === 'tradeHero') tradeHero(el.value);
  else if (kind === 'valleyWagon'){ setWagon(el.value); renderPanel(); }
  else if (kind === 'packCoin'){ if (setCoin(el.dataset.id, el.dataset.k, el.value)) renderPanel(); }
  else if (kind === 'atk' && t){ t.attacks = parseAttacks(el.value); changed(); }
  else if (kind === 'room'){ const r = roomById(state.floors[ui.floor], +el.dataset.id); if (!r) return;
    if (el.dataset.f === 'shape') snapshot('reshape room');
    r[el.dataset.f] = el.dataset.f === 'rise' ? +el.value : el.value;
    if (el.dataset.f === 'shape'){ if (!r.shape) delete r.shape; carve(state.floors[ui.floor], state.tokens.filter(t => t.floor === ui.floor)); updateVision(); syncTokens(); }
    if (el.dataset.f === 'rise'){ snapshot('raise ground'); carve(state.floors[ui.floor], state.tokens.filter(t => t.floor === ui.floor)); syncTokens(); } if (el.dataset.f === 'name') r.named = true; if (!['notes', 'read'].includes(el.dataset.f)) buildFloor(ui.floor); renderPanel(); changed(); }
  else if (kind === 'floorName'){ state.floors[ui.floor].name = el.value; renderTop(); changed(); }
  else if (kind === 'floorTheme'){ state.floors[ui.floor].theme = +el.value; buildFloor(ui.floor); renderPanel(); changed(); }
  else if (kind === 'seat'){ seatPlayer(el.dataset.k, el.value || null); renderPanel(); pushState(); }
  else if (kind === 'import' && el.files[0]) importDelve(el.files[0]);
  else if (kind === 'libImport' && el.files[0]){
    const f = el.files[0]; el.value = ''; toast(`Reading ${f.name}…`);
    f.text().then(text => importLibrary(text, f.name)).then(c => { toast(`📚 ${f.name}: ${c.spells} spells, ${c.species} species, ${c.backgrounds} backgrounds, ${c.feats} feats, ${c.subclasses} subclasses, ${c.monsters} creatures and ${c.items} magic items, in this browser.`); offerLibrary(); renderPanel(); })
      .catch(err => { toast(`Couldn't import that: ${err?.message || err}`); renderPanel(); });
  }
  else if (kind === 'importMap' && el.files[0]){ const r = new FileReader(); r.onload = () => { $('#importText').value = r.result; toast('File loaded — choose how to import it.'); }; r.readAsText(el.files[0]); }
  else if (kind === 'art' && el.files[0]) loadArt(el.dataset.k, el.files[0]);
  else if (kind === 'addCond' && sel && el.value === 'exhaustion'){ exhaust(sel, 1); changed(); }
  else if (kind === 'addCond' && sel && el.value){ if (immuneTo(sel, el.value)) toast(`${sel.name} is immune to ${el.value} by its stat block — added anyway, your call.`); addCond(sel, el.value, -1, null, true); changed(); }
  else if (['propLock', 'propContents', 'propStash', 'propStashDc'].includes(kind)){ const p = selectedProp(); if (p) editProp(ui.selProp.floor, p.id, { propLock:'lock', propContents:'contents', propStash:'stash', propStashDc:'stashDc' }[kind], el.value); }
  else if (kind === 'fightPick' && ui.fight){ if (el.checked) ui.fight.ids.add(el.dataset.id); else ui.fight.ids.delete(el.dataset.id); renderFightSetup(); }
  else if (kind === 'fightGroup' && ui.fight){ ui.fight.group = el.checked; }
  else if (kind === 'fightD20' && ui.fight){ const n = Math.round(+el.value); (ui.fight.d20 ||= {})[el.dataset.id] = n >= 1 && n <= 20 ? n : undefined; }
  else if (kind === 'askCheck') ui.askForm.check = el.value;
  else if (kind === 'askDc') ui.askForm.dc = el.value === '' ? null : +el.value;
  else if (kind === 'askSecret') ui.askForm.secret = el.checked;
  else if (kind === 'ntHandout' && el.files[0]) showHandout(el.files[0]).then(() => renderPanel());
  else if (kind === 'doorDc'){ const dr = selectedDoor(); if (dr){ dr.dc = +el.value || 15; changed(); } }
  else if (kind === 'trapKind'){ const tr = selectedTrap(); if (tr){ tr.kind = el.value; buildFloor(ui.selTrap.floor); changed(); } }
  else if (kind === 'model' && el.files[0]){
    const file = el.files[0], key = el.dataset.k;
    file.arrayBuffer().then(buf => putModel(key, buf, file.name).then(() => { broadcast({ t:'model', key, name:file.name, buf }); toast(`${file.name} loaded.`); renderPanel(); }))
      .catch(err => toast('Could not read that model: ' + (err?.message || err)));
  }
  else if (kind === 'beat'){ markBeat(+el.dataset.k, el.dataset.id, el.checked); }
  else if (kind === 'arm'){ markArm(el.dataset.k, el.checked); renderPanel(); }
  else if (kind === 'bond'){ const B = (state.campaign.bonds ||= {}), n = el.dataset.k; (B[n] ||= {})[el.dataset.f] = el.value; changed(); }
  else if (kind === 'sessNotes'){ state.campaign.notes[el.dataset.k] = el.value; changed(); }
  else if (kind === 'camp'){ if (el.dataset.f === 'weather') handWeather(el.value); else state.campaign[el.dataset.f] = el.value; changed(); renderPanel(); }
  else if (kind === 'fortune'){ state.campaign.fortune[el.dataset.k] = el.value; changed(); }
  else if (kind === 'place'){ state.campaign.places[el.dataset.k] = el.value; changed(); }
  else if (kind === 'dreadName' || kind === 'dreadText'){
    const n = +el.dataset.k; state.content.dread ||= {}; state.content.dread[n] ||= {};
    state.content.dread[n][kind === 'dreadName' ? 'n' : 'text'] = el.value.trim();
    renderTop(); changed();
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'dread') setDread(+e.target.value);
  if (['ntText', 'ntTitle', 'ntLine', 'ntNote'].includes(e.target.id)) ui[e.target.id] = e.target.value;
  if (['ntNoteStrahd', 'ntNoteTell'].includes(e.target.id)) ui[e.target.id] = e.target.checked;
  if (e.target.id === 'ntNoteTo') ui.ntNoteTo = e.target.value;   // the Night tab keeps what's being written
  if (e.target.id === 'libQ'){ ui.libQ = e.target.value; const box = $('#libHits'); if (box) box.innerHTML = libHits(); }
  if (e.target.dataset?.edit === 'gfxVol') setGfx({ volume:+e.target.value });
  if (e.target.id === 'bestSearch'){ ui.bestSearch = e.target.value; const pos = e.target.selectionStart; renderPanel(); const s = $('#bestSearch'); s.focus(); s.setSelectionRange(pos, pos); }
  if (e.target.id === 'ndTemplate' || e.target.id === 'newTemplate'){ const tp = TEMPLATES.find(t => t.id === e.target.value); const b = $(e.target.id === 'ndTemplate' ? '#ndBlurb' : '#newBlurb'); if (b && tp) b.textContent = tp.blurb;
    const fl = $(e.target.id === 'ndTemplate' ? '#ndFloors' : '#newFloors'); if (fl && tp) fl.value = String(tp.floors.length); }
});
function loadArt(key, file){
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const max = 384, s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    state.art[key] = file.type === 'image/png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .86);
    URL.revokeObjectURL(url); syncTokens(); renderPanel(); saveSoon(); broadcast({ t:'art', art:state.art }); toast('Art set.');
  };
  img.src = url;
}
$('#btnPanel').onclick = () => { ui.panelOpen = !ui.panelOpen; renderPanel(); renderDock(); };
$('#btnHelp').onclick = () => $('#helpModal').classList.remove('hidden');
ensureTourButton();   // the help modal's "Show me around" button (idempotent)
ensureGhost();   // Wick, the guide: the help modal's 🕯 toggle, and his watch on the app's redraws (idempotent)
ensureLettersButton();   // the Count's letters: the ✉ desk button, the palette command, the receiver and the hero-tab list (idempotent)
ensureEstate();   // "Our place": the palette command, the receiver and the hero-tab section (idempotent)
ensureLook();   // the 🎨 Look panel and 📸 photo mode: the button, the palette commands, the fps watcher (idempotent)
ensureMapbook();   // the 🗺️ Map Book: the button, the palette command, the live redraw (idempotent)
ensurePuzzles();   // 🧩 puzzles: the button when there's one to work, the sheet, the palette command
ensureChase();   // 🏃 the chase: the DM's sheet and the palette command
ensureHorror();  // 😱 fear and its marks
ensureMobs();    // 👥 the mob
ensureLedger();  // 📒 the ledger
ensureVoices();  // 🗣 voice lines as heroes and creatures act
ensureVoiceWorkshop();   // 🗣 players write their heroes' lines, the DM approves them
ensureWander();   // 🗡 the Wanderer: playing with the game as DM (ui/wander.js)
ensureTableHH();   // 🕹 a player's phone held as a handheld at the table (ui/tablehh.js)
ensureYard();            // 🏮 the Lantern Yard: practice and the Lantern Gate drill before the night begins
ensureChronicle();   // the 📜 Chronicle: the button, the palette command, the record of the story (idempotent)
ensureSoundscape();   // the 🎻 Soundscape: the button, the palette command, the board and its receivers (idempotent)
$('#floorUp').onclick = () => state && goFloor(ui.floor - 1);
$('#floorDown').onclick = () => state && goFloor(ui.floor + 1);
$('#whimBadge').onclick = () => { if (state && isDM()){ ui.tab = 'gaze'; ui.panelOpen = true; renderTabs(); renderPanel(); renderDock(); } };
document.querySelectorAll('#viewSeg button').forEach(b => b.onclick = () => state && setView(b.dataset.view));
// what the palette (ui/palette.js) can't know about on its own: the notebook (ui/notebook.js), and the selected creature's exhaustion
registerCommands([
  ...[['6', 'Dawn', '🌅'], ['12', 'Midday', '☀'], ['18', 'Dusk', '🌇'], ['0', 'Midnight', '🌙']].map(([h, n, icon]) => ({ id:`hour-${h}`, n:`Time: ${n}`, hint:'The sky, the light, the windows and the folk follow', icon, role:'dm', run:() => { setHour(h); renderPanel(); } })),
  { id:'nightRest', n:'A night\'s rest: where they sleep, who keeps watch', hint:'The odds of a disturbance, the comfort, then the night', icon:'🌙', role:'dm', run:() => openRest() },
  { id:'downtime', n:'Days off: recuperate, work, train, research, carouse, keep watch', hint:'What a hero does between adventures', icon:'🌙', role:'dm', run:() => openDowntime() },
  { id:'workshop', n:'Open the workshop', hint:'Build weapons, armour, trinkets and wagons from parts · commission the smith', icon:'🔨', role:'dm', run:() => openWorkshop() },
  { id:'notebook', n:'Open the notebook', hint:'N outside a fight · notes for you alone', icon:'📓', role:'dm', run:toggleNotebook },
  { id:'exhaust', n:'Exhaustion: one more level on the selected creature', hint:'−2 on d20 tests, 5 ft. slower; the sixth kills', icon:'😩', role:'dm',
    run:() => { const t = ui.selected && tokById(ui.selected); if (!t) { toast('Select a creature first.'); return; } exhaust(t, 1); changed(); } },
]);
addEventListener('keydown', e => {
  if (state && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); togglePalette(); return; }   // Ctrl+K / ⌘K works even in a text box
  if (!state || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  const dm = ui.role === 'dm';
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && dm){ e.preventDefault(); undo(); renderDock(); return; }
  // arrow keys and the number pad step the selected creature one square (up = up the screen)
  const STEP = { ArrowUp:[0, -1], ArrowDown:[0, 1], ArrowLeft:[-1, 0], ArrowRight:[1, 0], Numpad8:[0, -1], Numpad2:[0, 1], Numpad4:[-1, 0], Numpad6:[1, 0], Numpad7:[-1, -1], Numpad9:[1, -1], Numpad1:[-1, 1], Numpad3:[1, 1] };
  const st = STEP[e.code] || STEP[e.key];
  if (st && ui.selected && ui.mode === 'select'){ e.preventDefault(); stepSelected(st[0], st[1]); return; }
  if (e.key === 'Escape'){ $('#fightModal').classList.add('hidden'); setMode('select'); ui.selDoor = null; ui.selTrap = null; ui.selProp = null; select(null); closePalette(); closeShortcuts(); }
  else if (e.key === 'PageUp') goFloor(ui.floor - 1);
  else if (e.key === 'PageDown') goFloor(ui.floor + 1);
  else if (e.key === '1') setView('tilt'); else if (e.key === '2') setView('top'); else if (e.key === '3') setView('stack');
  else if (e.key.toLowerCase() === 'f'){ const t = ui.selected && tokById(ui.selected); if (t) focusTile(t.floor, t.x, t.y); }
  else if (e.key.toLowerCase() === 'n' && dm){ if (state.combat.active) nextTurn(); else { e.preventDefault(); toggleNotebook(); } }   // (preventDefault: the N mustn't land in the note box the notebook focuses)   // N is next turn in a fight (and the help text says so); out of one it opens the notebook
  else if (e.key.toLowerCase() === 'w' && dm) whimRoll(ui.floor);
  else if (e.key.toLowerCase() === 'b' && dm){ ui.tab = ui.tab === 'build' ? 'tokens' : 'build'; ui.panelOpen = true; if (ui.tab !== 'build') setMode('select'); renderTabs(); renderPanel(); renderDock(); }
  else if (e.key === '/'){ e.preventDefault(); togglePalette(); }   // the command palette (Firefox would open quick-find)
  else if (e.key === '?') showShortcuts();
  else if ((e.key === 'Delete' || e.key === 'Backspace') && dm && ui.selected) removeToken(ui.selected);
});

export function renderHeroList(){
  const list = myHeroes();
  $('#heroList').innerHTML = list.map(h => `<div class="th-hero">
      <div class="pt" style="background:radial-gradient(circle at 50% 40%,${h.color}66,#120b10 75%)">${h.portrait ? `<img src="${h.portrait}" alt="">` : heroBadgeSVG(heroLook(h), { name:h.name, id:h.id })}</div>
      <div class="nm">${esc(h.name || 'Unnamed')}</div><div class="meta">${esc(originLine(h))} ${esc(classLine(h))}</div>
      <div class="acts"><button class="btn small" data-act="editHero" data-id="${h.id}">Edit</button><button class="btn small" data-act="exportHero" data-id="${h.id}" title="Download">⬇</button><button class="btn small danger" data-act="delHero" data-id="${h.id}" title="Delete">✕</button></div></div>`).join('')
    + `<button class="th-hero new" data-act="newHero"><b>+</b><span>Create a character</span></button>`;
  $('#joinHero').innerHTML = list.map(h => `<option value="${h.id}">${esc(h.name)} — ${esc(classLine(h))}</option>`).join('') + `<option value="">★ My characters at the DM's table${list.length ? '' : ' (or none yet)'}</option>`;
  renderRecentTables(); renderWanderStart();
}
// 🧭 The tables this browser has been let into, newest first: one tap goes back with the hero played there.
const ago = at => { const d = (Date.now() - at) / 864e5; return d < 1 ? 'today' : d < 2 ? 'yesterday' : d < 14 ? `${Math.floor(d)} days ago` : new Date(at).toLocaleDateString(); };
function renderRecentTables(){
  const el = $('#recentTables'); if (!el) return;
  const list = recentTables().slice(0, 4);
  el.classList.toggle('hidden', !list.length);
  el.innerHTML = list.length ? `<label class="muted">Back to a table</label>` + list.map(t => { const h = t.heroId && myHero(t.heroId);
    return `<button class="th-rt" data-act="joinRecent" data-id="${esc(t.tableId)}"><b>${esc(t.label)}</b><span>${esc(t.code)}${h ? ` · ${esc(h.name)}` : ''} · ${ago(t.at)}</span></button>`; }).join('') : '';
}
// The player's name + secret word. The word itself is never stored: only a key made from it.
function signIn(){
  const name = $('#pName').value.trim(), word = $('#pWord').value, prof = myProfile();
  if (!name){ toast('Type your name first (top of the player section).'); $('#pName').focus(); return null; }
  let key;
  if (word) key = playerKey(name, word);
  else if (prof.key && prof.name.toLowerCase() === name.toLowerCase()) key = prof.key;
  else { toast('Pick a secret word — you\'ll use it to get your characters back on another device.'); $('#pWord').focus(); return null; }
  saveProfile({ name, key });
  return { name, key };
}
function renderProfile(){
  const p = myProfile();
  if (!$('#joinCode').value) $('#joinCode').value = savedJoin()?.code || '';
  $('#pName').value = p.name || '';
  $('#pWord').value = '';
  $('#pWordHint').textContent = p.key ? '(remembered on this device)' : '';
}
/* ---------- the threshold: the start page ---------- */
const VOICE = {
  '': ['Our champion. Our prisoner. Our favourite toy.', 'We have built you a board, Strahd, and little lights to move across it.',
       'Set your guests upon it. Thin the mist. Count their heartbeats.', 'Let them believe they came of their own free will.', 'They always do.'],
  dm: ['The valley is yours. It has always been yours.', 'Be generous. Hunger is a better leash than fangs.', 'Invite them to dinner before you invite them to die.'],
  player: ['You have been invited.', 'The road behind you is a courtesy. It can be withdrawn.', 'Come in. Wipe your feet. Mind the salt.'],
};
const TPL_GLYPH = { saltroad:'🧂', andral:'✝', castle:'♜', outbreak:'☣', labyrinth:'✋', deathhouse:'🏚', barovia:'⛪', ironcoffin:'☄', bonegrinder:'⚙', standral:'🕯', blank:'▦' };
let voiceTimer = null, voiceI = 0, role = '';
function cycleVoice(){
  const el = $('#thVoice'); if (!el || $('#startModal').classList.contains('hidden')) return;
  const lines = VOICE[role] || VOICE[''];
  el.classList.add('fade');
  setTimeout(() => { voiceI = (voiceI + 1) % lines.length; el.textContent = lines[voiceI]; el.classList.remove('fade'); }, 1200);
}
function showRole(r){
  role = r || ''; voiceI = -1; cycleVoice();
  $('#thDoors').classList.toggle('hidden', !!role); $('#thDoors').style.display = role ? 'none' : '';
  $('#thDM').classList.toggle('hidden', role !== 'dm'); $('#thPlayer').classList.toggle('hidden', role !== 'player'); $('#thWander').classList.toggle('hidden', role !== 'wander');
  if (role === 'wander') renderWanderStart();
  try { localStorage.setItem('dreaddelve.role', role); } catch {}
  $('#startModal').scrollTop = 0;
}
function pickTemplate(id){
  const tp = TEMPLATES.find(t => t.id === id) || TEMPLATES[0];
  $('#newTemplate').value = tp.id; $('#newBlurb').textContent = tp.blurb; $('#newFloors').value = String(tp.floors.length);
  document.querySelectorAll('.th-world').forEach(b => b.classList.toggle('on', b.dataset.k === tp.id));
}
function worldCard(t){
  const th = THEMES.find(x => x.id === t.floors[0]?.theme) || THEMES[0];
  return `<button class="th-world" data-act="pickTpl" data-k="${t.id}"><span class="art" style="background:radial-gradient(circle at 75% 30%,${th.trim}44,transparent 55%),linear-gradient(135deg,${th.wall},${th.floor} 60%,${th.mist})">${worldSVG(t.id, { c:[th.floor, th.wall, th.trim, th.mist] }) || TPL_GLYPH[t.id] || '✦'}</span>
    <span class="nm">${esc(t.name)}</span><span class="meta">${t.floors.length} floor${t.floors.length === 1 ? '' : 's'}${t.campaign ? ' · campaign' : ''}</span></button>`;
}
export function showStart(){
  renderHeroList(); renderProfile();
  const s = loadLocal();
  $('#continueBox').innerHTML = s ? `<div class="th-continue"><div class="th-feature-art" aria-hidden="true" style="background:radial-gradient(circle at 50% 45%,#9cc23c44,transparent 60%),linear-gradient(#18261f,#0b100d)"><span>${thresholdSVG('continue', { w:84 })}</span></div>
    <div class="th-feature-body"><div class="th-tag" style="color:var(--seep)">Continue</div><h3>${esc(s.meta?.name || 'The delve')}</h3>
    <p>${(s.floors || []).length} floor${(s.floors || []).length === 1 ? '' : 's'} · Gaze ${s.dread || 1}${s.campaign ? ` · Session ${s.campaign.session ?? 0}` : ''} · ${Object.keys(s.characters || {}).length} character sheet${Object.keys(s.characters || {}).length === 1 ? '' : 's'}</p>
    <button class="btn primary" data-act="continue">Return to the table</button></div></div>` : '';
  $('#newSeed').value = randomSeed();
  $('#tplGrid').innerHTML = TEMPLATES.filter(t => t.id !== 'saltroad').map(worldCard).join('');
  pickTemplate('andral');
  const sc = $('#thScene'); if (sc && !sc.firstChild) sc.innerHTML = coverSVG({ w:1600, h:900 });
  // ♛ the doors' emblems and Session Zero's, painted (the emoji were a different picture on every phone)
  document.querySelectorAll('#thDoors .th-door').forEach(b => { const sg = b.querySelector('.th-sigil'); const svg = thresholdSVG(b.dataset.k, { w:58 }); if (sg && svg && !sg.querySelector('svg')) sg.innerHTML = svg; });
  { const fa = document.querySelector('#thDM .th-feature .th-feature-art span'); if (fa && !fa.querySelector('svg')) fa.innerHTML = thresholdSVG('salt', { w:92 }); }   // 🏰 the castle on its crag, behind the threshold
  $('#startModal').classList.remove('hidden');
  let last = ''; try { last = localStorage.getItem('dreaddelve.role') || ''; } catch {}
  const invited = readInvite();
  if (invited){ $('#joinCode').value = invited; history.replaceState?.(null, '', location.pathname); }
  showRole(invited ? 'player' : last || (s && !myProfile().key ? 'dm' : !s && myProfile().key ? 'player' : ''));
  if (!voiceTimer) voiceTimer = setInterval(cycleVoice, 5600);
}
