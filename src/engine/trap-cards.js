// 🖨 The dungeon's traps as DM cards for the real table (data/rooms.js TRAP_KINDS), four to a Letter page: each with
// its two paintings from trap-art.js, the tell a sharp eye catches and, sprung, what it does; the DC to spot it and to
// disarm it (missing the disarm by 5 or more sets it off, as the game plays it), the save, the damage, how wide it
// reaches, the condition it leaves and anything else it brings (a Seepling, the Count's Gaze, the floor waking, a
// drop to the floor below), and the words to read out when it springs. Pure: strings only.
import { trapSVG } from './trap-art.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const AB = { str:'Strength', dex:'Dexterity', con:'Constitution', int:'Intelligence', wis:'Wisdom', cha:'Charisma' };

// What else it does, in plain words
export function trapExtras(k = {}){
  return [...(k.fx || [])].map(x => {
    const p = String(x).split(':');
    if (p[0] === 'pit') return 'a hero who fails drops to the floor below';
    if (p[0] === 'spawn') return `${p[2] || 1} ${p[1] === 'seepling' ? 'Seepling' : p[1]} crawls out`;
    if (x === 'dread+1') return 'the Count\'s Gaze rises by one';
    if (x === 'alert') return 'everything on the floor hears it';
    return '';
  }).filter(Boolean);
}

export function trapCardHTML(id, k = {}){
  const pic = sprung => `<svg class="tp" viewBox="0 0 340 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(k.n)}${sprung ? ', sprung' : ''}">${placeArt(trapSVG(id, { sprung, seed:7 }, { w:640 }), 0, 0, 340, 120, '0 60 640 226')}</svg>`;
  const save = k.save && k.save !== 'none' ? `DC ${k.dc} ${AB[k.save] || k.save}` : 'None';
  const dmg = k.dice && k.dice !== '0' ? `${k.dice} ${k.type}` : 'None';
  const extras = trapExtras(k);
  return `<div class="tc"><h2>${esc(k.n)}</h2>`
    + `<div class="lb">The tell <span>Spot it: DC ${k.find} Wisdom (Perception)</span></div>${pic(false)}`
    + `<div class="lb">Sprung</div>${pic(true)}`
    + `<p class="ra">${esc(k.f)}</p>`
    + `<dl><dt>Save</dt><dd>${esc(save)}</dd><dt>Damage</dt><dd>${esc(dmg)}${k.save && k.save !== 'none' && dmg !== 'None' ? ', half on a save' : ''}</dd>`
    + (k.cond ? `<dt>On a fail</dt><dd>${esc(k.cond)}</dd>` : '')
    + `<dt>Reach</dt><dd>${k.rad ? 'Its square and every square next to it' : 'The one square'}</dd>`
    + (extras.length ? `<dt>Also</dt><dd>${esc(extras.join('; '))}</dd>` : '') + `</dl>`
    + `<p class="ft">Disarm: DC ${k.find} with thieves' tools. Miss by 5 or more and it goes off.</p></div>`;
}

export const TRAPCARD_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:0}
  body{margin:0;background:#fff;font:10.5px/1.35 Georgia,serif;color:#1a1410}
  .pg{width:8.5in;height:11in;display:flex;flex-wrap:wrap;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .tc{width:4.25in;height:5.5in;padding:.22in .24in;border:1px dashed #9a8a70;background:#fbf5e8;display:flex;flex-direction:column;overflow:hidden}
  .tc h2{margin:0 0 1.4mm;font-size:17px;color:#3a1010;text-align:center;letter-spacing:.04em;border-bottom:1.5px solid #8a1414;padding-bottom:1mm}
  .lb{font-size:9px;text-transform:uppercase;letter-spacing:.1em;color:#6a5a4a;margin:1.2mm 0 .8mm;display:flex;justify-content:space-between}
  .lb span{text-transform:none;letter-spacing:0;font-size:10px;color:#7a1010;font-weight:bold}
  .tp{display:block;width:100%;height:1.22in;border:1px solid #3a2a1e;border-radius:1.4mm}
  .ra{margin:2mm 0 1.6mm;font-style:italic;font-size:11.5px;padding-left:2.4mm;border-left:2px solid #b08a52}
  dl{display:grid;grid-template-columns:auto 1fr;gap:.6mm 2.6mm;margin:0;font-size:10.5px} dt{font-weight:bold;color:#5a1010} dd{margin:0}
  .ft{margin:auto 0 0;padding-top:1.4mm;border-top:1px solid #c8b48c;font-size:9.6px;color:#4a3a2a}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:8in;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm} .pg{margin:0 auto 8mm;background:#fff}}`;

// kinds: TRAP_KINDS (id -> trap). Four cards to a page.
export function trapCardsPage(kinds = {}){
  const cards = Object.entries(kinds).map(([id, k]) => trapCardHTML(id, k)), pages = [];
  for (let i = 0; i < cards.length; i += 4) pages.push(`<section class="pg">${cards.slice(i, i + 4).join('')}</section>`);
  return `<p class="intro">A card for each kind of trap, four to a page: the tell and the trap sprung, the DCs, and the words to read when it goes off. Cut on the dashed lines and keep them behind your screen.</p>${pages.join('')}`;
}
