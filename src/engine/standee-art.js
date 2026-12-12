// 🖨 Paper minis for the real table: each hero and creature as a fold-over standee to print, cut out and stand on a
// one-inch grid. A strip, top to bottom: a base tab, the back (upside down, so it reads from the far side once folded),
// the front, a base tab; dashed lines to fold on. Sized in millimetres by the creature's squares (Medium one inch,
// Large two, Huge three, Gargantuan four). Pure: strings only.
import { BEST } from '../data/bestiary.js';
import { creatureSVG } from './creature-art.js';
import { heroCameoSVG } from './hero-portrait.js';
import { heroLook } from './look.js';

const clean = s => String(s ?? '').replace(/[<>&"]/g, '');
const SQ = 25.4, TAB = 11;   // mm: one square; the base tab
const WIDE = ['mind', 'undertow', 'handmass', 'bulwark', 'colossus', 'swarm', 'wolf', 'weaver', 'stalker', 'seepling', 'hand', 'beast', 'rat', 'spider'];
// how tall a panel is for its width: a tall portrait for one square, broader for the big ones
const tallness = sq => sq >= 2 ? .85 : 1.35;
// the part of a 640×480 plate to show, and whether to fill the panel (slice) or show it whole on dark (meet)
const crop = (b, sq) => sq >= 2 ? { vb:'0 20 640 460', fit:'slice' } : WIDE.includes(b?.shape) ? { vb:'10 60 620 400', fit:'meet' } : { vb:'170 70 300 405', fit:'slice' };

// A piece of art placed in a box of the standee, filling it (cropped to its own viewBox, or the one given): its
// drawing moved and scaled into the box by a transform, and clipped to it. (No nested <svg>: some printers' and
// renderers' handling of those is shaky.)
let clipN = 0;
function place(svg, x, y, w, h, viewBox, fit = 'slice'){
  const s = String(svg || ''), open = s.match(/^<svg[^>]*>/); if (!open) return '';
  const vb = String(viewBox || (open[0].match(/viewBox="([^"]*)"/) || [])[1] || '0 0 100 100').split(/[\s,]+/).map(Number);
  const [vx, vy, vw, vh] = vb.length === 4 && vb.every(Number.isFinite) && vb[2] > 0 && vb[3] > 0 ? vb : [0, 0, 100, 100];
  const sc = (fit === 'meet' ? Math.min : Math.max)(w / vw, h / vh), tx = x + (w - vw * sc) / 2 - vx * sc, ty = y + (h - vh * sc) / 2 - vy * sc;
  const body = s.slice(open[0].length, s.lastIndexOf('</svg>')), id = `sdc${(clipN = (clipN + 1) % 1e6)}`;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${fit === 'meet' ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#15100d"/>` : ''}<g transform="translate(${+tx.toFixed(3)} ${+ty.toFixed(3)}) scale(${+sc.toFixed(5)})">${body}</g></g>`;
}

// The art and the size of a token (a hero, an ally, a creature): { name, sq, art, viewBox }
export function standeeOf(t){
  if (!t) return null;
  const name = String(t.name || 'Someone').slice(0, 28);
  if (t.kind === 'monster'){
    const b = BEST[t.bid] || { id:t.bid || t.id || name, name };
    const sq = Math.max(1, Math.min(4, Math.round(+t.size || +b.size || 1)));
    const c = crop(b, sq);
    return { name, sq, art:creatureSVG({ ...b, name, cr:undefined }, { w:320, h:240, plate:false, lite:true }), viewBox:c.vb, fit:c.fit };
  }
  const sq = Math.max(1, Math.min(4, Math.round(+t.size || 1)));
  return { name, sq, art:heroCameoSVG(t.look || heroLook(t), { name, id:t.id || name }, { plate:false }), viewBox:null, fit:'slice' };
}

export function standeeSVG(s){
  if (!s) return '';
  // drawn in tenths of a millimetre (tiny user units trip some renderers), printed at its size in millimetres
  const mm = +(SQ * s.sq).toFixed(1), T = tallness(s.sq);
  const K = 10, w = mm * K, ah = Math.round(mm * T * K), tab = TAB * K, H = tab * 2 + ah * 2;
  const name = clean(s.name), fs = Math.min(42, Math.max(18, w / 7), (w - 36) / Math.max(1, name.length) * 1.85), r = n => +n.toFixed(1);   // (a long name gets smaller letters)
  const label = (y, flip) => `<g${flip ? ` transform="rotate(180 ${w / 2} ${r(y)})"` : ''}><rect x="12" y="${r(y - fs * .95)}" width="${w - 24}" height="${r(fs * 1.35)}" rx="${r(fs * .3)}" fill="#120c09" fill-opacity=".78"/><text x="${w / 2}" y="${r(y + fs * .1)}" font-family="Georgia,serif" font-size="${r(fs)}" fill="#f1e3c0" text-anchor="middle">${name}</text></g>`;
  const back = tab, front = tab + ah;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="${mm}mm" height="${+(H / K).toFixed(1)}mm" class="standee" role="img" aria-label="${name}">`
    + `<rect width="${w}" height="${tab}" fill="#3a2a1e"/><rect y="${H - tab}" width="${w}" height="${tab}" fill="#3a2a1e"/>`
    + `<text x="${w / 2}" y="${tab / 2 + 12}" font-family="Georgia,serif" font-size="24" fill="#cdb894" text-anchor="middle" transform="rotate(180 ${w / 2} ${tab / 2})">${name}</text>`
    + `<text x="${w / 2}" y="${H - tab / 2 + 12}" font-family="Georgia,serif" font-size="24" fill="#cdb894" text-anchor="middle">${name}</text>`
    + `<g transform="rotate(180 ${w / 2} ${back + ah / 2})">${place(s.art, 0, back, w, ah, s.viewBox, s.fit)}</g>`
    + place(s.art, 0, front, w, ah, s.viewBox, s.fit)
    + label(back + fs * 1.4, true) + label(front + ah - fs * .6, false)
    + [tab, tab + ah, H - tab].map(y => `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#ffffff" stroke-opacity=".7" stroke-width="3" stroke-dasharray="12 10"/>`).join('')
    + `<rect x="1.5" y="1.5" width="${w - 3}" height="${H - 3}" fill="none" stroke="#000" stroke-width="3"/></svg>`;
}

// who to print: every hero wherever they are, then whoever stands on the floor the DM is looking at (one of each kind
// of creature is enough unless they differ by name), the fallen and the gone left out
export function standeeList(tokens, floor){
  const live = (tokens || []).filter(t => t && !t.dead && !t.flags?.gone && !t.unseen);
  const heroes = live.filter(t => t.kind === 'pc');
  const here = live.filter(t => t.kind !== 'pc' && t.floor === floor);
  const seen = new Set(), rest = [];
  for (const t of here){ const k = `${t.kind}|${t.bid || ''}|${t.name}`; if (seen.has(k)) continue; seen.add(k); rest.push(t); }
  return [...heroes, ...rest];
}
export const STANDEE_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{font:14px/1.4 Georgia,serif;color:#1a1410;margin:12mm}
  h1{font-size:18px;margin:0 0 4px} p{margin:0 0 8mm;color:#6a5a4a}
  .sheet{display:flex;flex-wrap:wrap;gap:4mm;align-items:flex-start}
  .standee{break-inside:avoid;page-break-inside:avoid}
  @media print{ body{margin:8mm} p{margin-bottom:4mm} }`;

// The page: every standee in a row that wraps, with a line on how to fold them.
export function standeePage(tokens, { title = 'Paper minis' } = {}){
  const list = (tokens || []).map(standeeOf).filter(Boolean);
  return `<h1>${clean(title)}</h1><p>Cut round each strip. Fold on the dashed lines so the two pictures stand back to back, and glue or tape the two end tabs together underneath as a base. ${list.length} ${list.length === 1 ? 'figure' : 'figures'}, one inch to a square.</p><div class="sheet">${list.map(standeeSVG).join('')}</div>`;
}
export { place as placeArt };
