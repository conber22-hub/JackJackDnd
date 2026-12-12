/* THE ROADSIDE, PAINTED — the Wanderer's scenes met on the road (data/wander.js MOMENTS) are painted at the head of
   the scene, and the painting changes with what you chose: the cart in the mud (heaved free, its basket open, or the
   old woman left watching you go), the man on the rope (cut down to an empty noose, left hanging, or barefoot), the
   roadside shrine (sun on the stones, a coin ringing in the bowl, or the bowl gone and the candle over), the peddler at
   her fire (a red bottle held up, or the smoke of her story taking shapes), the pup in the snare (the snare sprung and
   empty, a still grey shape, or left whining). Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
const INK = '#120e0c';
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => ((seed = Math.imul(seed ^ (seed >>> 15), 2246822507) ^ Math.imul(seed ^ (seed >>> 13), 3266489909)) >>> 0) / 4294967296;
const pine = (x, y, h, c = '#0e1210') => `<path d="M${f(x)} ${f(y - h)} L${f(x - h * .26)} ${f(y - h * .48)} L${f(x - h * .12)} ${f(y - h * .48)} L${f(x - h * .34)} ${f(y)} L${f(x + h * .34)} ${f(y)} L${f(x + h * .12)} ${f(y - h * .48)} L${f(x + h * .26)} ${f(y - h * .48)} Z" fill="${c}"/>`;
const glow = (x, y, r, c = '#ffb040', o = .35) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${o}"/>`;
const fog = (y, o, w = 640) => `<path d="M0 ${y} Q${w / 4} ${y - 8} ${w / 2} ${y} T${w} ${y} L${w} ${y + 16} Q${w / 2} ${y + 8} 0 ${y + 16} Z" fill="#c8ccd0" opacity="${o}"/>`;
// A cloaked figure standing, about (x, y) at its feet, h tall
const cloaked = (x, y, h, c = '#2a2420', hood = true) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(h / 100)})"><path d="M-22 0 L-16 -62 Q-14 -84 0 -88 Q14 -84 16 -62 L22 0 Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
  ${hood ? `<path d="M-14 -70 Q-14 -100 0 -102 Q14 -100 14 -70 Q0 -62 -14 -70 Z" fill="${c}" stroke="${INK}" stroke-width="2"/><ellipse cx="0" cy="-80" rx="7" ry="9" fill="#0a0806"/>` : `<circle cy="-96" r="11" fill="#c8a080" stroke="${INK}" stroke-width="2"/>`}</g>`;

function base(seed, { sky = ['#3a4450', '#8a8070'], ground = '#2a2a22', road = '#5a4a38' } = {}){
  const R = rng(seed);
  return `<defs><linearGradient id="mo${seed}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
    <rect width="640" height="240" fill="url(#mo${seed}s)"/>
    ${Array.from({ length: 14 }, (_, i) => pine(i * 48 + R() * 20, 150, 50 + R() * 40, '#4a5250')).join('')}${fog(132, .45)}
    ${Array.from({ length: 9 }, (_, i) => pine(i * 80 + R() * 30, 180, 80 + R() * 50, '#1c2220')).join('')}
    <path d="M0 240 L0 170 Q320 158 640 172 L640 240 Z" fill="${ground}"/><path d="M180 240 Q260 196 300 176 Q340 166 460 170 Q420 196 470 240 Z" fill="${road}"/>${fog(176, .25)}`;
}
const SCENES = {
  cart(k){
    const off = k === 'push', lid = k === 'basket';
    const cx = off ? 400 : 330, cy = off ? 186 : 200;
    return base(11) + `<path d="M260 218 Q330 202 410 218 Q330 232 260 218 Z" fill="#2a2016" opacity=".9"/>
      ${off ? `<path d="M290 216 L360 204 M300 222 L370 210" stroke="#1a1208" stroke-width="5" opacity=".7"/>${[0, 1, 2, 3].map(i => `<circle cx="${300 + i * 14}" cy="${206 - i * 6}" r="${3 + i % 2}" fill="#3a2a18"/>`).join('')}` : ''}
      <g transform="translate(${cx} ${cy}) rotate(${off ? 0 : -6})"><path d="M-70 -40 L70 -40 L64 -6 L-64 -6 Z" fill="#6a4a2a" stroke="${INK}" stroke-width="2.5"/>
        <path d="M-70 -40 L-110 -30 M-70 -32 L-110 -22" stroke="#5a3a20" stroke-width="4"/>
        <ellipse cx="-30" cy="-50" rx="24" ry="14" fill="#8a7a4a" stroke="${INK}" stroke-width="2"/><path d="M-40 -62 L-36 -56 M-26 -64 L-26 -56" stroke="#4a7a3a" stroke-width="3"/>
        <path d="M14 -40 L18 -66 L54 -66 L58 -40 Z" fill="#a07a40" stroke="${INK}" stroke-width="2"/><path d="M18 -66 Q36 -86 54 -66" stroke="${INK}" stroke-width="3" fill="none"/>
        ${lid ? `<path d="M18 -66 L30 -86 L60 -78 L54 -66 Z" fill="#8a6a30" stroke="${INK}" stroke-width="2"/>${glow(36, -66, 12, '#e0c060', .5)}` : `<path d="M18 -66 L54 -66 L52 -72 L20 -72 Z" fill="#8a6a30" stroke="${INK}" stroke-width="2"/>`}
        <g transform="translate(-40 ${off ? 0 : 6})"><circle r="26" fill="none" stroke="#3a2612" stroke-width="6"/>${[0, 45, 90, 135].map(a => `<path d="M0 0 L${f(26 * Math.cos(a * Math.PI / 180))} ${f(26 * Math.sin(a * Math.PI / 180))} M0 0 L${f(-26 * Math.cos(a * Math.PI / 180))} ${f(-26 * Math.sin(a * Math.PI / 180))}" stroke="#3a2612" stroke-width="3"/>`).join('')}</g>
        <g transform="translate(40 ${off ? 0 : 10})"><circle r="26" fill="none" stroke="#3a2612" stroke-width="6"/>${[0, 60, 120].map(a => `<path d="M${f(26 * Math.cos(a * Math.PI / 180))} ${f(26 * Math.sin(a * Math.PI / 180))} L${f(-26 * Math.cos(a * Math.PI / 180))} ${f(-26 * Math.sin(a * Math.PI / 180))}" stroke="#3a2612" stroke-width="3"/>`).join('')}</g>
        ${off ? '' : `<path d="M-80 4 Q0 -6 80 8 L80 20 L-80 20 Z" fill="#2a2016"/>`}</g>
      ${cloaked(k === 'by' ? 470 : 470, 206, 90, '#3a3028')}${k === 'by' ? `${[0, 1, 2, 3].map(i => `<ellipse cx="${200 - i * 30}" cy="${222 + i * 4}" rx="5" ry="2.5" fill="#1a1208"/>`).join('')}` : ''}`;
  },
  hanged(k){
    const cut = k === 'cut', bare = k === 'boots';
    return base(23, { sky:['#2a2a38', '#6a6058'] }) + `
      <path d="M140 240 L150 150 Q140 90 160 50 L178 50 Q168 100 186 150 L196 240 Z" fill="#1a1410" stroke="${INK}" stroke-width="2"/>
      <path d="M168 70 Q240 40 380 56 M260 52 Q290 30 320 34 M200 62 Q190 36 214 20" stroke="#1a1410" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M210 30 Q240 6 300 16 Q350 0 400 40" stroke="#1a1410" stroke-width="5" fill="none"/>
      <rect x="286" y="196" width="34" height="26" fill="#4a3a28" stroke="${INK}" stroke-width="2"/><ellipse cx="303" cy="196" rx="17" ry="5" fill="#6a5a40" stroke="${INK}" stroke-width="1.5"/>
      ${cut ? `<path d="M310 52 L310 104" stroke="#8a7a5a" stroke-width="3"/><path d="M302 104 Q310 122 318 104" stroke="#8a7a5a" stroke-width="3" fill="none"/><path d="M306 104 L314 104" stroke="#d8c8a0" stroke-width="2"/>
        <path d="M228 214 L220 238 M240 210 L246 236" stroke="#3a3020" stroke-width="3" opacity=".6"/>${[0, 1, 2].map(i => `<ellipse cx="${120 - i * 34}" cy="${224 + i * 3}" rx="6" ry="3" fill="#1a1208"/>`).join('')}`
      : `<path d="M310 52 L310 92" stroke="#8a7a5a" stroke-width="3"/><g transform="translate(310 98)">
        <circle cy="2" r="10" fill="#b89878" stroke="${INK}" stroke-width="2"/><path d="M-6 -4 Q0 -12 6 -4" stroke="#3a2a1a" stroke-width="4" fill="none"/>
        <path d="M-14 14 L14 14 L12 66 L-12 66 Z" fill="#4a4a3a" stroke="${INK}" stroke-width="2"/><path d="M-14 16 L-20 52 M14 16 L20 52" stroke="#4a4a3a" stroke-width="7" stroke-linecap="round"/>
        <rect x="-16" y="22" width="32" height="18" fill="#c8b890" stroke="${INK}" stroke-width="1.5"/><path d="M-10 28 L10 28 M-10 34 L4 34" stroke="${INK}" stroke-width="2"/>
        <path d="M-6 66 L-6 94 M6 66 L6 94" stroke="#3a3a2a" stroke-width="8"/>
        ${bare ? `<path d="M-10 96 L-2 96 M2 96 L10 96" stroke="#b89878" stroke-width="5" stroke-linecap="round"/>` : `<path d="M-12 94 L0 94 L0 100 L-12 100 Z M2 94 L14 94 L14 100 L2 100 Z" fill="#2a1a0c"/>`}</g>`}
      ${bare ? `<g transform="translate(420 210)"><path d="M0 0 L14 0 L14 -20 L8 -20 L8 -6 L0 -6 Z M20 0 L34 0 L34 -20 L28 -20 L28 -6 L20 -6 Z" fill="#2a1a0c"/>${glow(17, -10, 24, '#c02020', .2)}</g>` : ''}`;
  },
  shrine(k){
    const sun = k === 'pray', coin = k === 'give', taken = k === 'take';
    return base(37, { sky:['#3a3e48', '#8a8678'] }) + `${sun ? `<path d="M320 0 L250 240 L410 240 Z" fill="#ffe0a0" opacity=".18"/><path d="M330 0 L290 240 L380 240 Z" fill="#fff0c0" opacity=".2"/>` : ''}
      <g transform="translate(320 206)"><rect x="-60" y="-70" width="120" height="70" fill="#7a7468" stroke="${INK}" stroke-width="2.5"/>
        ${[[-60, -52], [-20, -52], [20, -52], [-40, -34], [0, -34], [40, -34], [-60, -16], [-20, -16], [20, -16]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="18" fill="none" stroke="#4a463e" stroke-width="1.2"/>`).join('')}
        <path d="M-74 -70 L0 -112 L74 -70 Z" fill="#5a5448" stroke="${INK}" stroke-width="2.5"/>
        <g transform="translate(0 -84)"><circle r="9" fill="${sun ? '#ffd870' : '#a09a88'}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${f(12 * Math.cos(a))} ${f(12 * Math.sin(a))} L${f(18 * Math.cos(a))} ${f(18 * Math.sin(a))}" stroke="${sun ? '#ffd870' : '#a09a88'}" stroke-width="2.5"/>`; }).join('')}${sun ? glow(0, 0, 26, '#ffd870', .35) : ''}</g>
        <path d="M-26 0 L-26 -40 Q0 -62 26 -40 L26 0 Z" fill="#0e0c0a"/>
        ${taken ? '' : `<ellipse cx="-8" cy="-8" rx="14" ry="5" fill="#6a5a40"/>${[[-14, -11], [-8, -13], [-2, -11], [-10, -9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#8a7a50"/>`).join('')}`}
        ${coin ? `<circle cx="-6" cy="-18" r="3.4" fill="#ffe080"/>${glow(-6, -18, 10, '#ffe080', .5)}<path d="M34 -110 Q44 -118 54 -110 M30 -120 Q44 -132 58 -120" stroke="#e8e0c8" stroke-width="1.5" fill="none" opacity=".6"/>` : ''}
        ${taken ? `<path d="M6 -4 L18 -8" stroke="#e8dcc0" stroke-width="5" stroke-linecap="round"/>` : `<rect x="10" y="-18" width="6" height="14" fill="#e8dcc0"/><path d="M13 -26 Q16 -21 13 -18 Q10 -21 13 -26 Z" fill="#ffb040"/>${glow(13, -20, 14, '#ffb040', .35)}`}</g>
      ${sun ? Array.from({ length: 10 }, (_, i) => `<circle cx="${270 + (i * 37) % 110}" cy="${40 + (i * 53) % 150}" r="1.5" fill="#fff4d0" opacity=".7"/>`).join('') : ''}`;
  },
  peddler(k){
    const potion = k === 'buy' || k === 'haggle', tale = k === 'tale';
    return base(41, { sky:['#1a1c28', '#4a3a3a'] }) + `
      <g transform="translate(180 200)"><path d="M-90 -20 L-90 -100 Q0 -140 90 -100 L90 -20 Z" fill="#6a2a3a" stroke="${INK}" stroke-width="2.5"/>
        ${[[-56, -72], [-10, -88], [36, -76], [-34, -40], [20, -44], [62, -46]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><path d="M-12 0 Q0 -9 12 0 Q0 9 -12 0 Z" fill="#e8d8a0"/><circle r="4" fill="${['#2a6a6a', '#6a2a2a', '#2a4a8a'][i % 3]}"/><circle r="1.6" fill="#000"/></g>`).join('')}
        <path d="M-90 -20 L90 -20" stroke="${INK}" stroke-width="4"/><circle cx="-60" cy="-4" r="20" fill="none" stroke="#3a2010" stroke-width="5"/><circle cx="60" cy="-4" r="20" fill="none" stroke="#3a2010" stroke-width="5"/></g>
      ${glow(370, 196, 70, '#ff8020', .25)}${glow(370, 196, 30, '#ffb040', .35)}
      <path d="M346 212 L394 212 M352 206 L388 218 M352 218 L388 206" stroke="#2a1a0c" stroke-width="5"/>
      <path d="M352 208 Q360 170 370 190 Q376 160 384 190 Q394 176 390 208 Z" fill="#ff9030"/><path d="M362 208 Q368 186 372 198 Q378 184 380 208 Z" fill="#ffe080"/>
      ${tale ? `<path d="M372 160 Q350 130 378 110 Q404 92 384 66 Q368 46 392 30" stroke="#a8a8b0" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>
        <g opacity=".55"><circle cx="388" cy="58" r="7" fill="#c8c8d0"/><path d="M380 92 L384 66 L396 66 L400 92 Z" fill="#c8c8d0"/><path d="M380 104 L374 120 M400 104 L406 120" stroke="#c8c8d0" stroke-width="3"/></g>
        ${[0, 1, 2, 3, 4].map(i => `<circle cx="${360 + i * 9}" cy="${150 - i * 18}" r="1.8" fill="#ffc060"/>`).join('')}` : `<path d="M372 170 Q362 140 378 120" stroke="#8a8a90" stroke-width="6" fill="none" opacity=".25"/>`}
      ${cloaked(450, 214, 88, '#5a2a40')}<path d="M436 146 L428 162 M470 146 L478 162" stroke="#e0c040" stroke-width="3" opacity=".7"/>
      ${potion ? `<g transform="translate(428 132)">${glow(0, 0, 22, '#e02030', .4)}<path d="M-3 -14 L3 -14 L3 -8 Q10 -4 10 4 Q10 12 0 12 Q-10 12 -10 4 Q-10 -4 -3 -8 Z" fill="#c01020" stroke="${INK}" stroke-width="1.5"/><rect x="-3.5" y="-18" width="7" height="5" fill="#8a6a40"/><path d="M-5 -2 Q-6 4 -3 8" stroke="#ff8080" stroke-width="1.5" fill="none"/></g>` : ''}`;
  },
  pup(k){
    const free = k === 'free', end = k === 'end';
    return base(53, { sky:['#2a3038', '#6a7068'] }) + `
      ${[[110, 120], [150, 132], [520, 110]].map(([x, y], i) => i === 2 || !free ? `<g>${glow(x, y, 9, '#e0c040', .25)}<ellipse cx="${x - 5}" cy="${y}" rx="2.6" ry="1.5" fill="#f0d040"/><ellipse cx="${x + 5}" cy="${y}" rx="2.6" ry="1.5" fill="#f0d040"/></g>` : '').join('')}
      <path d="M280 214 L300 182" stroke="#3a2a18" stroke-width="5"/><path d="M300 182 Q316 176 318 186" stroke="#3a2a18" stroke-width="3" fill="none"/>
      ${free ? `<path d="M300 184 Q340 196 352 214" stroke="#8a7a5a" stroke-width="2" fill="none" stroke-dasharray="1 0"/><circle cx="352" cy="214" r="10" fill="none" stroke="#8a7a5a" stroke-width="2"/>
        ${[0, 1, 2].map(i => `<ellipse cx="${400 + i * 34}" cy="${216 - i * 6}" rx="4" ry="2.5" fill="#1a1208"/>`).join('')}<path d="M530 80 Q546 60 540 40 M548 86 Q570 60 560 30" stroke="#e8e8e0" stroke-width="1.5" fill="none" opacity=".5"/>`
      : `<path d="M300 184 Q330 200 340 210" stroke="#8a7a5a" stroke-width="2" fill="none"/>
        <g transform="translate(360 214) scale(1.6)">${end ? `<path d="M-30 0 Q-28 -14 -6 -14 Q16 -16 26 -8 L32 -10 L30 0 Z" fill="#6a6a68" stroke="${INK}" stroke-width="2"/><path d="M-30 -2 Q-42 -2 -46 4" stroke="#6a6a68" stroke-width="5" fill="none"/>`
          : `<path d="M-24 0 L-22 -20 Q-14 -30 6 -28 L18 -36 L22 -28 L30 -34 L30 -22 Q38 -18 36 -10 L26 -6 L24 0 L16 0 L14 -10 L-10 -10 L-12 0 Z" fill="#7a7a74" stroke="${INK}" stroke-width="2"/>
            <path d="M-24 -18 Q-36 -26 -38 -12" stroke="#7a7a74" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="28" cy="-22" r="1.8" fill="#f0d040"/><path d="M33 -12 L36 -8 L31 -9" fill="#e8e0d0"/>
            <path d="M-20 0 L-20 4 L-14 4" stroke="#b02020" stroke-width="1.5" fill="none"/>`}</g>`}`;
  },
};
export const MOMENT_ART_IDS = Object.keys(SCENES);
/* The scene: id (a MOMENTS id), k: the choice made ('' before one is). 640 x 240. */
export function momentSVG(id, { k = '', w = 640 } = {}){
  const draw = SCENES[id]; if (!draw) return '';
  const P = `mm${hash(id + k).toString(36)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" width="${w}" height="${Math.round(w * 240 / 640)}" class="moment-art">
    <defs><radialGradient id="${P}v" cx="50%" cy="50%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    ${draw(String(k || ''))}<rect width="640" height="240" fill="url(#${P}v)"/></svg>`;
}
