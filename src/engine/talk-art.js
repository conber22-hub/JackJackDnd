/* TALKING TO THE FOLK, PAINTED — a hero working on one of the valley's people (Codex's engine/social.js), shown as
   the way they tried on the left and the person's own painted face on the right (engine/folk-face.js), lit warm by a
   candle when it worked and cold and blue when it did not: an open hand with words rising off it (persuade), a half
   mask (deceive), a clenched fist with a long shadow (intimidate), a little stack of coins (bribe), a fiddle and its
   bow (perform), a watching eye (read them). A coin pouch with nothing in it when the hero could not pay.
   talkSVG({ a, ok, folk, now }, { w }). Pure: strings only. 640 by 280. */
import { folkFaceSVG } from './folk-face.js';

export const TALK_WAYS = ['persuade', 'deceive', 'intimidate', 'bribe', 'perform', 'insight', 'broke'];
export const TALK_FEELS = ['friendly', 'indifferent', 'hostile', 'terrified'];
const WORD = { persuade:'Persuade', deceive:'Deceive', intimidate:'Intimidate', bribe:'Bribe', perform:'Perform', insight:'Read them', broke:'Can\'t pay' };
const FEELCOL = { friendly:'#e8c070', indifferent:'#a8a8b0', hostile:'#d0584a', terrified:'#9a8ad0' };
const esc = s => String(s).replace(/[&<>"]/g, '');
let n = 0;

// each way of talking, drawn round (0, 0) at about 90 across, in the light colour l and the dark d
const EMBLEM = {
  persuade:(l, d) => `<path d="M-34 40 Q-40 10 -30 -6 L-26 -30 Q-22 -38 -16 -30 L-14 -10 L-12 -40 Q-8 -48 -2 -40 L-2 -12 L2 -44 Q6 -52 12 -44 L10 -10 L16 -36 Q20 -44 26 -36 L22 0 Q32 -8 38 -2 Q30 18 14 40 Z" fill="${l}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>
    ${[0, 1, 2].map(i => `<path d="M${-10 + i * 14} ${-60 - i * 6} q6 -8 0 -16 q-6 -8 0 -16" stroke="${l}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(.9 - i * .25).toFixed(2)}"/>`).join('')}`,
  deceive:(l, d) => `<path d="M-48 -14 Q-24 -30 0 -18 Q24 -30 48 -14 Q50 14 22 18 Q6 18 0 6 Q-6 18 -22 18 Q-50 14 -48 -14 Z" fill="${l}" stroke="${d}" stroke-width="3"/>
    <path d="M-34 -6 Q-22 -14 -10 -6 Q-22 2 -34 -6 Z M34 -6 Q22 -14 10 -6 Q22 2 34 -6 Z" fill="${d}"/><path d="M48 -14 Q70 -20 76 -44 M48 -12 Q74 -6 84 -24" stroke="${l}" stroke-width="2.5" fill="none"/>
    <path d="M-20 34 Q0 52 20 34" stroke="${l}" stroke-width="3" fill="none" stroke-dasharray="4 4" opacity=".7"/>`,
  intimidate:(l, d) => `<ellipse cx="18" cy="64" rx="70" ry="12" fill="#000" opacity=".5"/><path d="M60 64 Q90 0 64 -70" stroke="#000" stroke-width="40" opacity=".25" fill="none"/>
    <path d="M-32 -26 Q-34 -40 -20 -40 L24 -40 Q38 -40 36 -24 L34 6 Q34 30 10 36 L-14 36 Q-36 30 -36 6 Z" fill="${l}" stroke="${d}" stroke-width="3"/>
    ${[-22, -8, 6, 20].map(x => `<path d="M${x} -40 V-20" stroke="${d}" stroke-width="2.5"/>`).join('')}<path d="M-36 -6 Q-20 -2 -16 -18" stroke="${d}" stroke-width="3" fill="${l}"/><path d="M-14 36 L-12 60 L12 60 L10 36" fill="${l}" stroke="${d}" stroke-width="3"/>`,
  bribe:(l, d) => `${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${i === 4 ? 30 : -4}" cy="${i === 4 ? 30 : 34 - i * 12}" rx="30" ry="9" fill="${l}" stroke="${d}" stroke-width="2.5"/><path d="M${(i === 4 ? 30 : -4) - 30} ${i === 4 ? 30 : 34 - i * 12} v6 a30 9 0 0 0 60 0 v-6" fill="${l}" stroke="${d}" stroke-width="2.5"/>`).join('')}
    <text x="-4" y="-10" font-size="10" text-anchor="middle" fill="${d}" font-family="Georgia,serif">5</text><path d="M-46 -40 l6 -6 l6 6 l-6 6 Z M40 -30 l4 -4 l4 4 l-4 4 Z" fill="${l}"/>`,
  perform:(l, d) => `<g transform="rotate(-24)"><path d="M-14 -16 Q-28 -10 -24 4 Q-30 14 -26 30 Q-20 46 0 46 Q20 46 26 30 Q30 14 24 4 Q28 -10 14 -16 Q4 -20 -14 -16 Z" fill="${l}" stroke="${d}" stroke-width="3"/>
    <path d="M-4 -16 L-4 -70 L4 -70 L4 -16 Z" fill="${d}"/><circle cx="0" cy="-74" r="6" fill="${d}"/><path d="M-8 8 Q-4 4 -8 0 M8 8 Q4 4 8 0" stroke="${d}" stroke-width="2.5" fill="none"/>
    <path d="M-2 -60 V34 M2 -60 V34" stroke="${d}" stroke-width=".8" opacity=".8"/></g><path d="M-56 10 L60 -34" stroke="${l}" stroke-width="3"/><path d="M-56 14 L60 -30" stroke="${d}" stroke-width="1"/>
    ${[0, 1].map(i => `<path d="M${46 + i * 18} ${-60 + i * 12} v-16 l10 -3 v16" stroke="${l}" stroke-width="2.5" fill="none"/><ellipse cx="${43 + i * 18}" cy="${-44 + i * 12}" rx="4" ry="3" fill="${l}"/>`).join('')}`,
  insight:(l, d) => `<path d="M-60 0 Q0 -46 60 0 Q0 46 -60 0 Z" fill="${l}" stroke="${d}" stroke-width="3"/><circle cx="0" cy="0" r="22" fill="${d}"/><circle cx="0" cy="0" r="10" fill="#0a0808"/><circle cx="6" cy="-6" r="4" fill="#fff" opacity=".8"/>
    ${Array.from({ length:7 }, (_, i) => { const a = Math.PI * (1.15 + i * .117); return `<path d="M${(Math.cos(a) * 50).toFixed(1)} ${(Math.sin(a) * 34).toFixed(1)} L${(Math.cos(a) * 64).toFixed(1)} ${(Math.sin(a) * 50).toFixed(1)}" stroke="${l}" stroke-width="2.5"/>`; }).join('')}`,
  broke:(l, d) => `<path d="M-30 -30 Q-44 10 -36 34 Q-20 50 20 48 Q40 40 36 10 Q30 -20 20 -30 Z" fill="${l}" stroke="${d}" stroke-width="3"/><path d="M-30 -30 Q-4 -40 20 -30 L14 -42 Q-6 -50 -24 -42 Z" fill="${l}" stroke="${d}" stroke-width="3"/><path d="M-26 -34 Q-4 -26 16 -34" stroke="${d}" stroke-width="3" fill="none"/>
    <path d="M-8 6 Q0 -2 8 6 M-8 18 Q0 26 8 18" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/><path d="M44 30 l10 18 M52 24 l14 10" stroke="${l}" stroke-width="2" opacity=".5"/>`,
};

// the person's face, cut to a round cameo and set down at (x, y), s across
const cameo = (folk, x, y, s) => {
  let svg = ''; try { svg = folkFaceSVG(folk, { w:s, h:s, plate:false }); } catch { svg = ''; }
  if (!svg) return '';
  const vb = (folk.r || folk.role) === 'dog' ? '80 100 240 240' : '90 92 220 220';
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${vb}" preserveAspectRatio="xMidYMid slice"`).replace(/^<svg/, `<svg x="${x}" y="${y}"`).replace(/ width="[^"]*"/, ` width="${s}"`).replace(/ height="[^"]*"/, ` height="${s}"`);
};

export function talkSVG({ a = 'persuade', ok = false, folk = null, now = '' } = {}, { w = 640 } = {}){
  if (!TALK_WAYS.includes(a)) return '';
  const P = `tk${n++}_`, warm = !!ok && a !== 'broke';
  const sky = warm ? ['#2a1a12', '#4a2a18'] : ['#10141e', '#1e2430'], light = warm ? '#ffc870' : '#9ab0d0';
  const l = warm ? '#e8c890' : '#b8c0cc', d = warm ? '#3a2214' : '#1a1e28';
  const feel = TALK_FEELS.includes(now) ? now : '';
  const face = folk && typeof folk === 'object' ? cameo(folk, 392, 40, 180) : '';
  const motes = Array.from({ length:14 }, (_, i) => `<circle cx="${(40 + ((i * 97) % 560)).toFixed(0)}" cy="${(30 + ((i * 53) % 200)).toFixed(0)}" r="${(1 + (i % 3) * .6).toFixed(1)}" fill="${light}" opacity="${(.15 + (i % 4) * .08).toFixed(2)}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="${esc(WORD[a])}${a === 'broke' ? '' : warm ? ': it works' : ': no good'}">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="${light}" stop-opacity=".42"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}r" cx=".5" cy=".5" r=".5"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
    <clipPath id="${P}c"><circle cx="482" cy="130" r="90"/></clipPath></defs>
    <rect width="640" height="280" fill="url(#${P}s)"/>${motes}
    <rect x="0" y="236" width="640" height="44" fill="${warm ? '#1e140c' : '#0c0e14'}"/>
    ${warm ? `<rect x="306" y="196" width="10" height="34" fill="#e8dcc0"/><ellipse cx="311" cy="190" rx="4" ry="8" fill="#ffd070"/><rect width="640" height="280" fill="url(#${P}g)" opacity=".5"/>` : `${Array.from({ length:18 }, (_, i) => `<path d="M${(i * 37 + 10) % 640} ${(i * 61) % 230} l-6 18" stroke="#8aa0c0" stroke-width="1.2" opacity=".25"/>`).join('')}`}
    <circle cx="170" cy="130" r="96" fill="url(#${P}g)"/><circle cx="170" cy="130" r="74" fill="${warm ? '#3a2416' : '#1a202c'}" stroke="${l}" stroke-width="3" opacity=".9"/><circle cx="170" cy="130" r="66" fill="none" stroke="${l}" stroke-width="1" opacity=".5"/>
    <g transform="translate(170 132)">${EMBLEM[a](l, d)}</g>
    ${face ? `<circle cx="482" cy="130" r="98" fill="url(#${P}g)"/><g clip-path="url(#${P}c)"><rect x="392" y="40" width="180" height="180" fill="#1a1410"/>${face}<rect x="392" y="40" width="180" height="180" fill="${warm ? '#ffb050' : '#3a5070'}" opacity="${warm ? '.08' : '.28'}"/><circle cx="482" cy="130" r="90" fill="url(#${P}r)"/></g><circle cx="482" cy="130" r="90" fill="none" stroke="${feel ? FEELCOL[feel] : l}" stroke-width="4"/>` : ''}
    ${a === 'broke' ? '' : `<path d="M262 130 Q326 ${warm ? 96 : 150} 382 130" stroke="${l}" stroke-width="3" fill="none" stroke-dasharray="${warm ? '0' : '8 8'}" opacity=".8"/>${warm ? '<path d="M372 122 L384 130 L372 138" stroke="#e8c890" stroke-width="3" fill="none"/>' : '<path d="M314 128 l14 14 M328 128 l-14 14" stroke="#d0584a" stroke-width="4"/>'}`}
    <text x="170" y="262" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${l}">${esc(WORD[a])}</text>
    ${a === 'broke' ? '' : `<text x="482" y="262" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="${feel ? FEELCOL[feel] : l}">${feel ? `Now ${feel}` : warm ? 'It works' : 'No good'}</text>`}
    <rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
