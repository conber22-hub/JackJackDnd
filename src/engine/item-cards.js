// 🖨 Treasure cards to print for the real table: a quarter-Letter card for each magic thing, four to a page, for the
// DM to hand across the table when it's found. A magic item: painted on the candle-lit table and glowing the colour
// of its rarity (find-art.js), its name, kind and rarity on a ribbon of that colour, a line to write who it's attuned
// to when it asks for that, bubbles for its charges, and what it does in the SRD 5.2.1 words the app holds. The six
// arms against the Undertow (data/campaign.js CAMPAIGN.arms): each on velvet between two candles (relic-art.js),
// with what it does. Pure: strings only.
import { findSVG, itemFind, RARITY_GLOW } from './find-art.js';
import { relicCardSVG, RELIC_GLOW } from './relic-art.js';
import { itemInfo, migrateSheet } from './inventory.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const MAX_TEXT = 2600;
const rarKey = r => String(r || '').toLowerCase().replace(/\s*\(.*$/, '').trim();

// the item's words: escaped, **bold** and _italic_ kept, blank lines as paragraphs
export function itemTextHTML(text){
  let t = String(text ?? '').trim();
  if (t.length > MAX_TEXT) t = t.slice(0, t.lastIndexOf(' ', MAX_TEXT)) + ' …';
  return t.split(/\n\s*\n|\n(?=\*\*|_)/).map(p => `<p>${esc(p.replace(/\s*\n\s*/g, ' ')).replace(/\*\*([^*]{1,80})\*\*/g, '<b>$1</b>').replace(/_([^_]{1,80})_/g, '<i>$1</i>')}</p>`).join('');
}
// how many charges it holds, from its words ("has 7 charges", "3 charges"), or 0
export function chargesOf(text){
  const m = /\b(?:has|holds|with)\s+(\d{1,2})\s+charges\b/i.exec(String(text || '')) || /\b(\d{1,2})\s+charges\b/i.exec(String(text || ''));
  return m ? Math.min(20, +m[1]) : 0;
}

const shell = (body, cls = '') => `<article class="ic${cls}">${body}</article>`;
const art = svg => `<svg class="pl" viewBox="0 0 360 160" width="100%" preserveAspectRatio="xMidYMid slice">${placeArt(svg, 0, 0, 360, 160)}</svg>`;

// One magic item as a card: item is a catalogue entry or a name the catalogue knows; owner (optional) at the foot.
export function itemCardHTML(item, { owner } = {}){
  const it = typeof item === 'string' ? itemInfo(item) : item;
  if (!it || !(it.n || it.name)) return '';
  const name = it.n || it.name, rar = rarKey(it.rarity), glow = RARITY_GLOW[rar] || '#d8c8a0';
  const pic = findSVG([itemFind({ ...it, n:name })], { w:640, seed:name });
  const len = String(it.text || '').length;
  const size = len > 1500 ? ' xs' : len > 850 ? ' sm' : len < 380 ? ' lg' : '';
  const attune = it.attune && /requires attunement/i.test(it.attune);
  const charges = chargesOf(it.text);
  const kind = [it.type, it.rarity].filter(Boolean).map(esc).join(' · ');
  return shell(`<header style="--g:${glow}"><h2>${esc(name)}</h2><p>${kind || 'A find'}</p></header>${pic ? art(pic) : ''}`
    + ((attune || charges) ? `<div class="mk">${attune ? `<span>Attuned to <em></em></span>${it.attune.length > 22 ? `<small>${esc(it.attune.replace(/^requires attunement\s*/i, ''))}</small>` : ''}` : ''}${charges ? `<span>Charges <b>${'<i></i>'.repeat(charges)}</b></span>` : ''}</div>` : '')
    + `<div class="tx">${itemTextHTML(it.text || it.desc || '')}</div>${owner ? `<footer>Carried by <b>${esc(owner)}</b></footer>` : ''}`, size);
}

// One of the six arms against the Undertow as a card.
export function relicCardHTML(arm){
  if (!arm || !arm.id) return '';
  const pic = relicCardSVG(arm.id, { w:640, name:arm.name });
  return shell(`<header style="--g:${RELIC_GLOW[arm.id] || '#e8c878'}"><h2>${esc(arm.name)}</h2><p>An arm against the Undertow${arm.where != null ? ` · found in session ${esc(arm.where)}` : ''}</p></header>${art(pic)}`
    + `<div class="tx"><p>${esc(arm.does || '')}</p></div><footer>Six were made against it. Keep this card until the Count's price is paid.</footer>`, ' lg relic');
}

// Every magic thing the heroes carry, by hero: [{ html, owner }]
export function carriedMagic(sheets){
  const out = [];
  for (const s0 of sheets || []){
    if (!s0) continue;
    const s = migrateSheet(s0), seen = new Set();
    for (const i of s.inv || []){
      const info = itemInfo(i); if (!info) continue;
      const magic = info.magic || info.rarity || (i.custom && info.text);
      if (!magic || seen.has(info.n)) continue;
      seen.add(info.n);
      out.push(itemCardHTML(info, { owner:s.name || 'Hero' }));
    }
  }
  return out.filter(Boolean);
}

export const ITEMCARD_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{font:9.5px/1.32 Georgia,serif;color:#1a1410;margin:0}
  .intro{margin:8mm 10mm 4mm;font-size:12px;color:#5a4a3a} .intro h1{font-size:17px;margin:0 0 2px;color:#1a1410}
  .grid{display:grid;grid-template-columns:4.25in 4.25in;grid-auto-rows:5.5in;width:8.5in}
  .ic{width:4.25in;height:5.5in;padding:.14in .18in;border:1px dashed #b8a890;overflow:hidden;background:#fbf5e8;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column;gap:4px}
  .ic header{border-left:6px solid var(--g);background:linear-gradient(90deg,#1a1216,#2a1e24);color:#f4ead6;border-radius:3px;padding:4px 8px}
  .ic h2{font-size:15px;margin:0;line-height:1.12;color:#fff} .ic header p{margin:1px 0 0;font-style:italic;color:var(--g);font-size:9.5px}
  .pl{display:block;border:1.5px solid #3a2a1e;border-radius:3px;height:1.55in;flex:none}
  .mk{display:flex;flex-wrap:wrap;gap:3px 12px;align-items:center;border-bottom:1px solid #d8c8a8;padding-bottom:3px}
  .mk span{display:flex;align-items:center;gap:4px;white-space:nowrap} .mk em{display:inline-block;width:1.3in;border-bottom:1px solid #3a2a1e;height:10px}
  .mk b{display:inline-flex;gap:2px} .mk i{width:8px;height:8px;border:1.2px solid #3a2a1e;border-radius:50%;background:#fff;display:inline-block} .mk small{color:#6a5a4a;width:100%}
  .tx{flex:1;overflow:hidden} .tx p{margin:0 0 3px}
  .lg .tx{font-size:12px;line-height:1.42} .sm .tx{font-size:8.3px;line-height:1.25} .xs .tx{font-size:7.2px;line-height:1.2}
  .relic .tx{font-size:12.5px;font-style:italic;padding:4px 2px}
  .ic footer{border-top:1.5px solid #3a2a1e;padding-top:2px;font-size:9px;color:#5a4a3a}
  @page{size:letter;margin:0} @media print{.intro{display:none}}`;

export function itemCardsPage(cards, { title = 'Treasure cards' } = {}){
  if (!cards || !cards.length) return '';
  return `<div class="intro"><h1>${esc(title)}</h1>Cut along the dashed lines. Hand a card across the table when its treasure is found; whoever carries it keeps the card.</div><div class="grid">${cards.join('')}</div>`;
}
