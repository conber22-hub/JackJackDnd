// 🖨 Whispers and omens, to cut apart and hand across the real table: every rumour the valley is telling and every
// omen it is showing tonight, each on a slip with its own small painting of the valley by night (night-art.js). A
// rumour slip is old paper, for the player who bought the round or asked the right person; an omen slip is dark,
// for the moment the DM reads one aloud and leaves it face up. Only the lines the campaign has reached are printed:
// the Story tab's Night lines (data/campaign.js NIGHT) plus the Arc II lines whose clock has got there
// (engine/night-pool.js), so nothing from later in the story reaches the players early. Pure: strings only.
import { nightPool } from './night-pool.js';
import { nightSVG, hashText } from './night-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

export const SLIP_KINDS = [
  { kind:'rumor', title:'Whispers', label:'Heard in the valley', hint:'Hand one over when someone buys a round, asks around, or listens at the right door.' },
  { kind:'omen', title:'Omens', label:'Seen by night', hint:'Read one aloud at nightfall, then leave the slip face up on the table where everyone can see it.' },
];

// The lines for each kind that the campaign has reached, with whether each came in with the arc's clocks
export function slipLines(night = {}, clocks = {}){
  return SLIP_KINDS.map(k => {
    const base = new Set(night[k.kind] || []);
    return { ...k, lines:nightPool(night, k.kind, clocks).map(text => ({ text, later:!base.has(text) })) };
  });
}

export function slipHTML(kind, label, line){
  return `<td class="slip ${kind}${line.later ? ' later' : ''}"><table class="in"><tr><td class="art">${nightSVG(kind, { w:180, seed:hashText(line.text) })}</td><td class="tx"><small>${esc(label)}${line.later ? ' · lately' : ''}</small><p>${esc(line.text)}</p></td></tr></table></td>`;
}

export const SLIP_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:11px/1.3 Georgia,serif;color:#1a1410}
  .intro{font:13px/1.4 Georgia,serif;padding:10px 14px;background:#f2ead8;border-bottom:1px solid #c8b898}
  @media print{.intro{display:none}}
  .pg{width:8.5in;padding:.35in .35in .2in;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  h1{font-size:20px;margin:0;color:#3a0a0a} .hint{color:#6a5a4a;margin:1px 0 8px;font-size:10.5px}
  table.slips{border-collapse:separate;border-spacing:.1in;margin:-.1in}
  .slip{width:3.75in;height:1.25in;padding:7px 9px;border:1px dashed #9a8a70;vertical-align:middle}
  table.in{border-collapse:collapse;width:100%} .in td{vertical-align:middle;padding:0}
  .slip .art{width:1.5in;padding-right:9px} .slip .art svg{width:1.5in;height:.75in;display:block;border:1px solid #6a4a2a} .slip small{display:block;font-size:8px;text-transform:uppercase;letter-spacing:.8px;margin-bottom:2px}
  .slip p{margin:0;font-size:12.5px;line-height:1.25;font-style:italic}
  .rumor{background:#f4e8cc;box-shadow:inset 0 0 14px rgba(120,80,30,.25)} .rumor small{color:#7a4a10} .rumor p{color:#2a1a0e}
  .omen{background:#16101a;box-shadow:inset 0 0 16px rgba(120,20,30,.4)} .omen small{color:#d07070} .omen p{color:#eae0d0}
  .later{border:1px dashed #b02020}
  @page{size:letter;margin:0}`;

const rows = cells => { let h = ''; for (let i = 0; i < cells.length; i += 2) h += `<tr>${cells[i]}${cells[i + 1] || '<td></td>'}</tr>`; return h; };

// Fourteen slips to a page, two across; each kind starts its own page
export function slipsPage(groups = []){
  const pages = [];
  for (const g of groups){
    for (let i = 0; i < g.lines.length; i += 14){
      const part = g.lines.slice(i, i + 14);
      pages.push(`<div class="pg"><h1>${esc(g.title)}${i ? ' (more)' : ''}</h1><div class="hint">${esc(g.hint)} Cut along the dashed lines.</div><table class="slips">${rows(part.map(l => slipHTML(g.kind, g.label, l)))}</table></div>`);
    }
  }
  const n = groups.reduce((a, g) => a + g.lines.length, 0);
  return `<div class="intro">${n} slips to cut apart: the whispers and omens the valley has reached so far. Print on Letter.</div>${pages.join('')}`;
}
