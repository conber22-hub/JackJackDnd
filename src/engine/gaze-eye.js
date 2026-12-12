/* THE COUNT'S EYE — Strahd's Gaze (1–10) painted in code as an SVG string: an eye in the mist that opens as he
   watches more closely. At 1 it is barely a slit in a grey night; by 5 the iris has warmed from cold amber toward
   red and veins creep into the white; at 7 bats cross it and the night turns the colour of old blood; at 10 it is
   wide open, burning, and weeping red. The same number paints the same eye on every screen, so the table sends
   only the number. Pure: no DOM, no Three.js. */

const f = n => Math.round(n * 10) / 10;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const clampGaze = n => Math.max(1, Math.min(10, Math.round(+n) || 1));

// The eye alone, centred on 0,0, half-width 190: the shared heart of the banner and the badge.
function eye(n, P, r){
  const t = (n - 1) / 9, open = 14 + t * 96, hw = 190;
  const iris = mix('#b89a5a', '#d01818', Math.min(1, t * 1.25)), sclera = mix('#e8e2d4', '#f0c8c0', t * .8), skin = mix('#2a2a34', '#2a1418', t);
  const almond = `M${-hw} 0 Q${-hw * .45} ${f(-open)} 0 ${f(-open)} Q${hw * .45} ${f(-open)} ${hw} 0 Q${hw * .45} ${f(open * .72)} 0 ${f(open * .72)} Q${-hw * .45} ${f(open * .72)} ${-hw} 0Z`;
  const ir = Math.min(60, 30 + open * .4), pr = f(ir * (.42 - t * .2));
  let s = `<defs><clipPath id="${P}c"><path d="${almond}"/></clipPath>
    <radialGradient id="${P}i"><stop offset="0" stop-color="${mix(iris, '#ffe8a0', .35)}"/><stop offset=".55" stop-color="${iris}"/><stop offset="1" stop-color="${mix(iris, '#000000', .6)}"/></radialGradient>
    <radialGradient id="${P}s" cx=".5" cy=".4"><stop offset="0" stop-color="${sclera}"/><stop offset="1" stop-color="${mix(sclera, '#5a2a2a', .5)}"/></radialGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="${iris}" stop-opacity="${f(.15 + t * .45)}"/><stop offset="1" stop-color="${iris}" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="0" cy="0" rx="${f(hw * 1.5)}" ry="${f(80 + open)}" fill="url(#${P}g)"/>
    <path d="M${-hw - 26} 4 Q0 ${f(-open * 1.7 - 40)} ${hw + 26} 4 Q0 ${f(-open * 1.25 - 16)} ${-hw - 26} 4Z" fill="${skin}"/>
    <g clip-path="url(#${P}c)"><rect x="${-hw}" y="${f(-open)}" width="${hw * 2}" height="${f(open * 1.8)}" fill="url(#${P}s)"/>`;
  for (let i = 0, v = Math.round(t * 14); i < v; i++){ const side = r() < .5 ? -1 : 1, x0 = side * (hw - r() * 30), y0 = (r() - .5) * open * .8, x1 = side * (ir + 6 + r() * 30), y1 = (r() - .5) * ir;
    s += `<path d="M${f(x0)} ${f(y0)} Q${f((x0 + x1) / 2)} ${f(y0 + (r() - .5) * 30)} ${f(x1)} ${f(y1)}" stroke="#b02020" stroke-width="${f(.8 + r() * 1.4)}" fill="none" opacity="${f(.4 + t * .5)}"/>`; }
  s += `<circle cx="0" cy="${f(-open * .08)}" r="${f(ir)}" fill="url(#${P}i)"/>`;
  for (let i = 0; i < 18; i++){ const a = i * Math.PI / 9; s += `<path d="M${f(Math.cos(a) * pr * 1.2)} ${f(-open * .08 + Math.sin(a) * pr * 1.2)} L${f(Math.cos(a) * ir * .92)} ${f(-open * .08 + Math.sin(a) * ir * .92)}" stroke="${mix(iris, '#000000', .45)}" stroke-width="1.2" opacity=".6"/>`; }
  s += `<ellipse cx="0" cy="${f(-open * .08)}" rx="${pr}" ry="${f(pr * (1 + t * 1.4))}" fill="#050203"/>
    <ellipse cx="${f(-ir * .35)}" cy="${f(-open * .08 - ir * .38)}" rx="${f(ir * .16)}" ry="${f(ir * .1)}" fill="#fff" opacity=".8"/>
    <path d="M${-hw} ${f(-open * .2)} Q0 ${f(-open * 1.1)} ${hw} ${f(-open * .2)} L${hw} ${f(-open - 4)} L${-hw} ${f(-open - 4)}Z" fill="#000" opacity=".35"/></g>
    <path d="M${-hw} 0 Q${-hw * .45} ${f(-open)} 0 ${f(-open)} Q${hw * .45} ${f(-open)} ${hw} 0" fill="none" stroke="#0a0606" stroke-width="7" stroke-linecap="round"/>
    <path d="M${-hw} 0 Q${-hw * .45} ${f(open * .72)} 0 ${f(open * .72)} Q${hw * .45} ${f(open * .72)} ${hw} 0" fill="none" stroke="${mix(skin, '#000000', .3)}" stroke-width="4"/>`;
  for (let i = 0; i < 15; i++){ const u = .1 + i * .057, x = (-hw + 2 * hw * u), y = -open * (1 - Math.pow(2 * u - 1, 2)) * .98, a = (u - .5) * 1.1;
    s += `<path d="M${f(x)} ${f(y)} l${f(Math.sin(a) * 16)} ${f(-14 - (1 - Math.abs(2 * u - 1)) * 10)}" stroke="#0a0606" stroke-width="2.6" stroke-linecap="round"/>`; }
  if (n >= 9){ const x = hw * .14, y = open * .7, L = 30 + (n - 9) * 34;   // a tear of blood from the lower lid
    s += `<path d="M${f(x - 6)} ${f(y)} C${f(x - 6)} ${f(y + L * .6)} ${f(x - 3)} ${f(y + L)} ${f(x)} ${f(y + L)} C${f(x + 3)} ${f(y + L)} ${f(x + 6)} ${f(y + L * .6)} ${f(x + 6)} ${f(y)}Z" fill="#8a0a0a"/><circle cx="${f(x)}" cy="${f(y + L + 4)}" r="7" fill="#8a0a0a"/><circle cx="${f(x - 2)}" cy="${f(y + L + 2)}" r="2" fill="#ff8080" opacity=".6"/>`; }
  return s;
}

/* The banner for a card or the TV: the eye over a night that reddens as he watches. 640 × 300. */
export function gazeSVG(level, { w = 640, h } = {}){
  const n = clampGaze(level), t = (n - 1) / 9, r = rng(7919 * n), P = 'gz' + n;
  const top = mix('#0a0e18', '#1a0406', t), low = mix('#2a3240', '#5a0e10', t);
  let s = `<defs><linearGradient id="${P}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
    <rect width="640" height="300" fill="url(#${P}k)"/>`;
  for (let i = 0; i < 5; i++){ const y = 60 + i * 52 + r() * 20; s += `<path d="M-20 ${f(y)} Q160 ${f(y - 24 + r() * 20)} 320 ${f(y + r() * 10)} T660 ${f(y - 10)}" stroke="${mix(low, '#c8c8d0', .25)}" stroke-width="${f(14 + r() * 16)}" fill="none" opacity="${f(.06 + r() * .06)}" stroke-linecap="round"/>`; }
  // the castle's spires, far off under him
  s += `<path d="M0 300 V262 L40 254 L46 230 L52 254 L120 250 L128 218 L136 250 L200 258 L214 236 L228 258 L300 262 L304 240 L312 262 L420 256 L428 226 L436 256 L520 260 L532 238 L544 260 L640 254 V300Z" fill="${mix(top, '#000000', .5)}"/>`;
  s += `<g transform="translate(320 140)">${eye(n, P, r)}</g>`;
  if (n >= 7) for (let i = 0; i < (n - 5) * 2; i++){ const x = 30 + r() * 580, y = 14 + r() * 40, k = .5 + r() * .6;
    s += `<path transform="translate(${f(x)} ${f(y)}) scale(${f(k)})" d="M0 0 q-8 -10 -20 -6 q4 2 4 6 q-8 -2 -14 4 q10 -2 14 4 q8 -8 16 -4 q8 -4 16 4 q4 -6 14 -4 q-6 -6 -14 -4 q0 -4 4 -6 q-12 -4 -20 6z" fill="#050203"/>`; }
  s += `<rect width="640" height="300" fill="url(#${P}v)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="${w}" height="${f(h ?? w * 300 / 640)}" role="img" aria-label="Strahd's Gaze ${n}">${s}</svg>`;
}

/* The eye small, for a title bar or a top bar: no night, no bats, cropped to the eye. */
const badges = new Map();
export function gazeBadgeSVG(level, { h = 28 } = {}){
  const n = clampGaze(level), key = n + '|' + h; if (badges.has(key)) return badges.get(key);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-230 -150 460 250" height="${h}" width="${f(h * 460 / 250)}" role="img" aria-label="Strahd's Gaze ${n}"><g>${eye(n, 'gb' + n, rng(7919 * n))}</g></svg>`;
  badges.set(key, svg); return svg;
}
