/* SETTING THE SCENE, PAINTED — what the players' phones and the TV show while the DM builds the next place: a
   candle-lit table seen from the players' side, a map half unrolled with its rooms still being inked, the heroes'
   figures waiting together at the table's edge (safe where they were left), a few dice, and the mist drawn across
   both sides like curtains, drifting (it moves in a browser; a still picture holds it). prepSVG({ seed, heroes }).
   Pure: strings only. 640 by 300. */
const f = v => Math.round(v * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 5; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const HUES = ['#c84a4a', '#4a8ac8', '#4ac86a', '#c8a040', '#9a5ac8', '#c87a3a'];
let n = 0;
const mini = (x, y, col) => `<ellipse cx="${x}" cy="${y + 2}" rx="11" ry="4" fill="#000" opacity=".45"/><ellipse cx="${x}" cy="${y}" rx="10" ry="3.6" fill="#2a2420"/><path d="M${x - 6} ${y - 1} L${x - 4} ${y - 22} Q${x} ${y - 28} ${x + 4} ${y - 22} L${x + 6} ${y - 1} Z" fill="${col}" stroke="#111" stroke-width="1"/><circle cx="${x}" cy="${y - 29}" r="5" fill="${col}" stroke="#111" stroke-width="1"/>`;
const die = (x, y, s, a, col) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 ${-s} L${f(s * .87)} ${f(-s / 2)} L${f(s * .87)} ${f(s / 2)} L0 ${s} L${f(-s * .87)} ${f(s / 2)} L${f(-s * .87)} ${f(-s / 2)} Z" fill="${col}" stroke="#1a1210" stroke-width="1.5"/><path d="M0 ${-s} L0 0 L${f(s * .87)} ${f(s / 2)} M0 0 L${f(-s * .87)} ${f(s / 2)}" stroke="#1a1210" stroke-width="1" opacity=".6"/></g>`;

export function prepSVG({ seed = 1, heroes = 4 } = {}, { w = 640 } = {}){
  const r = rng(seed * 97 + 13), P = `pp${n++}_`, h = Math.max(1, Math.min(6, heroes | 0));
  const inked = Array.from({ length:5 }, (_, i) => { const x = 220 + i * 44 + r() * 10, y = 150 + r() * 40, rw = 26 + r() * 18, rh = 16 + r() * 12; return `<rect x="${f(x)}" y="${f(y)}" width="${f(rw)}" height="${f(rh)}" fill="none" stroke="#3a2a18" stroke-width="1.6" ${i > 2 ? 'stroke-dasharray="3 3" opacity=".5"' : ''}/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="${w}" height="${Math.round(w * 300 / 640)}" role="img" aria-label="The DM is setting the scene">
    <defs><radialGradient id="${P}c" cx=".62" cy=".42" r=".55"><stop offset="0" stop-color="#ffb060" stop-opacity=".5"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#1a0e08"/></linearGradient>
    <linearGradient id="${P}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8dcbc"/><stop offset="1" stop-color="#c8b890"/></linearGradient>
    <linearGradient id="${P}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8c4d8" stop-opacity=".5"/><stop offset="1" stop-color="#c8c4d8" stop-opacity="0"/></linearGradient>
    <linearGradient id="${P}r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#c8c4d8" stop-opacity=".5"/><stop offset="1" stop-color="#c8c4d8" stop-opacity="0"/></linearGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffc070" stop-opacity=".35"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient></defs>
    <rect width="640" height="300" fill="#0e0a0c"/><rect x="270" y="14" width="100" height="78" rx="2" fill="#1a1a2a" stroke="#2a1e16" stroke-width="6"/><path d="M320 14 V92 M270 53 H370" stroke="#2a1e16" stroke-width="4"/><circle cx="346" cy="34" r="9" fill="#d8d4c8" opacity=".7"/>
    <path d="M40 300 L120 120 H520 L600 300 Z" fill="url(#${P}t)"/>${Array.from({ length:6 }, (_, i) => `<path d="M${f(120 + i * 80)} 120 L${f(40 + i * 112)} 300" stroke="#120a06" stroke-width="1.5" opacity=".6"/>`).join('')}
    <path d="M196 134 L470 132 L486 236 L180 240 Z" fill="url(#${P}m)" stroke="#8a7650" stroke-width="1.5"/><path d="M470 132 Q500 180 486 236" fill="#b8a478" stroke="#8a7650" stroke-width="1.5"/><ellipse cx="478" cy="184" rx="12" ry="54" fill="#a89468"/>
    ${inked}<path d="M244 168 H266 M310 172 H330 M360 180 H372" stroke="#3a2a18" stroke-width="1.4"/>
    <g transform="translate(420 200) rotate(-30)"><path d="M0 0 L-4 -60 Q0 -74 6 -62 Z" fill="#e8e0d0"/><path d="M0 0 L2 8" stroke="#1a1210" stroke-width="2"/></g><circle cx="392" cy="210" r="7" fill="#1a1210"/>
    <rect width="640" height="300" fill="url(#${P}c)"/>
    ${Array.from({ length:h }, (_, i) => mini(f(150 + i * 30 + (i % 2) * 6), f(270 - (i % 2) * 8), HUES[i])).join('')}
    ${die(520, 262, 12, 15, '#a83a3a')}${die(548, 276, 10, -20, '#e8e0d0')}
    <g><rect x="0" y="0" width="190" height="300" fill="url(#${P}l)"><animate attributeName="x" values="0;-24;0" dur="9s" repeatCount="indefinite"/></rect>
    <rect x="450" y="0" width="190" height="300" fill="url(#${P}r)"><animate attributeName="x" values="450;474;450" dur="11s" repeatCount="indefinite"/></rect></g>
    ${Array.from({ length:7 }, () => `<ellipse cx="${f(r() * 640)}" cy="${f(40 + r() * 220)}" rx="${f(60 + r() * 80)}" ry="${f(10 + r() * 14)}" fill="#c8c4d8" opacity="${f(.04 + r() * .05)}"/>`).join('')}
    <g transform="translate(560 150)"><circle cx="0" cy="-60" r="56" fill="url(#${P}g)"/><rect x="-10" y="-6" width="20" height="16" fill="#3a2a1a"/><rect x="-6" y="-46" width="12" height="40" fill="#e8dcc0"/><path d="M0 -46 Q-7 -58 0 -72 Q7 -58 0 -46 Z" fill="#ffc060"><animate attributeName="opacity" values="1;.75;1;.9;1" dur="1.6s" repeatCount="indefinite"/></path></g>
    <rect width="640" height="300" fill="url(#${P}v)"/></svg>`;
}
