// 🖨 The road as a deck of cards, for a real table: every road event in the valley (data/barovia-map.js ROAD_EVENTS)
// printed as a playing card, nine to a Letter page with cut lines. The front has the event's picture (what the road
// shows, road-event-art.js, or the creature that comes, creature-art.js), its name and words, what it brings and how
// many, when it can turn up (the Count's Gaze, the Undertow's clock, the Bloom) and how common it is as a row of
// pips. A page of backs, the road running into the mist under the castle, prints on the other side. Shuffle the ones
// the Gaze allows and turn one over when the party takes to the road. Pure: strings only.
import { roadEventSVG, ROAD_EVENT_ART } from './road-event-art.js';
import { creatureSVG } from './creature-art.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const PER = 9;

// When an event can come up, in plain words
export function roadWhen(e){
  const w = [];
  if (e.gaze) w.push(`Gaze ${e.gaze} or more`);
  if (e.undertow) w.push(`Undertow clock ${e.undertow} or more`);
  if (e.bloom) w.push('once the Bloom is loose');
  return w.length ? w.join(', ') : 'Any time';
}
// Who it brings, as "Barovian Wolf ×3", from the bestiary
export function roadBrings(e, BEST = {}){
  return (e.enc || []).map(([id, n]) => `${BEST[id]?.name || id}${n > 1 ? ` ×${n}` : ''}`).join(', ');
}

function picture(e, BEST){
  const b = e.enc?.length ? BEST[e.enc[0][0]] : null;
  if (b){
    const art = creatureSVG({ ...b, cr:undefined }, { w:640, plate:false, lite:true });
    return `<svg class="pc" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(b.name)}"><rect width="320" height="140" fill="#141a26"/>${placeArt(art, 0, 0, 320, 140, '-120 40 880 385')}</svg>`;
  }
  if (ROAD_EVENT_ART.includes(e.label)){
    const art = roadEventSVG(e.label, { w:640 });
    return `<svg class="pc" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(e.label)}">${placeArt(art, 0, 0, 320, 140, '0 0 640 280')}</svg>`;
  }
  return `<svg class="pc" viewBox="0 0 320 140" role="img" aria-label="${esc(e.label)}"><rect width="320" height="140" fill="#17150f"/><path d="M110 140 L156 70 L164 70 L210 140 Z" fill="#2e281e"/><rect y="60" width="320" height="40" fill="#8a8a90" opacity=".25"/></svg>`;
}

export function roadCardHTML(e, BEST = {}){
  const text = String(e.text || ''), size = text.length > 170 ? ' sm' : text.length > 110 ? ' md' : '';
  const brings = roadBrings(e, BEST), w = Math.max(1, Math.min(6, e.w | 0 || 1));
  const pips = Array.from({ length:6 }, (_, i) => `<i class="${i < w ? 'on' : ''}"></i>`).join('');
  return `<div class="rc${size}">${picture(e, BEST)}<h3>${esc(e.label)}</h3><p class="tx">${esc(text)}</p>`
    + (brings ? `<p class="br"><b>Brings</b> ${esc(brings)}</p>` : '')
    + `<div class="ft"><span>${esc(roadWhen(e))}</span><span class="pp" title="How common">${pips}</span></div></div>`;
}

// The back: the road into the mist, the castle on its rock, the moon
export function roadBackSVG(){
  const trees = Array.from({ length:9 }, (_, i) => { const x = 8 + i * 30 + (i % 2) * 6, h = 30 + (i * 37 % 22); return x > 100 && x < 150 ? '' : `<path d="M${x} ${178 - h} L${x + 9} 178 L${x - 9} 178 Z" fill="#0e0c10"/>`; }).join('');
  return `<svg class="bk" viewBox="0 0 250 350" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The road"><defs><linearGradient id="rbs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140608"/><stop offset=".55" stop-color="#3a0e14"/><stop offset="1" stop-color="#16110d"/></linearGradient><linearGradient id="rbm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8c0c8" stop-opacity="0"/><stop offset=".5" stop-color="#c8c0c8" stop-opacity=".35"/><stop offset="1" stop-color="#c8c0c8" stop-opacity="0"/></linearGradient></defs>`
    + `<rect width="250" height="350" fill="url(#rbs)"/><circle cx="178" cy="70" r="26" fill="#d8c8b0" opacity=".85"/><circle cx="170" cy="64" r="4" fill="#b8a890" opacity=".6"/>`
    + `<path d="M60 150 L72 112 L84 120 L92 84 L100 96 L108 70 L116 98 L126 88 L134 120 L150 150 Z" fill="#0b0708"/><rect x="104" y="80" width="2.4" height="4" fill="#e8b860"/>`
    + `<path d="M0 160 L60 140 L130 156 L200 136 L250 150 L250 190 L0 190 Z" fill="#1a1418"/>${trees}`
    + `<rect y="178" width="250" height="172" fill="#16110d"/><path d="M50 350 L118 182 L132 182 L200 350 Z" fill="#2e261c"/><path d="M118 182 L132 182 L128 196 L122 196 Z" fill="#3a3024"/>`
    + `<rect y="150" width="250" height="80" fill="url(#rbm)"/>`
    + `<rect x="9" y="9" width="232" height="332" rx="10" fill="none" stroke="#b8904a" stroke-width="2"/><rect x="14" y="14" width="222" height="322" rx="7" fill="none" stroke="#b8904a" stroke-width=".8" opacity=".6"/>`
    + `<text x="125" y="286" text-anchor="middle" font-family="Georgia,serif" font-size="26" letter-spacing="6" fill="#e8d8b8">THE ROAD</text>`
    + `<text x="125" y="308" text-anchor="middle" font-family="Georgia,serif" font-size="10" font-style="italic" fill="#b8a080">what the mist lets through</text></svg>`;
}

export const ROAD_DECK_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:7mm}
  body{margin:0;background:#fff;font:9px/1.3 Georgia,serif;color:#1a1410}
  .pg{display:flex;flex-wrap:wrap;width:7.5in;margin:0 auto;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .rc,.bc{width:2.5in;height:3.5in;border:1px dashed #9a8a70;overflow:hidden}
  .rc{display:flex;flex-direction:column;padding:1.6mm;background:#fbf5e8}
  .pc{display:block;width:100%;height:1.55in;border:1px solid #3a2a1e;border-radius:1.4mm;flex:none}
  .rc h3{font-size:15px;margin:1.6mm 0 1mm;color:#5a1010;line-height:1.15}
  .tx{margin:0;font-size:12.4px;line-height:1.36} .md .tx{font-size:11.4px} .sm .tx{font-size:10.2px;line-height:1.3}
  .br{margin:1.8mm 0 0;font-size:10.4px} .br b{color:#7a1010;text-transform:uppercase;font-size:8.4px;letter-spacing:.06em;margin-right:.6mm}
  .ft{margin-top:auto;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #c8b48c;padding-top:1mm;font-size:8.6px;color:#6a5a4a;font-style:italic}
  .pp{display:flex;gap:.6mm;flex:none} .pp i{width:1.7mm;height:1.7mm;border-radius:50%;border:.6px solid #7a5a3a;display:block} .pp i.on{background:#7a1010;border-color:#7a1010}
  .bc{background:#16110d} .bk{display:block;width:100%;height:100%}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:7.5in;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm} .pg{margin-bottom:8mm;background:#fff}}`;

// Every event, nine to a page, then one page of backs. Print the backs once on the other side of each front page
// (all backs are the same, so any flip works).
export function roadDeckPage(events = [], BEST = {}){
  const cards = events.map(e => roadCardHTML(e, BEST)), pages = [];
  for (let i = 0; i < cards.length; i += PER) pages.push(`<section class="pg">${cards.slice(i, i + PER).join('')}</section>`);
  const back = roadBackSVG();
  pages.push(`<section class="pg">${Array.from({ length:PER }, () => `<div class="bc">${back}</div>`).join('')}</section>`);
  return `<p class="intro">${events.length} road cards, nine to a page, and a page of backs to print on the other side of each. Cut on the dashed lines. Shuffle the ones the Gaze allows and turn one over each time the party takes to the road. The pips say how common each one is.</p>${pages.join('')}`;
}
