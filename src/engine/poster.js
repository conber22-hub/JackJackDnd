import { moodLayer, MOODS } from './place-mood.js';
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
  inn:     { sky:['#0a0c14', '#26304a', '#8a7a6a'], glow:'#ffb860', ridges:['#22283a', '#171c2a', '#0e111a', '#06070c'], mist:'#d8d8e8', moon:'#f8f4ec', title:'#f6e4c4', accent:'#d89a4a' },
  house:   { sky:['#080a0a', '#1e2a26', '#56665c'], glow:'#e8d890', ridges:['#1c2622', '#141c18', '#0c120f', '#050806'], mist:'#b8c8c0', moon:'#eef4ee', title:'#e4ece2', accent:'#8aa08a' },
  cellar:  { sky:['#020604', '#0a2016', '#2a5a3a'], glow:'#8af0a8', ridges:['#0c2014', '#08160e', '#040e08', '#020604'], mist:'#88c8a0', moon:'#d8ffe4', title:'#d4f4dc', accent:'#3ab060' },
  camp:    { sky:['#0c0610', '#341a3a', '#a0504a'], glow:'#ffa040', ridges:['#2e1a30', '#1f1222', '#130a16', '#08040a'], mist:'#d0a8b8', moon:'#ffe8d8', title:'#ffe0c8', accent:'#e0603a' },
  wreck:   { sky:['#0c0806', '#3a2012', '#a8582a'], glow:'#ff8a3a', ridges:['#2a1a12', '#1c120c', '#110b07', '#070403'], mist:'#c8a890', moon:'#ffe4c8', title:'#ffd8b0', accent:'#c85a1a' },
  mill:    { sky:['#0c0812', '#2e1e3a', '#7a5a7a'], glow:'#f0c070', ridges:['#2a1e30', '#1c1422', '#120c16', '#07050a'], mist:'#c0a8c8', moon:'#f6ecf6', title:'#eedcf0', accent:'#a07ab0' },
  town:    { sky:['#0a0a10', '#2a2638', '#8a6a5a'], glow:'#ffc070', ridges:['#26222e', '#1a1720', '#100e14', '#070609'], mist:'#c8b8b8', moon:'#f8eedc', title:'#f8e4c0', accent:'#c88a3a' },
  church:  { sky:['#06080e', '#18223a', '#4a5a80'], glow:'#ffe0a0', ridges:['#1a2030', '#121724', '#0b0e16', '#05060a'], mist:'#b0b8d0', moon:'#eef2ff', title:'#e8ecfa', accent:'#7a8ac8' },
  mists:   { sky:['#0e1014', '#3a3e48', '#9aa0aa'], glow:'#e8eef8', ridges:['#3a3e46', '#2c3038', '#1e2128', '#0e1014'], mist:'#e0e4ec', moon:'#ffffff', title:'#f0f2f8', accent:'#a8b0c0' },
  gates:   { sky:['#0a0a0c', '#2a2a30', '#70707a'], glow:'#d8d0c0', ridges:['#28282e', '#1c1c22', '#121216', '#07070a'], mist:'#c8c8d0', moon:'#f4f2ee', title:'#ecebe6', accent:'#9a9aa8' },
  crossroads:{ sky:['#0c0806', '#2e2018', '#7a5a40'], glow:'#e8a060', ridges:['#2a1e16', '#1c140e', '#120c08', '#070403'], mist:'#c8b098', moon:'#f8e8d0', title:'#f4e0c4', accent:'#b07a4a' },
  warrens: { sky:['#060204', '#200810', '#5a1a24'], glow:'#ff6a5a', ridges:['#1e0a10', '#14060a', '#0c0306', '#050103'], mist:'#c87a80', moon:'#ffd8d8', title:'#f8d0d0', accent:'#c83040' },
  village: { sky:['#0c0a10', '#2a2430', '#6a5a5a'], glow:'#f0b070', ridges:['#2a2228', '#1c171c', '#110e12', '#070608'], mist:'#c0b0b0', moon:'#f4ece0', title:'#f2e0c0', accent:'#a07a4a' },
};

// Which scene a session gets: from the first dungeon it builds, or what its title names.
const BY_TEMPLATE = { ravenloft:'castle', lakeshore:'lake', tower:'tower', winery:'winery', krezk:'abbey', berez:'marsh', argyn:'beacon', yester:'hill', caverns:'depths', outbreak:'depths' };
const BY_TITLE = [['lantern & ladle', 'inn'], ['narrow house', 'house'], ['house below', 'cellar'], ['tser pool', 'camp'], ['iron coffin', 'wreck'], ['bonegrinder', 'mill'],
  ['beneath saint andral', 'depths'], ['saint andral', 'church'], ['hand-warrens', 'warrens'], ['vallaki', 'town']];
export function sceneFor(session){
  const tl = String(session?.title || '').toLowerCase();
  for (const [k, v] of BY_TITLE) if (tl.includes(k)) return v;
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
// An inn on the hill road: two storeys, a steep roof, a smoking chimney, a sign on its bracket, every window lit.
function inn(cx, gy, s, P, r){
  const g = (x, y, w, h, o = .85) => `<rect x="${f(cx + x * s)}" y="${f(gy - y * s)}" width="${f(w * s)}" height="${f(h * s)}" fill="${P.glow}" opacity="${o}"/>`;
  const smoke = Array.from({ length:7 }, (_, i) => `<circle cx="${f(cx + (44 + i * 9 + (r() - .5) * 10) * s)}" cy="${f(gy - (150 + i * 22) * s)}" r="${f((8 + i * 4) * s)}" fill="${P.mist}" opacity="${f(.16 - i * .018)}"/>`).join('');
  return `${smoke}<g fill="#05060a"><rect x="${f(cx - 90 * s)}" y="${f(gy - 70 * s)}" width="${f(160 * s)}" height="${f(72 * s)}"/>
    <path d="M${f(cx - 100 * s)} ${f(gy - 70 * s)} L${f(cx - 20 * s)} ${f(gy - 130 * s)} L${f(cx + 80 * s)} ${f(gy - 70 * s)} Z"/>
    <rect x="${f(cx + 36 * s)}" y="${f(gy - 150 * s)}" width="${f(14 * s)}" height="${f(50 * s)}"/>
    <rect x="${f(cx + 70 * s)}" y="${f(gy - 40 * s)}" width="${f(50 * s)}" height="${f(42 * s)}"/><path d="M${f(cx + 66 * s)} ${f(gy - 40 * s)} L${f(cx + 95 * s)} ${f(gy - 62 * s)} L${f(cx + 124 * s)} ${f(gy - 40 * s)} Z"/>
    <path d="M${f(cx - 110 * s)} ${f(gy - 56 * s)} h${f(-30 * s)} v${f(3 * s)} h${f(30 * s)} Z"/><rect x="${f(cx - 138 * s)}" y="${f(gy - 52 * s)}" width="${f(20 * s)}" height="${f(14 * s)}"/></g>
    ${g(-76, 54, 12, 16)}${g(-50, 54, 12, 16)}${g(-6, 54, 12, 16, .6)}${g(26, 54, 12, 16)}${g(-34, 104, 10, 12, .7)}${g(-24, 26, 16, 26, .95)}${g(82, 26, 10, 12, .6)}
    <circle cx="${f(cx - 128 * s)}" cy="${f(gy - 30 * s)}" r="${f(16 * s)}" fill="url(#${P.id}h)"/><circle cx="${f(cx - 128 * s)}" cy="${f(gy - 30 * s)}" r="${f(2.5 * s)}" fill="${P.glow}"/>`;
}
// The Narrow House: tall, thin, leaning a little, one window lit at the top; a dead tree beside it.
function narrowHouse(cx, gy, s, P, r){
  const tree = (x, y) => { let d = ''; const br = (x0, y0, a, l, w, k) => { if (!k) return; const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; d += `<path d="M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}" stroke="#030505" stroke-width="${f(w)}" stroke-linecap="round"/>`; br(x1, y1, a - .4 - r() * .3, l * .7, w * .62, k - 1); br(x1, y1, a + .4 + r() * .3, l * .7, w * .62, k - 1); }; br(x, y, -Math.PI / 2 - .1, 50 * s, 8 * s, 6); return d; };
  return `<g fill="#030505" transform="rotate(-2 ${cx} ${gy})"><rect x="${f(cx - 26 * s)}" y="${f(gy - 190 * s)}" width="${f(52 * s)}" height="${f(192 * s)}"/>
    <path d="M${f(cx - 34 * s)} ${f(gy - 190 * s)} L${cx} ${f(gy - 236 * s)} L${f(cx + 34 * s)} ${f(gy - 190 * s)} Z"/><rect x="${f(cx + 10 * s)}" y="${f(gy - 246 * s)}" width="${f(8 * s)}" height="${f(30 * s)}"/>
    <rect x="${f(cx - 34 * s)}" y="${f(gy - 132 * s)}" width="${f(68 * s)}" height="${f(5 * s)}"/><rect x="${f(cx - 34 * s)}" y="${f(gy - 72 * s)}" width="${f(68 * s)}" height="${f(5 * s)}"/></g>
    <rect x="${f(cx - 6 * s)}" y="${f(gy - 176 * s)}" width="${f(10 * s)}" height="${f(16 * s)}" fill="${P.glow}" transform="rotate(-2 ${cx} ${gy})"/><circle cx="${cx}" cy="${f(gy - 168 * s)}" r="${f(22 * s)}" fill="url(#${P.id}h)"/>
    ${[-12, 8].map(x => `<rect x="${f(cx + x * s)}" y="${f(gy - 110 * s)}" width="${f(8 * s)}" height="${f(14 * s)}" fill="#000" opacity=".9"/>`).join('')}
    ${tree(cx - 110 * s, gy + 4 * s)}`;
}
// Tser Pool: round-roofed wagons around a fire, the pool beside them.
function camp(cx, gy, s, P, r){
  const wagon = (x, flip) => { const X = cx + x * s; return `<g fill="#06030a"><rect x="${f(X - 30 * s)}" y="${f(gy - 46 * s)}" width="${f(60 * s)}" height="${f(34 * s)}"/><path d="M${f(X - 34 * s)} ${f(gy - 46 * s)} Q${f(X)} ${f(gy - 86 * s)} ${f(X + 34 * s)} ${f(gy - 46 * s)} Z"/>
    <path d="M${f(X + (flip ? -30 : 30) * s)} ${f(gy - 20 * s)} l${f((flip ? -40 : 40) * s)} ${f(14 * s)}" stroke="#06030a" stroke-width="${f(3 * s)}"/></g>
    ${[-18, 18].map(dx => `<circle cx="${f(X + dx * s)}" cy="${f(gy - 6 * s)}" r="${f(10 * s)}" fill="none" stroke="#06030a" stroke-width="${f(3 * s)}"/>`).join('')}
    <rect x="${f(X - 6 * s)}" y="${f(gy - 40 * s)}" width="${f(12 * s)}" height="${f(12 * s)}" fill="${P.glow}" opacity=".7"/>`; };
  const flames = `<path d="M${cx} ${f(gy - 44 * s)} C${f(cx + 12 * s)} ${f(gy - 24 * s)} ${f(cx + 14 * s)} ${f(gy - 6 * s)} ${cx} ${f(gy)} C${f(cx - 14 * s)} ${f(gy - 6 * s)} ${f(cx - 12 * s)} ${f(gy - 24 * s)} ${cx} ${f(gy - 44 * s)} Z" fill="${P.glow}"/>
    <path d="M${cx} ${f(gy - 24 * s)} C${f(cx + 6 * s)} ${f(gy - 12 * s)} ${f(cx + 6 * s)} ${f(gy - 4 * s)} ${cx} ${f(gy)} C${f(cx - 6 * s)} ${f(gy - 4 * s)} ${f(cx - 6 * s)} ${f(gy - 12 * s)} ${cx} ${f(gy - 24 * s)} Z" fill="#fff2c0"/>`;
  const sparks = Array.from({ length:14 }, () => `<circle cx="${f(cx + (r() - .5) * 40 * s)}" cy="${f(gy - (50 + r() * 120) * s)}" r="${f((1 + r() * 1.6) * s)}" fill="${P.glow}" opacity="${f(.4 + r() * .5)}"/>`).join('');
  return `<circle cx="${cx}" cy="${f(gy - 20 * s)}" r="${f(120 * s)}" fill="url(#${P.id}h)" opacity=".8"/>${wagon(-120, true)}${wagon(-200, true)}${wagon(110, false)}${flames}${sparks}`;
}
// The Iron Coffin: a great riveted iron hull nose-down in the forest, smoke still going up from it.
function wreck(cx, gy, s, P, r){
  const smoke = Array.from({ length:10 }, (_, i) => `<circle cx="${f(cx + (60 - i * 14 + (r() - .5) * 20) * s)}" cy="${f(gy - (110 + i * 30) * s)}" r="${f((14 + i * 6) * s)}" fill="#000" opacity="${f(.28 - i * .022)}"/>`).join('');
  // the hull lies across the clearing, its nose buried in the ground on the right, its tail and fins up on the left
  return `${smoke}<g fill="#050302" transform="rotate(14 ${cx} ${gy})"><path d="M${f(cx - 150 * s)} ${f(gy - 60 * s)} Q${f(cx - 170 * s)} ${f(gy - 20 * s)} ${f(cx - 150 * s)} ${f(gy + 14 * s)} L${f(cx + 100 * s)} ${f(gy + 14 * s)} Q${f(cx + 150 * s)} ${f(gy - 4 * s)} ${f(cx + 160 * s)} ${f(gy - 24 * s)} Q${f(cx + 150 * s)} ${f(gy - 50 * s)} ${f(cx + 100 * s)} ${f(gy - 60 * s)} Z"/>
    <path d="M${f(cx - 150 * s)} ${f(gy - 50 * s)} L${f(cx - 190 * s)} ${f(gy - 100 * s)} L${f(cx - 120 * s)} ${f(gy - 56 * s)} Z M${f(cx - 60 * s)} ${f(gy - 58 * s)} L${f(cx - 40 * s)} ${f(gy - 96 * s)} L${f(cx - 20 * s)} ${f(gy - 58 * s)} Z"/>
    <rect x="${f(cx + 20 * s)}" y="${f(gy - 90 * s)}" width="${f(16 * s)}" height="${f(32 * s)}"/></g>
    <g transform="rotate(14 ${cx} ${gy})">${Array.from({ length:14 }, (_, i) => `<circle cx="${f(cx + (-130 + i * 18) * s)}" cy="${f(gy - 50 * s)}" r="${f(1.8 * s)}" fill="${P.accent}" opacity=".55"/>`).join('')}
      <path d="M${f(cx - 130 * s)} ${f(gy - 16 * s)} L${f(cx + 110 * s)} ${f(gy - 16 * s)}" stroke="${P.accent}" stroke-width="${f(1.4 * s)}" opacity=".4"/>
      ${[-80, -30, 20, 70].map(x => `<circle cx="${f(cx + x * s)}" cy="${f(gy - 30 * s)}" r="${f(5 * s)}" fill="${P.glow}" opacity=".7"/>`).join('')}
      <circle cx="${f(cx + 40 * s)}" cy="${f(gy - 30 * s)}" r="${f(70 * s)}" fill="url(#${P.id}h)" opacity=".7"/></g>
    ${Array.from({ length:6 }, (_, i) => { const x = cx + (-200 + i * 70) * s; return `<path d="M${f(x)} ${f(gy + 6 * s)} L${f(x + (r() - .5) * 60 * s)} ${f(gy - (30 + r() * 50) * s)}" stroke="#050302" stroke-width="${f(5 * s)}"/>`; }).join('')}`;
}
// Old Bonegrinder: a windmill on its knoll, the sails stopped at a slant, one window lit.
function mill(cx, gy, s, P){
  const hub = [cx, gy - 120 * s], sail = a => { const c = Math.cos(a), sn = Math.sin(a), L = 110 * s, Wd = 16 * s;
    return `<path d="M${f(hub[0])} ${f(hub[1])} L${f(hub[0] + c * L)} ${f(hub[1] + sn * L)} L${f(hub[0] + c * L - sn * Wd)} ${f(hub[1] + sn * L + c * Wd)} L${f(hub[0] + c * 20 * s - sn * Wd)} ${f(hub[1] + sn * 20 * s + c * Wd)} Z"/>`; };
  return `<g fill="#06040a"><path d="M${f(cx - 200 * s)} ${f(gy + 10 * s)} Q${cx} ${f(gy - 50 * s)} ${f(cx + 200 * s)} ${f(gy + 10 * s)} Z"/><path d="M${f(cx - 34 * s)} ${f(gy - 26 * s)} L${f(cx - 24 * s)} ${f(gy - 120 * s)} L${f(cx + 24 * s)} ${f(gy - 120 * s)} L${f(cx + 34 * s)} ${f(gy - 26 * s)} Z"/>
    <path d="M${f(cx - 30 * s)} ${f(gy - 118 * s)} Q${cx} ${f(gy - 160 * s)} ${f(cx + 30 * s)} ${f(gy - 118 * s)} Z"/>${[.5, 2.07, 3.64, 5.21].map(sail).join('')}<circle cx="${f(hub[0])}" cy="${f(hub[1])}" r="${f(7 * s)}"/></g>
    <rect x="${f(cx - 6 * s)}" y="${f(gy - 80 * s)}" width="${f(10 * s)}" height="${f(14 * s)}" fill="${P.glow}"/><circle cx="${f(cx - 1 * s)}" cy="${f(gy - 73 * s)}" r="${f(24 * s)}" fill="url(#${P.id}h)"/>`;
}
// Vallaki: a palisade of sharpened stakes, the gate and its two towers, roofs and a steeple behind, lanterns along the wall.
function walledTown(cx, gy, s, P, r){
  const stakes = Array.from({ length:60 }, (_, i) => { const x = cx + (-300 + i * 10) * s, h = (46 + r() * 8) * s; return `<path d="M${f(x)} ${gy} V${f(gy - h)} L${f(x + 5 * s)} ${f(gy - h - 9 * s)} L${f(x + 10 * s)} ${f(gy - h)} V${gy} Z"/>`; }).join('');
  const roofs = [-240, -170, -100, 70, 140, 210].map(x => { const w = (40 + r() * 24) * s, h = (66 + r() * 30) * s, X = cx + x * s; return `<path d="M${f(X)} ${gy} V${f(gy - h)} L${f(X + w / 2)} ${f(gy - h - 24 * s)} L${f(X + w)} ${f(gy - h)} V${gy} Z"/>`; }).join('');
  const lanterns = Array.from({ length:9 }, (_, i) => `<circle cx="${f(cx + (-280 + i * 70) * s)}" cy="${f(gy - 40 * s)}" r="${f(3 * s)}" fill="${P.glow}"/>`).join('');
  return `<g fill="#06050a">${roofs}<rect x="${f(cx - 10 * s)}" y="${f(gy - 170 * s)}" width="${f(22 * s)}" height="${f(170 * s)}"/><path d="M${f(cx - 14 * s)} ${f(gy - 170 * s)} L${f(cx + 1 * s)} ${f(gy - 220 * s)} L${f(cx + 16 * s)} ${f(gy - 170 * s)} Z"/></g>
    <g fill="#030205">${stakes}<rect x="${f(cx - 50 * s)}" y="${f(gy - 96 * s)}" width="${f(26 * s)}" height="${f(96 * s)}"/><rect x="${f(cx + 24 * s)}" y="${f(gy - 96 * s)}" width="${f(26 * s)}" height="${f(96 * s)}"/>
    <path d="M${f(cx - 54 * s)} ${f(gy - 96 * s)} l${f(17 * s)} ${f(-22 * s)} l${f(17 * s)} ${f(22 * s)} Z M${f(cx + 20 * s)} ${f(gy - 96 * s)} l${f(17 * s)} ${f(-22 * s)} l${f(17 * s)} ${f(22 * s)} Z"/></g>
    <path d="M${f(cx - 24 * s)} ${gy} V${f(gy - 34 * s)} a${f(24 * s)} ${f(24 * s)} 0 0 1 ${f(48 * s)} 0 V${gy} Z" fill="${P.glow}" opacity=".5"/>${lanterns}`;
}
// Saint Andral's: a church with a great round window burning, a graveyard of crosses before it.
function church(cx, gy, s, P, r){
  const crosses = Array.from({ length:12 }, () => { const x = cx + (-260 + r() * 520) * s, y = gy + (4 + r() * 20) * s, h = (16 + r() * 10) * s, t = (r() - .5) * 18;
    return `<g transform="rotate(${f(t)} ${f(x)} ${f(y)})"><rect x="${f(x - 2 * s)}" y="${f(y - h)}" width="${f(4 * s)}" height="${f(h)}"/><rect x="${f(x - 7 * s)}" y="${f(y - h * .75)}" width="${f(14 * s)}" height="${f(3.5 * s)}"/></g>`; }).join('');
  const rose = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<path d="M${cx} ${f(gy - 92 * s)} L${f(cx + Math.cos(a) * 18 * s)} ${f(gy - 92 * s + Math.sin(a) * 18 * s)}" stroke="#05060a" stroke-width="${f(2.4 * s)}"/>`; }).join('');
  return `<g fill="#05060a"><rect x="${f(cx - 60 * s)}" y="${f(gy - 70 * s)}" width="${f(120 * s)}" height="${f(72 * s)}"/><path d="M${f(cx - 66 * s)} ${f(gy - 70 * s)} L${cx} ${f(gy - 130 * s)} L${f(cx + 66 * s)} ${f(gy - 70 * s)} Z"/>
    <rect x="${f(cx + 60 * s)}" y="${f(gy - 160 * s)}" width="${f(34 * s)}" height="${f(162 * s)}"/><path d="M${f(cx + 56 * s)} ${f(gy - 160 * s)} L${f(cx + 77 * s)} ${f(gy - 220 * s)} L${f(cx + 98 * s)} ${f(gy - 160 * s)} Z"/>
    <rect x="${f(cx + 76 * s)}" y="${f(gy - 246 * s)}" width="${f(3 * s)}" height="${f(30 * s)}"/><rect x="${f(cx + 68 * s)}" y="${f(gy - 236 * s)}" width="${f(19 * s)}" height="${f(3 * s)}"/>${crosses}</g>
    <circle cx="${cx}" cy="${f(gy - 92 * s)}" r="${f(60 * s)}" fill="url(#${P.id}h)"/><circle cx="${cx}" cy="${f(gy - 92 * s)}" r="${f(19 * s)}" fill="${P.glow}"/>${rose}
    <path d="M${f(cx - 10 * s)} ${gy} V${f(gy - 30 * s)} a${f(10 * s)} ${f(10 * s)} 0 0 1 ${f(20 * s)} 0 V${gy} Z" fill="${P.glow}" opacity=".55"/>`;
}
// The Gates of Barovia: two great pillars, their headless watchers, the iron gates standing half open on the road.
function gates(cx, gy, s, P){
  const pillar = x => `<rect x="${f(cx + (x - 16) * s)}" y="${f(gy - 150 * s)}" width="${f(32 * s)}" height="${f(152 * s)}"/><rect x="${f(cx + (x - 20) * s)}" y="${f(gy - 158 * s)}" width="${f(40 * s)}" height="${f(10 * s)}"/>
    <path d="M${f(cx + (x - 12) * s)} ${f(gy - 158 * s)} L${f(cx + (x - 10) * s)} ${f(gy - 200 * s)} L${f(cx + (x - 18) * s)} ${f(gy - 214 * s)} L${f(cx + (x + 14) * s)} ${f(gy - 214 * s)} L${f(cx + (x + 10) * s)} ${f(gy - 200 * s)} L${f(cx + (x + 12) * s)} ${f(gy - 158 * s)} Z"/>`;
  const bars = (x0, dir) => Array.from({ length:6 }, (_, i) => { const x = cx + (x0 + dir * i * 9) * s; return `<rect x="${f(x)}" y="${f(gy - 110 * s)}" width="${f(2.6 * s)}" height="${f(110 * s)}"/><path d="M${f(x - 2 * s)} ${f(gy - 110 * s)} l${f(3.3 * s)} ${f(-9 * s)} l${f(3.3 * s)} ${f(9 * s)} Z"/>`; }).join('');
  return `<g fill="#050506">${pillar(-90)}${pillar(90)}<g transform="rotate(-6 ${f(cx - 74 * s)} ${gy})">${bars(-70, 1)}<rect x="${f(cx - 74 * s)}" y="${f(gy - 80 * s)}" width="${f(52 * s)}" height="${f(3 * s)}"/></g>
    <g transform="rotate(14 ${f(cx + 74 * s)} ${gy})">${bars(68, -1)}<rect x="${f(cx + 22 * s)}" y="${f(gy - 80 * s)}" width="${f(52 * s)}" height="${f(3 * s)}"/></g>
    <path d="M${f(cx - 40 * s)} ${f(gy + 2 * s)} L${f(cx - 140 * s)} ${f(gy + 200 * s)} L${f(cx + 140 * s)} ${f(gy + 200 * s)} L${f(cx + 40 * s)} ${f(gy + 2 * s)} Z" opacity=".5"/></g>`;
}
// The crossroads: a gallows with its rope, a leaning signpost with four arms.
function crossroads(cx, gy, s, P){
  return `<g fill="#050302" stroke="#050302" stroke-linecap="round"><rect x="${f(cx - 70 * s)}" y="${f(gy - 160 * s)}" width="${f(10 * s)}" height="${f(162 * s)}" stroke="none"/><rect x="${f(cx - 74 * s)}" y="${f(gy - 162 * s)}" width="${f(110 * s)}" height="${f(9 * s)}" stroke="none"/>
    <path d="M${f(cx - 60 * s)} ${f(gy - 124 * s)} L${f(cx - 26 * s)} ${f(gy - 156 * s)}" stroke-width="${f(5 * s)}" fill="none"/><path d="M${f(cx + 24 * s)} ${f(gy - 154 * s)} L${f(cx + 24 * s)} ${f(gy - 96 * s)}" stroke-width="${f(1.6 * s)}" fill="none"/>
    <circle cx="${f(cx + 24 * s)}" cy="${f(gy - 88 * s)}" r="${f(8 * s)}" fill="none" stroke-width="${f(1.8 * s)}"/>
    <g transform="rotate(6 ${f(cx + 120 * s)} ${gy})"><rect x="${f(cx + 116 * s)}" y="${f(gy - 110 * s)}" width="${f(7 * s)}" height="${f(112 * s)}" stroke="none"/>
      <path d="M${f(cx + 122 * s)} ${f(gy - 100 * s)} h${f(50 * s)} l${f(8 * s)} ${f(6 * s)} l${f(-8 * s)} ${f(6 * s)} h${f(-50 * s)} Z M${f(cx + 116 * s)} ${f(gy - 80 * s)} h${f(-46 * s)} l${f(-8 * s)} ${f(6 * s)} l${f(8 * s)} ${f(6 * s)} h${f(46 * s)} Z M${f(cx + 122 * s)} ${f(gy - 58 * s)} h${f(40 * s)} l${f(7 * s)} ${f(5 * s)} l${f(-7 * s)} ${f(5 * s)} h${f(-40 * s)} Z" stroke="none"/></g></g>
    <circle cx="${f(cx - 110 * s)}" cy="${f(gy - 20 * s)}" r="${f(30 * s)}" fill="url(#${P.id}h)" opacity=".7"/><circle cx="${f(cx - 110 * s)}" cy="${f(gy - 20 * s)}" r="${f(3 * s)}" fill="${P.glow}"/>`;
}
// The Mist Wall: nothing but the road running into a white that does not end.
function mistWall(cx, gy, s, P, r){
  const banks = Array.from({ length:9 }, (_, i) => `<ellipse cx="${f(cx + (r() - .5) * 500 * s)}" cy="${f(gy - (20 + i * 22) * s)}" rx="${f((220 + r() * 200) * s)}" ry="${f((30 + r() * 30) * s)}" fill="${P.mist}" opacity="${f(.16 + r() * .12)}"/>`).join('');
  return `<path d="M${f(cx - 30 * s)} ${f(gy + 200 * s)} L${f(cx - 6 * s)} ${gy} L${f(cx + 6 * s)} ${gy} L${f(cx + 30 * s)} ${f(gy + 200 * s)} Z" fill="#0a0b0e" opacity=".7"/>
    <g filter="url(#${P.id}b)">${banks}<ellipse cx="${cx}" cy="${f(gy - 90 * s)}" rx="${f(420 * s)}" ry="${f(120 * s)}" fill="${P.mist}" opacity=".3"/></g>
    <g filter="url(#${P.id}b)" opacity=".8"><ellipse cx="${cx}" cy="${f(gy - 60 * s)}" rx="${f(260 * s)}" ry="${f(80 * s)}" fill="#fff" opacity=".25"/></g>`;
}
// the far-off castle that watches every other poster from its rock
const farCastle = (x, y, s) => `<g fill="#000" opacity=".55"><path d="M${f(x - 18 * s)} ${f(y)} l${f(4 * s)} ${f(-24 * s)} l${f(3 * s)} 0 l${f(2 * s)} ${f(-14 * s)} l${f(2 * s)} ${f(14 * s)} l${f(6 * s)} 0 l${f(2 * s)} ${f(-30 * s)} l${f(2 * s)} ${f(30 * s)} l${f(5 * s)} 0 l${f(4 * s)} ${f(24 * s)} Z"/></g>`;

const LANDMARK = { castle, tower, beacon:hall, abbey, winery, marsh, hill:hillTree, depths, lake:village, village, inn, house:narrowHouse, cellar:depths, camp, wreck, mill, town:walledTown, church, warrens:depths, gates, crossroads, mists:mistWall };
const UNDER = new Set(['depths', 'cellar', 'warrens']);   // below ground: no sky, a shaft of light from above

/* The poster. scene: a PALETTES key; title, sub (a line under it), kicker (small, above: "Session 11"); w×h in px. */
export function posterSVG({ scene = 'village', title = '', sub = '', kicker = '', seed = 1, w = 1600, h = 900, bare = false, mood = '' } = {}){
  const id = `p${hash(`${scene}${seed}${title}${w}x${h}`) % 1e6}`, P = { ...(PALETTES[scene] || PALETTES.village), id }, r = rng(hash(`${scene}|${seed}`)), W = w, H = h;
  const gy = H * (UNDER.has(scene) ? .62 : .66);   // the ground line the landmark stands on
  const under = UNDER.has(scene);   // below the lake: no sky, a shaft of light from the hole above
  const moonX = W * (.18 + r() * .2), moonY = H * (.16 + r() * .08), moonR = H * .085;
  const stars = under ? '' : Array.from({ length:90 }, () => `<circle cx="${f(r() * W)}" cy="${f(r() * H * .45)}" r="${f(.4 + r() * 1.1)}" fill="#fff" opacity="${f(.15 + r() * .5)}"/>`).join('');
  const lmX = W * (scene === 'lake' ? .7 : .62);
  const ridges = P.ridges.map((c, i) => { const R = ridge(r, { W, H, y:H * (.44 + i * .08), rough:H * (.2 - i * .035) });
    const trees = !under && scene !== 'marsh' && i >= 1 && i <= 2 ? pines(r, R, { W, count:i === 1 ? 70 : 34, size:H * (i === 1 ? .03 : .05), color:P.ridges[Math.min(3, i + 1)], skip:x => Math.abs(x - lmX) < W * .16 }) : '';
    return `<path d="${R.d}" fill="${c}"/>${trees}${i < 3 ? `<rect x="0" y="${f(H * (.47 + i * .08))}" width="${W}" height="${f(H * .05)}" fill="${P.mist}" opacity="${f(.14 - i * .03)}" filter="url(#${id}b)"/>` : ''}`; }).join('');
  const water = ['lake', 'tower', 'marsh', 'camp', ...UNDER].includes(scene)
    ? `<rect x="0" y="${f(gy + 4)}" width="${W}" height="${f(H - gy)}" fill="url(#${id}w)"/>` + Array.from({ length:26 }, () => { const y = gy + 10 + r() * (H - gy - 20), x = r() * W, l = 30 + r() * 160; return `<rect x="${f(x)}" y="${f(y)}" width="${f(l)}" height="1.4" fill="${P.moon}" opacity="${f(.08 + r() * .2)}"/>`; }).join('')
      + (under ? '' : Array.from({ length:18 }, (_, i) => { const y = gy + 8 + i * (H - gy) / 18, wd = moonR * (1.6 - i * .06) * (.5 + r() * .7); return `<rect x="${f(moonX - wd / 2 + (r() - .5) * moonR * .4)}" y="${f(y)}" width="${f(wd)}" height="${f(1.5 + r() * 2)}" fill="${P.moon}" opacity="${f(.5 - i * .025)}"/>`; }).join(''))
    : '';
  const lm = (LANDMARK[scene] || village)(lmX, gy, H / 900 * ({ castle:1.7, marsh:1.9, village:1.6, lake:1.6, inn:1.6, camp:1.5, mill:1.6, church:1.5, wreck:2.1, gates:1.4, crossroads:1.5, mists:1.5, house:1.45 }[scene] || 1.35), P, r);
  const far = scene === 'castle' || under ? '' : farCastle(W * (.86 + r() * .06), H * .47, H / 900 * 1.2);
  const mistFront = Array.from({ length:5 }, (_, i) => `<ellipse cx="${f(r() * W)}" cy="${f(gy + (i - 1) * H * .03)}" rx="${f(W * (.25 + r() * .2))}" ry="${f(H * .03)}" fill="${P.mist}" opacity="${f(.1 + r() * .1)}" filter="url(#${id}b)"/>`).join('');
  const titleSize = Math.min(H * .11, W * 1.25 / Math.max(10, title.length));   // (long titles shrink to fit inside the frame)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}"${bare ? ' preserveAspectRatio="xMidYMax slice"' : ''}>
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
${mood ? moodLayer(mood, W, H, seed, id) : ''}
<rect width="${W}" height="${H}" fill="url(#${id}v)"/>
<rect width="${W}" height="${H}" filter="url(#${id}g)" opacity=".14" style="mix-blend-mode:overlay"/>
${bare ? '' : `<rect y="${f(H * .66)}" width="${W}" height="${f(H * .34)}" fill="url(#${id}f)"/>
<rect x="${f(W * .02)}" y="${f(H * .03)}" width="${f(W * .96)}" height="${f(H * .94)}" fill="none" stroke="${P.title}" stroke-opacity=".55" stroke-width="${f(H * .003)}"/>
<rect x="${f(W * .028)}" y="${f(H * .042)}" width="${f(W * .944)}" height="${f(H * .916)}" fill="none" stroke="${P.title}" stroke-opacity=".25" stroke-width="1"/>
<g font-family="'Cormorant Garamond',Georgia,'Times New Roman',serif" text-anchor="middle" filter="url(#${id}t)">
  ${kicker ? `<text x="${W / 2}" y="${f(H * .74)}" fill="${P.accent}" font-size="${f(H * .03)}" letter-spacing="${f(H * .012)}">${esc(String(kicker).toUpperCase())}</text>` : ''}
  <text x="${W / 2}" y="${f(H * .84)}" fill="${P.title}" font-size="${f(titleSize)}" font-weight="700" letter-spacing="${f(titleSize * .06)}">${esc(String(title).toUpperCase())}</text>
  ${sub ? `<text x="${W / 2}" y="${f(H * .91)}" fill="${P.title}" fill-opacity=".8" font-size="${f(H * .036)}" font-style="italic">${esc(sub)}</text>` : ''}
</g>
`}
</svg>`;
}

// 🏰 The cover: the castle on its crag under the moon, with no frame and no title, to stand behind the threshold
// (the start page) and the TV's join card. It fills whatever box it is put in, anchored at the bottom.
export function coverSVG({ w = 1600, h = 900 } = {}){ return posterSVG({ scene:'castle', seed:13, w, h, bare:true }); }

// A poster for a card or a screen message that names a session by number (each device draws its own: nothing but
// the number crosses the network). Returns '' for a number that isn't a session.
export function posterForNumber(sessions, n, size){ const s = sessions.find(x => x.n === +n); return s ? sessionPoster(s, size) : ''; }

// A session's own poster: its title split at the dash into the title and the line under it.
export function sessionPoster(session, { w, h } = {}){
  const [title, sub] = String(session?.title || '').split(/\s+[—–-]\s+/);
  return posterSVG({ scene:sceneFor(session), title:title || '', sub:sub || '', kicker:`Session ${session?.n ?? ''}`, seed:(session?.n ?? 0) + 7, w, h });
}

// A place in the valley as a painted vista (the Valley's arrivals, the Wanderer's first sight of somewhere): its kind picks
// the scene; Krezk is the abbey's, Argynvostholt the beacon's. Same place → the same picture everywhere.
const PLACE_SCENE = { mists:'mists', gates:'gates', village:'village', crossroads:'crossroads', castle:'castle', coffin:'wreck', camp:'camp', mill:'mill',
  town:'town', lake:'lake', ruin:'beacon', swamp:'marsh', vineyard:'winery', hill:'hill', tower:'tower' };
const PLACE_BY_ID = { krezk:'abbey', argyn:'beacon' };
export const sceneForPlace = place => PLACE_BY_ID[place?.id] || PLACE_SCENE[place?.kind] || 'village';
// mood: the place's mood from the campaign (engine/place-mood.js), painted over the vista
export function placePoster(place, { w = 1600, h = 900, kicker = 'The valley of Barovia', sub = '', mood = '' } = {}){
  if (!place) return '';
  return posterSVG({ scene:sceneForPlace(place), title:String(place.name || '').replace(/^The /, ''), sub, kicker, seed:hash(place.id) % 997 + 3, w, h, mood:MOODS.includes(mood) ? mood : '' });
}
