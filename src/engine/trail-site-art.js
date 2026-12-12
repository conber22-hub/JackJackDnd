/* THE SIDE ROADS' PLACES, PAINTED — the twelve landmarks the side roads come to (data/road-exploration.js
   TRAIL_SITES), each from its own lines: apple trees through a burned house with red cord on the new shoots, a ring
   of mileposts facing inward, an empty camp under a blue lantern, wax floating round a jetty, a hut over the reeds
   with a cut path to its door, a copper bell over a sheepfold, two narrow wagons and their plank path, a shelter under
   the one standing wall, cold water under a leaning hut and a ring of bootprints, three ropes into the water, five
   leaning slabs, two chimneys on one hearth. trailSiteSVG(name, { w }). Pure: strings only. 640 by 280. */
import { TRAIL_SITES } from '../data/road-exploration.js';
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 11; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
let n = 0;

const sky = (P, tint) => `<linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14121c"/><stop offset="1" stop-color="${tint}"/></linearGradient><rect width="640" height="280" fill="url(#${P}s)"/>`;
const stars = r => Array.from({ length:16 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 70)}" r="${f(.5 + r())}" fill="#e8e4f0" opacity="${f(.2 + r() * .5)}"/>`).join('');
const trees = (r, y = 186, c = '#0c110d', k = 13) => Array.from({ length:k }, (_, i) => { const x = i * (640 / k) + r() * 24, h = 46 + r() * 50; return `<path d="M${f(x)} ${f(y - h)} L${f(x + 15)} ${y} L${f(x - 15)} ${y} Z" fill="${c}"/>`; }).join('');
const hills = c => `<path d="M0 150 L90 118 L180 140 L270 108 L360 134 L460 110 L550 136 L640 116 L640 200 L0 200 Z" fill="${c}"/>`;
const ground = (c, y = 196) => `<rect y="${y}" width="640" height="${280 - y}" fill="${c}"/>`;
const water = (y, c = '#14262e') => `<rect y="${y}" width="640" height="${280 - y}" fill="${c}"/>${Array.from({ length:7 }, (_, i) => `<path d="M${40 + i * 90} ${y + 14 + (i % 3) * 18} q14 -4 28 0" stroke="#5a8aa0" stroke-width="1.5" fill="none" opacity=".35"/>`).join('')}`;
const glow = (P, x, y, r0 = 60, c = 'g') => `<circle cx="${x}" cy="${y}" r="${r0}" fill="url(#${P}${c})"/>`;
const hut = (x, y, s = 1, lean = 0) => `<g transform="translate(${x} ${y}) rotate(${lean}) scale(${s})"><rect x="-44" y="-50" width="88" height="50" fill="#3a2e22" stroke="#0e0a06" stroke-width="3"/><path d="M-54 -48 L0 -86 L54 -48 Z" fill="#2a1e14" stroke="#0e0a06" stroke-width="3"/><rect x="-10" y="-30" width="20" height="30" fill="#0e0a06"/></g>`;

const DRAW = {
  'The Cinder Orchard':(P, r) => `${sky(P, '#2a2228')}${stars(r)}${hills('#1a1820')}${ground('#1a1610')}
    ${[[150, 230], [250, 240], [400, 236], [500, 228]].map(([x, y]) => `<rect x="${x - 40}" y="${y - 30}" width="80" height="30" fill="#4a4442" stroke="#1a1816" stroke-width="2"/>${Array.from({ length:4 }, (_, k) => `<path d="M${x - 40 + k * 20} ${y - 30} V${y}" stroke="#2a2624" stroke-width="2"/>`).join('')}`).join('')}
    <path d="M140 200 L150 150 L162 200 Z M380 210 L390 160 L402 210 Z" fill="#141210"/>
    ${[180, 330, 460].map(x => `<path d="M${x} 236 Q${x - 4} 180 ${x + 4} 140" stroke="#3a2a1a" stroke-width="7" fill="none"/>${Array.from({ length:5 }, (_, k) => { const a = -1.2 + k * .6; return `<path d="M${x + 2} ${150 + k * 6} l${f(Math.cos(a) * 46)} ${f(Math.sin(a) * 30 - 10)}" stroke="#3a2a1a" stroke-width="3"/>`; }).join('')}<circle cx="${x}" cy="128" r="40" fill="#1e3018" opacity=".9"/>${Array.from({ length:5 }, () => `<circle cx="${f(x - 30 + r() * 60)}" cy="${f(110 + r() * 40)}" r="4" fill="#a83a2a"/>`).join('')}
      <path d="M${x - 14} 176 l-6 -10" stroke="#5a8a3a" stroke-width="2"/><rect x="${x - 18}" y="170" width="6" height="3" fill="#c81a1a"/>`).join('')}`,
  'The Last Milestone':(P, r) => `${sky(P, '#2a2a30')}${stars(r)}<path d="M0 210 Q320 120 640 210 L640 280 L0 280 Z" fill="#1e1e1a"/>
    ${Array.from({ length:9 }, (_, i) => { const a = Math.PI * 2 * i / 9, x = 320 + Math.cos(a) * 170, y = 200 + Math.sin(a) * 40, s = .8 + (y - 160) / 200;
      return { y, s:`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><rect x="-12" y="-46" width="24" height="46" rx="10" fill="#6a6a62" stroke="#24241e" stroke-width="2"/><path d="M-6 -34 H6 M-6 -26 H4" stroke="#3a3a34" stroke-width="2"/>${i === 2 ? Array.from({ length:6 }, (_, k) => `<path d="M${-8 + k * 3} -16 V-6" stroke="#f0f0e8" stroke-width="1.5"/>`).join('') + '<path d="M-9 -9 L9 -13" stroke="#f0f0e8" stroke-width="1.5"/>' : ''}</g>` }; }).sort((a, b) => a.y - b.y).map(o => o.s).join('')}`,
  'Blue Lantern Hollow':(P, r) => `${sky(P, '#1a2030')}${stars(r)}${trees(r, 196, '#0a0e14')}${ground('#121612')}${glow(P, 320, 110, 140, 'b')}
    <path d="M300 200 Q320 60 360 70" stroke="#2a2018" stroke-width="5" fill="none"/><path d="M356 70 V86" stroke="#2a2a2a" stroke-width="2"/><rect x="348" y="86" width="16" height="22" rx="3" fill="#8ab8ff" stroke="#1a2a4a" stroke-width="2"/>
    <path d="M180 236 L230 166 L280 236 Z" fill="#3a3a44" stroke="#14141a" stroke-width="3"/><path d="M430 236 L470 180 L510 236 Z" fill="#3a4a3a" stroke="#141a14" stroke-width="3"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${306 + i * 8}" y="${244 - (i % 2) * 2}" width="20" height="5" rx="2" fill="#3a2a1a" transform="rotate(${i * 30 - 40} ${316 + i * 8} 246)"/>`).join('')}${[0, 1, 2].map(() => `<circle cx="${f(312 + r() * 24)}" cy="${f(240 + r() * 6)}" r="2" fill="#ff6a20"/>`).join('')}
    <path d="M336 214 L336 238 M352 214 L352 238 M332 214 H356" stroke="#2a2a2a" stroke-width="2"/><path d="M334 226 Q344 214 354 226 L352 238 L336 238 Z" fill="#3a3a3a"/><path d="M342 212 q4 -8 0 -16" stroke="#c8c8d8" stroke-width="1.5" fill="none" opacity=".5"/>`,
  'The Tallow Pool':(P, r) => `${sky(P, '#24222a')}${stars(r)}${trees(r, 170, '#0c100e')}<rect y="166" width="640" height="10" fill="#141812"/>${water(176, '#121e22')}
    <path d="M300 280 L330 176 L370 176 L360 280 Z" fill="#3a2e22" stroke="#120c06" stroke-width="2"/>${Array.from({ length:6 }, (_, i) => `<path d="M${330 - i * 6} ${190 + i * 16} H${370 - i * 1.6}" stroke="#1e160e" stroke-width="2"/>`).join('')}
    ${Array.from({ length:22 }, () => `<ellipse cx="${f(r() * 640)}" cy="${f(186 + r() * 90)}" rx="${f(4 + r() * 8)}" ry="${f(1.5 + r() * 2)}" fill="#e8dcb8" opacity="${f(.4 + r() * .4)}"/>`).join('')}
    <path d="M410 232 Q450 246 500 232 L490 220 L420 220 Z" fill="#3a2a1a" stroke="#120c06" stroke-width="2"/><path d="M372 196 Q394 210 420 222" stroke="#1a1a1a" stroke-width="5" fill="none"/><path d="M394 206 l-4 14 l8 -2" fill="#0a0a0a"/>`,
  'Reedcutter’s Rest':(P, r) => `${sky(P, '#1e2422')}${stars(r)}${water(190, '#121c18')}${Array.from({ length:60 }, () => { const x = r() * 640; return Math.abs(x - 320) < 34 ? '' : `<path d="M${f(x)} ${f(200 + r() * 70)} l${f(-3 + r() * 6)} ${f(-30 - r() * 40)}" stroke="#4a5a2a" stroke-width="2"/>`; }).join('')}
    <path d="M300 280 L310 200 L330 200 L340 280 Z" fill="#6a7a3a" opacity=".6"/>${Array.from({ length:8 }, (_, i) => `<path d="M${304 + i * 1.2} ${270 - i * 9} H${336 - i * 1.2}" stroke="#8a9a4a" stroke-width="2" opacity=".6"/>`).join('')}
    <path d="M276 190 V210 M364 190 V210" stroke="#2a2018" stroke-width="6"/>${hut(320, 192, 1)}`,
  'The Ashen Fold':(P, r) => `${sky(P, '#2a2626')}${stars(r)}${hills('#1c1a1e')}${ground('#1a1a14')}
    <ellipse cx="320" cy="236" rx="170" ry="34" fill="none" stroke="#5a5a52" stroke-width="18"/>${Array.from({ length:18 }, (_, i) => { const a = Math.PI * 2 * i / 18; return `<ellipse cx="${f(320 + Math.cos(a) * 170)}" cy="${f(236 + Math.sin(a) * 34)}" rx="13" ry="9" fill="#6a6a60" stroke="#24241e" stroke-width="1.5"/>`; }).join('')}
    <path d="M150 236 V170 M190 232 V166 M146 172 Q170 160 194 168" stroke="#3a3a34" stroke-width="5" fill="none"/><path d="M162 170 Q170 166 178 170 L180 188 L160 188 Z" fill="#b8703a" stroke="#4a2a14" stroke-width="2"/>
    <path d="M290 236 Q310 224 340 232 Q356 236 350 242" stroke="#d8d0c0" stroke-width="3" fill="none"/>${[0, 1, 2, 3].map(i => `<path d="M${298 + i * 10} 234 q2 6 -1 10" stroke="#d8d0c0" stroke-width="2" fill="none"/>`).join('')}<circle cx="352" cy="238" r="6" fill="#d8d0c0"/>`,
  'The Widow’s Ford':(P, r) => `${sky(P, '#22262c')}${stars(r)}${trees(r, 180)}${ground('#18160e', 180)}<path d="M0 220 Q320 200 640 226 L640 250 Q320 226 0 250 Z" fill="#1a2e36"/>
    ${[170, 470].map(x => `<rect x="${x - 50}" y="168" width="100" height="40" fill="#5a4a34" stroke="#1a120a" stroke-width="3"/><path d="M${x - 50} 168 Q${x} 140 ${x + 50} 168" fill="#6a5a44" stroke="#1a120a" stroke-width="3"/><circle cx="${x - 30}" cy="212" r="12" fill="none" stroke="#1a120a" stroke-width="4"/><circle cx="${x + 30}" cy="212" r="12" fill="none" stroke="#1a120a" stroke-width="4"/>`).join('')}
    ${Array.from({ length:12 }, (_, i) => `<rect x="${226 + i * 16}" y="${214 + Math.sin(i / 2) * 4}" width="14" height="12" fill="#8a7a5a" stroke="#2a2014" stroke-width="1.5"/>`).join('')}`,
  'Charcoal House':(P, r) => `${sky(P, '#26222a')}${stars(r)}${trees(r, 190)}${ground('#16140e')}
    <path d="M200 236 L200 90 L250 70 L300 96 L330 140 L330 236 Z" fill="#4a4440" stroke="#1a1816" stroke-width="3"/>${Array.from({ length:7 }, (_, i) => `<path d="M${212 + i * 16} ${96 + (i % 2) * 8} Q${210 + i * 16} 160 ${214 + i * 16} 236" stroke="#141210" stroke-width="${3 + i % 3}" fill="none" opacity=".8"/>`).join('')}
    <path d="M330 180 L420 196 L420 236 L330 236 Z" fill="#3a2e22" stroke="#120c06" stroke-width="2"/><path d="M326 176 L428 196" stroke="#5a4a34" stroke-width="6"/>${Array.from({ length:6 }, () => `<rect x="${f(360 + r() * 140)}" y="${f(236 + r() * 20)}" width="${f(8 + r() * 14)}" height="5" fill="#2a2622"/>`).join('')}
    ${glow(P, 380, 226, 40)}<path d="M372 232 Q380 216 388 232 Z" fill="#ff8a30"/>`,
  'The Black Sluice':(P, r) => `${sky(P, '#1e2224')}${stars(r)}${trees(r, 186, '#0a0e0c')}${ground('#1a1812', 186)}<path d="M0 236 Q320 222 640 240 L640 262 Q320 246 0 262 Z" fill="#0c1418"/>
    ${hut(300, 222, 1.2, -9)}<path d="M240 226 V250 M350 214 V250" stroke="#2a2018" stroke-width="6"/>${Array.from({ length:4 }, (_, i) => `<path d="M${270 + i * 16} 236 q6 8 0 16" stroke="#8ab0c8" stroke-width="2" fill="none" opacity=".5"/>`).join('')}
    ${Array.from({ length:14 }, (_, i) => { const a = Math.PI * 2 * i / 14, x = 470 + Math.cos(a) * 70, y = 264 + Math.sin(a) * 12; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5" ry="2.4" fill="#0a0806" transform="rotate(${f(a * 57.3 + 90)} ${f(x)} ${f(y)})"/>`; }).join('')}`,
  'The Quiet Jetty':(P, r) => `${sky(P, '#22242c')}${stars(r)}${trees(r, 166, '#0c100e')}<rect y="162" width="640" height="12" fill="#141812"/>${water(174, '#101a20')}
    <rect x="120" y="196" width="320" height="14" fill="#3a2e22" stroke="#120c06" stroke-width="2"/>${[140, 220, 300, 380, 430].map(x => `<path d="M${x} 210 V260" stroke="#2a2018" stroke-width="7"/>`).join('')}
    ${[[330, 34], [370, 50], [410, 76]].map(([x, d], i) => `<path d="M${x} 200 Q${x + 6} ${210 + d / 2} ${x + (i === 2 ? 0 : 4)} ${210 + d}" stroke="#a8987a" stroke-width="${i === 2 ? 3 : 2.4}" fill="none"/><ellipse cx="${x + 2}" cy="${210 + d}" rx="10" ry="2.5" fill="none" stroke="#5a8aa0" stroke-width="1.5" opacity=".5"/>`).join('')}`,
  'The Stone Fingers':(P, r) => `${sky(P, '#26262e')}${stars(r)}${hills('#1c1c22')}${ground('#18180f')}
    ${[[200, -14, 120], [258, -10, 138], [316, -6, 150], [372, -3, 132], [420, -2, 118]].map(([x, a, h]) => `<g transform="translate(${x} 240) rotate(${a})"><path d="M-20 0 L-16 ${-h} Q0 ${-h - 12} 16 ${-h} L20 0 Z" fill="#5a5a56" stroke="#1e1e1a" stroke-width="3"/><path d="M-8 ${-h + 20} L-4 -10" stroke="#3a3a36" stroke-width="2"/></g>`).join('')}
    ${Array.from({ length:6 }, (_, i) => `<path d="M${40 + i * 30} ${100 + i * 8} q30 -6 60 0" stroke="#c8c8d8" stroke-width="1.5" fill="none" opacity=".25"/>`).join('')}`,
  'The Split Hearth':(P, r) => `${sky(P, '#26222a')}${stars(r)}${trees(r, 190)}${ground('#16140e')}
    <rect x="200" y="80" width="56" height="156" fill="#4a4038" stroke="#1a1612" stroke-width="3"/><rect x="384" y="70" width="56" height="166" fill="#4a4038" stroke="#1a1612" stroke-width="3"/>${Array.from({ length:9 }, (_, i) => `<path d="M200 ${96 + i * 16} H256 M384 ${86 + i * 16} H440" stroke="#2a2420" stroke-width="2"/>`).join('')}
    <rect x="250" y="196" width="140" height="40" fill="#3a322c" stroke="#1a1612" stroke-width="3"/><path d="M320 196 L314 214 L324 222 L318 236" stroke="#0a0806" stroke-width="3" fill="none"/>
    <path d="M296 226 Q304 208 312 226 Z" fill="#ff8a30"/>${glow(P, 300, 220, 40)}${[0, 1, 2].map(i => `<path d="M${226 - i * 6} ${70 - i * 22} q-10 -10 0 -20" stroke="#8a8a90" stroke-width="${6 - i}" fill="none" opacity="${f(.4 - i * .1)}"/>`).join('')}`,
};
export const TRAIL_SITE_ART = Object.keys(DRAW);

export function trailSiteSVG(name, { w = 640, seed } = {}){
  const draw = DRAW[name]; if (!draw) return '';
  const P = `ts${n++}_`, r = rng(seed ?? (TRAIL_SITES.findIndex(s => s.name === name) + 3) * 7919);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="${String(name).replace(/[&<>"]/g, '')}">
    <defs><radialGradient id="${P}g"><stop offset="0" stop-color="#ffb050" stop-opacity=".4"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}b"><stop offset="0" stop-color="#6a9aff" stop-opacity=".35"/><stop offset="1" stop-color="#6a9aff" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8b8c8" stop-opacity="0"/><stop offset=".6" stop-color="#b8b8c8" stop-opacity=".14"/><stop offset="1" stop-color="#b8b8c8" stop-opacity="0"/></linearGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${draw(P, r)}<rect y="150" width="640" height="100" fill="url(#${P}f)"/><rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
