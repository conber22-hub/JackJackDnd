// 🖨 The table's trackers on paper, for a game played round a real table without a laptop open: one Letter page with
// the Count's Gaze as a track of ten painted eyes (gaze-eye.js) to slide a coin along, and the campaign's seven clocks
// (data/campaign.js CLOCKS) drawn as big pale dials, wedge by wedge, to shade in pencil as they tick. The wedges already
// ticked come out tinted in the clock's own colour, and the Gaze the party is at comes out ringed, so a page printed
// mid-campaign picks up where the screen left off. Under each dial, what happens when it fills. Pure: strings only.
import { gazeBadgeSVG } from './gaze-eye.js';
import { CLOCK_LOOK } from './clock-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const f = n => Math.round(n * 100) / 100;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// colours too pale to show on paper get a deeper ink
const PAPER = { salt:'#9a9280', abbey:'#9a88c8' };

// A pale dial to pencil in: max wedges, the first `on` tinted, a ring at the centre for the clock's start
export function paperDialSVG(c, on = 0, { size = 130 } = {}){
  const L = { col:PAPER[c?.id] || CLOCK_LOOK[c?.id]?.col || '#8a6a3a' }, max = Math.max(1, c?.max | 0), k = clamp(on | 0, 0, max), r = 44, ri = 13;
  const p = (rr, a) => `${f(Math.cos(a) * rr)} ${f(Math.sin(a) * rr)}`;
  let s = `<circle r="${r + 3}" fill="#fffaf0" stroke="#3a2a1e" stroke-width="1.6"/>`;
  for (let i = 0; i < max; i++){
    const a0 = (i / max) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / max) * Math.PI * 2 - Math.PI / 2, big = a1 - a0 > Math.PI ? 1 : 0;
    s += `<path d="M${p(ri, a0)} L${p(r, a0)} A${r} ${r} 0 ${big} 1 ${p(r, a1)} L${p(ri, a1)} A${ri} ${ri} 0 ${big} 0 ${p(ri, a0)} Z" fill="${i < k ? L.col : '#fffaf0'}" fill-opacity="${i < k ? .55 : 1}" stroke="#3a2a1e" stroke-width="1.2"/>`;
    const m = (a0 + a1) / 2;
    s += `<text x="${f(Math.cos(m) * (r - 7))}" y="${f(Math.sin(m) * (r - 7) + 2.6)}" font-family="Georgia,serif" font-size="7" fill="#8a7a64" text-anchor="middle">${i + 1}</text>`;
  }
  s += `<circle r="${ri - 2}" fill="${L.col}" fill-opacity=".85" stroke="#3a2a1e" stroke-width="1"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100" width="${size}" height="${size}" role="img" aria-label="${esc(c?.label || 'Clock')}: ${k} of ${max}">${s}</svg>`;
}

// One eye of the Gaze track: the badge, its number and name, ringed if it is where the party stands
function gazeStep(n, name, at){
  return `<div class="gs${n === at ? ' at' : ''}"><div class="gn">${n}</div>${gazeBadgeSVG(n, { h:30 })}<div class="gl">${esc(name)}</div></div>`;
}

export const TRACKER_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:9mm}
  body{margin:0;background:#fff;font:11px/1.35 Georgia,serif;color:#1a1410}
  .tk{width:197mm;min-height:259mm;margin:0 auto;padding:6mm 7mm;background:#fbf5e8;border:1.5px solid #3a2a1e}
  h1{font-size:20px;margin:0;text-align:center;letter-spacing:.06em;color:#3a1010}
  .sub{text-align:center;font-style:italic;color:#6a5a4a;margin:1mm 0 4mm}
  h2{font-size:13px;text-transform:uppercase;letter-spacing:.12em;margin:3mm 0 2.5mm;border-bottom:1px solid #b08a52;color:#3a2a1e}
  .gt{display:flex;flex-wrap:wrap;justify-content:space-between}
  .gs{width:19.2%;text-align:center;border:1px solid #c8b48c;border-radius:3mm;padding:1.6mm 1mm 1.8mm;margin:0 0 2mm;background:#fffaf0}
  .gs.at{border:2.4px solid #9a1414;background:#fbe8e0}
  .gn{font-size:15px;font-weight:bold;color:#5a1010} .gl{font-size:9.5px;line-height:1.2;margin-top:.8mm;min-height:7mm}
  .gs svg{display:block;margin:.6mm auto 0}
  .nt{color:#6a5a4a;font-style:italic;margin:0 0 2mm;font-size:10px}
  .cg{display:flex;flex-wrap:wrap;justify-content:space-between}
  .ck{width:32.4%;border:1px solid #c8b48c;border-radius:3mm;background:#fffaf0;padding:2mm 2.5mm;margin:0 0 2.6mm;text-align:center}
  .ck.w{width:24.2%} .ck svg{display:block;margin:0 auto}
  .ck b{display:block;font-size:12px;margin:1mm 0 .6mm;color:#3a2a1e} .ck small{display:block;font-size:9px;color:#6a5a4a;margin-bottom:1mm}
  .ck p{margin:0;font-size:9.5px;line-height:1.3;text-align:left}
  .ft{text-align:center;font-style:italic;color:#6a5a4a;font-size:9.5px;margin-top:2mm}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:197mm;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm}}`;

// The page: gaze is where the party stands (1 to 10), clocks the campaign's ticks by id. levels is DREAD (index 1 to
// 10, each with a name n); list is CLOCKS.
export function trackerPage({ gaze = 1, clocks = {}, levels = [], list = [] } = {}){
  const at = clamp(gaze | 0, 1, 10);
  const track = Array.from({ length:10 }, (_, i) => gazeStep(i + 1, levels[i + 1]?.n || '', at)).join('');
  const wide = list.length > 6;
  const dials = list.map((c, i) => `<div class="ck${wide && i < 4 ? ' w' : ''}">${paperDialSVG(c, clocks[c.id] ?? 0, { size:wide && i < 4 ? 112 : 124 })}<b>${esc(c.label)}</b><small>${c.max} steps, starts at ${c.start | 0}</small><p>${esc(c.full)}</p></div>`).join('');
  return `<p class="intro">Print this page and keep it by your screen: slide a coin along the Count's eye and shade a wedge in pencil each time a clock ticks. What is already ticked comes out tinted.</p>`
    + `<section class="tk"><h1>The Count's Gaze and the clocks</h1><p class="sub">The table's trackers, for a night with no laptop open</p>`
    + `<h2>Strahd's Gaze</h2><p class="nt">Put a coin on where the party stands. Raise it when they draw his eye, lower it when they slip away.</p><div class="gt">${track}</div>`
    + `<h2>The clocks</h2><p class="nt">Shade a wedge in pencil each time one ticks. Rub it out if they set it back.</p><div class="cg">${dials}</div>`
    + `<p class="ft">The Bloom raises his Gaze by one each time it fills a quarter.</p></section>`;
}
