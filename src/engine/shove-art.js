/* A SHOVE, PAINTED — one creature putting its weight into another (game/combat.js shove, SRD's Shove), in a
   torchlit stone room: pushed back with dust and the scrape of its feet, knocked flat on the flags, standing firm
   with its feet braced while the shover's hands stop dead against it, or slammed against the wall with nowhere to go.
   shoveSVG({ out }, { w }). Pure: strings only. 640 by 280. */
export const SHOVE_OUTS = ['pushed', 'prone', 'resisted', 'stuck'];
const SAY = { pushed:'Pushed back', prone:'Knocked prone', resisted:'Stands firm', stuck:'Nowhere to go' };
let n = 0;
const INK = '#120e10', LIT = '#e0a050';

// the shover: leaning in, arms out to (hx, hy)
const shover = (x, lean = 18, hx = 70, hy = -64) => `<g transform="translate(${x} 236)"><ellipse cx="10" cy="2" rx="34" ry="6" fill="#000" opacity=".5"/>
  <path d="M-22 0 L-6 -50 M6 -50 L-2 0" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-12 -52 Q${lean - 18} -96 ${lean + 2} -108 Q${lean + 22} -100 ${lean + 14} -52 Z" fill="${INK}"/>
  <circle cx="${lean + 14}" cy="-120" r="14" fill="${INK}"/><path d="M${lean + 4} -96 L${hx - 8} ${hy} M${lean + 10} -86 L${hx - 6} ${hy + 14}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M${lean + 2} -108 Q${lean + 22} -100 ${lean + 14} -52" stroke="${LIT}" stroke-width="2.5" fill="none" opacity=".7"/></g>`;
// the one shoved, standing at x, tipped by tilt degrees
const target = (x, tilt = 0, braced = false) => `<g transform="translate(${x} 236) rotate(${tilt} 0 0)"><ellipse cx="0" cy="2" rx="30" ry="6" fill="#000" opacity=".5"/>
  <path d="M${braced ? -20 : -10} 0 L-6 -50 M6 -50 L${braced ? 22 : 12} 0" stroke="#1e1820" stroke-width="12" stroke-linecap="round"/><path d="M-20 -50 Q-22 -104 0 -112 Q22 -104 20 -50 Z" fill="#1e1820"/>
  <circle cx="0" cy="-126" r="15" fill="#1e1820"/><path d="M-18 -96 L-30 -64 M18 -96 L${braced ? 8 : 30} ${braced ? -70 : -64}" stroke="#1e1820" stroke-width="10" stroke-linecap="round"/>
  <path d="M-20 -50 Q-22 -104 0 -112" stroke="${LIT}" stroke-width="2.5" fill="none" opacity=".8"/></g>`;
const dust = (x, y, k = 6, s = 1) => Array.from({ length:k }, (_, i) => `<circle cx="${x + (i - k / 2) * 12 * s}" cy="${y - (i % 3) * 6}" r="${(7 + (i % 3) * 4) * s}" fill="#8a7a68" opacity="${(.22 - (i % 3) * .05).toFixed(2)}"/>`).join('');

const DRAW = {
  pushed:() => `${shover(170, 26, 150, -64)}${[0, 1, 2, 3].map(i => `<path d="M${352 + i * 4} ${140 + i * 22} H${300 - i * 10}" stroke="${LIT}" stroke-width="2" opacity="${(.5 - i * .08).toFixed(2)}"/>`).join('')}
    ${target(410, 12)}<path d="M330 238 Q370 244 400 238" stroke="#3a2e24" stroke-width="4" fill="none"/>${dust(360, 232, 7)}<path d="M470 110 L520 110 L510 100 M520 110 L510 120" stroke="${LIT}" stroke-width="3" fill="none" opacity=".7"/>`,
  prone:() => `${shover(190, 30, 180, -40)}<g transform="translate(400 232)"><ellipse cx="10" cy="6" rx="80" ry="9" fill="#000" opacity=".5"/><path d="M-50 -6 Q0 -22 54 -10 L56 2 Q0 4 -50 6 Z" fill="#1e1820"/><circle cx="72" cy="-8" r="15" fill="#1e1820"/>
    <path d="M-50 -2 L-96 -4 M-46 4 L-90 12" stroke="#1e1820" stroke-width="11" stroke-linecap="round"/><path d="M30 -12 L40 -40 M10 -14 L-6 -38" stroke="#1e1820" stroke-width="9" stroke-linecap="round"/><path d="M-50 -6 Q0 -22 54 -10" stroke="${LIT}" stroke-width="2.5" fill="none" opacity=".8"/></g>
    ${dust(330, 240, 5, 1)}${[[350, 150], [390, 136], [430, 152]].map(([x, y]) => `<path d="M${x} ${y} l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 Z" fill="#f0d890" opacity=".8"/>`).join('')}`,
  resisted:() => `${shover(200, 6, 140, -78)}${target(372, -4, true)}<circle cx="340" cy="158" r="40" fill="url(#P_g)"/>${Array.from({ length:8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(340 + Math.cos(a) * 12).toFixed(1)} ${(158 + Math.sin(a) * 12).toFixed(1)} L${(340 + Math.cos(a) * 28).toFixed(1)} ${(158 + Math.sin(a) * 28).toFixed(1)}" stroke="#ffe0a0" stroke-width="3"/>`; }).join('')}
    <path d="M346 240 h-14 M398 240 h14" stroke="#3a2e24" stroke-width="5"/>`,
  stuck:() => `<rect x="470" y="40" width="170" height="200" fill="#2a2420"/>${Array.from({ length:6 }, (_, r) => Array.from({ length:3 }, (_, c) => `<rect x="${470 + c * 60 - (r % 2) * 30}" y="${40 + r * 34}" width="58" height="32" fill="#3a322a" stroke="#1a1612" stroke-width="2"/>`).join('')).join('')}
    <rect x="466" y="40" width="10" height="200" fill="#1a1612"/>${shover(250, 30, 230, -70)}${target(436, 6)}<path d="M472 100 l10 14 l-6 12 l12 16 M474 150 l14 8 l-4 16" stroke="#0a0806" stroke-width="3" fill="none"/>${dust(470, 220, 5)}`,
};

export function shoveSVG({ out = 'pushed' } = {}, { w = 640 } = {}){
  if (!SHOVE_OUTS.includes(out)) return '';
  const P = `sh${n++}_`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="Shove: ${SAY[out]}">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16110e"/><stop offset="1" stop-color="#2a201a"/></linearGradient>
    <radialGradient id="${P}t" cx=".12" cy=".3" r=".7"><stop offset="0" stop-color="#ffb050" stop-opacity=".35"/><stop offset="1" stop-color="#ffb050" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}g"><stop offset="0" stop-color="#ffd890" stop-opacity=".6"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    <rect width="640" height="280" fill="url(#${P}s)"/>${Array.from({ length:5 }, (_, r) => Array.from({ length:8 }, (_, c) => `<rect x="${c * 86 - (r % 2) * 43}" y="${r * 34}" width="84" height="32" fill="#201a16" stroke="#120e0c" stroke-width="2"/>`).join('')).join('')}
    <rect y="236" width="640" height="44" fill="#2a221c"/>${Array.from({ length:8 }, (_, i) => `<path d="M${i * 90} 236 L${i * 90 - 30} 280" stroke="#16120e" stroke-width="2"/>`).join('')}
    <g transform="translate(60 92)"><rect x="-4" y="0" width="8" height="40" fill="#3a2a1a"/><path d="M0 0 Q-12 -16 0 -34 Q12 -16 0 0 Z" fill="#ffb040"/><path d="M0 -4 Q-5 -12 0 -22 Q5 -12 0 -4 Z" fill="#fff0b0"/></g><rect width="640" height="280" fill="url(#${P}t)"/>
    ${DRAW[out]().replace(/P_g/g, `${P}g`)}
    <text x="320" y="268" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#e0c8a0">${SAY[out]}</text>
    <rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
