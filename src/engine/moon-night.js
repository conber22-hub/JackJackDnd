/* TONIGHT'S MOON ON THE TV — the valley's calendar (engine/valley-calendar.js) as one painting for the table: a night
   sky over the pines with tonight's moon large in it (its true face, a halo when it is full, red as blood from Gaze 6),
   the moon's name and the night, and along the bottom the whole moon's 28 nights as small moons, today ringed in
   gold, the nights already passed with the sky they had over them and the nights to come left dark.
   What it is sent is small and safe for the players' eyes: the day, the Gaze and the skies of the days gone by
   (no seed, no forecast). Pure: no DOM. */
import { moonOf, moonPhase, phaseName, MOON_DAYS } from './valley-calendar.js';
import { litMoon, skySVG } from './sky-art.js';

const f = n => Math.round(n * 10) / 10;
const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

/* What the DM sends the TV: { day, gaze, skies:[kind or null for each night of this moon so far] }. */
export function moonNightMessage({ day = 1, gaze = 1, kindFor = () => null } = {}){
  const d = Math.max(1, Math.floor(+day) || 1), { first } = moonOf(d);
  return { t:'moon', day:d, gaze:Math.max(1, Math.min(10, Math.round(+gaze) || 1)), skies:Array.from({ length:d - first + 1 }, (_, i) => kindFor(first + i) || null) };
}

/* The painting, 1600 × 900. m: { day, gaze, skies }. */
export function moonNightSVG(m = {}, { w = 1600 } = {}){
  const day = Math.max(1, Math.floor(+m.day) || 1), gaze = Math.max(1, Math.min(10, +m.gaze || 1)), mo = moonOf(day), p = moonPhase(day);
  const full = (day - 1) % MOON_DAYS === 14, blood = gaze >= 6 ? Math.min(.8, (gaze - 5) * .16) : 0;
  const mc = mix('#f2ecd6', '#c83426', blood), top = mix('#04060e', '#1a0406', blood * .8), low = mix('#141a30', '#3a0c10', blood * .8);
  const r = rng(day * 7919 + 13), H = 900, W = 1600, cx = 1190, cy = 330, R = 170;
  let s = `<defs><linearGradient id="mnSky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"><stop offset="0" stop-color="${top}"/><stop offset=".75" stop-color="${low}"/></linearGradient>
    <radialGradient id="mnHalo" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${R * 2.6}"><stop offset="0" stop-color="${mc}" stop-opacity="${full ? .42 : .2}"/><stop offset=".45" stop-color="${mc}" stop-opacity="${full ? .12 : .05}"/><stop offset="1" stop-color="${mc}" stop-opacity="0"/></radialGradient>
    <radialGradient id="mnFace" gradientUnits="userSpaceOnUse" cx="${cx - 40}" cy="${cy - 50}" r="${R * 1.3}"><stop offset="0" stop-color="#ffffff" stop-opacity=".25"/><stop offset="1" stop-color="#000000" stop-opacity=".12"/></radialGradient>
    <clipPath id="mnDisc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>
    <rect width="${W}" height="${H}" fill="url(#mnSky)"/>`;
  for (let i = 0; i < 260; i++) s += `<circle cx="${f(r() * W)}" cy="${f(r() * 560)}" r="${f(.6 + r() * 1.6)}" fill="#e8ecff" opacity="${f(.15 + r() * .6 * (1 - .6 * (p > .3 && p < .7 ? 1 : 0)))}"/>`;
  // the moon: earthshine on its dark side, its lit face, a few seas on it, a halo round it
  s += `<circle cx="${cx}" cy="${cy}" r="${R * 2.6}" fill="url(#mnHalo)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${mix(top, '#8890b0', .14)}"/>`;
  s += `<g clip-path="url(#mnDisc)">${litMoon(cx, cy, R, p, mc)}<g fill="${mix(mc, '#5a5060', .35)}" opacity=".35">
    <ellipse cx="${cx - 50}" cy="${cy - 40}" rx="46" ry="34"/><ellipse cx="${cx + 30}" cy="${cy - 70}" rx="30" ry="22"/><ellipse cx="${cx + 40}" cy="${cy + 30}" rx="52" ry="38"/><ellipse cx="${cx - 30}" cy="${cy + 70}" rx="26" ry="18"/></g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#mnFace)"/></g>`;
  // the seas show only where the moon is lit: lay the dark side back over them
  s += `<g clip-path="url(#mnDisc)">${darkSide(cx, cy, R, p, mix(top, '#8890b0', .14))}</g>`;
  // thin cloud drifting across, and the hills and pines below
  for (let i = 0; i < 5; i++){ const x = r() * W, y = 120 + r() * 380, rw = 120 + r() * 200; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rw)}" ry="${f(rw * .12)}" fill="${mix(low, '#aab0c8', .25)}" opacity="${f(.12 + r() * .14)}"/>`; }
  s += `<path d="M0 640 Q200 560 420 610 T860 590 T1300 600 T1600 580 V${H} H0Z" fill="${mix(low, '#05060a', .7)}"/>`;
  for (let i = 0; i < 46; i++){ const x = i * 36 + r() * 14, hh = 50 + r() * 70; s += `<path d="M${f(x)} ${f(660 - hh)} L${f(x - 16)} 668 L${f(x + 16)} 668Z" fill="${mix(low, '#020305', .88)}"/>`; }
  s += `<rect y="660" width="${W}" height="${H - 660}" fill="#050407" opacity=".94"/>`;
  // the moon's name and the night
  s += `<text x="120" y="250" font-family="Georgia,serif" font-size="30" fill="#b8a888" letter-spacing="6">DAY ${day} IN THE VALLEY</text>
    <text x="120" y="320" font-family="Georgia,serif" font-size="${mo.name.length > 20 ? 56 : 66}" fill="#efe2c2" font-variant="small-caps">${esc(mo.name.replace(/^the /, 'The '))}</text>
    <text x="120" y="378" font-family="Georgia,serif" font-size="34" font-style="italic" fill="${blood ? '#e0a090' : '#c8c0d8'}">${esc(phaseName(p))}${full ? (blood ? ', and red as blood' : ' tonight') : ''}</text>
    <text x="120" y="420" font-family="Georgia,serif" font-size="22" fill="#8a8098">Moon ${mo.n} of 13 · ${esc(mo.season)}</text>`;
  // the whole moon's nights along the bottom
  const skies = Array.isArray(m.skies) ? m.skies : [], x0 = 86, step = (W - 2 * x0) / (MOON_DAYS - 1);
  for (let i = 0; i < MOON_DAYS; i++){
    const d = mo.first + i, x = x0 + i * step, y = 790, past = d < day, now = d === day, k = skies[i];
    if ((past || now) && typeof k === 'string' && /^[a-z-]+$/.test(k)) s += `<g transform="translate(${f(x - 24)} 716) scale(.24)" opacity="${now ? 1 : .8}">${inner(skySVG({ kind:k, hour:12, gaze:1 }, { frame:false }))}</g>`;
    s += `<circle cx="${f(x)}" cy="${y}" r="17" fill="#1c1a26" stroke="${now ? '#e8c060' : '#4a4458'}" stroke-width="${now ? 4 : 1.5}"/>`;
    s += `<g opacity="${d > day ? .28 : 1}">${litMoon(x, y, 17, moonPhase(d), d === day ? mc : '#e8e0c8')}</g>`;
    if ((d - 1) % MOON_DAYS === 14) s += `<circle cx="${f(x)}" cy="${y}" r="23" fill="none" stroke="#c8b070" stroke-width="1" stroke-dasharray="3 4"/>`;
    s += `<text x="${f(x)}" y="${y + 46}" font-family="Georgia,serif" font-size="18" text-anchor="middle" fill="${now ? '#e8c060' : past ? '#a89878' : '#5a5468'}">${d}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${f(w * H / W)}" role="img" aria-label="${esc(mo.name)}, ${esc(phaseName(p))}">${s}</svg>`;
}

// The unlit part of the moon, as a shape, to lay back over the seas: the whole disc less the lit part.
function darkSide(cx, cy, R, p, fill){
  const q = ((p % 1) + 1) % 1;
  if (q < .02 || q > .98) return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${fill}"/>`;
  if (Math.abs(q - .5) < .02) return '';
  return litMoon(cx, cy, R, (q + .5) % 1, fill);   // (the dark side of a phase is the lit side of the opposite phase)
}
// An SVG's insides, to nest it in another.
const inner = svg => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
