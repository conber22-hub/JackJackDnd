/* DREAD DELVE — boot + the render loop. See DREAD-DELVE-ROADMAP.md for the code map. */
import * as THREE from 'three';
import { state, ui, dreadLevel } from './engine/state.js';
import { THEMES } from './data/themes.js';
import { WHISPERS } from './data/dread.js';
import { pick, $ } from './util/core.js';
import { bus } from './util/core.js';
import { moonlight } from './engine/valley-calendar.js';
import { scene, camera, controls, renderer, ambient, hemi, moon, rim, runTweens, fx } from './render/scene.js';
import { renderFrame, applyResolution } from './render/post.js';
import { onPropModels } from './render/propmodels.js';
import { gfx, onGfx, shadowsOn, painted, ultra } from './render/gfx.js';
import { loadStoredModels } from './render/models.js';
import { setDrone, setAmbience } from './audio/sound.js';
import { syncTokens } from './render/minis.js';
import { buildAllFloors, buildFloor, groundWeather } from './render/floors.js';
import { updateOmens, witherLevel } from './render/omens.js';
import { updateFolk } from './render/folk.js';
import { daylight } from './engine/daylight.js';
import { windowGlow } from './render/props.js';
import { walk } from './engine/tiles.js';
import { floorViews, mist } from './render/floors.js';
import { tokenViews } from './render/minis.js';
import { poseRig } from './render/forge/anim.js';
import { selRing, updatePings, updateGroupRings } from './render/effects.js';
import { tickFightFx } from './render/fightzone.js';
import { tickPunch, worldSpeed } from './render/punch.js';
import { tickSpellFx } from './render/spellfx.js';
import { tickCondFx } from './render/condfx.js';
import { tickDeathFx } from './render/deathfx.js';
import { tickTrails } from './render/trails.js';
import { tickChips } from './render/hpchip.js';
import { wireFightFx } from './ui/fightfx.js';
import { startCaptions } from './ui/captions.js';
import { wireFightSfx } from './ui/fightsfx.js';
import { wireRecord } from './game/record.js';
import { wireDice } from './ui/dicemoment.js';
import { updateAmbience, weatherKind } from './render/ambience.js';
import { updateWind, wind as windNow_ } from './render/wind.js';
const windNow = () => windNow_.force.value;
import { updateGroundMist } from './render/groundfog.js';
import { updateLiving } from './render/living.js';
import { updateSkyline } from './render/skyline.js';
import { sendWhisper } from './ui/hud.js';
import { renderPanel } from './ui/panels.js';
import { showStart } from './ui/events.js';
import { showDedication, memorialFoot } from './ui/dedication.js';
import { bootScreenUI } from './ui/screen.js';
import { initCardOnly } from './ui/cards.js';
import { runLocalScreen, listenForScreens } from './net/screen.js';
import { joinTable, readInvite, net, setScreenNow } from './net/table.js';
import { nightNow } from './game/night.js';
import { initSaves } from './game/session.js';
import { onAskChange } from './game/asks.js';
import { loadLibrary, onLibrary } from './game/library.js';
import './ui/input.js';
import * as api from './debug.js';
import { startInk } from './ui/ink.js';

// the DM's books (game/library.js): load them from this browser, and redraw what lists them when they change
onLibrary(() => renderPanel()); loadLibrary();
bus.on('log', () => { if (ui.tab === 'table' || ui.tab === 'log' || ui.role === 'player') renderPanel(); });
bus.on('models', key => { if (!state) return; if (String(key).startsWith('kit:')) buildAllFloors(); syncTokens(); });
function applyQuality(){
  renderer.shadowMap.enabled = shadowsOn(); renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  applyResolution();   // ultra: the device's full resolution (render/post.js)
  if (state){ buildAllFloors(); syncTokens(); }
}
onGfx(applyQuality); applyQuality();
onPropModels(() => { if (state){ buildAllFloors(); syncTokens(); } });   // a prop's 3D model has arrived: redraw with it (render/propmodels.js)
loadStoredModels();

const clock = new THREE.Clock(), rimDir = new THREE.Vector3();
let whisperAt = performance.now() + 30000;
const fogDark = new THREE.Color('#0d0b10'), fogRed = new THREE.Color('#140808'), redMist = new THREE.Color('#7a2a2a');
// the lights as scene.js made them (under a roof and underground), and the hour's, outdoors
const AMB0 = ambient.color.clone(), HEMI0 = hemi.color.clone(), MOON0 = moon.color.clone(), MOONP0 = moon.position.clone();
const dlCol = new THREE.Color(), dlPos = new THREE.Vector3(), dlFog = new THREE.Color();
function outdoorFog(){
  const th = THEMES[state.floors[ui.floor]?.theme] || THEMES[0], out = (th.walls === 'trees' || th.walls === 'mixed') && th.id !== 'tavern';
  const hour = state.campaign?.valley?.hour ?? state.hour;
  return out && hour != null ? dlFog.set(daylight(hour).fog) : fogDark;
}
/* The sun's (and the moon's) shadows, outdoors at High and Ultra: trees, houses and heroes throw them across the
   ground, long at dawn and dusk. The shadow follows the view (a 48-square box round what the camera looks at). */
const sunAim = new THREE.Vector3(), sunDir = moon.position.clone();
function sunShadow(DL){
  const on = !!DL && shadowsOn() && ui.view !== 'stack';
  if (moon.castShadow !== on){ moon.castShadow = on;
    if (on){ moon.shadow.mapSize.set(ultra() ? 4096 : 2048, ultra() ? 4096 : 2048); Object.assign(moon.shadow.camera, { left:-24, right:24, top:24, bottom:-24, near:1, far:140 }); moon.shadow.camera.updateProjectionMatrix();
      moon.shadow.bias = -.0006; moon.shadow.normalBias = .05; if (!moon.target.parent) scene.add(moon.target); } }
  if (!on){ moon.position.copy(sunDir); if (moon.target.parent){ moon.target.position.set(0, 0, 0); moon.target.updateMatrixWorld(); } return; }
  // (the light keeps its direction, moved to stand over the view)
  sunAim.copy(sunDir).normalize().multiplyScalar(60);
  moon.target.position.copy(controls.target); moon.target.updateMatrixWorld();
  moon.position.copy(controls.target).add(sunAim);
}
const lblAt = new THREE.Vector3();
// ⚔ weapons up: in a fight, a forged figure that stands easy (heroic, sly, the spellcaster's) stands on guard instead;
// the stiff, the shambling and the regal keep their own way of standing
const EASY = new Set(['hero', 'sneak', undefined, '']);
const fightStance = (fig, id) => state?.combat?.active && state.combat.order.includes(id) && EASY.has(fig.userData.rig?.look?.pose) ? 'ready' : null;
function frame(){
  requestAnimationFrame(frame);
  const raw = clock.getDelta(), dt = Math.min(raw, .05), now = performance.now(), t = now / 1000;
  const ease = 1 - Math.pow(.97, Math.min(raw, 1) * 60);   // the same 3%-a-frame easing at any frame rate
  runTweens(now);
  if (state){
    if (state.dread !== frame.dread){ frame.dread = state.dread; setDrone(state.dread); }
    const D = dreadLevel();
    const fogTarget = D.fog * (ui.view === 'stack' ? .3 : ui.view === 'top' ? .35 : 1) * (ui.tab === 'build' && ui.role === 'dm' && !ui.tableView ? .5 : 1);
    scene.fog.density += (fogTarget - scene.fog.density) * Math.min(1, ease * 1.7);
    scene.fog.color.lerp(state.dread >= 8 ? fogRed : outdoorFog(), .02);
    // the DM gets a little work-light; taverns and villages are lit, dungeons are not
    const th = THEMES[state.floors[ui.floor]?.theme] || THEMES[0], outdoor = (th.walls === 'trees' || th.walls === 'mixed') && th.id !== 'tavern';
    // outdoors the valley's clock matters (engine/daylight.js): a pale grey day, amber dawn and dusk, moonlit night;
    // the light's colour and the way it falls follow the hour, and windows glow once it's dark. (Players get the hour
    // as state.hour: engine/redact.js.)
    const hour = state.campaign?.valley?.hour ?? state.hour;
    const DL = outdoor && hour != null ? daylight(hour) : null;
    const lit = (th.light || 1) * (DL ? DL.lightK : 1);
    const k2 = Math.min(1, ease * .6);
    ambient.color.lerp(DL ? dlCol.set(DL.amb) : AMB0, k2); hemi.color.lerp(DL ? dlCol.set(DL.amb).lerp(HEMI0, .35) : HEMI0, k2);
    // by night the moon's own light (engine/valley-calendar.js): dim at the new moon, bright and silver at the full, red from Gaze 6
    const vday = state.campaign?.valley?.day ?? state.day, ML = DL && vday ? moonlight(vday, state.dread) : null;
    moon.color.lerp(DL ? dlCol.set(DL.sun > 0 ? (DL.warm > .3 ? '#e0a27a' : '#d6d2cc') : ML ? ML.color : '#7f8cc0') : MOON0, k2);
    sunDir.lerp(DL ? dlPos.set(DL.dir.x, DL.dir.y, DL.dir.z) : MOONP0, k2);   // (where the light comes from; sunShadow() stands it over the view)
    windowGlow(DL ? DL.windows : 1);
    if (t - (frame.ambAt || 0) > 1){ frame.ambAt = t;   // the room's own sound
      const w = weatherKind(); if (!ui.soundscapeHolds) setAmbience(outdoor ? (w && w !== 'snow' ? 'rain' : 'wind') : th.id === 'tavern' ? 'fire' : ['undertow', 'cellar', 'womb'].includes(th.id) ? 'water' : 'drips');
      // the weather changed (a new day, the DM's desk), or his Gaze withered the land: redraw the outdoor maps' ground
      const gw = JSON.stringify(groundWeather()) + '|' + witherLevel();   // (and the land withering under his Gaze)
      if (frame.gw !== undefined && frame.gw !== gw) state.floors.forEach((f, L) => { const t2 = THEMES[f.theme]; if (t2 && (t2.walls === 'trees' || t2.walls === 'mixed')) buildFloor(L); });
      frame.gw = gw; }
    ambient.intensity += (D.amb * 1.5 * lit * (ui.role === 'dm' && !ui.tableView ? 1.35 : 1) - ambient.intensity) * ease;
    const k = ambient.intensity / .93; hemi.intensity = .45 * k * (DL ? DL.fill : 1); moon.intensity = 1.1 * k * (DL ? DL.sunK : 1) * (ML ? 1 + (ML.k - 1) * DL.night : 1);
    sunShadow(DL);
    const hue = new THREE.Color(D.hue);
    // 💥 the hit-stop (render/punch.js): at a blow's impact the figures' swings and clips hold still, then (a killing
    // blow) run slow; an action's clock is pushed on by the time it was held
    const ws = worldSpeed(now), adt = dt * ws;
    for (const tv of tokenViews.values()){
      const g = tv.group, u = g.userData, fig = u.fig;
      if (u.light){ u.light.intensity = u.light.userData.base * (1 - D.flick * (.5 + .5 * Math.sin(t * 13 + g.id) * Math.sin(t * 7.3 + g.id * 2))); if (u.light.userData.torch) u.light.color.lerp(hue, .05); }
      // name plates keep their size on the screen however close the camera comes (over the shoulder in a fight), and
      // the hero whose shoulder it is loses theirs (ui/followcam.js)
      if (tv.label){ const L = tv.label, b = L.userData.base || (L.userData.base = L.scale.clone()); g.getWorldPosition(lblAt);
        const k = Math.max(.28, Math.min(1, camera.position.distanceTo(lblAt) / 13)); L.scale.set(b.x * k, b.y * k, 1); L.visible = g.userData.tokenId !== ui.shoulderOf; }
      if (!fig || !g.visible) continue;
      if (g.userData.wasDead && !fig.userData.rig?.clip) continue;   // the dead rest — unless a death clip is playing, which poseRig drives
      if (fig.userData.rig){ const rg = fig.userData.rig; if (ws < 1){ const h = dt * (1 - ws); if (rg.action) rg.action.t0 += h; if (rg.clip) rg.clip.t0 += h; } poseRig(fig, t, adt, !!tv.anim, fightStance(fig, g.userData.tokenId)); continue; }   // forged figures animate themselves
      if (fig.userData.billboard){ const v = camera.position.clone(); g.worldToLocal(v); fig.rotation.y = Math.atan2(v.x, v.z); }
      if (fig.userData.hover) fig.position.y = .15 + Math.sin(t * 2 + g.id) * .08;
      if (fig.userData.pulse){ const s = 1 + Math.sin(t * 2.4 + g.id) * .04; fig.scale.set(s, 1 / s, s); }
      if (fig.userData.skitter) fig.rotation.y = Math.sin(t * 6 + g.id) * .25;
      if (u.mixer) u.mixer.update(adt);
      if (fig.userData.prowl) fig.position.y = Math.abs(Math.sin(t * 3 + g.id)) * .02;
      if (!fig.userData.hover && !fig.userData.pulse && !fig.userData.billboard) fig.scale.y = 1 + Math.sin(t * 1.6 + g.id) * .012;   // breathing
      if (fig.userData.climber) climb(g, fig, t);
      fig.traverse(c => { const s = c.userData.sway; if (s){ c.rotation.x = s.rx + Math.sin(t * 1.8 + s.ph) * s.amp; c.rotation.z = s.rz + Math.cos(t * 1.3 + s.ph) * s.amp * .6; } });
      if (fig.userData.halo) fig.children.forEach(c => { if (c.userData.orbit !== undefined){ const a = c.userData.orbit + t * .6; c.position.x = Math.cos(a) * .22; c.position.z = Math.sin(a) * .22; } });
      fig.children.forEach(c => { if (c.userData.flame) c.scale.x = c.scale.z = .8 + Math.random() * .4; });
    }
    floorViews.forEach(fv => fv?.group.visible && fv.built.traverse(o => { if (o.userData.spin) o.rotation.y += dt * o.userData.spin; if (o.userData.spinZ) o.rotation.z += dt * o.userData.spinZ; if (o.userData.trapId && o.userData.pulse) o.children[0].scale.setScalar(1.05 + Math.sin(t * 3) * .08); }));
    updateAmbience(t, dt);   // candle and fire light, rain and snow
    updateWind(t);       // the woods, the grass and the corn in the day's wind (render/wind.js)
    updateGroundMist(floorViews[ui.floor], t);
    updateLiving(floorViews[ui.floor], t);   // 🍄 the Hunger Moss grows and glows; the blackwater's Gaze (render/living.js)
    { const hx = floorViews[ui.floor]?.horrorFx; if (hx) hx.fx.update(t, { gaze:state.dread || 1, wind:windNow(), dmReveal:hx.shown }); }   // 🕯 the roadside horrors' lights   // fog days: banks of mist over the ground
    updateSkyline(t);        // the castle on the horizon
    updateOmens(t, dt);      // the valley answers his Gaze: ravens, eyes in the trees, the Mists, a red sky
    updateFolk(t, dt);       // the valley's people going about their day (render/folk.js)
    // walls breathe red when his Gaze is high
    floorViews.forEach(fv => { if (!fv) return; const m = fv.mats.wall; m.emissive.set('#5a0a10'); m.emissiveIntensity = state.dread >= 7 ? (state.dread - 6) * .06 * (1 + Math.sin(t * 1.3)) : 0; });
    // selection ring
    const st = ui.selected && tokenViews.get(ui.selected);
    updateGroupRings();
    if (st && selRing.visible){ st.group.getWorldPosition(selRing.position); selRing.position.y += .08; selRing.rotation.y += dt; selRing.material.opacity = .6 + Math.sin(t * 4) * .3; }
    // mist drift
    const mp = mist.geometry.attributes.position; for (let i = 0; i < mp.count; i++){ mp.array[i*3] += Math.sin(t * .2 + i) * .004; mp.array[i*3+2] += .006; if (mp.array[i*3+2] > 30) mp.array[i*3+2] = -30; } mp.needsUpdate = true;
    mist.material.opacity = .08 + state.dread * .018; mist.material.color.lerp(new THREE.Color((THEMES[state.floors[ui.floor]?.theme] || THEMES[0]).mist), .02);
    if (state.dread >= 8) mist.material.color.lerp(redMist, .01);
    updatePings(now); tickFightFx(now); tickPunch(now); tickSpellFx(now); tickCondFx(now); tickDeathFx(now); tickTrails(now); tickChips(now);   // (⚔ what each action leaves over the figures: ui/fightfx.js)
    // whispers
    if (ui.whispers && ui.role === 'dm' && state.dread >= 3 && now > whisperAt){ whisperAt = now + (60 - state.dread * 4.5) * 1000 * (0.6 + Math.random() * .8); sendWhisper(pick(WHISPERS)); }
    $('#bloodrim').style.boxShadow = `inset 0 0 ${state.dread * 14}px rgba(150,20,30,${(state.dread - 1) * .05})`;
  }
  controls.update();
  if (fx.shake > 0){ fx.shake = Math.max(0, fx.shake - dt * .2); camera.position.x += (Math.random() - .5) * fx.shake; camera.position.y += (Math.random() - .5) * fx.shake; }
  // painted style: a warm rim light from behind what the camera looks at (the lit edge of an illustrated poster)
  if (painted()){ rimDir.copy(controls.target).sub(camera.position).setY(0).normalize(); rim.target.position.copy(controls.target); rim.position.copy(controls.target).addScaledVector(rimDir, 18).setY(controls.target.y + 9); rim.intensity = 1.7; }
  else rim.intensity = 0;
  if (!(ui.cardOnly && ui.role === 'player')) renderFrame(t, state ? (state.dread - 1) / 9 : 0);   // card only: the TV has the map
}

// Hands crawl up onto the nearest wall and cling there.
function climb(g, fig, t){
  const id = g.userData.tokenId, tok = state.tokens.find(x => x.id === id); if (!tok) return;
  const f = state.floors[tok.floor]; let dir = null;
  for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx = tok.x + dx, ny = tok.y + dy; if (nx < 0 || ny < 0 || nx >= f.W || ny >= f.H || !walk(f.grid[ny * f.W + nx])){ dir = [dx, dy]; break; } }
  const tx = dir ? dir[0] * .32 : 0, tz = dir ? dir[1] * .32 : 0, ty = dir ? .45 : 0;
  const rx = dir ? -dir[1] * 1.25 : 0, rz = dir ? dir[0] * 1.25 : 0;
  fig.position.x += (tx - fig.position.x) * .08; fig.position.z += (tz - fig.position.z) * .08; fig.position.y += (ty + Math.sin(t * 5 + g.id) * .03 - fig.position.y) * .08;
  fig.rotation.x += (rx - fig.rotation.x) * .08; fig.rotation.z += (rz - fig.rotation.z) * .08;
}

// ?screen: this window is the table screen for the TV (ui/screen.js) — of this computer's DM window, or of a
// table on another device (?screen=CODE). Otherwise the threshold (start page).
const scr = new URLSearchParams(location.search).get('screen');
if (scr !== null){
  readInvite(); bootScreenUI(); $('#startModal')?.classList.add('hidden');
  if (scr.length >= 4){ joinTable(scr, '📺 Table screen', 'screen-' + Math.random().toString(36).slice(2, 8)); net.join.screen = true; }
  else runLocalScreen();
} else initSaves().then(() => { showStart(); memorialFoot(); showDedication(); });   // the save is cached before the start screen reads it; 🕯 Chance's dedication (ui/dedication.js)
initCardOnly();   // a player's phone at an in-person game: no 3D (ui/cards.js)
setScreenNow(nightNow); listenForScreens();
onAskChange(() => { if (ui.tab === 'night') renderPanel(); });
wireFightFx(); wireFightSfx(); wireRecord(); wireDice(); startCaptions();   // (💬 Muse's fight captions: ui/captions.js)
frame();
window.DreadDelve = api;   // handy for debugging in the console: DreadDelve.state, DreadDelve.shiftFloor(0), …

// 🖋 emoji that open a button or heading anywhere become inked drawings (ui/ink.js)
startInk();
