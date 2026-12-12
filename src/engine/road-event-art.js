/* WHAT THE ROAD SHOWS, PAINTED — the valley's road events with no creature in them (data/barovia-map.js
   ROAD_EVENTS), each on the same road running off into the mist and drawn from its own words: the body turning on
   its rope, the painted wagon sunk in the mud with the stew on its step, the shrine's fresh candles, one small shoe
   toe-forward, the raven on the milestone, wolf tracks round and round, names cut where the miles were, turnips and
   a hat in a tree, the grey-green log, the letter sealed in red, the fresh grave, the fork that was not there, the
   castle's last window, the empty black carriage, the humming well, streams running uphill to the lake, the Vistana's
   single card. (Events with a creature show its own plate.) roadEventSVG(label, { w }). Pure: strings only.
   640 by 280. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 13; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
let n = 0;

// the road itself: sky, hills, the trees, the road to a vanishing point in the mist
const backdrop = (P, r, { fork = false, trees = true } = {}) => `<rect width="640" height="280" fill="url(#${P}s)"/>${Array.from({ length:16 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 70)}" r="${f(.5 + r())}" fill="#e8e4f0" opacity="${f(.2 + r() * .5)}"/>`).join('')}
  <path d="M0 150 L90 120 L180 140 L270 112 L360 136 L460 112 L550 138 L640 118 L640 200 L0 200 Z" fill="#1a1820"/>
  ${trees ? Array.from({ length:14 }, (_, i) => { const x = i * 46 + r() * 20; if (x > 270 && x < 370) return ''; const h = 50 + r() * 50; return `<path d="M${f(x)} ${f(186 - h)} L${f(x + 16)} 186 L${f(x - 16)} 186 Z" fill="#0c110d"/>`; }).join('') : ''}
  <rect y="182" width="640" height="98" fill="#17150f"/>
  ${fork ? `<path d="M190 280 L292 214 L348 214 L450 280 Z" fill="#2e281e"/><path d="M292 214 L322 214 L210 172 L184 172 Z M318 214 L348 214 L456 172 L430 172 Z" fill="#2a241a"/>` : `<path d="M180 280 L304 184 L336 184 L460 280 Z" fill="#2e281e"/>`}
  <rect y="150" width="640" height="70" fill="url(#${P}f)"/>`;
const glow = (P, x, y, r0 = 60) => `<circle cx="${x}" cy="${y}" r="${r0}" fill="url(#${P}g)"/>`;
const deadTree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L-4 -120 M-3 -80 L-40 -110 M-2 -100 L30 -130 M-3 -60 L36 -76 M-30 -104 L-44 -96" stroke="#1e1812" stroke-width="7" stroke-linecap="round" fill="none"/></g>`;
const milestone = (x, y, s = 1, carved = false) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-58" width="32" height="58" rx="14" fill="#6a6a62" stroke="#24241e" stroke-width="2"/>${carved
  ? Array.from({ length:4 }, (_, i) => `<path d="M-10 ${-44 + i * 10} l3 -5 l3 5 l3 -5 l3 5 l3 -5" stroke="#1a1a16" stroke-width="1.6" fill="none"/>`).join('') + '<path d="M-12 -50 L12 -46" stroke="#8a8a80" stroke-width="2" opacity=".6"/>'
  : '<path d="M-8 -40 H8 M-8 -30 H4" stroke="#3a3a34" stroke-width="3"/>'}</g>`;
const wagon = (x, y, c = '#6a3a3a', tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})"><rect x="-70" y="-60" width="140" height="48" fill="${c}" stroke="#14100c" stroke-width="3"/><path d="M-70 -60 Q0 -100 70 -60" fill="#8a5a2a" stroke="#14100c" stroke-width="3"/>${[-50, -20, 10, 40].map(k => `<circle cx="${k}" cy="-36" r="5" fill="#c8a040"/>`).join('')}<circle cx="-44" cy="-6" r="18" fill="none" stroke="#1e1610" stroke-width="5"/><circle cx="44" cy="-6" r="18" fill="none" stroke="#1e1610" stroke-width="5"/></g>`;

const DRAW = {
  'The hanged man':(P, r) => `${backdrop(P, r)}${deadTree(470, 200, 1.2)}<path d="M478 64 V120" stroke="#8a7a5a" stroke-width="2"/><g transform="rotate(6 478 120)"><circle cx="478" cy="128" r="9" fill="#9a8a7a"/><path d="M466 138 L490 138 L486 186 L470 186 Z" fill="#3a3a44"/><path d="M472 186 L470 214 M484 186 L488 214" stroke="#2a2a30" stroke-width="5"/><rect x="480" y="150" width="7" height="9" fill="#e8dcc0"/></g>`,
  'An abandoned wagon':(P, r) => `${backdrop(P, r)}${wagon(430, 240, '#5a2a4a', -6)}<ellipse cx="430" cy="244" rx="110" ry="14" fill="#1a140c"/><rect x="346" y="214" width="20" height="8" fill="#5a4030"/><path d="M350 214 Q356 196 362 214 Z" fill="#2a2a2a"/><path d="M354 204 q4 -8 0 -14 M360 204 q4 -8 0 -14" stroke="#c8c8d8" stroke-width="1.5" fill="none" opacity=".5"/>`,
  'A wayside shrine':(P, r) => `${backdrop(P, r)}<rect x="160" y="150" width="70" height="80" fill="#5a5048" stroke="#1e1a16" stroke-width="3"/><path d="M150 152 L195 118 L240 152 Z" fill="#3a3028"/><circle cx="195" cy="176" r="14" fill="#c8a040"/>${Array.from({ length:8 }, (_, i) => `<path d="M195 176 l${f(Math.cos(i * .785) * 22)} ${f(Math.sin(i * .785) * 22)}" stroke="#c8a040" stroke-width="2"/>`).join('')}
    ${[170, 186, 204, 220].map((x, i) => `<rect x="${x}" y="${208 - (i % 2) * 6}" width="6" height="${16 + (i % 2) * 6}" fill="#e8dcc0"/><ellipse cx="${x + 3}" cy="${204 - (i % 2) * 6}" rx="2.5" ry="5" fill="#ffd070"/>`).join('')}${glow(P, 195, 206, 60)}`,
  'A child\'s shoe':(P, r) => `${backdrop(P, r)}<g transform="translate(320 246) scale(1.7) translate(-320 -246)"><ellipse cx="320" cy="246" rx="24" ry="5" fill="#000" opacity=".4"/><path d="M302 244 Q300 230 312 228 L322 228 L326 236 Q342 236 344 244 Z" fill="#6a3a24" stroke="#1a0e08" stroke-width="2"/><path d="M312 230 L320 236 M314 228 L324 234" stroke="#c8b890" stroke-width="1.5"/>
    </g>`,
  'The raven':(P, r) => `${backdrop(P, r)}${milestone(400, 232, 1.2)}<g transform="translate(400 162)"><path d="M-14 0 Q-4 -16 10 -10 L22 -14 L14 -6 Q12 6 -2 6 Z" fill="#0a0a0e"/><path d="M-14 0 L-28 6 L-14 4 Z" fill="#0a0a0e"/><path d="M0 6 V14 M6 6 V14" stroke="#2a2a2a" stroke-width="2"/><circle cx="12" cy="-10" r="1.6" fill="#c8c8d8"/></g>
    ${[0, 1, 2, 3].map(i => `<path d="M${330 - i * 6} ${220 - i * 9} l4 -3 l4 3" stroke="#0a0a0e" stroke-width="2" fill="none" opacity="${f(.6 - i * .12)}"/>`).join('')}`,
  'Tracks in a ring':(P, r) => `${backdrop(P, r)}${Array.from({ length:28 }, (_, i) => { const a = Math.PI * 2 * i / 28, x = 320 + Math.cos(a) * 110, y = 236 + Math.sin(a) * 24;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a * 57.3 + 90)})"><ellipse cx="0" cy="2" rx="3" ry="3.6" fill="#0c0a06"/>${[-3, -1, 1, 3].map(k => `<circle cx="${k * 1.4}" cy="-3" r="1.1" fill="#0c0a06"/>`).join('')}</g>`; }).join('')}`,
  'A milestone scratched out':(P, r) => `${backdrop(P, r)}${milestone(260, 244, 1.8, true)}${Array.from({ length:6 }, () => `<circle cx="${f(226 + r() * 70)}" cy="${f(248 + r() * 6)}" r="1.4" fill="#8a8a80"/>`).join('')}`,
  'A spilled cart':(P, r) => `${backdrop(P, r)}<g transform="translate(410 230) rotate(-80)"><rect x="-40" y="-30" width="80" height="44" fill="#5a4a34" stroke="#14100c" stroke-width="3"/></g><circle cx="460" cy="190" r="20" fill="none" stroke="#1e1610" stroke-width="5"/>
    ${Array.from({ length:16 }, () => { const x = 300 + r() * 160, y = 236 + r() * 30; return `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#d8c8d8" stroke="#5a3a5a" stroke-width="1.5"/><path d="M${f(x)} ${f(y - 6)} l-2 -6 M${f(x)} ${f(y - 6)} l3 -5" stroke="#4a7a3a" stroke-width="1.5"/>`; }).join('')}
    ${deadTree(560, 200, .9)}<path d="M520 104 Q534 96 548 104 L546 110 L522 110 Z" fill="#6a5a3a" stroke="#1a140c" stroke-width="2"/><ellipse cx="534" cy="110" rx="20" ry="4" fill="#5a4a2a"/>`,
  'Grey-green on a log':(P, r) => `${backdrop(P, r)}<path d="M130 240 L330 222 Q346 224 344 238 L136 256 Q124 252 130 240 Z" fill="#3a2a1a" stroke="#14100a" stroke-width="3"/><ellipse cx="338" cy="230" rx="8" ry="10" fill="#5a4030"/>
    ${Array.from({ length:26 }, () => `<circle cx="${f(140 + r() * 190)}" cy="${f(232 + r() * 14)}" r="${f(3 + r() * 6)}" fill="#7a9a6a" opacity="${f(.5 + r() * .4)}"/>`).join('')}<circle cx="240" cy="238" r="80" fill="url(#${P}b)"/>`,
  'A letter on a tree':(P, r) => `${backdrop(P, r)}<path d="M400 280 L410 60 L450 60 L462 280 Z" fill="#2a2016" stroke="#0e0a06" stroke-width="3"/>${Array.from({ length:5 }, (_, i) => `<path d="M${416 + i * 8} 70 Q${414 + i * 8} 170 ${418 + i * 8} 270" stroke="#1a140c" stroke-width="2" fill="none"/>`).join('')}
    <rect x="404" y="140" width="54" height="38" fill="#e8dcc0" stroke="#5a4a30" stroke-width="2" transform="rotate(-4 431 159)"/><path d="M406 142 L431 160 L456 140" stroke="#a89870" stroke-width="1.5" fill="none"/><circle cx="431" cy="164" r="8" fill="#a81a1a" stroke="#5a0a0a" stroke-width="2"/><circle cx="431" cy="136" r="2.4" fill="#5a5a5a"/>`,
  'A fresh grave':(P, r) => `${backdrop(P, r)}<path d="M150 252 Q210 220 280 252 Z" fill="#3a2a18"/>${Array.from({ length:10 }, () => `<circle cx="${f(170 + r() * 90)}" cy="${f(238 + r() * 12)}" r="${f(2 + r() * 3)}" fill="#4a3620"/>`).join('')}
    <path d="M214 236 V180 M200 196 H228" stroke="#5a4630" stroke-width="7"/><path d="M196 246 q8 -4 16 0 M232 244 q8 -4 16 0" stroke="#5a4428" stroke-width="2" fill="none"/><path d="M204 232 q6 -6 12 0" stroke="#6a5030" stroke-width="2" fill="none" opacity=".7"/>`,
  'The road forks':(P, r) => `${backdrop(P, r, { fork:true })}${milestone(320, 210, .7)}`,
  'The castle lights up':(P, r) => `${backdrop(P, r, { trees:false })}<path d="M400 140 L420 90 L432 90 L436 60 L444 60 L448 90 L470 90 L480 70 L488 70 L494 90 L510 90 L520 140 Z" fill="#0c0a12"/><path d="M438 60 L440 40 L442 60 Z" fill="#0c0a12"/>
    ${[[426, 106], [456, 106], [496, 104], [470, 122]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="5" fill="#2a2420"/>`).join('')}<rect x="438.5" y="70" width="3.5" height="6" fill="#ff3a2a"/><circle cx="440" cy="73" r="14" fill="#ff3a2a" opacity=".3"/>`,
  'The black carriage':(P, r) => `${backdrop(P, r)}<g transform="translate(330 240)"><rect x="-60" y="-80" width="120" height="66" rx="8" fill="#0e0c10" stroke="#3a3440" stroke-width="2"/><path d="M-50 -82 Q0 -100 50 -82" fill="#0e0c10"/><rect x="-14" y="-74" width="28" height="56" fill="#050406"/><path d="M14 -74 L40 -66 L40 -22 L14 -18 Z" fill="#141018" stroke="#3a3440" stroke-width="2"/>
    <circle cx="-40" cy="-6" r="18" fill="none" stroke="#1a1620" stroke-width="5"/><circle cx="40" cy="-6" r="18" fill="none" stroke="#1a1620" stroke-width="5"/><rect x="54" y="-70" width="8" height="12" fill="#ffc860" opacity=".7"/></g>
    ${[120, 170].map(x => `<g transform="translate(${x} 232)"><path d="M-30 -20 Q-10 -36 20 -30 L30 -46 L36 -40 L30 -22 Q20 -6 -20 -8 Z" fill="#08070a"/><path d="M-20 -8 V14 M-8 -8 V14 M14 -10 V14 M24 -12 V12" stroke="#08070a" stroke-width="5"/><circle cx="30" cy="-40" r="1.6" fill="#c83a2a"/></g>`).join('')}`,
  'The wells are humming':(P, r) => `${backdrop(P, r)}<g transform="translate(240 236)"><ellipse cx="0" cy="0" rx="42" ry="12" fill="#3a3a36" stroke="#141410" stroke-width="3"/><rect x="-42" y="-30" width="84" height="30" fill="#5a5a52" stroke="#141410" stroke-width="3"/><path d="M-36 -30 V-90 M36 -30 V-90 M-44 -90 H44" stroke="#3a2a1a" stroke-width="6"/><path d="M0 -90 V-50" stroke="#6a6a6a" stroke-width="2"/><path d="M-10 -50 L10 -50 L8 -36 L-8 -36 Z" fill="#5a4030"/></g>
    ${Array.from({ length:4 }, (_, i) => `<ellipse cx="240" cy="200" rx="${70 + i * 34}" ry="${22 + i * 10}" fill="none" stroke="#c8c0e0" stroke-width="1.5" opacity="${f(.4 - i * .08)}"/>`).join('')}`,
  'The river runs to the lake':(P, r) => `${backdrop(P, r)}<path d="M0 230 Q160 246 300 214 Q420 190 640 166" stroke="#1e3a48" stroke-width="20" fill="none"/>${Array.from({ length:8 }, (_, i) => { const x = 60 + i * 72, y = 236 - i * 9; return `<path d="M${x} ${y} l14 -4 l-4 8" stroke="#8ac0d8" stroke-width="2" fill="none" opacity=".6"/>`; }).join('')}
    ${Array.from({ length:5 }, () => { const x = 120 + r() * 300, y = 252 + r() * 16; return `<path d="M${f(x)} ${f(y)} q8 -5 16 0 q-8 5 -16 0 Z M${f(x + 16)} ${f(y)} l5 -4 v8 z" fill="#a8b8c0"/>`; }).join('')}`,
  'A Vistana on the road':(P, r) => `${backdrop(P, r)}<g transform="translate(400 240)"><path d="M-14 0 L-12 -50 Q0 -60 12 -50 L14 0 Z" fill="#7a2a4a" stroke="#14100c" stroke-width="2"/><path d="M-18 0 Q0 -14 18 0" fill="#c8a040"/><circle cx="0" cy="-62" r="9" fill="#b88868"/><path d="M-12 -64 Q0 -80 12 -64 Q6 -58 -8 -60 Z" fill="#a81a2a"/>
    <path d="M10 -40 L30 -48" stroke="#7a2a4a" stroke-width="6" stroke-linecap="round"/><rect x="28" y="-62" width="16" height="24" rx="2" fill="#e8dcc0" stroke="#5a4a30" stroke-width="1.5" transform="rotate(10 36 -50)"/><path d="M34 -56 l2 6 l-4 0 l2 6" stroke="#a81a2a" stroke-width="1.5" fill="none"/></g>
    <path d="M340 236 Q352 226 364 236 Z" fill="#c8a060" stroke="#5a4020" stroke-width="1.5"/>${glow(P, 400, 200, 60)}`,
};
export const ROAD_EVENT_ART = Object.keys(DRAW);

export function roadEventSVG(label, { w = 640 } = {}){
  const draw = DRAW[label]; if (!draw) return '';
  const P = `re${n++}_`, r = rng(hash(label));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="On the road: ${String(label).replace(/[&<>"]/g, '')}">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14121c"/><stop offset="1" stop-color="#2a2430"/></linearGradient>
    <linearGradient id="${P}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8b8c8" stop-opacity="0"/><stop offset=".55" stop-color="#b8b8c8" stop-opacity=".22"/><stop offset="1" stop-color="#b8b8c8" stop-opacity="0"/></linearGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffb050" stop-opacity=".4"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}b"><stop offset="0" stop-color="#9ac88a" stop-opacity=".3"/><stop offset="1" stop-color="#9ac88a" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${draw(P, r)}<rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
