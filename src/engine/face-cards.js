// 🖨 Face cards to print for the real table: the people of the valley on quarter-Letter cards, four to a page.
// The players' card: the painted portrait (portrait.js) filling the top, their name and title on a brass plate, the
// line on how they look, and ruled lines for what the party has learned of them, to hand across when the DM
// introduces them. The DM's card: a smaller portrait with what they want, what they fear, the lever that moves them,
// how they talk, and what happens if they die (data/campaign.js CAST). Pure: strings only.
import { portraitSVG, faceRecipe } from './portrait.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const nameOf = c => faceRecipe(c.id)?.name || c.name || 'Someone';
const titleOf = c => faceRecipe(c.id)?.title || '';

// The card the players keep: who this is, and room to write what they learn.
export function playerFaceCard(c){
  if (!c || !c.id) return '';
  const pic = portraitSVG(c.id, { w:400, plate:false });
  return `<article class="fc pl"><svg class="pt" viewBox="0 0 300 270" width="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(nameOf(c))}">${placeArt(pic, 0, 0, 300, 270)}</svg>`
    + `<div class="plate"><h2>${esc(nameOf(c))}</h2>${titleOf(c) ? `<p>${esc(titleOf(c))}</p>` : ''}</div>`
    + `${c.look ? `<p class="lk">${esc(c.look)}</p>` : ''}<div class="notes"><small>What we know of them</small>${'<i></i>'.repeat(5)}</div></article>`;
}

// The card the DM keeps behind the screen.
export function dmFaceCard(c){
  if (!c || !c.id) return '';
  const pic = portraitSVG(c.id, { w:240, plate:false });
  const rows = [['Wants', c.want], ['Fears', c.fear], ['Lever', c.lever], ['Voice', c.line], ['If they die', c.die]].filter(([, v]) => v)
    .map(([k, v]) => `<li><b>${k}</b> ${esc(v)}</li>`).join('');
  return `<article class="fc dm"><header><svg class="th" viewBox="0 0 120 140" width="1.35in" height="1.57in" role="img" aria-label="${esc(nameOf(c))}">${placeArt(pic, 0, 0, 120, 140)}</svg>`
    + `<div><h2>${esc(nameOf(c))}</h2>${titleOf(c) ? `<p class="ti">${esc(titleOf(c))}</p>` : ''}${c.look ? `<p class="lk">${esc(c.look)}</p>` : ''}</div></header><ul>${rows}</ul><footer>For the DM's eyes</footer></article>`;
}

export const FACECARD_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{font:10px/1.35 Georgia,serif;color:#1a1410;margin:0}
  .intro{margin:8mm 10mm 4mm;font-size:12px;color:#5a4a3a} .intro h1{font-size:17px;margin:0 0 2px;color:#1a1410}
  .grid{display:grid;grid-template-columns:4.25in 4.25in;grid-auto-rows:5.5in;width:8.5in}
  .fc{width:4.25in;height:5.5in;padding:.16in .2in;border:1px dashed #b8a890;overflow:hidden;background:#fbf5e8;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column;gap:5px}
  .pt{display:block;height:3in;border:2px solid #3a2a1e;border-radius:4px 4px 0 0;flex:none}
  .plate{margin-top:-5px;background:linear-gradient(#d8b868,#a8843c 60%,#8a6a2a);border:1.5px solid #4a3418;border-radius:0 0 4px 4px;text-align:center;padding:3px 6px;color:#1a1008}
  .plate h2{margin:0;font-size:16px;letter-spacing:.5px} .plate p{margin:0;font-style:italic;font-size:10px}
  .lk{margin:2px 0 0;font-style:italic;color:#4a3a2a;font-size:11px;text-align:center}
  .notes{margin-top:auto;display:flex;flex-direction:column;gap:17px} .notes small{font-size:8px;text-transform:uppercase;letter-spacing:.5px;color:#6a5a4a}
  .notes i{display:block;border-bottom:1px solid #b8a890;height:1px}
  .dm header{display:flex;gap:8px;align-items:flex-start;border-bottom:2px solid #7a1010;padding-bottom:5px}
  .th{flex:none;border:1.5px solid #3a2a1e;border-radius:3px} .dm h2{margin:0;font-size:17px} .ti{margin:0;font-style:italic;color:#6a5a4a} .dm .lk{text-align:left;font-size:11px}
  .dm ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px;font-size:12.5px;line-height:1.38} .dm li b{display:block;font-size:8.5px;text-transform:uppercase;letter-spacing:.5px;color:#7a1010}
  .dm footer{margin-top:auto;font-size:8px;text-transform:uppercase;letter-spacing:.6px;color:#7a1010;text-align:center}
  @page{size:letter;margin:0} @media print{.intro{display:none}}`;

export function faceCardsPage(cards, { title = 'Faces of Barovia' } = {}){
  if (!cards || !cards.length) return '';
  return `<div class="intro"><h1>${esc(title)}</h1>Cut along the dashed lines.</div><div class="grid">${cards.join('')}</div>`;
}
