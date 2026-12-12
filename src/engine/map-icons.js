/* MAP ICONS — little ink drawings for the places on the valley map, in place of emoji (which every TV, phone and
   browser draws differently, and none draws like a map). Each icon is SVG path work in a 10×10 box centred on
   0,0 (y down), drawn in ink with a few filled shapes; the map scales it down onto its dot. No DOM. */

const K = (d, extra = '') => `<path d="${d}" ${extra}/>`;
// stroke-only and filled pieces: the caller's group sets the ink colour (stroke and fill both currentColor)
const S = d => K(d, 'fill="none"'), F = d => K(d, 'stroke="none"');

export const MAP_ICONS = {
  mists:      S('M-4 -2 q1 -1.2 2 0 t2 0 t2 0 t2 0 M-4 .6 q1 -1.2 2 0 t2 0 t2 0 t2 0 M-3 3.2 q1 -1.2 2 0 t2 0 t2 0'),
  gates:      F('M-4 4 V-1.5 H-2.6 V4 Z M2.6 4 V-1.5 H4 V4 Z M-4.4 -1.5 h2.2 v-.8 h-2.2 Z M2.2 -1.5 h2.2 v-.8 h-2.2 Z') + S('M-2.6 -.6 Q0 -4 2.6 -.6 M-1.6 4 V-1.6 M0 4 V-2.2 M1.6 4 V-1.6'),
  village:    F('M-4.4 4 V.4 L-2.2 -1.8 L0 .4 V4 Z M.6 4 V-.6 H3.8 V4 Z M1.3 -.6 L2.2 -4.6 L3.1 -.6 Z') + S('M-2.2 4 V2.4') + F('M-2.7 1.2 h1 v1 h-1 Z'),
  crossroads: S('M-2.6 4.2 V-4 H2.4 M-2.6 -2.4 L-1 -4 M2 -4 V-2.2') + K('M2 -.6 a.9 .9 0 1 0 .01 0', 'fill="none"') + S('M-4.4 4.2 H4.4'),
  castle:     F('M-3.6 4 V-.6 H-2.8 V-1.4 H-2.2 V-.6 H-1.4 V-1.4 H-.8 V-.6 H.8 V-1.4 H1.4 V-.6 H2.2 V-1.4 H2.8 V-.6 H3.6 V4 Z M-.7 -.6 V-3.6 L0 -5 L.7 -3.6 V-.6 Z'),
  coffin:     F('M-1.4 -4.6 H1.4 L2.4 -2 L1.4 4.6 H-1.4 L-2.4 -2 Z') + K('M0 -3.2 V1.2 M-1.2 -1.6 H1.2', 'fill="none" stroke-width=".7" class="cut"'),
  camp:       F('M-4 3 L-1 -3.6 L2 3 Z') + F('M2.6 3.6 q-.6 -1.6 .6 -3 q.2 1 1 1.4 q.4 1 -.2 1.6 Z') + S('M-4.6 3.6 H4.6'),
  mill:       F('M-1.4 4 L-1 -.8 H1 L1.4 4 Z') + S('M0 -1.6 L-3.6 -5 M0 -1.6 L3.6 -5 M0 -1.6 L-3.6 1.8 M0 -1.6 L3.6 1.8') + F('M-3.6 -5 l1 -.2 l1.4 1.4 l-.8 .8 Z M3.6 -5 l-1 -.2 l-1.4 1.4 l.8 .8 Z'),
  town:       F('M-4.4 4 V-2.6 H-2.8 V-1.4 H2.8 V-2.6 H4.4 V4 Z M-4.4 -2.6 L-3.6 -4.2 L-2.8 -2.6 Z M2.8 -2.6 L3.6 -4.2 L4.4 -2.6 Z') + K('M-1 4 V1.6 a1 1 0 0 1 2 0 V4 Z', 'fill="none" stroke-width=".7" class="cut"'),
  lake:       S('M-4.4 1.6 q1.1 -1 2.2 0 t2.2 0 t2.2 0 t2.2 0 M-3.4 3.8 q1.1 -1 2.2 0 t2.2 0 t2.2 0') + F('M-2.4 -.6 H2.4 L1.4 .6 H-1.4 Z M-.2 -.6 V-4.2 L2 -1.2 Z'),
  ruin:       F('M-4 4 V-.4 L-3 -1.6 L-2.2 -.2 V4 Z M-.8 4 V-3.6 H.6 V-2.4 L1.2 -3 V4 Z M2.4 4 V1.2 L3.4 .4 L4 1.6 V4 Z') + S('M-4.6 4.2 H4.6'),
  swamp:      F('M-3 -.4 L0 -3.4 L3 -.4 Z M-2.2 -.4 H2.2 V1.6 H-2.2 Z') + S('M-1.8 1.6 V4 M1.8 1.6 V4 M-4.4 4 q1 -.6 2 0 t2 0 t2 0 t2 0 M3.8 2.6 V-1.2 M4.6 2.8 V.2'),
  vineyard:   F('M-1.2 -1 a1.1 1.1 0 1 0 .01 0 M1.2 -1 a1.1 1.1 0 1 0 .01 0 M0 .9 a1.1 1.1 0 1 0 .01 0 M-2.3 .9 a1.1 1.1 0 1 0 .01 0 M2.3 .9 a1.1 1.1 0 1 0 .01 0 M-1.1 2.8 a1.1 1.1 0 1 0 .01 0 M1.1 2.8 a1.1 1.1 0 1 0 .01 0 M0 4.6 a1.1 1.1 0 1 0 .01 0') + S('M0 -2.2 Q.4 -3.8 2 -4.4') + F('M0 -2.4 q-2.6 -.4 -3 -2.4 q2.2 -.2 3 2.4 Z'),
  hill:       F('M-4.8 4 Q-1.6 -1.6 0 -1.4 Q1.8 -1.6 4.8 4 Z M-.5 -1.4 V-4.6 H.5 V-1.4 Z') + S('M1.8 -2 V-4.4 M1.8 -3.2 L.8 -4.2 M1.8 -3.6 L2.8 -4.4'),
  tower:      F('M-1.3 4.2 L-1 -2.4 H1 L1.3 4.2 Z M-1.8 -2.4 L0 -5.2 L1.8 -2.4 Z') + K('M-.3 -.6 h.6 v1.2 h-.6 Z', 'stroke="none" class="win"'),
};
export const ICON_KINDS = Object.keys(MAP_ICONS);

// The icon for a kind, as a <g>: ink colour, the dark of a line cut into a filled shape, scale (map units per box unit), and the line weight in box units.
export function mapIcon(kind, { ink = 'currentColor', cut = '#1a1418', scale = .25, weight = .75 } = {}){
  const body = (MAP_ICONS[kind] || '').replace(/class="cut"/g, `stroke="${cut}"`).replace(/class="win"/g, `fill="${cut}"`);
  if (!body) return `<g transform="scale(${scale})" fill="${ink}"><circle r="1.6"/></g>`;
  return `<g class="vicon" transform="scale(${scale})" fill="${ink}" stroke="${ink}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
}
