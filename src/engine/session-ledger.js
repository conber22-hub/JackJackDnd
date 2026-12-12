// 🖨 The night's ledger: one Letter page for the DM to fill in by hand while a session is played at the real table,
// so nothing has to be typed in until afterwards. A painted strip of the session's title card on top (poster.js),
// then: the date and who sat at the table (the heroes' names already written in), the Count's Gaze where it started
// (ringed) and ten blank rings to mark where it ended, the seven clocks as dials with what is already filled shaded
// and the rest to pencil, all eighteen faces with a box to tick for each one met, every valley place with a box,
// and ruled lines for what was found and lost, who fell or changed, loose threads, and one line of "last time" to
// read aloud next week. Blank (no session) prints the same page with the title left to write. Pure: strings only.
import { sessionPoster } from './poster.js';
import { portraitSVG } from './portrait.js';
import { paperDialSVG } from './tracker-print.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// A small round face for the tick list
export const faceDot = id => portraitSVG(id, { w:44, h:44, plate:false }).replace('viewBox="0 0 400 500"', 'viewBox="90 92 220 220" preserveAspectRatio="xMidYMid slice"');

// Ten rings for the Gaze, the one at `at` filled
export function gazeRings(at = 0){
  return `<span class="rings">${Array.from({ length:10 }, (_, i) => `<span class="rg${i + 1 === at ? ' on' : ''}">${i + 1}</span>`).join('')}</span>`;
}

const lines = n => `<div class="ruled">${'<i></i>'.repeat(n)}</div>`;

export const LEDGER_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:10.5px/1.3 Georgia,serif;color:#1a1410}
  .intro{font:13px/1.4 Georgia,serif;padding:10px 14px;background:#f2ead8;border-bottom:1px solid #c8b898}
  @media print{.intro{display:none}}
  .pg{width:8.5in;height:11in;padding:.32in .38in;background:#fbf6ea;overflow:hidden;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  .top{display:flex;gap:.2in;align-items:stretch}
  .poster{width:2.9in;height:1.63in;flex:none;border:1.5px solid #3a2a1e;overflow:hidden;background:#1a1014} .poster svg{width:2.9in;height:1.63in;display:block}
  .tt{flex:1;display:flex;flex-direction:column} .tt small{font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#7a1010}
  .tt h1{margin:1px 0 6px;font-size:19px;line-height:1.15;color:#2a0a0a} .tt .ln{border-bottom:1px solid #7a6a58;height:24px;margin-bottom:4px}
  h2{font-size:11px;text-transform:uppercase;letter-spacing:.8px;color:#5a1010;margin:9px 0 4px;border-bottom:1px solid #c8a868}
  .row{display:flex;gap:.22in} .col{flex:1}
  .fill{display:flex;align-items:flex-end;gap:5px;margin:3px 0} .fill span{white-space:nowrap} .fill b{flex:1;border-bottom:.8px solid #7a6a58;height:13px}
  .heroes{display:flex;flex-wrap:wrap;gap:3px 10px} .hero{display:flex;gap:4px;align-items:center;width:2.3in} .hero i{flex:1;border-bottom:.8px solid #7a6a58;height:13px}
  .box{display:inline-block;width:10px;height:10px;border:1px solid #3a2a1e;background:#fff;vertical-align:middle;flex:none}
  .rings{display:inline-block;vertical-align:middle;white-space:nowrap} .rg{display:inline-block;width:19px;height:19px;line-height:17px;margin-right:3px;border-radius:50%;border:1px solid #5a1010;font-size:8.5px;text-align:center;color:#7a1010;background:#fff}
  .rg.on{background:#7a1010;color:#fff;font-weight:bold}
  .gz{display:flex;gap:10px;align-items:center} .gz span.l{font-style:italic;color:#5a4a3a}
  .clocks{display:flex;gap:4px;justify-content:space-between} .ck{width:.98in;text-align:center;font-size:8px;line-height:1.1;color:#3a2a1e} .ck svg{width:.66in;height:.66in;display:block;margin:0 auto 1px}
  .faces{display:flex;flex-wrap:wrap;gap:5px 4px} .fc{width:1.22in;display:flex;align-items:center;gap:4px;font-size:8.6px;line-height:1.1}
  .fc svg{width:.36in;height:.36in;border-radius:50%;border:1px solid #8a6a2a;flex:none}
  .places{columns:3;column-gap:.15in;font-size:9.5px} .places div{margin:1.5px 0;break-inside:avoid}
  .ruled i{display:block;border-bottom:.8px solid #b8a890;height:22px}
  .ft{font-size:8.5px;color:#7a6a58;font-style:italic;margin-top:5px;text-align:center}
  @page{size:letter;margin:0}`;

// One ledger page. session: { n, title } or null for a blank one.
export function ledgerPage({ session = null, heroes = [], gaze = 0, clocks = [], filled = {}, cast = [], places = [] } = {}){
  const dateRows = ['Played on', 'In the valley, day', 'Weather'].map(l => `<div class="fill"><span>${l}</span><b></b></div>`).join('');
  const head = session
    ? `<div class="top"><div class="poster">${sessionPoster(session, { w:1600, h:900 })}</div><div class="tt"><small>The night's ledger · Session ${esc(session.n)}</small><h1>${esc(session.title)}</h1>${dateRows}</div></div>`
    : `<div class="top"><div class="tt"><small>The night's ledger · Session ____</small><div class="ln"></div>${dateRows}</div></div>`;
  const names = [...heroes.filter(Boolean)];
  while (names.length < 6) names.push('');
  const heroRows = names.slice(0, 8).map(n => `<div class="hero"><span class="box"></span>${n ? `<span>${esc(n)}</span>` : ''}<i></i></div>`).join('');
  const dials = clocks.map(c => `<div class="ck">${paperDialSVG(c, filled[c.id] ?? c.start ?? 0, { size:64 })}${esc(c.label)}</div>`).join('');
  const faces = cast.map(c => `<div class="fc"><span class="box"></span>${faceDot(c.id)}<span>${esc(c.name.replace(/,.*$/, '').replace(/\s*\(.*\)$/, ''))}</span></div>`).join('');
  const where = places.map(p => `<div><span class="box"></span> ${esc(p.name)}</div>`).join('');
  return `<div class="pg">${head}
    <h2>At the table (tick who came; the line is for who played them)</h2><div class="heroes">${heroRows}</div>
    <h2>The Count's Gaze</h2><div class="gz"><span class="l">Began at</span>${gazeRings(gaze)}<span class="l">Ended at</span>${gazeRings(0)}</div>
    <h2>The clocks (shaded is already filled; pencil in what ticks tonight)</h2><div class="clocks">${dials}</div>
    <h2>Faces met tonight</h2><div class="faces">${faces}</div>
    <h2>Where they went</h2><div class="places">${where}</div>
    <div class="row"><div class="col"><h2>Found, bought, lost</h2>${lines(5)}</div><div class="col"><h2>Who fell, who changed</h2>${lines(5)}</div></div>
    <div class="row"><div class="col"><h2>Loose threads for next time</h2>${lines(4)}</div><div class="col"><h2>What the Count now knows</h2>${lines(4)}</div></div>
    <h2>Last time, in one breath (read it aloud next session)</h2>${lines(2)}
    <div class="ft">Type it into the Story tab's session notes afterwards, or keep the page in a folder with the rest.</div></div>`;
}

export function ledgerDoc(opts = {}){
  return `<div class="intro">One page to fill in by hand during the session${opts.session ? ` (session ${esc(opts.session.n)})` : ''}. Print on Letter.</div>${ledgerPage(opts)}`;
}
