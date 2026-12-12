/* THE READING, PAINTED — the five cards of the fortune (data/campaign.js FORTUNE) as a spread on a fortune-teller's
   table: the tome of his history, the holy symbol, the sword of sunlight, the ally, and where he waits.
   fortuneCardSVG(id): one card, face up (its picture) or face down (its back, an eye in a moon).
   fortuneSpreadSVG(shown): all five dealt in a cross by candlelight; the ones the DM has turned are face up.
   Pure: strings only. A card is 120 by 200. */
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
export const FORTUNE_IDS = ['tome', 'symbol', 'sword', 'ally', 'lair'];
const TITLE = { tome:'THE TOME', symbol:'THE SYMBOL', sword:'THE SWORD', ally:'THE ALLY', lair:'WHERE HE WAITS' };
const SKY = { tome:'#3a2a4a', symbol:'#4a3a1a', sword:'#4a2a1a', ally:'#1e3a3a', lair:'#2a1a2a' };

// each picture in the card's window: x 14..106, y 26..160
const PIC = {
  tome:`<path d="M30 70 L60 62 L90 70 L90 140 L60 132 L30 140 Z" fill="#4a1e14" stroke="#c8a050" stroke-width="2"/>
    <path d="M60 62 L60 132" stroke="#c8a050" stroke-width="2"/><path d="M34 74 L58 68 L58 128 L34 134 Z M62 68 L86 74 L86 134 L62 128 Z" fill="#e8d6a8"/>
    <g stroke="#7a5a3a" stroke-width="1">${[80, 88, 96, 104, 112, 120].map(y => `<path d="M38 ${y} L54 ${y - 4} M66 ${y - 4} L82 ${y}"/>`).join('')}</g>
    <path d="M44 96 Q50 86 54 96 Q50 106 44 96 Z" fill="#8a1a1a"/><path d="M60 50 l-4 10 l8 0 Z" fill="#c8a050"/>
    <path d="M24 152 Q60 144 96 152" fill="none" stroke="#c8a050" stroke-width="1.5" opacity=".6"/>`,
  symbol:`<circle cx="60" cy="96" r="44" fill="url(#FS_sun)"/>
    ${Array.from({ length:12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(60 + Math.cos(a - .1) * 22).toFixed(1)} ${(96 + Math.sin(a - .1) * 22).toFixed(1)} L${(60 + Math.cos(a) * 38).toFixed(1)} ${(96 + Math.sin(a) * 38).toFixed(1)} L${(60 + Math.cos(a + .1) * 22).toFixed(1)} ${(96 + Math.sin(a + .1) * 22).toFixed(1)} Z" fill="#f0d070"/>`; }).join('')}
    <circle cx="60" cy="96" r="20" fill="#e8c048" stroke="#8a6a20" stroke-width="2"/><circle cx="60" cy="96" r="9" fill="#fff4c8"/>
    <path d="M60 52 L60 30" stroke="#c8a050" stroke-width="2"/><circle cx="60" cy="28" r="3" fill="none" stroke="#c8a050" stroke-width="2"/>`,
  sword:`<circle cx="60" cy="60" r="34" fill="url(#FS_sun)"/>
    ${[-1, 1].map(s => `<path d="M60 52 L${60 + s * 34} ${40} M60 60 L${60 + s * 40} 62 M60 70 L${60 + s * 32} 86" stroke="#fff0b0" stroke-width="1.5" opacity=".55"/>`).join('')}
    <path d="M57 40 L63 40 L64 124 L60 134 L56 124 Z" fill="#fff8e0" stroke="#e8d090" stroke-width="1.5"/><path d="M60 40 L60 128" stroke="#f0e0a0" stroke-width="1"/>
    <rect x="42" y="124" width="36" height="6" rx="2" fill="#c8a050"/><rect x="57" y="130" width="6" height="18" fill="#5a3a22"/><circle cx="60" cy="151" r="5" fill="#c8a050"/>`,
  ally:`<circle cx="60" cy="64" r="26" fill="#d8e8e0" opacity=".25"/>
    <path d="M40 150 L44 96 Q46 80 60 78 Q74 80 76 96 L80 150 Z" fill="#2a3a3a"/><circle cx="60" cy="64" r="13" fill="#2a3a3a"/>
    <path d="M76 100 L92 84" stroke="#2a3a3a" stroke-width="7" stroke-linecap="round"/>
    <path d="M92 70 L92 86" stroke="#4a3a2a" stroke-width="2"/><rect x="86" y="58" width="12" height="16" rx="2" fill="#ffd070" stroke="#4a3a2a" stroke-width="2"/><circle cx="92" cy="66" r="16" fill="#ffd070" opacity=".25"/>
    <path d="M44 120 L76 120" stroke="#5a7a6a" stroke-width="2"/><path d="M28 150 Q60 140 92 150" fill="none" stroke="#5a7a6a" stroke-width="2" opacity=".6"/>`,
  lair:`<circle cx="82" cy="50" r="14" fill="#e8e0d0"/><circle cx="88" cy="46" r="12" fill="${SKY.lair}"/>
    <path d="M30 150 L30 92 L26 92 L34 76 L42 92 L38 92 L38 110 L50 110 L50 70 L46 70 L56 46 L66 70 L62 70 L62 110 L76 110 L76 96 L72 96 L80 82 L88 96 L84 96 L84 150 Z" fill="#100a10"/>
    ${[[55, 82], [57, 96], [80, 104], [33, 104]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="5" fill="#ffb040"/>`).join('')}
    <path d="M16 150 Q60 138 104 150 L104 160 L16 160 Z" fill="#1e141e"/>
    ${[[24, 60], [36, 48], [100, 80]].map(([x, y]) => `<path d="M${x} ${y} q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#100a10" stroke-width="2"/>`).join('')}`,
};

const cardDefs = P => `<defs><radialGradient id="${P}sun"><stop offset="0" stop-color="#fff0b0" stop-opacity=".7"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient>
  <linearGradient id="${P}back" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a1428"/><stop offset="1" stop-color="#1a0a14"/></linearGradient></defs>`;

// the card itself, drawn at 0,0 in a 120 by 200 box
function card(id, up, P){
  const frame = `<rect x="2" y="2" width="116" height="196" rx="8" fill="#1a1210" stroke="#c8a050" stroke-width="3"/>`;
  if (!up) return `${frame}<rect x="10" y="10" width="100" height="180" rx="5" fill="url(#${P}back)" stroke="#8a6a30" stroke-width="1.5"/>
    <g fill="none" stroke="#8a6a30" stroke-width="1.2" opacity=".8">${[0, 1, 2, 3].map(i => `<path d="M60 ${24 + i * 6} L${96 - i * 6} 100 L60 ${176 - i * 6} L${24 + i * 6} 100 Z"/>`).join('')}</g>
    <circle cx="60" cy="100" r="18" fill="#e8dcc0"/><circle cx="66" cy="96" r="15" fill="#2a1020"/>
    <path d="M46 102 Q54 94 62 102 Q54 110 46 102 Z" fill="#e8dcc0"/><circle cx="54" cy="102" r="3" fill="#2a1020"/>`;
  return `${frame}<rect x="10" y="10" width="100" height="152" rx="5" fill="${SKY[id] || '#2a1a2a'}"/>
    <g>${(PIC[id] || '').replace(/FS_/g, P)}</g>
    <rect x="10" y="10" width="100" height="152" rx="5" fill="none" stroke="#8a6a30" stroke-width="1.5"/>
    <rect x="10" y="166" width="100" height="24" rx="4" fill="#2a1e16" stroke="#8a6a30" stroke-width="1"/>
    <text x="60" y="183" text-anchor="middle" font-family="Georgia,serif" font-size="${(TITLE[id] || '').length > 10 ? 9.5 : 12}" letter-spacing="1" fill="#e8d6a8">${esc(TITLE[id] || '')}</text>`;
}

let n = 0;
export function fortuneCardSVG(id, { w = 120, up = true } = {}){
  const P = `fc${n++}_`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 200" width="${w}" height="${Math.round(w * 5 / 3)}" role="img" aria-label="${esc(up ? TITLE[id] || id : 'A card, face down')}">${cardDefs(P)}${card(id, up, P)}</svg>`;
}
// The spread: five in a gentle arc, where he waits in the middle and a little larger
const SPOT = { tome:[118, 172, -8], symbol:[218, 156, -4], lair:[320, 150, 0], sword:[422, 156, 4], ally:[522, 172, 8] };
export function fortuneSpreadSVG(shown = [], { w = 640 } = {}){
  const P = `fs${n++}_`, up = new Set(Array.isArray(shown) ? shown : Object.keys(shown).filter(k => shown[k]));
  const candle = (x, y) => `<rect x="${x - 6}" y="${y}" width="12" height="44" fill="#e8dcc0"/><ellipse cx="${x}" cy="${y - 9}" rx="4.5" ry="10" fill="#ffd070"/><ellipse cx="${x}" cy="${y - 7}" rx="2" ry="5" fill="#fff8d8"/><circle cx="${x}" cy="${y - 9}" r="46" fill="url(#${P}cg)"/>`;
  const place = id => { const [x, y, r] = SPOT[id], sc = id === 'lair' ? .74 : .64;
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${sc}) translate(-60 -100)"><rect x="4" y="6" width="120" height="200" rx="8" fill="#000" opacity=".45"/>${card(id, up.has(id), P)}</g>`; };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${Math.round(w / 2)}" role="img" aria-label="The fortune: ${up.size} of 5 cards turned">${cardDefs(P)}
    <defs><radialGradient id="${P}cloth" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#5a1e3a"/><stop offset=".7" stop-color="#2a0c1c"/><stop offset="1" stop-color="#0c0408"/></radialGradient>
    <radialGradient id="${P}cg"><stop offset="0" stop-color="#ffd070" stop-opacity=".3"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient></defs>
    <rect width="640" height="320" fill="url(#${P}cloth)"/>
    <g fill="none" stroke="#c8a050" stroke-width="1" opacity=".25"><circle cx="320" cy="160" r="140"/><circle cx="320" cy="160" r="150" stroke-dasharray="2 6"/></g>
    ${candle(36, 262)}${candle(604, 262)}
    ${['tome', 'ally', 'symbol', 'sword', 'lair'].map(place).join('')}
    <rect x="4" y="4" width="632" height="312" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
