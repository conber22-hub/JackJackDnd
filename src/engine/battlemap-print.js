// 🖨 A floor printed as a battle map for the real table: one inch to a square, cut into Letter pages that butt edge
// to edge (each page names its place, A1, B1..., and numbers its rows and columns so they line up). Ink-light:
// pale squared ground with a strong grid for minis, the rock only lightly hatched, walls in black, doors and stairs
// marked. Secret doors and traps are never printed (it's the players' map); with `seen`, only the ground the party
// has seen. Pure: strings only.
const COLS = 7, ROWS = 9, IN = 100;   // squares a page; user units an inch
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const clean = s => String(s ?? '').replace(/[<>&"]/g, '').slice(0, 40);

// The part of the floor to print: the open ground (or what's been seen of it), with a square of margin round it.
export function mapArea(f, seen = null){
  if (!f?.grid || !(f.W > 0) || !(f.H > 0)) return null;
  const W = f.W, H = f.H, has = i => !seen || (seen.has ? seen.has(i) : seen.includes?.(i));
  const open = i => f.grid[i] > 0 && has(i);
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (open(y * W + x)){ x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  if (x1 < 0) return null;
  x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(W - 1, x1 + 1); y1 = Math.min(H - 1, y1 + 1);
  return { x0, y0, w:x1 - x0 + 1, h:y1 - y0 + 1, open, known:i => has(i) };
}

export function battleMapPages(f, { seen = null } = {}){
  const A = mapArea(f, seen); if (!A) return [];
  const W = f.W, H = f.H, at = (x, y) => x >= 0 && y >= 0 && x < W && y < H && A.open(y * W + x);
  const known = (x, y) => x >= 0 && y >= 0 && x < W && y < H && A.known(y * W + x);
  const near = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (at(x + dx, y + dy)) return true; return false; };
  const pc = Math.ceil(A.w / COLS), pr = Math.ceil(A.h / ROWS), name = clean(f.name) || 'A floor';
  const doors = new Map((f.doors || []).filter(d => d.state !== 'secret' || d.found).map(d => [d.i, d]));
  const pages = [];
  for (let py = 0; py < pr; py++) for (let px = 0; px < pc; px++){
    const gx = A.x0 + px * COLS, gy = A.y0 + py * ROWS, top = 40;   // the page's first square; a band for its label
    const X = x => (x - gx) * IN, Y = y => top + (y - gy) * IN;
    let ground = '', rock = '', walls = '', marks = '', any = false;
    for (let y = gy; y < gy + ROWS; y++) for (let x = gx; x < gx + COLS; x++){
      if (at(x, y)){ ground += `M${X(x)} ${Y(y)}h${IN}v${IN}h-${IN}Z`; any = true;
        if (!at(x, y - 1) && known(x, y - 1)) walls += `M${X(x)} ${Y(y)}h${IN}`;
        if (!at(x, y + 1) && known(x, y + 1)) walls += `M${X(x)} ${Y(y + 1)}h${IN}`;
        if (!at(x - 1, y) && known(x - 1, y)) walls += `M${X(x)} ${Y(y)}v${IN}`;
        if (!at(x + 1, y) && known(x + 1, y)) walls += `M${X(x + 1)} ${Y(y)}v${IN}`;
        const d = doors.get(y * W + x);
        if (d){ const ew = at(x - 1, y) && at(x + 1, y), cx = X(x) + IN / 2, cy = Y(y) + IN / 2;
          marks += `<rect x="${ew ? cx - 9 : X(x) + 10}" y="${ew ? Y(y) + 10 : cy - 9}" width="${ew ? 18 : IN - 20}" height="${ew ? IN - 20 : 18}" fill="#ffffff" stroke="#111" stroke-width="5"/>`
            + (d.state === 'locked' ? `<circle cx="${cx}" cy="${cy}" r="7" fill="#111"/>` : ''); }
      } else if (known(x, y) && near(x, y)) rock += `M${X(x)} ${Y(y)}h${IN}v${IN}h-${IN}Z`;   // only the rock against the ground: no ink on solid stone
    }
    if (!any) continue;   // a page with no ground on it isn't worth the paper
    const stair = (v, down) => { if (!v || !Number.isInteger(v.x) || v.x < gx || v.x >= gx + COLS || v.y < gy || v.y >= gy + ROWS || !at(v.x, v.y)) return '';
      const x = X(v.x), y = Y(v.y); return `<g>${[0, 1, 2, 3].map(i => `<path d="M${x + 14} ${y + 16 + i * 20}h${IN - 28}" stroke="#111" stroke-width="5"/>`).join('')}<text x="${x + IN / 2}" y="${y + IN - 4}" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#111">${down ? 'down' : 'up'}</text></g>`; };
    const label = `${LETTERS[px % 26]}${py + 1}`;
    const ticks = [...Array(COLS)].map((_, i) => `<text x="${i * IN + IN / 2}" y="${top + ROWS * IN + 22}" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#8a7a66">${gx + i - A.x0 + 1}</text>`).join('')
      + [...Array(ROWS)].map((_, i) => `<text x="${COLS * IN + 6}" y="${top + i * IN + IN / 2 + 5}" font-family="Georgia,serif" font-size="14" fill="#8a7a66">${gy + i - A.y0 + 1}</text>`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS * IN + 30} ${top + ROWS * IN + 30}" width="${(COLS * IN + 30) / IN}in" height="${(top + ROWS * IN + 30) / IN}in" class="bm-page" role="img" aria-label="${name}, page ${label}">`
      + `<defs><pattern id="bmh${label}" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V18" stroke="#9a8a74" stroke-width="2.2"/></pattern><pattern id="bmg${label}" width="${IN}" height="${IN}" x="0" y="${top}" patternUnits="userSpaceOnUse"><path d="M${IN} 0V${IN}H0" fill="none" stroke="#b9ab94" stroke-width="2.4"/></pattern></defs>`
      + `<rect width="${COLS * IN + 30}" height="${top + ROWS * IN + 30}" fill="#ffffff"/>`
      + `<text x="0" y="26" font-family="Georgia,serif" font-size="22" fill="#2a1a10"><tspan font-weight="bold">${label}</tspan>  ·  ${name}  ·  ${pc} ${pc === 1 ? 'page' : 'pages'} across, ${pr} down</text>`
      + `<path d="${rock}" fill="url(#bmh${label})"/><path d="${ground}" fill="#fbf6ea"/>`
      + `<path d="${ground}" fill="url(#bmg${label})"/>`   // the grid on the ground only
      + `<path d="${walls}" stroke="#111" stroke-width="9" stroke-linecap="square" fill="none"/>`
      + marks + stair(f.up, false) + stair(f.down, true)
      + `<rect x="0" y="${top}" width="${COLS * IN}" height="${ROWS * IN}" fill="none" stroke="#2a1a10" stroke-width="1.5" stroke-dasharray="10 8"/>`
      + ticks + `</svg>`;
    pages.push({ label, svg });
  }
  return pages;
}

// The first sheet: the whole floor small, with the pages drawn over it by their labels, to lay them out by.
export function battleMapOverview(f, { seen = null } = {}){
  const A = mapArea(f, seen); if (!A) return '';
  const pages = new Set(battleMapPages(f, { seen }).map(p => p.label));
  const W = f.W, at = (x, y) => x >= A.x0 && y >= A.y0 && x < A.x0 + A.w && y < A.y0 + A.h && A.open(y * W + x);
  const pc = Math.ceil(A.w / COLS), pr = Math.ceil(A.h / ROWS), cs = Math.min(700 / (pc * COLS), 860 / (pr * ROWS)), top = 60, name = clean(f.name) || 'A floor';
  let ground = '', walls = '';
  for (let y = A.y0; y < A.y0 + A.h; y++) for (let x = A.x0; x < A.x0 + A.w; x++){
    if (!at(x, y)) continue;
    const X = (x - A.x0) * cs, Y = top + (y - A.y0) * cs;
    ground += `M${X.toFixed(1)} ${Y.toFixed(1)}h${cs.toFixed(2)}v${cs.toFixed(2)}h${(-cs).toFixed(2)}Z`;
    if (!at(x, y - 1)) walls += `M${X.toFixed(1)} ${Y.toFixed(1)}h${cs.toFixed(2)}`;
    if (!at(x, y + 1)) walls += `M${X.toFixed(1)} ${(Y + cs).toFixed(1)}h${cs.toFixed(2)}`;
    if (!at(x - 1, y)) walls += `M${X.toFixed(1)} ${Y.toFixed(1)}v${cs.toFixed(2)}`;
    if (!at(x + 1, y)) walls += `M${(X + cs).toFixed(1)} ${Y.toFixed(1)}v${cs.toFixed(2)}`;
  }
  let tiles = '';
  for (let py = 0; py < pr; py++) for (let px = 0; px < pc; px++){
    const label = `${LETTERS[px % 26]}${py + 1}`, X = px * COLS * cs, Y = top + py * ROWS * cs, on = pages.has(label);
    tiles += `<rect x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${(COLS * cs).toFixed(1)}" height="${(ROWS * cs).toFixed(1)}" fill="none" stroke="${on ? '#8a1a1a' : '#c9bfae'}" stroke-width="2" stroke-dasharray="${on ? '8 5' : '3 5'}"/>`
      + (on ? `<text x="${(X + 6).toFixed(1)}" y="${(Y + 20).toFixed(1)}" font-family="Georgia,serif" font-size="17" font-weight="bold" fill="#8a1a1a">${label}</text>` : '');
  }
  const w = pc * COLS * cs + 4, h = top + pr * ROWS * cs + 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(0)} ${h.toFixed(0)}" width="${(w / IN).toFixed(2)}in" height="${(h / IN).toFixed(2)}in" class="bm-page" role="img" aria-label="${name}: how the pages go together">`
    + `<rect width="100%" height="100%" fill="#ffffff"/><text x="4" y="30" font-family="Georgia,serif" font-size="24" fill="#2a1a10"><tspan font-weight="bold">${name}</tspan>: how the ${pages.size} pages go together</text>`
    + `<path d="${ground}" fill="#f1e9d6"/><path d="${walls}" stroke="#111" stroke-width="2.5" fill="none" stroke-linecap="square"/>${tiles}</svg>`;
}

export const BATTLEMAP_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @page{size:letter portrait;margin:.35in}
  body{margin:0;font:14px/1.4 Georgia,serif;color:#1a1410}
  .bm-note{margin:.2in .2in .1in;color:#6a5a4a}
  .bm-page{display:block;page-break-after:always;break-after:page;margin:0 auto}
  @media screen{ body{background:#ddd} .bm-page{background:#fff;margin:.2in auto;box-shadow:0 2px 8px rgba(0,0,0,.3)} }`;

export function battleMapPage(f, opts = {}){
  const pages = battleMapPages(f, opts);
  if (!pages.length) return '';
  return `${battleMapOverview(f, opts)}<div class="bm-note">Print at 100% (not "fit to page") so each square is one inch. Trim along the dashed line and lay the pages by their letters and numbers: ${pages.map(p => p.label).join(', ')}.</div>${pages.map(p => p.svg).join('')}`;
}
