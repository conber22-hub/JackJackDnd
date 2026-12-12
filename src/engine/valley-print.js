// 🖨 The valley of Barovia as a map to print and pin up for the real table: ink on old parchment, the way a
// surveyor who never came back might have drawn it. Mountains hatched round the rim, the Svalich woods as little
// trees, the river and the lakes, roads drawn by kind (a road solid, a path dashed, a trail dotted), each place with
// its ink picture (map-icons.js) and its name in a ribbon, Castle Ravenloft on its pillar, a compass rose, a title
// cartouche, and the Mist Wall closing the edges. The DM's copy shows everything; the players' copy shows only the
// places they have been, with a question mark where a road leads somewhere they have only heard of. Prints on one
// landscape Letter page, or across four (2 by 2) to tape together as a poster. Pure: strings only.
import { VALLEY_PLACES, VALLEY_ROADS } from '../data/barovia-map.js';
import { mapIcon } from './map-icons.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const f = n => Math.round(n * 100) / 100;
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const INK = '#3a2a1e', PAPER = '#efe2c4';
const W = 100, H = 64;
const byId = id => VALLEY_PLACES.find(p => p.id === id);

// what a copy shows: every place for the DM; for the players, where they have been and the places next door to it
export function shownPlaces(visited, player){
  if (!player) return { places:new Set(VALLEY_PLACES.map(p => p.id)), known:new Set(VALLEY_PLACES.map(p => p.id)) };
  const been = new Set(visited || []);
  const near = new Set([...been]);
  for (const r of VALLEY_ROADS){ if (been.has(r.a)) near.add(r.b); if (been.has(r.b)) near.add(r.a); }
  return { places:near, known:been };
}

function road(r, ink){
  const a = byId(r.a), b = byId(r.b); if (!a || !b) return '';
  const h = hash(r.id), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const bend = ((h % 100) / 100 - .5) * Math.min(4, L * .22);
  const c = `${f(mx - dy / L * bend)} ${f(my + dx / L * bend)}`;
  const dash = r.way === 'path' ? ' stroke-dasharray=".9 .55"' : r.way === 'trail' ? ' stroke-dasharray=".18 .5"' : '';
  const wd = r.way === 'road' ? .42 : r.way === 'path' ? .3 : .3;
  return `<path d="M${a.x} ${a.y} Q${c} ${b.x} ${b.y}" fill="none" stroke="${ink}" stroke-width="${wd}" stroke-linecap="round"${dash}/>`;
}

// a mountain as an ink peak with hatching down its shadowed side
const peak = (x, y, s, r) => {
  let d = `<path d="M${f(x - 3 * s)} ${f(y + 2.4 * s)} L${f(x)} ${f(y - 2.6 * s)} L${f(x + 3 * s)} ${f(y + 2.4 * s)}" fill="${PAPER}" stroke="${INK}" stroke-width=".22" stroke-linejoin="round"/>`;
  for (let i = 1; i <= 4; i++){ const t = i / 5; d += `<path d="M${f(x + t * 3 * s * .9)} ${f(y - 2.6 * s + t * 5 * s)} L${f(x + t * 1.4 * s)} ${f(y + 2.4 * s - .2)}" stroke="${INK}" stroke-width=".1" opacity=".7"/>`; }
  if (r() < .5) d += `<path d="M${f(x - .7 * s)} ${f(y - 1.4 * s)} L${f(x)} ${f(y - 2.6 * s)} L${f(x + .6 * s)} ${f(y - 1.5 * s)}" fill="none" stroke="${INK}" stroke-width=".12"/>`;
  return d;
};
const tree = (x, y) => `<path d="M${f(x)} ${f(y - 1.1)} l.75 1.5 h-1.5 z M${f(x)} ${f(y + .4)} v.45" fill="${PAPER}" stroke="${INK}" stroke-width=".12" stroke-linejoin="round"/>`;

/* THE ROAD SO FAR — the party's own way across the valley, day by day (game/overworld.js keeps where each day ended in
   valley.days). Days the same place ran on fold into one stop. Before the valley kept days, the order places were first
   reached stands in, with no day numbers. */
export function journeyRoute(days, visited = []){
  const known = id => VALLEY_PLACES.some(p => p.id === id), out = [];
  const list = Object.entries(days && typeof days === 'object' ? days : {}).map(([d, id]) => ({ day:+d, id:String(id) }))
    .filter(e => Number.isInteger(e.day) && e.day > 0 && known(e.id)).sort((a, b) => a.day - b.day);
  if (list.length >= 2){ for (const e of list) if (out.at(-1)?.id !== e.id) out.push(e); return out; }
  for (const id of visited || []) if (known(id) && out.at(-1)?.id !== id) out.push({ day:null, id });
  return out;
}

// The line under the title: how long they have been in the valley.
export const roadSub = V => { const d = Math.max(1, +V?.day || 1); return `${d} day${d === 1 ? '' : 's'} in the valley, and counting`; };

// The route in red ink over the map: a dashed line from stop to stop, bowed a little so a road walked twice shows
// twice, small boot prints at the middle of each stretch, and each stop's day in a wax dot.
export function routeOverlay(route){
  if (!Array.isArray(route) || route.length < 2) return '';
  const RED = '#8a1418', parts = [];
  route.forEach((e, i) => {
    if (!i) return;
    const a = byId(route[i - 1].id), b = byId(e.id); if (!a || !b) return;
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, bend = (i % 2 ? 1 : -1) * Math.min(3, L * .18);
    const cx = (a.x + b.x) / 2 - dy / L * bend, cy = (a.y + b.y) / 2 + dx / L * bend;
    parts.push(`<path d="M${f(a.x)} ${f(a.y)} Q${f(cx)} ${f(cy)} ${f(b.x)} ${f(b.y)}" fill="none" stroke="${RED}" stroke-width=".45" stroke-dasharray="1.1 .6" stroke-linecap="round" opacity=".9"/>`);
    // boot prints near the bend, pointing the way they went
    const mx = (a.x + 2 * cx + b.x) / 4, my = (a.y + 2 * cy + b.y) / 4, ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    parts.push(`<g transform="translate(${f(mx)} ${f(my)}) rotate(${f(ang + 90)})" fill="${RED}" opacity=".8"><ellipse cx="-.35" cy=".2" rx=".22" ry=".42"/><ellipse cx=".35" cy="-.45" rx=".22" ry=".42"/></g>`);
  });
  // one dot a place: a place come back to carries all its days ("8, 11") in a longer seal
  const stops = new Map();
  for (const e of route){ if (!stops.has(e.id)) stops.set(e.id, []); if (e.day != null) stops.get(e.id).push(e.day); }
  const lastId = route.at(-1).id;
  for (const [id, ds] of stops){
    const p = byId(id); if (!p) continue;
    const txt = ds.slice(-3).join(', '), fs = 1.1, half = ds.length > 1 ? Math.max(1.1, txt.length * fs * .3 + .4) : (id === lastId ? 1.35 : 1.1);
    const r = id === lastId ? 1.35 : 1.1;
    parts.push(`<g transform="translate(${f(p.x + 2.3 + (half - r))} ${f(p.y - 2.3)})"><rect x="${f(-half)}" y="${f(-r)}" width="${f(half * 2)}" height="${f(r * 2)}" rx="${f(r)}" fill="${RED}" stroke="#5a0a0c" stroke-width=".15"/>`
      + (ds.length ? `<text y=".42" text-anchor="middle" font-size="${f(ds.some(d => d > 99) ? .85 : fs)}" font-family="Georgia,serif" font-weight="bold" fill="#f4e4c8">${txt}</text>` : `<circle r=".35" fill="#f4e4c8"/>`) + `</g>`);
  }
  return `<g class="route">${parts.join('')}</g>`;
}

// The map as one SVG in the 100 by 64 valley the app uses. { visited, at, player, route }
export function valleyPosterSVG({ visited = [], at, player = false, title = 'The Valley of Barovia', route = null, sub = '' } = {}){
  const { places, known } = shownPlaces(visited, player);
  const r = rng(1771);
  const parts = [];
  // the paper: a warm sheet with darker edges and a few old stains
  parts.push(`<defs><radialGradient id="vpPaper" cx="50%" cy="48%" r="72%"><stop offset="55%" stop-color="${PAPER}"/><stop offset="100%" stop-color="#cdb98e"/></radialGradient>
    <radialGradient id="vpStain"><stop offset="0" stop-color="#a88a5a" stop-opacity=".18"/><stop offset=".8" stop-color="#a88a5a" stop-opacity=".1"/><stop offset="1" stop-color="#a88a5a" stop-opacity="0"/></radialGradient>
    <radialGradient id="vpMist" cx="50%" cy="50%" r="66%"><stop offset="70%" stop-color="#ffffff" stop-opacity="0"/><stop offset="100%" stop-color="#ffffff" stop-opacity=".75"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#vpPaper)"/>`);
  for (const [x, y, rad] of [[22, 46, 6], [70, 12, 4.5], [88, 50, 5], [10, 8, 3.5]]) parts.push(`<circle cx="${x}" cy="${y}" r="${rad}" fill="url(#vpStain)"/>`);
  // mountains round the rim, a few inside
  const peaks = [[8, 6, 1], [15, 4, 1.2], [23, 6.5, .9], [50, 4.5, 1], [57, 7.5, .8], [76, 5, 1.1], [84, 8.5, .9], [92, 12.5, 1], [11, 58, 1], [44, 59.5, .9], [62, 57, 1.1], [86, 56, 1], [96, 47, .9], [3, 40, 1.1], [2.5, 24, .9], [70, 54, .8], [53, 52, .7]];
  // the woods
  for (let i = 0; i < 230; i++){ const x = 4 + r() * 92, y = 5 + r() * 54;
    if (VALLEY_PLACES.some(p => Math.hypot(p.x - x, p.y - y) < 4.2) || peaks.some(([px, py]) => Math.hypot(px - x, py - y) < 4) || Math.hypot(x - 29, (y - 20) * 1.7) < 8) continue;
    parts.push(tree(x, y)); }
  parts.push(peaks.map(([x, y, s]) => peak(x, y, s, r)).join(''));
  // the river and the lakes, with ripple lines
  parts.push(`<path d="M94 42 Q80 39 69 35 T56 37 T44 43 T37 48 T30 52 T26 56" fill="none" stroke="#5a7088" stroke-width=".7" stroke-linecap="round"/><path d="M94 42 Q80 39 69 35 T56 37 T44 43 T37 48 T30 52 T26 56" fill="none" stroke="${INK}" stroke-width=".12" stroke-dasharray="2 1.2" transform="translate(0 .55)"/>`);
  parts.push(`<ellipse cx="29" cy="20" rx="6.5" ry="3.6" fill="#c8d0c8" stroke="${INK}" stroke-width=".22"/><ellipse cx="26.5" cy="56.5" rx="3.5" ry="2" fill="#c8d0c8" stroke="${INK}" stroke-width=".2"/>`);
  for (const [x, y, w] of [[26, 19, 3], [30, 21.4, 2.6], [25.5, 56.4, 1.6]]) parts.push(`<path d="M${x} ${y} q${w / 4} -.35 ${w / 2} 0 t${w / 2} 0" fill="none" stroke="#5a7088" stroke-width=".12"/>`);
  // roads: the DM's copy all of them; the players' only those touching a place they have been
  for (const rd of VALLEY_ROADS){
    if (player && !(known.has(rd.a) || known.has(rd.b))) continue;
    parts.push(road(rd, INK));
  }
  // places
  for (const p of VALLEY_PLACES){
    if (!places.has(p.id) || p.id === 'castle') continue;
    const unknown = player && !known.has(p.id);
    if (unknown){ parts.push(`<g transform="translate(${p.x} ${p.y})"><circle r="1.6" fill="${PAPER}" stroke="${INK}" stroke-width=".18" stroke-dasharray=".4 .3"/><text y=".75" text-anchor="middle" font-size="2.2" fill="${INK}" font-family="Georgia,serif">?</text></g>`); continue; }
    const lab = p.lab === 'n' ? { y:-3.3, a:'middle' } : p.lab === 'w' ? { x:-2.8, y:.7, a:'end' } : { y:4.6, a:'middle' };
    const name = esc(p.name.replace(/^The /, ''));
    parts.push(`<g transform="translate(${p.x} ${p.y})"><circle r="2.2" fill="${PAPER}" stroke="${INK}" stroke-width=".24"/>${mapIcon(p.kind, { ink:INK, cut:PAPER, scale:.3, weight:.7 })}`
      + `<text x="${lab.x || 0}" y="${lab.y}" text-anchor="${lab.a}" font-size="1.75" font-family="Georgia,serif" font-style="italic" fill="${INK}" stroke="${PAPER}" stroke-width=".55" paint-order="stroke">${name}</text>`
      + `${p.id === at ? `<circle r="3.1" fill="none" stroke="#8a1010" stroke-width=".22" stroke-dasharray=".5 .35"/>` : ''}</g>`);
  }
  // Castle Ravenloft on its pillar of rock: on every copy, because everyone in the valley can see it
  const C = byId('castle');
  parts.push(`<g transform="translate(${C.x} ${C.y})" fill="${INK}"><path d="M-4.4 4.6 L-2.4 -.5 L2.3 -.5 L4.2 4.6 Z" fill="#cdb98e" stroke="${INK}" stroke-width=".2"/>`
    + `<path d="M-1.6 -.5 V-3.4 H-1.25 V-3.9 H-.95 V-3.4 H-.6 V-3.8 H-.3 V-3.4 H.3 V-3.8 H.6 V-3.4 H.95 V-3.9 H1.25 V-3.4 H1.6 V-.5 Z M-1.9 -.5 V-4.6 L-1.55 -5.6 L-1.2 -4.6 V-.5 Z M1.2 -.5 V-4.4 L1.55 -5.3 L1.9 -4.4 V-.5 Z M-.35 -3.4 V-6.4 L0 -7.9 L.35 -6.4 V-3.4 Z"/>`
    + `<circle cy="-5.6" r=".22" fill="#b01818"/><text y="6.6" text-anchor="middle" font-size="2" font-family="Georgia,serif" font-weight="bold" fill="${INK}" stroke="${PAPER}" stroke-width=".55" paint-order="stroke">Castle Ravenloft</text>${at === 'castle' ? `<circle r="5" fill="none" stroke="#8a1010" stroke-width=".22" stroke-dasharray=".5 .35"/>` : ''}</g>`);
  // compass rose, bottom right
  parts.push(`<g transform="translate(88.5 47.5)" stroke="${INK}" stroke-width=".15"><circle r="3.2" fill="none"/><circle r="2.5" fill="none" stroke-dasharray=".25 .25"/>`
    + `<path d="M0 -4.2 L.7 0 L0 4.2 L-.7 0 Z" fill="${INK}"/><path d="M-4.2 0 L0 .6 L4.2 0 L0 -.6 Z" fill="${PAPER}"/><path d="M0 -4.2 L.7 0 L0 0 Z" fill="${PAPER}"/>`
    + `<text y="-4.7" text-anchor="middle" font-size="1.4" font-family="Georgia,serif" fill="${INK}" stroke="none">N</text></g>`);
  // the title cartouche, top left over the mountains
  parts.push(`<g transform="translate(15 49.5)"><path d="M-12 -3.6 H12 Q13.6 -3.6 13.6 -2 V2 Q13.6 3.6 12 3.6 H-12 Q-13.6 3.6 -13.6 2 V-2 Q-13.6 -3.6 -12 -3.6 Z" fill="${PAPER}" stroke="${INK}" stroke-width=".3"/>`
    + `<path d="M-12.6 -2.9 H12.6 V2.9 H-12.6 Z" fill="none" stroke="${INK}" stroke-width=".1"/>`
    + `<text y="-.2" text-anchor="middle" font-size="2.3" font-family="Georgia,serif" font-weight="bold" fill="${INK}">${esc(title)}</text>`
    + `<text y="2.1" text-anchor="middle" font-size="1.15" font-family="Georgia,serif" font-style="italic" fill="${INK}">${sub ? esc(sub) : player ? 'as far as we have walked it' : 'drawn for the one who keeps the dark'}</text></g>`);
  // a key to the roads
  parts.push(`<g transform="translate(73 59.5)" font-family="Georgia,serif" font-size="1.2" fill="${INK}"><path d="M0 0 h4" stroke="${INK}" stroke-width=".42"/><text x="4.6" y=".4">road</text>`
    + `<path d="M9 0 h4" stroke="${INK}" stroke-width=".3" stroke-dasharray=".9 .55"/><text x="13.6" y=".4">path</text><path d="M18 0 h4" stroke="${INK}" stroke-width=".3" stroke-dasharray=".18 .5" stroke-linecap="round"/><text x="22.6" y=".4">trail</text></g>`);
  if (route) parts.push(routeOverlay(route));
  parts.push(`<rect width="${W}" height="${H}" fill="url(#vpMist)"/><rect x=".6" y=".6" width="${W - 1.2}" height="${H - 1.2}" fill="none" stroke="${INK}" stroke-width=".35"/><rect x="1.3" y="1.3" width="${W - 2.6}" height="${H - 2.6}" fill="none" stroke="${INK}" stroke-width=".12"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="1000" height="640" role="img" aria-label="${esc(title)}">${parts.join('')}</svg>`;
}

export const VALLEY_PRINT_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:12px Georgia,serif;color:#3a2a1e}
  .pg{width:11in;height:8.5in;padding:.35in;display:flex;flex-direction:column;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .pg svg{flex:1;width:100%;height:100%}
  .pg p{margin:0 0 4px;font-size:10px;color:#6a5a4a}
  @page{size:letter landscape;margin:0}`;

// The page(s): the whole map on one landscape page, or ('poster') that page then the map across four pages with a
// little overlap to tape, each marked with where it goes.
export function valleyPrintPage(opts = {}, { poster = false } = {}){
  const svg = valleyPosterSVG(opts);
  const whole = `<section class="pg">${svg}</section>`;
  if (!poster) return whole;
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const tiles = [['top left', 0, 0], ['top right', 1, 0], ['bottom left', 0, 1], ['bottom right', 1, 1]].map(([name, i, j]) => {
    const x = i * 48, y = j * 30.5;
    return `<section class="pg"><p>${name}: trim the inner edges and tape the four pages together.</p><svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} 52 33.5" preserveAspectRatio="xMidYMid meet">${inner}</svg></section>`;
  });
  return whole + tiles.join('');
}
