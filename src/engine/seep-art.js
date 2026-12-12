/* THE SEEP, PAINTED — the campaign's horror has its own pictures for the moments it shows itself in a fight: a body
   seeded (green-black threads blooming under the skin), one that drops and keeps twitching, one pulled back up by the
   collarbones, a host that bursts, a body the Seep takes and stands up, one that stands up wearing a friend's face,
   and the dead that rise because they are his. Over the card on every screen. Pure: strings only. 640 by 320. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const SEEP_KINDS = ['seeded', 'twitch', 'rise', 'burst', 'takes', 'mimic', 'his'];
const GREEN = '#7ad070', THREAD = '#3a6a40', SKIN = '#8a8478';

// A standing figure, feet at (x, y), h tall; arms out a little. lift: a hand's breadth off the ground (hung by threads)
const stand = (x, y, h, col, lift = 0, rim = '#3a5a40') => { const s = h / 160, T = `transform="translate(${f(x)} ${f(y - lift)}) scale(${f(s)})"`;
  return `<circle ${T} cx="0" cy="-146" r="14" fill="${col}" stroke="${rim}" stroke-width="2.5"/><path ${T} d="M-6 -132 L6 -132 L22 -120 L30 -64 L22 -62 L14 -104 L12 -60 L16 0 L4 0 L0 -50 L-4 0 L-16 0 L-12 -60 L-14 -104 L-22 -62 L-30 -64 L-22 -120 Z" fill="${col}" stroke="${rim}" stroke-width="2.5"/>`; };
const headY = (y, h, lift = 0) => y - lift - 146 * h / 160;   // (where a standing figure's head is)
// a pale light behind a figure, so its outline reads on the dark
const backlight = (P, x, y, rx = 120, ry = 150) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${P}back)"/>`;
// The same figure lying, head to the right
const prone = (x, y, len, col) => { const s = len / 160;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(-90)" stroke="#3a5a40" stroke-width="2.5"><circle cx="0" cy="-146" r="14" fill="${col}"/><path d="M-10 -132 L10 -132 L18 -60 L16 0 L4 0 L0 -50 L-4 0 L-16 0 L-18 -60 Z" fill="${col}"/><path d="M14 -120 L30 -84 L22 -80 L12 -104 Z M-14 -120 L-34 -96 L-28 -90 L-12 -104 Z" fill="${col}"/></g>`; };
// Threads: curling lines from (x0,y0) toward (x1,y1)
const threads = (r, x0, y0, x1, y1, n, col = THREAD, w = 2.4) => Array.from({ length:n }, () => {
  const ax = x0 + (r() - .5) * 30, bx = x1 + (r() - .5) * 60, by = y1 + (r() - .5) * 40, c1 = ax + (r() - .5) * 80, c2 = by + (r() - .5) * 60;
  return `<path d="M${f(ax)} ${f(y0)} Q${f(c1)} ${f(c2)} ${f(bx)} ${f(by)}" stroke="${col}" stroke-width="${f(w * (.5 + r()))}" fill="none" stroke-linecap="round" opacity="${f(.5 + r() * .5)}"/>`; }).join('');
const floor = (P, r, tone = '#14181a') => `<rect width="640" height="320" fill="url(#${P}bg)"/><path d="M0 236 L640 230 L640 320 L0 320 Z" fill="${tone}"/>
  ${Array.from({ length:9 }, (_, i) => `<path d="M${f(i * 80 + r() * 20)} 236 L${f(i * 80 - 40 + r() * 30)} 320" stroke="#0a0c0c" stroke-width="2" opacity=".6"/>`).join('')}
  ${Array.from({ length:5 }, () => `<ellipse cx="${f(r() * 640)}" cy="${f(270 + r() * 40)}" rx="${f(30 + r() * 50)}" ry="${f(5 + r() * 5)}" fill="#2a4a2e" opacity=".35"/>`).join('')}`;

const SCENE = {
  seeded:(P, r) => `${floor(P, r)}${backlight(P, 320, 160)}${stand(320, 270, 210, '#1a1a1c')}
    <g clip-path="url(#${P}fig)">${threads(r, 320, 120, 320, 220, 26, GREEN, 2)}${threads(r, 320, 160, 300, 80, 14, '#2a5a30', 3)}</g>
    ${Array.from({ length:7 }, () => `<circle cx="${f(300 + r() * 40)}" cy="${f(110 + r() * 120)}" r="${f(2 + r() * 3)}" fill="${GREEN}" opacity=".85"/>`).join('')}
    <circle cx="320" cy="170" r="90" fill="url(#${P}glow)"/>`,
  twitch:(P, r) => `${floor(P, r)}${backlight(P, 340, 230, 220, 70)}${prone(440, 254, 200, '#1a1a1c')}
    ${[[260, 236], [330, 230], [400, 238], [452, 226]].map(([x, y]) => `<path d="M${x - 8} ${y - 10} l6 -8 M${x} ${y - 14} l0 -10 M${x + 8} ${y - 10} l-6 -8" stroke="#c8d8c0" stroke-width="2" opacity=".7" stroke-linecap="round"/>`).join('')}
    ${threads(r, 330, 252, 330, 300, 12, THREAD, 2)}<circle cx="340" cy="250" r="80" fill="url(#${P}glow)" opacity=".7"/>`,
  rise:(P, r) => `${floor(P, r)}${backlight(P, 320, 160)}
    ${threads(r, 312, 112, 320, 300, 10, THREAD, 3)}${threads(r, 328, 112, 330, 300, 10, THREAD, 3)}
    ${stand(320, 270, 200, '#1c1a1a', 14)}
    <path d="M306 108 Q312 118 320 110 Q328 118 334 108" stroke="${GREEN}" stroke-width="3" fill="none"/>
    <circle cx="315" cy="74" r="2.6" fill="${GREEN}"/><circle cx="325" cy="74" r="2.6" fill="${GREEN}"/><circle cx="320" cy="200" r="100" fill="url(#${P}glow)" opacity=".6"/>`,
  burst:(P, r) => `${floor(P, r)}
    <circle cx="320" cy="170" r="110" fill="url(#${P}glow)"/>
    ${Array.from({ length:18 }, (_, i) => { const a = i / 18 * Math.PI * 2, L = 70 + r() * 90; return `<path d="M${f(320 + Math.cos(a) * 30)} ${f(170 + Math.sin(a) * 30)} Q${f(320 + Math.cos(a + .2) * L * .6)} ${f(170 + Math.sin(a + .2) * L * .6)} ${f(320 + Math.cos(a) * L)} ${f(170 + Math.sin(a) * L)}" stroke="${i % 3 ? '#4a7a40' : GREEN}" stroke-width="${f(3 + r() * 4)}" fill="none" stroke-linecap="round"/>`; }).join('')}
    ${Array.from({ length:26 }, () => { const a = r() * Math.PI * 2, d = 60 + r() * 160; return `<circle cx="${f(320 + Math.cos(a) * d)}" cy="${f(170 + Math.sin(a) * d * .7)}" r="${f(2 + r() * 5)}" fill="${r() < .5 ? GREEN : '#2a4a2a'}"/>`; }).join('')}
    <path d="M286 150 Q270 110 300 120 Q320 90 340 118 Q372 110 356 150 Q380 180 346 196 Q330 220 300 200 Q262 196 286 150 Z" fill="#2a3a26" stroke="#9ad08a" stroke-width="2" opacity=".75"/>`,
  takes:(P, r) => `${floor(P, r)}${backlight(P, 430, 170)}${backlight(P, 200, 250, 140, 50)}
    ${prone(260, 262, 150, '#1a1a1c')}${threads(r, 240, 258, 420, 150, 14, THREAD, 2.4)}
    ${stand(430, 272, 190, '#1e2420')}
    <g opacity=".7">${threads(r, 430, 110, 430, 260, 8, '#4a8a4a', 1.4)}</g>
    <circle cx="425" cy="100" r="2.6" fill="${GREEN}"/><circle cx="435" cy="100" r="2.6" fill="${GREEN}"/><circle cx="430" cy="190" r="90" fill="url(#${P}glow)" opacity=".7"/>`,
  mimic:(P, r) => `${floor(P, r, '#141218')}${backlight(P, 230, 170, 100)}${backlight(P, 410, 170, 100)}
    ${stand(230, 272, 196, '#2a2420')}${stand(410, 272, 196, '#1c2420')}
    <circle cx="230" cy="93" r="17" fill="#c89a7a"/><circle cx="225" cy="91" r="2.4" fill="#2a1a10"/><circle cx="235" cy="91" r="2.4" fill="#2a1a10"/>
    <circle cx="410" cy="93" r="17" fill="#a8b098"/><circle cx="405" cy="91" r="3" fill="${GREEN}"/><circle cx="415" cy="91" r="3" fill="${GREEN}"/><path d="M402 101 Q410 107 418 101" stroke="#2a3a26" stroke-width="2" fill="none"/>
    <g opacity=".6">${threads(r, 410, 124, 410, 260, 5, '#4a8a4a', 1.2)}</g><path d="M320 60 L320 290" stroke="#c8c8d0" stroke-width="2" stroke-dasharray="4 8" opacity=".4"/>
    <circle cx="410" cy="110" r="50" fill="url(#${P}glow)" opacity=".8"/>`,
  his:(P, r) => `<rect width="640" height="320" fill="#120608"/><circle cx="500" cy="70" r="34" fill="#a01a20" opacity=".85"/><circle cx="500" cy="70" r="90" fill="#a01a20" opacity=".15"/>
    <path d="M0 240 L640 232 L640 320 L0 320 Z" fill="#1a0c0e"/>
    ${[110, 230, 350, 470].map((x, i) => { const h = 150 + r() * 40, lift = i % 2 ? 10 : 0, X = x + r() * 20, y = headY(272, h, lift);
      return `${stand(X, 272, h, '#0c0608', lift, '#5a1a1a')}<circle cx="${f(X - 4)}" cy="${f(y - 1)}" r="2.4" fill="#ff4040"/><circle cx="${f(X + 4)}" cy="${f(y - 1)}" r="2.4" fill="#ff4040"/>`; }).join('')}
    ${Array.from({ length:7 }, () => `<path d="M${f(60 + r() * 520)} 300 l${f(-10 + r() * 20)} -24" stroke="#3a1a1a" stroke-width="5" stroke-linecap="round"/>`).join('')}`,
};
/* kind: one of SEEP_KINDS; seed varies it. → SVG */
export function seepSVG(kind, { seed = 1, w = 640 } = {}){
  const k = SEEP_KINDS.includes(kind) ? kind : 'seeded', P = `sp${k}${(seed >>> 0) % 997}`, r = rng(seed + k.length * 7919);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${Math.round(w / 2)}" role="img" aria-label="The Seep: ${k}">
  <defs><radialGradient id="${P}bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#1e2a22"/><stop offset="1" stop-color="#060808"/></radialGradient>
    <radialGradient id="${P}glow"><stop offset="0" stop-color="${GREEN}" stop-opacity=".35"/><stop offset="1" stop-color="${GREEN}" stop-opacity="0"/></radialGradient>
    <clipPath id="${P}fig">${stand(320, 270, 210, '#000', 0, 'none')}</clipPath>
    <radialGradient id="${P}back"><stop offset="0" stop-color="#8ab090" stop-opacity=".32"/><stop offset="1" stop-color="#8ab090" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}vig" cx="50%" cy="50%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  ${SCENE[k](P, r)}<rect width="640" height="320" fill="url(#${P}vig)"/>
</svg>`;
}
// a seed from a name, so each body's scene differs but stays the same
export const seepSeed = s => { let h = 2166136261; for (const c of String(s || '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
