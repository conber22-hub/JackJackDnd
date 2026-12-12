/* HANDOUTS DRAWN IN CODE — Arc II's props for the table, each an SVG string built here (no files, no DOM): the
   Count's invitation, the Berez hag's map of the drains, the last hunter's notes on the Seep, the oath of
   Argynvostholt and the green heart's pressed leaf. Old paper, ink that wanders a little, wax and burns.
   The DM sends one from the Story tab; the TV and the players' phones show it as a picture. Our own words. */
import { rng } from './poster.js';

const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const f = n => Math.round(n * 10) / 10;
const SERIF = "'Cormorant Garamond',Georgia,'Times New Roman',serif";
const HAND = "'Segoe Script','Brush Script MT','Apple Chancery','URW Chancery L',cursive";

// Paper: a warm sheet, fibres and stains from noise, darker at the edges, the edge itself torn or burned.
function paper(id, W, H, { tint = '#e9dcc0', edge = '#5a3a1a', burn = false, seed = 3 } = {}){
  return {
    defs:`<filter id="${id}p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .08  0 0 0 .9 -.3" result="st"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${seed + 1}" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  0 0 0 .18 0" result="gr"/><feMerge><feMergeNode in="st"/><feMergeNode in="gr"/></feMerge></filter>
      <filter id="${id}e" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="${seed + 2}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="${burn ? 34 : 18}" xChannelSelector="R" yChannelSelector="G"/></filter>
      <radialGradient id="${id}v" cx=".5" cy=".5" r=".72"><stop offset=".6" stop-color="${edge}" stop-opacity="0"/><stop offset="1" stop-color="${edge}" stop-opacity="${burn ? .75 : .45}"/></radialGradient>
      <filter id="${id}s"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000" flood-opacity=".6"/></filter>
      <clipPath id="${id}c"><rect x="${f(W * .03)}" y="${f(H * .03)}" width="${f(W * .94)}" height="${f(H * .94)}" filter="url(#${id}e)"/></clipPath>`,
    sheet:`<rect width="${W}" height="${H}" fill="#140e0a"/>
      <g filter="url(#${id}s)"><rect x="${f(W * .03)}" y="${f(H * .03)}" width="${f(W * .94)}" height="${f(H * .94)}" fill="${burn ? '#2a160a' : '#3a2a18'}" filter="url(#${id}e)"/></g>
      <g clip-path="url(#${id}c)"><rect x="${f(W * .035)}" y="${f(H * .035)}" width="${f(W * .93)}" height="${f(H * .93)}" fill="${tint}" filter="url(#${id}e)"/><rect width="${W}" height="${H}" filter="url(#${id}p)"/><rect width="${W}" height="${H}" fill="url(#${id}v)"/></g>`,
  };
}
// A wandering ink line through points (each segment bent a little, the same every time for the same seed).
function inkLine(r, pts, wob = 6){
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++){ const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` Q${f((x0 + x1) / 2 + (r() - .5) * wob)} ${f((y0 + y1) / 2 + (r() - .5) * wob)} ${f(x1)} ${f(y1)}`; }
  return d;
}
const lines = (texts, { x, y, size, lh = 1.45, font = SERIF, fill = '#2a1a0c', anchor = 'start', italic = false, weight = 400 }) =>
  `<text font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''} font-weight="${weight}">${texts.map((t, i) => `<tspan x="${x}" y="${f(y + i * size * lh)}">${esc(t)}</tspan>`).join('')}</text>`;
const svg = (W, H, defs, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>${body}</svg>`;

// A wax seal: a blob of wax, a rim, a device pressed into it.
function seal(cx, cy, R, color, device){
  const r = rng(cx * 7 + cy), blob = Array.from({ length:18 }, (_, i) => { const a = i / 18 * Math.PI * 2, rr = R * (1 + (r() - .5) * .22); return `${f(cx + Math.cos(a) * rr)},${f(cy + Math.sin(a) * rr)}`; }).join(' ');
  return `<g><polygon points="${blob}" fill="${color}" stroke="#000" stroke-opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${f(R * .72)}" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="${f(R * .06)}"/><circle cx="${f(cx - R * .25)}" cy="${f(cy - R * .3)}" r="${f(R * .25)}" fill="#fff" opacity=".12"/>${device}</g>`;
}
const crown = (cx, cy, s, fill) => `<path d="M${f(cx - 22 * s)} ${f(cy + 10 * s)} L${f(cx - 24 * s)} ${f(cy - 10 * s)} L${f(cx - 12 * s)} ${f(cy)} L${f(cx)} ${f(cy - 16 * s)} L${f(cx + 12 * s)} ${f(cy)} L${f(cx + 24 * s)} ${f(cy - 10 * s)} L${f(cx + 22 * s)} ${f(cy + 10 * s)} Z" fill="${fill}"/>`;
const flame = (cx, cy, s, fill) => `<path d="M${cx} ${f(cy - 30 * s)} C${f(cx + 18 * s)} ${f(cy - 8 * s)} ${f(cx + 16 * s)} ${f(cy + 14 * s)} ${cx} ${f(cy + 20 * s)} C${f(cx - 16 * s)} ${f(cy + 14 * s)} ${f(cx - 18 * s)} ${f(cy - 6 * s)} ${f(cx - 4 * s)} ${f(cy - 14 * s)} C${f(cx - 2 * s)} ${f(cy - 4 * s)} ${f(cx + 4 * s)} ${f(cy - 2 * s)} ${cx} ${f(cy - 30 * s)} Z" fill="${fill}"/>`;

function invitation(){
  const W = 1200, H = 900, id = 'hinv', P = paper(id, W, H, { tint:'#f1e6cc', seed:11 }), r = rng(11);
  const border = `<rect x="110" y="100" width="980" height="700" fill="none" stroke="#7a1a22" stroke-width="3"/><rect x="124" y="114" width="952" height="672" fill="none" stroke="#7a1a22" stroke-width="1"/>`
    + [[110, 100], [1090, 100], [110, 800], [1090, 800]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#7a1a22"/>`).join('');
  const body = lines(['You have sat at my table and wanted for nothing.', 'I have another guest, below the house,', 'who has never once been fed, and is restless.', 'Come down when you are ready to be introduced.', 'Bring the salt. Bring each other. Dress for water.'], { x:600, y:400, size:38, anchor:'middle', italic:true, fill:'#2a1410' });
  return svg(W, H, P.defs, P.sheet + border
    + crown(600, 190, 1.6, '#7a1a22')
    + lines(['TO THE GUEST BENEATH'], { x:600, y:300, size:62, anchor:'middle', weight:700, fill:'#5a0e16' })
    + `<path d="${inkLine(r, [[400, 330], [600, 336], [800, 330]], 4)}" stroke="#7a1a22" stroke-width="2" fill="none"/>`
    + body
    + lines(['Your host'], { x:800, y:730, size:46, font:HAND, fill:'#3a0a10' })
    + seal(240, 720, 58, '#8e1a24', crown(240, 724, 1.2, '#5a0a12')), 'The Count\'s invitation: To the Guest Beneath');
}

function drainsMap(){
  const W = 1400, H = 1000, id = 'hmap', P = paper(id, W, H, { tint:'#d9c9a0', edge:'#3a2a10', seed:21 }), r = rng(21);
  const ink = '#3a2614', water = '#2c4a52';
  // the valley's rim: a ring of ragged hills
  const rim = Array.from({ length:40 }, (_, i) => { const a = i / 40 * Math.PI * 2, rr = 400 + (r() - .5) * 70; return [700 + Math.cos(a) * rr * 1.3, 560 + Math.sin(a) * rr * .8]; });
  const hills = rim.map(([x, y]) => `<path d="M${f(x - 18)} ${f(y + 6)} Q${f(x)} ${f(y - 22 - r() * 10)} ${f(x + 18)} ${f(y + 6)}" stroke="${ink}" stroke-width="2.4" fill="none"/>`).join('');
  const lake = [610, 600], places = { 'Krezk':[300, 420], 'Berez':[560, 800], 'Vallaki':[700, 560], 'The font':[1010, 640], "The Count's cistern":[960, 360], 'Argynvostholt':[860, 250], 'Yester Hill':[220, 660] };
  const drain = (from) => { const [x, y] = from, pts = [from]; for (let k = 1; k < 5; k++){ const t = k / 5; pts.push([x + (lake[0] - x) * t + (r() - .5) * 70, y + (lake[1] - y) * t + (r() - .5) * 70]); } pts.push(lake); return `<path d="${inkLine(r, pts, 40)}" stroke="${water}" stroke-width="4" fill="none" stroke-dasharray="14 7" stroke-linecap="round"/>`; };
  const marks = Object.entries(places).map(([n, [x, y]]) => `<circle cx="${x}" cy="${y}" r="9" fill="${ink}"/>${lines([n], { x:x + 16, y:y + 8, size:30, font:HAND, fill:ink })}`).join('');
  const lakeShape = `<path d="${inkLine(r, [[540, 560], [600, 528], [690, 540], [720, 600], [680, 660], [590, 668], [530, 630], [540, 560]], 12)}" fill="${water}" fill-opacity=".35" stroke="${ink}" stroke-width="2.5"/>`;
  const spiral = Array.from({ length:4 }, (_, i) => `<circle cx="${lake[0]}" cy="${lake[1]}" r="${10 + i * 11}" fill="none" stroke="#6a0e10" stroke-width="2.4" stroke-dasharray="${8 + i * 4} 6"/>`).join('');
  return svg(W, H, P.defs, P.sheet + hills
    + Object.values(places).filter(p => p !== places.Vallaki).map(drain).join('') + lakeShape + spiral + marks
    + `<path d="M${lake[0] - 22} ${lake[1] - 22} L${lake[0] + 22} ${lake[1] + 22} M${lake[0] + 22} ${lake[1] - 22} L${lake[0] - 22} ${lake[1] + 22}" stroke="#6a0e10" stroke-width="5"/>`
    + lines(['Here it sleeps.', 'Here the water turns over.'], { x:lake[0] - 160, y:lake[1] + 110, size:34, font:HAND, fill:'#6a0e10' })
    + lines(['ALL THE DRAINS OF THE VALLEY'], { x:700, y:96, size:44, anchor:'middle', weight:700, fill:ink })
    + lines(['every basin, well, font and cistern runs to one knot'], { x:700, y:140, size:28, anchor:'middle', italic:true, fill:ink })
    + `<g transform="translate(1210 820)"><circle r="56" fill="none" stroke="${ink}" stroke-width="2"/><path d="M0 -70 L10 0 L0 70 L-10 0 Z" fill="${ink}"/><text y="-78" text-anchor="middle" font-family="${SERIF}" font-size="26" fill="${ink}">N</text></g>`, 'The hag of Berez\'s map of the drains');
}

function anatomy(){
  const W = 1100, H = 1400, id = 'hana', P = paper(id, W, H, { tint:'#ece2cc', seed:31 }), r = rng(31);
  const rough = '#2a1c10', neat = '#1c2c34';
  const rule = Array.from({ length:26 }, (_, i) => `<line x1="90" y1="${180 + i * 46}" x2="1010" y2="${180 + i * 46}" stroke="#7a8aa0" stroke-opacity=".25"/>`).join('');
  // the sketch: a body that isn't one, rings round where its mind sits, tendrils down into water
  const cx = 560, cy = 560, blob = Array.from({ length:24 }, (_, i) => { const a = i / 24 * Math.PI * 2, rr = 170 + (r() - .5) * 70; return [cx + Math.cos(a) * rr * 1.2, cy + Math.sin(a) * rr * .8]; });
  const tendrils = Array.from({ length:9 }, (_, i) => { const x = cx - 200 + i * 50; return `<path d="${inkLine(r, [[x, cy + 110], [x + (r() - .5) * 60, cy + 220], [x + (r() - .5) * 90, cy + 330]], 40)}" stroke="${rough}" stroke-width="2.2" fill="none"/>`; }).join('');
  const hatch = Array.from({ length:30 }, () => { const x = cx - 180 + r() * 360, y = cy - 100 + r() * 200; return `<path d="M${f(x)} ${f(y)} l${f(14 + r() * 10)} ${f(-10 - r() * 8)}" stroke="${rough}" stroke-opacity=".5" stroke-width="1.4"/>`; }).join('');
  const mind = [cx + 70, cy - 40];
  const arrow = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} Q${f((x1 + x2) / 2 + 30)} ${f((y1 + y2) / 2 - 30)} ${x2} ${y2}" stroke="${c}" stroke-width="2" fill="none"/><circle cx="${x2}" cy="${y2}" r="4" fill="${c}"/>`;
  return svg(W, H, P.defs, P.sheet + rule
    + lines(['On the Seep. From the inside.'], { x:110, y:150, size:46, font:HAND, fill:rough })
    + `<path d="${inkLine(r, [...blob, blob[0]], 26)}" fill="#3a5a5a" fill-opacity=".14" stroke="${rough}" stroke-width="3"/>` + hatch + tendrils
    + [18, 34, 52].map(rr => `<circle cx="${mind[0]}" cy="${mind[1]}" r="${rr}" fill="none" stroke="#7a1010" stroke-width="2"/>`).join('')
    + arrow(760, 290, mind[0] + 20, mind[1] - 30, '#7a1010')
    + lines(['its mind sits HERE,', 'and it moves with the tide'], { x:640, y:240, size:30, font:HAND, fill:'#7a1010' })
    + arrow(300, 930, cx - 160, cy + 300, rough)
    + lines(['it reaches down, always down'], { x:110, y:960, size:30, font:HAND, fill:rough })
    + lines(['Forty breaths to cross from one basin to the next.', 'It will not cross salt. It will not sing in clean water.', 'It sleeps when the moon is down and the lake is still.', 'Strike where it thinks, in the moment it moves.'], { x:110, y:1060, size:32, font:HAND, fill:rough, lh:1.5 })
    + lines(['Thank you for the interview.'], { x:540, y:1330, size:36, italic:true, fill:neat })
    + `<path d="M120 1250 q40 -30 80 0 t80 0" stroke="${rough}" stroke-width="2" fill="none"/>`, 'The last hunter\'s notes on the Seep');
}

function oath(){
  const W = 900, H = 1300, id = 'hoat', P = paper(id, W, H, { tint:'#e6d6b0', edge:'#2a1206', burn:true, seed:41 });
  return svg(W, H, P.defs, P.sheet
    + `<circle cx="450" cy="230" r="90" fill="#e07a1e" opacity=".16"/>` + flame(450, 240, 2.6, '#b4501a') + flame(450, 252, 1.4, '#f0b040')
    + lines(['THE OATH OF THE ORDER'], { x:450, y:420, size:48, anchor:'middle', weight:700, fill:'#3a1606' })
    + `<path d="M220 450 L680 450" stroke="#3a1606" stroke-width="2"/>`
    + lines(['We rode against the Count and we fell.', 'We have not stopped riding.', '', 'This fire is ours. It burns what is wet.', 'It is given to the hand that swears', 'to turn it on him first,', 'and on nothing else until he is done.', '', 'Swear it, and we ride with you.', 'Swear it falsely, and we ride for you.'], { x:450, y:530, size:36, anchor:'middle', italic:true, fill:'#2a1006', lh:1.55 })
    + lines(['Sworn before the beacon:'], { x:150, y:1150, size:30, italic:true, fill:'#3a1606' })
    + `<path d="M150 1210 L760 1210" stroke="#3a1606" stroke-width="1.6" stroke-dasharray="4 6"/>`, 'The oath of Argynvostholt');
}

function leaf(){
  const W = 1000, H = 1000, id = 'hlef', P = paper(id, W, H, { tint:'#efe8d4', seed:51 }), r = rng(51);
  // a serrated outline: two curved sides, each edge nicked into small teeth
  const side = sgn => Array.from({ length:34 }, (_, i) => { const t = i / 33, y = 800 - t * 640, wdt = Math.sin(Math.PI * Math.pow(t, .85)) * 210 * (1 + sgn * .05), tooth = i % 2 ? 0 : 9; return [500 + sgn * (wdt + tooth), y]; });
  const L = side(-1), R = side(1).reverse(), outline = 'M' + [...L, ...R].map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z';
  const veins = Array.from({ length:10 }, (_, i) => { const t = .1 + i * .08, y = 800 - t * 640; return [-1, 1].map(sg => `<path d="M500 ${f(y)} Q${f(500 + sg * 90)} ${f(y - 50)} ${f(500 + sg * 230)} ${f(y - 120)}" stroke="#24521e" stroke-width="${f(2.6 - i * .12)}" fill="none" opacity=".75"/>`).join(''); }).join('');
  const spots = Array.from({ length:14 }, () => `<circle cx="${f(380 + r() * 240)}" cy="${f(260 + r() * 480)}" r="${f(4 + r() * 10)}" fill="#2a4a1a" opacity="${f(.08 + r() * .12)}"/>`).join('');
  const tape = (x, y, a) => `<rect x="${x - 60}" y="${y - 18}" width="120" height="36" fill="#d8cfb6" opacity=".75" transform="rotate(${a} ${x} ${y})"/>`;
  return svg(W, H, P.defs + `<clipPath id="${id}l"><path d="${outline}"/></clipPath><radialGradient id="${id}g" cx=".45" cy=".45" r=".6"><stop offset="0" stop-color="#7ab85a"/><stop offset="1" stop-color="#3a6e2a"/></radialGradient>`, P.sheet
    + `<path d="${outline}" fill="#000" opacity=".18" transform="translate(8 10)"/><path d="${outline}" fill="url(#${id}g)" stroke="#1e4018" stroke-width="3"/>`
    + `<g clip-path="url(#${id}l)">${veins}${spots}<circle cx="500" cy="470" r="70" fill="#c8ff9a" opacity=".22"/></g><path d="M500 860 L500 170" stroke="#1e4018" stroke-width="5" stroke-linecap="round"/>`
    + tape(500, 175, -8) + tape(500, 845, 6)
    + lines(['Pressed on Yester Hill, from the green heart.', 'It is still warm in the morning.'], { x:500, y:912, size:30, anchor:'middle', font:HAND, fill:'#2a3a1a' }), 'A leaf from the green heart of Yester Hill');
}

export const HANDOUTS = [
  { id:'invitation', session:11, title:'To the Guest Beneath', note:'The Count\'s invitation, at the end of dinner.', draw:invitation },
  { id:'drains', session:14, title:'The drains of the valley', note:'The hag of Berez\'s map, if they pay her price.', draw:drainsMap },
  { id:'anatomy', session:15, title:'On the Seep, from the inside', note:'The last hunter\'s notes, finished or half done.', draw:anatomy },
  { id:'oath', session:16, title:'The oath of the order', note:'What the knights of Argynvostholt ask them to swear.', draw:oath },
  { id:'leaf', session:17, title:'A leaf from the green heart', note:'Pressed on Yester Hill.', draw:leaf },
];
export const handoutsFor = n => HANDOUTS.filter(h => h.session === +n);
export const handoutSVG = id => HANDOUTS.find(h => h.id === id)?.draw() || '';
