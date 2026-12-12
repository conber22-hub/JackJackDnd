/* ⚡ LIGHTNING ON THE OUTDOOR MAPS — when the valley's weather is a storm (or dry thunder over the hills, or a
   downpour now and then), a bolt forks down beyond the trees and the whole map flashes cold white for a beat. From
   the Count's Gaze 6 the light comes faintly rose, and the bolts fall closer together. The flash is a short double
   flicker, never more than two flashes in a second, and a single soft glow for anyone who asks for less motion.
   Only the look: nothing here changes a rule or what anyone can see. Pure: numbers only (render/lightning.js draws it). */

// What a sky does: seconds between strikes [least, most], and how bright.
export const STORMS = {
  storm:{ gap:[4, 11], power:1 },
  'dry-thunder':{ gap:[7, 18], power:.8 },
  downpour:{ gap:[16, 34], power:.55 },
};
// The kind of sky from the valley's weather (game/weather.js wxNow().kind), or from the DM's own words.
export function stormOf(kind, text = ''){
  if (kind && STORMS[kind]) return { kind, ...STORMS[kind] };
  const w = String(text || '').toLowerCase();
  if (/thunder|lightning|storm/.test(w)) return { kind:/dry/.test(w) ? 'dry-thunder' : 'storm', ...STORMS[/dry/.test(w) ? 'dry-thunder' : 'storm'] };
  return null;
}
// Seconds to the next strike: a random wait in the storm's range, a fifth shorter from Gaze 6.
export function nextStrike(rng, spec, gaze = 1){
  if (!spec) return Infinity;
  const [a, b] = spec.gap, s = a + (b - a) * rng();
  return +(s * (gaze >= 6 ? .8 : 1)).toFixed(2);
}
// How bright the flash is s seconds after a strike, 0..1: a hard flash, a dip, a second flash, then a fade. Soft:
// one rise and fall, for prefers-reduced-motion.
export const FLASH_LONG = .9;
export function flashAt(s, soft = false){
  if (!(s >= 0) || s > FLASH_LONG) return 0;
  if (soft) return +(Math.sin(Math.PI * s / FLASH_LONG) * .35).toFixed(3);
  const hit = (at, w, h) => (s >= at && s < at + w) ? h * (1 - (s - at) / w) : 0;
  return +Math.min(1, hit(0, .1, 1) + hit(.2, .14, .75) + (s >= .34 ? .18 * (1 - (s - .34) / (FLASH_LONG - .34)) : 0)).toFixed(3);
}
// The flash's colour: cold blue-white, faintly rose from Gaze 6.
export const flashColour = gaze => gaze >= 6 ? '#ffd6dc' : '#d6e4ff';
/* The bolt's shape in its own frame (x sideways, y up, z toward the viewer): the trunk from the sky to the ground in
   jagged steps, and two or three branches that fork off it and die away. rng: () => 0..1. */
export function boltPoints(rng, { top = 22, segs = 12, jag = 1.5 } = {}){
  const main = []; let x = 0, z = 0;
  for (let i = 0; i <= segs; i++){
    const y = top * (1 - i / segs);
    if (i){ x += (rng() - .5) * jag * 2; z += (rng() - .5) * jag * .6; }
    main.push({ x:+x.toFixed(3), y:+y.toFixed(3), z:+z.toFixed(3) });
  }
  const branches = [], nb = 2 + Math.floor(rng() * 2);
  for (let b = 0; b < nb; b++){
    const from = 2 + Math.floor(rng() * (segs - 5)), dir = rng() < .5 ? -1 : 1, len = 3 + Math.floor(rng() * 3);
    let { x:bx, y:by, z:bz } = main[from]; const br = [{ x:bx, y:by, z:bz }];
    for (let i = 0; i < len; i++){ bx += dir * (.6 + rng() * jag); by -= top / segs * (.6 + rng() * .5); bz += (rng() - .5) * .5; br.push({ x:+bx.toFixed(3), y:+Math.max(by, 0).toFixed(3), z:+bz.toFixed(3) }); }
    branches.push(br);
  }
  return { main, branches };
}
// A small seeded random, so a test (or two screens) can draw the same bolt.
export function seeded(seed = 1){
  let v = seed >>> 0;
  return () => { v = (v + 0x6D2B79F5) | 0; let t = Math.imul(v ^ (v >>> 15), v | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
