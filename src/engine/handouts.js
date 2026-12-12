/* HANDOUTS DRAWN IN CODE — props for the table, each an SVG string built here (no files, no DOM). Arc I: the black
   calling card, Aldo's ledger, the cult's letter and map of the font beneath, the Vistani token, the Iron Coffin's
   crew list, the hags' ledger, the coffin maker's ledger. Arc II: the Count's invitation, the Berez hag's map of the drains, the last hunter's notes on the Seep, the oath of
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

/* ---------- Arc I: sessions 0 to 10 ---------- */

// The black calling card from the carriage: no name, a bat pressed into it, a silver edge.
function callingCard(){
  const W = 1200, H = 800, id = 'hcal';
  const defs = `<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1a20"/><stop offset=".5" stop-color="#0c0b0e"/><stop offset="1" stop-color="#18161c"/></linearGradient>
    <linearGradient id="${id}sv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8e8f0"/><stop offset=".5" stop-color="#7a7a88"/><stop offset="1" stop-color="#d0d0dc"/></linearGradient>
    <filter id="${id}em"><feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="b"/><feOffset in="b" dx="-3" dy="-3" result="hi"/><feOffset in="b" dx="3" dy="3" result="lo"/>
      <feFlood flood-color="#fff" flood-opacity=".4"/><feComposite in2="hi" operator="in" result="H"/><feFlood flood-color="#000" flood-opacity=".9"/><feComposite in2="lo" operator="in" result="L"/>
      <feMerge><feMergeNode in="L"/><feMergeNode in="H"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="${id}s"><feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#000" flood-opacity=".8"/></filter>
    <radialGradient id="${id}t" cx=".3" cy=".2" r="1"><stop offset="0" stop-color="#3a2a1a"/><stop offset="1" stop-color="#120c08"/></radialGradient>`;
  const bat = `M600 310 C560 280 500 270 430 300 C470 310 480 330 470 352 C500 340 520 350 530 372 C550 356 575 360 588 380 L600 400 L612 380 C625 360 650 356 670 372 C680 350 700 340 730 352 C720 330 730 310 770 300 C700 270 640 280 600 310 Z M588 310 L582 286 L594 300 Z M612 310 L618 286 L606 300 Z`;
  return svg(W, H, defs, `<rect width="${W}" height="${H}" fill="url(#${id}t)"/>
    <g transform="rotate(-4 600 400)" filter="url(#${id}s)"><rect x="210" y="170" width="780" height="460" rx="10" fill="url(#${id}sv)"/><rect x="216" y="176" width="768" height="448" rx="8" fill="url(#${id}g)"/></g>
    <g transform="rotate(-4 600 400)"><path d="${bat}" fill="#1e1c24" filter="url(#${id}em)"/>
      <path d="M380 470 L820 470" stroke="#2a2830" stroke-width="2" filter="url(#${id}em)"/>
      ${lines(['expected'], { x:600, y:540, size:40, anchor:'middle', italic:true, fill:'#2a2830' })}</g>`, 'A black calling card embossed with a bat');
}

// A ledger page: a title, ruled columns, entries in a hand that changes on the last line or two.
function ledgerPage({ id, seed, title, sub, rows, tail = [], stain = false, crossed = [] }){
  const W = 1100, H = 1400, P = paper(id, W, H, { tint:'#e8dcbc', seed }), r = rng(seed), ink = '#2a1a0c';
  const LH = 62, top = 270;
  const ruled = Array.from({ length:17 }, (_, i) => `<line x1="90" y1="${top + i * LH}" x2="1010" y2="${top + i * LH}" stroke="#6a7a90" stroke-opacity=".3"/>`).join('')
    + `<line x1="230" y1="220" x2="230" y2="1300" stroke="#9a2a2a" stroke-opacity=".45" stroke-width="2"/><line x1="860" y1="220" x2="860" y2="1300" stroke="#9a2a2a" stroke-opacity=".45" stroke-width="2"/>`;
  const body = rows.map(([a, b, c], i) => { const y = top + (i + 1) * LH - 14, tilt = (r() - .5) * 1.4;
    return `<g transform="rotate(${f(tilt)} 550 ${y})">${lines([a], { x:105, y, size:34, font:HAND, fill:ink })}${lines([b], { x:245, y, size:34, font:HAND, fill:ink })}${lines([c], { x:1000, y, size:32, font:HAND, fill:ink, anchor:'end' })}</g>`
      + (crossed.includes(i) ? `<path d="M100 ${y - 10} L1000 ${y - 14}" stroke="${ink}" stroke-width="2.6"/>` : ''); }).join('');
  const after = tail.map((t, k) => lines([t], { x:245, y:top + (rows.length + 1 + k) * LH + 20, size:38, font:HAND, fill:'#6a0e10' })).join('');
  const ring = stain ? `<circle cx="760" cy="1080" r="90" fill="none" stroke="#6a3a1a" stroke-opacity=".3" stroke-width="10"/><circle cx="770" cy="1084" r="80" fill="#6a3a1a" fill-opacity=".06"/>` : '';
  return svg(W, H, P.defs, P.sheet + ruled + ring
    + lines([title], { x:105, y:150, size:56, weight:700, fill:ink }) + (sub ? lines([sub], { x:105, y:200, size:30, italic:true, fill:ink }) : '')
    + body + after, title);
}
const aldoLedger = () => ledgerPage({ id:'hald', seed:61, title:'A. Brask, carrier', sub:'Accounts for the hill road, this winter', stain:true, rows:[
  ['3rd', 'Flour, four sacks, mill', '12 s'], ['5th', 'Lamp oil, the chandler', '3 s'], ['9th', 'Salt, two sacks, the Lantern', 'paid'],
  ['9th', 'Horse shod, near fore', '1 s'], ['11th', 'A passenger, no luggage', 'gold'], ['11th', 'Asked the way to the Lantern', ''],
  ['11th', 'Fog on the low road. Went round.', ''] ], tail:['The fog went round with us.'] });
const hagsLedger = () => ledgerPage({ id:'hhag', seed:71, title:'Owed, and owing', sub:'(a list kept in a baker\'s hand, sweet with icing)', rows:[
  ['Mon.', 'Cooper\'s wife: a dozen, sleep', '1 child'], ['Mon.', 'The tanner: six, forgetting', '1 tooth'], ['Wed.', 'The widow: three, his face', 'paid'],
  ['Thu.', 'Lamplighter: one, no dreams', 'a year'], ['Fri.', 'Captain\'s boy: a box, courage', 'his name'], ['Fri.', 'Someone at the church: a tray', 'promised'],
  ['Sat.', 'The burgomaster\'s cook', 'gladly'] ], crossed:[2], tail:['Bake more. The town is hungry.'] });
const coffinLedger = () => ledgerPage({ id:'hcof', seed:81, title:'Coffins, made and sold', sub:'The workshop by the square', rows:[
  ['4 ft.', 'Pine, the miller\'s girl', '8 s'], ['6 ft.', 'Oak and brass, alderman', '2 g'], ['6 ft.', 'Pine, no lid wanted', '5 s'],
  ['—', 'A sack kept in the loft', ''], ['—', 'Sack back to the church?', 'no'], ['—', 'One bone, to a fine coat', '40 g'] ], tail:['He wanted no coffin. Only a finger.'] });
const crewList = () => ledgerPage({ id:'hcrw', seed:91, title:'Crew of the Iron Coffin', sub:'Mustered at the yard, the last time they were all alive', crossed:[0, 2, 3, 5], rows:[
  ['1', 'Captain Osk, master', 'lost'], ['2', 'Merrit, mate, engines', 'here'], ['3', 'Two Hands Abeyo, guns', 'lost'], ['4', 'Little Sef, rigger', 'lost'],
  ['5', 'The quiet passenger', '?'], ['6', 'Dorne, cook', 'lost'], ['7', 'Vey, navigator', 'missing'] ], tail:['Count again. Seven, then nine.'] });

// The cult's letter, half burned: it names the font beneath.
function cultLetter(){
  const W = 1000, H = 1300, id = 'hcul', P = paper(id, W, H, { tint:'#e8dbbf', edge:'#2a1206', burn:true, seed:101 }), ink = '#2a160c';
  return svg(W, H, P.defs, P.sheet
    + lines(['Brother,'], { x:130, y:210, size:44, font:HAND, fill:ink })
    + lines(['The font beneath is filling faster than we', 'were promised. It rises in the night and the', 'cellar steps are wet to the fourth stair.', '', 'Tell the others the water must not be', 'blessed. Not salted. Not spoken over.', 'It listens, and it is not yet strong', 'enough to be listened to.', '', 'When it is, we will be first to be heard.', 'Come to the house below at the dark of', 'the moon. Bring the ones who cough.'], { x:130, y:300, size:36, font:HAND, fill:ink, lh:1.55 })
    + lines(['Your servant in the deep water'], { x:360, y:1110, size:34, font:HAND, fill:ink })
    + `<path d="M420 1150 q60 -30 130 0 t130 0" stroke="${ink}" stroke-width="2.4" fill="none"/>`
    + `<circle cx="210" cy="1100" r="46" fill="none" stroke="#2a4a52" stroke-width="5"/><path d="M180 1100 q15 -18 30 0 t30 0" stroke="#2a4a52" stroke-width="5" fill="none"/>`, 'A cult letter naming the font beneath');
}

// A sketch of what lies under the town: cellars, a tunnel, a cistern, the church marked.
function fontMap(){
  const W = 1400, H = 1000, id = 'hfnt', P = paper(id, W, H, { tint:'#dccaa2', edge:'#3a2a10', seed:111 }), r = rng(111), ink = '#3a2614', red = '#7a1010';
  const ground = `<path d="${inkLine(r, [[100, 300], [400, 292], [700, 304], [1000, 296], [1300, 300]], 8)}" stroke="${ink}" stroke-width="3" fill="none"/>`
    + Array.from({ length:40 }, (_, i) => `<path d="M${100 + i * 30} 300 l-14 16" stroke="${ink}" stroke-width="1.4" opacity=".6"/>`).join('');
  const house = (x, w) => `<path d="M${x} 300 V230 L${x + w / 2} 180 L${x + w} 230 V300" stroke="${ink}" stroke-width="2.4" fill="none"/>`;
  const church = `<path d="M980 300 V200 L1050 150 L1120 200 V300 M1050 150 V90 M1030 110 H1070" stroke="${red}" stroke-width="3.4" fill="none"/>`;
  const tunnel = `<path d="${inkLine(r, [[240, 300], [250, 420], [420, 520], [640, 560], [860, 600], [1050, 560], [1050, 300]], 30)}" stroke="${ink}" stroke-width="22" stroke-opacity=".25" fill="none"/>
    <path d="${inkLine(r, [[240, 300], [250, 420], [420, 520], [640, 560], [860, 600], [1050, 560], [1050, 300]], 30)}" stroke="${ink}" stroke-width="2.2" fill="none" stroke-dasharray="10 6"/>`;
  const font = `<ellipse cx="700" cy="760" rx="160" ry="70" fill="#2c4a52" fill-opacity=".35" stroke="${ink}" stroke-width="2.6"/>
    <path d="M640 560 Q660 650 700 690" stroke="${ink}" stroke-width="2.2" fill="none" stroke-dasharray="6 6"/>` + [0, 1, 2].map(i => `<ellipse cx="700" cy="760" rx="${40 + i * 36}" ry="${16 + i * 15}" fill="none" stroke="${red}" stroke-width="2" stroke-dasharray="${6 + i * 4} 6"/>`).join('');
  return svg(W, H, P.defs, P.sheet + ground + house(180, 120) + house(360, 100) + house(560, 140) + house(760, 110) + church + tunnel + font
    + lines(['THE FONT BENEATH'], { x:700, y:110, size:46, anchor:'middle', weight:700, fill:ink })
    + lines(['the house below'], { x:150, y:390, size:30, font:HAND, fill:ink })
    + lines(['it fills from here', 'and from under the church'], { x:880, y:780, size:30, font:HAND, fill:red })
    + lines(['VALLAKI?'], { x:1140, y:180, size:32, font:HAND, fill:red })
    + `<path d="M1040 300 L1040 560" stroke="${red}" stroke-width="3" stroke-dasharray="4 8"/>`, 'A map of the font beneath, the church marked');
}

// A Vistani token on a scrap of velvet: a coin with an eye, threaded on a red cord.
function vistaniToken(){
  const W = 1000, H = 1000, id = 'hvis', r = rng(121);
  const defs = `<radialGradient id="${id}v" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#5a1a3a"/><stop offset="1" stop-color="#1a0610"/></radialGradient>
    <radialGradient id="${id}c" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#c8962e"/><stop offset="1" stop-color="#6a4410"/></radialGradient>
    <filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .35 0"/></filter>
    <filter id="${id}s"><feDropShadow dx="6" dy="12" stdDeviation="12" flood-color="#000" flood-opacity=".7"/></filter>`;
  const cord = `<path d="M180 120 C300 300 360 280 500 330 C640 280 700 300 820 120" stroke="#9a1a1a" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M180 120 C300 300 360 280 500 330 C640 280 700 300 820 120" stroke="#e04a3a" stroke-width="3" fill="none" stroke-dasharray="8 12" opacity=".6"/>`;
  const rays = Array.from({ length:24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `<path d="M${f(500 + Math.cos(a) * 150)} ${f(560 + Math.sin(a) * 150)} L${f(500 + Math.cos(a) * 178)} ${f(560 + Math.sin(a) * 178)}" stroke="#6a4410" stroke-width="5"/>`; }).join('');
  const eye = `<path d="M400 560 Q500 470 600 560 Q500 650 400 560 Z" fill="#f4e4b0" stroke="#4a2a08" stroke-width="6"/><circle cx="500" cy="560" r="38" fill="#2a6a7a" stroke="#4a2a08" stroke-width="5"/><circle cx="500" cy="560" r="16" fill="#0a0a0a"/><circle cx="488" cy="548" r="7" fill="#fff"/>`;
  return svg(W, H, defs, `<rect width="${W}" height="${H}" fill="url(#${id}v)"/><rect width="${W}" height="${H}" filter="url(#${id}n)"/>${cord}
    <g filter="url(#${id}s)"><circle cx="500" cy="560" r="200" fill="url(#${id}c)" stroke="#4a2a08" stroke-width="6"/></g>
    <circle cx="500" cy="372" r="22" fill="none" stroke="#c8962e" stroke-width="9"/>
    <circle cx="500" cy="560" r="182" fill="none" stroke="#6a4410" stroke-width="3"/>${rays}${eye}
    ${lines(['safe at any fire of ours'], { x:500, y:930, size:40, anchor:'middle', font:HAND, fill:'#f0d8b0' })}`, 'A Vistani token: safe passage at any of their camps');
}

export const HANDOUTS = [
  { id:'callingcard', session:0, title:'A black calling card', note:'Found in Aldo\'s carriage, unsigned.', draw:callingCard },
  { id:'aldo', session:0, title:'Aldo Brask\'s ledger', note:'The carrier\'s accounts, the last lines about his passenger.', draw:aldoLedger },
  { id:'cultletter', session:1, title:'A letter to a brother', note:'One of the cult\'s letters from the Narrow House, half burned.', draw:cultLetter },
  { id:'fontmap', session:2, title:'The font beneath', note:'The cult\'s map, with a church marked that is not this village\'s.', draw:fontMap },
  { id:'token', session:4, title:'A Vistani token', note:'Given at Tser Pool: safe passage at their camps.', draw:vistaniToken },
  { id:'crew', session:5, title:'Crew of the Iron Coffin', note:'The crew list, found in the wreck.', draw:crewList },
  { id:'hags', session:6, title:'Owed, and owing', note:'The hags\' ledger from Old Bonegrinder: who in Vallaki bought what.', draw:hagsLedger },
  { id:'coffins', session:8, title:'Coffins, made and sold', note:'The coffin maker\'s ledger, and the bone he sold.', draw:coffinLedger },
  { id:'invitation', session:11, title:'To the Guest Beneath', note:'The Count\'s invitation, at the end of dinner.', draw:invitation },
  { id:'drains', session:14, title:'The drains of the valley', note:'The hag of Berez\'s map, if they pay her price.', draw:drainsMap },
  { id:'anatomy', session:15, title:'On the Seep, from the inside', note:'The last hunter\'s notes, finished or half done.', draw:anatomy },
  { id:'oath', session:16, title:'The oath of the order', note:'What the knights of Argynvostholt ask them to swear.', draw:oath },
  { id:'leaf', session:17, title:'A leaf from the green heart', note:'Pressed on Yester Hill.', draw:leaf },
];
export const handoutsFor = n => HANDOUTS.filter(h => h.session === +n);
export const handoutSVG = id => HANDOUTS.find(h => h.id === id)?.draw() || '';
