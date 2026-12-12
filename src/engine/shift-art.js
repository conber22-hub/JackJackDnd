/* THE SHIFT, PAINTED — Barovia rewiring a floor, seen from above like the DM's map: five rooms in the floor's own
   colours, the old ways between them fading as dashed violet ghosts and the new ways grinding open in bright stone,
   and over it the row's own mark: halls rewired (the ghosts and the new), two rooms trading places (a pair of
   curling arrows), the map forgotten (mist rolling over half the plan), the party scattered (sparks where they
   stood, sparks where they land), the stairs moving, something nesting in a room, a trap set, doors slamming.
   shiftSVG({ k, c:[floor, wall, trim, mist] }, { w }). Pure: strings only. 640 by 280. */
export const SHIFT_ART = ['rewire', 'swap', 'forget', 'scatter', 'stairs', 'nest', 'trap', 'doors'];
const f = v => Math.round(v * 10) / 10;
const hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : d;
let n = 0;
const ROOMS = [[60, 40, 120, 80], [250, 30, 140, 90], [460, 50, 120, 76], [120, 170, 130, 80], [380, 168, 150, 84]];
const mid = i => { const [x, y, w, h] = ROOMS[i]; return [x + w / 2, y + h / 2]; };
const way = (a, b) => { const [x1, y1] = mid(a), [x2, y2] = mid(b); return `M${x1} ${y1} H${f((x1 + x2) / 2)} V${y2} H${x2}`; };
const OLD = [[0, 1], [1, 2], [0, 3], [3, 4]], NEW = [[0, 4], [1, 3], [2, 4]];
const spark = (x, y, col) => Array.from({ length:8 }, (_, i) => `<path d="M${x} ${y} l${f(Math.cos(i * .785) * 14)} ${f(Math.sin(i * .785) * 14)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`).join('') + `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`;
const pawn = (x, y, col) => `<circle cx="${x}" cy="${y - 7}" r="6" fill="${col}" stroke="#111" stroke-width="1.5"/><path d="M${x - 8} ${y + 8} Q${x} ${y - 4} ${x + 8} ${y + 8} Z" fill="${col}" stroke="#111" stroke-width="1.5"/>`;

const MARK = {
  rewire:() => '',
  swap:P => { const [x1, y1] = mid(0), [x2, y2] = mid(4); return `<path d="M${x1 + 20} ${y1 - 10} Q320 ${y1 - 90} ${x2} ${y2 - 30}" stroke="#d8b0ff" stroke-width="5" fill="none" marker-end="url(#${P}a)"/><path d="M${x2 - 20} ${y2 + 10} Q320 ${y2 + 90} ${x1} ${y1 + 30}" stroke="#d8b0ff" stroke-width="5" fill="none" marker-end="url(#${P}a)"/>`; },
  forget:P => `<rect x="300" y="0" width="340" height="280" fill="url(#${P}f)"/>${[[380, 80, 70], [500, 150, 90], [440, 230, 80], [580, 60, 60]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${P}m)"/>`).join('')}`,
  scatter:() => [[0, 3], [1, 4], [2, 0]].map(([a, b], i) => { const [x1, y1] = mid(a), [x2, y2] = mid(b); const col = ['#c84a4a', '#4a8ac8', '#4ac86a'][i]; return `<g opacity=".45">${spark(x1, y1, '#9b77dc')}</g><path d="M${x1} ${y1} Q${f((x1 + x2) / 2 + 40)} ${f((y1 + y2) / 2 - 40)} ${x2} ${y2}" stroke="#9b77dc" stroke-width="2" stroke-dasharray="3 5" fill="none"/>${spark(x2, y2, '#c8a0ff')}${pawn(x2, y2 + 4, col)}`; }).join(''),
  stairs:P => { const st = (x, y, o) => Array.from({ length:5 }, (_, i) => `<rect x="${x + i * 7}" y="${y + i * 7}" width="${36 - i * 7}" height="7" fill="#b8a880" opacity="${o}" stroke="#2a2418" stroke-width="1"/>`).join(''); const [x1, y1] = mid(2), [x2, y2] = mid(3); return `${st(x1 - 18, y1 - 18, .35)}${st(x2 - 18, y2 - 18, 1)}<path d="M${x1 - 20} ${y1 + 10} Q${f((x1 + x2) / 2)} ${f((y1 + y2) / 2 - 30)} ${x2 + 26} ${y2 - 20}" stroke="#d8b0ff" stroke-width="4" fill="none" marker-end="url(#${P}a)"/>`; },
  nest:() => { const [x, y] = mid(1); return `<ellipse cx="${x}" cy="${y + 6}" rx="44" ry="20" fill="#2a1e12" stroke="#5a4028" stroke-width="3"/>${Array.from({ length:12 }, (_, i) => `<path d="M${f(x - 44 + i * 8)} ${y + 4} q4 -10 8 0" stroke="#7a5a38" stroke-width="2" fill="none"/>`).join('')}${[-18, 0, 18].map(dx => `<ellipse cx="${x + dx}" cy="${y}" rx="8" ry="10" fill="#d8d0b8"/>`).join('')}${[[-30, -26], [30, -24]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="3" fill="#ff3030"/><circle cx="${x + dx + 8}" cy="${y + dy}" r="3" fill="#ff3030"/>`).join('')}`; },
  trap:() => { const [x, y] = mid(3); return `<rect x="${x - 34}" y="${y - 20}" width="68" height="40" fill="#1a1410" stroke="#8a2a2a" stroke-width="3" stroke-dasharray="6 4"/>${Array.from({ length:7 }, (_, i) => `<path d="M${x - 28 + i * 9} ${y + 14} l4 -24 l4 24 Z" fill="#a8a8b0" stroke="#3a3a40"/>`).join('')}`; },
  doors:() => NEW.slice(0, 3).map(([a, b]) => { const [x1, y1] = mid(a), [x2, y2] = mid(b); const x = f((x1 + x2) / 2), y = y2 > y1 ? f((y1 + y2) / 2) : y1; return `<rect x="${x - 9}" y="${y - 14}" width="18" height="28" fill="#5a3a1e" stroke="#1a0e06" stroke-width="2.5"/><path d="M${x - 9} ${y - 4} h18 M${x - 9} ${y + 6} h18" stroke="#2a1a0c" stroke-width="2"/><circle cx="${x + 5}" cy="${y}" r="2" fill="#c8a040"/><path d="M${x - 16} ${y - 20} l-6 -6 M${x + 16} ${y - 20} l6 -6 M${x} ${y - 22} v-8" stroke="#e8d0a0" stroke-width="2"/>`; }).join(''),
};

export function shiftSVG({ k = 'rewire', c = [] } = {}, { w = 640 } = {}){
  if (!SHIFT_ART.includes(k)) k = 'rewire';
  const P = `sh${n++}_`, floor = hex(c[0], '#4a4440'), wall = hex(c[1], '#2a2624'), trim = hex(c[2], '#8a7a5a'), mist = hex(c[3], '#6a5a8a');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="The halls shift">
    <defs><marker id="${P}a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#d8b0ff"/></marker>
    <pattern id="${P}g" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0 H0 V16" fill="none" stroke="#000" stroke-opacity=".18"/></pattern>
    <linearGradient id="${P}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1822" stop-opacity="0"/><stop offset=".35" stop-color="#1a1822" stop-opacity=".85"/><stop offset="1" stop-color="#1a1822" stop-opacity=".97"/></linearGradient>
    <radialGradient id="${P}m"><stop offset="0" stop-color="#d8d4e8" stop-opacity=".35"/><stop offset="1" stop-color="#d8d4e8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="${mist}" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    <rect width="640" height="280" fill="${wall}"/><rect width="640" height="280" fill="url(#${P}g)"/>
    ${NEW.map(([a, b]) => `<path d="${way(a, b)}" stroke="${trim}" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="${way(a, b)}" stroke="${floor}" stroke-width="11" fill="none" stroke-linejoin="round"/>`).join('')}
    ${ROOMS.map(([x, y, rw, rh]) => `<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${floor}" stroke="${trim}" stroke-width="4"/><rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="url(#${P}g)"/>${[[.2, .25], [.8, .25], [.2, .75], [.8, .75]].map(([px, py]) => `<circle cx="${f(x + rw * px)}" cy="${f(y + rh * py)}" r="4" fill="${wall}" stroke="${trim}" stroke-opacity=".5"/>`).join('')}`).join('')}
    ${OLD.map(([a, b]) => `<path d="${way(a, b)}" stroke="#b890ff" stroke-width="5" stroke-dasharray="8 7" fill="none" opacity=".5"/>`).join('')}
    ${NEW.map(([a, b]) => { const [x1, y1] = mid(a), [x2, y2] = mid(b); const x = f((x1 + x2) / 2); return `<g stroke="#e8d8b0" stroke-width="1.6">${[-1, 1].map(s => `<path d="M${x + s * 8} ${f((y1 + y2) / 2 - 10)} l${s * 6} -4 M${x + s * 8} ${f((y1 + y2) / 2 + 10)} l${s * 6} 4"/>`).join('')}</g>`; }).join('')}
    ${MARK[k](P)}<rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#9b77dc" stroke-width="2" opacity=".6"/></svg>`;
}
