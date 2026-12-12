/* QUESTS, PAINTED — a quest is a scroll unrolled between two dowels: an ink-and-wash picture of what it asks (the road
   bending west to a walled town with its lamps lit, eyes in the pines, the gibbet at the crossroads, the abbey above
   Krezk and a candle, the Baron's ledger, the gates with a dead wire hanging from them, the chalk ring, a bell over the
   bread oven), its steps as marks along a dotted path (inked off when done, ringed in red where you are), and the wax
   seal of whoever asked it. Done, it is stamped across in red and the parchment warms to gold. No words in it: the
   card says those. Pure: strings only. */
import { QUESTS } from '../data/wander.js';

const f = n => Math.round(n * 10) / 10;
const INK = '#3a2818', PAPER = '#ead9b0', PAPER2 = '#c9ad7a', RED = '#9a2020';
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => ((seed = Math.imul(seed ^ (seed >>> 15), 2246822507) ^ Math.imul(seed ^ (seed >>> 13), 3266489909)) >>> 0) / 4294967296;

const pine = (x, y, h, c = INK, o = 1) => `<path d="M${f(x)} ${f(y - h)} L${f(x - h * .28)} ${f(y - h * .5)} L${f(x - h * .14)} ${f(y - h * .5)} L${f(x - h * .36)} ${f(y)} L${f(x + h * .36)} ${f(y)} L${f(x + h * .14)} ${f(y - h * .5)} L${f(x + h * .28)} ${f(y - h * .5)} Z" fill="${c}" opacity="${o}"/>`;
const fog = (y, o = .5) => `<path d="M0 ${y} Q75 ${y - 6} 150 ${y} T300 ${y} L300 ${y + 10} Q150 ${y + 4} 0 ${y + 10} Z" fill="#f4ead0" opacity="${o}"/>`;
const glow = (x, y, r, c = '#ffc040', o = .35) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${o}"/>`;

// The pictures, each in a 300 x 150 frame
export const VIGNETTES = {
  west(){
    return `<path d="M0 150 L0 86 Q80 74 150 84 T300 80 L300 150 Z" fill="#a88a5c" opacity=".55"/>
      <path d="M118 150 Q150 128 140 112 Q128 98 178 90 Q210 84 222 74" stroke="${INK}" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>
      <path d="M118 150 Q150 128 140 112 Q128 98 178 90 Q210 84 222 74" stroke="#d8c498" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M196 74 L196 56 L206 56 L206 50 L214 50 L214 56 L236 56 L236 44 L246 44 L246 56 L262 56 L262 74 Z" fill="${INK}" opacity=".85"/>
      ${[[201, 62], [220, 64], [241, 52], [254, 64]].map(([x, y]) => glow(x, y, 6) + `<rect x="${x - 1.5}" y="${y - 1.5}" width="3" height="3" fill="#ffd060"/>`).join('')}
      ${[[30, 110, 46], [58, 116, 36], [86, 108, 28], [270, 126, 40], [292, 118, 30]].map(([x, y, h]) => pine(x, y, h)).join('')}
      ${fog(80, .55)}${fog(100, .35)}`;
  },
  wolves(){
    return `<rect width="300" height="150" fill="#2a2a34" opacity=".6"/><circle cx="232" cy="34" r="18" fill="#f2ead0"/><circle cx="226" cy="30" r="18" fill="#2a2a34" opacity=".1"/>
      ${[[20, 150, 120], [60, 150, 100], [110, 150, 130], [170, 150, 96], [280, 150, 120]].map(([x, y, h]) => pine(x, y, h, '#14141a')).join('')}
      <path d="M196 150 L204 116 L250 112 L262 150 Z" fill="#1a1a20"/>
      <path d="M210 114 L213 96 Q216 86 222 80 L215 62 L219 61 L226 70 L230 62 L233 61 L234 72 Q240 78 240 88 Q244 98 246 114 Z" fill="#0c0c10"/><path d="M222 114 L224 100 M238 114 L238 100" stroke="#0c0c10" stroke-width="4"/><path d="M210 112 Q198 110 196 100" stroke="#0c0c10" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M212 54 Q206 46 210 38 M208 58 Q198 52 200 42" stroke="#e8e0d0" stroke-width="1.2" fill="none" opacity=".45"/>
      ${[[56, 112], [92, 124], [140, 104]].map(([x, y]) => `<g>${glow(x, y, 8, '#e0c040', .25)}<ellipse cx="${x - 4}" cy="${y}" rx="2.4" ry="1.4" fill="#f0d040"/><ellipse cx="${x + 4}" cy="${y}" rx="2.4" ry="1.4" fill="#f0d040"/></g>`).join('')}
      ${fog(132, .25)}`;
  },
  'ilse-post'(){
    return `<path d="M0 150 L0 100 L300 96 L300 150 Z" fill="#a88a5c" opacity=".5"/>
      <path d="M0 132 L300 118 M150 150 L170 96" stroke="#d8c498" stroke-width="9" opacity=".9"/>
      <path d="M118 112 L118 26 L178 26" stroke="${INK}" stroke-width="6" fill="none"/><path d="M118 44 L136 26" stroke="${INK}" stroke-width="4"/>
      <path d="M170 26 L170 40" stroke="${INK}" stroke-width="2"/><path d="M162 40 L178 40 L180 72 L160 72 Z" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="M166 40 L166 72 M174 40 L174 72" stroke="${INK}" stroke-width="1.2"/>
      <path d="M232 118 L232 70" stroke="${INK}" stroke-width="4"/><path d="M232 76 L260 72 L266 78 L260 84 L232 84 Z M232 90 L206 88 L200 94 L206 100 L232 98 Z" fill="#8a6a40" stroke="${INK}" stroke-width="1.5"/>
      <path d="M70 120 L96 40" stroke="#5a5a60" stroke-width="3"/><path d="M90 46 Q104 40 100 56 Q94 52 92 58 Z" fill="#8a8a90" stroke="${INK}" stroke-width="1"/><path d="M96 40 L100 30" stroke="#8a8a90" stroke-width="2"/>
      ${pine(30, 104, 50)}${pine(286, 100, 46)}${fog(108, .3)}`;
  },
  'dorin-candle'(){
    return `<path d="M0 150 L0 96 Q70 40 150 34 Q230 40 300 96 L300 150 Z" fill="#8a7a5c" opacity=".55"/>
      <path d="M126 40 L126 18 L132 8 L138 18 L138 40 Z M138 40 L138 26 L176 26 L184 40 Z" fill="${INK}"/><rect x="129" y="20" width="6" height="7" fill="#ffd060"/>${glow(132, 23, 10, '#ffd060', .3)}
      <path d="M156 36 L156 32 M164 36 L164 32" stroke="#ffd060" stroke-width="3"/>
      <path d="M110 60 Q140 70 150 96 Q160 120 200 130" stroke="#d8c498" stroke-width="4" fill="none" stroke-dasharray="3 5"/>
      ${glow(70, 96, 38, '#ffc040', .22)}${glow(70, 96, 18, '#ffd870', .35)}
      <rect x="62" y="102" width="16" height="40" fill="#f0e6c8" stroke="${INK}" stroke-width="1.5"/><path d="M70 102 L70 96" stroke="${INK}" stroke-width="1.5"/>
      <path d="M70 76 Q80 90 70 98 Q60 90 70 76 Z" fill="#ffc040"/><path d="M70 84 Q74 91 70 96 Q66 91 70 84 Z" fill="#fff4c0"/>
      <path d="M48 142 Q70 134 92 142 L92 148 L48 148 Z" fill="#8a6a40" stroke="${INK}" stroke-width="1.5"/>
      ${pine(240, 120, 40)}${pine(270, 128, 34)}${fog(70, .3)}`;
  },
  'tamas-ledger'(){
    return `<rect width="300" height="150" fill="#5a3a20" opacity=".35"/>${glow(244, 50, 50, '#ffc040', .2)}
      <path d="M40 120 L150 128 L260 120 L250 54 L150 62 L50 54 Z" fill="#4a2a18"/>
      <path d="M50 116 L150 124 L150 60 L56 52 Z" fill="#f2e6c4" stroke="${INK}" stroke-width="1.5"/><path d="M250 116 L150 124 L150 60 L244 52 Z" fill="#ebdcb6" stroke="${INK}" stroke-width="1.5"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M64 ${f(66 + i * 9)} L${f(140 - (i % 3) * 14)} ${f(72 + i * 9)} M160 ${f(72 + i * 9)} L${f(236 - (i % 2) * 20)} ${f(66 + i * 9)}" stroke="${INK}" stroke-width="1" opacity=".6"/>`).join('')}
      <path d="M196 98 L232 92" stroke="${RED}" stroke-width="1.5"/>
      ${[0, 1, 2, 3].map(i => `<ellipse cx="58" cy="${136 - i * 4}" rx="14" ry="5" fill="#d8b040" stroke="#7a5a10" stroke-width="1"/>`).join('')}<ellipse cx="86" cy="138" rx="13" ry="5" fill="#c0c0c8" stroke="#5a5a60" stroke-width="1"/>
      <path d="M236 64 L252 64 L248 30 L240 30 Z" fill="none" stroke="${INK}" stroke-width="2"/><path d="M244 52 Q250 44 244 36 Q238 44 244 52 Z" fill="#ffc040"/><rect x="234" y="64" width="20" height="6" fill="${INK}"/>
      <path d="M268 40 L250 96" stroke="${INK}" stroke-width="2"/><path d="M268 40 Q284 30 276 52 Q270 46 268 40 Z" fill="#e8e0d0" stroke="${INK}" stroke-width="1"/>`;
  },
  'ness-wire'(){
    return `<path d="M0 150 L0 110 L300 110 L300 150 Z" fill="#a88a5c" opacity=".5"/>${fog(84, .5)}
      <rect x="66" y="30" width="34" height="96" fill="#6a6058" stroke="${INK}" stroke-width="2"/><rect x="200" y="30" width="34" height="96" fill="#6a6058" stroke="${INK}" stroke-width="2"/>
      <path d="M62 30 L104 30 L98 20 L68 20 Z M196 30 L238 30 L232 20 L202 20 Z" fill="#4a4038"/>
      <path d="M100 40 L150 46 L150 124 L100 126 Z" fill="none" stroke="${INK}" stroke-width="2.5"/>${[0, 1, 2, 3].map(i => `<path d="M${112 + i * 10} 42 L${112 + i * 10} 125" stroke="${INK}" stroke-width="1.8"/>`).join('')}
      <path d="M200 40 L176 50 L178 128 L200 126 Z" fill="none" stroke="${INK}" stroke-width="2.5"/>${[0, 1].map(i => `<path d="M${186 + i * 8} 46 L${186 + i * 8} 127" stroke="${INK}" stroke-width="1.8"/>`).join('')}
      <path d="M150 60 Q164 70 158 86 Q152 98 160 104" stroke="#2a2a2a" stroke-width="1.6" fill="none"/><rect x="155" y="104" width="10" height="7" rx="1" fill="#1a1a1a"/><path d="M158 111 L158 115 M162 111 L162 115" stroke="#c8a040" stroke-width="1.2"/>
      ${[0, 1, 2].map(i => `<ellipse cx="258" cy="${128 - i * 3}" rx="${16 - i * 2}" ry="5" fill="none" stroke="#2a2a2a" stroke-width="1.6"/>`).join('')}
      ${pine(26, 112, 54, INK, .7)}${pine(284, 112, 48, INK, .7)}`;
  },
  'melas-oil'(){
    const R = rng(77), crowd = Array.from({ length: 16 }, (_, i) => { const x = 14 + i * 18 + R() * 6, h = 20 + R() * 10; return `<path d="M${f(x - 7)} 66 L${f(x - 6)} ${f(66 - h + 8)} Q${f(x)} ${f(66 - h - 2)} ${f(x + 6)} ${f(66 - h + 8)} L${f(x + 7)} 66 Z" fill="${INK}" opacity=".75"/><circle cx="${f(x)}" cy="${f(66 - h)}" r="5" fill="${INK}" opacity=".75"/>`; }).join('');
    return `<rect width="300" height="150" fill="#6a5040" opacity=".35"/>${crowd}<path d="M0 66 L300 66 L300 150 L0 150 Z" fill="#8a7050" opacity=".55"/>
      <ellipse cx="150" cy="108" rx="96" ry="28" fill="none" stroke="#f8f4e8" stroke-width="3" stroke-dasharray="10 3"/>
      <g transform="translate(126 116)"><path d="M-6 0 L-4 -24 Q0 -30 4 -24 L6 0 Z" fill="#5a3a28"/><circle cy="-30" r="5" fill="#5a3a28"/></g>
      <g transform="translate(174 116)"><path d="M-10 0 L-8 -36 Q0 -46 8 -36 L10 0 Z" fill="#3a2a20"/><circle cy="-44" r="7" fill="#3a2a20"/><path d="M8 -30 L14 -22" stroke="#e8e0d0" stroke-width="3"/></g>
      ${[[26, 30], [274, 30]].map(([x, y]) => `<path d="M${x} 150 L${x} ${y + 10}" stroke="${INK}" stroke-width="3"/>${glow(x, y + 4, 14)}<rect x="${x - 5}" y="${y - 2}" width="10" height="12" fill="#ffd060" stroke="${INK}" stroke-width="1.5"/>`).join('')}
      <path d="M204 132 L214 124 L216 134 Z" fill="#c8c0b0" stroke="${INK}" stroke-width="1"/>`;
  },
  'rada-bell'(){
    return `<rect width="300" height="150" fill="#5a3a24" opacity=".3"/>
      <path d="M60 150 L60 70 Q150 4 240 70 L240 150 Z" fill="#8a4a30" stroke="${INK}" stroke-width="2"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M60 ${84 + i * 14} L240 ${84 + i * 14}" stroke="${INK}" stroke-width="1" opacity=".4"/>`).join('')}
      <path d="M100 150 L100 104 Q150 66 200 104 L200 150 Z" fill="#1a0c06"/>${glow(150, 130, 40, '#ff8020', .35)}
      <path d="M118 150 Q128 124 140 140 Q150 112 160 140 Q172 122 182 150 Z" fill="#ff9030" opacity=".85"/>
      <path d="M124 126 Q150 106 176 126 Q178 136 150 138 Q122 136 124 126 Z" fill="#c8823a" stroke="#6a3a10" stroke-width="1.5"/><path d="M136 122 L142 128 M150 118 L154 126 M162 120 L166 128" stroke="#6a3a10" stroke-width="1.5"/>
      <path d="M150 18 L150 30" stroke="${INK}" stroke-width="2"/><path d="M136 56 Q136 30 150 30 Q164 30 164 56 L170 62 L130 62 Z" fill="#c8a040" stroke="#5a4010" stroke-width="1.5"/>
      <path d="M144 34 L146 46" stroke="#fff4c0" stroke-width="2" opacity=".7"/><circle cx="150" cy="65" r="4" fill="#5a4010"/>
      <path d="M124 44 Q118 50 124 56 M176 44 Q182 50 176 56" stroke="${INK}" stroke-width="1.5" fill="none" opacity=".6"/>`;
  },
};
const roadVignette = () => `<path d="M0 150 L0 90 L300 86 L300 150 Z" fill="#a88a5c" opacity=".5"/><path d="M90 150 Q160 110 150 88" stroke="#d8c498" stroke-width="8" fill="none"/>
  <path d="M206 120 L206 70" stroke="${INK}" stroke-width="4"/><path d="M206 76 L236 72 L242 80 L236 86 L206 86 Z" fill="#8a6a40" stroke="${INK}" stroke-width="1.5"/>${pine(40, 120, 60)}${pine(270, 116, 44)}${fog(94, .4)}`;

// The marks of each kind of step
const STEP = {
  arrive:`<path d="M-6 8 L-6 -10" stroke="${INK}" stroke-width="2"/><path d="M-6 -10 L8 -6 L-6 -1 Z" fill="${RED}"/><path d="M-10 8 L2 8" stroke="${INK}" stroke-width="2"/>`,
  win:`<path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="${INK}" stroke-width="2.5"/><path d="M-7 5 L-3 9 M7 5 L3 9" stroke="${INK}" stroke-width="3"/>`,
  rest:`<rect x="-3" y="-2" width="6" height="11" fill="#f0e6c8" stroke="${INK}" stroke-width="1.2"/><path d="M0 -10 Q4 -5 0 -3 Q-4 -5 0 -10 Z" fill="#e0a030"/>`,
};

// Whoever asked it: the colour of the wax and the mark pressed in it
export const SEALS = {
  start:['#2a3a5a', `<path d="M0 -10 L3 0 L0 10 L-3 0 Z M-10 0 L0 -3 L10 0 L0 3 Z" fill="#c8d0e0"/>`],
  folk:['#5a3a20', `<path d="M-7 6 L-8 -6 L-4 -2 L0 -8 L4 -2 L8 -6 L7 6 Q0 10 -7 6 Z" fill="#d8b890"/>`],
  ilse:['#7a2020', `<path d="M0 10 L0 -10 M-6 -6 Q2 -10 4 -2 Q0 -4 0 0" stroke="#e8c8b0" stroke-width="2" fill="none"/>`],
  dorin:['#b8902a', `<rect x="-3" y="-2" width="6" height="11" fill="#fff4d0"/><path d="M0 -10 Q4 -5 0 -3 Q-4 -5 0 -10 Z" fill="#fff4d0"/>`],
  tamas:['#2a5a3a', `<path d="M-5 6 L5 6 L4 -6 L-4 -6 Z" fill="none" stroke="#d0e8c8" stroke-width="2"/><path d="M0 2 Q3 -1 0 -4 Q-3 -1 0 2 Z" fill="#d0e8c8"/>`],
  ness:['#2a4a6a', `<circle r="7" fill="none" stroke="#c8d8f0" stroke-width="1.6"/><circle r="3.5" fill="none" stroke="#c8d8f0" stroke-width="1.6"/>`],
  melas:['#8a5a2a', `<path d="M-2 8 Q-9 0 -4 -8 M2 8 Q9 0 4 -8" stroke="#f0d8a8" stroke-width="2" fill="none"/><path d="M-6 2 L-9 0 M-5 -3 L-8 -5 M6 2 L9 0 M5 -3 L8 -5" stroke="#f0d8a8" stroke-width="1.6"/>`],
  rada:['#9a2a2a', `<path d="M-6 5 Q-6 -8 0 -8 Q6 -8 6 5 L8 7 L-8 7 Z" fill="#f0d0b0"/>`],
};
const sealOf = from => SEALS[from] || SEALS.folk;
function waxSeal(from, x, y, r = 22, seed = 1){
  const [wax, mark] = sealOf(from), R = rng(seed), n = 14;
  const blob = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, rr = r * (1 + (R() - .5) * .18); return `${i ? 'L' : 'M'}${f(Math.cos(a) * rr)} ${f(Math.sin(a) * rr)}`; }).join(' ') + 'Z';
  return `<g transform="translate(${f(x)} ${f(y)})"><path d="${blob}" fill="${wax}" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>
    <circle r="${f(r * .68)}" fill="#000" opacity=".18"/><circle r="${f(r * .68)}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>
    <g transform="scale(${f(r / 22)})">${mark}</g><path d="M${f(-r * .7)} ${f(-r * .5)} Q${f(-r * .3)} ${f(-r * .9)} ${f(r * .2)} ${f(-r * .85)}" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/></g>`;
}
/* A small seal for a quest in a list: whoever asked it, in their wax (with a tick pressed in it once done). */
export function questSealSVG(id, { w = 24, done = false } = {}){
  const d = QUESTS.find(q => q.id === id), from = d?.from || 'folk';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-26 -26 52 52" width="${w}" height="${w}" class="quest-seal">${waxSeal(from, 0, 0, 22, hash(id))}${done ? `<path d="M-9 0 L-3 7 L10 -8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"/>` : ''}</svg>`;
}

/* The scroll: q = { id, s: the step you are on (= the number done), d: done }. 640 x 360. */
export function questScrollSVG(q = {}, { w = 640 } = {}){
  const d = QUESTS.find(x => x.id === q.id), id = String(q.id || ''), P = `qs${hash(id).toString(36)}`;
  const steps = d?.steps || [{ k:'arrive' }], done = !!q.d, at = done ? steps.length : Math.max(0, Math.min(steps.length, q.s | 0));
  const R = rng(hash(id) + 3), from = d?.from || 'folk';
  const edge = (y, s) => { let p = ''; for (let x = 104; x <= 536; x += 12) p += ` L${x} ${f(y + (R() - .5) * 4 * s)}`; return p; };
  const paper = `M104 46${edge(46, 1)} L536 46 L536 314${edge(314, 1).split(' L').reverse().join(' L').replace(/^ ?L?/, ' L')} L104 314 Z`;
  const vig = (VIGNETTES[id] || roadVignette)();
  const n = steps.length, gap = Math.min(110, 300 / Math.max(1, n - 1 || 1)), x0 = 320 - gap * (n - 1) / 2, sy = 262;
  const marks = steps.map((s, i) => { const x = x0 + gap * i, isDone = i < at, cur = i === at && !done;
    return `<g transform="translate(${f(x)} ${sy})" opacity="${isDone || cur ? 1 : .4}"><circle r="17" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/>${STEP[s.k] || STEP.arrive}
      ${isDone ? `<path d="M-14 2 L-5 12 L16 -12" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"/>` : ''}
      ${cur ? `<path d="M0 -22 C16 -24 24 -10 22 4 C20 18 4 24 -8 21 C-20 18 -25 4 -21 -8 C-17 -18 -8 -21 2 -20" stroke="${RED}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : ''}</g>`; }).join('');
  const path = n > 1 ? `<path d="M${f(x0 + 20)} ${sy} L${f(x0 + gap * (n - 1) - 20)} ${sy}" stroke="${INK}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>` : '';
  const stamp = done ? `<g transform="translate(320 160) rotate(-14)" opacity=".8"><rect x="-120" y="-34" width="240" height="68" rx="8" fill="none" stroke="${RED}" stroke-width="6"/>
      <rect x="-110" y="-24" width="220" height="48" rx="4" fill="none" stroke="${RED}" stroke-width="2"/><path d="M-60 0 L-22 24 L52 -26" stroke="${RED}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : '';
  const dowel = x => `<g><rect x="${x - 14}" y="30" width="28" height="300" rx="10" fill="url(#${P}wood)" stroke="#1a0c04" stroke-width="2"/>
    <ellipse cx="${x}" cy="24" rx="12" ry="9" fill="#3a2010" stroke="#1a0c04" stroke-width="2"/><ellipse cx="${x}" cy="336" rx="12" ry="9" fill="#3a2010" stroke="#1a0c04" stroke-width="2"/>
    <circle cx="${x}" cy="16" r="7" fill="${done ? '#e0b850' : '#8a6a3a'}" stroke="#1a0c04" stroke-width="1.5"/><circle cx="${x}" cy="344" r="7" fill="${done ? '#e0b850' : '#8a6a3a'}" stroke="#1a0c04" stroke-width="1.5"/></g>`;
  const stains = Array.from({ length: 5 }, () => `<circle cx="${f(130 + R() * 380)}" cy="${f(70 + R() * 220)}" r="${f(8 + R() * 22)}" fill="#8a6a3a" opacity="${f(.04 + R() * .06)}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="${w}" height="${Math.round(w * 360 / 640)}" class="quest-scroll">
  <defs><radialGradient id="${P}bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="${done ? '#4a3418' : '#2a2018'}"/><stop offset="1" stop-color="#0c0806"/></radialGradient>
    <linearGradient id="${P}pap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${done ? '#f4e2a8' : PAPER}"/><stop offset=".8" stop-color="${done ? '#e2c47a' : '#e0cc9c'}"/><stop offset="1" stop-color="${PAPER2}"/></linearGradient>
    <linearGradient id="${P}wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2010"/><stop offset=".4" stop-color="#7a4a24"/><stop offset="1" stop-color="#2a1408"/></linearGradient>
    <radialGradient id="${P}vig" cx="50%" cy="50%" r="60%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5a3a1a" stop-opacity=".45"/></radialGradient>
    <clipPath id="${P}c"><rect x="170" y="70" width="300" height="150" rx="3"/></clipPath></defs>
  <rect width="640" height="360" fill="url(#${P}bg)"/>${done ? `<ellipse cx="320" cy="180" rx="300" ry="170" fill="#e0b850" opacity=".18"/>` : ''}
  <path d="${paper}" fill="url(#${P}pap)" stroke="#8a6a3a" stroke-width="1.5"/>${stains}
  <path d="M104 46 L118 46 L118 314 L104 314 Z M522 46 L536 46 L536 314 L522 314 Z" fill="#000" opacity=".12"/>
  <g clip-path="url(#${P}c)"><g transform="translate(170 70)"><rect width="300" height="150" fill="#e6d2a2"/>${vig}<rect width="300" height="150" fill="url(#${P}vig)"/></g></g>
  <rect x="170" y="70" width="300" height="150" rx="3" fill="none" stroke="${INK}" stroke-width="2.5"/><rect x="164" y="64" width="312" height="162" rx="5" fill="none" stroke="${INK}" stroke-width="1" opacity=".6"/>
  ${[[164, 64], [476, 64], [164, 226], [476, 226]].map(([x, y]) => `<path d="M${x - 5} ${y} L${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} Z" fill="${INK}"/>`).join('')}
  ${path}${marks}${stamp}
  ${waxSeal(from, 496, 284, 22, hash(id))}<path d="M484 300 L478 332 L488 326 L494 334 L496 302 Z M506 300 L514 330 L504 326 L500 334 L496 302 Z" fill="${sealOf(from)[0]}" opacity=".85"/>
  ${dowel(96)}${dowel(544)}</svg>`;
}
export const QUEST_ART_IDS = Object.keys(VIGNETTES);
