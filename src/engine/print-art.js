// 🖨 The printed guide, illustrated: a cover with the castle, each session's painted title card at the head of its
// pages, and its handouts on a page of their own to cut out and pass round the real table. Strings only (no DOM):
// game/campaign.js printSessions puts them in the print window.
import { coverSVG, sessionPoster } from './poster.js';
import { handoutsFor, handoutSVG } from './handouts.js';

const clean = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' })[c]);
const fluid = svg => svg.replace(/^<svg([^>]*?) width="\d+" height="\d+"/, '<svg$1');   // (its viewBox and the page's CSS size it)

export const PRINT_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .pr-art{margin:0 0 14px;border-radius:6px;overflow:hidden;line-height:0;box-shadow:0 2px 10px rgba(0,0,0,.25)}
  .pr-art svg{display:block;width:100%;height:auto}
  .pr-cover{page-break-after:always;text-align:center}
  .pr-cover .pr-art{margin:18px 0 22px}
  .pr-cover h1{font-size:34px;margin:6px 0} .pr-cover p{font-size:17px;color:#6a5a4a}
  .pr-hand{page-break-before:always}
  .pr-hand h3{font-variant:small-caps;letter-spacing:.06em;border-bottom:1px dashed #9a8a74;padding-bottom:4px}
  .pr-cut{border:2px dashed #9a8a74;padding:10px;margin:14px 0 22px;break-inside:avoid;page-break-inside:avoid}
  .pr-cut .pr-art{margin:0;box-shadow:none}
  .pr-cut figcaption{font-size:12px;color:#6a5a4a;margin-top:6px;line-height:1.3}
  @media print{ body{margin:0 auto} .pr-art{box-shadow:none} }`;

export function printCover(campaign = {}){
  return `<section class="pr-cover"><div class="pr-art">${fluid(coverSVG({ w:1600, h:900 }))}</div><h1>${clean(campaign.name)}</h1><p><i>${clean(campaign.tagline)}</i></p></section>`;
}
export function printPoster(session){
  if (!session || !Number.isInteger(+session.n)) return '';
  const svg = sessionPoster(session, { w:1600, h:900 });
  return svg ? `<div class="pr-art">${fluid(svg)}</div>` : '';
}
export function printHandouts(n){
  const list = handoutsFor(n); if (!list.length) return '';
  return `<section class="pr-hand"><h3>Session ${+n} · handouts to cut out</h3>${list.map(h => {
    const svg = handoutSVG(h.id); if (!svg) return '';
    return `<figure class="pr-cut"><div class="pr-art">${fluid(svg)}</div><figcaption>✂ <b>${clean(h.title || h.id)}</b>${h.note ? ` · ${clean(h.note)}` : ''}</figcaption></figure>`;
  }).join('')}</section>`;
}
