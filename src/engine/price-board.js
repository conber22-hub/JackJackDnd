// 🖨 What things cost in the valley, as a handout for the players: one Letter page with a painted board for each of
// the valley's sellers (the smith, the peddler, the priest), each with its seller's face, its goods laid out on a
// candle-lit table (find-art.js) and a price list pinned under them, then the odd things a peddler sometimes has.
// Goods are the sellers' stock in data/trade.js; prices are the SRD 5.2.1 costs the app holds (engine/inventory.js),
// raised by the Count's Gaze the same way the trade window raises them (engine/trade.js stockFor: ten in a hundred
// for each step past 2). Pure: strings only.
import { itemInfo } from './inventory.js';
import { findSVG, itemFind } from './find-art.js';
import { folkBadgeSVG } from './folk-face.js';
import { SELLER_STOCK, ODD_STOCK } from '../data/trade.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// The Gaze raises prices as the trade window does
export const gazeMarkup = (gaze = 0) => 1 + Math.max(0, (Number(gaze) || 0) - 2) * .1;

// A price in coins as the table says it: "2 gp", "5 sp", "1 gp 6 sp", "1 cp"
export function coinWords(gp = 0){
  let c = Math.max(0, Math.round((Number(gp) || 0) * 100));
  if (!c) return 'free';
  const g = Math.floor(c / 100), s = Math.floor((c % 100) / 10), p = c % 10;
  return [g && `${g} gp`, s && `${s} sp`, p && `${p} cp`].filter(Boolean).join(' ');
}

// One row: the thing, a few words on it from the catalogue, its price at this Gaze
export function priceRow(name, gaze = 0){
  const i = itemInfo(name); if (!i || !Number.isFinite(i.cost)) return null;
  const what = i.kind === 'weapon' ? [i.d && i.ty ? `${i.d} ${i.ty}` : '', i.properties || ''].filter(Boolean).join(', ')
    : i.kind === 'armor' || i.kind === 'shield' ? (i.acText ? `AC ${i.acText}` : '') : '';
  return { n:i.n, what, gp:Math.round(i.cost * gazeMarkup(gaze) * 100) / 100, price:coinWords(i.cost * gazeMarkup(gaze)) };
}

export const SELLERS = [
  { role:'smith', title:'The smith', line:'Iron for the road. Bring back what you break.' },
  { role:'peddler', title:'The peddler', line:'Everything a traveller forgets, and a little more.' },
  { role:'priest', title:'The priest', line:'Asked as a gift to the shrine, never as a price.' },
];

// What each of the sellers' goods looks like on the table; a thing find-art has no drawing for is left off the table
// (it is still on the list)
const LOOKS = { Handaxe:'axe', Torch:'candle', Tinderbox:'tools', Bedroll:'cloth', Oil:'bottle', Rations:'sack', Sack:'sack', Bell:null, 'Magnifying Glass':'orb' };
export function wareOf(name){
  if (name in LOOKS) return LOOKS[name] ? { k:LOOKS[name] } : null;
  const f = itemFind({ n:name });
  return f.k === 'gem' ? null : f;
}

// One seller's board: face, wares on the table, the list
export function sellerBoard(s, gaze = 0){
  const rows = (SELLER_STOCK[s.role] || []).map(n => priceRow(n, gaze)).filter(Boolean);
  const things = rows.map(r => wareOf(r.n)).filter(Boolean).filter((f, i, a) => a.findIndex(x => x.k === f.k) === i).slice(0, 5);
  return `<div class="board"><div class="bh"><span class="face">${folkBadgeSVG({ role:s.role, name:s.title, id:s.role })}</span><div><h2>${esc(s.title)}</h2><i>${esc(s.line)}</i></div></div>
    <div class="ware">${findSVG(things, { w:640, seed:'board-' + s.role })}</div>
    <ul>${rows.map(r => `<li><span class="n">${esc(r.n)}${r.what ? `<small>${esc(r.what)}</small>` : ''}</span><span class="dots"></span><b>${esc(r.price)}</b></li>`).join('')}</ul></div>`;
}

export const PRICE_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:11px/1.3 Georgia,serif;color:#1a1410}
  .intro{font:13px/1.4 Georgia,serif;padding:10px 14px;background:#f2ead8;border-bottom:1px solid #c8b898}
  @media print{.intro{display:none}}
  .pg{width:8.5in;height:11in;padding:.45in .4in;background:#2a1c12;overflow:hidden}
  .top{text-align:center;color:#f0dcb0;margin-bottom:14px} .top h1{margin:0;font-size:30px;letter-spacing:1px} .top p{margin:2px 0 0;color:#c8b088;font-size:11px}
  .boards{display:flex;flex-wrap:wrap;gap:.2in .16in}
  .board{width:3.75in;background:#f4ead0;border:5px solid #5a3a20;border-radius:3px;padding:8px 10px;box-shadow:inset 0 0 18px rgba(90,58,32,.35)}
  .bh{display:flex;align-items:center;gap:8px} .bh h2{margin:0;font-size:19px;color:#3a0a0a} .bh i{color:#6a5a4a;font-size:10px}
  .face svg{width:.55in;height:.55in;border-radius:50%;border:2px solid #8a6a2a;display:block}
  .ware{margin:5px 0;border:1px solid #8a6a40} .ware svg{width:100%;height:auto;display:block}
  ul{list-style:none;margin:0;padding:0} li{display:flex;align-items:baseline;gap:4px;padding:4px 0;border-bottom:.5px dashed #c8b898}
  li .n{font-size:13.5px} li small{display:block;font-size:9px;color:#7a6a58} li .dots{flex:1} li b{font-size:13.5px;color:#5a1010;white-space:nowrap}
  .odd{width:3.75in;background:#e8dcc0;border:5px solid #5a3a20;padding:8px 10px}
  .odd h2{margin:0 0 4px;font-size:17px;color:#3a0a0a} .odd p{margin:6px 0 0;font-size:10.5px;color:#6a5a4a;font-style:italic}
  .ft{margin-top:14px;color:#c8b088;font-size:12px;text-align:center;font-style:italic}
  @page{size:letter;margin:0}`;

// The page: the three boards and the odd things, priced at this Gaze
export function priceBoardPage({ gaze = 0 } = {}){
  const g = Math.max(0, Math.round(Number(gaze) || 0)), up = Math.round((gazeMarkup(g) - 1) * 100);
  const odd = ODD_STOCK.map(n => priceRow(n, g)).filter(Boolean);
  return `<div class="intro">One page for the players: what the valley's sellers ask, priced at the Count's Gaze as it stands (${g}).</div>
  <div class="pg"><div class="top"><h1>What things cost in the valley</h1><p>${up ? `The Count's Gaze is at ${g}: every price here is up ${up} in a hundred, and climbing.` : 'Prices as they stand while the Count looks elsewhere.'}</p></div>
  <div class="boards">${SELLERS.map(s => sellerBoard(s, g)).join('')}
    <div class="odd"><h2>Sometimes in the peddler's pack</h2><div class="ware">${findSVG(odd.map(r => wareOf(r.n)).filter(Boolean), { w:640, seed:'board-odd' })}</div><ul>${odd.map(r => `<li><span class="n">${esc(r.n)}</span><span class="dots"></span><b>${esc(r.price)}</b></li>`).join('')}</ul>
    <p>A village seller keeps only a few of these on a given day. In a town there is more on the shelf, and more of each.</p></div></div>
  <div class="ft">A kind word may take something off the price. A careless one may add to it.</div></div>`;
}
