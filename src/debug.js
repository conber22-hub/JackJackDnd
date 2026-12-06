/* Console handle (window.DreadDelve) — used by the smoke test and handy when poking at a delve. */
import { state as _s, ui, tokById } from './engine/state.js';
import * as stateMod from './engine/state.js';
import { BEST } from './data/bestiary.js';
import { reach } from './engine/grid.js';
import { shiftFloor } from './game/shift.js';
import { whimRoll, whimStep } from './game/whim.js';
import { rollInitiative, nextTurn, placeMonster, doAttack, runFx, useSpecial, kill, applyDamage, infest } from './game/combat.js';
import { select, doMove, requestMove, setView, goFloor, takeStairs, setDread, doorAction, search, triggerTrap, fall } from './game/actions.js';
import { commitRoom, commitCorridor, placeDoorAt, placeTrapAt, placeStairsAt, placePropAt, placeHouseAt, eraseAt, importMap, newDelve, addFloorBelow, populate, setAutoLink } from './game/build.js';
import { undo, serialize } from './game/session.js';
import { makeNoise } from './game/noise.js';
import { net } from './net/table.js';
import { camera, controls, renderer } from './render/scene.js';
import { rollEncounter, placeEncounter } from './game/fights.js';
import { castSpell, useLegendary, useResistance, lairAction, lairCreature } from './game/combat.js';
import { useFeature, shortRest, longRest, adjustRes } from './game/resources.js';
import { requestAct, answerRequest, receiveAct, queue as requests } from './game/requests.js';
import { setMode } from './ui/input.js';
import { focusTile } from './render/scene.js';
import * as moves from './game/moves.js';
import { resolvePath } from './game/actions.js';
void _s;

export const get = () => stateMod.state;
export { moves, resolvePath };
import { tokenViews, syncTokens } from './render/minis.js';
import { reachState } from './render/effects.js';
export const busy = () => [...tokenViews.values()].some(tv => tv.anim);
export { reachState };
export { syncTokens };   // the death spec: kill() sets t.dead, syncTokens rebuilds the figure and starts the clip
import * as forgeStudio from './render/forge/studio.js';
import * as clips from './render/forge/clips.js';
import * as atlas from './render/atlas.js';
import * as look from './engine/look.js';
export { forgeStudio, clips, atlas, look, renderer };
export { tokenViews };
import * as objects from './game/objects.js';
export { objects };
export { buildFloor } from './render/floors.js';
export { livingInfo } from './render/living.js';   // 🌨 the snow on the wind, the Hunger Moss (render/living.js)
export { yard } from './game/yard.js';   // 🏮 the Lantern Yard on the DM's side (game/yard.js)
import * as maps from './game/maps.js';
export { maps };
export { camera, controls, net, receiveAct, makeNoise, rollEncounter, placeEncounter, castSpell, useLegendary, useResistance, lairAction, lairCreature, useFeature, shortRest, longRest, adjustRes, requestAct, answerRequest, requests };
export { ui, tokById, BEST, reach, shiftFloor, whimRoll, whimStep, rollInitiative, nextTurn, placeMonster, doAttack, runFx, useSpecial, kill, applyDamage, infest,
  select, doMove, requestMove, setView, goFloor, takeStairs, setDread, doorAction, search, triggerTrap, fall,
  commitRoom, commitCorridor, placeDoorAt, placeTrapAt, placeStairsAt, placePropAt, placeHouseAt, eraseAt, importMap, newDelve, addFloorBelow, populate, setAutoLink, undo, serialize, setMode, focusTile };
import * as srd from './data/srd.js';
import * as library from './game/library.js';
export { srd, library };
export { outbox, sendHeld } from './game/outbox.js';
export { addCond, defencesOf, defend, saveRoll, timingFor, currentTurn } from './game/rules.js';
export { exhaust } from './game/combat.js';
export { setHour, valley, travel, makeCamp, arrive } from './game/overworld.js';
export { autoTurn } from './game/combat.js';
export { openTrade } from './ui/trade.js';
export { openWorkshop, closeWorkshop } from './ui/workshop.js';
export { holdings, holdingHere, found, check, place, workDays, hire, meetRaid, growTo, adjustStore } from './game/holdings.js';
export { materials, jobs, transport, quote, startJob, workJob, bringWagon, crafters } from './game/workshop.js';
export { settleTrouble, troubles, stockOf } from './game/trade.js';
export { talkTo, folkPlace } from './game/folk.js';
export { legendOf, resistLeft } from './game/combat.js';
export { applyCharacter } from './game/heroes.js';
export { newHero, heroStats } from './engine/hero.js';
export { courtDay } from './game/court.js';
export { openDowntime } from './ui/downtime.js';
export { planFor, takeDaysOff } from './game/downtime.js';
export { wagonOut, setWagon, wagonMeets, wagonHours } from './game/wagons.js';
export { openRest } from './ui/rest.js';
export { sleep, preview } from './game/rest.js';
export { showHandoutHere } from './ui/screen.js';
export { capture } from './render/post.js';
export { setGfx } from './render/gfx.js';
export { redactForPlayers } from './engine/redact.js';
export { onClientMsg } from './net/table.js';
export { handWeather } from './game/weather.js';
export { wind } from './render/wind.js';
export { floorViews } from './render/floors.js';
export { setDecay, decayOf, decayLines } from './game/decay.js';
export { setBloom, bloomOf } from './game/bloom.js';   // 🌿 the Bloom in the woods
export { horrorHere, showHorror, readHorror } from './game/horror.js';
export * as wander from './game/wander.js';   // 🗡 the Wanderer (game/wander.js): playing with the game as the DM
export * as ways from './game/ways.js';   // 🚪 the ways between places (game/ways.js): way outs, the road's ends, doors
export { stepFxCount } from './render/stepfx.js';   // 👣 what the steps have left (render/stepfx.js)
export { fightFxCount, fightZone, stuckCount } from './render/fightzone.js';   // ⚔ what a fight draws (render/fightzone.js)
export { punchCount, worldSpeed, windUp } from './render/punch.js';   // 💥 a blow felt: the hit-stop, knocks, splashes (render/punch.js)
export { actOn, holdFall } from './render/minis.js';   // (a swing, a blow, a miss on a figure, for poking: actOn(id, 'hit', fromId, { r, crit, kill }))
export { shoulderNow, nearDeathNow, eyesNow } from './ui/followcam.js';   // ⚔ is the fight seen over the hero's shoulder (ui/followcam.js)
export { spellFxCount, spellFx, setSpellSlow, lookOf } from './render/spellfx.js';
export { condFxOn } from './render/condfx.js';
export { deathFxCount } from './render/deathfx.js';
import { dust } from './render/deathfx.js';
// 🌫 dust kicked up at a figure's feet, on its own (to look at it: render/deathfx.js)
export const dustAt = (id, n = 22, o) => { const tv = tokenViews.get(id); if (tv?.group?.parent) dust(tv.group.parent, tv.group.position.clone(), n, o); };
export { turnBannerNow } from './ui/turnbanner.js';   // ⚔ "Your turn" (ui/turnbanner.js)
export { muffledNow } from './audio/sound.js';   // 💓 the music muffled near death (0..2)
export { hitDirNow } from './render/punch.js';   // 🧭 where the last blow on your hero came from
export { chipCount } from './render/hpchip.js';   // 💔 health bars draining after a blow (render/hpchip.js)
export { trailCount } from './render/trails.js';   // 🗡 swings' arcs drawn now (render/trails.js)   // ☠ deaths seen (render/deathfx.js)   // 🌀 what each creature shows it's under (render/condfx.js)   // ✨ spells seen (render/spellfx.js)
export { diceSeen } from './ui/dicemoment.js';
export { facesMade } from './ui/orderstrip.js';   // ⏳ how many turn-order portraits have been made (ui/orderstrip.js)   // 🎲 what the last dice moments said (ui/dicemoment.js)
export * as handheld from './ui/handheld.js';   // 🕹 the handheld skin: the phone as the controller
export * as pocket from './ui/pocketsheet.js';   // 📖 the pocket sheet (ui/pocketsheet.js): the hero's sheet on the handheld's screen
export * as shells from './ui/shells.js';   // 🎨 the shells and stickers (ui/shells.js): the pack and the sticker book
export * as critters from './render/critters.js';   // 🐈 the valley's animals (render/critters.js): dogs, cats, ravens, rats, bats, goats and the crow
export * as screens from './ui/screens-debug.js';   // 🏆 the screens between the fights (ui/victory.js, ui/bestiary.js, ui/trophies.js, ui/levelup.js)
export * as defeat from './ui/defeat.js';   // 🌫 when the party falls (ui/defeat.js): the defeat screen
export * as deathSave from './ui/deathsave.js';   // 💀 three hearts, three skulls (ui/deathsave.js): the death save's moment
export * as callingPicker from './ui/callingpicker.js';   // ⛨ choose your Calling (ui/callingpicker.js): the picker
export * as emblems from './ui/emblems.js';   // ⛨ the twelve emblems (ui/emblems.js): inline SVG, one per Calling
export * as captions from './ui/captions.js';   // 💬 fight captions (ui/captions.js): a short, readable line for each thing that happens in a fight
export * as targetCard from './ui/targetcard.js';   // 🎯 the target card (ui/targetcard.js): a small card for the foe you're aiming at
export { loopFor, musicNow, fightMusicNow } from './ui/regionmusic.js';   // 🎼 the region music (ui/regionmusic.js): which loop is wanted here, which is playing
export { tableHH } from './ui/tablehh.js';   // 🕹 the handheld at the table
export { camTurn, camView, camCrane, renderHud, xpFloatsShown } from './ui/wander.js';   // 🎥 the Wanderer's follow camera
export { viewSize, scene } from './render/scene.js';
export { bus } from './util/core.js';   // 📣 the game's event bus (acted, hurt, healed, turnStart…), for poking at from the console
export { seenNow, canStep } from './engine/grid.js';   // 👁 what the party can see this moment, by floor (tiles); a step's way open
export { shove } from './game/combat.js';   // 🤚 shove(aId, tId, 'push' | 'prone'): in place of a strike (engine/shove.js)
export { showCard } from './ui/hud.js';
export * as dedication from './ui/dedication.js';   // 🕯 Chance's dedication
export { nearestOpen } from './game/actions.js';   // the nearest open square to (x, y) on a floor
export { wardFloats } from './ui/fightfx.js';   // ⛨ how many Ward floats have shown (engine/mech.js)
export { applyMechs, mechCtx } from './game/mechfx.js';   // ⚙ give a token a Calling's features (engine/mech.js)
export { mechsFor, payPrice } from './game/mechfx.js';
export { heal, startTurn } from './game/combat.js';   // 💀 (the death saves' spec)
export { openCreator } from './ui/creator.js';   // the hero creator (for poking and the specs)
export { callingLines } from './engine/calling-voices.js';   // 🗣 a Calling's own lines (ChatGPT's data/calling-voices.js)
export * as rot from './game/rot.js';   // ☣ the rot in play (Codex's engine/rot.js: the stages, the Chorus, the cures)
export { heroFacing } from './ui/followcam.js';   // 🧭 the way the hero faces (the camera stands behind it)
export * as chorus from './ui/chorus.js';
export { moveAllowance } from './game/rules.js';   // ⚙ (a Calling's extra steps: the Callings' spec)
