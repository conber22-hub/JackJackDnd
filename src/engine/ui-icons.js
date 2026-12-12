// 🖋 Inked icons for the DM's tabs, the player's tabs and the tool dock, drawn in code (no emoji): each is a small line
// drawing on a 24-unit grid in currentColor, so a button's own colour (dim, hover, the gold of the open one) inks it,
// with a faint wash of the same colour behind for weight. Pure strings: no DOM.

const P = (d, x = '') => `<path d="${d}"${x}/>`;
const W = (d) => `<path d="${d}" fill="currentColor" fill-opacity=".18" stroke="none"/>`;   // a wash under the lines
const C = (cx, cy, r, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}"${x}/>`;
const DOT = (cx, cy, r = 1.1) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor" stroke="none"/>`;

export const ICONS = {
  // ── the DM's tabs
  story: W('M3 6c3-1.6 6-1.6 9 0v13c-3-1.6-6-1.6-9 0z') + P('M3 6c3-1.6 6-1.6 9 0c3-1.6 6-1.6 9 0v13c-3-1.6-6-1.6-9 0c-3-1.6-6-1.6-9 0z') + P('M12 6v13') + P('M5.5 9.5h4M5.5 12h4M14.5 9.5h4M14.5 12h3'),
  valley: W('M2 19l6-9 4 5 3-4 7 8z') + P('M2 19l6-9 4 5 3-4 7 8z') + P('M6.5 12.2l1.5 1 1.4-1') + C(17.5, 6, 2.2) + P('M2 21.5h20', ' stroke-dasharray="1.5 2"'),
  tokens: W('M12 3.5a3 3 0 110 6a3 3 0 010-6zM6.5 20c0-4 2.5-7.5 5.5-7.5s5.5 3.5 5.5 7.5z') + C(12, 6.5, 3) + P('M6.5 20c0-4 2.5-7.5 5.5-7.5s5.5 3.5 5.5 7.5') + P('M4.5 20.5h15'),
  bestiary: W('M5 10c0-4 3-6.5 7-6.5s7 2.5 7 6.5c0 2.5-1.3 4-2.5 4.8V18H7.5v-3.2C6.3 14 5 12.5 5 10z') + P('M5 10c0-4 3-6.5 7-6.5s7 2.5 7 6.5c0 2.5-1.3 4-2.5 4.8V18H7.5v-3.2C6.3 14 5 12.5 5 10z') + C(9.3, 10, 1.7) + C(14.7, 10, 1.7) + P('M12 12.5l-1 2h2z') + P('M10 18v2.5M12 18v2.5M14 18v2.5'),
  dungeon: W('M5 4h12l2 2v14H7l-2-2z') + P('M5 4h12c1.1 0 2 .9 2 2v14H7c-1.1 0-2-.9-2-2z') + P('M5 18c0-1.1.9-2 2-2h12') + P('M8 7h3v3H8zM11 8.5h3v4M14 12.5h2') + DOT(16, 12.5),
  build: W('M4 17l8-8 3 3-8 8z') + P('M4 17l8-8 3 3-8 8z') + P('M11 6l3-3 6 6-3 3z') + P('M14 3l3 3') + P('M3 21h6'),
  gaze: W('M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7z') + P('M2 12c3-5 6.5-7 10-7s7 2 10 7c-3 5-6.5 7-10 7s-7-2-10-7z') + C(12, 12, 3.6) + P('M12 8.8v6.4', ' stroke-width="1.8"'),
  table: W('M2.5 14h19l-2.2 3H4.7z') + P('M2.5 14h19l-2.2 3H4.7z') + P('M6 17v4M18 17v4') + W('M12 3.5l4.5 2.6v5.2L12 13.9l-4.5-2.6V6.1z') + P('M12 3.5l4.5 2.6v5.2L12 13.9l-4.5-2.6V6.1z') + P('M12 3.5l-2.4 6.3h4.8zM7.5 6.1l2.1 3.7M16.5 6.1l-2.1 3.7M12 13.9l-2.4-4.1M12 13.9l2.4-4.1'),
  night: W('M10 9h4v11h-4z') + P('M10 9h4v11h-4z') + P('M12 9V7.2') + P('M12 2.8c1.6 1.8 1.8 3.2 0 4.4c-1.8-1.2-1.6-2.6 0-4.4z', ' fill="currentColor" fill-opacity=".55"') + P('M7 20h10') + P('M14 12.5c1 0 1 1.5 0 2.5'),
  // ── a player's tabs
  hero: W('M12 3l7 3v5c0 5-3 8-7 10c-4-2-7-5-7-10V6z') + P('M12 3l7 3v5c0 5-3 8-7 10c-4-2-7-5-7-10V6z') + P('M12 7.5v9M8.5 11h7'),
  map: W('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z') + P('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z') + P('M9 4v14M15 6v14') + P('M5.5 12c1.5-1 2.5 1 4.5 0s3 1 4.5 0', ' stroke-dasharray="1.4 1.6"') + P('M17 9.5l1.6 1.6M18.6 9.5L17 11.1'),
  log: W('M6 3h10l3 3v15H6z') + P('M6 3h10l3 3v15H6z') + P('M16 3v3h3') + P('M9 10h7M9 13h7M9 16h5'),
  // ── the dock: always there
  select: P('M5 3l13 8-6 1.5L9 19z') + W('M5 3l13 8-6 1.5L9 19z') + P('M12 12.5l4.5 6'),
  ping: C(12, 12, 2.2, ' fill="currentColor"') + C(12, 12, 5.5) + C(12, 12, 9, ' stroke-opacity=".5"'),
  focus: C(12, 12, 6.5) + P('M12 2v4M12 18v4M2 12h4M18 12h4') + DOT(12, 12, 1.4),
  noise: W('M4 10h3l6-4v12l-6-4H4z') + P('M4 10h3l6-4v12l-6-4H4z') + P('M16 9c1.3 1.6 1.3 4.4 0 6M18.5 7c2.4 2.8 2.4 7.2 0 10'),
  shift: P('M19 8.5A8 8 0 006 6.5') + P('M5 15.5a8 8 0 0013 2') + P('M6 2.8V6.6h3.8M18 21.2v-3.8h-3.8') + W('M9 9h6v6H9z') + P('M9 9h6v6H9z', ' stroke-dasharray="1.5 1.5"'),
  whim: W('M12 9c-1.5-2-4-3-6-2.5c.5 1 .3 2-.5 2.5c-1.3-.3-2.5 0-3.5 1c2 .3 3.5 1.5 4 3.5c1.8-1.3 4-1 6 1c2-2 4.2-2.3 6-1c.5-2 2-3.2 4-3.5c-1-1-2.2-1.3-3.5-1c-.8-.5-1-1.5-.5-2.5c-2-.5-4.5.5-6 2.5z') + P('M12 9c-1.5-2-4-3-6-2.5c.5 1 .3 2-.5 2.5c-1.3-.3-2.5 0-3.5 1c2 .3 3.5 1.5 4 3.5c1.8-1.3 4-1 6 1c2-2 4.2-2.3 6-1c.5-2 2-3.2 4-3.5c-1-1-2.2-1.3-3.5-1c-.8-.5-1-1.5-.5-2.5c-2-.5-4.5.5-6 2.5z') + P('M11 8.3l.4-1.4M13 8.3l-.4-1.4') + P('M9 18l3 3 3-3-3-3z'),
  undo: P('M8 7L4 11l4 4') + P('M4 11h10a5 5 0 010 10h-3'),
  // ── the dock: the Build tab's tools
  room: W('M4 5h16v14H4z') + P('M4 5h16v14H4z') + P('M4 9h16M4 13h16M4 17h16M9 5v4M14 9v4M9 13v4M14 17v2', ' stroke-opacity=".45"'),
  corridor: W('M3 9h9v-5h9v6h-6v10H3z') + P('M3 9h9V4h9M3 15h6v5M15 10h6M15 10v10M9 15v-6', ' stroke-linejoin="round"'),
  door: W('M6 21V8a6 6 0 0112 0v13z') + P('M6 21V8a6 6 0 0112 0v13') + P('M12 2v19') + DOT(10.3, 13) + DOT(13.7, 13) + P('M3.5 21h17'),
  trap: W('M3 17h18v3H3z') + P('M3 17h18v3H3z') + P('M5 17l2-6 2 6M10 17l2-8 2 8M15 17l2-6 2 6'),
  stairs: W('M3 20v-4h5v-4h5V8h5V4h3v16z') + P('M3 20v-4h5v-4h5V8h5V4h3') + P('M3 20h18v-16'),
  prop: W('M7 11V4h10v7') + P('M7 11V4h10v7') + P('M5 11h14v3H5z') + P('M6 14v6M18 14v6M10 6.5h4M10 9h4', ''),
  house: W('M4 11l8-7 8 7v9H4z') + P('M4 11l8-7 8 7') + P('M6 9.5V20h12V9.5') + P('M10 20v-5h4v5') + P('M15.5 6V3.5h2v4.2'),
  erase: W('M9 19l-5-5 9-9 7 7-6 7z') + P('M9 19l-5-5 9-9 7 7-6 7z') + P('M8.5 9.5l6 6') + P('M9 19h11'),
  dig: P('M5 4c5-1 10 0 15 4') + P('M5 4l.5 4') + P('M20 8l-4 .5') + P('M12.5 6L5 20', ' stroke-width="2"') + W('M3 21l4-4 3 3z'),
  fill: W('M4 4h16v16H4z') + P('M4 4h16v16H4z') + P('M4 9.5h16M4 15h16M10 4v5.5M15 9.5V15M8 15v5'),
  rough: P('M3 8c2-1.5 4-1.5 6 0s4 1.5 6 0s4-1.5 6 0') + P('M3 13c2-1.5 4-1.5 6 0s4 1.5 6 0s4-1.5 6 0') + P('M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0s4-1.5 6 0') + DOT(7, 10.5, .9) + DOT(17, 15.5, .9),
  mist: W('M4 9c1-3 5-4 7-1c2-3 7-2 8 1c2 0 3 2 1.5 3H5c-2 0-2.5-2.5-1-3z') + P('M4 9c1-3 5-4 7-1c2-3 7-2 8 1c2 0 3 2 1.5 3H5c-2 0-2.5-2.5-1-3z') + P('M3 15.5h14M7 19h13', ' stroke-opacity=".6"'),
};
export const ICON_IDS = Object.keys(ICONS);

export function iconSVG(id, { size = 18, title = '' } = {}){
  const g = ICONS[id]; if (!g) return '';
  const s = Math.max(8, Math.min(96, Math.round(+size) || 18));
  return `<svg class="ink-ic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${title ? `<title>${String(title).replace(/[<>&"]/g, '')}</title>` : ''}${g}</svg>`;
}
