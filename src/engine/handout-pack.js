// 🖨 The handouts for the players' hands (engine/handouts.js): each one alone on a Letter page turned to fit it (portrait for the ledgers and letters), as big as
// the paper allows and with nothing of the DM's on it, so it can be cut out, folded, crumpled or tea-stained and
// passed across the table. For one session, or for every session up to the one the party is on.
// handoutPackPage(list). Pure: strings only.
import { HANDOUTS, handoutSVG } from './handouts.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
// the handout's own SVG, stretched to its box
const fluid = svg => String(svg).replace(/<svg ([^>]*?)width="\d+" height="\d+"/, '<svg $1width="100%" height="100%"');

// A handout taller than it is wide gets a portrait page
export const isTall = svg => { const m = String(svg).match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/); return !!m && +m[2] > +m[1]; };
// Which handouts: 'session' for session n alone, 'sofar' for every session from 0 up to n
export function handoutPick(n, which = 'session'){
  return HANDOUTS.filter(h => which === 'sofar' ? h.session <= +n : h.session === +n);
}

export const HANDOUT_PACK_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter landscape;margin:.3in}
  @page tall{size:letter portrait;margin:.3in}
  body{margin:0;background:#fff}
  .ho{width:10.4in;height:7.8in;display:flex;align-items:center;justify-content:center;page-break-after:always;break-after:page}
  .ho:last-child{page-break-after:auto;break-after:auto}
  .ho svg{display:block;width:100%;height:100%}
  .ho.tall{page:tall;width:7.9in;height:10.3in}
  .none{font:16px Georgia,serif;color:#3a2a1e;padding:1in}
  .intro{font:14px/1.5 system-ui,sans-serif;max-width:10in;margin:0 auto 6mm;color:#eee}
  @media print{.intro{display:none}}
  @media screen{body{background:#5a4a3a;padding:8mm} .ho{margin:0 auto 8mm;background:#fff}}`;

export function handoutPackPage(list = []){
  const pages = list.map(h => { const svg = handoutSVG(h.id); return svg ? `<section class="ho${isTall(svg) ? ' tall' : ''}" aria-label="${esc(h.title || h.id)}">${fluid(svg)}</section>` : ''; }).filter(Boolean);
  if (!pages.length) return `<section class="ho"><p class="none">No handouts for this session.</p></section>`;
  return `<p class="intro">${pages.length} handout${pages.length > 1 ? 's' : ''}, one to a landscape page with nothing of yours on it, to cut out and pass across the table.</p>${pages.join('')}`;
}
