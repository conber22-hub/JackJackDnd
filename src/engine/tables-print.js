// 🖨 The Count's two roll tables on paper, for a table where the dice are real: the Whim Die (d4 to d12) and the d100
// Shift table, read from the DM's own tables (data/tables.js, or the ones they rewrote on the Gaze tab), so an edited
// table prints as edited. Each row keeps its painting small beside it (whim-art.js for the Whim, shift-art.js for the
// halls), its name, the words to read out and, in plain words, what it does: who comes and where, who saves against
// what, what the Gaze and the Whim do, what the halls do. The Whim page opens with the die ladder and when it steps.
// Pure: strings only.
import { whimSVG, WHIM_DICE } from './whim-art.js';
import { shiftSVG, SHIFT_ART } from './shift-art.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const AB = { str:'Strength', dex:'Dexterity', con:'Constitution', int:'Intelligence', wis:'Wisdom', cha:'Charisma' };
const WHERE = { near:'nearby', party:'beside the party', nest:'at a nest', corpse:'from a body', random:'somewhere on the floor' };
const HALLS = {
  rewire:'the corridors re-link', swap:'two empty rooms trade places', forget:'the players\' map of the halls fades',
  scatter:'everyone on the floor lands in a random room', stairs:'the stairs down move to another room',
  nest:'an empty room becomes a Seep nest', 'doors:lock':'every closed door locks', 'doors:open':'every door flies open',
  'doors:secret':'a doorway turns secret',
};

// One effect in plain words. names: id -> creature name.
export function fxWords(fx, names = {}){
  const p = String(fx || '').trim().split(':'), k = p[0];
  if (k === 'spawn'){ const [id, nAt = '1'] = [p[1], p.slice(2).join(':')], [n, at] = nAt.split('@'); const k2 = n || '1'; return `${names[id] || id}${k2 === '1' ? '' : ` ×${k2}`} ${WHERE[at] || 'nearby'}`; }
  if (k === 'party'){ const [, ab, dc, dmg, type, cond, who] = p; const hit = [dmg && dmg !== '0' ? `${dmg} ${type || ''} damage`.trim() : '', cond === 'pit' ? 'dragged to the floor below' : cond && cond !== '-' ? cond : ''].filter(Boolean).join(' and ');
    return `${who === 'all' ? 'Everyone' : 'One hero'}: DC ${dc} ${AB[ab] || ab} save${hit ? ` or ${hit}` : ''}`; }
  if (k === 'heal' && p[1] === 'seep') return `the Seep heals ${p[2] || ''}`.trim();
  if (k === 'trap') return `${p[1] || 1} hidden trap${(+p[1] || 1) > 1 ? 's' : ''} arm in the corridors`;
  const flat = { 'dread+1':'his Gaze +1', 'dread-1':'his Gaze -1', 'whim+1':'the Whim Die steps up', 'whim-1':'the Whim Die steps down', 'whim:roll':'roll the Whim Die', 'whim:reset':'the Whim Die drops back to d4', whisper:'he whispers to one hero', alert:'the floor is alerted', shift:'the halls shift', note:'leave the gift on the table' };
  return flat[String(fx).trim()] || HALLS[String(fx).trim()] || HALLS[k] || String(fx);
}
const range = r => { const f = n => String(n === 100 ? '00' : n).padStart(2, '0'); return r.lo === r.hi ? f(r.lo) : `${f(r.lo)} to ${f(r.hi)}`; };
const thumb = (svg, label) => `<svg class="th" viewBox="0 0 160 70" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(label)}">${placeArt(svg, 0, 0, 160, 70, '0 0 640 280')}</svg>`;
// Which painting a shift row gets: its first halls effect, as the game does
export const shiftKind = fx => (fx || []).map(x => String(x).split(':')[0]).find(x => SHIFT_ART.includes(x)) || 'rewire';
// The smallest Whim Die that can roll this number
export const whimDieFor = n => WHIM_DICE.find(d => d >= n) || 12;

function row(r, art, names){
  const fx = (r.fx || []).map(x => fxWords(x, names)).filter(Boolean);
  return `<li><span class="rg">${range(r)}</span>${art}<div class="bd"><b>${esc(r.name)}</b> <span class="tx">${esc(r.text)}</span>${fx.length ? `<em>${esc(fx.join('; '))}</em>` : ''}</div></li>`;
}

export const TABLES_PRINT_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:9mm}
  body{margin:0;background:#fff;font:10.5px/1.35 Georgia,serif;color:#1a1410}
  .tp{width:197mm;margin:0 auto;padding:5mm 6mm;background:#fbf5e8;border:1.5px solid #3a2a1e;page-break-after:always;break-after:page}
  .tp:last-child{page-break-after:auto;break-after:auto}
  h1{font-size:19px;margin:0;text-align:center;color:#3a1010;letter-spacing:.05em}
  .sub{text-align:center;font-style:italic;color:#6a5a4a;margin:1mm 0 3mm}
  .lad{display:flex;justify-content:center;gap:2mm;margin:0 0 2mm} .lad span{border:1px solid #7a5a3a;border-radius:2mm;padding:.6mm 3mm;font-weight:bold;color:#5a1010;background:#fffaf0}
  .lad span.on{background:#5a1010;color:#fbe8d0}
  .nt{margin:0 0 3mm;color:#6a5a4a;font-style:italic;text-align:center}
  ul{list-style:none;margin:0;padding:0}
  li{display:flex;gap:2.4mm;align-items:flex-start;padding:1.5mm 0;border-top:1px solid #d8c8a8;page-break-inside:avoid;break-inside:avoid}
  .rg{flex:none;width:15mm;font-weight:bold;color:#5a1010;font-size:11.5px;padding-top:2mm;text-align:right}
  .th{flex:none;width:34mm;height:14.9mm;border:1px solid #3a2a1e;border-radius:1.2mm;display:block}
  .bd b{font-size:11.5px;color:#2a1a10} .bd em{display:block;color:#7a1010;font-size:9.6px;margin-top:.6mm}
  .sm li{padding:1.1mm 0} .sm .th{width:28mm;height:12.25mm} .sm .bd{font-size:9.8px} .sm .bd b{font-size:10.6px}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:197mm;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm} .tp{margin-bottom:8mm}}`;

// whim and shift are parsed rows ({ lo, hi, name, text, fx }); die is the Whim Die now (4 to 12); colours is the
// current floor's [floor, wall, trim, mist] for the halls' paintings; names is id -> creature name.
export function tablesPrintPage({ whim = [], shift = [], die = 4, colours = [], names = {} } = {}){
  const lad = WHIM_DICE.map(d => `<span class="${d === die ? 'on' : ''}">d${d}</span>`).join('');
  const w = whim.map(r => row(r, thumb(whimSVG({ d:whimDieFor(r.lo), r:r.lo, n:r.name }, { w:640 }), r.name), names)).join('');
  const s = shift.map(r => row(r, thumb(shiftSVG({ k:shiftKind(r.fx), c:colours }, { w:640 }), r.name), names)).join('');
  return `<p class="intro">The Whim Die and the Shift table as they stand in this game, a page each, to keep by your screen and roll with real dice.</p>`
    + `<section class="tp"><h1>The Whim Die</h1><p class="sub">How the Count amuses himself</p><div class="lad">${lad}</div>`
    + `<p class="nt">Step it up when one of his creatures falls, when they refuse a gift or insult him, or do something brave in his sight. Step it down when they bow, accept his hospitality or rest somewhere holy.</p><ul>${w}</ul></section>`
    + `<section class="tp"><h1>When the halls shift</h1><p class="sub">Roll a d100 each time the floor moves</p><ul class="${shift.length > 12 ? 'sm' : ''}">${s}</ul></section>`;
}
