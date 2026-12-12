// 🖨 The DM's improv sheets: when the party stops a stranger the DM never planned for, three landscape pages to roll
// on with real dice. Page one is names (the valley's own, and the Vistani's, each by woman, man, anyone and family);
// page two is who they are (a trade, a habit, a voice); page three is what they carry (a look, a want, a fear).
// Every table is a d30 from data/npc-starter.js (regrouped by npcTables), in its own order, so a roll on paper and the Tokens tab's Roll an
// NPC draw from the same people. A row of painted valley faces heads the first page. Pure: strings only.
import { folkBadgeSVG } from './folk-face.js';

// The grouped tables, rebuilt from the five flat lists data/npc-starter.js gives the generator: FIRST is thirty women's
// names, thirty men's and thirty bynames; VISTANI is the same with each family name joined on; QUIRKS is trades, looks,
// habits and voices; WANTS is wants then fears. Lines come back as sentences, as they were written.
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const line = s => { const c = cap(s); return /[.!?]$/.test(c) ? c : c + '.'; };
const thirties = (a = []) => [0, 1, 2, 3].map(i => a.slice(i * 30, i * 30 + 30));
export function npcTables({ FIRST = [], LAST = [], VISTANI = [], QUIRKS = [], WANTS = [] } = {}){
  const [fem, masc, any] = thirties(FIRST);
  const vs = VISTANI.map(v => v.split(' ')), [vf, vm, va] = thirties(vs.map(p => p[0]));
  const [trades, looks, quirks, voices] = thirties(QUIRKS), [wants, fears] = thirties(WANTS);
  return {
    names:{ feminine:fem, masculine:masc, neutral:any, surnames:LAST.slice(0, 30) },
    vistani:{ feminine:vf, masculine:vm, neutral:va, surnames:vs.slice(0, 30).map(p => p.slice(1).join(' ')) },
    occupations:trades.map(cap), looks:looks.map(line), quirks:quirks.map(line), voices:voices.map(line), wants:wants.map(line), fears:fears.map(line),
  };
}

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// How to roll a d30 without one: a d6 picks the band, a d10 the row in it
export const NO_D30 = 'No d30? Roll a d10 and a d6 together: on the d6, 1 or 2 adds nothing, 3 or 4 adds 10, 5 or 6 adds 20 (a 10 on the d10 counts as 10).';

// One d30 table as rows: the die number then one cell per column (each column a list of 30)
export function d30Rows(cols = []){
  const n = Math.max(0, ...cols.map(c => c.length));
  const rows = [];
  for (let i = 0; i < Math.min(n, 30); i++) rows.push(`<tr><th>${i + 1}</th>${cols.map(c => `<td>${esc(c[i] ?? '')}</td>`).join('')}</tr>`);
  return rows.join('');
}

// A table with a head row (groups: [{ label, span }] for a second header line over the columns)
export function d30Table(heads = [], cols = [], groups = null, cls = ''){
  const top = groups ? `<tr class="grp"><th></th>${groups.map(g => `<th colspan="${g.span}">${esc(g.label)}</th>`).join('')}</tr>` : '';
  return `<table class="d30 ${cls}"><colgroup><col class="dc">${heads.map(() => '<col>').join('')}</colgroup><thead>${top}<tr><th>d30</th>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${d30Rows(cols)}</tbody></table>`;
}

// The row of faces over the names page: valley folk painted from a role and a name drawn from the table
const STRIP = ['farmer', 'smith', 'elder', 'traveller', 'watch', 'peddler', 'priest', 'child'];
export function faceStrip(names = {}){
  const pool = [...(names.feminine || []), ...(names.masculine || [])];
  return `<div class="faces">${STRIP.map((role, i) => `<span class="fc">${folkBadgeSVG({ role, name:pool[(i * 7) % (pool.length || 1)] || role, id:i })}</span>`).join('')}</div>`;
}

export const IMPROV_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:10px/1.25 Georgia,serif;color:#1a1410;background:#fff}
  .intro{font:13px/1.4 Georgia,serif;padding:10px 14px;background:#f2ead8;border-bottom:1px solid #c8b898}
  @media print{.intro{display:none}}
  .pg{width:11in;height:8.5in;padding:.32in .4in;page-break-after:always;break-after:page;background:#fbf6ea;overflow:hidden}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .hd{display:flex;align-items:center;gap:14px;margin-bottom:6px;border-bottom:2px solid #5a1010;padding-bottom:5px}
  .hd h1{margin:0;font-size:22px;color:#3a0a0a;letter-spacing:.5px} .hd p{margin:1px 0 0;color:#6a5a4a;font-size:10px}
  .hd .tx{flex:1}
  .faces{display:flex;gap:4px} .fc svg{width:.5in;height:.5in;border-radius:50%;border:1.5px solid #8a6a2a;display:block}
  table.d30{width:100%;border-collapse:collapse;table-layout:fixed}
  .d30 th,.d30 td{border-bottom:.5px solid #d8c8a8;padding:1.6px 5px;text-align:left;vertical-align:top}
  .d30 thead th{background:#3a1a14;color:#f0e0c0;font-size:9px;text-transform:uppercase;letter-spacing:.6px;padding:3px 5px}
  .d30 tr.grp th{background:#5a1010;text-align:center;font-size:10px}
  .d30 tbody th{color:#7a1010;font-weight:bold;text-align:center;background:#f2e6cc}
  .d30 col.dc{width:.36in}
  .d30 tbody tr:nth-child(even) td{background:#f6eedc}
  .names td{font-size:12.5px;padding:2.6px 6px} .names td:nth-child(6){border-left:2px solid #5a1010}
  .lines td{font-size:8.9px;line-height:1.2}
  .ft{margin-top:4px;font-size:9px;color:#6a5a4a;font-style:italic}
  @page{size:letter landscape;margin:0}`;

// The three pages
export function improvPages(T = {}){
  const N = T.names || {}, V = T.vistani || {};
  const names = `<div class="pg"><div class="hd"><div class="tx"><h1>Names in the mist</h1><p>For the stranger nobody planned for. Roll once down each column you need, then cross the name off so it is never used twice.</p></div>${faceStrip(N)}</div>
    ${d30Table(['Woman', 'Man', 'Anyone', 'Family', 'Woman', 'Man', 'Anyone', 'Family'],
      [N.feminine, N.masculine, N.neutral, N.surnames, V.feminine, V.masculine, V.neutral, V.surnames].map(c => c || []),
      [{ label:'Folk of the valley', span:4 }, { label:'Vistani', span:4 }], 'names')}
    <div class="ft">${esc(NO_D30)}</div></div>`;
  const who = `<div class="pg"><div class="hd"><div class="tx"><h1>Who they are</h1><p>A trade for what they do all day, a habit the players will remember, and a voice to speak in from the first line.</p></div></div>
    ${d30Table(['Trade', 'Habit', 'Voice'], [T.occupations, T.quirks, T.voices].map(c => c || []), null, 'lines')}
    <div class="ft">${esc(NO_D30)}</div></div>`;
  const carry = `<div class="pg"><div class="hd"><div class="tx"><h1>What they carry</h1><p>Read the look aloud when the party first sees them. Keep the want and the fear behind your screen until someone earns them.</p></div></div>
    ${d30Table(['Look', 'Want', 'Fear'], [T.looks, T.wants, T.fears].map(c => c || []), null, 'lines')}
    <div class="ft">${esc(NO_D30)}</div></div>`;
  return `<div class="intro">Three landscape pages of d30 tables for making up a person on the spot. Print on Letter, turned sideways.</div>${names}${who}${carry}`;
}
