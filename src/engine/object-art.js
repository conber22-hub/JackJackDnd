/* HANDS ON THINGS, PAINTED — what the party does to the dungeon's things gets a picture on its card, by the act, what
   the thing is made of, and how it went: the lid of a sarcophagus or coffin heaved aside (a glow from within) or barely
   shifted; a lock picked (the shackle springs, a glint) or a pick snapped; a hasp forced with a bar (splinters) or the
   bar bent; a crate shoved along with its scrape marks, or boots slipping; a shelf toppled with its books flying, or
   rocking back; a thing smashed (wood to splinters, stone to shards, iron in sparks, glass to glitter, cloth torn) or
   only cracked, or the blow glancing off; a bookcase swung aside on its hinge with cold breath from the dark behind.
   Torchlit, in a stone room. Pure: strings only. 640 by 260. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const INK = '#0c0806';
export const MATS = {
  wood:['#7a5030', '#4a2e18', '#c8925a'], stone:['#8a847a', '#545048', '#c8c0b0'], iron:['#6a6e78', '#3a3e46', '#c8d0dc'],
  glass:['#7ab0b8', '#3a6a74', '#e0f8ff'], cloth:['#7a3040', '#4a1a26', '#c87080'],
};
const glow = (x, y, r, c = '#ffb040', o = .35) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${o}"/>`;
function room(r){
  const bricks = [];
  for (let y = 0; y < 190; y += 26) for (let x = (y / 26 % 2) * -30; x < 640; x += 60) bricks.push(`<rect x="${f(x + 2)}" y="${y + 2}" width="56" height="22" rx="2" fill="#2a2420" opacity="${f(.5 + r() * .5)}"/>`);
  return `<rect width="640" height="260" fill="#14100e"/>${bricks.join('')}<path d="M0 190 L640 190 L640 260 L0 260 Z" fill="#221c18"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 90 + r() * 30} ${f(200 + r() * 50)} l${f(30 + r() * 40)} ${f(r() * 6 - 3)}" stroke="#16120e" stroke-width="2"/>`).join('')}
    <g transform="translate(60 70)"><path d="M-6 0 L6 0 L4 30 L-4 30 Z" fill="#3a2a18"/><path d="M0 -26 Q12 -10 0 0 Q-12 -10 0 -26 Z" fill="#ff9030"/><path d="M0 -16 Q5 -8 0 -2 Q-5 -8 0 -16 Z" fill="#ffe080"/></g>
    ${glow(60, 60, 120, '#ff9030', .12)}${glow(60, 60, 50, '#ffb040', .15)}`;
}
const splinters = (x, y, n, c, r, spread = 90) => Array.from({ length: n }, () => { const a = r() * Math.PI * 2, d = 20 + r() * spread, l = 6 + r() * 16, b = r() * Math.PI;
  return `<path d="M${f(x + Math.cos(a) * d)} ${f(y + Math.sin(a) * d * .6)} l${f(Math.cos(b) * l)} ${f(Math.sin(b) * l)}" stroke="${c}" stroke-width="${f(2 + r() * 3)}" stroke-linecap="round"/>`; }).join('');
const shards = (x, y, n, c, r, spread = 90) => Array.from({ length: n }, () => { const a = r() * Math.PI * 2, d = 20 + r() * spread, s = 4 + r() * 10, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .6;
  return `<path d="M${f(px)} ${f(py - s)} L${f(px + s * .8)} ${f(py + s * .4)} L${f(px - s * .6)} ${f(py + s * .5)} Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`; }).join('');
const sparks = (x, y, n, r, c = '#ffd060') => Array.from({ length: n }, () => { const a = r() * Math.PI * 2, d = 10 + r() * 60; return `<path d="M${f(x + Math.cos(a) * d * .3)} ${f(y + Math.sin(a) * d * .3)} L${f(x + Math.cos(a) * d)} ${f(y + Math.sin(a) * d)}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`; }).join('') + glow(x, y, 30, c, .35);
const crack = (x, y, r) => `<path d="M${x} ${y} l${f(10 + r() * 8)} ${f(14 + r() * 8)} l${f(-6 - r() * 6)} ${f(12 + r() * 6)} l${f(8 + r() * 6)} ${f(12 + r() * 8)} M${x + 10} ${y + 14} l${f(16 + r() * 8)} ${f(4 + r() * 6)}" stroke="${INK}" stroke-width="2.5" fill="none"/>`;
const motion = (x, y, dir = 1) => [0, 1, 2].map(i => `<path d="M${f(x - dir * (20 + i * 18))} ${y + i * 16} l${f(-dir * (26 - i * 4))} 0" stroke="#c8b8a0" stroke-width="3" stroke-linecap="round" opacity="${f(.6 - i * .15)}"/>`).join('');
// The things themselves, about (x, y) at their foot
const crate = (x, y, M, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><rect x="-60" y="-110" width="120" height="110" fill="${M[0]}" stroke="${INK}" stroke-width="3"/>
  <path d="M-60 -110 L60 0 M60 -110 L-60 0" stroke="${M[1]}" stroke-width="10"/><rect x="-60" y="-110" width="120" height="110" fill="none" stroke="${M[1]}" stroke-width="10"/><rect x="-60" y="-110" width="120" height="110" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
const shelf = (x, y, M, r) => `<g transform="translate(${f(x)} ${f(y)})"><rect x="-56" y="-170" width="112" height="170" fill="${M[1]}" stroke="${INK}" stroke-width="3"/>
  ${[0, 1, 2, 3].map(j => `<path d="M-56 ${-130 + j * 40} L56 ${-130 + j * 40}" stroke="${M[0]}" stroke-width="6"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${-50 + i * 14}" y="${-162 + j * 40 + (i % 3) * 2}" width="${f(10 + r() * 3)}" height="${30 - (i % 3) * 2}" fill="${['#6a2a2a', '#2a4a3a', '#5a4a2a', '#3a2a4a'][(i + j) % 4]}" stroke="${INK}" stroke-width="1"/>`).join('')}`).join('')}</g>`;
const SCENES = {
  lid(M, ok, r){
    const off = ok ? 70 : 8, rot = ok ? 9 : 1;
    return `<g transform="translate(320 220)"><path d="M-150 0 L-140 -70 L140 -70 L150 0 Z" fill="${M[0]}" stroke="${INK}" stroke-width="3"/>
      ${[-100, -40, 20, 80].map(x => `<path d="M${x} -62 L${x} -8" stroke="${M[1]}" stroke-width="3"/>`).join('')}
      ${ok ? `${glow(0, -76, 110, '#80ff90', .14)}<path d="M-134 -72 L134 -72 L120 -80 L-120 -80 Z" fill="#0a0806"/>${glow(0, -78, 50, '#c0ffb0', .25)}` : ''}
      <g transform="translate(${off} ${ok ? -10 : 0}) rotate(${rot})"><path d="M-156 -70 L156 -70 L140 -100 L-140 -100 Z" fill="${M[0]}" stroke="${INK}" stroke-width="3"/><path d="M-140 -100 L140 -100 L120 -112 L-120 -112 Z" fill="${M[2]}" stroke="${INK}" stroke-width="2.5"/>
        <path d="M-30 -106 L30 -106 M0 -112 L0 -100" stroke="${M[1]}" stroke-width="4"/></g>
      ${ok ? Array.from({ length: 14 }, () => `<circle cx="${f(140 + r() * 70)}" cy="${f(-60 + r() * 60)}" r="${f(1 + r() * 2)}" fill="${M[2]}" opacity=".7"/>`).join('') : `<path d="M150 -96 q10 -4 14 4 M156 -80 q12 0 12 8" stroke="#c8b8a0" stroke-width="2" fill="none" opacity=".6"/>`}</g>`;
  },
  pick(M, ok){
    return `<g transform="translate(320 156) scale(.8)"><rect x="-110" y="-100" width="220" height="200" rx="14" fill="${M[0]}" stroke="${INK}" stroke-width="4"/>
      ${[-80, 80].map(x => `<circle cx="${x}" cy="-70" r="8" fill="${M[2]}" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="70" r="8" fill="${M[2]}" stroke="${INK}" stroke-width="2"/>`).join('')}
      <path d="M-12 -40 Q-12 -58 0 -58 Q12 -58 12 -40 L12 -22 L6 20 L-6 20 L-12 -22 Z" fill="#0a0604"/>
      <path d="M-90 30 L-10 -12" stroke="#b8c0c8" stroke-width="5" stroke-linecap="round"/><path d="M-96 34 L-82 26" stroke="#3a2a18" stroke-width="10" stroke-linecap="round"/>
      ${ok ? `<path d="M90 30 L8 -16" stroke="#b8c0c8" stroke-width="4" stroke-linecap="round"/><path d="M96 34 L82 26" stroke="#3a2a18" stroke-width="10" stroke-linecap="round"/>${glow(0, -30, 30, '#ffe8a0', .4)}<path d="M0 -60 L4 -46 L18 -42 L4 -38 L0 -24 L-4 -38 L-18 -42 L-4 -46 Z" fill="#fff4d0"/>
        <path d="M-60 -100 Q-60 -170 0 -170 Q60 -170 60 -120" stroke="${M[2]}" stroke-width="14" fill="none"/>`
      : `<path d="M90 30 L40 2" stroke="#b8c0c8" stroke-width="4" stroke-linecap="round"/><path d="M96 34 L82 26" stroke="#3a2a18" stroke-width="10" stroke-linecap="round"/><path d="M26 -10 L32 -2 M30 -14 L38 -8" stroke="#b8c0c8" stroke-width="3"/>
        <path d="M-60 -100 Q-60 -150 0 -150 Q60 -150 60 -100" stroke="${M[2]}" stroke-width="14" fill="none"/>`}</g>`;
  },
  force(M, ok, r){
    return `<g transform="translate(300 220)"><rect x="-150" y="-140" width="300" height="140" fill="${MATS.wood[0]}" stroke="${INK}" stroke-width="3"/>
      ${[-100, -50, 0, 50, 100].map(x => `<path d="M${x} -138 L${x} -2" stroke="${MATS.wood[1]}" stroke-width="2"/>`).join('')}
      <rect x="-24" y="-110" width="48" height="56" fill="${M[0] === MATS.wood[0] ? MATS.iron[0] : M[0]}" stroke="${INK}" stroke-width="3"/>
      ${ok ? `<g transform="rotate(-24 0 -70)"><rect x="-6" y="-140" width="12" height="70" fill="#5a5a60" stroke="${INK}" stroke-width="2"/></g>${splinters(0, -80, 18, MATS.wood[2], r, 70)}
        <path d="M-20 -60 L-34 -30 L-14 -40 L-26 -6" stroke="${INK}" stroke-width="3" fill="none"/>` : `<path d="M10 -80 Q60 -110 120 -120" stroke="#5a5a60" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M10 -80 Q40 -96 60 -102" stroke="#8a8a90" stroke-width="3" fill="none"/>`}
      ${ok ? '' : `<path d="M110 -126 L150 -150" stroke="#5a5a60" stroke-width="12" stroke-linecap="round"/>`}</g>`;
  },
  push(M, ok){
    return ok ? `${crate(380, 220, M)}${motion(320, 140)}${[0, 1].map(i => `<path d="M220 ${232 + i * 10} L320 ${232 + i * 10}" stroke="#4a3e34" stroke-width="3" stroke-dasharray="14 6"/>`).join('')}`
      : `${crate(340, 220, M)}${[0, 1, 2].map(i => `<path d="M${200 + i * 8} ${238 + i * 4} q-14 -6 -24 2" stroke="#c8b8a0" stroke-width="2.5" fill="none" opacity=".6"/>`).join('')}<path d="M270 150 l-20 -10 M270 160 l-24 0" stroke="#c8b8a0" stroke-width="2" opacity=".4"/>`;
  },
  topple(M, ok, r){
    return ok ? `<g transform="rotate(32 380 230)">${shelf(380, 230, M, r)}</g>${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${f(400 + r() * 150)} ${f(150 + r() * 80)}) rotate(${f(r() * 360)})"><rect x="-6" y="-12" width="12" height="24" fill="${['#6a2a2a', '#2a4a3a', '#5a4a2a'][i % 3]}" stroke="${INK}" stroke-width="1"/></g>`).join('')}
        ${Array.from({ length: 6 }, () => `<circle cx="${f(430 + r() * 160)}" cy="${f(230 + r() * 20)}" r="${f(6 + r() * 14)}" fill="#8a8070" opacity=".25"/>`).join('')}`
      : `<g transform="rotate(5 320 230)">${shelf(320, 230, M, r)}</g><path d="M246 70 Q236 90 246 110 M394 70 Q404 90 394 110" stroke="#c8b8a0" stroke-width="2.5" fill="none" opacity=".5"/>`;
  },
  smash(M, ok, r, m, hit){
    const thing = m === 'stone' ? `<path d="M-40 0 Q-60 -60 -30 -110 L30 -110 Q60 -60 40 0 Z" fill="${M[0]}" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-110" rx="30" ry="8" fill="${M[1]}" stroke="${INK}" stroke-width="2"/>`
      : m === 'glass' ? `<path d="M-30 0 L-30 -80 Q-30 -110 0 -116 Q30 -110 30 -80 L30 0 Z" fill="${M[0]}" opacity=".7" stroke="${INK}" stroke-width="3"/><path d="M-18 -90 L-18 -20" stroke="#fff" stroke-width="4" opacity=".5"/>`
      : m === 'cloth' ? `<path d="M-70 0 L-60 -130 L60 -130 L70 0 Z" fill="${M[0]}" stroke="${INK}" stroke-width="3"/><path d="M-30 -130 Q-26 -60 -36 0 M20 -130 Q26 -60 18 0" stroke="${M[1]}" stroke-width="3" fill="none"/>`
      : m === 'iron' ? `<rect x="-60" y="-120" width="120" height="120" fill="none" stroke="${M[0]}" stroke-width="6"/>${[-30, 0, 30].map(x => `<path d="M${x} -120 L${x} 0" stroke="${M[0]}" stroke-width="6"/>`).join('')}<rect x="-60" y="-120" width="120" height="120" fill="none" stroke="${INK}" stroke-width="2"/>`
      : `<rect x="-60" y="-110" width="120" height="110" fill="${M[0]}" stroke="${INK}" stroke-width="3"/><path d="M-60 -110 L60 0 M60 -110 L-60 0" stroke="${M[1]}" stroke-width="10"/>`;
    const bits = m === 'stone' ? shards(0, -50, 22, M[0], r, 140) : m === 'glass' ? shards(0, -50, 28, M[2], r, 150) + sparks(0, -60, 6, r, '#e0f8ff')
      : m === 'iron' ? sparks(0, -60, 18, r) + splinters(0, -40, 8, M[0], r, 110) : m === 'cloth' ? splinters(0, -40, 14, M[0], r, 120) : splinters(0, -50, 26, M[2], r, 140);
    return `<g transform="translate(320 220)">${ok ? `<g clip-path="url(#obk)">${thing}</g>${bits}<path d="M-80 0 L80 0" stroke="${M[1]}" stroke-width="6" opacity=".6"/>${glow(0, -50, 60, '#fff0c0', .15)}`
      : `${thing}${hit ? crack(-14, -96, r) : sparks(52, -70, 7, r, '#fff0c0')}`}</g>`;
  },
  swing(M, ok, r){
    return `<g transform="translate(320 230)"><rect x="-70" y="-180" width="140" height="180" fill="#020102"/>${glow(0, -90, 60, '#6080a0', .18)}
      ${[0, 1, 2].map(i => `<path d="M-10 ${-120 + i * 30} q30 -10 50 4 q24 12 50 -2" stroke="#b8c8d8" stroke-width="2" fill="none" opacity="${f(.45 - i * .1)}"/>`).join('')}
      <g transform="translate(70 0) skewY(-14) scale(.55 1)">${shelf(-56, 0, M, r)}</g><path d="M70 -180 L70 0" stroke="${INK}" stroke-width="4"/>
      ${[-150, -30].map(y => `<rect x="64" y="${y}" width="12" height="18" fill="#5a5a60" stroke="${INK}" stroke-width="1.5"/>`).join('')}</g>`;
  },
};
export const OBJECT_ACTS = Object.keys(SCENES);
/* act: lid | pick | force | push | topple | smash | swing; m: what it's made of; ok: it worked; hit: (smash) struck but
   not broken. */
export function objectActSVG({ a, m = 'wood', ok = true, hit = false, seed = 1 } = {}, { w = 640 } = {}){
  const draw = SCENES[a]; if (!draw) return '';
  const mat = MATS[m] ? m : 'wood', r = rng(seed * 31 + a.length), back = room(rng(seed + 7));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" width="${w}" height="${Math.round(w * 260 / 640)}" class="object-art">
    <defs><clipPath id="obk"><path d="M-100 4 L-100 -34 L-66 -24 L-40 -50 L-12 -30 L10 -58 L34 -32 L62 -46 L100 -28 L100 4 Z"/></clipPath><radialGradient id="obv" cx="50%" cy="55%" r="70%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${back}${draw(MATS[mat], !!ok, r, mat, !!hit)}<rect width="640" height="260" fill="url(#obv)"/></svg>`;
}
