/* HERO CAMEOS — a hero's painted portrait, drawn in code from the look they chose in the creator (skin, hair and its
   colour, beard, horns, what they wear and its colours, a glow in the eyes), so a hero with no picture of their own
   still has a face: on the TV's party bar and turn order, and on the threshold's list of heroes. It is the same
   cameo the campaign's faces use (engine/portrait.js), from a recipe built here. Pure: no DOM, no Three.js. */
import { portraitSVG } from './portrait.js';
import { normalizeLook } from './look.js';

const HAIR = { bald:'bald', short:'short', crop:'short', long:'long', braid:'long', tied:'bun', bun:'bun', topknot:'bun', wild:'wild', mohawk:'wild' };
const GARB = { robe:'robe', vestments:'robe', monk:'robe', relic:'robe', tunic:'jacket', leather:'jacket', hide:'fur', rags:'shawl', noble:'coat', chain:'armour', half:'armour', plate:'armour', cuirass:'armour' };
const HEAD = { human:[54, 74, .7], elf:[48, 76, .5], dwarf:[62, 70, .95], halfling:[54, 64, .6], gnome:[52, 62, .55], orc:[62, 74, 1], tiefling:[52, 74, .6], dragonborn:[60, 78, .9], goliath:[62, 80, .95] };
const BACKS = ['mist', 'candles', 'window', 'halo', 'banner'], TONES = ['night', 'candle', 'crimson', 'stone', 'ember', 'wine', 'moss'];
const h32 = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

/* look: a hero's look (engine/look.js); name, title: the nameplate. → a recipe for portraitSVG */
export function heroRecipe(look, { name = '', title = '', id = '' } = {}){
  const L = normalizeLook(look || {}), k = h32(id || name || L.seed);
  const hat = ['hat', 'pointed'].includes(L.helm), hood = L.cloak === 'hood';
  return {
    id:'hero:' + (id || name), name:String(name || ''), title:String(title || ''),
    skin:L.skin, head:HEAD[L.body] || HEAD.human,
    hair:[hood ? 'covered' : hat ? 'hat' : HAIR[L.hair] || 'short', hood ? L.cloakCol : hat ? L.c1 : L.hairCol],
    garb:[L.cloak === 'pelt' ? 'fur' : L.cloak === 'cape' || L.cloak === 'mantle' ? 'cape' : GARB[L.outfit] || 'jacket', L.c1, L.c2],
    eyes:L.glow ? L.eyes : '', back:[BACKS[k % BACKS.length], TONES[(k >> 4) % TONES.length]],
    mark:L.beard === 'stubble' ? 'stubble' : 'none', prop:'none',
    beard:L.beard !== 'none' && L.beard !== 'stubble' ? L.hairCol : undefined, beardStyle:L.beard === 'moustache' ? 'moustache' : undefined,
    ears:['elf'].includes(L.body) ? 'pointed' : undefined,
    crown:L.horns !== 'none' ? 'horns' : undefined, hornCol:L.hornCol,
  };
}
// The whole cameo, with its nameplate.
export const heroCameoSVG = (look, meta = {}, opts = {}) => portraitSVG(heroRecipe(look, meta), opts);
// Just the face, cropped round the head, for small round places. Kept per look, since those places redraw often.
const BADGES = new Map();
export function heroBadgeSVG(look, meta = {}){
  const k = JSON.stringify([look, meta.name, meta.id]);
  if (!BADGES.has(k)){
    if (BADGES.size > 100) BADGES.clear();
    BADGES.set(k, portraitSVG(heroRecipe(look, meta), { w:64, h:64, plate:false }).replace('viewBox="0 0 400 500"', 'viewBox="90 92 220 220" preserveAspectRatio="xMidYMid slice"'));
  }
  return BADGES.get(k);
}
