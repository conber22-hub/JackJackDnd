/* A ROOM, PAINTED — reading a room aloud shows it: the room seen from its door in one-point perspective, its walls,
   floor and trim in the floor's own colours (data/themes.js; rough rock for the cave floors), lit by a torch, and
   dressed for what it is (data/rooms.js ROOM_TYPES): a chamber's pillars and rubble, a landing's stair going down
   into the dark, a sanctuary's candles in a ring of salt, a trap room's seamed floor and holes in the walls, a
   treasure room's chests and the glint of coin, a lair's bones and eyes in the back, a shrine's altar under its
   symbol, a crypt's niches and the stone lid, a Seep nest's green pool and its hanging membranes.
   roomSVG({ t, c:[floor, wall, trim, mist], cave, s }, { w }). Pure: strings only. 640 by 280. */
export const ROOM_ART = ['chamber', 'entrance', 'safe', 'trap', 'treasure', 'lair', 'shrine', 'crypt', 'nest'];
const f = v => Math.round(v * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 5; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d;
const shade = (h, k) => { const n = parseInt(h.slice(1), 16), c = x => Math.max(0, Math.min(255, Math.round(x * k))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(c).map(x => x.toString(16).padStart(2, '0')).join(''); };
let n = 0;
const BX0 = 176, BX1 = 464, BY0 = 72, BY1 = 178;   // the far wall
// a point on the floor: u across (-1..1), v depth (0 near .. 1 at the far wall)
const fp = (u, v) => [f(320 + u * (320 - (320 - (BX1 - 320)) * v)), f(280 - (280 - BY1) * v)];

const pillar = (u, v, col, trim) => { const [x, y] = fp(u, v), s = 1 - v * .62, h = (y - BY0 + 20) * .98, w = 26 * s;
  return `<rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="${col}"/><rect x="${f(x - w / 2 - 4 * s)}" y="${f(y - h)}" width="${f(w + 8 * s)}" height="${f(8 * s)}" fill="${trim}" opacity=".5"/><rect x="${f(x - w / 2 - 4 * s)}" y="${f(y - 8 * s)}" width="${f(w + 8 * s)}" height="${f(8 * s)}" fill="${trim}" opacity=".4"/><rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w * .3)}" height="${f(h)}" fill="#fff" opacity=".06"/>`; };
const candle = (x, y, s = 1) => `<rect x="${f(x - 3 * s)}" y="${f(y - 16 * s)}" width="${f(6 * s)}" height="${f(16 * s)}" fill="#e8dcc0"/><ellipse cx="${x}" cy="${f(y - 20 * s)}" rx="${f(2.6 * s)}" ry="${f(5 * s)}" fill="#ffd070"/>`;
const chest = (x, y, s = 1, open = false) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-26" width="52" height="26" fill="#6a4020" stroke="#2a1608" stroke-width="2"/><path d="M-26 -26 Q0 ${open ? -60 : -44} 26 -26" fill="#7a4a24" stroke="#2a1608" stroke-width="2"/><rect x="-4" y="-22" width="8" height="10" fill="#c8a040"/>${open ? '<ellipse cx="0" cy="-26" rx="22" ry="5" fill="#ffd060"/>' : ''}<path d="M-26 -14 H26" stroke="#c8a040" stroke-width="2"/></g>`;
const skull = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0 Q-10 -16 0 -16 Q10 -16 8 0 L5 4 L-5 4 Z" fill="#d8ccb0"/><circle cx="-3.5" cy="-7" r="2.6" fill="#1a1410"/><circle cx="3.5" cy="-7" r="2.6" fill="#1a1410"/></g>`;

const DRESS = {
  chamber:(r, c) => `${pillar(-.6, .45, c.wall, c.trim)}${pillar(.6, .45, c.wall, c.trim)}${pillar(-.6, .1, c.wall, c.trim)}${pillar(.6, .1, c.wall, c.trim)}
    ${Array.from({ length:7 }, () => { const [x, y] = fp(-.3 + r() * .7, .2 + r() * .5); const s = 4 + r() * 8; return `<path d="M${f(x - s)} ${f(y)} L${f(x - s * .3)} ${f(y - s)} L${f(x + s)} ${f(y - s * .4)} L${f(x + s * .6)} ${f(y)} Z" fill="${shade(c.wall, 1.4)}"/>`; }).join('')}`,
  entrance:(r, c) => `${Array.from({ length:7 }, (_, i) => { const v = .25 + i * .1, [x0, y] = fp(-.32, v), [x1] = fp(.32, v); return `<rect x="${x0}" y="${f(y - 3 + i * 3)}" width="${f(x1 - x0)}" height="${f(9 - i * .6)}" fill="${shade(c.floor, 1.25 - i * .12)}" stroke="#0a0808" stroke-width="1"/>`; }).join('')}
    <path d="${(() => { const [a, b] = fp(-.22, .98), [d] = fp(.22, .98); return `M${a} ${b} L${d} ${b} L${d} ${f(b - 30)} L${a} ${f(b - 30)} Z`; })()}" fill="#050404"/>`,
  safe:(r, c) => `<ellipse cx="320" cy="${fp(0, .4)[1]}" rx="150" ry="26" fill="none" stroke="#e8e8e0" stroke-width="4" stroke-dasharray="3 5" opacity=".75"/>${Array.from({ length:9 }, (_, i) => { const a = Math.PI * 2 * i / 9, x = 320 + Math.cos(a) * 120, y = +fp(0, .4)[1] + Math.sin(a) * 20; return candle(f(x), f(y), .9 + Math.sin(a) * .2); }).join('')}
    <circle cx="320" cy="${fp(0, .4)[1] - 20}" r="110" fill="url(#P_c)"/>`,
  trap:(r, c) => `${Array.from({ length:5 }, (_, i) => { const v = .1 + i * .16, [x0, y] = fp(-.9, v), [x1] = fp(.9, v); return `<path d="M${x0} ${y} H${x1}" stroke="#0a0808" stroke-width="${f(2.5 - i * .3)}"/>`; }).join('')}${[-.4, 0, .4].map(u => { const [x0, y0] = fp(u, .02), [x1, y1] = fp(u, .95); return `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="#0a0808" stroke-width="2"/>`; }).join('')}
    ${Array.from({ length:10 }, (_, i) => `<circle cx="${f(40 + (i % 5) * 26)}" cy="${f(110 + Math.floor(i / 5) * 40 + (i % 5) * 8)}" r="3" fill="#050404"/><circle cx="${f(600 - (i % 5) * 26)}" cy="${f(110 + Math.floor(i / 5) * 40 + (i % 5) * 8)}" r="3" fill="#050404"/>`).join('')}
    ${skull(...fp(.25, .3), 1.1)}`,
  treasure:(r, c) => `${chest(...fp(-.3, .5), 1, true)}${chest(...fp(.35, .35), 1.3)}${chest(...fp(0, .7), .8)}<circle cx="${fp(-.3, .5)[0]}" cy="${fp(-.3, .5)[1] - 30}" r="60" fill="url(#P_g)"/>
    ${Array.from({ length:26 }, () => { const [x, y] = fp((r() - .5) * 1.2, .2 + r() * .55); return `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="1.6" fill="#e8c040"/>`; }).join('')}${Array.from({ length:5 }, () => { const [x, y] = fp((r() - .5) * 1.2, .3 + r() * .5); return `<path d="M${x} ${f(y - 10)} l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill="#fff8c0"/>`; }).join('')}`,
  lair:(r, c) => `<ellipse cx="320" cy="${fp(0, .55)[1]}" rx="120" ry="22" fill="#1a120c"/>${Array.from({ length:12 }, () => { const [x, y] = fp((r() - .5) * 1, .4 + r() * .3); const a = r() * 180; return `<path d="M${f(x - 12)} ${y} H${f(x + 12)}" stroke="#d8ccb0" stroke-width="4" stroke-linecap="round" transform="rotate(${f(a)} ${x} ${y})"/>`; }).join('')}${skull(...fp(-.2, .5))}${skull(...fp(.15, .62), .8)}
    ${[[290, 120], [340, 116], [420, 132], [450, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#e0b040"/>`).join('')}`,
  shrine:(r, c) => { const [x, y] = fp(0, .75); return `<rect x="${f(x - 70)}" y="${f(y - 40)}" width="140" height="40" fill="${shade(c.wall, 1.6)}" stroke="#0a0808" stroke-width="2"/><rect x="${f(x - 76)}" y="${f(y - 46)}" width="152" height="8" fill="${c.trim}" opacity=".7"/>
    ${[-50, -24, 24, 50].map(k => candle(f(x + k), f(y - 46), .9)).join('')}<circle cx="${x}" cy="${f(BY0 + 36)}" r="20" fill="none" stroke="${c.trim}" stroke-width="4"/>${Array.from({ length:8 }, (_, i) => `<path d="M${f(x + Math.cos(i * .785) * 24)} ${f(BY0 + 36 + Math.sin(i * .785) * 24)} L${f(x + Math.cos(i * .785) * 34)} ${f(BY0 + 36 + Math.sin(i * .785) * 34)}" stroke="${c.trim}" stroke-width="3"/>`).join('')}<circle cx="${x}" cy="${f(y - 50)}" r="90" fill="url(#P_c)"/>`; },
  crypt:(r, c) => `${[0, 1, 2].map(row => [0, 1, 2, 3].map(k => { const x = BX0 + 26 + k * 66, y = BY0 + 12 + row * 32; return `<rect x="${x}" y="${y}" width="50" height="24" rx="4" fill="#0c0a0a"/>${r() > .4 ? skull(x + 25, y + 20, .9) : ''}`; }).join('')).join('')}
    ${(() => { const [x, y] = fp(0, .35); return `<path d="M${f(x - 90)} ${y} L${f(x - 70)} ${f(y - 34)} L${f(x + 70)} ${f(y - 34)} L${f(x + 90)} ${y} Z" fill="${shade(c.wall, 1.7)}" stroke="#0a0808" stroke-width="2"/><path d="M${f(x - 60)} ${f(y - 26)} L${f(x + 60)} ${f(y - 26)}" stroke="${c.trim}" stroke-width="2" opacity=".6"/><path d="M${x} ${f(y - 32)} V${f(y - 6)} M${f(x - 10)} ${f(y - 22)} H${f(x + 10)}" stroke="${c.trim}" stroke-width="3" opacity=".7"/>`; })()}`,
  nest:(r, c) => `<ellipse cx="320" cy="${fp(0, .5)[1]}" rx="160" ry="28" fill="#2a4a14"/><ellipse cx="320" cy="${fp(0, .5)[1]}" rx="140" ry="22" fill="#6a9a20" opacity=".8"/><circle cx="320" cy="${fp(0, .5)[1]}" r="120" fill="url(#P_n)"/>
    ${Array.from({ length:7 }, (_, i) => { const x = 120 + i * 66 + (r() - .5) * 20, h = 40 + r() * 60; return `<path d="M${f(x - 14)} 0 Q${f(x - 20)} ${f(h)} ${f(x)} ${f(h + 20)} Q${f(x + 20)} ${f(h)} ${f(x + 14)} 0 Z" fill="#8aaa40" opacity=".35" stroke="#c6ff5a" stroke-width="1"/>`; }).join('')}
    ${Array.from({ length:8 }, () => { const [x, y] = fp((r() - .5) * .8, .45 + r() * .1); return `<circle cx="${x}" cy="${y}" r="${f(2 + r() * 4)}" fill="#c6ff5a" opacity=".8"/>`; }).join('')}`,
};

export function roomSVG({ t = 'chamber', c:cols = [], cave = false, s = 1 } = {}, { w = 640 } = {}){
  if (!ROOM_ART.includes(t)) return '';
  const c = { floor:hex(cols[0], '#4b454a'), wall:hex(cols[1], '#2c2731'), trim:hex(cols[2], '#c8cbd6'), mist:hex(cols[3], '#6b6577') }, P = `rm${n++}_`, r = rng((s >>> 0) + t.length * 977);
  const wallL = shade(c.wall, 1.25), wallR = shade(c.wall, .8), back = shade(c.wall, 1.05);
  const bricks = cave ? '' : `${Array.from({ length:7 }, (_, i) => { const yb = BY0 + i * 15; return `<path d="M0 ${f(i * 40)} L${BX0} ${f(yb)} M640 ${f(i * 40)} L${BX1} ${f(yb)} M${BX0} ${f(yb)} H${BX1}" stroke="#0a0808" stroke-width="1.2" opacity=".45"/>`; }).join('')}`;
  const rocks = cave ? `${Array.from({ length:12 }, () => { const x = r() * 640, y = r() * 60, s2 = 30 + r() * 60; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s2)}" ry="${f(s2 * .5)}" fill="${shade(c.wall, .6 + r() * .4)}"/>`; }).join('')}${Array.from({ length:6 }, (_, i) => `<path d="M${f(BX0 + i * 50 + r() * 20)} ${BY0} l${f(6 + r() * 6)} ${f(18 + r() * 24)} l${f(6 + r() * 6)} -${f(18 + r() * 24)} Z" fill="${shade(c.wall, .7)}"/>`).join('')}` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="A room">
    <defs><radialGradient id="${P}t" cx=".1" cy=".35" r=".8"><stop offset="0" stop-color="#ffb050" stop-opacity=".38"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}c"><stop offset="0" stop-color="#ffd890" stop-opacity=".35"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffd060" stop-opacity=".45"/><stop offset="1" stop-color="#ffd060" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}n"><stop offset="0" stop-color="#c6ff5a" stop-opacity=".35"/><stop offset="1" stop-color="#c6ff5a" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="${P}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.mist}" stop-opacity="0"/><stop offset="1" stop-color="${c.mist}" stop-opacity=".25"/></linearGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></radialGradient></defs>
    <rect width="640" height="280" fill="${shade(c.wall, .5)}"/>
    <path d="M0 0 L${BX0} ${BY0} L${BX0} ${BY1} L0 280 Z" fill="${wallL}"/><path d="M640 0 L${BX1} ${BY0} L${BX1} ${BY1} L640 280 Z" fill="${wallR}"/>
    <rect x="${BX0}" y="${BY0}" width="${BX1 - BX0}" height="${BY1 - BY0}" fill="${back}"/><path d="M0 280 L${BX0} ${BY1} L${BX1} ${BY1} L640 280 Z" fill="${c.floor}"/>
    <path d="M0 0 L${BX0} ${BY0} L${BX1} ${BY0} L640 0 Z" fill="${shade(c.wall, .45)}"/>${bricks}
    ${cave ? '' : Array.from({ length:6 }, (_, i) => { const v = i / 6, [x0, y] = fp(-1, v), [x1] = fp(1, v); return `<path d="M${x0} ${y} H${x1}" stroke="#0a0808" stroke-width="1" opacity=".35"/>`; }).join('')}
    <path d="M${BX0} ${BY0} V${BY1} M${BX1} ${BY0} V${BY1}" stroke="${c.trim}" stroke-width="2" opacity=".25"/>${rocks}
    <rect x="${BX0}" y="${BY0}" width="${BX1 - BX0}" height="${BY1 - BY0}" fill="url(#${P}d)"/>
    <g transform="translate(70 120)"><rect x="-4" y="0" width="8" height="34" fill="#3a2a1a"/><path d="M0 0 Q-11 -15 0 -32 Q11 -15 0 0 Z" fill="#ffb040"/><path d="M0 -4 Q-5 -11 0 -21 Q5 -11 0 -4 Z" fill="#fff0b0"/></g>
    ${DRESS[t](r, c).replace(/P_/g, P)}
    <rect width="640" height="280" fill="url(#${P}t)"/><rect y="150" width="640" height="130" fill="url(#${P}m)"/>
    <rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
