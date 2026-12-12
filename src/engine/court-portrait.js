/* THE COURT'S FACES — each of the Count's named servants gets a painted portrait: the werewolf with amber eyes under
   wild hair and a pelt, the spawn pale in a dark cape with red eyes, the ghoul grey and rotting, the hag by her oven,
   the revenant and the wight in old armour with cold eyes, the brigand in a hat with his cards, the mist thing under a
   cowl. Rank is worn on the frame (pips, and for his Chosen a bat crest and a blood-red rim); a scar they carry from
   the party shows on the face; one coming back from the dead is half mist, one gone for good is struck through.
   Built from their kind, name and id, so the same servant always has the same face. Pure: no DOM, no Three.js. */
import { portraitSVG } from './portrait.js';

const h32 = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const LOOK = {
  hound:   { skin:['warm', 'olive', 'brown'], hair:[['wild', '#3a2a1a'], ['wild', '#6a6058'], ['wild', '#2a1a10']], garb:[['fur', '#3a2a1a', '#7a5a3a']], eyes:'#f0b030', back:['mist', 'night'], mark:'stubble', prop:'none', beard:.6 },
  spawn:   { skin:['pale'], hair:[['slick', '#1a1418'], ['long', '#2a1a1a'], ['updo', '#3a1a1a']], garb:[['cape', '#140c10', '#7a1020']], eyes:'#ff3030', back:['candles', 'crimson'], mark:'none', prop:'glass', brows:'sharp' },
  ghoul:   { skin:['grey'], hair:[['wild', '#3a3a30'], ['bald', '#5a5a50']], garb:[['shawl', '#2a2a20', '#4a4a3a']], eyes:'#c8e060', back:['mist', 'marsh'], mark:'rot', prop:'none' },
  hag:     { skin:['sallow'], hair:[['covered', '#3a4a2a'], ['wild', '#a8a49a']], garb:[['shawl', '#2a3020', '#6a5a3a']], eyes:'#80ff60', back:['oven', 'ember'], mark:'warts', prop:'ladle', nose:'long' },
  revenant:{ skin:['grey'], hair:[['short', '#5a5048'], ['bald', '#5a5048']], garb:[['armour', '#3a3a40', '#7a2a20']], eyes:'#60a0ff', back:['banner', 'stone'], mark:'scar', prop:'sword', brows:'sharp' },
  turncoat:{ skin:['warm', 'olive', 'light'], hair:[['hat', '#2a2018'], ['short', '#2a1a10']], garb:[['coat', '#3a2a20', '#b89040']], eyes:'', back:['window', 'wine'], mark:'smile', prop:'cards', beard:.5 },
  wight:   { skin:['grey'], hair:[['covered', '#2a2a30'], ['long', '#8a8a80']], garb:[['armour', '#2a2a30', '#5a6a7a']], eyes:'#a0d0ff', back:['banner', 'night'], mark:'lines', prop:'sword' },
  mist:    { skin:['pale'], hair:[['cowl', '#c8c8c8']], garb:[['cowl', '#8a8a90', '#d8d8e0']], eyes:'#d0f0ff', back:['mist', 'night'], mark:'none', prop:'none' },
};
export const COURT_KINDS = Object.keys(LOOK);
const RANK_NAMES = [null, 'Hunter', 'Captain', 'Warlord', 'Chosen'];

/* n: what a card carries of one of them — { k: kind, r: rank 1-4, n: name, e: epithet, s: id, sc: scars, st: '' | 'returning' | 'dead' } */
export function courtRecipe(n = {}){
  const L = LOOK[n.k] || LOOK.spawn, k = h32(`${n.s || ''}:${n.n || ''}:${n.k || ''}`), at = (a, s) => a[(k >>> s) % a.length];
  const [style, hcol] = at(L.hair, 4), [gk, c0, c1] = at(L.garb, 8), bearded = ((k >>> 12) % 100) / 100 < (L.beard || 0);
  return {
    id:'court:' + (n.s || n.n || n.k), name:String(n.n || ''), title:String(n.e || ''),
    skin:at(L.skin, 0), head:[52 + (k >>> 16) % 10, 70 + (k >>> 20) % 8, .55 + ((k >>> 24) % 4) / 10],
    hair:[style, hcol], garb:[gk, c0, c1], eyes:L.eyes, back:L.back,
    mark:n.sc > 0 && L.mark !== 'rot' ? 'scar' : L.mark, prop:L.prop,
    beard:bearded ? hcol : undefined, ears:L.ears, brows:L.brows, nose:L.nose,
  };
}

// The frame's rank: pips at the crown of the oval, and for his Chosen a bat crest and a blood-red rim.
function rankMarks(r){
  r = Math.max(1, Math.min(4, r | 0));
  let s = '';
  if (r === 4){
    s += `<ellipse cx="200" cy="236" rx="184" ry="230" fill="none" stroke="#8a1020" stroke-width="7" opacity=".9"/>`
      + `<path d="M200 12 C190 2 176 0 160 8 C170 10 174 18 172 24 C180 18 190 20 200 30 C210 20 220 18 228 24 C226 18 230 10 240 8 C224 0 210 2 200 12 Z" fill="#1a0608" stroke="#c8a060" stroke-width="2"/>`
      + `<circle cx="194" cy="16" r="1.6" fill="#ff3030"/><circle cx="206" cy="16" r="1.6" fill="#ff3030"/>`;
  } else {
    const xs = r === 1 ? [200] : r === 2 ? [188, 212] : [176, 200, 224];
    for (const x of xs) s += `<path d="M${x} 2 L${x + 7} 14 L${x} 26 L${x - 7} 14 Z" fill="#8a1020" stroke="#c8a060" stroke-width="2"/>`;
  }
  return s;
}
// Coming back from the dead: drifting mist over the face. Gone for good: struck through in red.
const STATE = {
  returning:`<g opacity=".7"><ellipse cx="140" cy="330" rx="150" ry="60" fill="#d8dce0" opacity=".35"/><ellipse cx="270" cy="260" rx="140" ry="50" fill="#d8dce0" opacity=".3"/><ellipse cx="200" cy="400" rx="190" ry="70" fill="#e8ecf0" opacity=".4"/></g>`
    + `<text x="200" y="420" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-style="italic" font-size="20" fill="#f2f2f2" opacity=".85">coming back</text>`,
  dead:`<rect x="0" y="0" width="400" height="500" fill="#000" opacity=".35"/><path d="M60 80 L340 400 M340 80 L60 400" stroke="#8a1020" stroke-width="12" stroke-linecap="round" opacity=".85"/>`,
};

export function courtPortraitSVG(n = {}, opts = {}){
  const svg = portraitSVG(courtRecipe(n), opts), id = 'cv' + h32(JSON.stringify(n)).toString(36);
  const over = STATE[n.st] ? `<clipPath id="${id}"><ellipse cx="200" cy="236" rx="184" ry="230"/></clipPath><g clip-path="url(#${id})">${STATE[n.st]}</g>` : '';
  const add = over + (opts.plate === false ? '' : rankMarks(n.r)), at = svg.lastIndexOf('<g><path d="M70 ');   // under the nameplate
  if (!add) return svg;
  return at > 0 ? svg.slice(0, at) + add + svg.slice(at) : svg.replace(/<\/svg>\s*$/, `${add}</svg>`);
}
// Just the face, for the DM's court list.
export const courtBadgeSVG = (n = {}) => courtPortraitSVG(n, { w:56, h:56, plate:false }).replace('viewBox="0 0 400 500"', 'viewBox="90 92 220 220" preserveAspectRatio="xMidYMid slice"');
// What a card carries: m is a member of the court (engine/nemesis.js).
export const courtFields = m => m && { k:m.kind, r:m.rank, n:m.name, e:m.epithet, s:m.id, sc:(m.scars || []).length, st:m.returning ? 'returning' : m.alive === false ? 'dead' : '' };
export const rankName = r => RANK_NAMES[r] || '';
