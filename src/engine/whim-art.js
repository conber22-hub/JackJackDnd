/* THE WHIM DIE, PAINTED — the Count's game with the heroes (data/tables.js, game/whim.js). The die itself, cut to
   its own shape (d4 a triangle, d6 a square, d8 a diamond, d10 a kite, d12 a pentagon), lies bone-white in the
   corner showing what it rolled, and behind it what that roll brings, from the table's own words: the back he turns
   (Indifference), the raven that watches too long, the gift left where you will find it (wine, ribbon, pressed
   rose, the card that says Welcome), the mists closing the way you came, the wolves sitting down in their ring, the
   letter sealed in red, his voice warm as wine, a sky full of wings, a friend turning with his eyes, the hounds that
   stop pretending, the heartbeat he stands among you, the blood moon when the game ends. A table the DM rewrote
   still gets the die and the row's name over a night sky. whimSVG({ d, r, n }, { w }). Pure: strings only.
   640 by 280. */
export const WHIM_DICE = [4, 6, 8, 10, 12];
export const WHIM_SCENES = ['Indifference', 'A Raven', 'A Gift', 'The Mists Close', 'Wolves on the Wind', 'An Invitation', 'Remember Me', 'Bats', 'A Borrowed Friend', 'His Hounds', 'He Is Here', 'The Game Ends'];
const f = v => Math.round(v * 10) / 10;
const esc = s => String(s).replace(/[&<>"]/g, '');
const rng = seed => { let s = (seed >>> 0) || 7; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
let n = 0;

// the die, at (x, y), about 2r across, its shape by size, showing v
function die(d, v, x, y, r = 40){
  const pts = k => Array.from({ length:k }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / k; return `${f(x + Math.cos(a) * r)},${f(y + Math.sin(a) * r)}`; }).join(' ');
  const shape = d === 4 ? `<polygon points="${pts(3)}"/>` : d === 6 ? `<rect x="${x - r * .78}" y="${y - r * .78}" width="${f(r * 1.56)}" height="${f(r * 1.56)}" rx="6"/>`
    : d === 8 ? `<polygon points="${x},${y - r} ${f(x + r * .8)},${y} ${x},${y + r} ${f(x - r * .8)},${y}"/>` : d === 10 ? `<polygon points="${x},${y - r} ${f(x + r * .86)},${f(y - r * .1)} ${x},${y + r} ${f(x - r * .86)},${f(y - r * .1)}"/>` : `<polygon points="${pts(5)}"/>`;
  const edges = d === 8 ? `<path d="M${f(x - r * .8)} ${y} H${f(x + r * .8)}"/>` : d === 10 ? `<path d="M${f(x - r * .86)} ${f(y - r * .1)} L${x} ${f(y + r * .25)} L${f(x + r * .86)} ${f(y - r * .1)} M${x} ${f(y + r * .25)} V${y + r}"/>` : d === 12 ? `<polygon points="${pts(5).split(' ').map(p => { const [a, b] = p.split(',').map(Number); return `${f(x + (a - x) * .55)},${f(y + (b - y) * .55)}`; }).join(' ')}"/>` : '';
  return `<g><ellipse cx="${x + 6}" cy="${y + r + 6}" rx="${r}" ry="8" fill="#000" opacity=".5"/><g fill="#e8e0cc" stroke="#3a2a20" stroke-width="3" stroke-linejoin="round">${shape}</g><g fill="none" stroke="#a89a80" stroke-width="1.5">${edges}</g>
    <text x="${x}" y="${f(y + (d === 4 ? r * .32 : d === 10 ? r * .12 : r * .22))}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="${f(r * (d === 4 ? .62 : .72))}" fill="#7a1018">${v}</text>
    <path d="M${f(x - r * .5)} ${f(y - r - 10)} q${f(r * .25)} -10 ${f(r * .5)} 0 q${f(r * .25)} -10 ${f(r * .5)} 0" stroke="#7a1018" stroke-width="2.5" fill="none"/></g>`;
}
const wolf = (x, y, s = 1, sit = true, flip = false) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${sit
  ? '<path d="M-14 0 Q-18 -24 -10 -38 L-12 -56 L-4 -46 L4 -48 L6 -58 L10 -44 Q20 -34 14 -14 Q24 -6 18 0 Z" fill="#0a0a0e"/><circle cx="-2" cy="-42" r="1.8" fill="#e0b040"/><circle cx="6" cy="-42" r="1.8" fill="#e0b040"/>'
  : '<path d="M-40 -10 Q-20 -30 10 -26 L22 -40 L26 -28 L40 -24 L32 -16 Q20 -8 6 -12 L-8 0 L-18 -6 L-30 2 L-34 -4 Z" fill="#0a0a0e"/><circle cx="28" cy="-27" r="1.8" fill="#e0b040"/>'}</g>`;
const bat = (x, y, s = 1) => `<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" d="M0 0 Q-6 -6 -14 -4 Q-10 0 -12 4 Q-6 2 -4 6 L0 2 L4 6 Q6 2 12 4 Q10 0 14 -4 Q6 -6 0 0 Z" fill="#0a0a10"/>`;
const castle = '<path d="M430 150 V108 h8 v-8 h6 v8 h8 V92 h-4 l10 -22 l10 22 h-4 v58 Z M480 150 V120 h6 v-6 h6 v6 h6 V150 Z" fill="#0a0810"/><rect x="458" y="100" width="3" height="5" fill="#e0a040"/>';
const figure = (x, y, s = 1, op = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-30 0 Q-34 -60 -16 -86 Q-10 -96 0 -96 Q10 -96 16 -86 Q34 -60 30 0 Z" fill="#08060a"/><path d="M-30 0 Q-40 -50 -22 -84 L-40 -92 Q-22 -100 -8 -94" fill="#2a0810"/><circle cx="0" cy="-106" r="12" fill="#d8ccc0"/><path d="M-12 -112 Q0 -124 12 -112 L10 -118 Q0 -126 -10 -118 Z" fill="#08060a"/><path d="M-4 -100 Q0 -97 4 -100" stroke="#5a1018" stroke-width="1.5" fill="none"/><circle cx="-4" cy="-107" r="1.5" fill="#c01818"/><circle cx="4" cy="-107" r="1.5" fill="#c01818"/></g>`;

const SCENE = {
  'Indifference':P => `${castle}<rect x="250" y="40" width="140" height="190" rx="70" fill="#3a2a40" opacity=".5"/><rect x="262" y="52" width="116" height="178" rx="58" fill="#120c18"/><path d="M262 230 V110 Q262 52 320 52 L320 230 Z" fill="#5a1020"/><path d="M378 230 V110 Q378 52 320 52 L340 230 Z" fill="#4a0c1a"/>${figure(330, 226, .8)}<path d="M330 120 Q300 160 312 226 L348 226 Q358 160 330 120 Z" fill="#08060a"/>`,
  'A Raven':P => `<path d="M260 280 Q280 200 330 150 Q380 110 470 100 L470 112 Q390 124 350 160 Q304 210 300 280 Z" fill="#0e0a08"/><g transform="translate(420 92) scale(2.6)"><path d="M-14 0 Q-4 -16 10 -10 L22 -14 L14 -6 Q12 6 -2 6 Z" fill="#06060a"/><path d="M-14 0 L-28 6 L-14 4 Z" fill="#06060a"/><path d="M0 6 V12 M6 6 V12" stroke="#2a2a2a" stroke-width="1.5"/><circle cx="12" cy="-10" r="1.4" fill="#f0e8d0"/></g><circle cx="451" cy="66" r="14" fill="url(#${P}g)"/>`,
  'A Gift':P => `<rect x="0" y="200" width="640" height="80" fill="#2a1418"/><path d="M0 200 H640" stroke="#5a2a30" stroke-width="3"/><rect x="300" y="96" width="34" height="110" rx="6" fill="#2a0a14"/><rect x="308" y="60" width="18" height="40" fill="#2a0a14"/><rect x="304" y="130" width="26" height="34" fill="#d8c8a0"/><path d="M360 206 Q390 170 430 190 Q460 210 500 196" stroke="#b81830" stroke-width="6" fill="none"/>
    <g transform="translate(470 172)"><circle r="12" fill="#8a1020"/><circle r="6" fill="#5a0a14"/><path d="M0 12 Q-4 30 -10 40" stroke="#2a3a1a" stroke-width="3" fill="none"/></g><g transform="translate(400 222) rotate(-8)"><rect x="-44" y="-16" width="88" height="32" fill="#f0e8d8" stroke="#8a7a5a"/><text x="0" y="6" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#3a1a1a">Welcome.</text></g><circle cx="330" cy="150" r="70" fill="url(#${P}g)" opacity=".6"/>`,
  'The Mists Close':P => `<path d="M220 280 L316 190 L340 190 L440 280 Z" fill="#2a241e"/>${Array.from({ length:6 }, (_, i) => `<ellipse cx="${330 + (i % 2 ? 40 : -40)}" cy="${200 - i * 14}" rx="${200 - i * 18}" ry="${30 + i * 4}" fill="#c8c8d8" opacity="${f(.22 + i * .06)}"/>`).join('')}<rect x="0" y="60" width="640" height="150" fill="url(#${P}m)"/>`,
  'Wolves on the Wind':() => `${Array.from({ length:9 }, (_, i) => { const a = Math.PI * (.1 + i * .1), x = 420 + Math.cos(a) * 170, y = 228 - Math.sin(a) * 60; return wolf(f(x), f(y), f(1.2 - Math.sin(a) * .35), true, x > 420); }).join('')}<ellipse cx="420" cy="232" rx="60" ry="10" fill="#0a0a0c" opacity=".6"/>`,
  'An Invitation':P => `<g transform="translate(420 150) rotate(-6)"><rect x="-120" y="-70" width="240" height="140" fill="#e8dcc4" stroke="#6a5a3a" stroke-width="2"/><path d="M-120 -70 L0 10 L120 -70" fill="none" stroke="#8a7a5a" stroke-width="2"/><circle cx="0" cy="10" r="24" fill="#8a0a18"/><circle cx="0" cy="10" r="16" fill="none" stroke="#5a0610" stroke-width="2"/><path d="M-8 4 Q0 -4 8 4 Q0 2 0 18 Q0 2 -8 4 Z" fill="#5a0610"/><path d="M-80 40 H40 M-80 52 H10" stroke="#5a4a3a" stroke-width="2" opacity=".6"/></g><circle cx="420" cy="160" r="90" fill="url(#${P}g)" opacity=".5"/>`,
  'Remember Me':P => `<g transform="translate(440 140)"><path d="M-40 110 Q-50 40 -30 0 Q-40 -60 10 -70 Q56 -64 52 -10 Q60 30 40 40 L44 110 Z" fill="#0e0a10"/>${Array.from({ length:5 }, (_, i) => `<path d="M${-220 + i * 20} ${-30 + i * 14} Q${-120 + i * 10} ${-80 + i * 20} -10 ${-24 + i * 6}" stroke="#a01830" stroke-width="${3 - i * .4}" fill="none" opacity="${f(.8 - i * .12)}"/>`).join('')}<circle cx="10" cy="-30" r="40" fill="url(#${P}w)"/></g>`,
  'Bats':() => { const r = rng(808); return `${castle}${Array.from({ length:60 }, () => bat(200 + r() * 430, 30 + r() * 200, .8 + r() * 1.6)).join('')}`; },
  'A Borrowed Friend':P => `<g transform="translate(360 232)"><path d="M-40 0 Q-46 -70 -26 -96 Q-20 -104 0 -104 Q20 -104 26 -96 Q46 -70 40 0 Z" fill="#3a3028"/><circle cx="0" cy="-118" r="20" fill="#c8a888"/><path d="M-20 -124 Q0 -146 20 -124 Q18 -134 0 -138 Q-18 -134 -20 -124 Z" fill="#4a3020"/><circle cx="-7" cy="-118" r="3" fill="#e01818"/><circle cx="7" cy="-118" r="3" fill="#e01818"/><circle cx="0" cy="-118" r="30" fill="url(#${P}r)"/></g>${figure(500, 200, .7, .35)}`,
  'His Hounds':() => `${wolf(560, 200, 1.1, false, true)}${wolf(290, 222, 1.4, false)}${wolf(450, 252, 1.8, false)}${[250, 410, 530].map(x => `<path d="M${x} ${x === 410 ? 262 : 232} q14 -4 28 0" stroke="#3a3030" stroke-width="2" fill="none"/>`).join('')}`,
  'He Is Here':P => `<circle cx="420" cy="140" r="130" fill="url(#${P}r)" opacity=".5"/>${figure(420, 246, 1.4, .85)}${[300, 540].map(x => `<path d="M${x} 250 V200" stroke="#2a2030" stroke-width="10"/>`).join('')}`,
  'The Game Ends':P => `<circle cx="470" cy="80" r="44" fill="#a01020"/><circle cx="470" cy="80" r="80" fill="url(#${P}r)"/>${castle.replace(/150/g, '200')}${wolf(330, 250, 1.3)}${wolf(590, 250, 1.3, true, true)}<g transform="translate(470 254)"><path d="M-24 0 Q-30 -50 -16 -70 Q0 -80 16 -70 Q30 -50 24 0 Z" fill="#141018"/><circle cx="0" cy="-80" r="12" fill="#8a8a90"/><circle cx="-4" cy="-82" r="2" fill="#e01818"/><circle cx="4" cy="-82" r="2" fill="#e01818"/><path d="M-24 -30 L-44 -10 M24 -30 L44 -10" stroke="#141018" stroke-width="6"/></g>`,
};

export function whimSVG({ d = 4, r = 1, n:name = '' } = {}, { w = 640 } = {}){
  const dd = WHIM_DICE.includes(+d) ? +d : 12, v = Math.max(1, Math.min(12, r | 0)), P = `wm${n++}_`, nm = String(name || '').slice(0, 60);
  const scene = SCENE[nm], rr = rng(hash(nm || String(v))), red = nm === 'The Game Ends' || nm === 'He Is Here';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="Whim Die d${dd}: ${v}${nm ? `, ${esc(nm)}` : ''}">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${red ? '#2a060c' : '#100a18'}"/><stop offset="1" stop-color="${red ? '#4a1018' : '#2a1a2a'}"/></linearGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffc070" stop-opacity=".45"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}r"><stop offset="0" stop-color="#c01020" stop-opacity=".5"/><stop offset="1" stop-color="#c01020" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}w"><stop offset="0" stop-color="#e04060" stop-opacity=".6"/><stop offset="1" stop-color="#e04060" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0d0e0" stop-opacity="0"/><stop offset=".7" stop-color="#d0d0e0" stop-opacity=".5"/><stop offset="1" stop-color="#d0d0e0" stop-opacity=".2"/></linearGradient>
    <linearGradient id="${P}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset=".38" stop-color="#000" stop-opacity="0"/></linearGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    <rect width="640" height="280" fill="url(#${P}s)"/>${Array.from({ length:22 }, () => `<circle cx="${f(rr() * 640)}" cy="${f(rr() * 120)}" r="${f(.5 + rr())}" fill="#e8e4f0" opacity="${f(.2 + rr() * .5)}"/>`).join('')}
    <path d="M0 230 Q160 212 320 224 T640 220 V280 H0 Z" fill="#0c080c"/>
    ${scene ? scene(P) : `${castle}<text x="420" y="238" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#d8c8b0">${esc(nm || 'He considers you')}</text>`}
    <rect width="640" height="280" fill="url(#${P}l)"/><circle cx="96" cy="170" r="80" fill="url(#${P}g)" opacity=".5"/>${die(dd, v, 96, 170, dd === 4 ? 52 : 44)}
    <text x="96" y="262" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#c8a8a0">d${dd}</text>
    <rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#8a1a24" stroke-width="2" opacity=".7"/></svg>`;
}
