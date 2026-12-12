/* THE SITE HEARS THE FIGHT, PAINTED — the DM's card when a garrison is raised: a long hall seen from the side, the
   fight on the left (steel striking sparks, the noise rolling out in rings), a bell swinging on its bracket, and down
   the hall the answer: each group coming as a knot of dark shapes with eyes and a torch in a doorway, a runner
   sprinting ahead with word, and the ones who hold back as eyes in a black door. alarmSVG({ g, w:wait, r, c }).
   Pure: strings only. 640 by 280. */
const f = v => Math.round(v * 10) / 10;
const hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : d;
const rng = seed => { let s = (seed >>> 0) || 7; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
let n = 0;
// a dark shape with eyes, feet at (x, y)
const shape = (x, y, h, r) => { const s = h / 60, lean = f((r() - .5) * 6);
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M-12 0 L-10 -34 Q-14 -40 -8 -48 Q0 -58 8 -48 Q14 -40 10 -34 L12 0 Z" fill="#0c0a0e" transform="skewX(${lean})"/><circle cx="-3" cy="-46" r="1.8" fill="#ff4030"/><circle cx="4" cy="-46" r="1.8" fill="#ff4030"/></g>`; };
const torch = (x, y, P) => `<path d="M${x} ${y} l3 -22" stroke="#3a2412" stroke-width="3"/><path d="M${x + 3} ${y - 22} q-7 -10 0 -20 q7 10 0 20 Z" fill="#ffb040"/><circle cx="${x + 3}" cy="${y - 30}" r="36" fill="url(#${P}t)"/>`;

export function alarmSVG({ g = 1, w = 0, r = 0, c = [] } = {}, { w:W = 640 } = {}){
  g = Math.max(0, Math.min(4, g | 0)); w = Math.max(0, Math.min(3, w | 0)); r = Math.max(0, Math.min(2, r | 0));
  const P = `al${n++}_`, rr = rng(g * 31 + w * 7 + r * 3 + 1), floor = hex(c[0], '#3a3430'), wall = hex(c[1], '#2a2422'), trim = hex(c[2], '#8a7a5a');
  const doors = [300, 400, 500, 590];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${W}" height="${Math.round(W * 280 / 640)}" role="img" aria-label="The site hears the fight">
    <defs><radialGradient id="${P}t"><stop offset="0" stop-color="#ffa040" stop-opacity=".45"/><stop offset="1" stop-color="#ffa040" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}f" cx=".15" cy=".6" r=".5"><stop offset="0" stop-color="#ff6040" stop-opacity=".35"/><stop offset="1" stop-color="#ff6040" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#14100c"/></linearGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    <rect width="640" height="280" fill="${wall}"/>${Array.from({ length:7 }, (_, i) => Array.from({ length:12 }, (_, j) => `<rect x="${j * 56 - (i % 2) * 28}" y="${i * 30}" width="56" height="30" fill="none" stroke="#000" stroke-opacity=".25"/>`).join('')).join('')}
    <rect y="218" width="640" height="62" fill="${floor}"/><path d="M0 218 H640" stroke="${trim}" stroke-width="3" opacity=".6"/>
    <rect width="640" height="280" fill="url(#${P}f)"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${120 + i * 40} ${70 - i * 6} a${40 + i * 30} ${60 + i * 30} 0 0 1 0 ${120 + i * 40}" stroke="#ffd0a0" stroke-width="${3 - i * .5}" fill="none" opacity="${f(.55 - i * .12)}" stroke-dasharray="${i ? '6 6' : '0'}"/>`).join('')}
    <g><path d="M52 218 L66 150 L80 218 M58 180 L86 160" stroke="#1a1214" stroke-width="10" stroke-linecap="round"/><circle cx="66" cy="140" r="11" fill="#1a1214"/><path d="M86 160 L112 128" stroke="#c8c8d0" stroke-width="4"/>
    <path d="M140 218 L128 152 L116 218 M134 176 L108 132" stroke="#1a1214" stroke-width="10" stroke-linecap="round"/><circle cx="130" cy="142" r="11" fill="#1a1214"/><path d="M108 132 L118 104" stroke="#c8c8d0" stroke-width="4"/>
    ${Array.from({ length:10 }, (_, i) => `<path d="M112 124 l${f(Math.cos(i * .63) * (10 + (i % 3) * 6))} ${f(Math.sin(i * .63) * (10 + (i % 3) * 6))}" stroke="#ffe080" stroke-width="2" stroke-linecap="round"/>`).join('')}</g>
    <g transform="rotate(-18 210 40)"><path d="M180 26 H232" stroke="#3a2a1a" stroke-width="6"/><path d="M210 30 V40" stroke="#2a2a2a" stroke-width="3"/><path d="M194 74 Q194 42 210 40 Q226 42 226 74 Z" fill="#a88040" stroke="#4a3418" stroke-width="2.5"/><circle cx="210" cy="78" r="5" fill="#4a3418"/></g>
    ${[0, 1, 2].map(i => `<path d="M${238 + i * 12} ${36 + i * 2} q8 16 0 32" stroke="#ffe0a0" stroke-width="2" fill="none" opacity="${f(.8 - i * .22)}"/>`).join('')}
    ${doors.map((x, i) => `<path d="M${x - 26} 218 V120 Q${x} 96 ${x + 26} 120 V218 Z" fill="url(#${P}d)" stroke="${trim}" stroke-width="3" opacity="${i < g + (w ? 1 : 0) ? 1 : .6}"/>`).join('')}
    ${Array.from({ length:g }, (_, i) => { const x = doors[i]; return `${torch(x + 18, 214, P)}${[-12, 0, 12].map((dx, j) => shape(x + dx - 6, 218, 74 + (j % 2) * 14, rr)).join('')}`; }).join('')}
    ${w ? `${Array.from({ length:w + 1 }, (_, j) => `<circle cx="${doors[Math.min(3, g)] - 8 + j * 8}" cy="${150 + j * 14}" r="2" fill="#ff4030"/><circle cx="${doors[Math.min(3, g)] - 2 + j * 8}" cy="${150 + j * 14}" r="2" fill="#ff4030"/>`).join('')}` : ''}
    ${Array.from({ length:r }, (_, i) => { const x = 250 - i * 40; return `<g transform="translate(${x} 218)"><path d="M-10 0 L0 -26 L12 -4 M0 -26 L4 -46 M4 -40 L-14 -30 M4 -40 L18 -48" stroke="#0c0a0e" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="6" cy="-54" r="7" fill="#0c0a0e"/><path d="M24 -40 h18 M22 -30 h14 M26 -20 h10" stroke="#b8a888" stroke-width="2" opacity=".6"/></g>`; }).join('')}
    <rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#c84a3a" stroke-width="2" opacity=".6"/></svg>`;
}
