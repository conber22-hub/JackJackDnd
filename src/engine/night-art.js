/* THE VALLEY BY NIGHT, PAINTED — a scene for each kind of night card the DM draws on the Story tab (data/campaign.js
   NIGHT): the road, a dinner, a rumour, a stain, an omen. Shown above the drawn line on the Story tab and over the
   card when the DM shows the table. Each is varied by a seed (the moon, the stars, the trees), so two roads differ.
   Pure: strings only. 640 by 320. */
const f = n => Math.round(n * 10) / 10;
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const rng = seed => { let s = (seed >>> 0) || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const hashText = t => { let h = 2166136261; for (const c of String(t || '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

const stars = (r, k = 40, maxY = 140) => Array.from({ length:k }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * maxY)}" r="${f(.5 + r() * 1.1)}" fill="#e8e4f0" opacity="${f(.3 + r() * .6)}"/>`).join('');
const deadTree = (x, y, h, r, col = '#0a080c') => {
  let s = `<path d="M${x} ${y} L${f(x - 3)} ${f(y - h)} L${f(x + 3)} ${f(y - h)} Z" fill="${col}" stroke="${col}" stroke-width="${f(h / 14)}"/>`;
  for (let i = 0; i < 5; i++){ const yy = y - h * (.35 + r() * .55), s1 = r() < .5 ? -1 : 1, L = h * (.18 + r() * .25);
    s += `<path d="M${x} ${f(yy)} Q${f(x + s1 * L * .5)} ${f(yy - L * .4)} ${f(x + s1 * L)} ${f(yy - L * .7)}" fill="none" stroke="${col}" stroke-width="${f(Math.max(1, h / 40))}" stroke-linecap="round"/>`; }
  return s;
};

const SCENE = {
  road:(P, r) => { const mx = 120 + r() * 400;
    return `<rect width="640" height="320" fill="url(#${P}sky)"/>${stars(r)}<circle cx="${f(mx)}" cy="62" r="26" fill="#e8e0c8"/><circle cx="${f(mx)}" cy="62" r="70" fill="url(#${P}moon)"/>
    <path d="M0 190 Q160 170 320 182 Q480 194 640 176 L640 320 L0 320 Z" fill="#141018"/>
    <path d="M300 186 L340 186 L470 320 L170 320 Z" fill="#3a3028"/><path d="M318 186 L322 186 L330 320 L310 320 Z" fill="#4a4034" opacity=".5"/>
    ${Array.from({ length:6 }, (_, i) => deadTree(f(40 + i * 46 + r() * 20), f(196 + i * 4), 70 + r() * 70, r)).join('')}
    ${Array.from({ length:6 }, (_, i) => deadTree(f(600 - i * 46 - r() * 20), f(196 + i * 4), 70 + r() * 70, r)).join('')}
    ${[[120, 214], [146, 216], [520, 210], [494, 212]].filter(() => r() < .8).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#e8c040"/><circle cx="${x + 8}" cy="${y}" r="2" fill="#e8c040"/>`).join('')}
    <rect x="452" y="200" width="5" height="90" fill="#1a1410"/><path d="M454 204 L476 204" stroke="#1a1410" stroke-width="4"/><rect x="468" y="206" width="14" height="18" rx="2" fill="#ffc860" stroke="#2a2018" stroke-width="2"/><circle cx="475" cy="215" r="34" fill="url(#${P}lamp)"/>
    <rect y="230" width="640" height="90" fill="url(#${P}mist)"/>${Array.from({ length:5 }, () => `<ellipse cx="${f(r() * 640)}" cy="${f(240 + r() * 50)}" rx="${f(120 + r() * 120)}" ry="12" fill="#c8c4d0" opacity=".12"/>`).join('')}`; },
  dinner:(P, r) => `<rect width="640" height="320" fill="#120a0c"/>
    <path d="M250 20 L390 20 L390 150 L250 150 Z" fill="#1e1018"/>${[0, 1, 2].map(i => `<path d="M${262 + i * 40} 140 L${262 + i * 40} 50 Q${280 + i * 40} 26 ${298 + i * 40} 50 L${298 + i * 40} 140 Z" fill="${['#5a1424', '#24306a', '#5a1424'][i]}" opacity=".85" stroke="#0c0608" stroke-width="3"/>`).join('')}
    <path d="M286 150 L286 84 Q320 50 354 84 L354 150 Z" fill="#2a0c14" stroke="#c8a050" stroke-width="3"/><rect x="292" y="150" width="56" height="16" fill="#1a080c"/>
    <path d="M80 320 L220 170 L420 170 L560 320 Z" fill="url(#${P}cloth)"/><path d="M220 170 L420 170" stroke="#e8dcc0" stroke-width="2" opacity=".4"/>
    ${[[250, 196], [390, 196], [210, 250], [430, 250]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 26}" width="6" height="26" fill="#e8dcc0"/><ellipse cx="${x}" cy="${y - 32}" rx="3.5" ry="7" fill="#ffd070"/><circle cx="${x}" cy="${y - 32}" r="32" fill="url(#${P}lamp)"/>`).join('')}
    <ellipse cx="320" cy="262" rx="64" ry="10" fill="#8a8a90"/><path d="M262 260 Q262 196 320 192 Q378 196 378 260 Z" fill="url(#${P}silver)"/><circle cx="320" cy="188" r="6" fill="#c8c8d0"/>
    <path d="M284 230 Q300 214 312 210" fill="none" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/>
    <path d="M454 276 L464 246 Q470 236 476 246 L486 276 Z" fill="#c8d0d8" opacity=".5"/><path d="M459 262 L481 262 L486 276 L454 276 Z" fill="#6a0a1a"/><rect x="468" y="276" width="4" height="14" fill="#c8d0d8" opacity=".6"/>`,
  rumor:(P, r) => `<rect width="640" height="320" fill="#140c08"/>
    <g stroke="#0a0604" stroke-width="3">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${30 + i * 30} L640 ${30 + i * 30}" opacity=".5"/>`).join('')}</g>
    <path d="M470 80 L600 80 L600 230 L470 230 Z" fill="#1e140c" stroke="#3a2a1a" stroke-width="6"/><path d="M490 230 Q535 140 580 230 Z" fill="#ff8a30"/><path d="M505 230 Q535 170 565 230 Z" fill="#ffd070"/><circle cx="535" cy="200" r="120" fill="url(#${P}fire)"/>
    <rect x="80" y="216" width="340" height="14" fill="#4a2e1a"/><rect x="100" y="230" width="10" height="90" fill="#2a1a0e"/><rect x="390" y="230" width="10" height="90" fill="#2a1a0e"/>
    <path d="M110 216 L120 150 Q130 116 160 112 Q186 116 196 150 L206 216 Z" fill="#0c0806" stroke="#5a3418" stroke-width="2"/><path d="M134 132 Q160 96 188 132 Q184 152 160 150 Q138 152 134 132 Z" fill="#0c0806" stroke="#5a3418" stroke-width="2"/>
    <path d="M294 216 L304 150 Q314 116 340 112 Q370 116 380 150 L390 216 Z" fill="#0c0806" stroke="#8a4a1a" stroke-width="2.5"/><path d="M316 132 Q342 96 370 132 Q366 152 342 150 Q318 152 316 132 Z" fill="#0c0806" stroke="#8a4a1a" stroke-width="2.5"/>
    <path d="M196 160 L240 186 M294 162 L262 188" stroke="#0c0806" stroke-width="12" stroke-linecap="round"/>
    <rect x="244" y="196" width="8" height="20" fill="#e8dcc0"/><ellipse cx="248" cy="190" rx="3" ry="6" fill="#ffd070"/><circle cx="248" cy="192" r="40" fill="url(#${P}lamp)"/>
    ${[[150, 200], [350, 200]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" rx="2" fill="#6a4a2a"/><rect x="${x + 16}" y="${y + 4}" width="5" height="8" rx="2" fill="none" stroke="#6a4a2a" stroke-width="2"/>`).join('')}
    <path d="M206 140 q8 -6 16 0 M216 128 q6 -5 12 0" fill="none" stroke="#e8d6a8" stroke-width="1.5" opacity=".35"/>`,
  stain:(P, r) => { const tend = Array.from({ length:9 }, (_, i) => { const a = Math.PI * (.06 + i * .11), L = 150 + r() * 130, x0 = 320, y0 = 236;
      return `<path d="M${x0} ${y0} Q${f(x0 + Math.cos(a) * L * .5 + (r() - .5) * 40)} ${f(y0 + Math.sin(a) * L * .4)} ${f(x0 + Math.cos(a) * L * 1.3)} ${f(y0 + Math.sin(a) * L * .45)}" fill="none" stroke="#0e1a10" stroke-width="${f(5 + r() * 7)}" stroke-linecap="round"/>`; }).join('');
    return `<rect width="640" height="320" fill="#100c0a"/>
    ${Array.from({ length:4 }, (_, j) => Array.from({ length:9 }, (_, i) => `<path d="M${f(i * 80 - (j % 2) * 40)} ${200 + j * 30} l76 0 l-6 28 l-76 0 Z" fill="#2a2420" stroke="#14100c" stroke-width="2"/>`).join('')).join('')}
    <rect x="240" y="20" width="160" height="190" fill="#3a2414" stroke="#1a0e08" stroke-width="8"/>${[0, 1, 2].map(i => `<rect x="${252 + i * 48}" y="32" width="40" height="166" fill="#4a3020" stroke="#2a1a0e" stroke-width="2"/>`).join('')}
    <circle cx="384" cy="118" r="6" fill="#c8a050"/><rect x="236" y="206" width="168" height="5" fill="#ffd070" opacity=".85"/><path d="M236 211 L404 211 L440 236 L200 236 Z" fill="#ffd070" opacity=".12"/>
    <ellipse cx="320" cy="246" rx="150" ry="34" fill="#0e1a10" opacity=".95"/>${tend}
    <ellipse cx="320" cy="244" rx="110" ry="20" fill="#16281a"/>${Array.from({ length:12 }, () => `<circle cx="${f(220 + r() * 200)}" cy="${f(232 + r() * 28)}" r="${f(1 + r() * 2.5)}" fill="#8ac080" opacity="${f(.3 + r() * .5)}"/>`).join('')}
    <path d="M262 236 Q300 226 340 238" fill="none" stroke="#6aa070" stroke-width="2" opacity=".35"/>`; },
  omen:(P, r) => { const mx = 380 + r() * 180;
    return `<rect width="640" height="320" fill="url(#${P}red)"/>${stars(r, 20, 100)}<circle cx="${f(mx)}" cy="70" r="40" fill="#b83a2a"/><circle cx="${f(mx)}" cy="70" r="110" fill="url(#${P}blood)"/>
    <path d="M0 230 L40 230 L40 196 L70 176 L100 196 L100 230 L130 230 L130 206 L160 186 L190 206 L190 230 L236 230 L236 120 L226 120 L252 50 L278 120 L268 120 L268 230 L320 230 L320 200 L356 172 L392 200 L392 230 L640 230 L640 320 L0 320 Z" fill="#0a0406"/>
    <rect x="249" y="30" width="6" height="22" fill="#0a0406"/><rect x="243" y="36" width="18" height="5" fill="#0a0406"/>
    ${Array.from({ length:7 }, () => { const x = 40 + r() * 560, y = 30 + r() * 120, s = .6 + r() * .6; return `<path d="M${f(x)} ${f(y)} q${f(8 * s)} ${f(-7 * s)} ${f(16 * s)} 0 q${f(8 * s)} ${f(-7 * s)} ${f(16 * s)} 0" fill="none" stroke="#0a0406" stroke-width="${f(2.5 * s)}"/>`; }).join('')}
    ${[[246, 116], [262, 112], [190, 202]].map(([x, y]) => `<path d="M${x} ${y} q4 -10 10 -6 l6 -2 l-4 4 q2 6 -6 8 Z" fill="#0a0406"/>`).join('')}
    ${[[60, 210], [150, 214], [370, 210]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="8" fill="#ffb040" opacity=".8"/>`).join('')}`; },
};
export const NIGHT_KINDS = Object.keys(SCENE);

let n = 0;
export function nightSVG(kind, { w = 640, seed = 1 } = {}){
  const k = SCENE[kind] ? kind : 'road', P = `nt${n++}_`, r = rng(seed);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${Math.round(w / 2)}" role="img" aria-label="${esc('The valley by night: ' + k)}"><defs>
    <linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0a1a"/><stop offset="1" stop-color="#2a2a3e"/></linearGradient>
    <linearGradient id="${P}red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0408"/><stop offset="1" stop-color="#4a1014"/></linearGradient>
    <radialGradient id="${P}moon"><stop offset="0" stop-color="#e8e0c8" stop-opacity=".35"/><stop offset="1" stop-color="#e8e0c8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}blood"><stop offset="0" stop-color="#e04a2a" stop-opacity=".45"/><stop offset="1" stop-color="#e04a2a" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}lamp"><stop offset="0" stop-color="#ffd070" stop-opacity=".4"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}fire"><stop offset="0" stop-color="#ff9a40" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8b4c8" stop-opacity="0"/><stop offset="1" stop-color="#b8b4c8" stop-opacity=".25"/></linearGradient>
    <linearGradient id="${P}cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1420"/><stop offset="1" stop-color="#7a2030"/></linearGradient>
    <linearGradient id="${P}silver" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a6a74"/><stop offset=".4" stop-color="#e8e8f0"/><stop offset="1" stop-color="#5a5a64"/></linearGradient>
    <radialGradient id="${P}vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
  </defs>${SCENE[k](P, r)}<rect width="640" height="320" fill="url(#${P}vig)"/><rect x="4" y="4" width="632" height="312" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
// which scene a drawn line belongs to ("Road: …" → road)
export const nightKindOf = line => { const m = /^(\w+):/.exec(String(line || '')); const k = m && m[1].toLowerCase(); return SCENE[k] ? k : null; };
