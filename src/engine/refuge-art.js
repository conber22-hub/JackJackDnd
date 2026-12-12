/* THE HIDDEN REFUGES, PAINTED — the four kinds of place people made to hide from the Count (data/hidden-refuges.js),
   each in three states: as the party first sees the spot (nothing to see, or a rumour to go on), found (the hatch
   lifted on its leather loop, the pantry panel up on its pin, the woven root screen pulled back, the moss parted on
   the handholds), and inside (the row of little boots facing the ladder, the blankets hung against the noise, the
   linen tied round each root, the lamp hidden behind a stone). refugeSVG(kind, stage, { w }). Pure: strings only.
   640 by 280. Drawn from the stories' own details, nothing more. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 5; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const REFUGE_ART_KINDS = ['road', 'house', 'roots', 'cave'];
export const REFUGE_STAGES = ['hidden', 'found', 'inside'];
let n = 0;

// ---- the four outsides, with what the finding shows ----
const roadOut = (P, r, found) => `<rect width="640" height="280" fill="#1a1622"/>${Array.from({ length:22 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 90)}" r="${f(.5 + r())}" fill="#e8e4f0" opacity="${f(.3 + r() * .5)}"/>`).join('')}
  <path d="M0 120 Q320 100 640 124 L640 280 L0 280 Z" fill="#1e1a14"/><path d="M160 280 L290 122 L350 122 L520 280 Z" fill="#3a3024"/>
  ${Array.from({ length:40 }, () => { const y = 130 + r() * 150, x = 320 + (r() - .5) * (y - 100) * 1.4; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(.8 + r() * 1.6)}" fill="#5a4a36"/>`; }).join('')}
  <rect x="96" y="150" width="34" height="62" rx="14" fill="#6a6a64" stroke="#2a2a26" stroke-width="3"/><path d="M104 172 H122 M104 182 H118" stroke="#3a3a36" stroke-width="3"/>
  <path d="M470 196 L470 150 Q520 132 584 150 L584 196 Z" fill="#5a4a34" stroke="#2a2014" stroke-width="3"/><circle cx="486" cy="206" r="16" fill="none" stroke="#2a2014" stroke-width="5"/><circle cx="568" cy="206" r="16" fill="none" stroke="#2a2014" stroke-width="5"/>
  ${found ? `<path d="M286 226 L366 226 L378 262 L274 262 Z" fill="#050404"/><path d="M300 262 L304 232 M346 262 L342 232 M302 242 H344 M302 252 H346" stroke="#6a5030" stroke-width="3"/>
    <path d="M274 226 L366 226 L350 176 L286 184 Z" fill="#4a3a28" stroke="#1a140c" stroke-width="3"/><path d="M290 198 L352 192 M286 210 L360 206" stroke="#2a2014" stroke-width="2" opacity=".6"/>
    <path d="M316 188 Q320 170 330 186" fill="none" stroke="#8a5a2a" stroke-width="4"/>`
    : `<path d="M286 226 L366 226 L378 262 L274 262 Z" fill="none" stroke="#4a3c2c" stroke-width="1.5" opacity=".5"/>`}`;
const houseOut = (P, r, found) => `<rect width="640" height="280" fill="#2a1c12"/>${Array.from({ length:12 }, (_, i) => `<rect x="${i * 54}" y="0" width="52" height="210" fill="#3a2616" stroke="#1e120a" stroke-width="2"/>`).join('')}
  <rect y="210" width="640" height="70" fill="#1e140c"/>
  <rect x="200" y="30" width="240" height="180" fill="#2e1e10" stroke="#140c06" stroke-width="5"/>${[70, 120, 170].map(y => `<rect x="200" y="${y}" width="240" height="8" fill="#5a3a20"/>`).join('')}
  ${[0, 1, 2].map(row => Array.from({ length:6 }, (_, i) => { const x = 214 + i * 37 + r() * 6, y = 70 - 26 + row * 50, c = ['#6a8a5a', '#8a4a3a', '#c8a050', '#5a6a8a'][Math.floor(r() * 4)];
    return `<rect x="${f(x)}" y="${f(y)}" width="18" height="26" rx="4" fill="${c}" opacity=".85" stroke="#140c06" stroke-width="1.5"/><rect x="${f(x + 3)}" y="${f(y - 4)}" width="12" height="6" fill="#d8c8a0"/>`; }).join('')).join('')}
  <ellipse cx="530" cy="240" rx="40" ry="10" fill="#000" opacity=".4"/><rect x="494" y="168" width="72" height="72" rx="12" fill="#5a3a1e" stroke="#1a0e06" stroke-width="3"/><path d="M494 190 H566 M494 220 H566" stroke="#2a1a0c" stroke-width="5"/>
  <path d="M60 210 L60 120 Q110 90 160 120 L160 210 Z" fill="#140c08" stroke="#4a3424" stroke-width="7"/><path d="M84 210 Q110 160 136 210 Z" fill="#c8601e" opacity=".7"/>
  ${found ? `<rect x="250" y="178" width="140" height="32" fill="#050404"/><path d="M250 178 L390 178 L384 146 L256 150 Z" fill="#4a3018" stroke="#140c06" stroke-width="3"/><circle cx="320" cy="176" r="3" fill="#a8a8b0"/>
    ${[0, 1, 2].map(i => `<path d="M${270 + i * 40} 200 q14 -8 28 0 t28 0" fill="none" stroke="#a8c8e8" stroke-width="2" opacity="${f(.55 - i * .12)}"/>`).join('')}`
    : `<path d="M250 178 H390" stroke="#140c06" stroke-width="1" opacity=".4"/>`}`;
const rootsOut = (P, r, found) => `<rect width="640" height="280" fill="#0e1410"/>${Array.from({ length:10 }, (_, i) => { const x = i * 70 + r() * 30; return `<path d="M${f(x)} 0 L${f(x + 10)} 0 L${f(x + 14)} 180 L${f(x - 4)} 180 Z" fill="#0a0e0a"/>`; }).join('')}
  <rect y="180" width="640" height="100" fill="#141a10"/>${Array.from({ length:30 }, () => `<path d="M${f(r() * 640)} ${f(200 + r() * 80)} l4 -8 l4 8" fill="none" stroke="#2a3a1e" stroke-width="2"/>`).join('')}
  <path d="M260 0 L380 0 L376 150 Q420 190 480 214 L460 220 Q400 204 360 190 L350 224 L330 226 L320 192 Q290 210 220 226 L200 218 Q260 196 270 150 Z" fill="#2a2016" stroke="#140e08" stroke-width="3"/>
  ${[0, 1, 2, 3, 4].map(i => `<path d="M${276 + i * 20} 10 Q${272 + i * 22} 80 ${280 + i * 20} 140" fill="none" stroke="#1a140c" stroke-width="2" opacity=".7"/>`).join('')}
  ${found ? `<ellipse cx="320" cy="214" rx="38" ry="16" fill="#050404"/><path d="M286 208 Q300 168 352 172 Q372 186 360 206" fill="none" stroke="#5a4428" stroke-width="12"/><path d="M286 208 Q300 168 352 172 Q372 186 360 206" fill="none" stroke="#3a2a18" stroke-width="12" stroke-dasharray="5 4"/>`
    : `<path d="M290 214 Q306 196 324 204 Q340 194 356 212" fill="none" stroke="#3a2c1c" stroke-width="7"/><circle cx="324" cy="204" r="3" fill="#c8b890" opacity=".5"/>`}`;
const caveOut = (P, r, found) => `<rect width="640" height="280" fill="#141418"/><path d="M0 40 Q120 10 240 30 Q360 0 480 24 Q580 8 640 30 L640 280 L0 280 Z" fill="#2a2a2e"/>
  ${Array.from({ length:18 }, () => { const x = r() * 640, y = 50 + r() * 160; return `<path d="M${f(x)} ${f(y)} l${f(20 + r() * 40)} ${f(r() * 20 - 10)}" stroke="#1a1a1e" stroke-width="2"/>`; }).join('')}
  <rect y="230" width="640" height="50" fill="#1e1e22"/>${[60, 520, 580].map(x => `<ellipse cx="${x}" cy="236" rx="${22 + x % 7}" ry="12" fill="#3a3a3e" stroke="#1a1a1e" stroke-width="2"/>`).join('')}
  ${found ? `<path d="M290 60 L276 236 L364 236 L350 60 Z" fill="#050406"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${306 + (i % 2) * 18}" y="${92 + i * 30}" width="12" height="5" rx="2" fill="#3a3a3e"/>`).join('')}
    <path d="M290 60 Q250 120 236 236 L262 236 Q272 140 296 66 Z" fill="#3a5a2a"/><path d="M350 60 Q392 120 404 236 L378 236 Q368 140 344 66 Z" fill="#3a5a2a"/>
    ${[0, 1, 2].map(i => `<path d="M${314 + i * 6} ${120 + i * 40} q10 -10 20 0" fill="none" stroke="#c8b8a0" stroke-width="2" opacity=".35"/>`).join('')}`
    : `<path d="M280 56 Q320 46 360 56 Q370 150 372 236 L268 236 Q270 150 280 56 Z" fill="#3a5a2a"/>${Array.from({ length:14 }, (_, i) => `<path d="M${272 + i * 7} 60 Q${270 + i * 7 + (r() - .5) * 8} 150 ${272 + i * 7} 236" stroke="#2a4420" stroke-width="2" fill="none"/>`).join('')}`}`;

// ---- the four insides, each with the one detail the story gives ----
const roadIn = (P, r) => `<rect width="640" height="280" fill="#2a2016"/>${Array.from({ length:8 }, (_, i) => `<path d="M0 ${i * 30 + 10} Q320 ${i * 30} 640 ${i * 30 + 12}" stroke="#221a10" stroke-width="3" fill="none"/>`).join('')}
  <rect y="222" width="640" height="58" fill="#1a140c"/><path d="M290 0 L350 0 L350 18 L290 18 Z" fill="#e8d8a0" opacity=".5"/><path d="M300 0 L292 222 M340 0 L348 222" stroke="#6a5030" stroke-width="6"/>
  ${Array.from({ length:7 }, (_, i) => `<path d="M${f(295 - i * .3)} ${30 + i * 28} H${f(345 + i * .3)}" stroke="#6a5030" stroke-width="5"/>`).join('')}
  <path d="M300 0 L230 222 L410 222 L340 0 Z" fill="#e8d8a0" opacity=".07"/>
  ${Array.from({ length:7 }, (_, i) => { const x = 40 + i * 30, c = ['#5a3a20', '#3a2a1a', '#6a4a2a', '#4a2a1a'][i % 4], sm = 8 + (i % 3) * 2;
    return `<path d="M${x} 220 L${x} ${208 - sm} L${x + 8} ${208 - sm} L${x + 8} 214 L${x + 16} 214 Q${x + 18} 220 ${x + 16} 222 Z" fill="${c}" stroke="#0c0806" stroke-width="1.5" transform="rotate(${-8 + i * 2} ${x + 8} 220)"/>`; }).join('')}
  <rect x="470" y="140" width="150" height="26" fill="#4a3420" stroke="#1a120a" stroke-width="3"/><rect x="474" y="132" width="140" height="10" rx="4" fill="#8a7a5a"/><rect x="470" y="190" width="150" height="26" fill="#4a3420" stroke="#1a120a" stroke-width="3"/><rect x="474" y="182" width="140" height="10" rx="4" fill="#7a6a4a"/>`;
const houseIn = (P, r) => `<rect width="640" height="280" fill="#241a12"/><rect y="220" width="640" height="60" fill="#1a120c"/><path d="M0 24 H640" stroke="#3a2a1a" stroke-width="8"/>
  ${[0, 1, 2, 3].map(i => `<path d="M${30 + i * 160} 24 Q${40 + i * 160} 120 ${30 + i * 160} 220 L${150 + i * 160} 220 Q${140 + i * 160} 120 ${150 + i * 160} 24 Z" fill="${['#5a3a3a', '#3a4a5a', '#5a5030', '#3a4a3a'][i]}" opacity=".9"/>
    ${[0, 1, 2, 3].map(k => `<path d="M${50 + i * 160 + k * 26} 30 Q${54 + i * 160 + k * 26} 120 ${50 + i * 160 + k * 26} 216" stroke="#000" stroke-width="2" opacity=".2" fill="none"/>`).join('')}`).join('')}
  ${[0, 1, 2, 3].map(i => `<circle cx="${30 + i * 160}" cy="24" r="5" fill="#8a7a5a"/>`).join('')}
  ${Array.from({ length:5 }, (_, i) => `<ellipse cx="${80 + i * 118}" cy="${238 + (i % 2) * 10}" rx="40" ry="9" fill="${['#6a4a3a', '#4a4a5a', '#5a5a3a', '#6a3a3a', '#3a4a4a'][i]}" stroke="#0c0806" stroke-width="1.5"/>`).join('')}
  <rect x="314" y="196" width="12" height="20" rx="3" fill="#ffc860" stroke="#2a1a0e" stroke-width="1.5"/><circle cx="320" cy="206" r="60" fill="url(#${P}g)"/>
  <path d="M0 60 H640" stroke="#1a120a" stroke-width="2" stroke-dasharray="2 12" opacity=".6"/>`;
const rootsIn = (P, r) => `<rect width="640" height="280" fill="#1e160e"/><rect y="226" width="640" height="54" fill="#140e08"/>
  ${Array.from({ length:9 }, (_, i) => { const x = 30 + i * 72 + r() * 20, d = 70 + r() * 90; return `<path d="M${f(x - 14)} 0 Q${f(x - 4)} ${f(d * .6)} ${f(x)} ${f(d)} Q${f(x + 4)} ${f(d * .6)} ${f(x + 14)} 0 Z" fill="#3a2a1a" stroke="#140c06" stroke-width="2"/>
    <rect x="${f(x - 7)}" y="${f(d * .55)}" width="14" height="7" fill="#e8e4d8" stroke="#a8a090" stroke-width="1"/><path d="M${f(x + 6)} ${f(d * .55 + 6)} l6 10 M${f(x + 4)} ${f(d * .55 + 7)} l1 12" stroke="#e8e4d8" stroke-width="2"/>`; }).join('')}
  <ellipse cx="320" cy="236" rx="90" ry="14" fill="#2a1e12"/><rect x="290" y="210" width="60" height="18" fill="#3a2a18" stroke="#140c06" stroke-width="2"/><rect x="314" y="196" width="10" height="16" rx="2" fill="#ffc860"/><circle cx="319" cy="204" r="70" fill="url(#${P}g)"/>`;
const caveIn = (P, r) => `<rect width="640" height="280" fill="#16161a"/><path d="M0 0 H640 V60 Q560 90 480 60 Q400 100 320 70 Q240 96 160 64 Q80 90 0 60 Z" fill="#0e0e12"/>
  <rect y="226" width="640" height="54" fill="#1e1e22"/><ellipse cx="520" cy="246" rx="80" ry="14" fill="#1a2a3a"/><path d="M460 244 Q520 236 580 246" stroke="#5a7a9a" stroke-width="2" fill="none" opacity=".5"/>
  <path d="M640 236 Q610 232 596 240" stroke="#0e0e12" stroke-width="8" fill="none"/><path d="M596 240 Q590 244 586 244" stroke="#1a2a3a" stroke-width="6" fill="none" opacity=".4"/><path d="M604 228 Q614 220 626 226 Q632 236 620 242 Q606 244 604 228 Z" fill="#4a4a4e" stroke="#141418" stroke-width="2"/>
  <rect x="50" y="170" width="140" height="18" fill="#3a2e22" stroke="#141010" stroke-width="2"/><rect x="54" y="162" width="130" height="10" rx="4" fill="#5a5048"/><rect x="50" y="210" width="140" height="18" fill="#3a2e22" stroke="#141010" stroke-width="2"/><rect x="54" y="202" width="130" height="10" rx="4" fill="#4a4840"/>
  <circle cx="300" cy="210" r="90" fill="url(#${P}g)"/><rect x="292" y="204" width="14" height="20" rx="3" fill="#ffc860" stroke="#2a1a0e" stroke-width="1.5"/><path d="M299 198 Q302 192 299 186" stroke="#c8c0b0" stroke-width="1.5" fill="none" opacity=".5"/>
  <path d="M316 228 Q312 196 330 186 Q352 182 356 228 Z" fill="#3a3a3e" stroke="#141418" stroke-width="2"/>`;

const OUT = { road:roadOut, house:houseOut, roots:rootsOut, cave:caveOut }, IN = { road:roadIn, house:houseIn, roots:rootsIn, cave:caveIn };
const LABEL = { hidden:'', found:'Found', inside:'' };
export function refugeSVG(kind = 'road', stage = 'hidden', { w = 640, seed = 7 } = {}){
  const k = OUT[kind] ? kind : 'road', st = REFUGE_STAGES.includes(stage) ? stage : 'hidden', P = `rf${n++}_`, r = rng(seed);
  const body = st === 'inside' ? IN[k](P, r) : OUT[k](P, r, st === 'found');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="A hidden refuge (${k}): ${st}">
    <defs><radialGradient id="${P}g"><stop offset="0" stop-color="#ffb050" stop-opacity=".4"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient><radialGradient id="${P}v" cx=".5" cy=".55" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${st === 'hidden' ? .8 : .6}"/></radialGradient></defs>
    ${body}<rect width="640" height="280" fill="url(#${P}v)"/>${LABEL[st] ? `<text x="620" y="28" text-anchor="end" font-family="Georgia,serif" font-size="15" font-style="italic" fill="#e8d090">${LABEL[st]}</text>` : ''}
    <rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
