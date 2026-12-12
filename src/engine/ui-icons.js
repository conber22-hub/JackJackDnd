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
  // ── the panels' buttons and headings (inkLead swaps their leading emoji for these)
  scroll: W('M6 4h12v14H6z') + P('M6 6.5V18M18 4v14') + P('M4.5 3h13a1.5 1.5 0 010 3h-13a1.5 1.5 0 010-3zM6.5 18h13a1.5 1.5 0 010 3h-13a1.5 1.5 0 010-3z') + P('M9 9.5h6M9 12.5h6M9 15.5h4'),
  die: W('M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4z') + P('M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4z') + P('M12 2.5L7.5 14h9zM3.5 7.4L7.5 14M20.5 7.4L16.5 14M12 21.5L7.5 14M12 21.5l4.5-7.5M3.5 16.6l4-2.6M20.5 16.6l-4-2.6'),
  swords: P('M4 4l11 11M20 4L9 15') + P('M4 4h3.5M4 4v3.5M20 4h-3.5M20 4v3.5', '') + P('M13 13l4 4M11 13l-4 4M17 15l2 2M7 15l-2 2') + C(20, 20, 1.5) + C(4, 20, 1.5),
  pin: W('M12 21s6-6.2 6-11a6 6 0 00-12 0c0 4.8 6 11 6 11z') + P('M12 21s6-6.2 6-11a6 6 0 00-12 0c0 4.8 6 11 6 11z') + C(12, 10, 2.3),
  moon: W('M15.5 3.5A8.5 8.5 0 1020.5 15a7 7 0 01-5-11.5z') + P('M15.5 3.5A8.5 8.5 0 1020.5 15a7 7 0 01-5-11.5z') + DOT(18, 6, .8) + DOT(20.5, 9.5, .7),
  speech: W('M4 5h16v10H10l-4 4v-4H4z') + P('M4 5h16v10H10l-4 4v-4H4z') + P('M8 9h8M8 12h5'),
  pit: W('M3 13c0-3 4-5 9-5s9 2 9 5-4 5-9 5-9-2-9-5z') + P('M3 13c0-3 4-5 9-5s9 2 9 5-4 5-9 5-9-2-9-5z') + P('M7 13c0-1.4 2.2-2.4 5-2.4s5 1 5 2.4', ' stroke-opacity=".6"') + P('M3 13v3M21 13v3'),
  camera: W('M3 8h4l2-3h6l2 3h4v11H3z') + P('M3 8h4l2-3h6l2 3h4v11H3z') + C(12, 13, 3.6) + DOT(18, 10.5, .8),
  castle: W('M4 21V9h3v2h2V9h2v2h2V9h2v2h2V9h3v12z') + P('M4 21V9h3v2h2V9h2v2h2V9h2v2h2V9h3v12') + P('M10 21v-4a2 2 0 014 0v4') + P('M12 9V3l3 1.3-3 1.3') + P('M2.5 21h19'),
  masks: W('M3 5c2.5 1 5.5 1 8 0v6c0 3-1.8 5-4 5s-4-2-4-5z') + P('M3 5c2.5 1 5.5 1 8 0v6c0 3-1.8 5-4 5s-4-2-4-5z') + P('M13 8c2.5 1 5.5 1 8 0v6c0 3-1.8 5-4 5s-4-2-4-5z') + P('M5 9h1.5M7.8 9h1.5M5.5 12.5c1 1 2 1 3 0M15 12h1.5M17.8 12h1.5M15.5 16.5c1-1 2-1 3 0'),
  compass: C(12, 12, 9) + W('M12 5l2.2 7H9.8z') + P('M12 5l2.2 7L12 19l-2.2-7z') + DOT(12, 12, 1),
  hush: W('M3 6h18v12H3z') + P('M3 6h18v12H3z') + P('M3 6l9 7 9-7') + C(12, 14.5, 2.3, ' fill="currentColor" fill-opacity=".55"'),
  print: W('M6 9h12v-5H6z') + P('M6 9V4h12v5') + P('M4 9h16v8h-2M6 17H4V9') + P('M7 14h10v7H7z') + P('M9 17h6M9 19h4'),
  tv: W('M3 6h18v12H3z') + P('M3 6h18v12H3z') + P('M8 21h8M12 18v3') + P('M8 2.5l4 3.5 4-3.5'),
  lens: C(10.5, 10.5, 6, ' fill="currentColor" fill-opacity=".14"') + P('M15 15l6 6', ' stroke-width="2.2"'),
  cup: W('M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5z') + P('M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5z') + P('M16 10h1.5a2.5 2.5 0 010 5H16') + P('M9 2.5c-1 1.2 1 2 0 3.5M12.5 2.5c-1 1.2 1 2 0 3.5') + P('M4 21h13'),
  pouch: W('M7 9h10l1.5 8a3 3 0 01-3 3.5h-7a3 3 0 01-3-3.5z') + P('M7 9h10l1.5 8a3 3 0 01-3 3.5h-7a3 3 0 01-3-3.5z') + P('M8 9L6.5 5h11L16 9') + P('M9 7h6') + P('M12 13v4M10.5 14c0-1 3-1 3 0s-3 1-3 2 3 1 3 0'),
  key: C(7, 12, 3.8) + W('M3.2 12a3.8 3.8 0 117.6 0a3.8 3.8 0 11-7.6 0z') + P('M10.8 12H21M17 12v3M20 12v2.5'),
  bow: P('M6 3c7 2 11 6 13 13') + P('M6 3l13 13', ' stroke-opacity=".6"') + P('M4 20L15 9') + P('M15 9l2.5-.7-.7 2.5M3.5 18l1.6 2.5L7.6 22'),
  walker: C(13, 4, 2) + P('M13 7l-2 6 3 3v5M11 13l-3 3v4M12.3 8.5L8 10.5l-1 3M13 9l3 3h3'),
  crown: W('M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z') + P('M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z') + P('M5 21h14') + DOT(12, 14, 1),
  books: W('M4 4h4v16H4zM9 6h4v14H9z') + P('M4 4h4v16H4zM9 6h4v14H9z') + P('M14.5 7.2l3.8-1 3.6 13.6-3.8 1z') + P('M4 8h4M9 10h4M4 16h4M9 16h4'),
  flame: W('M12 21.5c-4 0-6.5-2.8-6.5-6.3 0-4.2 3.6-6 4.3-11.2 3.3 2.2 4 5 3.7 7.3 1-.6 1.7-1.7 2-3 1.7 1.8 3 4.3 3 6.9 0 3.5-2.5 6.3-6.5 6.3z') + P('M12 21.5c-4 0-6.5-2.8-6.5-6.3 0-4.2 3.6-6 4.3-11.2 3.3 2.2 4 5 3.7 7.3 1-.6 1.7-1.7 2-3 1.7 1.8 3 4.3 3 6.9 0 3.5-2.5 6.3-6.5 6.3z') + P('M12 21.5c-1.8 0-2.8-1.2-2.8-2.8 0-1.8 1.4-2.7 2.3-4.5 1.6 1.4 3.3 2.6 3.3 4.5 0 1.6-1 2.8-2.8 2.8z', ' fill="currentColor" fill-opacity=".45"'),
  bell: W('M6 16V11a6 6 0 0112 0v5l1.5 2h-15z') + P('M6 16V11a6 6 0 0112 0v5l1.5 2h-15z') + P('M10 20.5a2 2 0 004 0') + P('M12 3v2'),
  sparkle: W('M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z') + P('M12 2.5l2 7.5 7.5 2-7.5 2-2 7.5-2-7.5-7.5-2 7.5-2z') + DOT(19, 4.5, 1) + DOT(5, 19, .9),
  hand: W('M8 12V5a1.5 1.5 0 013 0v6V3.5a1.5 1.5 0 013 0V11V5a1.5 1.5 0 013 0v8c0 4.5-2.5 8-6.5 8C8 21 6 19 4.5 16L3 13a1.5 1.5 0 012.5-1.5L8 14') + P('M8 14V5a1.5 1.5 0 013 0v6M11 11V3.5a1.5 1.5 0 013 0V11M14 11V5a1.5 1.5 0 013 0v8c0 4.5-2.5 8-6.5 8C8 21 6 19 4.5 16L3 13a1.5 1.5 0 012.5-1.5L8 14'),
  lantern: W('M7 8h10l-1 11H8z') + P('M7 8h10l-1 11H8z') + P('M9 5h6l2 3H7zM6.5 19h11') + P('M12 2v3') + P('M12 10.5c1.2 1.4 1.2 2.6 0 4c-1.2-1.4-1.2-2.6 0-4z', ' fill="currentColor" fill-opacity=".55"'),
  people: C(8.5, 7.5, 2.6) + C(16, 8.5, 2.2) + W('M3 19c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6z') + P('M3 19c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6M14.5 13.4c3.4-.6 6.5 1.6 6.5 5.6h-5'),
  leaf: W('M5 19C4 10 10 4 20 4c0 10-6 16-15 15z') + P('M5 19C4 10 10 4 20 4c0 10-6 16-15 15z') + P('M5 19L15 9M9.5 14.5h-3M12 12V8.5M14 10h3'),
  hourglass: W('M7 3h10c0 5-5 6-5 9 0-3-5-4-5-9z') + P('M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9') + W('M8.5 20c0-2 3.5-3 3.5-5 0 2 3.5 3 3.5 5z'),
  burst: W('M12 2l2 6 6-2.5-3.5 5.5 5.5 3-6.5.5.5 6.5-4-5-4 5 .5-6.5-6.5-.5 5.5-3L4 5.5 10 8z') + P('M12 2l2 6 6-2.5-3.5 5.5 5.5 3-6.5.5.5 6.5-4-5-4 5 .5-6.5-6.5-.5 5.5-3L4 5.5 10 8z'),
  vote: W('M4 12h16v9H4z') + P('M4 12h16v9H4z') + P('M9 12V4h6v8') + P('M10.5 8l1.5 1.5 3-3') + P('M9 15.5h6'),
  send: W('M3 11l18-8-7 18-3-7z') + P('M3 11l18-8-7 18-3-7z') + P('M11 14L21 3'),
  run: C(15, 4, 2) + P('M14 7.5l-3 4 3 3-1 6.5M11 11.5L7 13M14 8l3.5 3H21M11 14.5l-3 2.5H4'),
  gem: W('M3 9l4-5h10l4 5-9 11z') + P('M3 9l4-5h10l4 5-9 11z') + P('M3 9h18M9 4l-2 5 5 11 5-11-2-5'),
  paw: W('M7.5 15c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5c0 2-1.5 3-3 3-.8 0-1-.6-1.5-.6s-.7.6-1.5.6c-1.5 0-3-1-3-3z') + P('M7.5 15c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5c0 2-1.5 3-3 3-.8 0-1-.6-1.5-.6s-.7.6-1.5.6c-1.5 0-3-1-3-3z') + C(5.5, 10, 1.6) + C(9.3, 6.3, 1.7) + C(14.7, 6.3, 1.7) + C(18.5, 10, 1.6),
  trophy: W('M7 3h10v6a5 5 0 01-10 0z') + P('M7 3h10v6a5 5 0 01-10 0z') + P('M7 5H4c0 3 1.5 4.5 3.3 5M17 5h3c0 3-1.5 4.5-3.3 5') + P('M12 14v4M8 21h8M9.5 18h5v3h-5z'),
  swirl: P('M12 12m-1.5 0a1.5 1.5 0 103 0c0-2.5-4.5-3-6 0s1 7.5 5.5 7.5 7.5-4 7-8.5-4.5-8-9.5-7') + DOT(12, 12, 1),
  cog: C(12, 12, 3) + W('M12 2.5l1.6 2.3 2.7-.8.6 2.7 2.7.6-.8 2.7 2.3 1.6-2.3 1.6.8 2.7-2.7.6-.6 2.7-2.7-.8L12 21.5l-1.6-2.3-2.7.8-.6-2.7-2.7-.6.8-2.7L2.9 12l2.3-1.6-.8-2.7 2.7-.6.6-2.7 2.7.8z') + P('M12 2.5l1.6 2.3 2.7-.8.6 2.7 2.7.6-.8 2.7 2.3 1.6-2.3 1.6.8 2.7-2.7.6-.6 2.7-2.7-.8L12 21.5l-1.6-2.3-2.7.8-.6-2.7-2.7-.6.8-2.7L2.9 12l2.3-1.6-.8-2.7 2.7-.6.6-2.7 2.7.8z'),
  puzzle: W('M4 8h4a2 2 0 114 0h4v4a2 2 0 110 4v4h-4a2 2 0 10-4 0H4v-4a2 2 0 100-4z') + P('M4 8h4a2 2 0 114 0h4v4a2 2 0 110 4v4h-4a2 2 0 10-4 0H4v-4a2 2 0 100-4z'),
  disk: W('M4 4h13l3 3v13H4z') + P('M4 4h13l3 3v13H4z') + P('M8 4v5h8V4M7 20v-6h10v6') + P('M13 5.5v2'),
  pack: W('M6 9a6 6 0 0112 0v11H6z') + P('M6 9a6 6 0 0112 0v11H6z') + P('M9.5 4.2a2.5 2.5 0 015 0') + P('M8 13h8v4H8zM12 13v1.5'),
  phone: W('M7 2.5h10v19H7z') + P('M7 2.5h10v19H7zM7 5.5h10M7 18h10') + DOT(12, 19.8, .8),
  tent: W('M2.5 20L12 4l9.5 16z') + P('M2.5 20L12 4l9.5 16zM12 4v16') + P('M9 20l3-5 3 5'),
};
export const ICON_IDS = Object.keys(ICONS);

export function iconSVG(id, { size = 18, title = '' } = {}){
  const g = ICONS[id]; if (!g) return '';
  const s = Math.max(8, Math.min(96, Math.round(+size) || 18));
  return `<svg class="ink-ic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${title ? `<title>${String(title).replace(/[<>&"]/g, '')}</title>` : ''}${g}</svg>`;
}

// The panels' leading emoji, and the inked icon each becomes. Only an emoji at the very start of a button, a heading or
// a summary is swapped (inkLead), so text, titles, inputs and textareas keep theirs.
export const EMOJI_INK = {
  '📜':'scroll', '🎲':'die', '⚔':'swords', '📍':'pin', '🌙':'moon', '🗺':'map', '🗣':'speech', '🕳':'pit', '📸':'camera', '🏰':'castle',
  '🎭':'masks', '🪑':'prop', '🧭':'compass', '🤫':'hush', '🖨':'print', '📺':'tv', '👁':'gaze', '🛡':'hero', '🛠':'build', '🔨':'build',
  '🔍':'lens', '📖':'story', '📋':'log', '👹':'bestiary', '🕯':'night', '🦇':'whim', '🚪':'door', '☕':'cup', '💰':'pouch', '🗝':'key',
  '📣':'noise', '📢':'noise', '🏹':'bow', '🚶':'walker', '👑':'crown', '📚':'books', '🔥':'flame', '🔔':'bell', '✨':'sparkle', '🤚':'hand',
  '🏮':'lantern', '👥':'people', '🍂':'leaf', '⏳':'hourglass', '💥':'burst', '🗳':'vote', '📤':'send', '🏃':'run', '🪤':'trap', '🌫':'mist',
  '🏠':'house', '⛏':'dig', '✎':'build', '🧍':'tokens', '🗡':'swords', '☾':'moon', '💎':'gem', '🐾':'paw', '🏆':'trophy', '🌀':'swirl', '🤖':'cog', '🔧':'build', '🧩':'puzzle', '💾':'disk', '🎒':'pack', '📱':'phone', '📲':'phone', '⛺':'tent', '📒':'log', '🗂':'log', '✉':'hush', '🔎':'lens', '🌿':'leaf', '🖼':'camera',
};
const LEAD = new RegExp(`(<(?:button|h2|h3|h4|summary)\\b[^>]*>)(\\s*)(${Object.keys(EMOJI_INK).map(e => e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\uFE0F?(?=\\s)`, 'gu');
export function inkLead(html, size = 15){
  if (typeof html !== 'string' || !html) return '';
  return html.replace(LEAD, (m, tag, sp, e) => `${tag}${sp}${iconSVG(EMOJI_INK[e], { size })}`);
}

// The same swap for a live element's first text: which icon, and the text left after it (null: leave it alone).
const LEAD_TEXT = new RegExp(`^(\\s*)(${Object.keys(EMOJI_INK).map(e => e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\uFE0F?(\\s[^]*)$`, 'u');
export function inkTarget(text){
  if (typeof text !== 'string') return null;
  const m = text.match(LEAD_TEXT); if (!m) return null;
  return { id:EMOJI_INK[m[2]], rest:m[3] };
}
