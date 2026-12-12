/* THE LIGHTS GO OUT, PAINTED — what the table's TV shows when the DM puts the room in the dark: black, one candle
   on a table edge in the middle with its small circle of light, and at the edges of the dark pairs of eyes that open,
   look, and close again, each in its own time, with a little mist crossing the floor (all of it moves in a browser;
   a still picture shows the eyes open). From Gaze 6 one pair is his, red and larger. darkSVG({ gaze, seed }).
   Pure: strings only. 1600 by 900. */
const f = v => Math.round(v * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 13; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
let n = 0;
const EYES = [[160, 260], [330, 640], [1420, 220], [1280, 680], [90, 520], [1520, 460], [560, 140], [1060, 120]];
export function darkSVG({ gaze = 1, seed = 1 } = {}, { w = 1600 } = {}){
  const P = `dk${n++}_`, r = rng(seed * 37 + 3), his = gaze >= 6;
  const eyes = EYES.map(([x, y], i) => { const red = his && i === 0, s = red ? 1.6 : .8 + r() * .5, col = red ? '#ff2a3a' : ['#d8c860', '#a8d870', '#e8e0c0'][i % 3], gap = f(14 * s), dur = f(5 + r() * 7), at = f(r() * .6);
    return `<g transform="translate(${x} ${y})" opacity="${red ? 1 : f(.55 + r() * .35)}">${[-gap, gap].map(dx => `<ellipse cx="${dx}" cy="0" rx="${f(5 * s)}" ry="${f(3.2 * s)}" fill="${col}"><animate attributeName="ry" values="${f(3.2 * s)};${f(3.2 * s)};0;0;${f(3.2 * s)}" keyTimes="0;${at};${f(at + .05)};${f(at + .25)};1" dur="${dur}s" repeatCount="indefinite"/></ellipse>`).join('')}<circle cx="0" cy="0" r="${f(30 * s)}" fill="url(#${P}${red ? 'r' : 'e'})"/></g>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The lights are out">
    <defs><radialGradient id="${P}c" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb050" stop-opacity=".5"/><stop offset=".4" stop-color="#ff8030" stop-opacity=".14"/><stop offset="1" stop-color="#ff8030" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}e"><stop offset="0" stop-color="#e8e0a0" stop-opacity=".12"/><stop offset="1" stop-color="#e8e0a0" stop-opacity="0"/></radialGradient><radialGradient id="${P}m"><stop offset="0" stop-color="#9a96a8" stop-opacity=".1"/><stop offset="1" stop-color="#9a96a8" stop-opacity="0"/></radialGradient><radialGradient id="${P}r"><stop offset="0" stop-color="#ff2030" stop-opacity=".3"/><stop offset="1" stop-color="#ff2030" stop-opacity="0"/></radialGradient></defs>
    <rect width="1600" height="900" fill="#000"/>
    <ellipse cx="800" cy="520" rx="420" ry="300" fill="url(#${P}c)"><animate attributeName="rx" values="420;400;430;410;420" dur="2.3s" repeatCount="indefinite"/></ellipse>
    <path d="M560 640 Q800 610 1040 640 L1080 700 Q800 676 520 700 Z" fill="#1a100a"/><path d="M520 700 Q800 676 1080 700" stroke="#3a2414" stroke-width="3" fill="none"/>
    <g transform="translate(800 640)"><ellipse cx="0" cy="0" rx="40" ry="10" fill="#2a1a10"/><rect x="-16" y="-120" width="32" height="120" fill="#d8ccb0"/><path d="M-16 -120 q5 26 2 46 q-4 6 -5 0 Z M12 -120 q5 34 1 62 q-3 6 -5 0 Z" fill="#ece2c8"/><path d="M0 -120 v-10" stroke="#100a08" stroke-width="3"/>
    <path d="M0 -126 q-12 -18 0 -46 q12 26 0 46 Z" fill="#ffb53a"><animate attributeName="d" values="M0 -126 q-12 -18 0 -46 q12 26 0 46 Z;M0 -126 q-14 -16 3 -48 q9 28 -3 48 Z;M0 -126 q-12 -18 0 -46 q12 26 0 46 Z" dur="1.4s" repeatCount="indefinite"/></path><path d="M0 -130 q-5 -10 0 -22 q5 12 0 22 Z" fill="#fff4d0"/></g>
    ${eyes}
    ${Array.from({ length:5 }, () => { const x = r() * 1600, y = 720 + r() * 160; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(200 + r() * 200)}" ry="${f(16 + r() * 16)}" fill="url(#${P}m)"><animate attributeName="cx" values="${f(x)};${f(x + 120)};${f(x)}" dur="${f(14 + r() * 10)}s" repeatCount="indefinite"/></ellipse>`; }).join('')}</svg>`;
}
