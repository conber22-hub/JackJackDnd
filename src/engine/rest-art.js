/* THE NIGHT'S REST, PAINTED — where the party sleeps (game/rest.js REST_PLACES) as a small scene: their holding's
   hall, a room at an inn, a barn loft, a camp under the trees, the wagon at the roadside, a corner of a dungeon.
   The heroes are in it: a bedroll for each one asleep, in their own colour, and a standing figure for each one
   keeping watch by the light. restSceneSVG({ kind, sleep, watch, comfort }). Pure: strings only. 640 by 300. */
const f = n => Math.round(n * 10) / 10;
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const rng = seed => { let s = (seed >>> 0) || 3; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const REST_KINDS = ['holding', 'inn', 'village', 'camp', 'road', 'dungeon'];
const COLS = ['#6a2a2a', '#2a4a6a', '#3a5a2a', '#5a3a6a', '#6a5a2a', '#2a5a5a', '#6a3a1a', '#4a4a5a'];

// where the light is (fire, hearth, lantern, candle) and the floor line, for each place
const SET = {
  holding:{ floor:220, light:[470, 180], bg:(P) => `<rect width="640" height="300" fill="#1a1412"/>${Array.from({ length:6 }, (_, j) => Array.from({ length:12 }, (_, i) => `<rect x="${i * 56 - (j % 2) * 28}" y="${j * 38}" width="54" height="36" fill="#2a221e" stroke="#140e0c" stroke-width="2"/>`).join('')).join('')}
    <path d="M420 220 L420 110 Q470 70 520 110 L520 220 Z" fill="#0c0806" stroke="#4a3a2a" stroke-width="8"/><path d="M440 220 Q470 150 500 220 Z" fill="#ff8a30"/><path d="M452 220 Q470 176 488 220 Z" fill="#ffd070"/>
    <rect x="80" y="60" width="60" height="90" fill="#6a1a1a"/><path d="M80 150 L110 170 L140 150 Z" fill="#6a1a1a"/><circle cx="110" cy="100" r="14" fill="#c8a050"/>` },
  inn:{ floor:226, light:[540, 120], bg:(P) => `<rect width="640" height="300" fill="#2a1a10"/>${Array.from({ length:16 }, (_, i) => `<rect x="${i * 40}" y="0" width="38" height="230" fill="#3a2414" stroke="#1e1208" stroke-width="2"/>`).join('')}
    <rect x="250" y="40" width="90" height="70" fill="#14182a" stroke="#1e1208" stroke-width="8"/><path d="M295 40 L295 110 M250 75 L340 75" stroke="#1e1208" stroke-width="5"/><circle cx="318" cy="58" r="8" fill="#e8e0c8"/>
    <rect x="534" y="104" width="14" height="22" rx="3" fill="#ffc860" stroke="#2a1a0e" stroke-width="2"/><path d="M541 80 L541 104" stroke="#2a1a0e" stroke-width="2"/>` },
  village:{ floor:228, light:[120, 190], bg:(P) => `<rect width="640" height="300" fill="#1e1610"/><path d="M0 60 L320 0 L640 60 L640 300 L0 300 Z" fill="#2a1e14"/>
    ${Array.from({ length:10 }, (_, i) => `<path d="M${i * 70} 60 L${i * 70 + 30} 300" stroke="#1a120c" stroke-width="6"/>`).join('')}<path d="M0 60 L320 0 L640 60" fill="none" stroke="#3a2a1a" stroke-width="10"/>
    <path d="M380 228 Q430 150 500 160 Q570 150 620 228 Z" fill="#a8883a"/><path d="M400 228 Q450 175 510 180 Q560 178 600 228" fill="none" stroke="#c8a850" stroke-width="2"/>
    <rect x="112" y="178" width="16" height="22" rx="3" fill="#ffc860" stroke="#2a1a0e" stroke-width="2"/>` },
  camp:{ floor:224, light:[330, 210], bg:(P, r) => `<rect width="640" height="300" fill="#0c0e1a"/>${Array.from({ length:30 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 110)}" r="${f(.6 + r())}" fill="#e8e4f0" opacity="${f(.3 + r() * .6)}"/>`).join('')}
    ${Array.from({ length:12 }, (_, i) => { const x = i * 58 + r() * 20, h = 110 + r() * 60; return `<path d="M${f(x)} ${f(200 - h)} L${f(x + 30)} 200 L${f(x - 30)} 200 Z" fill="#0a120e"/>`; }).join('')}
    <rect y="196" width="640" height="104" fill="#141a12"/><path d="M80 224 L130 150 L180 224 Z" fill="#5a4a32" stroke="#2a2014" stroke-width="3"/><path d="M130 150 L130 224" stroke="#2a2014" stroke-width="2"/>
    <path d="M470 224 L515 160 L560 224 Z" fill="#4a5a3a" stroke="#1e2414" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${306 + i * 10}" y="${218 - (i % 2) * 2}" width="22" height="6" rx="2" fill="#3a2a1a" transform="rotate(${i * 30 - 60} ${317 + i * 10} 221)"/>`).join('')}
    <path d="M316 216 Q330 170 344 216 Z" fill="#ff8a30"/><path d="M322 216 Q330 188 338 216 Z" fill="#ffd070"/>` },
  road:{ floor:230, light:[250, 212], bg:(P, r) => `<rect width="640" height="300" fill="#0e0c18"/>${Array.from({ length:25 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 100)}" r="${f(.6 + r())}" fill="#e8e4f0" opacity="${f(.3 + r() * .5)}"/>`).join('')}
    <path d="M0 170 Q320 150 640 175 L640 300 L0 300 Z" fill="#1a1612"/><path d="M200 300 L300 172 L360 172 L520 300 Z" fill="#2a241c"/>
    <path d="M400 210 L400 130 Q470 100 560 130 L560 210 Z" fill="#6a5a44" stroke="#2a2014" stroke-width="4"/><path d="M400 130 Q470 100 560 130" fill="none" stroke="#8a7a5a" stroke-width="3"/>
    <circle cx="420" cy="222" r="22" fill="none" stroke="#2a2014" stroke-width="6"/><circle cx="540" cy="222" r="22" fill="none" stroke="#2a2014" stroke-width="6"/><path d="M420 200 L420 244 M398 222 L442 222 M540 200 L540 244 M518 222 L562 222" stroke="#2a2014" stroke-width="3"/>
    <path d="M238 218 Q250 182 262 218 Z" fill="#ff8a30"/><path d="M243 218 Q250 196 257 218 Z" fill="#ffd070"/>` },
  dungeon:{ floor:226, light:[170, 196], bg:(P) => `<rect width="640" height="300" fill="#100e10"/>${Array.from({ length:7 }, (_, j) => Array.from({ length:11 }, (_, i) => `<rect x="${i * 64 - (j % 2) * 32}" y="${j * 34}" width="62" height="32" fill="#1e1a1e" stroke="#0a080a" stroke-width="2"/>`).join('')).join('')}
    <rect x="470" y="90" width="100" height="136" fill="#2a1e14" stroke="#0a080a" stroke-width="6"/>${[0, 1, 2, 3].map(i => `<rect x="${488 + i * 20}" y="110" width="6" height="40" fill="#0a080a"/>`).join('')}
    <rect x="164" y="198" width="12" height="26" fill="#e8dcc0"/><ellipse cx="170" cy="190" rx="4" ry="8" fill="#ffd070"/>` },
};

// a hero asleep: a bedroll in their colour, a pillow, a tuft of hair
const bedroll = (x, y, c, r) => `<ellipse cx="${f(x)}" cy="${f(y + 8)}" rx="44" ry="7" fill="#000" opacity=".35"/>
  <path d="M${f(x - 40)} ${f(y + 6)} Q${f(x - 42)} ${f(y - 10)} ${f(x - 14)} ${f(y - 12)} Q${f(x + 10)} ${f(y - 18)} ${f(x + 30)} ${f(y - 8)} Q${f(x + 42)} ${f(y - 2)} ${f(x + 40)} ${f(y + 6)} Z" fill="${c}" stroke="#0c0806" stroke-width="2"/>
  <path d="M${f(x - 16)} ${f(y - 12)} Q${f(x)} ${f(y - 4)} ${f(x + 14)} ${f(y - 14)}" fill="none" stroke="#000" stroke-width="1.5" opacity=".3"/>
  <ellipse cx="${f(x + 36)}" cy="${f(y - 4)}" rx="12" ry="7" fill="#d8ccb0"/><circle cx="${f(x + 30)}" cy="${f(y - 10)}" r="7" fill="${['#3a2a1e', '#8a6a3a', '#c8a868', '#1a1414', '#6a3a1e'][Math.floor(r() * 5)]}"/>
  <text x="${f(x + 46)}" y="${f(y - 18)}" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#c8c0d8" opacity=".7">z</text>`;
// a hero on watch: standing in the light, a spear or a lantern
const watcher = (x, y, c, k) => `<ellipse cx="${f(x)}" cy="${f(y + 2)}" rx="16" ry="4" fill="#000" opacity=".4"/>
  <path d="M${f(x - 12)} ${f(y)} L${f(x - 9)} ${f(y - 44)} Q${f(x)} ${f(y - 54)} ${f(x + 9)} ${f(y - 44)} L${f(x + 12)} ${f(y)} Z" fill="${c}" stroke="#0c0806" stroke-width="2"/>
  <circle cx="${f(x)}" cy="${f(y - 58)}" r="9" fill="#d8a888" stroke="#0c0806" stroke-width="2"/><path d="M${f(x - 10)} ${f(y - 60)} Q${f(x)} ${f(y - 74)} ${f(x + 10)} ${f(y - 60)} Z" fill="#2a1e1a"/>
  ${k % 2 ? `<path d="M${f(x + 16)} ${f(y + 2)} L${f(x + 16)} ${f(y - 84)}" stroke="#4a3a2a" stroke-width="3"/><path d="M${f(x + 12)} ${f(y - 84)} L${f(x + 16)} ${f(y - 96)} L${f(x + 20)} ${f(y - 84)} Z" fill="#a8a8b0"/>`
    : `<path d="M${f(x + 10)} ${f(y - 34)} L${f(x + 18)} ${f(y - 30)}" stroke="#2a1e1a" stroke-width="3"/><rect x="${f(x + 14)}" y="${f(y - 30)}" width="9" height="12" rx="2" fill="#ffc860" stroke="#2a1a0e" stroke-width="1.5"/><circle cx="${f(x + 18)}" cy="${f(y - 24)}" r="16" fill="#ffd070" opacity=".2"/>`}`;

// a hero on a short rest: sitting by the light, knees up; one binds a wound, one smokes a pipe, one hones a blade
const sitter = (x, y, c, k, r) => { const hair = ['#3a2a1e', '#8a6a3a', '#c8a868', '#1a1414', '#6a3a1e'][Math.floor(r() * 5)], face = x < 320 ? 1 : -1;
  const job = k % 3 === 0 ? `<path d="M${f(x + face * 4)} ${f(y - 22)} q${f(face * 10)} -4 ${f(face * 16)} 2" stroke="#e8e0c8" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M${f(x + face * 18)} ${f(y - 20)} q${f(face * 6)} 6 ${f(face * 2)} 12" stroke="#e8e0c8" stroke-width="3" fill="none"/>`
    : k % 3 === 1 ? `<path d="M${f(x + face * 6)} ${f(y - 46)} l${f(face * 12)} 2" stroke="#4a3020" stroke-width="3"/><circle cx="${f(x + face * 19)}" cy="${f(y - 46)}" r="3" fill="#ff8a30"/>${[0, 1, 2].map(i => `<path d="M${f(x + face * 19)} ${f(y - 52 - i * 12)} q${f(6 - i * 2)} -5 0 -10" stroke="#c8c0d8" stroke-width="2" fill="none" opacity="${f(.5 - i * .14)}"/>`).join('')}`
    : `<path d="M${f(x - face * 2)} ${f(y - 14)} L${f(x + face * 34)} ${f(y - 30)}" stroke="#c8ccd8" stroke-width="3"/><rect x="${f(x + face * 8 - 6)}" y="${f(y - 26)}" width="12" height="5" rx="1" fill="#6a6a70" transform="rotate(${-face * 24} ${f(x + face * 8)} ${f(y - 24)})"/>`;
  return `<ellipse cx="${f(x)}" cy="${f(y + 2)}" rx="24" ry="5" fill="#000" opacity=".4"/>
  <path d="M${f(x - 16)} ${f(y)} Q${f(x - 14)} ${f(y - 34)} ${f(x)} ${f(y - 36)} Q${f(x + 14)} ${f(y - 34)} ${f(x + 16)} ${f(y)} Z" fill="${c}" stroke="#0c0806" stroke-width="2"/>
  <path d="M${f(x - 4)} ${f(y - 4)} L${f(x + face * 20)} ${f(y - 16)} L${f(x + face * 24)} ${f(y)}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M${f(x - 4)} ${f(y - 4)} L${f(x + face * 20)} ${f(y - 16)} L${f(x + face * 24)} ${f(y)}" fill="none" stroke="#0c0806" stroke-width="1.5" opacity=".5"/>
  <circle cx="${f(x + face * 2)}" cy="${f(y - 44)}" r="9" fill="#d8a888" stroke="#0c0806" stroke-width="2"/><path d="M${f(x + face * 2 - 10)} ${f(y - 46)} Q${f(x + face * 2)} ${f(y - 60)} ${f(x + face * 2 + 10)} ${f(y - 46)} Z" fill="${hair}"/>${job}`; };

let n = 0;
/* mode: 'night' (game/rest.js: some asleep, some on watch), 'long' (the plain long rest: everyone asleep, no warning
   about the watch, since this rest doesn't count one), 'short' (an hour by the light: everyone sits, nobody sleeps). */
export const REST_MODES = ['night', 'long', 'short'];
export function restSceneSVG({ kind = 'camp', sleep = 0, watch = 0, comfort = '', colours = [], seed = 1, mode = 'night' } = {}, { w = 640 } = {}){
  if (mode === 'short') return shortRestSVG({ kind, sit:(sleep | 0) + (watch | 0), colours, seed }, { w });
  const k = SET[kind] ? kind : 'camp', S = SET[k], P = `rs${n++}_`, r = rng(seed);
  const ns = Math.max(0, Math.min(8, sleep | 0)), nw = Math.max(0, Math.min(6, watch | 0)), [lx, ly] = S.light;
  const beds = Array.from({ length:ns }, (_, i) => { const row = i % 2, col = Math.floor(i / 2), x = 70 + col * 128 + row * 56 + (k === 'camp' && col >= 2 ? 40 : 0), y = S.floor + 22 + row * 34;
    return bedroll(Math.min(590, x), Math.min(292, y), colours[i] || COLS[i % COLS.length], r); }).join('');
  const watchers = Array.from({ length:nw }, (_, i) => watcher(lx + (i % 2 ? 1 : -1) * (44 + Math.floor(i / 2) * 36), S.floor + 6, colours[ns + i] || COLS[(ns + i) % COLS.length], i)).join('');
  const warm = comfort === 'fine' ? .5 : comfort === 'poor' ? .2 : .35;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="${w}" height="${Math.round(w * 300 / 640)}" role="img" aria-label="${esc(`The night: ${ns} asleep, ${nw} on watch`)}">
    <defs><radialGradient id="${P}l"><stop offset="0" stop-color="#ffb050" stop-opacity="${warm}"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${S.bg(P, r)}<circle cx="${lx}" cy="${ly}" r="230" fill="url(#${P}l)"/>${beds}${watchers}
    <rect width="640" height="300" fill="url(#${P}v)"/>${nw === 0 && ns && mode !== 'long' ? `<text x="620" y="28" text-anchor="end" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#c87a6a">No one keeps watch</text>` : ''}
    <rect x="3" y="3" width="634" height="294" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}

// The short rest: an hour by the light, everyone sitting in a ring around it (up to eight), bandages, a pipe, a whetstone.
function shortRestSVG({ kind, sit, colours, seed }, { w }){
  const k = SET[kind] ? kind : 'camp', S = SET[k], P = `rs${n++}_`, r = rng(seed), [lx] = S.light, ns = Math.max(0, Math.min(8, sit | 0));
  const xs = Array.from({ length:24 }, (_, i) => lx + (i % 2 ? 1 : -1) * (56 + Math.floor(i / 2) * 58)).filter(x => x >= 40 && x <= 600).slice(0, ns);   // a ring round the light, kept inside the frame
  const ring = xs.map((x, i) => ({ x, i })).sort((a, b) => Math.abs(b.x - lx) - Math.abs(a.x - lx)).map(({ x, i }) => sitter(x, S.floor + 10 + (Math.abs(x - lx) < 120 ? 6 : 0), colours[i] || COLS[i % COLS.length], i, r)).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="${w}" height="${Math.round(w * 300 / 640)}" role="img" aria-label="${esc(`A short rest: ${ns} by the light`)}">
    <defs><radialGradient id="${P}l"><stop offset="0" stop-color="#ffb050" stop-opacity=".45"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${S.bg(P, r)}<circle cx="${lx}" cy="${S.light[1]}" r="230" fill="url(#${P}l)"/>${ring}
    <rect width="640" height="300" fill="url(#${P}v)"/><text x="620" y="28" text-anchor="end" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#d8c8a0" opacity=".85">An hour</text>
    <rect x="3" y="3" width="634" height="294" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
