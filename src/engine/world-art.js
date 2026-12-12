/* THE WORLDS TO OPEN, PAINTED — each map template on the DM's threshold as a small banner: a dusk sky in its first
   floor's colours, a moon, and its own skyline in black: Saint Andral's church over the mine's headframe, the caverns'
   mouth, the castle on its crag, the Seep climbing out of a shaft, the labyrinth's hands, the narrow house, the
   village with its church, Vallaki's palisade, Krezk's walls and abbey, the wagons at Tser Pool, Berez on its stilts,
   the vineyard and press, the lake's jetty, Yester Hill's stones, the lonely tower on its island, the burned hall,
   Ravenloft, the Iron Coffin's crater, the crooked windmill, the tavern on the Salt Road, the inn, and blank stone.
   worldSVG(id, { c:[floor, wall, trim, mist] }). Pure: strings only. 320 by 110. */
const f = v => Math.round(v * 10) / 10;
const hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : d;
let n = 0;
const K = '#08060a';
const ground = (y = 96) => `<path d="M0 ${y} Q80 ${y - 4} 160 ${y} T320 ${y} V110 H0 Z" fill="${K}"/>`;
const church = (x, h = 46, s = 1) => `<g transform="translate(${x} 96) scale(${s})"><path d="M-16 0 V-${h - 18} L0 -${h} L16 -${h - 18} V0 Z" fill="${K}"/><path d="M0 -${h} V-${h + 12} M-5 -${h + 7} H5" stroke="${K}" stroke-width="2.4"/><rect x="16" y="-${h - 26}" width="34" height="${h - 26}" fill="${K}"/><path d="M14 -${h - 26} L33 -${h - 14} L52 -${h - 26} Z" fill="${K}"/><path d="M-3 -${h - 24} h6 v8 h-6 Z" fill="#ffc060" opacity=".8"/></g>`;
const house = (x, w, h, lit = true) => `<g transform="translate(${x} 96)"><rect x="0" y="-${h}" width="${w}" height="${h}" fill="${K}"/><path d="M-3 -${h} L${w / 2} -${f(h + Math.min(w * .55, 18))} L${w + 3} -${h} Z" fill="${K}"/>${lit ? `<rect x="${f(w / 2 - 3)}" y="-${f(h * .7)}" width="6" height="6" fill="#ffc060" opacity=".75"/>` : ''}</g>`;
const tree = (x, h) => `<path d="M${x} 96 V${96 - h * .3} M${x} ${96 - h} L${x - h * .28} ${96 - h * .3} H${x + h * .28} Z" stroke="${K}" fill="${K}" stroke-width="3"/>`;
const trees = (x0, x1, h = 30, step = 16) => Array.from({ length:Math.max(1, Math.floor((x1 - x0) / step)) }, (_, i) => tree(x0 + i * step + (i % 2) * 4, h + (i % 3) * 6)).join('');
const tower = (x, w, h) => `<g transform="translate(${x} 96)"><rect x="-${w / 2}" y="-${h}" width="${w}" height="${h}" fill="${K}"/>${Array.from({ length:Math.floor(w / 6) }, (_, i) => `<rect x="${-w / 2 + i * 6}" y="-${h + 5}" width="4" height="5" fill="${K}"/>`).join('')}<rect x="-2" y="-${f(h * .7)}" width="4" height="7" fill="#ffc060" opacity=".7"/></g>`;
const crag = (x, w, h) => `<path d="M${x - w} 96 L${x - w * .6} ${96 - h * .6} L${x - w * .3} ${96 - h} L${x + w * .3} ${96 - h} L${x + w * .5} ${96 - h * .5} L${x + w} 96 Z" fill="${K}"/>`;
const mill = x => `<g transform="translate(${x} 96)"><path d="M-12 0 L-8 -40 L8 -42 L12 0 Z" fill="${K}" transform="skewX(-4)"/><path d="M-8 -40 L0 -50 L8 -42 Z" fill="${K}"/><g transform="translate(0 -40) rotate(20)" stroke="${K}" stroke-width="3">${[0, 90, 180, 270].map(a => `<path d="M0 0 L${f(Math.cos(a * Math.PI / 180) * 30)} ${f(Math.sin(a * Math.PI / 180) * 30)}"/><rect x="${f(Math.cos(a * Math.PI / 180) * 12 - 3)}" y="${f(Math.sin(a * Math.PI / 180) * 12 - 3)}" width="${f(Math.abs(Math.cos(a * Math.PI / 180)) * 16 + 4)}" height="${f(Math.abs(Math.sin(a * Math.PI / 180)) * 16 + 4)}" fill="${K}" stroke="none"/>`).join('')}</g></g>`;
const palisade = (x0, x1) => Array.from({ length:Math.floor((x1 - x0) / 6) }, (_, i) => `<path d="M${x0 + i * 6} 96 V${80 - (i % 2) * 2} l3 -5 l3 5 V96 Z" fill="${K}"/>`).join('');
const water = (y = 92) => `<rect x="0" y="${y}" width="320" height="${110 - y}" fill="#0a1018"/>${[0, 1, 2].map(i => `<path d="M${30 + i * 90} ${y + 6 + i * 3} h40" stroke="#8aa0b8" stroke-width="1" opacity=".35"/>`).join('')}`;
const wagon = (x, col) => `<g transform="translate(${x} 96)"><path d="M-14 -8 V-22 Q0 -34 14 -22 V-8 Z" fill="${col}" opacity=".9"/><rect x="-16" y="-10" width="32" height="5" fill="${K}"/><circle cx="-9" cy="-3" r="4" fill="${K}"/><circle cx="9" cy="-3" r="4" fill="${K}"/></g>`;
const headframe = x => `<g transform="translate(${x} 96)" stroke="${K}" stroke-width="3" fill="none"><path d="M-12 0 L0 -40 L12 0 M-8 -14 H8 M-4 -28 H4"/><circle cx="0" cy="-40" r="5"/></g>`;
const hand = (x, h) => `<g transform="translate(${x} 96)" fill="${K}"><path d="M-8 0 V-${h * .45} ${[-8, -3, 2, 7].map((d, i) => `L${d} -${f(h * (.8 + (i % 2) * .15))} L${d + 3} -${f(h * (.8 + (i % 2) * .15))} L${d + 3} -${f(h * .5)}`).join(' ')} L12 -${f(h * .4)} L16 -${f(h * .55)} L18 -${f(h * .5)} L12 0 Z"/></g>`;
const SCENE = {
  andral:() => `${headframe(250)}${church(120, 56)}${trees(10, 70, 26)}${trees(270, 320, 24)}`,
  caverns:() => `<path d="M0 96 L0 40 Q60 30 100 56 Q130 20 190 30 Q250 22 320 46 V96 Z" fill="${K}"/><path d="M110 96 Q130 58 160 58 Q192 58 210 96 Z" fill="#000"/>${[0, 1, 2].map(i => `<path d="M${130 + i * 18} 58 v${8 + i * 3}" stroke="${K}" stroke-width="3"/>`).join('')}`,
  castle:() => `${crag(170, 90, 26)}${tower(140, 18, 64)}${tower(200, 22, 50)}<rect x="140" y="38" width="60" height="32" fill="${K}"/>${church(60, 34, .9)}${trees(240, 320, 22)}`,
  outbreak:() => `${headframe(160)}<ellipse cx="160" cy="96" rx="40" ry="8" fill="#000"/>${Array.from({ length:7 }, (_, i) => `<path d="M${140 + i * 7} 96 q${(i % 2 ? 8 : -8)} -20 ${(i % 2 ? -4 : 4)} -${30 + (i % 3) * 10}" stroke="#7ad070" stroke-width="2.4" fill="none" opacity=".85"/>`).join('')}${trees(0, 100, 26)}${trees(220, 320, 26)}`,
  labyrinth:() => `${Array.from({ length:5 }, (_, i) => `<rect x="${10 + i * 62}" y="62" width="52" height="34" fill="none" stroke="${K}" stroke-width="5"/>`).join('')}${hand(90, 50)}${hand(230, 40)}`,
  deathhouse:() => `<g transform="translate(140 96)"><rect x="0" y="-74" width="40" height="74" fill="${K}"/><path d="M-4 -74 L20 -96 L44 -74 Z" fill="${K}"/><rect x="8" y="-60" width="6" height="8" fill="#ffc060" opacity=".7"/><rect x="26" y="-38" width="6" height="8" fill="#ffc060" opacity=".5"/></g>${trees(0, 110, 30)}${trees(200, 320, 30)}`,
  barovia:() => `${house(20, 30, 22)}${house(60, 26, 18, false)}${church(150, 52)}${house(210, 30, 24)}${house(252, 34, 20, false)}${house(292, 24, 18)}`,
  vallaki:() => `${palisade(0, 320)}${church(160, 50)}${house(90, 26, 20)}${house(220, 28, 22)}`,
  krezk:() => `<rect x="0" y="74" width="320" height="22" fill="${K}"/>${Array.from({ length:27 }, (_, i) => `<rect x="${i * 12}" y="70" width="8" height="5" fill="${K}"/>`).join('')}${crag(240, 70, 20)}${church(240, 46)}${tower(120, 20, 40)}`,
  tserpool:() => `${trees(0, 80, 30)}${wagon(110, '#a83a3a')}${wagon(150, '#3a6aa8')}${wagon(230, '#c8a040')}<path d="M186 96 l4 -12 l4 12 Z M182 96 l8 -18 l8 18 Z" fill="#ff9030"/>${trees(260, 320, 28)}`,
  berez:() => `${water(86)}${[50, 130, 220].map(x => `<path d="M${x - 10} 86 V100 M${x + 10} 86 V100" stroke="${K}" stroke-width="3"/>${house(x - 14, 28, 18)}`.replace(/translate\((\d+) 96\)/, 'translate($1 86)')).join('')}${trees(270, 320, 24)}`,
  winery:() => `${Array.from({ length:6 }, (_, i) => `<path d="M${i * 22} 96 V84 M${i * 22 - 6} 86 H${i * 22 + 6}" stroke="${K}" stroke-width="2.4"/>`).join('')}${house(160, 60, 30)}${house(240, 36, 24, false)}`,
  lakeshore:() => `${water(80)}<rect x="60" y="78" width="120" height="4" fill="${K}"/>${[70, 100, 130, 160].map(x => `<path d="M${x} 82 V92" stroke="${K}" stroke-width="3"/>`).join('')}${house(200, 40, 24)}${trees(250, 320, 26)}`,
  yester:() => `<path d="M0 96 Q160 40 320 96 Z" fill="${K}"/>${[110, 135, 160, 185, 210].map((x, i) => `<rect x="${x}" y="${56 - (i === 2 ? 4 : 0)}" width="8" height="${18 + (i % 2) * 4}" fill="${K}"/>`).join('')}<path d="M262 96 Q258 60 270 40 M270 60 Q284 50 290 34 M266 70 Q248 60 244 44" stroke="${K}" stroke-width="4" fill="none"/>`,
  tower:() => `${water(84)}<ellipse cx="170" cy="86" rx="46" ry="6" fill="${K}"/>${tower(170, 22, 76)}`,
  argyn:() => `${tower(90, 22, 58)}<path d="M100 96 V48 L130 56 L150 44 L170 58 L196 50 L210 96 Z" fill="${K}"/>${tower(220, 20, 46)}${Array.from({ length:5 }, (_, i) => `<path d="M${120 + i * 18} 50 q-4 -10 2 -18" stroke="#ff7030" stroke-width="1.6" fill="none" opacity=".6"/>`).join('')}`,
  ravenloft:() => `${crag(160, 110, 38)}${tower(130, 16, 86)}${tower(186, 22, 74)}<rect x="130" y="34" width="60" height="30" fill="${K}"/><path d="M182 22 L186 6 L190 22 Z" fill="${K}"/>`,
  ironcoffin:() => `${trees(0, 90, 28)}<path d="M100 96 Q160 70 220 96 Z" fill="#1a0e08"/><path d="M130 92 L176 70 L196 76 L150 98 Z" fill="${K}"/><path d="M176 70 l30 -30 M180 72 l40 -24" stroke="#ff8030" stroke-width="2" opacity=".5"/>${trees(240, 320, 22)}`,
  bonegrinder:() => `${trees(0, 110, 26)}${mill(170)}${trees(230, 320, 24)}`,
  standral:() => `${palisade(0, 80)}${church(160, 60)}${house(240, 30, 22)}${palisade(270, 320)}`,
  'saint-andral-church':() => `${church(140, 60)}${Array.from({ length:8 }, (_, i) => `<path d="M${200 + i * 14} 96 V86 M${197 + i * 14} 89 H${203 + i * 14}" stroke="${K}" stroke-width="2.4"/>`).join('')}${trees(0, 80, 24)}`,
  saltroad:() => `${house(40, 70, 30)}<path d="M120 70 v-10 M114 60 h12" stroke="${K}" stroke-width="3"/><rect x="117" y="58" width="6" height="8" fill="#ffc060"/>${trees(140, 320, 26, 22)}`,
  'blue-water-inn':() => `${house(90, 110, 34)}${house(220, 44, 22, false)}${trees(0, 70, 26)}`,
  blank:() => `${Array.from({ length:17 }, (_, i) => `<path d="M${i * 20} 0 V110" stroke="#fff" stroke-opacity=".08"/>`).join('')}${Array.from({ length:6 }, (_, i) => `<path d="M0 ${i * 20} H320" stroke="#fff" stroke-opacity=".08"/>`).join('')}<rect x="130" y="40" width="60" height="40" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 4"/>`,
};
export const WORLD_ART = Object.keys(SCENE);
export function worldSVG(id, { c = [] } = {}, { w = 320 } = {}){
  const P = `wd${n++}_`, sky = hex(c[2], '#8a7a5a'), mist = hex(c[3], '#6a5a7a'), wall = hex(c[1], '#2a2428');
  const scene = (SCENE[id] || SCENE.blank)(), skyline = id === 'blank' ? '' : ground();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 110" width="${w}" height="${Math.round(w * 110 / 320)}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wall}"/><stop offset=".7" stop-color="${mist}"/><stop offset="1" stop-color="${sky}"/></linearGradient><radialGradient id="${P}m"><stop offset="0" stop-color="#f0ecdc" stop-opacity=".5"/><stop offset="1" stop-color="#f0ecdc" stop-opacity="0"/></radialGradient></defs>
    <rect width="320" height="110" fill="url(#${P}s)"/><circle cx="262" cy="26" r="26" fill="url(#${P}m)"/><circle cx="262" cy="26" r="9" fill="#ece6d4"/>
    ${skyline}${scene}<rect y="96" width="320" height="14" fill="${K}" opacity="${id === 'blank' ? 0 : .4}"/></svg>`;
}
