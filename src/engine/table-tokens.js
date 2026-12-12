// 🖨 Table tokens for the real table: condition rings that slip over a one-inch mini's base (each with its painted seal
// on a flag and its name round the ring), and initiative tents to stand on the table edge: the players' side shows the
// face, the name and a box for the roll; the DM's side adds the armour and hit points to write on. Drawn in tenths of a
// millimetre and printed at their size in millimetres. Pure: strings only.
import { CONDITIONS } from '../data/dread.js';
import { condSeal, SEAL_KINDS } from './cond-seals.js';
import { standeeOf, placeArt } from './standee-art.js';

const clean = s => String(s ?? '').replace(/[<>&"]/g, '');
const r1 = n => +(+n).toFixed(1);
// the conditions a table reaches for most, in the order they're printed (the Seep's own two last)
export const RING_KINDS = ['prone', 'grappled', 'restrained', 'frightened', 'charmed', 'poisoned', 'blinded', 'deafened', 'invisible', 'stunned', 'paralyzed', 'incapacitated', 'unconscious', 'petrified', 'raging', 'concentration', 'exhaustion', 'seeded', 'no healing'];
const colOf = n => n === 'concentration' ? '#7aa8e8' : CONDITIONS[n]?.color || '#888888';

// a seal's inside, moved into a box (its own svg is 100 × 100)
function sealAt(name, cx, cy, d){
  const s = condSeal(name, { size:100, title:false }), body = s.slice(s.indexOf('>') + 1, s.lastIndexOf('</svg>'));
  return `<g transform="translate(${r1(cx - d / 2)} ${r1(cy - d / 2)}) scale(${r1(d / 100)})">${body}</g>`;
}

let ringN = 0;
/* A ring for one condition: 34 mm across with a 26 mm hole (a one-inch base fits through), a flag on top with the
   seal, the name round the bottom. Cut on the solid outline and the dashed hole. */
export function conditionRing(name){
  const n = String(name || ''); if (!SEAL_KINDS.includes(n)) return '';
  const col = colOf(n), R = 170, r = 128, F = 78, fy = -R - F + 24, id = `ctr${(ringN = (ringN + 1) % 1e6)}`;
  const W = 2 * R + 20, top = fy - F - 10, H = R + 10 - top;
  const label = n.toUpperCase(), fs = Math.min(30, 560 / Math.max(6, label.length));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-W / 2} ${top} ${W} ${H}" width="${r1(W / 10)}mm" height="${r1(H / 10)}mm" class="ttk ring" role="img" aria-label="${clean(n)} ring">`
    + `<path d="M0 ${-R} A${R} ${R} 0 1 1 -0.1 ${-R} Z M0 ${-r} A${r} ${r} 0 1 0 0.1 ${-r} Z" fill="${col}" fill-rule="evenodd"/>`
    + `<circle r="${(R + r) / 2}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="${R - r - 14}"/>`
    + `<circle cy="${fy}" r="${F}" fill="${col}"/>${sealAt(n, 0, fy, F * 1.86)}`
    + `<path id="${id}" d="M${-(R + r) / 2} 0 A${(R + r) / 2} ${(R + r) / 2} 0 0 0 ${(R + r) / 2} 0" fill="none"/>`
    + `<text font-family="Georgia,serif" font-size="${r1(fs)}" font-weight="bold" fill="#fff8ea" letter-spacing="2" dominant-baseline="middle"><textPath href="#${id}" startOffset="50%" text-anchor="middle">${clean(label)}</textPath></text>`
    + `<path d="M0 ${-R} A${R} ${R} 0 1 1 -0.1 ${-R}" fill="none" stroke="#000" stroke-width="3"/><circle cy="${fy}" r="${F}" fill="none" stroke="#000" stroke-width="3"/>`
    + `<circle r="${r}" fill="#fff" stroke="#000" stroke-width="3" stroke-dasharray="14 10"/><text y="8" font-family="Georgia,serif" font-size="22" fill="#9a8a78" text-anchor="middle">cut out</text></svg>`;
}

/* An initiative tent: 80 mm wide, two 32 mm faces folded at the middle so it stands as an A. The players' side (front):
   the face, the name, a box for the roll. The DM's side (printed upside down above it): the name again, and the
   armour and hit points written in if the token has them, or boxes to write them on. */
export function initiativeTent(t){
  const s = standeeOf(t); if (!s) return '';
  const W = 800, F = 320, H = F * 2, name = clean(s.name), pic = F - 60, px = 30;
  const fs = Math.min(46, Math.max(24, (W - pic - 220) / Math.max(1, name.length) * 1.9));
  const ac = Number.isFinite(+t.ac) && t.ac !== '' && t.ac != null ? String(+t.ac) : '', hp = Number.isFinite(+t.maxHp) && t.maxHp ? String(+t.maxHp) : '';
  const box = (x, y, w, h, lab, val) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff8ea" stroke="#3a2a1e" stroke-width="4"/><text x="${x + w / 2}" y="${y + 26}" font-family="Georgia,serif" font-size="20" fill="#6a5a4a" text-anchor="middle">${lab}</text>${val ? `<text x="${x + w / 2}" y="${y + h - 22}" font-family="Georgia,serif" font-size="54" fill="#1a1410" text-anchor="middle">${clean(val)}</text>` : ''}`;
  const face = (y, dm) => `<rect y="${y}" width="${W}" height="${F}" fill="${dm ? '#2a1f18' : '#3a2a1e'}"/>`
    + `<rect x="${px - 6}" y="${y + 24}" width="${pic + 12}" height="${pic + 12}" rx="14" fill="#c9a46a"/>`
    + placeArt(s.art, px, y + 30, pic, pic, s.viewBox, s.fit)
    + `<text x="${px + pic + 30}" y="${y + 86}" font-family="Georgia,serif" font-size="${r1(fs)}" fill="#f1e3c0">${name}</text>`
    + (dm ? `<text x="${px + pic + 30}" y="${y + 120}" font-family="Georgia,serif" font-size="20" fill="#a8977f">the DM's side</text>`
          + box(px + pic + 30, y + 150, 140, 140, 'AC', ac) + box(px + pic + 190, y + 150, 140, 140, 'HP', hp) + box(W - 170, y + 150, 140, 140, 'Init', '')
          : box(W - 210, y + 110, 180, 180, 'Initiative', '') + `<path d="M${px + pic + 30} ${y + 120} H${W - 240}" stroke="#c9a46a" stroke-width="4"/>`
            + `<circle cx="${px + pic + 50}" cy="${y + 196}" r="20" fill="none" stroke="#c9a46a" stroke-width="4"/><text x="${px + pic + 82}" y="${y + 204}" font-family="Georgia,serif" font-size="24" fill="#cdb894">reaction</text>`
            + `<circle cx="${px + pic + 50}" cy="${y + 256}" r="20" fill="none" stroke="#c9a46a" stroke-width="4"/><text x="${px + pic + 82}" y="${y + 264}" font-family="Georgia,serif" font-size="24" fill="#cdb894">turn done</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="80mm" height="${H / 10}mm" class="ttk tent" role="img" aria-label="${name} initiative tent">`
    + `<g transform="rotate(180 ${W / 2} ${F / 2})">${face(0, true)}</g>${face(F, false)}`
    + `<line x1="0" y1="${F}" x2="${W}" y2="${F}" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-dasharray="14 10"/>`
    + `<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" fill="none" stroke="#000" stroke-width="3"/></svg>`;
}

export const TOKENS_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{font:14px/1.4 Georgia,serif;color:#1a1410;margin:12mm}
  h1{font-size:18px;margin:0 0 4px} h2{font-size:15px;margin:8mm 0 2px} p{margin:0 0 5mm;color:#6a5a4a}
  .sheet{display:flex;flex-wrap:wrap;gap:3mm;align-items:flex-start}
  .ttk{break-inside:avoid;page-break-inside:avoid}
  .tents{page-break-before:always}
  @media print{ body{margin:8mm} }`;

/* The page: condition rings (copies of each), then a tent for everyone given. */
export function tableTokensPage(tokens, { copies = 2, kinds = RING_KINDS, title = 'Table tokens' } = {}){
  const n = Math.max(1, Math.min(6, Math.round(+copies) || 1));
  const rings = kinds.filter(k => SEAL_KINDS.includes(k)).flatMap(k => Array(n).fill(k)).map(conditionRing).join('');
  const tents = (tokens || []).map(initiativeTent).filter(Boolean);
  return `<h1>${clean(title)}</h1><h2>Condition rings</h2><p>Cut round the outline and cut out the dashed middle. Drop a ring over a mini's base while the condition lasts; the flag shows which from across the table. ${n} of each.</p><div class="sheet">${rings}</div>`
    + (tents.length ? `<div class="tents"><h2>Initiative tents</h2><p>Cut out, fold on the dashed line and stand each one on the table edge, the face toward the players. Write the roll in the box; the side facing you has the armour and hit points.</p><div class="sheet">${tents.join('')}</div></div>` : '');
}
