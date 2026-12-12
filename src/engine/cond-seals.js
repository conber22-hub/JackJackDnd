/* CONDITION SEALS — each condition (prone, restrained, frightened, charmed …) and concentration as a small
   enamel seal drawn in code, in the condition's own colour, in place of a text symbol: a chain for restrained,
   a skull for frightened, a heart for charmed, a flame for raging, a cracked stone for petrified. They sit under
   the faces on the TV's party bar and turn order and in the DM's initiative list, where an emoji was too small
   to read from the couch. Pure: no DOM, no Three.js. */
import { CONDITIONS } from '../data/dread.js';

const hex = c => { const m = /^#?([0-9a-f]{6})$/i.exec(String(c || '')); return m ? [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)) : [136, 136, 136]; };
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };

// each glyph in a 100 × 100 box, in currentColor: strokes are 'S', fills are 'F'
const G = {
  prone:'F<circle cx="24" cy="56" r="9"/><rect x="34" y="50" width="44" height="13" rx="6"/>S<path d="M18 74 H84" stroke-width="6"/>',
  restrained:'S<rect x="16" y="38" width="34" height="22" rx="11" stroke-width="8"/><rect x="42" y="42" width="34" height="22" rx="11" stroke-width="8" transform="rotate(-12 59 53)"/>',
  grappled:'F<path d="M30 74 V46 q0 -8 8 -8 q4 -10 12 -6 q4 -8 12 -4 q6 -6 12 2 q6 2 6 10 V60 q0 16 -16 16 H34 q-4 0 -4 -2z"/>S<path d="M42 40 v14 M54 36 v16 M66 38 v14" stroke-width="3" stroke="#000" stroke-opacity=".4"/>',
  frightened:'F<path d="M50 20 q-24 0 -24 24 q0 12 8 16 v10 h32 v-10 q8 -4 8 -16 q0 -24 -24 -24z"/><path d="M38 72 h24 v8 h-24z"/>C<circle cx="41" cy="46" r="7"/><circle cx="59" cy="46" r="7"/><path d="M50 54 l-4 7 h8z"/>',
  blinded:'S<path d="M14 50 Q50 18 86 50 Q50 82 14 50Z" stroke-width="7"/><path d="M22 80 L78 20" stroke-width="8"/>F<circle cx="50" cy="50" r="10"/>',
  paralyzed:'F<path d="M56 12 L28 54 H46 L38 88 L72 40 H54 Z"/>',
  poisoned:'F<path d="M50 14 Q74 46 74 60 a24 24 0 0 1 -48 0 Q26 46 50 14Z"/>C<circle cx="42" cy="60" r="6"/><circle cx="56" cy="68" r="4"/>',
  stunned:'F<path d="M50 14 l6 14 15 1 -12 9 4 15 -13 -8 -13 8 4 -15 -12 -9 15 -1z"/>S<path d="M18 64 Q50 92 82 64" stroke-width="6"/><path d="M24 76 l-8 2 M76 76 l8 2" stroke-width="5"/>',
  'no healing':'F<path d="M40 16 H60 V40 H84 V60 H60 V84 H40 V60 H16 V40 H40 Z"/>C<path d="M58 14 L46 40 L58 52 L42 86 L50 54 L38 42 Z"/>',
  seeded:'F<path d="M18 56 Q18 26 50 24 Q82 26 82 56 Z"/><rect x="42" y="56" width="16" height="26" rx="4"/>C<circle cx="36" cy="42" r="5"/><circle cx="58" cy="36" r="4"/><circle cx="66" cy="48" r="5"/>',
  charmed:'F<path d="M50 82 L20 52 Q8 38 20 26 Q34 14 50 32 Q66 14 80 26 Q92 38 80 52 Z"/>',
  incapacitated:'S<circle cx="50" cy="50" r="30" stroke-width="9"/><path d="M29 71 L71 29" stroke-width="9"/>',
  raging:'F<path d="M50 88 Q22 86 24 60 Q26 44 38 34 Q36 50 46 52 Q40 30 56 12 Q56 32 70 44 Q80 56 76 68 Q72 86 50 88Z"/>C<path d="M50 84 Q38 80 40 68 Q42 60 48 56 Q48 66 56 66 Q62 72 58 80 Q56 84 50 84Z"/>',
  unconscious:'S<path d="M22 30 H46 L22 54 H46" stroke-width="7"/><path d="M54 52 H76 L54 74 H76" stroke-width="6"/>',
  invisible:'S<circle cx="50" cy="28" r="11" stroke-width="5" stroke-dasharray="6 5"/><path d="M30 84 V58 Q30 44 50 44 Q70 44 70 58 V84" stroke-width="5" stroke-dasharray="7 6"/>',
  petrified:'F<path d="M20 80 L26 30 L50 18 L76 28 L82 78 Z"/>C<path d="M50 18 L44 40 L56 52 L46 80 L52 80 L62 52 L50 40 L54 18Z"/>',
  deafened:'S<path d="M40 76 Q30 76 32 64 Q34 56 44 52 Q56 46 56 34 Q56 22 44 22 Q30 22 30 38" stroke-width="7"/><path d="M20 82 L80 18" stroke-width="7"/>',
  exhaustion:'S<path d="M28 14 H72 M28 86 H72 M32 14 Q32 40 50 50 Q68 60 68 86 M68 14 Q68 40 50 50 Q32 60 32 86" stroke-width="6"/>F<path d="M38 84 Q50 66 62 84Z"/>',
  concentration:'S<path d="M50 50 m0 -4 a4 4 0 1 1 -4 4 a10 10 0 0 1 10 -10 a16 16 0 0 1 16 16 a22 22 0 0 1 -22 22 a28 28 0 0 1 -28 -28 a34 34 0 0 1 34 -34" stroke-width="6"/>',
};
export const SEAL_KINDS = Object.keys(G);
const CONC_COL = '#7aa8e8';

function glyph(src, ink, hole){
  // split "S<…>F<…>C<…>" into parts: S stroked, F filled, C cut-outs (drawn in the seal's dark)
  return src.split(/(?=[SFC]<)/).map(p => p[0] === 'S' ? `<g fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${p.slice(1)}</g>`
    : p[0] === 'C' ? `<g fill="${hole}" stroke="none">${p.slice(1)}</g>` : `<g fill="${ink}">${p.slice(1)}</g>`).join('');
}
const cache = new Map();
/* A seal for a condition's name (or 'concentration'), size in px. Unknown names get a plain dot of their colour. */
export function condSeal(name, { size = 22, title = true } = {}){
  const n = String(name || ''), key = n + '|' + size + '|' + title; if (cache.has(key)) return cache.get(key);
  const col = n === 'concentration' ? CONC_COL : CONDITIONS[n]?.color || '#888888', face = mix(col, '#000000', .55), ink = mix(col, '#ffffff', .45);
  const body = G[n] ? `<g transform="translate(17 17) scale(.66)">${glyph(G[n], ink, face)}</g>` : `<circle cx="50" cy="50" r="12" fill="${ink}"/>`;
  const svg = `<svg class="cseal" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${n}">${title ? `<title>${n}</title>` : ''}`
    + `<circle cx="50" cy="50" r="47" fill="${mix(col, '#000000', .25)}"/><circle cx="50" cy="50" r="40" fill="${face}" stroke="${col}" stroke-width="5"/>`
    + `<path d="M22 34 A32 32 0 0 1 66 18" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round"/>${body}</svg>`;
  cache.set(key, svg); return svg;
}
/* A creature's conditions (and concentration) as a row of seals. */
export const condSeals = (t, opts) => [...(t?.conds || []).map(c => condSeal(c.n, opts)), ...(t?.exhaustion ? [condSeal('exhaustion', opts)] : []), ...(t?.conc ? [condSeal('concentration', opts)] : [])].join('');
