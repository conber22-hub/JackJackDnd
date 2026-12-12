/* THINGS TO READ, PAINTED — the carvings and notices the Wanderer stops at on the valley's floors (game/finds.js
   'read' finds) and the journal pages found in sacks and on shelves: a leaning gravestone in long grass by a
   crooked fence, a wayside shrine with its candles, an altar in a roofless chapel, a notice board with its papers
   pinned and curling, a weathered statue on its plinth, a well with its bucket and rope over the dark, a milestone
   at the roadside, and a page torn from someone's book, its lines in a brown hand. Words are drawn as lines, never
   written out: the card says what they say. readSVG(on, { w }). Pure: strings only. 640 by 280. */
export const READ_ART = ['gravestone', 'shrine', 'altar', 'notice', 'statue', 'well', 'milestone', 'page'];
const f = v => Math.round(v * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 3; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
let n = 0;
const carved = (x, y, w, rows, col = '#2a2622', gap = 10) => Array.from({ length:rows }, (_, i) => `<path d="M${f(x - w / 2 + (i % 2) * 4)} ${y + i * gap} H${f(x + w / 2 - (i % 3) * 6)}" stroke="${col}" stroke-width="2.2" stroke-dasharray="${5 + (i % 3)} 3"/>`).join('');
const grass = (r, y0 = 236) => Array.from({ length:60 }, () => { const x = r() * 640, h = 6 + r() * 14; return `<path d="M${f(x)} ${y0 + 6} q${f((r() - .5) * 8)} -${f(h / 2)} ${f((r() - .5) * 10)} -${f(h)}" stroke="#2a3422" stroke-width="1.5" fill="none"/>`; }).join('');

const DRAW = {
  gravestone:(P, r) => `<path d="M60 236 V196 M110 236 V192 M160 236 V198 M40 204 L190 198 M40 220 L190 214" stroke="#2a221a" stroke-width="5"/><path d="M500 236 V200 M560 236 V204 M470 210 L600 214" stroke="#2a221a" stroke-width="5"/>
    <g transform="rotate(-6 320 236)"><path d="M262 238 V140 Q262 96 320 96 Q378 96 378 140 V238 Z" fill="#7a7a72" stroke="#2a2a26" stroke-width="3"/><path d="M270 238 V142 Q270 104 320 104" stroke="#9a9a90" stroke-width="2" fill="none"/>
    <path d="M320 118 V146 M308 128 H332" stroke="#2a2622" stroke-width="3"/>${carved(320, 166, 80, 5)}${Array.from({ length:6 }, () => `<circle cx="${f(270 + r() * 100)}" cy="${f(110 + r() * 120)}" r="${f(3 + r() * 6)}" fill="#4a5a34" opacity=".6"/>`).join('')}</g>${grass(r)}`,
  shrine:(P, r) => `<rect x="314" y="150" width="12" height="88" fill="#3a2a1a"/><path d="M262 152 L320 108 L378 152 Z" fill="#3a2a1e" stroke="#1a120c" stroke-width="3"/><rect x="274" y="150" width="92" height="56" fill="#5a4a3a" stroke="#1a120c" stroke-width="3"/><rect x="286" y="158" width="68" height="40" fill="#1a1410"/>
    <circle cx="320" cy="176" r="12" fill="#c8a040"/>${Array.from({ length:8 }, (_, i) => `<path d="M320 176 l${f(Math.cos(i * .785) * 18)} ${f(Math.sin(i * .785) * 18)}" stroke="#c8a040" stroke-width="1.5"/>`).join('')}${[294, 344].map(x => `<rect x="${x}" y="186" width="5" height="12" fill="#e8dcc0"/><ellipse cx="${x + 2.5}" cy="183" rx="2" ry="4" fill="#ffd070"/>`).join('')}
    <circle cx="320" cy="180" r="80" fill="url(#${P}g)"/>${carved(320, 222, 70, 2, '#e8dcc0', 8)}${grass(r)}`,
  altar:(P, r) => `<path d="M120 236 V90 Q120 60 150 50 L150 236 Z M520 236 V70 Q520 46 490 40 L490 236 Z" fill="#3a3436"/><path d="M150 50 Q220 20 260 36" stroke="#3a3436" stroke-width="16" fill="none"/>
    <rect x="236" y="170" width="168" height="66" fill="#6a6260" stroke="#1e1a1a" stroke-width="3"/><rect x="226" y="160" width="188" height="14" fill="#8a807c" stroke="#1e1a1a" stroke-width="3"/>${carved(320, 192, 120, 4, '#2a2424', 10)}
    ${[248, 270, 370, 392].map((x, i) => `<rect x="${x}" y="${140 - (i % 2) * 6}" width="7" height="${20 + (i % 2) * 6}" fill="#e8dcc0"/><ellipse cx="${x + 3.5}" cy="${136 - (i % 2) * 6}" rx="2.6" ry="5" fill="#ffd070"/>`).join('')}<circle cx="320" cy="150" r="100" fill="url(#${P}g)"/>${grass(r)}`,
  notice:(P, r) => `<rect x="222" y="120" width="10" height="118" fill="#3a2a1a"/><rect x="408" y="120" width="10" height="118" fill="#3a2a1a"/><rect x="210" y="96" width="220" height="110" fill="#5a4028" stroke="#1e140a" stroke-width="3"/><path d="M204 98 L320 80 L436 98" stroke="#3a2a1a" stroke-width="8" fill="none"/>
    ${[[230, 108, -4], [300, 112, 3], [368, 104, -2], [252, 158, 5], [338, 156, -3]].map(([x, y, a]) => `<g transform="rotate(${a} ${x + 28} ${y + 20})"><path d="M${x} ${y} H${x + 56} V${y + 40} Q${x + 46} ${y + 34} ${x + 40} ${y + 42} H${x} Z" fill="#e0d4b4" stroke="#8a7a5a" stroke-width="1"/>${carved(x + 28, y + 12, 40, 3, '#5a4a3a', 8)}<circle cx="${x + 28}" cy="${y + 4}" r="2.5" fill="#8a2a2a"/></g>`).join('')}
    <g transform="translate(440 76)"><rect x="-4" y="0" width="8" height="30" fill="#3a2a1a"/><path d="M0 0 Q-10 -14 0 -28 Q10 -14 0 0 Z" fill="#ffb040"/></g><circle cx="440" cy="80" r="70" fill="url(#${P}g)"/>${grass(r)}`,
  statue:(P, r) => `<rect x="266" y="190" width="108" height="48" fill="#6a6a64" stroke="#2a2a26" stroke-width="3"/><rect x="258" y="182" width="124" height="12" fill="#7a7a72" stroke="#2a2a26" stroke-width="2"/>${carved(320, 208, 70, 2, '#2a2622', 10)}
    <g fill="#8a8a82" stroke="#3a3a34" stroke-width="2"><path d="M296 182 L300 130 Q290 110 300 92 L340 92 Q350 110 340 130 L344 182 Z"/><circle cx="320" cy="76" r="17"/><path d="M300 100 L278 70 M340 100 L362 128"/></g><path d="M278 70 L274 60" stroke="#8a8a82" stroke-width="8" stroke-linecap="round"/>
    <path d="M316 70 q-4 10 0 18 M326 72 l2 16" stroke="#4a5a3a" stroke-width="2" opacity=".7"/>${Array.from({ length:8 }, () => `<circle cx="${f(290 + r() * 60)}" cy="${f(90 + r() * 90)}" r="${f(2 + r() * 4)}" fill="#4a5a34" opacity=".55"/>`).join('')}${grass(r)}`,
  well:(P, r) => `<ellipse cx="320" cy="200" rx="88" ry="22" fill="#0a0808"/><path d="M232 200 V236 Q320 252 408 236 V200" fill="#6a625a" stroke="#2a2420" stroke-width="3"/>${Array.from({ length:5 }, (_, i) => `<path d="M${240 + i * 34} 204 V240" stroke="#2a2420" stroke-width="2"/>`).join('')}<ellipse cx="320" cy="200" rx="88" ry="22" fill="none" stroke="#8a8278" stroke-width="5"/>
    <path d="M250 200 V110 M390 200 V110" stroke="#3a2a1a" stroke-width="10"/><path d="M236 116 L320 84 L404 116" stroke="#3a2a1a" stroke-width="10" fill="none"/><path d="M250 128 H390" stroke="#4a3a2a" stroke-width="6"/><path d="M330 128 V170" stroke="#a8946a" stroke-width="2"/>
    <path d="M318 170 L342 170 L338 190 L322 190 Z" fill="#5a4028" stroke="#2a1a0c" stroke-width="2"/>${carved(320, 228, 90, 1, '#2a2420')}${grass(r)}`,
  milestone:(P, r) => `<path d="M0 252 Q320 226 640 252 V280 H0 Z" fill="#2a241a"/><g transform="rotate(4 320 240)"><rect x="276" y="122" width="88" height="118" rx="40" fill="#7a7a70" stroke="#2a2a26" stroke-width="3"/><path d="M286 132 Q320 116 354 132" stroke="#9a9a90" stroke-width="2" fill="none"/>
    ${carved(320, 156, 50, 4, '#2a2622', 14)}</g>${grass(r)}`,
  page:(P, r) => `<rect width="640" height="280" fill="#2a1e16"/><path d="M0 200 H640" stroke="#1a120c" stroke-width="4"/><g transform="rotate(-4 320 140)"><path d="M190 30 L460 24 L466 250 L452 244 L440 254 L424 246 L410 256 L196 252 Z" fill="#e4d6b4" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M190 30 L460 24 L466 250 L196 252 Z" fill="url(#${P}p)"/><path d="M216 56 H350" stroke="#4a2a18" stroke-width="3"/>${carved(328, 84, 200, 14, '#5a3a24', 11)}<circle cx="420" cy="200" r="18" fill="#8a5a3a" opacity=".2"/></g>
    <g transform="translate(560 190)"><rect x="-4" y="-26" width="8" height="26" fill="#e8dcc0"/><ellipse cx="0" cy="-31" rx="3" ry="6" fill="#ffd070"/></g><circle cx="560" cy="160" r="110" fill="url(#${P}g)"/>`,
};

export function readSVG(on = '', { w = 640 } = {}){
  const draw = DRAW[on]; if (!draw) return '';
  const P = `rd${n++}_`, r = rng(on.length * 131 + on.charCodeAt(0));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="Something to read">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12101a"/><stop offset="1" stop-color="#2a2630"/></linearGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffb050" stop-opacity=".4"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}p" cx=".5" cy=".5" r=".7"><stop offset=".6" stop-color="#6a4a2a" stop-opacity="0"/><stop offset="1" stop-color="#6a4a2a" stop-opacity=".45"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    <rect width="640" height="280" fill="url(#${P}s)"/>${Array.from({ length:18 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 90)}" r="${f(.5 + r())}" fill="#e8e4f0" opacity="${f(.2 + r() * .5)}"/>`).join('')}
    <circle cx="540" cy="56" r="20" fill="#d8d4c8" opacity=".8"/><path d="M0 170 L120 150 L260 164 L400 146 L520 160 L640 150 V240 H0 Z" fill="#1a1a20"/><rect y="236" width="640" height="44" fill="#1e1a14"/>
    ${draw(P, r)}<rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
