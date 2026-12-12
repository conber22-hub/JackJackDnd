/* THE PARTY'S PLACE, PAINTED — their holding as a scene at dusk, built from what stands there: the walls they raised
   (a palisade of stakes, a stone wall, a ditch, a line of salt), the gate, the watchtower, the cottage, the hall,
   the bunkhouse, the stable and the sheds, the garden, the well, the Morninglord's shrine, the fire in the middle of
   a camp. What is being built stands in scaffolding. Work inside a building shows on it: smoke from the kitchen,
   sparks from the forge, a lamp in the library, a green glow at the alchemist's bench. The crew stand by the light,
   the wagons wait at the side, and far behind it all the castle keeps its one red window.
   estateSceneSVG({ kind, built, building, crew, wagons, raid, seed }, { w }). Pure: strings only. 640 by 300. */
import { MODULES } from '../data/holdings.js';
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 7; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const hashName = t => { let h = 2166136261; for (const c of String(t || '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const BY_NAME = Object.fromEntries(MODULES.map(m => [m.n, m.id]));
/* A summary from ui/estate.js lists modules by name (older ones have no id): turn either into ids. */
export const moduleIds = list => (list || []).map(m => typeof m === 'string' ? m : (m?.id || BY_NAME[m?.name])).filter(Boolean);
export const ESTATE_KINDS = ['camp', 'house', 'homestead', 'outpost', 'fort', 'keep'];

// back-row buildings, biggest first: each takes the next free slot
const BACK = ['hall', 'cottage', 'bunkhouse', 'storehouse', 'stable', 'wagon-shed'];
const SLOTS = [300, 160, 445, 48, 548];
const WIDE = { hall:170, cottage:120, bunkhouse:116, storehouse:86, stable:96, 'wagon-shed':100 };
const BASE = 214;

const scaffold = (x, w, h) => { const l = x - w / 2, t = BASE - h; let s = `<g opacity=".9"><rect x="${f(l)}" y="${f(t)}" width="${w}" height="${h}" fill="#1a140e" opacity=".5"/>`;
  for (let i = 0; i <= 4; i++) s += `<path d="M${f(l + i * w / 4)} ${BASE} V${f(t - 6)}" stroke="#8a6a3e" stroke-width="3"/>`;
  for (let j = 1; j <= 3; j++) s += `<path d="M${f(l - 4)} ${f(BASE - j * h / 3)} H${f(l + w + 4)}" stroke="#7a5a30" stroke-width="3"/>`;
  s += `<path d="M${f(l)} ${BASE} L${f(l + w / 2)} ${f(t)} M${f(l + w / 2)} ${BASE} L${f(l + w)} ${f(t)}" stroke="#6a4a28" stroke-width="2"/>`;
  return s + `<rect x="${f(l + w / 2 - 14)}" y="${f(t - 20)}" width="28" height="10" fill="#c8a060"/><path d="M${f(l + w / 2)} ${f(t - 10)} V${f(t - 2)}" stroke="#4a3a24" stroke-width="2"/></g>`; };

// a building: walls, a roof, windows lit by how comfortable the place is
function house(id, x, lit, r, deco){
  const w = WIDE[id] || 100, l = x - w / 2;
  const tall = id === 'hall' ? 78 : id === 'cottage' ? 60 : id === 'bunkhouse' ? 52 : 48;
  const t = BASE - tall, roofH = id === 'hall' ? 52 : id === 'storehouse' ? 26 : 38;
  const wall = id === 'hall' ? '#5a4a3a' : id === 'cottage' ? '#6a563e' : id === 'stable' || id === 'wagon-shed' ? '#4a3622' : '#55432e';
  const roof = id === 'hall' ? '#3a1e1a' : id === 'cottage' ? '#4a3a2a' : '#3a2e22';
  let s = `<rect x="${f(l)}" y="${f(t)}" width="${w}" height="${tall}" fill="${wall}"/>`;
  // timber frame
  for (let i = 1; i < 4; i++) s += `<path d="M${f(l + i * w / 4)} ${f(t)} V${BASE}" stroke="#2a1e12" stroke-width="3" opacity=".7"/>`;
  s += `<path d="M${f(l)} ${f(t + tall / 2)} H${f(l + w)}" stroke="#2a1e12" stroke-width="3" opacity=".6"/>`;
  s += `<path d="M${f(l - 10)} ${f(t)} L${f(x)} ${f(t - roofH)} L${f(l + w + 10)} ${f(t)} Z" fill="${roof}" stroke="#140c08" stroke-width="2"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M${f(l - 6 + i * (w + 12) / 5)} ${f(t - 2)} L${f(x - (w / 2 - i * w / 5) * .15)} ${f(t - roofH + 6)}" stroke="#1a0e0a" stroke-width="1.5" opacity=".5"/>`;
  if (id === 'stable' || id === 'wagon-shed'){
    s += `<rect x="${f(x - w * .3)}" y="${f(BASE - tall * .7)}" width="${f(w * .6)}" height="${f(tall * .7)}" fill="#1a120a"/><path d="M${f(x - w * .3)} ${f(BASE - tall * .7)} L${f(x + w * .3)} ${BASE} M${f(x + w * .3)} ${f(BASE - tall * .7)} L${f(x - w * .3)} ${BASE}" stroke="#5a4028" stroke-width="3"/>`;
    if (id === 'stable') s += `<path d="M${f(x - 8)} ${f(BASE - 22)} q6 -12 14 -8 l4 8" fill="none" stroke="#6a4a30" stroke-width="5" stroke-linecap="round"/>`;
  } else if (id === 'storehouse'){
    s += `<rect x="${f(x - 14)}" y="${f(BASE - 34)}" width="28" height="34" fill="#2a1a0e"/>`;
    for (let i = 0; i < 3; i++) s += `<ellipse cx="${f(l + 12 + i * 10)}" cy="${f(BASE - 8)}" rx="6" ry="8" fill="#6a4a28" stroke="#2a1a0e"/>`;
  } else {
    const n = id === 'hall' ? 4 : 2, ww = 12, wh = 16;
    for (let i = 0; i < n; i++){ const wx = l + (i + .5) * w / n - ww / 2, wy = t + tall * .28, on = i < lit;
      s += `<rect x="${f(wx)}" y="${f(wy)}" width="${ww}" height="${wh}" fill="${on ? (deco.alchemist && i === n - 1 ? '#7aff9a' : '#ffc860') : '#14100c'}" stroke="#1a0e08" stroke-width="2"/>`;
      if (on) s += `<rect x="${f(wx - 6)}" y="${f(wy - 6)}" width="${ww + 12}" height="${wh + 12}" fill="${deco.alchemist && i === n - 1 ? '#4aff7a' : '#ffb040'}" opacity=".16"/>`;
      s += `<path d="M${f(wx + ww / 2)} ${f(wy)} v${wh} M${f(wx)} ${f(wy + wh / 2)} h${ww}" stroke="#1a0e08" stroke-width="1.5"/>`; }
    s += `<path d="M${f(x - 11)} ${BASE} V${f(BASE - 26)} Q${f(x)} ${f(BASE - 36)} ${f(x + 11)} ${f(BASE - 26)} V${BASE} Z" fill="#2a1a0e" stroke="#140c06" stroke-width="2"/>`;
    if (deco.library) s += `<rect x="${f(l + 8)}" y="${f(t + tall * .62)}" width="20" height="14" fill="#ffd890" stroke="#1a0e08" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<rect x="${f(l + 10 + i * 4)}" y="${f(t + tall * .62 + 4)}" width="3" height="9" fill="${['#6a1a1a', '#1a3a6a', '#3a5a1a', '#6a5a1a'][i]}"/>`).join('')}`;
    if (deco.cellar) s += `<path d="M${f(l + w - 30)} ${BASE} l6 -10 h18 l6 10 Z" fill="#3a2614" stroke="#140c06" stroke-width="2"/>`;
  }
  // a chimney: smoke for the kitchen, sparks for the forge
  if (deco.kitchen || deco.forge){ const cx = l + w * .72, cy = t - roofH * .45;
    s += `<rect x="${f(cx - 7)}" y="${f(cy - 18)}" width="14" height="26" fill="#3a3430" stroke="#140c08" stroke-width="2"/>`;
    if (deco.kitchen) s += `<path d="M${f(cx)} ${f(cy - 20)} q-12 -14 0 -26 q12 -12 -2 -26 q-10 -10 4 -22" fill="none" stroke="#9a9490" stroke-width="7" stroke-linecap="round" opacity=".35"/>`;
    if (deco.forge) s += `<ellipse cx="${f(cx)}" cy="${f(cy - 20)}" rx="10" ry="5" fill="#ff7a20" opacity=".7"/>` + Array.from({ length:7 }, () => `<circle cx="${f(cx - 10 + r() * 20)}" cy="${f(cy - 26 - r() * 34)}" r="${f(.8 + r() * 1.4)}" fill="#ffb040"/>`).join(''); }
  return s;
}

function tower(x){ return `<rect x="${x - 15}" y="96" width="30" height="${BASE - 96}" fill="#3a2a1a" stroke="#140c08" stroke-width="2"/>
  ${[0, 1, 2, 3].map(i => `<path d="M${x - 15} ${120 + i * 24} L${x + 15} ${140 + i * 24} M${x + 15} ${120 + i * 24} L${x - 15} ${140 + i * 24}" stroke="#20160c" stroke-width="2"/>`).join('')}
  <rect x="${x - 22}" y="78" width="44" height="20" fill="#4a3622" stroke="#140c08" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<rect x="${x - 22 + i * 12}" y="70" width="8" height="10" fill="#4a3622"/>`).join('')}
  <path d="M${x - 26} 70 L${x} 48 L${x + 26} 70 Z" fill="#2a1a12"/><circle cx="${x + 8}" cy="88" r="4" fill="#ffc860"/><circle cx="${x + 8}" cy="88" r="10" fill="#ffb040" opacity=".2"/>`; }

const fire = x => `<ellipse cx="${x}" cy="246" rx="70" ry="22" fill="#ff8a30" opacity=".12"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${x - 22 + i * 9}" y="${240 - (i % 2) * 2}" width="22" height="6" rx="2" fill="#3a2a1a" transform="rotate(${i * 30 - 60} ${x - 11 + i * 9} 243)"/>`).join('')}
  <path d="M${x - 13} 240 Q${x} 196 ${x + 13} 240 Z" fill="#ff8a30"/><path d="M${x - 7} 240 Q${x} 214 ${x + 7} 240 Z" fill="#ffd070"/>`;
const tent = (x, c) => `<path d="M${x - 34} 244 L${x} 196 L${x + 34} 244 Z" fill="${c}" stroke="#1e160e" stroke-width="3"/><path d="M${x} 196 L${x} 244" stroke="#1e160e" stroke-width="2"/><path d="M${x - 8} 244 L${x} 222 L${x + 8} 244 Z" fill="#140e08"/>`;
const bedrolls = x => [-46, -22, 22, 46].map((d, i) => `<ellipse cx="${x + d}" cy="${254 + (i % 2) * 4}" rx="14" ry="5" fill="${['#6a2a2a', '#2a4a6a', '#3a5a2a', '#5a3a6a'][i]}" stroke="#140c08"/>`).join('');
const garden = (x, r) => `<rect x="${x - 40}" y="226" width="80" height="26" fill="#2a2014"/>${[0, 1, 2].map(j => `<path d="M${x - 38} ${232 + j * 8} H${x + 38}" stroke="#3a2a18" stroke-width="3"/>` + Array.from({ length:7 }, (_, i) => `<path d="M${x - 34 + i * 11} ${232 + j * 8} q${f(-3 + r() * 2)} -7 ${f(-1 + r() * 2)} -10 M${x - 34 + i * 11} ${232 + j * 8} q4 -5 6 -6" stroke="#4a7a3a" stroke-width="2" fill="none"/>`).join('')).join('')}
  <path d="M${x + 44} 252 V222 M${x + 36} 228 H${x + 52}" stroke="#4a3622" stroke-width="3"/><circle cx="${x + 44}" cy="218" r="5" fill="#8a7a5a"/>`;
const well = x => `<ellipse cx="${x}" cy="246" rx="18" ry="6" fill="#2a2420"/><rect x="${x - 18}" y="230" width="36" height="16" fill="#6a625a" stroke="#2a2420" stroke-width="2"/><path d="M${x - 18} 236 H${x + 18} M${x - 6} 230 v6 M${x + 8} 236 v10" stroke="#3a342e" stroke-width="1.5"/>
  <path d="M${x - 16} 230 V206 M${x + 16} 230 V206" stroke="#4a3622" stroke-width="3"/><path d="M${x - 22} 208 L${x} 196 L${x + 22} 208 Z" fill="#3a2a1a"/><path d="M${x} 210 V224" stroke="#8a7a5a" stroke-width="1.5"/><rect x="${x - 4}" y="222" width="8" height="7" fill="#5a4028"/>`;
// the Morninglord's shrine: a small stone house with his sun
const shrine = x => `<rect x="${x - 16}" y="214" width="32" height="34" fill="#7a746a" stroke="#2a2420" stroke-width="2"/><path d="M${x - 20} 214 L${x} 196 L${x + 20} 214 Z" fill="#5a544a"/>
  <circle cx="${x}" cy="230" r="7" fill="#ffd36a"/>${Array.from({ length:8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${f(x + Math.cos(a) * 9)} ${f(230 + Math.sin(a) * 9)} L${f(x + Math.cos(a) * 13)} ${f(230 + Math.sin(a) * 13)}" stroke="#ffd36a" stroke-width="2"/>`; }).join('')}
  <circle cx="${x}" cy="230" r="22" fill="#ffd36a" opacity=".14"/>`;
const anvil = x => `<path d="M${x - 14} 240 h28 l-6 6 h-4 v6 h8 v4 h-24 v-4 h8 v-6 h-4 Z" fill="#3a3a40"/><ellipse cx="${x}" cy="236" rx="16" ry="5" fill="#ff7a20" opacity=".4"/>`;
const lumber = x => `${[0, 1, 2].map(j => [0, 1, 2, 3 - j].slice(0, 4 - j).map(i => `<circle cx="${x - 16 + i * 10 + j * 5}" cy="${252 - j * 9}" r="5" fill="#8a6a3e" stroke="#3a2614" stroke-width="2"/>`).join('')).join('')}`;
const bench = x => `<rect x="${x - 16}" y="236" width="32" height="5" fill="#4a3622"/><path d="M${x - 12} 241 v12 M${x + 12} 241 v12" stroke="#4a3622" stroke-width="3"/><path d="M${x - 6} 236 v-8 h4 v8 M${x + 4} 236 l-2 -10 h6 l-2 10" fill="#3aaa5a" stroke="#1a3a1a"/><circle cx="${x}" cy="230" r="14" fill="#4aff7a" opacity=".14"/>`;

// a hand of the crew: a small figure, some with a lantern
const hand = (x, y, c, lamp) => `<ellipse cx="${x}" cy="${y + 1}" rx="7" ry="2" fill="#000" opacity=".4"/><path d="M${x - 5} ${y} L${x - 4} ${y - 16} Q${x} ${y - 20} ${x + 4} ${y - 16} L${x + 5} ${y} Z" fill="${c}"/><circle cx="${x}" cy="${y - 21}" r="4.5" fill="#c8a080"/>
  ${lamp ? `<path d="M${x + 5} ${y - 12} l5 3" stroke="#2a1a0e" stroke-width="1.5"/><rect x="${x + 8}" y="${y - 9}" width="5" height="7" rx="1" fill="#ffd070"/><circle cx="${x + 10}" cy="${y - 6}" r="10" fill="#ffb040" opacity=".22"/>` : ''}`;
const wagon = x => `<rect x="${x - 34}" y="232" width="68" height="18" fill="#5a4028" stroke="#1e1208" stroke-width="2"/><path d="M${x - 34} 232 Q${x} 202 ${x + 34} 232 Z" fill="#a8987a" stroke="#4a3e2e" stroke-width="2"/>
  ${[-22, 22].map(d => `<circle cx="${x + d}" cy="254" r="10" fill="none" stroke="#2a1a0e" stroke-width="4"/><path d="M${x + d - 10} 254 h20 M${x + d} 244 v20" stroke="#2a1a0e" stroke-width="1.5"/>`).join('')}<path d="M${x + 34} 246 L${x + 52} 252" stroke="#3a2614" stroke-width="3"/>`;

// the walls along the front: stakes, stone, a ditch before them, salt before that
function walls(set, r){
  let s = '';
  const gate = set.has('gate'), gl = 296, gr = 344;
  const span = (fn) => { let o = ''; for (let x = 0; x < 640; x += 1) { if (gate && x > gl - 4 && x < gr + 4) { x = gr + 3; continue; } o += fn(x); } return o; };
  if (set.has('ditch')) s += `<path d="M0 293 Q320 290 640 293 L640 299 Q320 297 0 299 Z" fill="#0c0a08"/><path d="M0 293 Q320 290 640 293" stroke="#3a2e20" stroke-width="2" fill="none"/>`;
  if (set.has('stone-wall')){
    s += `<rect x="0" y="270" width="640" height="24" fill="#5a564e"/>` + span(x => x % 32 === 0 ? `<rect x="${x}" y="270" width="31" height="12" fill="#6a665c" stroke="#3a3830" stroke-width="1.5"/><rect x="${x + 16}" y="282" width="31" height="12" fill="#625e54" stroke="#3a3830" stroke-width="1.5"/>` : '');
    s += span(x => x % 24 === 0 ? `<rect x="${x}" y="261" width="14" height="10" fill="#6a665c" stroke="#3a3830" stroke-width="1.5"/>` : '');
    if (gate) s += `<rect x="${gl - 10}" y="248" width="16" height="46" fill="#5a564e" stroke="#3a3830" stroke-width="2"/><rect x="${gr - 6}" y="248" width="16" height="46" fill="#5a564e" stroke="#3a3830" stroke-width="2"/>`;
  } else if (set.has('palisade')){
    s += span(x => x % 11 === 0 ? (() => { const h = 22 + r() * 6; return `<path d="M${x} 294 V${f(294 - h)} l5 -8 l5 8 V294 Z" fill="${r() < .5 ? '#5a4028' : '#4e3822'}" stroke="#20140a" stroke-width="1.5"/>`; })() : '');
    s += `<path d="M0 280 H${gate ? gl : 640} ${gate ? `M${gr} 260 H640` : ''}" stroke="#2a1a0e" stroke-width="3"/>`;
  }
  if (gate){
    s += `<path d="M${gl} 294 V262 Q320 244 ${gr} 262 V294 Z" fill="#2a1a0e"/><rect x="${gl + 2}" y="264" width="21" height="30" fill="#5a4028" stroke="#20140a" stroke-width="2"/><rect x="${gr - 23}" y="264" width="21" height="30" fill="#5a4028" stroke="#20140a" stroke-width="2"/>
      <path d="M${gl + 2} 272 h21 M${gl + 2} 284 h21 M${gr - 23} 272 h21 M${gr - 23} 284 h21" stroke="#2a1a0e" stroke-width="3"/><circle cx="${gl + 18}" cy="279" r="2" fill="#c8a050"/><circle cx="${gr - 18}" cy="279" r="2" fill="#c8a050"/>
      <path d="M${gl - 4} 256 L320 236 L${gr + 4} 256" stroke="#3a2614" stroke-width="5" fill="none"/>`;
  }
  if (set.has('salt-line')) s += Array.from({ length:80 }, (_, i) => `<circle cx="${f(i * 8 + r() * 4)}" cy="${f(297 + r() * 2)}" r="${f(1 + r())}" fill="#f0ece0"/>`).join('') + `<path d="M0 298 H640" stroke="#f0ece0" stroke-width="1" opacity=".5"/>`;
  return s;
}

export function estateSceneSVG({ kind = 'camp', built = [], building = [], crew = 0, wagons = 0, raid = false, after = '', seed = 1 } = {}, { w = 640 } = {}){
  const r = rng(seed), id = `es${(seed >>> 0).toString(36)}`;
  const set = new Set(built), up = new Set(building.filter(b => !set.has(b)));
  const H = Math.round(w * 300 / 640);
  let s = `<svg viewBox="0 0 640 300" width="${w}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The party's place">
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0e1c"/><stop offset=".55" stop-color="#2a1e2e"/><stop offset="1" stop-color="#4a2a24"/></linearGradient>
  <radialGradient id="${id}m" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8e0c8"/><stop offset=".25" stop-color="#e8e0c8" stop-opacity=".3"/><stop offset="1" stop-color="#e8e0c8" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2216"/><stop offset="1" stop-color="#0e100a"/></linearGradient></defs>
  <rect width="640" height="300" fill="url(#${id}s)"/>`;
  s += Array.from({ length:34 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 110)}" r="${f(.5 + r() * .9)}" fill="#e8e0c8" opacity="${f(.3 + r() * .6)}"/>`).join('');
  s += `<circle cx="96" cy="52" r="40" fill="url(#${id}m)"/><circle cx="96" cy="52" r="13" fill="#e8e0c8"/>`;
  // the mountains, and the castle on its crag far off, one window lit red
  s += `<path d="M0 150 L70 104 L130 132 L210 84 L280 128 L360 96 L430 130 L520 70 L600 112 L640 98 L640 190 L0 190 Z" fill="#1a1622"/>`;
  s += `<path d="M498 120 L512 80 L520 80 L522 62 L528 62 L530 80 L540 80 L548 120 Z" fill="#0c0a12"/><path d="M524 62 L525 50 L527 62 Z" fill="#0c0a12"/><rect x="524" y="86" width="2.5" height="4" fill="#ff3a2a"/><circle cx="525" cy="88" r="6" fill="#ff3a2a" opacity=".25"/>`;
  s += `<path d="M0 170 Q160 150 320 166 T640 160 L640 200 L0 200 Z" fill="#141220"/>`;
  s += Array.from({ length:16 }, (_, i) => { const x = i * 42 + r() * 20, h = 50 + r() * 40; return `<path d="M${f(x)} ${f(200 - h)} L${f(x + 18)} 200 L${f(x - 18)} 200 Z" fill="#0c120e"/>`; }).join('');
  s += `<rect y="196" width="640" height="104" fill="url(#${id}g)"/><path d="M0 198 Q320 190 640 198" stroke="#2a3020" stroke-width="2" fill="none"/>`;
  s += `<path d="M0 200 Q160 186 320 200 T640 196" stroke="#8a8aa0" stroke-width="16" fill="none" opacity=".12"/>`;

  // which buildings stand, and where the work inside them shows
  const backs = BACK.filter(b => set.has(b) || up.has(b));
  const host = backs.find(b => set.has(b) && ['hall', 'cottage', 'bunkhouse'].includes(b));
  const inside = ['kitchen', 'forge', 'library', 'alchemist', 'cellar', 'carpenter'];
  const deco = Object.fromEntries(inside.filter(k => set.has(k) && host).map(k => [k, true]));
  const lit = Math.min(4, 1 + ['kitchen', 'library', 'alchemist'].filter(k => set.has(k)).length + (set.has('hall') ? 1 : 0));
  if (set.has('watchtower')) s += tower(612); else if (up.has('watchtower')) s += scaffold(612, 34, 116);
  backs.slice(0, SLOTS.length).forEach((b, i) => { const x = SLOTS[i];
    s += set.has(b) ? house(b, x, lit, r, b === host ? deco : {}) : scaffold(x, WIDE[b] || 100, b === 'hall' ? 110 : 70); });

  // the grounds in front: garden, shrine, the fire and its tents, the well, the wagons
  const camp = kind === 'camp' || set.has('tent') || set.has('bedroll-ring') || !backs.some(b => set.has(b));
  const fireX = camp ? 300 : 230;
  if (set.has('garden')) s += garden(100, r); else if (up.has('garden')) s += `<rect x="60" y="226" width="80" height="26" fill="#2a2014"/><path d="M64 232 H136" stroke="#3a2a18" stroke-width="3"/>`;
  if (set.has('shrine')) s += shrine(186); else if (up.has('shrine')) s += scaffold(186, 34, 34);
  if (set.has('tent') || (camp && kind === 'camp')) s += tent(226, '#5a4a32');
  if (set.has('tent')) s += tent(390, '#4a5a3a');
  if (camp) s += fire(fireX);
  if (set.has('bedroll-ring')) s += bedrolls(fireX);
  if (set.has('well')) s += well(470); else if (up.has('well')) s += scaffold(470, 30, 30);
  if (set.has('forge') && !host) s += anvil(fireX + 60);
  if (set.has('carpenter')) s += lumber(host ? 240 : fireX - 70);
  if (set.has('alchemist') && !host) s += bench(fireX + 100);
  const nW = Math.min(2, wagons | 0);
  for (let i = 0; i < nW; i++) s += wagon(540 + i * 64 - (nW - 1) * 20);

  // the crew, by the light
  const nC = Math.min(7, crew | 0), cols = ['#3a2a1a', '#2a3a4a', '#4a2a2a', '#2a3a2a', '#3a2a4a', '#4a3a1a', '#2a2a2a'];
  for (let i = 0; i < nC; i++){ const side = i % 2 ? 1 : -1, k = Math.floor(i / 2) + 1; s += hand(fireX + side * (26 + k * 22), 252 + (i % 3) * 3, cols[i], i % 3 === 0); }

  s += walls(set, r);
  // a wall still going up: a run of fresh stakes and a rope line
  ['palisade', 'stone-wall'].filter(b => up.has(b) && !set.has(b)).forEach(() => { s += `<path d="M20 288 H620" stroke="#8a6a3e" stroke-width="2" stroke-dasharray="6 8"/>` + Array.from({ length:12 }, (_, i) => `<path d="M${30 + i * 52} 294 V274" stroke="#8a6a3e" stroke-width="4"/>`).join(''); });
  if (up.has('gate') && !set.has('gate')) s += `<path d="M296 294 V258 M344 294 V258 M290 260 H350" stroke="#8a6a3e" stroke-width="4"/>`;

  // the Count's raid: torches coming out of the trees
  if (raid) s += Array.from({ length:9 }, (_, i) => { const x = i < 5 ? 14 + i * 26 : 640 - (i - 4) * 26, y = 204 + r() * 14; return `<circle cx="${f(x)}" cy="${f(y)}" r="16" fill="#ff5a20" opacity=".16"/><path d="M${f(x)} ${f(y + 18)} V${f(y)}" stroke="#2a1a0e" stroke-width="2"/><path d="M${f(x - 3)} ${f(y)} Q${f(x)} ${f(y - 12)} ${f(x + 3)} ${f(y)} Z" fill="#ff8a30"/>`; }).join('')
    + `<rect width="640" height="300" fill="#6a0a0a" opacity=".12"/>`;
  // after the raid. Held: a banner raised over the place, and the torches small and far, going back into the trees.
  // Fell: smoke over the roofs, embers in the air, a red glow along the ground, a torch left burning in the yard.
  if (after === 'held') s += `<path d="M410 236 V140" stroke="#3a2a1a" stroke-width="4"/><path d="M412 142 Q440 136 462 146 Q440 154 412 160 Z" fill="#c8a040" stroke="#2a1a0a" stroke-width="2"/><circle cx="432" cy="150" r="5" fill="#fff4c8"/>`
    + Array.from({ length:5 }, (_, i) => { const x = i < 3 ? 40 + i * 30 : 640 - (i - 2) * 34, y = 178 + r() * 8; return `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#ff5a20" opacity=".25"/><circle cx="${f(x)}" cy="${f(y)}" r="2" fill="#ffb040"/>`; }).join('')
    + `<text x="620" y="30" text-anchor="end" font-family="Georgia,serif" font-size="15" font-style="italic" fill="#e8d090">They held it</text>`;
  if (after === 'fell') s += `<rect y="180" width="640" height="120" fill="#ff3a10" opacity=".1"/>`
    + [150, 300, 460].map((x, i) => `<path d="M${x} 196 C${x - 30} 150 ${x + 30} 120 ${x - 10} 70 C${x - 40} 40 ${x + 20} 20 ${x} 0 L${x + 60} 0 C${x + 70} 30 ${x + 20} 60 ${x + 50} 100 C${x + 70} 140 ${x + 30} 170 ${x + 40} 196 Z" fill="#5a5054" opacity="${f(.55 - i * .08)}"/><path d="M${x + 4} 200 Q${x + 14} 170 ${x + 22} 186 Q${x + 30} 160 ${x + 38} 200 Z" fill="#ff6a1a" opacity=".85"/><path d="M${x + 12} 200 Q${x + 20} 182 ${x + 30} 200 Z" fill="#ffc050"/>`).join('')
    + Array.from({ length:24 }, () => `<circle cx="${f(60 + r() * 520)}" cy="${f(40 + r() * 170)}" r="${f(.8 + r() * 1.4)}" fill="#ffa040" opacity="${f(.4 + r() * .5)}"/>`).join('')
    + `<path d="M250 272 L262 244" stroke="#2a1a0a" stroke-width="4"/><path d="M262 244 Q256 230 264 222 Q272 232 266 244 Z" fill="#ff7a20"/>`
    + `<text x="620" y="30" text-anchor="end" font-family="Georgia,serif" font-size="15" font-style="italic" fill="#e88a6a">The raiders had their way</text>`;
  return s + `<rect width="640" height="300" fill="none" stroke="#000" stroke-width="10" opacity=".35"/></svg>`;
}
export const ESTATE_AFTER = ['', 'held', 'fell'];

/* From the summary ui/estate.js sends: the scene's own small fields. */
export function estatePicOf(e){
  if (!e?.holding) return null;
  return { kind:e.holding.kind, built:moduleIds((e.modules || []).filter(m => m.built)), building:moduleIds([...(e.modules || []).filter(m => !m.built), ...(e.building || [])]),
    crew:(e.crew || []).length, wagons:(e.wagons || []).length, seed:hashName(e.holding.name) };
}
