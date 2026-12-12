// 🖨 The fortune to print, so the reading can happen with real cards on the real table. The five painted cards
// (fortune-art.js) as fold-over cards: the face and the back (an eye in a moon) side by side, to cut out round the
// edge, fold on the dashed line and glue, so each card is stiff and plays face down. Then, for the DM, the reading
// slips: each card small beside what it said (data/campaign.js FORTUNE, the words the DM wrote down), to read aloud
// or hand over as each card turns. Pure: strings only.
import { fortuneCardSVG, FORTUNE_IDS } from './fortune-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// one card as a strip to fold: face on the left, back on the right, each 1.75 by 2.92 inches
export function foldCard(id){
  if (!FORTUNE_IDS.includes(id)) return '';
  return `<div class="fold"><div class="side">${fortuneCardSVG(id, { w:230, up:true })}</div><div class="side bk">${fortuneCardSVG(id, { w:230, up:false })}</div></div>`;
}

// the DM's slips: only the cards that have words; nothing is made up for a card left blank
export function readingSlips(fortune = {}, labels = []){
  const label = id => labels.find(l => l.id === id)?.label || id;
  return FORTUNE_IDS.filter(id => String(fortune?.[id] || '').trim()).map(id =>
    `<div class="slip"><div class="mini">${fortuneCardSVG(id, { w:70, up:true })}</div><div><small>${esc(label(id))}</small><p>${esc(String(fortune[id]).trim())}</p></div></div>`);
}

export const FORTUNE_PRINT_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:11px/1.4 Georgia,serif;color:#1a1410}
  .pg{width:8.5in;min-height:11in;padding:.4in;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  h1{font-size:18px;margin:0 0 2px} .hint{color:#6a5a4a;margin:0 0 10px}
  .deck{display:flex;flex-wrap:wrap;gap:.2in .3in}
  .fold{display:flex;border:1px solid #3a2a1e;break-inside:avoid;page-break-inside:avoid}
  .side{width:1.75in;height:2.92in;display:flex;align-items:center;justify-content:center;background:#120c10}
  .side svg{width:1.75in;height:2.92in} .bk{border-left:1.5px dashed #c8b898}
  .slip{display:flex;gap:12px;align-items:center;border:1px dashed #b8a890;padding:8px 10px;margin-bottom:10px;break-inside:avoid;page-break-inside:avoid;background:#fbf5e8}
  .mini svg{display:block} .slip small{font-size:9px;text-transform:uppercase;letter-spacing:.6px;color:#7a1010} .slip p{margin:2px 0 0;font-size:14px;font-style:italic}
  @page{size:letter;margin:0}`;

// The pages: the five fold-over cards, then the slips when there are words for any of them.
export function fortunePrintPage(fortune = {}, labels = [], { title = 'The fortune' } = {}){
  const cards = FORTUNE_IDS.map(foldCard).join('');
  const slips = readingSlips(fortune, labels);
  return `<section class="pg"><h1>${esc(title)}</h1><p class="hint">Cut round each card, fold on the dashed line so the eye is on the back, and glue. Shuffle face down; turn them one by one.</p><div class="deck">${cards}</div></section>`
    + (slips.length ? `<section class="pg"><h1>What the cards said</h1><p class="hint">For the reader. Cut the slips apart and hand each one over as its card turns, or read it aloud.</p>${slips.join('')}</section>` : '');
}
