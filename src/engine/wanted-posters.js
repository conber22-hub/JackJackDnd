// 🖨 Wanted posters, for when the heroes have made a town angry: one poster to a Letter page, on stained paper with a
// nail at the top, to lay on the real table (or pin to the wall) when the party walks into a town that is looking for
// them. Built only from the public notices (engine/town-bounties.js bountyNotices: the name the DM approved for the
// notice, the offence and the fine), so no witness, hidden charge or guard's orders reach the players. Notices under
// the same public name are gathered onto one poster. The likeness is the hero's own painted face when the notice
// names them and the DM's page supplies it; otherwise a hooded figure, because nobody got a good look.
// Pure: strings only.
import { TOWN_LAWS } from '../data/town-bounties.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// Where each town wants word brought (the poster's own words, not the watch's orders)
export const TOWN_ASK = {
  village:'Bring word to the burgomaster\'s door. Ask for no one by name.',
  vallaki:'Bring word to the watch at any gate. The Baron thanks the loyal.',
  krezk:'Bring word to the gatekeeper. Krezk remembers who helped.',
};

// Gather the public notices by the name on them: [{ name, offences:[{ label, fine }], fine }]
export function gatherNotices(notices = []){
  const by = new Map();
  for (const n of notices){
    const k = String(n?.name || '').trim(); if (!k) continue;
    if (!by.has(k)) by.set(k, { name:k, offences:[], fine:0 });
    const g = by.get(k); g.offences.push({ label:n.offence, fine:n.fine | 0 }); g.fine += n.fine | 0;
  }
  return [...by.values()];
}

// A hooded figure in charcoal, for a stranger nobody saw clearly
export function hoodedSVG({ w = 240 } = {}){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="${w}" height="${Math.round(w * 1.2)}" role="img" aria-label="A hooded figure">
    <rect width="200" height="240" fill="#d8c8a0"/>
    <path d="M30 240 Q34 170 70 150 Q52 120 56 84 Q62 30 100 26 Q138 30 144 84 Q148 120 130 150 Q166 170 170 240 Z" fill="#3a3028"/>
    <path d="M72 96 Q76 56 100 52 Q124 56 128 96 Q126 132 100 140 Q74 132 72 96 Z" fill="#1a1410"/>
    <path d="M86 100 L94 98 M106 98 L114 100" stroke="#6a5a48" stroke-width="2"/>
    ${[...Array(18)].map((_, i) => `<path d="M${10 + i * 11} ${i % 2 ? 236 : 230} L${30 + i * 11} 150" stroke="#2a2018" stroke-width=".6" opacity=".25"/>`).join('')}</svg>`;
}

// The nail at the top
const NAIL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="11" fill="#3a3a3e"/><circle cx="17" cy="17" r="4" fill="#8a8a90"/><path d="M20 31 L22 40" stroke="#2a2a2e" stroke-width="3"/></svg>`;

export function wantedPoster(g, { town = 'vallaki', likeness = '' } = {}){
  const law = TOWN_LAWS[town] || { name:'the valley' };
  return `<div class="pg"><div class="paper">
    <div class="nail">${NAIL}</div>
    <div class="by">By order of the watch of ${esc(law.name)}</div>
    <h1>Wanted</h1>
    <div class="pic">${likeness || hoodedSVG({ w:240 })}<div class="age"></div></div>
    <div class="nm">${esc(g.name)}</div>
    <div class="for">to answer for</div>
    <ul>${g.offences.map(o => `<li><span>${esc(o.label)}</span><b>${o.fine} gp</b></li>`).join('')}</ul>
    <div class="owed">Owed to the town: <b>${g.fine} gold pieces</b></div>
    <div class="ask">${esc(TOWN_ASK[town] || 'Bring word to the watch.')}</div>
  </div></div>`;
}

export const WANTED_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:12px/1.3 Georgia,serif;color:#2a1a0e}
  .intro{font:13px/1.4 Georgia,serif;padding:10px 14px;background:#f2ead8;border-bottom:1px solid #c8b898}
  @media print{.intro{display:none}}
  .pg{width:8.5in;height:11in;padding:.45in .7in;background:#3a2a1e;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .paper{height:100%;background:#e8d8b0;background-image:radial-gradient(circle at 18% 22%,rgba(140,100,50,.25),rgba(140,100,50,0) 32%),radial-gradient(circle at 82% 70%,rgba(120,80,40,.22),rgba(120,80,40,0) 30%),radial-gradient(circle at 60% 95%,rgba(90,60,30,.3),rgba(90,60,30,0) 26%);
    border:1px solid #8a6a40;text-align:center;padding:.15in .5in .3in;box-shadow:inset 0 0 50px rgba(90,60,30,.45)}
  .nail svg{display:block;margin:0 auto}
  .by{font-size:13px;text-transform:uppercase;letter-spacing:2px;color:#5a3a1a;margin-top:6px}
  h1{font-size:86px;margin:2px 0 8px;letter-spacing:8px;color:#3a0a0a;text-transform:uppercase;line-height:1}
  .pic{width:4in;height:4.8in;margin:0 auto;border:4px double #5a3a1a;overflow:hidden;background:#d8c8a0;position:relative}
  .age{position:absolute;left:0;top:0;right:0;bottom:0;background:#b8904a;opacity:.28}
  .pic svg{width:4in;height:4.8in;display:block}
  .nm{font-size:38px;font-style:italic;margin:14px 0 0;color:#2a0a0a}
  .for{font-size:12px;text-transform:uppercase;letter-spacing:2px;color:#7a5a3a;margin:6px 0 4px}
  ul{list-style:none;margin:0 auto;padding:0;width:4.2in} li{display:flex;justify-content:space-between;font-size:20px;border-bottom:1px dashed #a88a5a;padding:3px 0}
  .owed{font-size:20px;margin:14px 0 8px} .owed b{color:#5a0a0a}
  .ask{font-size:15px;font-style:italic;color:#4a3a2a}
  @page{size:letter;margin:0}`;

// Every poster for a town. likenessFor(name) → an SVG of the hero the notice names, or '' for the hooded figure.
export function wantedPages(notices = [], { town = 'vallaki', likenessFor = () => '' } = {}){
  const groups = gatherNotices(notices);
  const name = TOWN_LAWS[town]?.name || 'the valley';
  if (!groups.length) return `<div class="intro">No one is posted as wanted in ${esc(name)}.</div>`;
  return `<div class="intro">${groups.length} wanted poster${groups.length === 1 ? '' : 's'} for ${esc(name)}, one to a Letter page.</div>${groups.map(g => wantedPoster(g, { town, likeness:likenessFor(g.name) || '' })).join('')}`;
}
