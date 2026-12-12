/* THE SIGNPOST, PAINTED — the post at the edge of a place, its arms pointing down the roads out (game/ways.js), each
   arm lettered with where it goes and angled the way the road leaves: west-ish roads to the left, east-ish to the
   right, the north road high, the south road low. A post with no roads has had its words scraped off, and someone has
   cut a crescent into the wood instead. signpostSVG({ ways:[{ to, dir }], scraped }, { w }). Pure: strings only.
   640 by 320. */
const f = n => Math.round(n * 10) / 10;
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
export const SIGN_DIRS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];
// which side the arm points to, and its tilt in degrees (negative: up)
const AIM = { nw:[-1, -14], n:[1, -24], ne:[1, -10], w:[-1, 0], e:[1, 0], sw:[-1, 12], s:[-1, 22], se:[1, 12] };
let n = 0;

function arm(i, total, to, dir, r){
  const [side, t0] = AIM[dir] || [1, 0], tilt = total > 4 ? t0 * .45 : t0, y = 86 + i * Math.min(42, 196 / Math.max(1, total)), len = Math.min(230, 70 + String(to).length * 9.5);
  const x0 = 320 + side * 8, tip = side * len, h = 30;
  const shape = side > 0 ? `M0 ${-h / 2} L${f(tip - 18)} ${-h / 2} L${f(tip)} 0 L${f(tip - 18)} ${h / 2} L0 ${h / 2} Z` : `M0 ${-h / 2} L${f(tip + 18)} ${-h / 2} L${f(tip)} 0 L${f(tip + 18)} ${h / 2} L0 ${h / 2} Z`;
  const wood = ['#6a5034', '#5e4630', '#725638'][i % 3];
  return `<g transform="translate(${f(x0)} ${f(y)}) rotate(${side > 0 ? tilt : -tilt})">
    <path d="${shape}" fill="${wood}" stroke="#1e140a" stroke-width="3"/><path d="M${side * 6} -6 H${f(tip - side * 26)} M${side * 10} 7 H${f(tip - side * 40)}" stroke="#4a3420" stroke-width="1.5" opacity=".6"/>
    <circle cx="${side * 10}" cy="0" r="2.5" fill="#2a2a2a"/>
    <text x="${f(tip / 2 + side * 2)}" y="6" text-anchor="middle" font-family="Georgia,serif" font-size="${String(to).length > 18 ? 13 : 16}" fill="#e8dcc0" opacity=".92" letter-spacing=".5">${esc(to)}</text></g>`;
}

export function signpostSVG({ ways = [], scraped = false } = {}, { w = 640 } = {}){
  const P = `sp${n++}_`, list = (ways || []).filter(x => x && x.to && AIM[x.dir]).slice(0, 6).sort((a, b) => SIGN_DIRS.indexOf(a.dir) - SIGN_DIRS.indexOf(b.dir));   // the north roads on top
  const blank = scraped || !list.length;
  const arms = blank ? [0, 1, 2].map(i => `<g transform="translate(${i % 2 ? 312 : 328} ${100 + i * 46}) rotate(${[8, -6, 14][i]})"><path d="${i % 2 ? 'M0 -14 L-180 -14 L-196 0 L-180 14 L0 14 Z' : 'M0 -14 L180 -14 L196 0 L180 14 L0 14 Z'}" fill="#5a4630" stroke="#1e140a" stroke-width="3"/>
      ${Array.from({ length:7 }, (_, k) => `<path d="M${(i % 2 ? -1 : 1) * (30 + k * 20)} -9 l${(i % 2 ? -1 : 1) * 10} 18" stroke="#2a1c10" stroke-width="2"/>`).join('')}</g>`).join('')
    : list.map((x, i) => arm(i, list.length, x.to, x.dir)).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${Math.round(w * 320 / 640)}" role="img" aria-label="${esc(blank ? 'A signpost, its words scraped off' : `A signpost: ${list.map(x => x.to).join(', ')}`)}">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1826"/><stop offset=".6" stop-color="#3a2a30"/><stop offset="1" stop-color="#5a3a2e"/></linearGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
    <linearGradient id="${P}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8c8d8" stop-opacity="0"/><stop offset=".5" stop-color="#c8c8d8" stop-opacity=".2"/><stop offset="1" stop-color="#c8c8d8" stop-opacity="0"/></linearGradient></defs>
    <rect width="640" height="320" fill="url(#${P}s)"/>
    <path d="M0 200 L60 150 L140 182 L230 130 L320 170 L410 128 L500 176 L580 140 L640 168 L640 240 L0 240 Z" fill="#1e1a24"/>
    <path d="M0 236 Q320 218 640 236 L640 320 L0 320 Z" fill="#1a1812"/><path d="M200 320 L300 232 L340 232 L460 320 Z" fill="#2e2820"/><path d="M0 268 L270 254 L300 246 M370 246 L640 266" stroke="#2e2820" stroke-width="22" fill="none"/>
    <rect x="308" y="56" width="24" height="248" fill="#4a3624" stroke="#1a1008" stroke-width="3"/><path d="M314 70 V296 M324 80 V290" stroke="#2a1c10" stroke-width="1.5" opacity=".6"/>
    <path d="M304 56 L320 40 L336 56 Z" fill="#3a2a1c" stroke="#1a1008" stroke-width="3"/>
    ${arms}
    <ellipse cx="320" cy="306" rx="40" ry="7" fill="#000" opacity=".45"/>
    <rect x="0" y="200" width="640" height="110" fill="url(#${P}m)"/>
    ${blank ? `<path d="M326 226 A13 13 0 0 0 326 252 A18 18 0 0 1 326 226 Z" fill="#c8a870" stroke="#1a1008" stroke-width="1.5"/>` : ''}
    <rect width="640" height="320" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="314" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
