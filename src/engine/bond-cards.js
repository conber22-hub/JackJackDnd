// 🖨 Session 0's bond cards, for the real table (engine/bonds.js BOND_FIELDS): one card per player, four to a Letter
// page, to fill in by hand round the table before the mist comes. A painted strip of the tavern at night across the
// top, lines for the player and the hero, then each question the campaign keeps for later (the smell of home the
// Count serves at dinner in session 11, who they owe, who they distrust, who they would go back for, what shames
// them, why they would walk into the fog), with room to write. The DM gathers them up and types them into the
// Story tab's Bonds. With a party already written in, a card per hero comes out filled. Pure: strings only.
import { BOND_FIELDS } from './bonds.js';
import { posterSVG } from './poster.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
// the questions as a player hears them
export const BOND_ASKS = {
  home:'What does home smell like?', owe:'Which of the others do you owe something to, and what?',
  distrust:'Which of the others do you not trust yet, and why?', back:'Who is the one person you would go back for?',
  shame:'What is one thing you are ashamed of?', fog:'Why would you walk into a fog that smells of churches?',
};

let strip = '';
const header = () => strip || (strip = placeArt(posterSVG({ scene:'inn', seed:3, w:1600, h:900, bare:true }), 0, 0, 380, 92, '0 260 1600 390'));

export function bondCardHTML(row = {}){
  const qs = BOND_FIELDS.map(f => `<div class="q"><b>${esc(BOND_ASKS[f.id] || f.label)}</b>${row[f.id] ? `<p class="a">${esc(row[f.id])}</p>` : '<i></i><i></i>'}</div>`).join('');
  return `<div class="bc"><svg class="hd" viewBox="0 0 380 92" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Before the mist">${header()}<rect x="0" y="58" width="380" height="34" fill="#0b0706" fill-opacity=".72"/><text x="190" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="20" letter-spacing="3" fill="#f1e3c0">BEFORE THE MIST</text></svg>`
    + `<div class="nm"><span>Player<i>${esc(row.player || '')}</i></span><span>Hero<i>${esc(row.name || '')}</i></span></div>${qs}`
    + `<p class="ft">Answer as your hero. The DM keeps this card.</p></div>`;
}

export const BONDCARD_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:0}
  body{margin:0;background:#fff;font:10.5px/1.35 Georgia,serif;color:#1a1410}
  .pg{width:8.5in;height:11in;display:flex;flex-wrap:wrap;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .bc{width:4.25in;height:5.5in;padding:.2in .24in;border:1px dashed #9a8a70;background:#fbf5e8;display:flex;flex-direction:column;overflow:hidden}
  .hd{display:block;width:100%;height:.8in;border:1px solid #3a2a1e;border-radius:1.4mm;flex:none}
  .nm{display:flex;gap:4mm;margin:1.6mm 0 .6mm} .nm span{flex:1;font-size:9px;text-transform:uppercase;letter-spacing:.08em;color:#6a5a4a}
  .nm i{display:block;border-bottom:1px solid #3a2a1e;height:5.4mm;font:normal 12px Georgia,serif;text-transform:none;letter-spacing:0;color:#1a1410;padding-top:1mm}
  .q{margin:1.2mm 0 0} .q b{display:block;font-size:10.6px;color:#5a1010} .q i{display:block;border-bottom:1px solid #b8a888;height:4.5mm}
  .q .a{margin:.6mm 0 0;font-style:italic;font-size:11px;border-bottom:1px solid #b8a888;padding-bottom:.6mm}
  .ft{margin:auto 0 0;padding-top:1.2mm;border-top:1px solid #c8b48c;font-size:9.4px;color:#6a5a4a;font-style:italic;text-align:center}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:8in;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm} .pg{margin:0 auto 8mm;background:#fff}}`;

// rows: bondRows() for a filled set, or nothing for blanks; blanks: how many blank cards (rounded up to a page)
export function bondCardsPage({ rows = [], blanks = 4 } = {}){
  const cards = rows.length ? rows.map(bondCardHTML) : Array.from({ length:Math.max(4, Math.ceil(blanks / 4) * 4) }, () => bondCardHTML());
  const pages = [];
  for (let i = 0; i < cards.length; i += 4) pages.push(`<section class="pg">${cards.slice(i, i + 4).join('')}</section>`);
  return `<p class="intro">${rows.length ? 'Each hero\'s bonds as written down' : 'Blank cards for Session 0'}, four to a page. Cut on the dashed lines and hand one to each player.</p>${pages.join('')}`;
}
