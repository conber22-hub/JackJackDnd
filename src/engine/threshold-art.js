/* THE THRESHOLD'S EMBLEMS, PAINTED — the first screen's three doors and its two feature tiles drawn in code instead
   of emoji, so they look the same on every phone: the Count's crown with its blood-red stones (the DM's seat), a
   candle burning in its holder (the invitation), a dagger crossed over a lantern (walking the valley alone), the
   salt cellar, lantern and ladle of the Lantern & Ladle (Session Zero), and an hourglass with green sand still
   running (continue). thresholdSVG(kind). Pure: strings only. 120 by 120, on nothing. */
export const THRESHOLD_ART = ['dm', 'player', 'wander', 'salt', 'continue'];
let n = 0;
const GOLD = '#d8a850', DARK = '#3a2412';
const DRAW = {
  dm:P => `<path d="M22 86 L16 38 L40 60 L60 26 L80 60 L104 38 L98 86 Z" fill="url(#${P}g)" stroke="${DARK}" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="84" width="80" height="14" rx="3" fill="url(#${P}g)" stroke="${DARK}" stroke-width="3"/>
    ${[[16, 38], [60, 26], [104, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#f0d890" stroke="${DARK}" stroke-width="2"/>`).join('')}${[40, 60, 80].map(x => `<path d="M${x} 85 l6 6 l-6 6 l-6 -6 Z" fill="#c02030" stroke="#5a0a10" stroke-width="1.5"/>`).join('')}<circle cx="60" cy="66" r="7" fill="#c02030" stroke="#5a0a10" stroke-width="2"/><circle cx="58" cy="64" r="2" fill="#ff8090"/>`,
  player:P => `<circle cx="60" cy="34" r="30" fill="url(#${P}l)"/><ellipse cx="60" cy="100" rx="34" ry="9" fill="url(#${P}g)" stroke="${DARK}" stroke-width="3"/><path d="M90 98 q14 -2 12 -12 q-2 -8 -10 -6" fill="none" stroke="url(#${P}g)" stroke-width="5"/>
    <rect x="48" y="48" width="24" height="50" rx="2" fill="#efe4cc" stroke="#8a7a5a" stroke-width="2"/><path d="M48 50 q3 16 1 24 q-3 4 -3 -2 Z M68 50 q3 10 2 16 q-2 3 -3 -1 Z" fill="#fff6e0"/><path d="M60 48 v-6" stroke="#1a1210" stroke-width="2"/>
    <path d="M60 44 q-10 -14 0 -32 q10 18 0 32 Z" fill="#ffb03a"/><path d="M60 42 q-5 -8 0 -18 q5 10 0 18 Z" fill="#fff2c0"/>`,
  wander:P => `<g transform="translate(70 66)"><path d="M-18 -28 H18 L22 -18 H-22 Z" fill="url(#${P}g)" stroke="${DARK}" stroke-width="2.5"/><rect x="-18" y="-18" width="36" height="40" rx="4" fill="#ffcf70" fill-opacity=".85" stroke="${DARK}" stroke-width="3"/><path d="M-18 -4 H18 M0 -18 V22" stroke="${DARK}" stroke-width="2"/><path d="M-22 22 H22 L18 30 H-18 Z" fill="url(#${P}g)" stroke="${DARK}" stroke-width="2.5"/><path d="M-8 -28 Q0 -42 8 -28" fill="none" stroke="${DARK}" stroke-width="3"/><circle cx="0" cy="2" r="26" fill="url(#${P}l)"/></g>
    <g transform="rotate(-45 54 62)"><path d="M54 4 L62 18 L62 74 L46 74 L46 18 Z" fill="#d8dce4" stroke="#4a4e58" stroke-width="2.5"/><path d="M54 10 V72" stroke="#9aa0ac" stroke-width="1.5"/><rect x="34" y="74" width="40" height="8" rx="3" fill="url(#${P}g)" stroke="${DARK}" stroke-width="2.5"/><rect x="49" y="82" width="10" height="22" fill="#4a2a18" stroke="${DARK}" stroke-width="2"/><circle cx="54" cy="108" r="6" fill="url(#${P}g)" stroke="${DARK}" stroke-width="2"/></g>`,
  salt:P => `<rect x="8" y="98" width="104" height="12" rx="2" fill="#5a3a22" stroke="#2a1a0c" stroke-width="2"/>
    <path d="M22 98 L26 70 Q34 60 42 70 L46 98 Z" fill="#e8e4dc" stroke="#7a7670" stroke-width="2.5"/><path d="M28 62 Q34 54 40 62 Z" fill="#c8c4bc" stroke="#7a7670" stroke-width="2"/>${[[30, 58], [34, 56], [38, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#5a5650"/>`).join('')}${[[52, 96], [56, 94], [50, 92], [58, 97]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}
    <g transform="translate(84 62)"><circle cx="0" cy="6" r="30" fill="url(#${P}l)"/><path d="M-14 -20 H14 L16 -14 H-16 Z" fill="url(#${P}g)" stroke="${DARK}" stroke-width="2"/><rect x="-13" y="-14" width="26" height="34" rx="3" fill="#ffcf70" fill-opacity=".85" stroke="${DARK}" stroke-width="2.5"/><path d="M-16 20 H16 L14 26 H-14 Z" fill="url(#${P}g)" stroke="${DARK}" stroke-width="2"/><path d="M-6 -20 Q0 -32 6 -20" fill="none" stroke="${DARK}" stroke-width="2.5"/><path d="M0 4 q-4 -6 0 -12 q4 6 0 12 Z" fill="#fff2c0"/></g>
    <g transform="rotate(30 60 70)"><path d="M58 20 V74" stroke="#8a8a92" stroke-width="5" stroke-linecap="round"/><path d="M46 74 Q58 92 70 74 Z" fill="#a8a8b0" stroke="#4a4a52" stroke-width="2.5"/></g>`,
  continue:P => `<path d="M30 14 H90 M30 106 H90" stroke="url(#${P}g)" stroke-width="8" stroke-linecap="round"/><path d="M34 18 Q34 50 56 60 Q34 70 34 102 H86 Q86 70 64 60 Q86 50 86 18 Z" fill="#c8e0d8" fill-opacity=".18" stroke="#a8c0b8" stroke-width="3"/>
    <path d="M42 34 Q60 40 78 34 Q74 52 60 58 Q46 52 42 34 Z" fill="#9cc23c"/><path d="M60 58 V96" stroke="#9cc23c" stroke-width="2" stroke-dasharray="2 3"/><path d="M40 102 Q60 82 80 102 Z" fill="#9cc23c"/><circle cx="60" cy="62" r="34" fill="url(#${P}s)"/>`,
};
export function thresholdSVG(kind, { w = 120 } = {}){
  const draw = DRAW[kind]; if (!draw) return '';
  const P = `th${n++}_`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${w}" height="${w}" aria-hidden="true"><defs><linearGradient id="${P}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2cf7a"/><stop offset=".55" stop-color="${GOLD}"/><stop offset="1" stop-color="#8a6024"/></linearGradient>
    <radialGradient id="${P}l"><stop offset="0" stop-color="#ffc060" stop-opacity=".55"/><stop offset="1" stop-color="#ffc060" stop-opacity="0"/></radialGradient><radialGradient id="${P}s"><stop offset="0" stop-color="#9cc23c" stop-opacity=".25"/><stop offset="1" stop-color="#9cc23c" stop-opacity="0"/></radialGradient></defs>${draw(P)}</svg>`;
}
