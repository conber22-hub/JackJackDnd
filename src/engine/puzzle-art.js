/* PUZZLES, PAINTED — the puzzle sheet opens on a painting of the puzzle as it stands now: the mourning bells in their
   arch (the rung ones swinging and sounding), the mourners on their plinths turned the way they face (and lit when
   they face the altar), the reliquary's seals each showing its sign, the face in the door, the scale with the gifts on
   its pan and its needle, and the silver panes as a board the light runs across (tap a pane to turn it). Solved, the
   painting fills with gold. Drawn from the puzzle's public view only (engine/puzzles.js view), so it gives nothing away.
   Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const STONE = '#3a3430', STONE2 = '#2a2420', GOLD = '#e0b850', SILVER = '#c8d0d8';

// The seals' signs, drawn about (0,0), some 22 across
export const SIGNS = {
  moon:`<path d="M4 -16 A16 16 0 1 0 4 16 A20 20 0 0 1 4 -16 Z" fill="#e8e4d0"/>`,
  bat:`<path d="M0 -4 Q-6 -12 -10 -6 Q-16 -12 -22 -4 Q-18 2 -14 0 Q-10 6 -6 2 Q-2 8 0 4 Q2 8 6 2 Q10 6 14 0 Q18 2 22 -4 Q16 -12 10 -6 Q6 -12 0 -4 Z" fill="#1a1418" stroke="#8a7a8a" stroke-width="1"/><circle cx="-2" cy="-2" r="1.2" fill="#ff5050"/><circle cx="2" cy="-2" r="1.2" fill="#ff5050"/>`,
  key:`<circle cx="-10" cy="0" r="8" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M-2 0 L20 0 M14 0 L14 7 M19 0 L19 6" stroke="${GOLD}" stroke-width="4" fill="none"/>`,
  candle:`<rect x="-6" y="-6" width="12" height="22" fill="#e8dcc0"/><path d="M0 -20 Q6 -12 0 -6 Q-6 -12 0 -20 Z" fill="#ffc040"/><circle cx="0" cy="-12" r="10" fill="#ffc040" opacity=".25"/>`,
  skull:`<path d="M-14 -2 C-14 -22 14 -22 14 -2 C14 6 8 8 8 12 L-8 12 C-8 8 -14 6 -14 -2 Z" fill="#e8e0d0"/><circle cx="-6" cy="-3" r="4" fill="#1a1010"/><circle cx="6" cy="-3" r="4" fill="#1a1010"/><path d="M-4 12 L-4 16 M0 12 L0 16 M4 12 L4 16" stroke="#e8e0d0" stroke-width="2"/>`,
  rose:`<circle r="10" fill="#b0202a"/><path d="M-6 -2 Q0 -10 6 -2 Q0 4 -6 -2 Z M-4 4 Q0 -2 4 4" stroke="#600a10" stroke-width="1.5" fill="none"/><path d="M0 10 L0 20 M0 15 L-7 12" stroke="#3a6a30" stroke-width="2.5"/>`,
  coffin:`<path d="M-7 -18 L7 -18 L12 -8 L8 18 L-8 18 L-12 -8 Z" fill="#5a3a20" stroke="#2a1a10" stroke-width="2"/><path d="M0 -10 L0 6 M-5 -4 L5 -4" stroke="${GOLD}" stroke-width="2"/>`,
  eye:`<path d="M-18 0 Q0 -14 18 0 Q0 14 -18 0 Z" fill="#e8e4d8"/><circle r="6" fill="#4a8a8a"/><circle r="2.6" fill="#000"/>`,
};
const sign = (id, x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">${SIGNS[id] || `<circle r="8" fill="${SILVER}"/>`}</g>`;

// A mourner on a plinth, seen from the front, turned to face d (N: away from us, toward the altar; S: toward us; E/W: in profile)
function mourner(x, y, d, lit){
  const hood = lit ? '#d8c890' : '#8a8478', body = lit ? '#b8a878' : '#6a645c';
  const face = d === 'S' ? `<ellipse cx="0" cy="-74" rx="8" ry="10" fill="#2a2420"/><path d="M-4 -72 Q-3 -68 -2 -72 M2 -72 Q3 -68 4 -72" stroke="#9aa0a8" stroke-width="1.2" fill="none"/>`
    : d === 'N' ? '' : `<ellipse cx="${d === 'E' ? 5 : -5}" cy="-74" rx="5" ry="9" fill="#2a2420"/>`;
  const lean = d === 'E' ? 6 : d === 'W' ? -6 : 0;
  return `<g transform="translate(${f(x)} ${f(y)})"><rect x="-26" y="-6" width="52" height="16" fill="${STONE}" stroke="#1a1410" stroke-width="2"/>
    <path d="M${-18 + lean} -6 L${-14 + lean} -60 Q0 -96 ${14 + lean} -60 L${18 + lean} -6 Z" fill="${body}" stroke="#1a1410" stroke-width="2"/>
    <path d="M${-12 + lean} -62 Q${lean} -100 ${12 + lean} -62 Q${lean} -56 ${-12 + lean} -62 Z" fill="${hood}"/>${face}
    <path d="M${lean} -58 L${lean} -10" stroke="#1a1410" stroke-width="1.2" opacity=".5"/>
    <g transform="translate(0 30)"><circle r="12" fill="#0e0a08" stroke="${lit ? GOLD : '#5a5048'}" stroke-width="2"/><path d="${ARR[d] || ARR.N}" fill="${lit ? GOLD : '#a89878'}"/></g>
    ${lit ? `<ellipse cx="0" cy="-50" rx="40" ry="60" fill="${GOLD}" opacity=".12"/>` : ''}</g>`;
}
const ARR = { N:'M0 -10 L7 2 L-7 2 Z', S:'M0 10 L7 -2 L-7 -2 Z', E:'M10 0 L-2 7 L-2 -7 Z', W:'M-10 0 L2 7 L2 -7 Z' };

function itemShape(name = '', x, y){
  const n = name.toLowerCase(), c = /silver/.test(n) ? SILVER : /brass|gold/.test(n) ? GOLD : /iron/.test(n) ? '#6a6a70' : /bone/.test(n) ? '#e8e0d0' : /wax/.test(n) ? '#e8dcb0' : /stone/.test(n) ? '#8a8478' : '#a08060';
  const shape = /raven|crow|bird/.test(n) ? `<path d="M-12 4 Q-4 -10 8 -4 L14 -6 L10 0 Q4 8 -12 4 Z" fill="${c}"/>`
    : /tear|drop/.test(n) ? `<path d="M0 -12 Q9 2 0 8 Q-9 2 0 -12 Z" fill="${c}"/>`
    : /saint|figure|doll/.test(n) ? `<circle cy="-8" r="4" fill="${c}"/><path d="M-6 8 L-4 -4 L4 -4 L6 8 Z" fill="${c}"/>`
    : /thorn/.test(n) ? `<path d="M-12 6 Q0 -2 12 -8 M-2 2 L-4 -6 M6 -3 L6 -11" stroke="${c}" stroke-width="3" fill="none"/>`
    : /crown/.test(n) ? `<path d="M-11 6 L-11 -6 L-5 0 L0 -9 L5 0 L11 -6 L11 6 Z" fill="${c}"/>`
    : /moth|butterfly/.test(n) ? `<path d="M0 0 Q-12 -12 -12 0 Q-12 8 0 2 Q12 8 12 0 Q12 -12 0 0 Z" fill="${c}"/>`
    : /ring/.test(n) ? `<circle r="7" fill="none" stroke="${c}" stroke-width="3"/>`
    : `<rect x="-8" y="-6" width="16" height="12" rx="2" fill="${c}"/>`;
  return `<g transform="translate(${f(x)} ${f(y)})">${shape}</g>`;
}

const SCENES = {
  levers(v){
    const n = v.levers.length, gap = 520 / n;
    return `<rect width="640" height="260" fill="#14100e"/><path d="M40 260 L40 70 Q320 -20 600 70 L600 260 Z" fill="${STONE2}" stroke="#0a0806" stroke-width="4"/>
      ${v.levers.map((_, i) => { const x = 60 + gap * (i + .5), on = v.pulled.includes(i), turn = on ? (i % 2 ? 14 : -14) : 0, order = v.pulled.indexOf(i);
        return `<path d="M${f(x)} 40 L${f(x)} 70" stroke="#1a1410" stroke-width="3"/>
          <g transform="rotate(${turn} ${f(x)} 70)"><path d="M${f(x - 24)} 120 Q${f(x - 22)} 74 ${f(x)} 72 Q${f(x + 22)} 74 ${f(x + 24)} 120 Z" fill="${on ? '#c89a40' : '#6a5a40'}" stroke="#1a1410" stroke-width="2"/><circle cx="${f(x)}" cy="122" r="5" fill="#2a2018"/></g>
          ${on ? [1, 2].map(k => `<path d="M${f(x - 30 - k * 10)} ${96 - k * 6} Q${f(x - 40 - k * 10)} 100 ${f(x - 30 - k * 10)} ${104 + k * 6} M${f(x + 30 + k * 10)} ${96 - k * 6} Q${f(x + 40 + k * 10)} 100 ${f(x + 30 + k * 10)} ${104 + k * 6}" stroke="${GOLD}" stroke-width="2" fill="none" opacity="${.8 - k * .25}"/>`).join('') : ''}
          <rect x="${f(x - 4)}" y="${on ? 196 : 170}" width="8" height="${on ? 34 : 60}" fill="#5a5a60" transform="rotate(${on ? 0 : -20} ${f(x)} 230)"/><circle cx="${f(x)}" cy="${on ? 194 : 172}" r="7" fill="#8a8a90" transform="rotate(${on ? 0 : -20} ${f(x)} 230)"/>
          <rect x="${f(x - 16)}" y="228" width="32" height="8" fill="${STONE}"/>
          ${on ? `<circle cx="${f(x)}" cy="250" r="9" fill="${GOLD}"/><text x="${f(x)}" y="254" text-anchor="middle" font-size="11" font-family="Georgia,serif" fill="#1a1008">${order + 1}</text>` : ''}`; }).join('')}`;
  },
  statues(v){
    const n = v.positions.length, gap = 560 / n;
    return `<rect width="640" height="260" fill="#120e10"/><rect y="200" width="640" height="60" fill="#1e1814"/>
      <g transform="translate(320 34)"><rect x="-40" y="-12" width="80" height="24" fill="${STONE}" stroke="#1a1410" stroke-width="2"/><path d="M-8 -12 L0 -28 L8 -12" fill="${GOLD}"/><circle cy="-32" r="22" fill="${GOLD}" opacity=".15"/></g>
      <text x="320" y="70" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#a89878" letter-spacing="2">THE ALTAR LIES ${({ N:'NORTH', S:'SOUTH', E:'EAST', W:'WEST' })[v.altar] || ''}</text>
      ${v.positions.map((d, i) => mourner(40 + gap * (i + .5), 214, d, d === v.altar)).join('')}
      <g transform="translate(600 40)"><circle r="18" fill="none" stroke="#5a5048" stroke-width="2"/><path d="${ARR[v.altar] || ARR.N}" fill="${GOLD}" transform="scale(1.4)"/></g>`;
  },
  dials(v){
    const n = v.dials.length, gap = 440 / n;
    return `<rect width="640" height="260" fill="#120c0a"/><path d="M90 230 L90 110 Q320 60 550 110 L550 230 Z" fill="#4a2e1a" stroke="#1a0e06" stroke-width="4"/>
      <path d="M90 110 Q320 60 550 110" stroke="${GOLD}" stroke-width="5" fill="none"/><rect x="80" y="226" width="480" height="14" fill="#2a1a0e"/>
      ${v.dials.map((s, i) => { const x = 100 + gap * (i + .5);
        return `<circle cx="${f(x)}" cy="168" r="38" fill="#1a120c" stroke="${GOLD}" stroke-width="4"/>${[...Array(6)].map((_, k) => { const a = k * Math.PI / 3; return `<circle cx="${f(x + Math.cos(a) * 32)}" cy="${f(168 + Math.sin(a) * 32)}" r="2.4" fill="${GOLD}"/>`; }).join('')}
          ${sign(s, x, 168, 1.15)}<text x="${f(x)}" y="222" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#c8a868">${i + 1}</text>`; }).join('')}`;
  },
  riddle(v){
    return `<rect width="640" height="260" fill="#100c0a"/><path d="M220 260 L220 70 Q320 -10 420 70 L420 260 Z" fill="${v.solved ? '#ffe0a0' : '#2a2018'}" stroke="${STONE}" stroke-width="14"/>
      ${v.solved ? '' : `<path d="M232 260 L232 76 Q320 6 408 76 L408 260 Z" fill="#3a2a1c"/>`}
      <g transform="translate(320 140)"><ellipse rx="56" ry="66" fill="#6a6058" stroke="#2a2420" stroke-width="3"/>
        <path d="M-34 -14 Q-20 -26 -8 -14 Q-20 -8 -34 -14 Z M34 -14 Q20 -26 8 -14 Q20 -8 34 -14 Z" fill="#120c0a"/><circle cx="-20" cy="-15" r="3" fill="${v.solved ? GOLD : '#c8a868'}"/><circle cx="20" cy="-15" r="3" fill="${v.solved ? GOLD : '#c8a868'}"/>
        <path d="M0 -8 L-6 14 L6 14 Z" fill="#4a4038"/><ellipse cy="34" rx="${v.solved ? 10 : 18}" ry="${v.solved ? 4 : 12}" fill="#120c0a"/>
        ${[-40, -46, 40, 46].map((x, i) => `<path d="M${x} ${-50 + i * 6} q${x < 0 ? -10 : 10} 30 0 60" stroke="#4a4038" stroke-width="3" fill="none"/>`).join('')}</g>
      ${v.solved ? '' : [0, 1, 2].map(k => `<path d="M${350 + k * 14} ${176 - k * 4} q10 ${4 + k * 4} 0 ${8 + k * 8}" stroke="#c8a868" stroke-width="2" fill="none" opacity="${.7 - k * .2}"/>`).join('')}`;
  },
  weights(v){
    const tilt = v.reading === v.target ? 0 : v.reading > v.target ? 10 : -10;
    const placed = v.items.filter(it => v.pan.includes(it.id));
    return `<rect width="640" height="260" fill="#120e0c"/><rect x="300" y="60" width="16" height="170" fill="#6a5a40"/><rect x="250" y="228" width="116" height="16" fill="${STONE}"/>
      <g transform="rotate(${tilt} 308 70)"><rect x="130" y="64" width="356" height="10" rx="4" fill="#8a7040"/>
        <path d="M150 74 L130 150 M150 74 L170 150 M466 74 L446 150 M466 74 L486 150" stroke="#5a4a30" stroke-width="2"/>
        <path d="M118 150 Q150 172 182 150 Z" fill="#8a7040"/><path d="M434 150 Q466 172 498 150 Z" fill="#8a7040"/>
        <g transform="translate(150 140)"><rect x="-18" y="-4" width="36" height="12" fill="#5a5a60"/><text y="6" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="#e8dcc0">${v.target}</text></g>
        ${placed.map((it, i) => itemShape(it.name, 448 + (i % 3) * 18 - 18 + 18, 140 - Math.floor(i / 3) * 18)).join('')}</g>
      <path d="M308 70 L${f(308 + Math.sin(tilt * Math.PI / 180) * 70)} ${f(70 + Math.cos(tilt * Math.PI / 180) * 70)}" stroke="${v.reading === v.target ? GOLD : '#c84030'}" stroke-width="3"/>
      <text x="308" y="214" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#e8dcc0">${v.reading} / ${v.target}</text>
      ${v.items.filter(it => !v.pan.includes(it.id)).map((it, i) => itemShape(it.name, 40 + i * 34, 236)).join('')}`;
  },
};

/* The silver panes as a board: walls, panes, the waiting eye, the light's path. Panes carry data-pz to be tapped. */
function mirrorBoard(v, { tap = true } = {}){
  const H = v.grid.length, W = v.grid[0].length, C = 56, pad = 30, on = new Set((v.beam?.path || []).map(p => `${p.x},${p.y}`));
  const px = x => pad + x * C + C / 2, py = y => pad + y * C + C / 2, e = v.entry;
  const pts = [[px(e.x), py(e.y)], ...(v.beam?.path || []).map(p => [px(p.x), py(p.y)])];
  const end = v.beam?.end; if (end && end.reason === 'exit') pts.push([px(end.x), py(end.y)]);
  const cells = v.grid.map((row, y) => [...row].map((c, x) => {
    const X = pad + x * C, Y = pad + y * C, lit = on.has(`${x},${y}`), tgt = (v.target.x === x && v.target.y === y) || c === 'T';
    let s = `<rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="${c === '#' ? '#4a4440' : lit ? '#3a3020' : '#1a1614'}" stroke="#0a0806" stroke-width="2"/>`;
    if (c === '#') s += `<path d="M${X} ${Y + C / 2} L${X + C} ${Y + C / 2} M${X + C / 2} ${Y} L${X + C / 2} ${Y + C / 2} M${X + C / 4} ${Y + C / 2} L${X + C / 4} ${Y + C}" stroke="#2a2420" stroke-width="2"/>`;
    if (c === '/' || c === '\\'){
      const [a, b] = c === '/' ? [[X + 8, Y + C - 8], [X + C - 8, Y + 8]] : [[X + 8, Y + 8], [X + C - 8, Y + C - 8]];
      s += `<g ${tap ? `data-pz='{"type":"rotate","x":${x},"y":${y}}' style="cursor:pointer"` : ''}><rect x="${X}" y="${Y}" width="${C}" height="${C}" fill="#000" opacity="0"/><path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${SILVER}" stroke-width="7" stroke-linecap="round"/><path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#fff" stroke-width="2" opacity=".7"/></g>`;
    }
    if (tgt) s += sign('eye', X + C / 2, Y + C / 2, 1.1) + (v.solved || end?.reason === 'target' ? `<circle cx="${X + C / 2}" cy="${Y + C / 2}" r="24" fill="${GOLD}" opacity=".35"/>` : '');
    return s; }).join('')).join('');
  const w = pad * 2 + W * C, h = pad * 2 + H * C;
  return { w, h, body:`<rect width="${w}" height="${h}" fill="#0e0a08"/>${cells}
    <polyline points="${pts.map(p => p.map(f).join(',')).join(' ')}" fill="none" stroke="#ffd870" stroke-width="10" opacity=".25" stroke-linejoin="round"/>
    <polyline points="${pts.map(p => p.map(f).join(',')).join(' ')}" fill="none" stroke="#fff4c0" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${f(px(e.x))}" cy="${f(py(e.y))}" r="12" fill="#ffe080"/><circle cx="${f(px(e.x))}" cy="${f(py(e.y))}" r="24" fill="#ffe080" opacity=".3"/>` };
}

/* v: a puzzle's view. opts: { w, tap (mirrors: panes can be tapped) } → SVG */
export function puzzleArtSVG(v, { w = 560, tap = true } = {}){
  if (!v || !v.kind) return '';
  let vw = 640, vh = 260, body = '';
  try {
    if (v.kind === 'mirrors'){ const b = mirrorBoard(v, { tap }); vw = b.w; vh = b.h; body = b.body; }
    else if (SCENES[v.kind]) body = SCENES[v.kind](v);
    else return '';
  } catch { return ''; }
  const glow = v.solved ? `<rect width="${vw}" height="${vh}" fill="url(#pzSolved)"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${w}" height="${Math.round(w * vh / vw)}" role="img" aria-label="${esc(v.kind)}${v.solved ? ', solved' : ''}">
  <defs><radialGradient id="pzSolved" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="${GOLD}" stop-opacity=".45"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
    <radialGradient id="pzVig" cx="50%" cy="50%" r="72%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${body}${v.kind === 'mirrors' ? '' : `<rect width="${vw}" height="${vh}" fill="url(#pzVig)"/>`}${glow}
</svg>`;
}
