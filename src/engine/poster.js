/* POSTER MOMENTS — a painted title card for a session, drawn entirely in code as an SVG string (no DOM, no files).
   Layered ridgelines, a moon and its halo, banks of mist, the place's own silhouette (the castle on its crag, the
   tower on its tarn, the hall with its beacon, the hill and its tree…), film grain and a frame, after the old
   painted film posters (inspired by, not a copy). Same session + seed → the same poster on every screen, so the
   table sends only a session number and each phone and TV draws it itself. */

// a small deterministic RNG (mulberry32)
export function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const f = n => Math.round(n * 10) / 10;

// The palettes: sky top → horizon, the glow, the ridges far → near, the mist, the moon, the title.
export const PALETTES = {
  castle:  { sky:['#120a14', '#4a1420', '#b8432e'], glow:'#ff8a4a', ridges:['#3a1a24', '#24111a', '#140a10', '#07040a'], mist:'#c9a0a0', moon:'#f4dcc0', title:'#f3d9a6', accent:'#b3303a' },
  lake:    { sky:['#06101a', '#123446', '#4f8a92'], glow:'#9fe3dc', ridges:['#1c3640', '#122630', '#0a1820', '#040b10'], mist:'#a9d2d2', moon:'#e6f4f0', title:'#d8f0e6', accent:'#3fa39a' },
  tower:   { sky:['#0b0b1a', '#2a2350', '#7a6aa8'], glow:'#c8b8ff', ridges:['#2a2644', '#1c1934', '#100e22', '#060512'], mist:'#b8b0d8', moon:'#efeaff', title:'#e4dcff', accent:'#7d6ad8' },
  winery:  { sky:['#140a12', '#3c1630', '#8a3a4a'], glow:'#e86a7a', ridges:['#2e1626', '#1e0e1a', '#120810', '#070308'], mist:'#c8a8b8', moon:'#f6e0e6', title:'#f0d0d8', accent:'#9a2a48' },
  abbey:   { sky:['#0c0e14', '#2c3440', '#8a96a0'], glow:'#e8eef0', ridges:['#2a3038', '#1c2228', '#10151a', '#06090c'], mist:'#d0d8dc', moon:'#ffffff', title:'#eef2f2', accent:'#8aa0b0' },
  marsh:   { sky:['#0a0e0a', '#26341e', '#6a7a3a'], glow:'#c8d870', ridges:['#22301c', '#172214', '#0e160c', '#060a05'], mist:'#b8c898', moon:'#f0f4d8', title:'#e4ecc0', accent:'#7a8a2a' },
  beacon:  { sky:['#0e0806', '#3a1a0a', '#c8641e'], glow:'#ffb040', ridges:['#3a2010', '#26140a', '#160c06', '#080402'], mist:'#d8b090', moon:'#fff0c8', title:'#ffe2a8', accent:'#e07a1e' },
  hill:    { sky:['#081008', '#183a20', '#5aa060'], glow:'#a8ff90', ridges:['#1c3a22', '#122a18', '#0a1a0e', '#040a05'], mist:'#b0d8a8', moon:'#eaffe0', title:'#d8f8c8', accent:'#4ab04a' },
  depths:  { sky:['#020608', '#082028', '#1a5a64'], glow:'#5af0e0', ridges:['#0c2228', '#08181c', '#041014', '#02080a'], mist:'#78c8c0', moon:'#c8fff8', title:'#c8f8f0', accent:'#2ac0b0' },
  village: { sky:['#0c0a10', '#2a2430', '#6a5a5a'], glow:'#f0b070', ridges:['#2a2228', '#1c171c', '#110e12', '#070608'], mist:'#c0b0b0', moon:'#f4ece0', title:'#f2e0c0', accent:'#a07a4a' },
};

// Which scene a session gets: from the first dungeon it builds, or what its title names.
const BY_TEMPLATE = { ravenloft:'castle', lakeshore:'lake', tower:'tower', winery:'winery', krezk:'abbey', berez:'marsh', argyn:'beacon', yester:'hill', caverns:'depths', outbreak:'depths' };
export function sceneFor(session){
  const d = (session?.scenes || []).find(sc => sc.delve)?.delve;
  if (d && BY_TEMPLATE[d.template]) return BY_TEMPLATE[d.template];
  const t = String(session?.title || '').toLowerCase();
  for (const [k, v] of [['castle', 'castle'], ['ravenloft', 'castle'], ['lake', 'lake'], ['tower', 'tower'], ['wine', 'winery'], ['abbey', 'abbey'], ['krezk', 'abbey'], ['berez', 'marsh'], ['argynvostholt', 'beacon'], ['yester', 'hill'], ['beneath', 'depths'], ['cavern', 'depths']]) if (t.includes(k)) return v;
  return 'village';
}

// A ridgeline across the poster: midpoint displacement, closed down to the bottom edge.
function ridge(r, { W, H, y, rough, steps = 7 }){
  let pts = [[0, y + (r() - .5) * rough], [W, y + (r() - .5) * rough]];
  let amp = rough;
  for (let s = 0; s < steps; s++){
    const next = [pts[0]];
    for (let i = 1; i < pts.length; i++){ const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; next.push([(x0 + x1) / 2, (y0 + y1) / 2 + (r() - .5) * amp], pts[i]); }
    pts = next; amp *= .55;
  }
  return { d:`M0 ${H} ` + pts.map(([x, yy]) => `L${f(x)} ${f(yy)}`).join(' ') + ` L${W} ${H} Z`, at:x => { const i = Math.min(pts.length - 2, Math.max(0, Math.floor(x / W * (pts.length - 1)))); const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; return y0 + (y1 - y0) * ((x - x0) / (x1 - x0 || 1)); } };
}
// a stand of pines along a ridge (each a stack of three triangles), darker than the ridge it stands on
function pines(r, R, { W, count, size, color, skip = () => false }){
  let out = '';
  for (let i = 0; i < count; i++){
    const x = r() * W; if (skip(x)) continue;
    const y = R.at(x) + 2, h = size * (.6 + r() * .8), w = h * .42;
    out += `<path d="M${f(x)} ${f(y - h)} L${f(x - w * .5)} ${f(y - h * .55)} L${f(x - w * .25)} ${f(y - h * .55)} L${f(x - w * .75)} ${f(y - h * .22)} L${f(x - w * .4)} ${f(y - h * .22)} L${f(x - w)} ${f(y + 1)} L${f(x + w)} ${f(y + 1)} L${f(x + w * .4)} ${f(y - h * .22)} L${f(x + w * .75)} ${f(y - h * .22)} L${f(x + w * .25)} ${f(y - h * .55)} L${f(x + w * .5)} ${f(y - h * .55)} Z"/>`;
  }
  return `<g fill="${color}">${out}</g>`;
}

// The landmarks, as silhouettes standing on the ground line gy, centred on cx; s is the scale.
function castle(cx, gy, s, P){
  const t = (x, w, h, cap = true) => `<rect x="${f(cx + x * s)}" y="${f(gy - h * s)}" width="${f(w * s)}" height="${f(h * s)}"/>` + (cap ? `<path d="M${f(cx + (x - 1) * s)} ${f(gy - h * s)} L${f(cx + (x + w / 2) * s)} ${f(gy - (h + w * 1.3) * s)} L${f(cx + (x + w + 1) * s)} ${f(gy - h * s)} Z"/>` : '');
  const crag = `<path d="M${f(cx - 95 * s)} ${f(gy + 160 * s)} L${f(cx - 60 * s)} ${f(gy + 20 * s)} L${f(cx - 40 * s)} ${f(gy)} L${f(cx + 46 * s)} ${f(gy)} L${f(cx + 70 * s)} ${f(gy + 30 * s)} L${f(cx + 110 * s)} ${f(gy + 160 * s)} Z"/>`;
  const windows = [[-26, 98], [4, 150], [30, 84], [-2, 70]].map(([x, h], i) => `<rect x="${f(cx + x * s)}" y="${f(gy - h * s)}" width="${f(2.2 * s)}" height="${f(4.4 * s)}" fill="${i === 1 ? P.glow : '#ffcf7a'}" opacity="${i === 1 ? 1 : .55}"/>`).join('');
  return `<g fill="#040205">${crag}${t(-44, 88, 46, false)}${t(-40, 14, 92)}${t(-14, 10, 120)}${t(0, 9, 168)}${t(24, 14, 100)}${t(-30, 6, 70)}${t(40, 8, 74)}</g>${windows}`;
}
function tower(cx, gy, s, P){
  return `<g fill="#05040a"><ellipse cx="${cx}" cy="${f(gy + 6 * s)}" rx="${f(70 * s)}" ry="${f(12 * s)}"/><rect x="${f(cx - 12 * s)}" y="${f(gy - 150 * s)}" width="${f(24 * s)}" height="${f(152 * s)}"/>
    <path d="M${f(cx - 16 * s)} ${f(gy - 150 * s)} L${cx} ${f(gy - 196 * s)} L${f(cx + 16 * s)} ${f(gy - 150 * s)} Z"/><rect x="${f(cx - 16 * s)}" y="${f(gy - 156 * s)}" width="${f(32 * s)}" height="${f(8 * s)}"/></g>
    <rect x="${f(cx - 2.5 * s)}" y="${f(gy - 128 * s)}" width="${f(5 * s)}" height="${f(9 * s)}" fill="${P.glow}"/>`;
}
function hall(cx, gy, s, P){
  return `<g fill="#060302"><path d="M${f(cx - 110 * s)} ${f(gy)} L${f(cx - 110 * s)} ${f(gy - 50 * s)} L${f(cx - 70 * s)} ${f(gy - 80 * s)} L${f(cx - 30 * s)} ${f(gy - 50 * s)} L${f(cx - 30 * s)} ${f(gy - 62 * s)} L${f(cx - 20 * s)} ${f(gy - 58 * s)} L${f(cx - 10 * s)} ${f(gy - 70 * s)} L${f(cx + 60 * s)} ${f(gy - 50 * s)} L${f(cx + 60 * s)} ${f(gy)} Z"/>
    <rect x="${f(cx + 30 * s)}" y="${f(gy - 170 * s)}" width="${f(22 * s)}" height="${f(122 * s)}"/><path d="M${f(cx + 26 * s)} ${f(gy - 170 * s)} l${f(8 * s)} ${f(-12 * s)} l${f(4 * s)} ${f(8 * s)} l${f(6 * s)} ${f(-10 * s)} l${f(8 * s)} ${f(14 * s)} Z"/></g>
    <circle cx="${f(cx + 41 * s)}" cy="${f(gy - 182 * s)}" r="${f(34 * s)}" fill="url(#${P.id}h)" opacity=".9"/><path d="M${f(cx + 41 * s)} ${f(gy - 202 * s)} q${f(10 * s)} ${f(14 * s)} ${f(4 * s)} ${f(22 * s)} q${f(-4 * s)} ${f(-4 * s)} ${f(-8 * s)} ${f(0)} q${f(-6 * s)} ${f(-10 * s)} ${f(4 * s)} ${f(-22 * s)} Z" fill="#fff3c0"/>`;
}
function abbey(cx, gy, s, P){
  return `<g fill="#05070a"><rect x="${f(cx - 80 * s)}" y="${f(gy - 50 * s)}" width="${f(160 * s)}" height="${f(52 * s)}"/><path d="M${f(cx - 84 * s)} ${f(gy - 50 * s)} L${f(cx - 20 * s)} ${f(gy - 86 * s)} L${f(cx + 44 * s)} ${f(gy - 50 * s)} Z"/>
    <rect x="${f(cx + 40 * s)}" y="${f(gy - 120 * s)}" width="${f(26 * s)}" height="${f(122 * s)}"/><path d="M${f(cx + 36 * s)} ${f(gy - 120 * s)} L${f(cx + 53 * s)} ${f(gy - 160 * s)} L${f(cx + 70 * s)} ${f(gy - 120 * s)} Z"/>
    <rect x="${f(cx + 52 * s)}" y="${f(gy - 178 * s)}" width="${f(2 * s)}" height="${f(20 * s)}"/><rect x="${f(cx + 46 * s)}" y="${f(gy - 172 * s)}" width="${f(14 * s)}" height="${f(2 * s)}"/></g>
    ${[-60, -36, -12].map(x => `<path d="M${f(cx + x * s)} ${f(gy - 18 * s)} v${f(-14 * s)} a${f(4 * s)} ${f(4 * s)} 0 0 1 ${f(8 * s)} 0 v${f(14 * s)} Z" fill="${P.glow}" opacity=".7"/>`).join('')}`;
}
function winery(cx, gy, s, P){
  const vines = Array.from({ length:7 }, (_, i) => { const y = gy + (8 + i * 9) * s, x0 = cx - (150 + i * 30) * s, x1 = cx + (150 + i * 30) * s; return `<path d="M${f(x0)} ${f(y)} Q${cx} ${f(y - 6 * s)} ${f(x1)} ${f(y)}" stroke="#0a0408" stroke-width="${f((2 + i * .7) * s)}" fill="none" stroke-dasharray="${f(3 * s)} ${f(4 * s)}"/>`; }).join('');
  return `<g fill="#0a0408"><rect x="${f(cx - 70 * s)}" y="${f(gy - 54 * s)}" width="${f(120 * s)}" height="${f(56 * s)}"/><path d="M${f(cx - 76 * s)} ${f(gy - 54 * s)} L${f(cx - 10 * s)} ${f(gy - 92 * s)} L${f(cx + 56 * s)} ${f(gy - 54 * s)} Z"/>
    <ellipse cx="${f(cx + 74 * s)}" cy="${f(gy - 14 * s)}" rx="${f(18 * s)}" ry="${f(16 * s)}"/><ellipse cx="${f(cx + 104 * s)}" cy="${f(gy - 10 * s)}" rx="${f(14 * s)}" ry="${f(12 * s)}"/></g>${vines}
    <rect x="${f(cx - 30 * s)}" y="${f(gy - 36 * s)}" width="${f(6 * s)}" height="${f(10 * s)}" fill="${P.glow}" opacity=".8"/>`;
}
function marsh(cx, gy, s, P, r){
  const huts = [-120, -40, 70].map((x, i) => `<g fill="#050804"><rect x="${f(cx + x * s)}" y="${f(gy - (30 + i * 4) * s)}" width="${f(36 * s)}" height="${f(24 * s)}"/><path d="M${f(cx + (x - 6) * s)} ${f(gy - (30 + i * 4) * s)} L${f(cx + (x + 18) * s)} ${f(gy - (50 + i * 4) * s)} L${f(cx + (x + 42) * s)} ${f(gy - (30 + i * 4) * s)} Z"/>${[4, 14, 24, 32].map(px => `<rect x="${f(cx + (x + px) * s)}" y="${f(gy - 6 * s)}" width="${f(2 * s)}" height="${f(14 * s)}"/>`).join('')}</g>`).join('');
  const reeds = Array.from({ length:40 }, () => { const x = cx + (r() - .5) * 520 * s, h = (14 + r() * 26) * s; return `<path d="M${f(x)} ${f(gy + 14 * s)} q${f((r() - .5) * 6 * s)} ${f(-h / 2)} ${f((r() - .5) * 10 * s)} ${f(-h)}" stroke="#050804" stroke-width="${f(1.6 * s)}" fill="none"/>`; }).join('');
  return huts + reeds + `<circle cx="${f(cx - 22 * s)}" cy="${f(gy - 22 * s)}" r="${f(3 * s)}" fill="${P.glow}"/>`;
}
function hillTree(cx, gy, s, P, r){
  const branch = (x, y, a, len, w, d) => { if (d === 0 || len < 3) return ''; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    return `<path d="M${f(x)} ${f(y)} L${f(x2)} ${f(y2)}" stroke="#030803" stroke-width="${f(w)}" stroke-linecap="round"/>` + branch(x2, y2, a - .35 - r() * .3, len * (.68 + r() * .1), w * .66, d - 1) + branch(x2, y2, a + .35 + r() * .3, len * (.68 + r() * .1), w * .66, d - 1); };
  const stones = Array.from({ length:9 }, (_, i) => { const a = Math.PI * (i / 8), x = cx + Math.cos(a) * 120 * s, y = gy + 4 * s - Math.sin(a) * 6 * s; return `<rect x="${f(x - 5 * s)}" y="${f(y - 22 * s)}" width="${f(10 * s)}" height="${f(24 * s)}" rx="${f(2 * s)}"/>`; }).join('');
  return `<g fill="#030803">${stones}</g>${branch(cx, gy, -Math.PI / 2, 62 * s, 12 * s, 8)}<circle cx="${cx}" cy="${f(gy - 34 * s)}" r="${f(6 * s)}" fill="${P.glow}"/><circle cx="${cx}" cy="${f(gy - 34 * s)}" r="${f(26 * s)}" fill="url(#${P.id}h)"/>`;
}
function depths(cx, gy, s, P, r){
  const drips = Array.from({ length:26 }, () => { const x = cx + (r() - .5) * 760 * s, h = (40 + r() * 160) * s; return `<path d="M${f(x - 10 * s)} 0 L${f(x)} ${f(h)} L${f(x + 10 * s)} 0 Z"/>`; }).join('');
  const rings = [0, 1, 2].map(i => `<ellipse cx="${cx}" cy="${f(gy + 20 * s)}" rx="${f((60 + i * 60) * s)}" ry="${f((10 + i * 10) * s)}" fill="none" stroke="${P.glow}" stroke-width="${f(1.4 * s)}" opacity="${f(.6 - i * .18)}"/>`).join('');
  return `<g fill="#010406">${drips}</g>${rings}<circle cx="${cx}" cy="${f(gy + 20 * s)}" r="${f(40 * s)}" fill="url(#${P.id}h)"/>`;
}
function village(cx, gy, s, P, r){
  return [-150, -90, -30, 40, 110].map((x, i) => { const w = (40 + r() * 20) * s, h = (30 + r() * 26) * s, X = cx + x * s;
    return `<g fill="#060508"><rect x="${f(X)}" y="${f(gy - h)}" width="${f(w)}" height="${f(h + 2)}"/><path d="M${f(X - 4 * s)} ${f(gy - h)} L${f(X + w / 2)} ${f(gy - h - 26 * s)} L${f(X + w + 4 * s)} ${f(gy - h)} Z"/></g>${i % 2 ? `<rect x="${f(X + w / 2 - 3 * s)}" y="${f(gy - h * .6)}" width="${f(6 * s)}" height="${f(7 * s)}" fill="${P.glow}" opacity=".85"/>` : ''}`; }).join('')
    + `<g fill="#060508"><rect x="${f(cx + 180 * s)}" y="${f(gy - 110 * s)}" width="${f(20 * s)}" height="${f(112 * s)}"/><path d="M${f(cx + 176 * s)} ${f(gy - 110 * s)} L${f(cx + 190 * s)} ${f(gy - 150 * s)} L${f(cx + 204 * s)} ${f(gy - 110 * s)} Z"/></g>`;
}
// the far-off castle that watches every other poster from its rock
const farCastle = (x, y, s) => `<g fill="#000" opacity=".55"><path d="M${f(x - 18 * s)} ${f(y)} l${f(4 * s)} ${f(-24 * s)} l${f(3 * s)} 0 l${f(2 * s)} ${f(-14 * s)} l${f(2 * s)} ${f(14 * s)} l${f(6 * s)} 0 l${f(2 * s)} ${f(-30 * s)} l${f(2 * s)} ${f(30 * s)} l${f(5 * s)} 0 l${f(4 * s)} ${f(24 * s)} Z"/></g>`;

const LANDMARK = { castle, tower, beacon:hall, abbey, winery, marsh, hill:hillTree, depths, lake:village, village };

/* The poster. scene: a PALETTES key; title, sub (a line under it), kicker (small, above: "Session 11"); w×h in px. */
export function posterSVG({ scene = 'village', title = '', sub = '', kicker = '', seed = 1, w = 1600, h = 900 } = {}){
  const id = `p${hash(`${scene}${seed}${title}${w}x${h}`) % 1e6}`, P = { ...(PALETTES[scene] || PALETTES.village), id }, r = rng(hash(`${scene}|${seed}`)), W = w, H = h;
  const gy = H * (scene === 'depths' ? .62 : .66);   // the ground line the landmark stands on
  const under = scene === 'depths';   // below the lake: no sky, a shaft of light from the hole above
  const moonX = W * (.18 + r() * .2), moonY = H * (.16 + r() * .08), moonR = H * .085;
  const stars = under ? '' : Array.from({ length:90 }, () => `<circle cx="${f(r() * W)}" cy="${f(r() * H * .45)}" r="${f(.4 + r() * 1.1)}" fill="#fff" opacity="${f(.15 + r() * .5)}"/>`).join('');
  const lmX = W * (scene === 'lake' ? .7 : .62);
  const ridges = P.ridges.map((c, i) => { const R = ridge(r, { W, H, y:H * (.44 + i * .08), rough:H * (.2 - i * .035) });
    const trees = !under && scene !== 'marsh' && i >= 1 && i <= 2 ? pines(r, R, { W, count:i === 1 ? 70 : 34, size:H * (i === 1 ? .03 : .05), color:P.ridges[Math.min(3, i + 1)], skip:x => Math.abs(x - lmX) < W * .16 }) : '';
    return `<path d="${R.d}" fill="${c}"/>${trees}${i < 3 ? `<rect x="0" y="${f(H * (.47 + i * .08))}" width="${W}" height="${f(H * .05)}" fill="${P.mist}" opacity="${f(.14 - i * .03)}" filter="url(#${id}b)"/>` : ''}`; }).join('');
  const water = ['lake', 'tower', 'marsh', 'depths'].includes(scene)
    ? `<rect x="0" y="${f(gy + 4)}" width="${W}" height="${f(H - gy)}" fill="url(#${id}w)"/>` + Array.from({ length:26 }, () => { const y = gy + 10 + r() * (H - gy - 20), x = r() * W, l = 30 + r() * 160; return `<rect x="${f(x)}" y="${f(y)}" width="${f(l)}" height="1.4" fill="${P.moon}" opacity="${f(.08 + r() * .2)}"/>`; }).join('')
      + (under ? '' : Array.from({ length:18 }, (_, i) => { const y = gy + 8 + i * (H - gy) / 18, wd = moonR * (1.6 - i * .06) * (.5 + r() * .7); return `<rect x="${f(moonX - wd / 2 + (r() - .5) * moonR * .4)}" y="${f(y)}" width="${f(wd)}" height="${f(1.5 + r() * 2)}" fill="${P.moon}" opacity="${f(.5 - i * .025)}"/>`; }).join(''))
    : '';
  const lm = (LANDMARK[scene] || village)(lmX, gy, H / 900 * ({ castle:1.7, marsh:1.9, village:1.6, lake:1.6 }[scene] || 1.35), P, r);
  const far = scene === 'castle' || under ? '' : farCastle(W * (.86 + r() * .06), H * .47, H / 900 * 1.2);
  const mistFront = Array.from({ length:5 }, (_, i) => `<ellipse cx="${f(r() * W)}" cy="${f(gy + (i - 1) * H * .03)}" rx="${f(W * (.25 + r() * .2))}" ry="${f(H * .03)}" fill="${P.mist}" opacity="${f(.1 + r() * .1)}" filter="url(#${id}b)"/>`).join('');
  const titleSize = Math.min(H * .11, W * 1.6 / Math.max(10, title.length));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}">
<defs>
  <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[0]}"/><stop offset=".55" stop-color="${P.sky[1]}"/><stop offset="1" stop-color="${P.sky[2]}"/></linearGradient>
  <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sky[1]}" stop-opacity=".9"/><stop offset="1" stop-color="#000"/></linearGradient>
  <linearGradient id="${id}mr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.moon}"/><stop offset="1" stop-color="${P.moon}" stop-opacity="0"/></linearGradient>
  <radialGradient id="${id}h"><stop offset="0" stop-color="${P.glow}" stop-opacity=".9"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}m"><stop offset="0" stop-color="${P.moon}" stop-opacity=".55"/><stop offset=".35" stop-color="${P.glow}" stop-opacity=".18"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
  <radialGradient id="${id}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="${f(H * .012)}"/></filter>
  <filter id="${id}g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed % 1000}"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
  <filter id="${id}t" x="-5%" y="-20%" width="110%" height="140%"><feDropShadow dx="0" dy="${f(H * .004)}" stdDeviation="${f(H * .006)}" flood-color="#000" flood-opacity=".9"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#${id}s)"/>
${stars}
${under ? `<path d="M${f(W * .44)} 0 L${f(W * .56)} 0 L${f(W * .72)} ${H} L${f(W * .28)} ${H} Z" fill="${P.moon}" opacity=".08" filter="url(#${id}b)"/><path d="M${f(W * .47)} 0 L${f(W * .53)} 0 L${f(W * .6)} ${H} L${f(W * .4)} ${H} Z" fill="${P.moon}" opacity=".07" filter="url(#${id}b)"/>` : `<circle cx="${f(moonX)}" cy="${f(moonY)}" r="${f(moonR * 3.2)}" fill="url(#${id}m)"/>
<circle cx="${f(moonX)}" cy="${f(moonY)}" r="${f(moonR)}" fill="${P.moon}"/>
${Array.from({ length:7 }, () => { const a = r() * 6.28, d = r() * moonR * .7; return `<circle cx="${f(moonX + Math.cos(a) * d)}" cy="${f(moonY + Math.sin(a) * d)}" r="${f(moonR * (.05 + r() * .12))}" fill="${P.sky[1]}" opacity="${f(.08 + r() * .08)}"/>`; }).join('')}`}
${ridges}
${far}
${water}
${lm}
${mistFront}
<rect width="${W}" height="${H}" fill="url(#${id}v)"/>
<rect width="${W}" height="${H}" filter="url(#${id}g)" opacity=".14" style="mix-blend-mode:overlay"/>
<rect y="${f(H * .66)}" width="${W}" height="${f(H * .34)}" fill="url(#${id}f)"/>
<rect x="${f(W * .02)}" y="${f(H * .03)}" width="${f(W * .96)}" height="${f(H * .94)}" fill="none" stroke="${P.title}" stroke-opacity=".55" stroke-width="${f(H * .003)}"/>
<rect x="${f(W * .028)}" y="${f(H * .042)}" width="${f(W * .944)}" height="${f(H * .916)}" fill="none" stroke="${P.title}" stroke-opacity=".25" stroke-width="1"/>
<g font-family="'Cormorant Garamond',Georgia,'Times New Roman',serif" text-anchor="middle" filter="url(#${id}t)">
  ${kicker ? `<text x="${W / 2}" y="${f(H * .74)}" fill="${P.accent}" font-size="${f(H * .03)}" letter-spacing="${f(H * .012)}">${esc(String(kicker).toUpperCase())}</text>` : ''}
  <text x="${W / 2}" y="${f(H * .84)}" fill="${P.title}" font-size="${f(titleSize)}" font-weight="700" letter-spacing="${f(titleSize * .06)}">${esc(String(title).toUpperCase())}</text>
  ${sub ? `<text x="${W / 2}" y="${f(H * .91)}" fill="${P.title}" fill-opacity=".8" font-size="${f(H * .036)}" font-style="italic">${esc(sub)}</text>` : ''}
</g>
</svg>`;
}

// A poster for a card or a screen message that names a session by number (each device draws its own: nothing but
// the number crosses the network). Returns '' for a number that isn't a session.
export function posterForNumber(sessions, n, size){ const s = sessions.find(x => x.n === +n); return s ? sessionPoster(s, size) : ''; }

// A session's own poster: its title split at the dash into the title and the line under it.
export function sessionPoster(session, { w, h } = {}){
  const [title, sub] = String(session?.title || '').split(/\s+[—–-]\s+/);
  return posterSVG({ scene:sceneFor(session), title:title || '', sub:sub || '', kicker:`Session ${session?.n ?? ''}`, seed:(session?.n ?? 0) + 7, w, h });
}
