// 🖨 A DM's screen to print and fold for the real table: two landscape Letter pages, glued back to back and folded in
// three. The DM's side: every condition with its painted seal and a line on what it does; Strahd's Gaze 1 to 10 with
// the eye at each level and what it turns on in a fight; DCs, cover, actions, death saves, concentration, light,
// falling and travel. The players' side: Castle Ravenloft under the moon across all three panels, and in the middle
// the Count's eye over a 1 to 10 track for a paper clip. Rules text from data/dm-screen.js. Pure: strings only.
import { SCREEN_CONDITIONS, SCREEN_DCS, SCREEN_COVER, SCREEN_ACTIONS, SCREEN_RULES } from '../data/dm-screen.js';
import { DREAD } from '../data/dread.js';
import { condSeal } from './cond-seals.js';
import { gazeSVG, gazeBadgeSVG } from './gaze-eye.js';
import { coverSVG } from './poster.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const pct = n => `${Math.round(n * 100)}%`;

// what a Gaze level turns on in a fight, in a few words (from data/dread.js)
export function gazeEffects(g){
  if (!g) return '';
  const out = [];
  if (g.regen) out.push(`his creatures heal ${g.regen} a turn`);
  if (g.hit) out.push(`+${g.hit} to their hits`);
  if (g.shift) out.push(`walls may shift (${pct(g.shift)} a round)`);
  if (g.raise) out.push(`the fallen may rise (${pct(g.raise)})`);
  if (g.charm) out.push(`Wisdom save DC ${g.charm} or charmed, each round`);
  return out.length ? out.join(' · ') : 'nothing in a fight yet';
}

function dmSide(){
  const conds = SCREEN_CONDITIONS.map(([n, t]) => `<li>${condSeal(n, { size:18, title:false })}<div><b>${esc(n)}</b> ${esc(t)}</div></li>`).join('');
  const gaze = DREAD.slice(1).map((g, i) => `<li>${gazeBadgeSVG(i + 1, { h:15 })}<div><b>${i + 1} · ${esc(g.n)}</b> <span>${esc(gazeEffects(g))}</span></div></li>`).join('');
  const dcs = SCREEN_DCS.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v}</td></tr>`).join('');
  const cover = SCREEN_COVER.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('');
  const acts = SCREEN_ACTIONS.map(([k, v]) => `<li><b>${esc(k)}</b> ${esc(v)}</li>`).join('');
  const rules = SCREEN_RULES.map(([k, v]) => `<li><b>${esc(k)}</b> ${esc(v)}</li>`).join('');
  return `<section class="scr dm">`
    + `<div class="pn"><h2>Conditions</h2><ul class="cd">${conds}</ul></div>`
    + `<div class="pn"><h2>Strahd's Gaze</h2><p class="nt">Raise it when they draw his eye; lower it when they slip away. Each line is everything that level turns on in a fight.</p><ul class="gz">${gaze}</ul>`
    + `<h2>Difficulty</h2><table class="dc">${dcs}</table><h2>Cover</h2><table class="dc">${cover}</table></div>`
    + `<div class="pn"><h2>Actions</h2><ul class="ac">${acts}</ul><h2>At the table</h2><ul class="ac">${rules}</ul></div>`
    + `</section>`;
}

function playerSide(title){
  const W = 2634, H = 2000;   // the page in tenths of a millimetre (263.4 × 200)
  const cover = coverSVG({ w:W, h:H });
  const eye = gazeSVG(5, { w:640 }), eyeBody = eye.slice(eye.indexOf('>') + 1, eye.lastIndexOf('</svg>'));
  const px = W / 3 + 90, pw = W / 3 - 180, ey = 1340, eh = pw * 300 / 640;
  const pips = Array.from({ length:10 }, (_, i) => { const x = px + 30 + i * (pw - 60) / 9; return `<circle cx="${x.toFixed(1)}" cy="${(ey + eh + 120).toFixed(1)}" r="34" fill="#140c0a" stroke="#c9a46a" stroke-width="5"/><text x="${x.toFixed(1)}" y="${(ey + eh + 134).toFixed(1)}" font-family="Georgia,serif" font-size="40" fill="#f1e3c0" text-anchor="middle">${i + 1}</text>`; }).join('');
  return `<section class="scr pl"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="263.4mm" height="200mm" role="img" aria-label="${esc(title)}: the players' side">`
    + placeArt(cover, 0, 0, W, H, null, 'slice')
    + `<rect x="${px - 40}" y="${ey - 200}" width="${pw + 80}" height="${eh + 420}" rx="30" fill="#0b0706" fill-opacity=".82" stroke="#c9a46a" stroke-width="6"/>`
    + `<text x="${W / 2}" y="${ey - 90}" font-family="Georgia,serif" font-size="70" fill="#f1e3c0" text-anchor="middle" letter-spacing="5">STRAHD'S GAZE</text>`
    + `<g transform="translate(${px} ${ey}) scale(${(pw / 640).toFixed(4)})">${eyeBody}</g>`
    + pips
    + `<text x="${W / 2}" y="${ey + eh + 200}" font-family="Georgia,serif" font-size="34" fill="#cdb894" text-anchor="middle" font-style="italic">a paper clip marks how closely he is watching</text>`
    + `<text x="${W / 6}" y="${H - 90}" font-family="Georgia,serif" font-size="64" fill="#f1e3c0" text-anchor="middle" letter-spacing="4">${esc(title.split(/ [—-] /)[0].toUpperCase())}</text>`
    + `<text x="${W * 5 / 6}" y="${H - 90}" font-family="Georgia,serif" font-size="48" fill="#cdb894" text-anchor="middle" font-style="italic">${esc(title.split(/ [—-] /)[1] || 'the mists are closing')}</text>`
    + [W / 3, W * 2 / 3].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-dasharray="30 22"/>`).join('')
    + `</svg></section>`;
}

export const SCREEN_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter landscape;margin:8mm}
  body{margin:0;background:#fff;font:8.9px/1.3 Georgia,serif;color:#1a1410}
  .scr{width:263.4mm;height:200mm;margin:0 auto;page-break-after:always;break-after:page;overflow:hidden}
  .dm{display:grid;grid-template-columns:1fr 1fr 1fr;background:#fdf8ee;border:1.5px solid #3a2a1e}
  .pn{padding:3.5mm 4mm;border-right:1px dashed #b08a52;overflow:hidden} .pn:last-child{border-right:0}
  h2{font-size:11px;text-transform:uppercase;letter-spacing:.12em;margin:0 0 1.5mm;border-bottom:1px solid #b08a52;color:#3a2a1e}
  .pn h2:not(:first-child){margin-top:3mm}
  ul{list-style:none;margin:0;padding:0}
  .cd li,.gz li{display:flex;gap:1.6mm;align-items:flex-start;margin:0 0 1.2mm} .cd svg,.gz svg{flex:0 0 auto;margin-top:.3mm}
  .cd b{text-transform:capitalize} .gz span{color:#5a4a3a} .nt{margin:0 0 1.5mm;color:#6a5a4a;font-style:italic}
  table.dc{width:100%;border-collapse:collapse} .dc td{padding:.4mm 0;border-bottom:1px dotted #d8c8a8} .dc td:last-child{text-align:right}
  .ac li{margin:0 0 1mm}
  .pl svg{display:block}
  @media screen{body{background:#5a4a3a;padding:8mm} .scr{margin-bottom:8mm;box-shadow:0 6px 30px rgba(0,0,0,.5)}}`;

/* Both sides: the DM's first, then the players'. Glue back to back, fold on the dashed lines. */
export function dmScreenPage({ title = 'Curse of Strahd — Flood Edition' } = {}){
  return dmSide() + playerSide(String(title || 'Dread Delve'));
}
