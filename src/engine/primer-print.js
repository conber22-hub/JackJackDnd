// 🖨 A player's primer to the valley, to hand each player at Session 0: one landscape Letter sheet printed on both
// sides and folded in three. The outside: the cover (Castle Ravenloft under the moon, "What the living know"), a back
// panel with lines for the player's name, their hero and why they came, and an inside flap of things the valley's
// folk say. The inside: the Count's Gaze as the players see it climb (the eye at each step, gaze-eye.js), the Bloom
// and how salt and care beat it, and the habits that keep a party alive (data/primer.js). Pure: strings only.
import { PRIMER_TITLE, PRIMER_SUB, PRIMER_GAZE, PRIMER_GAZE_NOTE, PRIMER_BLOOM, PRIMER_ALIVE, PRIMER_SAYINGS } from '../data/primer.js';
import { gazeBadgeSVG } from './gaze-eye.js';
import { coverSVG } from './poster.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const lines = list => `<ul class="ln">${list.map(([k, v]) => `<li><b>${esc(k)}</b> ${esc(v)}</li>`).join('')}</ul>`;

function coverPanel(campaign){
  const W = 878, H = 2000, cover = coverSVG({ w:1600, h:900 });
  return `<div class="pn cv"><svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(PRIMER_TITLE)}">`
    + placeArt(cover, 0, 0, W, H, null, 'slice')
    + `<rect x="60" y="1380" width="${W - 120}" height="430" rx="24" fill="#0b0706" fill-opacity=".8" stroke="#c9a46a" stroke-width="5"/>`
    + `<text x="${W / 2}" y="1520" font-family="Georgia,serif" font-size="74" fill="#f1e3c0" text-anchor="middle">What the living</text>`
    + `<text x="${W / 2}" y="1610" font-family="Georgia,serif" font-size="74" fill="#f1e3c0" text-anchor="middle">know</text>`
    + `<text x="${W / 2}" y="1700" font-family="Georgia,serif" font-size="34" fill="#cdb894" text-anchor="middle" font-style="italic">${esc(PRIMER_SUB)}</text>`
    + `<text x="${W / 2}" y="1770" font-family="Georgia,serif" font-size="28" fill="#a08c6c" text-anchor="middle" letter-spacing="3">${esc(String(campaign || '').toUpperCase().slice(0, 40))}</text>`
    + `</svg></div>`;
}
function backPanel(){
  const field = label => `<div class="fd"><small>${label}</small><i></i></div>`;
  return `<div class="pn bk"><h2>This belongs to</h2>${field('Your name')}${field('Your hero')}${field('Who they would go back for')}${field('Why they came through the mist')}`
    + `<h2>The party</h2>${Array.from({ length:5 }, () => '<div class="fd"><i></i></div>').join('')}`
    + `<p class="ft">Fold so the castle is on the front. Keep it with your sheet.</p></div>`;
}
function flapPanel(){
  return `<div class="pn fl"><h2>What the folk say</h2><ul class="sy">${PRIMER_SAYINGS.map(s => `<li>${esc(s)}</li>`).join('')}</ul><p class="ft">None of them will tell you why.</p></div>`;
}
function gazePanel(){
  const rows = PRIMER_GAZE.map(([a, b, t]) => `<li><span class="ey">${gazeBadgeSVG(a, { h:26 })}${b > a ? gazeBadgeSVG(b, { h:26 }) : ''}</span><div><b>${a === b ? a : `${a} to ${b}`}</b> ${esc(t)}</div></li>`).join('');
  return `<div class="pn"><h2>The Count's Gaze</h2><p class="nt">The eye on the TV is how closely he is watching, from 1 to 10.</p><ul class="gz">${rows}</ul><p class="nt">${esc(PRIMER_GAZE_NOTE)}</p></div>`;
}

export const PRIMER_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter landscape;margin:8mm}
  body{margin:0;background:#fff;font:13px/1.45 Georgia,serif;color:#1a1410}
  .sd{width:263.4mm;height:200mm;margin:0 auto;display:flex;page-break-after:always;break-after:page;overflow:hidden;background:#fbf5e8;border:1.5px solid #3a2a1e}
  .sd:last-child{page-break-after:auto;break-after:auto}
  .pn{width:33.333%;flex:none;height:100%;padding:5mm 5.5mm;border-right:1px dashed #b08a52;overflow:hidden;display:flex;flex-direction:column} .pn:last-child{border-right:0}
  .cv{padding:0} .cv svg{display:block;width:100%;height:100%}
  h2{font-size:14px;text-transform:uppercase;letter-spacing:.12em;margin:0 0 2mm;border-bottom:1px solid #b08a52;color:#3a2a1e}
  .pn h2:not(:first-child){margin-top:4mm}
  ul{list-style:none;margin:0;padding:0}
  .ln li{margin:0 0 4.2mm} .ln b{display:block;color:#7a1010}
  .gz li{display:flex;gap:3mm;align-items:flex-start;margin:0 0 6mm} .ey{display:flex;flex-direction:column;gap:1mm;flex:none}
  .nt{margin:0 0 2.5mm;color:#6a5a4a;font-style:italic}
  .sy li{font-size:16px;font-style:italic;margin:0 0 7mm;padding-left:4mm;border-left:2px solid #b08a52}
  .fd{margin:0 0 6mm} .fd small{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#6a5a4a} .fd i{display:block;border-bottom:1px solid #3a2a1e;height:8mm}
  .ft{margin-top:auto;color:#6a5a4a;font-style:italic;font-size:11px}
  @media screen{body{background:#5a4a3a;padding:8mm} .sd{margin-bottom:8mm;box-shadow:0 6px 30px rgba(0,0,0,.5)}}`;

// Both sides: the outside (flap, back, cover) then the inside (Gaze, Bloom, staying alive). Print on both sides,
// flipping on the short edge, and fold in three with the cover on top.
export function primerPage({ campaign = '' } = {}){
  const outside = `<section class="sd">${flapPanel()}${backPanel()}${coverPanel(campaign)}</section>`;
  const inside = `<section class="sd">${gazePanel()}<div class="pn"><h2>The Bloom</h2>${lines(PRIMER_BLOOM)}</div><div class="pn"><h2>Staying alive</h2>${lines(PRIMER_ALIVE)}</div></section>`;
  return outside + inside;
}
