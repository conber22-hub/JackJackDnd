/* THE DM'S WORDS ON THE TV, FRAMED — what sits behind narration read aloud on the table's screen: a dark vellum page
   in a thin gilt frame with curling corners, a bat crest at the head, cobwebs in the upper corners, a pair of
   guttering candles at the foot with wax running down them, and mist drifting along the bottom (the candles
   flicker and the mist moves in a browser). Quiet on purpose, so the words stay the brightest thing on the screen.
   The Gaze tints it: from 6 the gilt goes blood-red. narrFrameSVG({ gaze, seed }). Pure: strings only. 1600 by 900. */
const f = v => Math.round(v * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 11; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
let n = 0;
const corner = (x, y, sx, sy, col) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" fill="none" stroke="${col}" stroke-width="2.4"><path d="M0 70 V0 H70"/><path d="M14 90 V14 H90" stroke-width="1.2" opacity=".7"/><path d="M0 0 Q36 6 40 40 Q44 70 22 66 Q6 62 14 48 Q22 38 30 50"/><circle cx="40" cy="40" r="4" fill="${col}"/></g>`;
const web = (x, y, sx) => `<g transform="translate(${x} ${y}) scale(${sx} 1)" stroke="#c8c4d0" stroke-width="1" fill="none" opacity=".22">${[0, 22, 45, 68, 90].map(a => `<path d="M0 0 L${f(Math.cos(a * Math.PI / 180) * 150)} ${f(Math.sin(a * Math.PI / 180) * 150)}"/>`).join('')}${[40, 75, 110, 140].map(r => `<path d="M${r} 0 ${[22, 45, 68, 90].map(a => `Q${f(Math.cos((a - 11) * Math.PI / 180) * r * .86)} ${f(Math.sin((a - 11) * Math.PI / 180) * r * .86)} ${f(Math.cos(a * Math.PI / 180) * r)} ${f(Math.sin(a * Math.PI / 180) * r)}`).join(' ')}"/>`).join('')}</g>`;
const candle = (x, y, h, P, d) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="34" ry="8" fill="#2a1e14"/><rect x="-14" y="${-h}" width="28" height="${h}" fill="#e2d6bc"/><path d="M-14 ${-h} q4 22 2 40 q-3 6 -4 0 Z M10 ${-h} q4 30 1 58 q-2 5 -4 0 Z" fill="#efe6d0"/>
  <circle cx="0" cy="${-h - 22}" r="90" fill="url(#${P}g)"/><path d="M0 ${-h} v-8" stroke="#1a1210" stroke-width="2"/><path d="M0 ${-h - 6} q-9 -14 0 -34 q9 20 0 34 Z" fill="#ffc35a"><animate attributeName="d" values="M0 ${-h - 6} q-9 -14 0 -34 q9 20 0 34 Z;M0 ${-h - 6} q-11 -12 2 -36 q7 22 -2 36 Z;M0 ${-h - 6} q-9 -14 0 -34 q9 20 0 34 Z" dur="${d}s" repeatCount="indefinite"/></path><path d="M0 ${-h - 8} q-4 -8 0 -16 q4 9 0 16 Z" fill="#fff4d0"/></g>`;

export function narrFrameSVG({ gaze = 1, seed = 1 } = {}, { w = 1600 } = {}){
  const P = `nf${n++}_`, r = rng(seed * 61 + 7), red = gaze >= 6, gilt = red ? '#a8384a' : '#a88a54';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="">
    <defs><radialGradient id="${P}b" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="${red ? '#2a1016' : '#22180f'}"/><stop offset=".7" stop-color="#0e0a08"/><stop offset="1" stop-color="#040304"/></radialGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffb050" stop-opacity=".28"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8b4c8" stop-opacity="0"/><stop offset="1" stop-color="#b8b4c8" stop-opacity=".22"/></linearGradient>
    <filter id="${P}n" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${seed % 97}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 .08 0"/></filter></defs>
    <rect width="1600" height="900" fill="url(#${P}b)"/><rect width="1600" height="900" filter="url(#${P}n)"/>
    <rect x="90" y="70" width="1420" height="760" fill="none" stroke="${gilt}" stroke-width="2" opacity=".8"/><rect x="104" y="84" width="1392" height="732" fill="none" stroke="${gilt}" stroke-width="1" opacity=".45"/>
    ${corner(90, 70, 1, 1, gilt)}${corner(1510, 70, -1, 1, gilt)}${corner(90, 830, 1, -1, gilt)}${corner(1510, 830, -1, -1, gilt)}
    <g transform="translate(800 70)"><path d="M-160 0 H-40 M40 0 H160" stroke="#0e0a08" stroke-width="6"/><path d="M0 -14 C-18 -30 -40 -22 -62 -34 C-56 -20 -66 -8 -80 -4 C-56 -2 -38 6 -16 2 L0 14 L16 2 C38 6 56 -2 80 -4 C66 -8 56 -20 62 -34 C40 -22 18 -30 0 -14 Z" fill="${gilt}"/><circle cx="-5" cy="-6" r="2" fill="${red ? '#ff4050' : '#1a1008'}"/><circle cx="5" cy="-6" r="2" fill="${red ? '#ff4050' : '#1a1008'}"/>
    <path d="M-150 0 Q-100 -12 -60 0 M150 0 Q100 -12 60 0" stroke="${gilt}" stroke-width="1.5" fill="none" opacity=".7"/></g>
    ${web(0, 0, 1)}${web(1600, 0, -1)}
    ${candle(170, 860, 150, P, 1.7)}${candle(1430, 860, 120, P, 2.1)}
    <g><rect x="-200" y="700" width="2000" height="200" fill="url(#${P}m)"><animate attributeName="x" values="-200;-120;-200" dur="14s" repeatCount="indefinite"/></rect>
    ${Array.from({ length:6 }, () => { const x = r() * 1600, y = 760 + r() * 120, rx = 180 + r() * 260; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(18 + r() * 20)}" fill="#c8c4d8" opacity="${f(.05 + r() * .06)}"><animate attributeName="cx" values="${f(x)};${f(x + 60 + r() * 60)};${f(x)}" dur="${f(10 + r() * 10)}s" repeatCount="indefinite"/></ellipse>`; }).join('')}</g></svg>`;
}
