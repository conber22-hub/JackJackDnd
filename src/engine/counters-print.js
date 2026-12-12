/* COUNTERS TO CUT OUT — round card counters for the real table, an inch across, painted in code with the app's own
   inked drawings (engine/ui-icons.js): Inspiration to hand a player, the Count's eye to set where his attention falls,
   salt lines, the Bloom spreading, a light someone carries, loot to be found, a trap or a locked door the DM has
   marked, holy water, a bank of fog; and numbered discs, 1 to 12 in four colours, to tuck under minis that look
   alike ("the third zombie"). Each disc has a dashed ring to cut round. Letter pages; the browser prints them.
   Pure: strings only. */
import { ICONS } from './ui-icons.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

export const COUNTERS = [
  { id:'inspiration', label:'Inspiration', icon:'flame', col:'#b8841c', ink:'#fff4d0', n:8, about:'hand it to a player; they spend it for advantage' },
  { id:'gaze', label:'His eye', icon:'gaze', col:'#7a1014', ink:'#ffd8c8', n:4, about:'where the Count\'s attention falls' },
  { id:'salt', label:'Salt', icon:'sparkle', col:'#6a7078', ink:'#ffffff', n:8, about:'a line of salt across a threshold' },
  { id:'bloom', label:'Bloom', icon:'bloom', col:'#4a2a5a', ink:'#d8f0a0', n:8, about:'the Bloom spreading over a square' },
  { id:'light', label:'Light', icon:'lantern', col:'#a86418', ink:'#fff0c0', n:6, about:'someone carries a light' },
  { id:'loot', label:'Loot', icon:'pouch', col:'#5a4018', ink:'#f0d890', n:6, about:'something to be found here' },
  { id:'trap', label:'Trap', icon:'trap', col:'#6a2a14', ink:'#ffd0a8', n:4, about:'a trap the party has found' },
  { id:'locked', label:'Locked', icon:'key', col:'#2a3a4a', ink:'#d8e4f0', n:4, about:'a door that will not open' },
  { id:'holy', label:'Holy water', icon:'cup', col:'#1a4a7a', ink:'#e0f0ff', n:4, about:'a flask thrown, or ground made holy' },
  { id:'fog', label:'Fog', icon:'mist', col:'#4a5058', ink:'#eef2f6', n:4, about:'a bank of fog or a cloud spell' },
];
export const NUMBER_COLS = [['#7a1a1a', '#ffe0d0'], ['#1a3a6a', '#d8e8ff'], ['#1a5a2a', '#d8f8d0'], ['#4a2a6a', '#eedcff']];

let uid = 0;
// One counter, 26 mm across: a painted disc, a light ring inside it, the drawing (or a number) and its name.
export function counterSVG(c){
  const P = `ct${(uid = (uid + 1) % 1e6)}`, col = /^#[0-9a-f]{6}$/i.test(c?.col || '') ? c.col : '#555555', ink = /^#[0-9a-f]{6}$/i.test(c?.ink || '') ? c.ink : '#ffffff';
  const g = c?.num != null ? `<text x="50" y="${c.label ? 60 : 64}" font-family="Georgia,serif" font-size="${String(c.num).length > 1 ? 40 : 46}" font-weight="bold" text-anchor="middle" fill="${ink}">${esc(c.num)}</text>`
    : ICONS[c?.icon] ? `<g transform="translate(26 18) scale(2)" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" color="${ink}">${ICONS[c.icon]}</g>` : '';
  const label = c?.label ? `<path id="${P}a" d="M20 58 A30 30 0 0 0 80 58" fill="none"/><text font-family="Georgia,serif" font-size="10.5" font-weight="bold" letter-spacing=".4" fill="${ink}"><textPath href="#${P}a" startOffset="50%" text-anchor="middle">${esc(String(c.label).toUpperCase())}</textPath></text>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="26mm" height="26mm" class="ctr" role="img" aria-label="${esc(c?.label || c?.num || 'counter')}">
<defs><radialGradient id="${P}g" gradientUnits="userSpaceOnUse" cx="38" cy="34" r="62"><stop offset="0" stop-color="${mix(col, '#ffffff', .28)}"/><stop offset=".7" stop-color="${col}"/><stop offset="1" stop-color="${mix(col, '#000000', .45)}"/></radialGradient></defs>
<circle cx="50" cy="50" r="49" fill="none" stroke="#888" stroke-width=".8" stroke-dasharray="3 3"/>
<circle cx="50" cy="50" r="45" fill="url(#${P}g)" stroke="${mix(col, '#000000', .5)}" stroke-width="2"/>
<circle cx="50" cy="50" r="39" fill="none" stroke="${ink}" stroke-opacity=".55" stroke-width="1.2"/>${g}${label}</svg>`;
}

export const COUNTERS_CSS = `@page{size:letter;margin:.4in}
*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#2a1c12}
.intro{font:13px system-ui,sans-serif;background:#f4eee0;border:1px solid #c8b890;padding:8px 12px;margin:8px}@media print{.intro{display:none}}
h2{font-size:18px;font-variant:small-caps;letter-spacing:1px;margin:6px 0 2px}
.key{font-size:10px;color:#5a4028;margin:0 0 4px}
table.ctrs{border-collapse:separate;border-spacing:2mm 1.5mm}table.ctrs td{padding:0;vertical-align:middle}
.ctr{display:block}
.page2{page-break-before:always}`;

const rows = (list, per = 7) => { let h = ''; for (let i = 0; i < list.length; i += per) h += `<tr>${list.slice(i, i + per).map(c => `<td>${counterSVG(c)}</td>`).join('')}</tr>`; return `<table class="ctrs">${h}</table>`; };

// Every counter, kinds: ids to print (all by default); numbers: how many numbered discs a colour (12).
export function countersPage({ kinds = COUNTERS.map(c => c.id), numbers = 12 } = {}){
  const list = COUNTERS.filter(c => kinds.includes(c.id)).flatMap(c => Array.from({ length:c.n }, () => c));
  const key = COUNTERS.filter(c => kinds.includes(c.id)).map(c => `<b>${esc(c.label)}</b>: ${esc(c.about)}`).join(' · ');
  const nums = NUMBER_COLS.flatMap(([col, ink]) => Array.from({ length:Math.max(0, Math.min(20, numbers | 0)) }, (_, i) => ({ num:i + 1, col, ink })));
  return `<div class="intro">Counters an inch across to cut out round the dashed line. Print on card if you can, or glue the sheet to a cereal box before you cut.</div>
<h2>Counters for the table</h2><p class="key">${key}</p>${rows(list)}
${nums.length ? `<div class="page2"><h2>Numbers for minis that look alike</h2><p class="key">Tuck one under each mini so everyone can say which: "the red three is down". Four colours, one for each kind of foe.</p>${rows(nums)}</div>` : ''}`;
}
