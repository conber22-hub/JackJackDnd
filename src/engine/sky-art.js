/* THE SKY, PAINTED — the valley's weather (engine/weather.js) as a small window onto Barovia drawn in code: the hour
   sets the sky (night, dawn, day, dusk), the weather lays on its clouds, rain at the wind's slant, snow, sleet, fog
   bands, a fork of lightning, frost on the ground, and the Count's Gaze reddens it from 6. It sits beside the
   weather on the TV's title bar and on the DM's weather desk, with the next three days as tiles. Everything it needs
   is in the weather's kind, wind and the hour, which the players and the TV are already sent. Pure: no DOM. */

const f = n => Math.round(n * 10) / 10;
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const CLOUDS = { overcast:9, 'low-fog':4, mist:4, 'thick-fog':2, drizzle:8, rain:9, downpour:10, storm:11, sleet:9, snow:8, blizzard:10, frost:2, 'clear-cold':1, 'dry-thunder':7 };
const DARK = { overcast:.25, drizzle:.35, rain:.45, downpour:.6, storm:.7, sleet:.4, snow:.3, blizzard:.55, 'dry-thunder':.5, 'thick-fog':.1 };
const RAIN = { drizzle:16, rain:34, downpour:70, storm:70, sleet:18 }, SNOW = { sleet:14, snow:30, blizzard:80 };
export const SKY_KINDS = Object.keys(CLOUDS);

/* The moon's lit part at (cx, cy), radius r, for its age p (0 new, .5 full, up to 1): lit on the right as it waxes,
   on the left as it wanes. An SVG path (or a circle at full, nothing at new). The calendar's moon uses it too. */
export function litMoon(cx, cy, r, p, fill = '#f0e8c8', extra = ''){
  const q = ((+p % 1) + 1) % 1, k = Math.cos(2 * Math.PI * q), rx = f(Math.abs(k) * r);
  if (q < .02 || q > .98) return '';
  if (Math.abs(q - .5) < .02) return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="${fill}"${extra}/>`;
  const d = `M${f(cx)} ${f(cy - r)}A${r} ${r} 0 0 1 ${f(cx)} ${f(cy + r)}A${rx} ${r} 0 0 ${k > 0 ? 0 : 1} ${f(cx)} ${f(cy - r)}Z`;
  return `<path d="${d}" fill="${fill}"${q > .5 ? ` transform="translate(${f(cx * 2)} 0) scale(-1 1)"` : ''}${extra}/>`;
}

function skyCols(hour){
  const h = ((+hour % 24) + 24) % 24;
  if (h < 5 || h >= 21) return ['#05070e', '#141a2c', 'night'];
  if (h < 7) return ['#1a1a34', '#a0603e', 'dawn'];
  if (h >= 18) return ['#1e1630', '#a04a30', 'dusk'];
  return ['#4a6e98', '#b4c8d8', 'day'];
}

/* The sky for a weather reading ({ kind, wind, hour, gaze, ground }), 200 × 100. */
export function skySVG(wx = {}, { w = 200, h, frame = true } = {}){
  const kind = CLOUDS[wx.kind] != null ? wx.kind : 'overcast', wind = Math.max(0, Math.min(3, wx.wind | 0)), hour = Number.isFinite(+wx.hour) ? +wx.hour : 12, gaze = Math.max(1, Math.min(10, +wx.gaze || 1));
  const r = rng(hash(`${kind}|${wind}|${hour}|${gaze}`)), P = 'sk' + (hash(`${kind}${wind}${hour}${gaze}`) % 1e6).toString(36);
  let [top, low, part] = skyCols(hour); const dk = DARK[kind] || 0;
  top = mix(top, '#1a1c22', dk); low = mix(low, '#3a3e46', dk * 1.1);
  if (kind === 'clear-cold' && part === 'day'){ top = '#3a6898'; low = '#c8dcec'; }
  let s = `<defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient>
    <clipPath id="${P}c"><rect width="200" height="100" rx="${frame ? 10 : 0}"/></clipPath></defs><g clip-path="url(#${P}c)"><rect width="200" height="100" fill="url(#${P}s)"/>`;
  if (part === 'night') for (let i = 0; i < (CLOUDS[kind] < 4 ? 26 : 8); i++) s += `<circle cx="${f(r() * 200)}" cy="${f(r() * 55)}" r="${f(.4 + r() * .7)}" fill="#e8ecff" opacity="${f(.3 + r() * .6)}"/>`;
  // the sun or the moon, where the cloud lets it through
  const thin = CLOUDS[kind] <= 7, cx = 40 + (hour % 12) * 10;
  // (wx.moon: the moon's age from the valley's calendar, engine/valley-calendar.js; from Gaze 6 it rises the colour of blood)
  if (part === 'night' && Number.isFinite(+wx.moon) && wx.moon !== null && wx.moon !== ''){
    const p = ((+wx.moon % 1) + 1) % 1, mc = mix('#f0ecd8', '#c83828', gaze >= 6 ? Math.min(.75, (gaze - 5) * .15) : 0), full = Math.abs(p - .5) < .07;
    if (full && thin) s += `<circle cx="${f(cx)}" cy="24" r="22" fill="${mc}" opacity=".12"/>`;
    s += `<circle cx="${f(cx)}" cy="24" r="11" fill="${mix(top, '#ffffff', .1)}" opacity="${thin ? .5 : .2}"/>${litMoon(cx, 24, 11, p, mc, ` opacity="${thin ? .95 : .35}"`)}`;
  }
  else if (part === 'night') s += `<circle cx="${f(cx)}" cy="24" r="11" fill="#f0ecd8" opacity="${thin ? .95 : .35}"/><circle cx="${f(cx + 5)}" cy="21" r="10" fill="${top}" opacity="${thin ? 1 : .5}"/>`;
  else s += `<circle cx="${f(cx)}" cy="${part === 'day' ? 22 : 62}" r="${part === 'day' ? 12 : 14}" fill="${part === 'day' ? '#fff8e0' : '#ffb070'}" opacity="${thin ? .9 : .3}"/>`;
  // far hills and pines
  s += `<path d="M0 78 Q30 64 60 72 T120 66 T200 72 V100 H0Z" fill="${mix(low, '#101418', .65)}"/>`;
  for (let i = 0; i < 14; i++){ const x = i * 15 + r() * 6, hh = 10 + r() * 10; s += `<path d="M${f(x)} ${f(84 - hh)} L${f(x - 5)} 86 L${f(x + 5)} 86Z" fill="${mix(low, '#06080a', .82)}"/>`; }
  s += `<path d="M0 86 Q100 80 200 86 V100 H0Z" fill="${mix(low, '#06080a', .85)}"/>`;
  const G = wx.ground, gObj = G && typeof G === 'object';   // (the engine's ground is { snow, wet }; what the table is sent is its line)
  const groundSnow = (gObj ? G.snow >= .25 : /snow/.test(String(G || ''))) || kind === 'blizzard', frost = kind === 'frost' || (!gObj && /frost/.test(String(G || '')));
  if (groundSnow || frost) s += `<path d="M0 86 Q100 80 200 86 V90 Q100 85 0 90Z" fill="#e8eef4" opacity="${groundSnow ? .85 : .5}"/>`;
  if (frost) for (let i = 0; i < 10; i++) s += `<path d="M${f(r() * 200)} ${f(88 + r() * 10)} m-2 0 h4 m-2 -2 v4" stroke="#fff" stroke-width=".8" opacity=".8"/>`;
  // clouds
  const cc = mix(low, kind === 'storm' || kind === 'downpour' ? '#101216' : '#c8ccd4', part === 'night' ? .25 : .5);
  for (let i = 0; i < CLOUDS[kind]; i++){ const x = r() * 220 - 10, y = 4 + r() * 34, rw = 22 + r() * 26;
    s += `<g opacity="${f(.55 + r() * .35)}" fill="${mix(cc, '#000000', r() * .25)}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rw)}" ry="${f(rw * .34)}"/><ellipse cx="${f(x - rw * .4)}" cy="${f(y + 3)}" rx="${f(rw * .55)}" ry="${f(rw * .28)}"/><ellipse cx="${f(x + rw * .35)}" cy="${f(y - 3)}" rx="${f(rw * .5)}" ry="${f(rw * .3)}"/></g>`; }
  if (kind === 'storm' || kind === 'dry-thunder'){ const x = 60 + r() * 80; s += `<path d="M${f(x)} 16 L${f(x - 8)} 40 L${f(x + 2)} 40 L${f(x - 6)} 66 L${f(x + 12)} 34 L${f(x + 2)} 34 L${f(x + 10)} 16Z" fill="#fffbe0" opacity=".9"/><rect width="200" height="100" fill="#fffbe0" opacity=".06"/>`; }
  const slant = wind * 5 + 2;
  for (let i = 0; i < (RAIN[kind] || 0); i++){ const x = r() * 220 - 10, y = 20 + r() * 76, l = 6 + r() * 6; s += `<path d="M${f(x)} ${f(y)} l${f(-slant * l / 10)} ${f(l)}" stroke="#c8d8e8" stroke-width=".8" opacity="${f(.35 + r() * .35)}"/>`; }
  for (let i = 0; i < (SNOW[kind] || 0); i++){ const x = r() * 210, y = 8 + r() * 90; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(.7 + r() * 1.1)}" fill="#fff" opacity="${f(.5 + r() * .5)}"/>`; }
  if (kind === 'blizzard') s += `<rect width="200" height="100" fill="#e8eef4" opacity=".28"/>`;
  const fogs = { 'low-fog':[3, .22, 70], mist:[4, .26, 40], 'thick-fog':[6, .42, 10] }[kind];
  if (fogs){ for (let i = 0; i < fogs[0]; i++){ const y = fogs[2] + i * (90 - fogs[2]) / fogs[0] + r() * 6; s += `<path d="M-10 ${f(y)} Q60 ${f(y - 5)} 110 ${f(y + 2)} T210 ${f(y - 2)}" stroke="#dfe4ea" stroke-width="${f(8 + r() * 8)}" opacity="${fogs[1]}" fill="none" stroke-linecap="round"/>`; }
    if (kind === 'thick-fog') s += `<rect width="200" height="100" fill="#cfd4da" opacity=".38"/>`; }
  if (gaze >= 6) s += `<rect width="200" height="100" fill="#8a0a10" opacity="${f((gaze - 5) * .07)}"/>`;
  s += `</g>${frame ? `<rect x="1" y="1" width="198" height="98" rx="10" fill="none" stroke="#3a2c20" stroke-width="2.5"/>` : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" width="${w}" height="${f(h ?? w / 2)}" role="img" aria-label="${kind}">${s}</svg>`;
}
