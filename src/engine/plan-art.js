/* THE MAP AS A CHART — a floor drawn the way an old cartographer would ink it: aged parchment, the open ground
   left pale and squared, the rock around it cross-hatched in ink, stairs marked, a compass rose in the corner and
   a cartouche with the floor's name. Used on the "Map imported" card (and anywhere a floor wants to be shown whole).
   planBits(grid, size) packs a floor's walkable cells into a short hex string (four cells a character), so a card
   can carry the whole plan; planSVG({ n, b, c, u, d, name }) draws it. Pure: strings only. 640 by 360. */
const f = v => Math.round(v * 10) / 10;
const hex = (v, d) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : d;
let uid = 0;

// a floor's walkable cells → hex, row by row (cell i is bit 3 - i%4 of character i/4)
export function planBits(grid, size){
  const n = size | 0; if (!grid || n < 1) return '';
  let out = '';
  for (let i = 0; i < n * n; i += 4){
    let v = 0;
    for (let k = 0; k < 4; k++) if (i + k < n * n && grid[i + k] > 0) v |= 8 >> k;
    out += v.toString(16);
  }
  return out;
}
export function planOpen(b, n){
  const open = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++){ const ch = parseInt(b[i >> 2] || '0', 16) || 0; open[i] = (ch >> (3 - (i & 3))) & 1; }
  return open;
}

export function planSVG(p = {}, { w = 640 } = {}){
  const n = Math.max(4, Math.min(96, p.n | 0 || 4)), b = typeof p.b === 'string' && /^[0-9a-f]*$/.test(p.b) ? p.b : '', open = planOpen(b, n);
  const c = Array.isArray(p.c) ? p.c : [], ink = '#2a1a10', trim = hex(c[2], '#8a5a2a');
  const id = `pl${++uid}`, M = 330, cell = M / n, X0 = 30, Y0 = 15;   // the plan: a square on the left
  const at = (x, y) => x >= 0 && y >= 0 && x < n && y < n && open[y * n + x];
  // k: the rock they saw (a drawn chart); without it, all the rock is known. An edge onto unknown dark is left unwalled.
  const known = typeof p.k === 'string' && /^[0-9a-f]+$/.test(p.k) ? planOpen(p.k, n) : null;
  const rockKnown = (x, y) => !known || (x >= 0 && y >= 0 && x < n && y < n && known[y * n + x]);
  const near = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (at(x + dx, y + dy)) return true; return false; };
  // the open ground, as one path of row runs; the rock that touches it, as another (the hatching goes there)
  let floor = '', rock = '';
  for (let y = 0; y < n; y++){
    let x = 0;
    while (x < n){
      if (at(x, y)){ let e = x; while (e < n && at(e, y)) e++; floor += `M${f(X0 + x * cell)} ${f(Y0 + y * cell)}h${f((e - x) * cell)}v${f(cell)}h${f(-(e - x) * cell)}Z`; x = e; }
      else if (near(x, y) && rockKnown(x, y)){ let e = x; while (e < n && !at(e, y) && near(e, y) && rockKnown(e, y)) e++; rock += `M${f(X0 + x * cell)} ${f(Y0 + y * cell)}h${f((e - x) * cell)}v${f(cell)}h${f(-(e - x) * cell)}Z`; x = e; }
      else x++;
    }
  }
  // the walls: an edge wherever open ground meets rock
  let walls = '';
  const runs = (len, edge, draw) => { for (let a = 0; a < n; a++){ let b = 0; while (b < n){ if (!edge(a, b)){ b++; continue; } let e = b; while (e < n && edge(a, e)) e++; walls += draw(a, b, e - b); b = e; } } };
  runs(n, (y, x) => at(x, y) && !at(x, y - 1) && rockKnown(x, y - 1), (y, x, k) => `M${f(X0 + x * cell)} ${f(Y0 + y * cell)}h${f(k * cell)}`);   // tops
  runs(n, (y, x) => at(x, y) && !at(x, y + 1) && rockKnown(x, y + 1), (y, x, k) => `M${f(X0 + x * cell)} ${f(Y0 + (y + 1) * cell)}h${f(k * cell)}`);   // bottoms
  runs(n, (x, y) => at(x, y) && !at(x - 1, y) && rockKnown(x - 1, y), (x, y, k) => `M${f(X0 + x * cell)} ${f(Y0 + y * cell)}v${f(k * cell)}`);   // west sides
  runs(n, (x, y) => at(x, y) && !at(x + 1, y) && rockKnown(x + 1, y), (x, y, k) => `M${f(X0 + (x + 1) * cell)} ${f(Y0 + y * cell)}v${f(k * cell)}`);   // east sides
  const pt = v => Array.isArray(v) && v.length === 2 && v.every(Number.isFinite) ? [Math.max(0, Math.min(n - 1, v[0] | 0)), Math.max(0, Math.min(n - 1, v[1] | 0))] : null;
  const stair = (v, down) => { const q = pt(v); if (!q) return ''; const cx = X0 + (q[0] + .5) * cell, cy = Y0 + (q[1] + .5) * cell, s = Math.max(7, cell * 1.4);
    return `<g transform="translate(${f(cx)} ${f(cy)})"><circle r="${f(s)}" fill="#f1e3c0" stroke="${ink}" stroke-width="1.4"/>${[0, 1, 2].map(i => `<path d="M${f(-s * .55)} ${f(-s * .45 + i * s * .38)} h${f(s * 1.1)}" stroke="${ink}" stroke-width="1.3"/>`).join('')}<path d="M0 ${f(down ? s * .9 : -s * .9)} l-3 ${down ? -4 : 4} h6 Z" fill="${down ? '#8a1a1a' : ink}"/></g>`; };
  const name = String(p.name || '').replace(/[<>&"]/g, '').slice(0, 28);
  const rose = (cx, cy, r) => `<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="none" stroke="${ink}" stroke-width="1" opacity=".6"/><circle r="${f(r * .72)}" fill="none" stroke="${ink}" stroke-width=".6" opacity=".5"/>
    ${[0, 90, 180, 270].map(a => `<path d="M0 ${-r} L${f(r * .16)} 0 L0 ${f(r * .16)} L${f(-r * .16)} 0 Z" fill="${a === 0 ? '#8a1a1a' : ink}" transform="rotate(${a})"/>`).join('')}${[45, 135, 225, 315].map(a => `<path d="M0 ${f(-r * .62)} L${f(r * .1)} 0 L${f(-r * .1)} 0 Z" fill="${ink}" opacity=".7" transform="rotate(${a})"/>`).join('')}
    <text y="${f(-r - 5)}" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="${ink}">N</text></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="${w}" height="${Math.round(w * 360 / 640)}">
<defs><radialGradient id="${id}p" cx=".45" cy=".45" r=".8"><stop offset="0" stop-color="#e9d6aa"/><stop offset=".7" stop-color="#d4b884"/><stop offset="1" stop-color="#9c7c4c"/></radialGradient>
<pattern id="${id}h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0 V6" stroke="${ink}" stroke-width="1.1" opacity=".75"/></pattern>
<pattern id="${id}x" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><path d="M0 0 V9" stroke="${ink}" stroke-width=".7" opacity=".45"/></pattern>
<pattern id="${id}g" width="${f(cell)}" height="${f(cell)}" x="${X0}" y="${Y0}" patternUnits="userSpaceOnUse"><path d="M${f(cell)} 0 V${f(cell)} H0" fill="none" stroke="#7a6a50" stroke-width=".5" opacity=".55"/></pattern>
<radialGradient id="${id}v" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1608" stop-opacity=".55"/></radialGradient></defs>
<rect width="640" height="360" fill="#140c08"/>
<rect x="6" y="4" width="628" height="352" rx="6" fill="url(#${id}p)"/>
${[[120, 260, 70], [480, 90, 50], [560, 290, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a6a3a" opacity=".08"/>`).join('')}
<path d="${rock}" fill="url(#${id}h)"/><path d="${rock}" fill="url(#${id}x)"/>
<path d="${floor}" fill="#f1e3c0"/><path d="${floor}" fill="url(#${id}g)"/>
<path d="${walls}" stroke="${ink}" stroke-width="${f(Math.max(1.4, cell * .32))}" stroke-linecap="square" fill="none"/>
${stair(p.u, false)}${stair(p.d, true)}
<rect x="${X0 - 4}" y="${Y0 - 4}" width="${M + 8}" height="${M + 8}" fill="none" stroke="${ink}" stroke-width="1.2" opacity=".5"/>
${rose(510, 120, 52)}
<g transform="translate(510 262)"><path d="M-104 -26 H104 Q116 -26 116 -14 V14 Q116 26 104 26 H-104 Q-116 26 -116 14 V-14 Q-116 -26 -104 -26 Z" fill="#efe0bc" stroke="${ink}" stroke-width="1.4"/><path d="M-98 -20 H98 M-98 20 H98" stroke="${trim}" stroke-width="1"/>
<text y="6" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="${name.length > 20 ? 14 : 18}" fill="${ink}">${name || 'An unknown floor'}</text></g>
${[[392, 322, 'a'], [600, 322, 'b']].map(([x, y]) => `<path d="M${x - 20} ${y} q10 -6 20 0 t20 0" stroke="${ink}" stroke-width=".8" fill="none" opacity=".4"/>`).join('')}
<rect x="6" y="4" width="628" height="352" rx="6" fill="url(#${id}v)"/>
</svg>`;
}

/* The floor as the party drew it: only the ground they have seen, and the stairs only if they saw them.
   → { n, b, u, d, name, cells } or null when the floor is not square or they saw almost nothing. */
export function drawnPlan(f, seen, min = 24){
  if (!f?.grid || f.W !== f.H || f.W > 96) return null;
  const n = f.W, has = i => seen && (seen.has ? seen.has(i) : seen.includes?.(i));
  const g = new Array(n * n), k = new Array(n * n); let cells = 0;
  for (let i = 0; i < n * n; i++){ const s = has(i); g[i] = f.grid[i] > 0 && s ? 1 : 0; k[i] = !(f.grid[i] > 0) && s ? 1 : 0; cells += g[i]; }
  if (cells < min) return null;
  const st = v => v && Number.isInteger(v.x) && has(v.y * n + v.x) ? [v.x, v.y] : null;
  return { n, b:planBits(g, n), k:planBits(k, n), u:st(f.up), d:st(f.down), name:String(f.name || '').slice(0, 28), cells };
}
