/* THE WANDERER'S ROAD, PAINTED — the turns of a solo run get pictures of their own: waking in the Village of Barovia
   (cold stone, the wall of white behind, one tavern window lit, and the castle high above, watching), falling (the
   Mists closing over a still shape, and far off a lit window you will wake by), the fight won (the road quiet, and up
   the valley a window in the castle going dark), a level reached (the hero on a rise with the lantern flaring and the
   road behind them winding back the whole way). Pure: strings only. 640 by 320. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const INK = '#0a080a';
const pine = (x, y, h, c) => `<path d="M${f(x)} ${f(y - h)} L${f(x - h * .26)} ${f(y - h * .48)} L${f(x - h * .12)} ${f(y - h * .48)} L${f(x - h * .34)} ${f(y)} L${f(x + h * .34)} ${f(y)} L${f(x + h * .12)} ${f(y - h * .48)} L${f(x + h * .26)} ${f(y - h * .48)} Z" fill="${c}"/>`;
const glow = (x, y, r, c = '#ffb040', o = .35) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${o}"/>`;
const stars = (r, n = 30) => Array.from({ length: n }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 120)}" r="${f(.5 + r())}" fill="#e8e4f0" opacity="${f(.3 + r() * .5)}"/>`).join('');
const fogBand = (y, o, c = '#d8dce0') => `<path d="M0 ${y} Q160 ${y - 14} 320 ${y} T640 ${y} L640 ${y + 30} Q320 ${y + 16} 0 ${y + 30} Z" fill="${c}" opacity="${o}"/>`;
// The castle on its crag: (x, y) its foot, s its scale; lit: which windows are lit, dark: one going dark
function castle(x, y, s, { lit = [], dark = -1 } = {}){
  const W = [[-30, -96], [-10, -120], [12, -104], [34, -86], [-22, -70], [20, -66]];
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M-80 0 L-56 -40 L-40 -36 L-30 -60 L40 -60 L52 -34 L70 -40 L90 0 Z" fill="#0e0c12"/>
    <path d="M-40 -60 L-40 -110 L-46 -110 L-36 -134 L-26 -110 L-30 -110 L-30 -80 L-16 -80 L-16 -140 L-22 -140 L-10 -170 L2 -140 L-4 -140 L-4 -96 L6 -96 L6 -120 L0 -120 L12 -146 L24 -120 L18 -120 L18 -90 L30 -90 L30 -104 L26 -104 L36 -124 L46 -104 L42 -104 L42 -60 Z" fill="#141018"/>
    ${W.map(([wx, wy], i) => i === dark ? `<rect x="${wx - 2}" y="${wy - 3}" width="4" height="6" fill="#1a1010"/>${glow(wx, wy, 9, '#ff6020', .15)}`
      : lit.includes(i) ? `${glow(wx, wy, 6, '#ffb040', .35)}<rect x="${wx - 2}" y="${wy - 3}" width="4" height="6" fill="#ffc860"/>` : '').join('')}</g>`;
}
const SCENES = {
  wake(r){
    return `<rect width="640" height="320" fill="url(#jsk)"/>${stars(r, 20)}
      ${castle(500, 176, .8, { lit:[1] })}${glow(492, 80, 34, '#c02030', .12)}
      <path d="M0 320 L0 40 Q40 20 70 60 Q50 140 80 320 Z" fill="#e8ecef" opacity=".8"/><path d="M0 320 L0 20 Q80 0 120 80 Q100 200 140 320 Z" fill="#dfe4e8" opacity=".4"/><path d="M0 320 L0 0 Q120 10 170 100 Q150 220 190 320 Z" fill="#d8dde2" opacity=".2"/>
      ${Array.from({ length: 12 }, () => pine(140 + r() * 480, 190, 40 + r() * 30, '#1c2024')).join('')}
      <path d="M100 240 L100 196 L130 176 L160 196 L160 240 Z M180 240 L180 186 L214 160 L248 186 L248 240 Z M268 240 L268 200 L292 184 L316 200 L316 240 Z" fill="#141416"/>
      <path d="M352 240 L352 160 L362 140 L372 160 L372 240 Z M340 240 L340 196 L384 196 L384 240 Z" fill="#121214"/>
      ${glow(218, 206, 26, '#ffb040', .3)}<rect x="211" y="198" width="14" height="16" fill="#ffc860"/><path d="M218 198 L218 214 M211 206 L225 206" stroke="#3a2010" stroke-width="1.5"/>
      <path d="M0 320 L0 240 L640 236 L640 320 Z" fill="#2a2a2c"/>
      ${Array.from({ length: 22 }, (_, i) => `<path d="M${f(i * 30 + r() * 10)} ${f(258 + r() * 50)} l${f(14 + r() * 16)} 0" stroke="#3a3a3e" stroke-width="${f(1 + r() * 2)}"/>`).join('')}
      <path d="M250 300 Q300 284 340 290 L380 296 Q340 306 260 306 Z" fill="#4a3e34" stroke="${INK}" stroke-width="2"/><circle cx="246" cy="296" r="10" fill="#b89878" stroke="${INK}" stroke-width="2"/>
      ${fogBand(250, .35)}${fogBand(280, .3)}`;
  },
  lost(r){
    return `<rect width="640" height="320" fill="#1a1c22"/>${Array.from({ length: 10 }, () => pine(r() * 640, 220, 60 + r() * 50, '#24282c')).join('')}
      ${glow(560, 150, 30, '#ffb040', .25)}<rect x="555" y="144" width="10" height="12" fill="#ffc860" opacity=".8"/>
      <path d="M0 320 L0 230 L640 226 L640 320 Z" fill="#202224"/>
      <path d="M220 262 Q280 248 330 254 L370 262 Q330 272 230 270 Z" fill="#3a2e28" stroke="${INK}" stroke-width="2"/><circle cx="214" cy="260" r="10" fill="#9a8878" stroke="${INK}" stroke-width="2"/><path d="M290 268 L340 290" stroke="#5a5a60" stroke-width="3"/>
      ${[200, 170, 140, 110, 80].map((y, i) => fogBand(y + 110, .18 + i * .08, '#e0e4e8')).join('')}
      <path d="M0 0 L640 0 L640 140 Q480 220 320 190 Q160 160 0 230 Z" fill="#e8ecf0" opacity=".55"/><path d="M0 0 L640 0 L640 80 Q420 160 260 120 Q120 90 0 160 Z" fill="#f0f2f4" opacity=".55"/>
      <path d="M100 320 Q260 250 420 280 T640 260 L640 320 Z" fill="#eef0f2" opacity=".6"/>`;
  },
  won(r){
    return `<rect width="640" height="320" fill="url(#jsk)"/>${stars(r, 14)}
      ${castle(470, 196, .95, { lit:[0, 2, 4], dark:1 })}
      ${Array.from({ length: 16 }, () => pine(r() * 640, 230, 60 + r() * 60, '#161a1c')).join('')}
      <path d="M0 320 L0 230 Q320 214 640 232 L640 320 Z" fill="#26262a"/><path d="M160 320 Q260 270 300 240 Q330 222 420 222 Q380 260 460 320 Z" fill="#4a4036"/>
      ${[[200, 300, -30], [380, 296, 40], [250, 272, 70]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-20 0 L20 0" stroke="#7a7a80" stroke-width="3"/><path d="M-20 -4 L-26 0 L-20 4" fill="#5a3a20"/></g>`).join('')}
      <path d="M330 296 Q346 286 362 296 L360 302 L332 302 Z" fill="#2a2a30" opacity=".8"/>
      ${fogBand(222, .3)}`;
  },
  level(r){
    return `<rect width="640" height="320" fill="url(#jsk)"/>${stars(r, 34)}
      <path d="M0 320 L0 210 Q140 180 260 196 Q330 150 420 150 Q520 150 640 200 L640 320 Z" fill="#1c1e22"/>
      <path d="M60 320 Q120 280 90 250 Q60 226 150 216 Q240 206 210 190 Q190 176 300 168 Q360 164 380 158" stroke="#5a4a38" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M60 320 Q120 280 90 250 Q60 226 150 216 Q240 206 210 190 Q190 176 300 168 Q360 164 380 158" stroke="#c8a060" stroke-width="2" fill="none" stroke-dasharray="3 9" stroke-linecap="round"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + (i - 5.5) * .22, L = 90 + (i % 3) * 40; return `<path d="M388 80 L${f(388 + Math.cos(a) * L)} ${f(80 + Math.sin(a) * L)}" stroke="#ffd870" stroke-width="2" opacity=".35"/>`; }).join('')}
      ${glow(388, 80, 70, '#ffc040', .2)}${glow(388, 80, 30, '#ffe080', .45)}
      <g transform="translate(410 152)"><path d="M-14 0 L-10 -44 Q0 -58 10 -44 L14 0 Z" fill="#1a1416" stroke="#3a2a1a" stroke-width="2"/><circle cy="-58" r="9" fill="#1a1416" stroke="#3a2a1a" stroke-width="2"/>
        <path d="M-12 -40 L-22 -64 M10 -40 L20 -50" stroke="#1a1416" stroke-width="6" stroke-linecap="round"/><path d="M-12 -40 L-22 -64" stroke="#3a2a1a" stroke-width="1.5"/>
        <path d="M-4 0 L-4 -10 M4 0 L4 -10" stroke="#1a1416" stroke-width="6"/></g>
      <g transform="translate(388 78) scale(.8)"><path d="M-6 -10 L6 -10 L8 10 L-8 10 Z" fill="#ffe8a0" stroke="#5a4010" stroke-width="2"/><path d="M-8 -10 L8 -10 M-9 10 L9 10" stroke="#5a4010" stroke-width="3"/><path d="M0 -10 Q-3 -18 0 -22" stroke="#5a4010" stroke-width="2" fill="none"/></g>
      ${Array.from({ length: 14 }, () => `<circle cx="${f(340 + r() * 100)}" cy="${f(30 + r() * 110)}" r="${f(1 + r() * 1.5)}" fill="#ffe8a0" opacity="${f(.4 + r() * .5)}"/>`).join('')}
      ${fogBand(250, .25)}`;
  },
};
export const JOURNEY_KINDS = Object.keys(SCENES);
export function journeySVG(kind, { w = 640, seed = 1 } = {}){
  const draw = SCENES[kind]; if (!draw) return '';
  const r = rng(seed + kind.length * 7919);
  const sky = { wake:['#1a1e2a', '#5a5e68'], lost:['#1a1c22', '#3a3e44'], won:['#2a2e3a', '#7a7468'], level:['#0e1020', '#3a3048'] }[kind];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${Math.round(w / 2)}" class="journey-art">
    <defs><linearGradient id="jsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
    <radialGradient id="jvg" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient></defs>
    ${draw(r)}<rect width="640" height="320" fill="url(#jvg)"/></svg>`;
}
