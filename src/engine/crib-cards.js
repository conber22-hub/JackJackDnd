// 🖨 A crib card for each player, for the real table: a quarter of a Letter page, printed on both sides. The front is
// a turn in a fight (moving, the one action and what it can be, a bonus action, a reaction, what is free) and the few
// rules every player meets (death saves, concentration, cover, falling). The back is every condition with its painted
// seal (cond-seals.js), as the TV and the DM's list show them, and what it does, the Seep's two included. The words
// come from the DM's screen (data/dm-screen.js, written in this app's own words from SRD 5.2.1). Four identical cards
// to a page, so the backs line up whichever way the printer flips. Pure: strings only.
import { SCREEN_CONDITIONS, SCREEN_ACTIONS, SCREEN_RULES, SCREEN_COVER } from '../data/dm-screen.js';
import { condSeal } from './cond-seals.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const RULES = ['Death saves', 'Concentration', 'Opportunity attack'];

export function cribFront(){
  const acts = SCREEN_ACTIONS.map(([n, t]) => `<li><b>${esc(n)}</b> ${esc(t)}</li>`).join('');
  const rules = SCREEN_RULES.filter(([n]) => RULES.includes(n)).map(([n, t]) => `<p><b>${esc(n)}.</b> ${esc(t)}</p>`).join('');
  const cover = SCREEN_COVER.map(([n, t]) => `${esc(n)}: ${esc(t)}`).join('. ');
  return `<div class="cb fr"><h2>On your turn</h2>`
    + `<div class="tn"><span><b>Move</b> up to your speed, split around your action</span><span><b>One action</b> from the list</span><span><b>One bonus action</b> if something gives you one</span><span><b>One reaction</b> until your next turn</span></div>`
    + `<ul class="ac">${acts}</ul>`
    + `<p class="fr1"><b>Free:</b> talk a little, and handle one object as you move or act (draw a blade, open a door).</p>`
    + `<div class="ru">${rules}<p><b>Cover.</b> ${cover}.</p></div></div>`;
}
export function cribBack(){
  const rows = SCREEN_CONDITIONS.map(([n, t]) => `<li>${condSeal(n, { size:18, title:false })}<div><b>${esc(cap(n))}</b> ${esc(t)}</div></li>`).join('');
  return `<div class="cb bk"><h2>Conditions</h2><ul class="cd">${rows}</ul></div>`;
}

export const CRIB_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:0}
  body{margin:0;background:#fff;font:9.3px/1.3 Georgia,serif;color:#1a1410}
  .pg{width:8.5in;height:11in;display:flex;flex-wrap:wrap;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .cb{width:4.25in;height:5.5in;padding:.18in .2in;border:1px dashed #9a8a70;background:#fbf5e8;overflow:hidden}
  h2{margin:0 0 1.4mm;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:#3a1010;text-align:center;border-bottom:1.5px solid #8a1414;padding-bottom:.8mm}
  ul{list-style:none;margin:0;padding:0}
  .tn{display:flex;flex-wrap:wrap;gap:1mm;margin:0 0 1.4mm} .tn span{width:49%;border:1px solid #c8b48c;border-radius:1.2mm;padding:.8mm 1.2mm;background:#fffaf0}
  .tn b{display:block;color:#7a1010;font-size:9.4px}
  .ac{column-count:2;column-gap:3mm} .ac li{margin:0 0 .8mm;break-inside:avoid} .ac b{color:#5a1010}
  .fr1{margin:1mm 0} .ru p{margin:.8mm 0} .ru b{color:#5a1010}
  .cd li{display:flex;gap:1.4mm;align-items:flex-start;margin:0 0 .75mm;font-size:8.3px;line-height:1.22} .cd svg{flex:none;margin-top:.2mm} .cd b{color:#3a1010}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:8in;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm} .pg{margin:0 auto 8mm;background:#fff}}`;

export function cribCardsPage(){
  const f = cribFront(), b = cribBack();
  return `<p class="intro">Four crib cards: print the first page, turn the sheet over and print the second on the back, then cut on the dashed lines. One for each player.</p>`
    + `<section class="pg">${f.repeat(4)}</section><section class="pg">${b.repeat(4)}</section>`;
}
