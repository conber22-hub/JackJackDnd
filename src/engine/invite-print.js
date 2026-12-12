/* INVITATIONS — postcards for the next session, to hand round the table at the end of a night or post to the
   friends who play from across the country. Two 6 × 4 inch cards a Letter page, stacked so a long-edge flip lines
   the backs up: on the front the session's painted title card; on the back "You are summoned", its hook, when and
   where (filled in if the DM said, ruled lines if not), a painted stamp of the castle and lines for an address.
   Pure: strings only. */
import { sessionPoster } from './poster.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// The stamp: the castle on its crag under a red moon, perforated edge, a postmark of the valley over one corner.
export function stampSVG(){
  const perf = [];
  for (let i = 0; i <= 10; i++) for (const [x, y] of [[i * 10, 0], [i * 10, 120], [0, i * 12], [100, i * 12]]) perf.push(`<circle cx="${x}" cy="${y}" r="3.2" fill="#fff"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 128" width="1in" height="1.2in">
    <rect x="0" y="0" width="100" height="120" fill="#f2e6cc"/><rect x="7" y="7" width="86" height="106" fill="#3a1a2a"/>
    <circle cx="66" cy="34" r="14" fill="#c83030"/><path d="M7 92 q20 -14 36 -10 l6 -30 l4 -14 l4 14 l2 -8 l3 8 l4 -22 l4 22 l3 -10 l3 10 l6 30 q14 -4 26 8 v25 h-86z" fill="#0c0610"/>
    <path d="M48 62 h2 v4 h-2z M56 58 h2 v4 h-2z" fill="#ffc860"/><text x="50" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#e8d4b0">BAROVIA</text>
    ${perf.join('')}
    <g opacity=".55" transform="translate(68 90) rotate(-14)"><circle r="22" fill="none" stroke="#2a2a3a" stroke-width="2"/><circle r="16" fill="none" stroke="#2a2a3a" stroke-width="1"/>
      <text y="3" text-anchor="middle" font-family="Georgia,serif" font-size="7" fill="#2a2a3a">THE MISTS</text></g></svg>`;
}

export const INVITE_CSS = `@page{size:letter;margin:.5in 1.25in}*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#2a1a10}
.intro{font:14px system-ui,sans-serif;background:#f4ecd8;border:1px solid #c8b080;padding:10px 14px;margin:10px}
@media print{.intro{display:none}}
.pg{page-break-after:always;break-after:page}.pg:last-child{page-break-after:auto;break-after:auto}
.card{width:6in;height:4in;border:1px dashed #999;margin:0 auto .5in;overflow:hidden;position:relative}
.front svg{display:block;width:6in;height:4in}
.back{background:#f6eedc}
.back table.split{width:100%;height:100%;border-collapse:collapse}.back td{vertical-align:top;padding:.2in .2in}
.back td.msg{width:58%;border-right:1px solid #b8a070}
.sum{font-size:22px;font-style:italic;color:#6a1418;margin:0 0 4px}
.hook{font-size:12.5px;line-height:1.35;margin:0 0 8px}
.sess{font-size:11px;letter-spacing:.12em;color:#6a5040;margin:0 0 8px}
.ln{font-size:12px;margin:6px 0 0;border-bottom:1px solid #b8a070;height:20px}.ln b{font-weight:normal;color:#6a5040;font-size:11px}
.sig{font-size:11px;font-style:italic;color:#6a5040;margin-top:10px}
.stampbox{text-align:right;height:1.35in}
.addr{border-bottom:1px solid #8a7050;height:.36in}`;

// session: { n, title, hook }; when, where: strings, or empty for lines to write on; copies: cards (even numbers fill pages).
export function invitePage(session, { when = '', where = '', copies = 2, campaign = 'Curse of Strahd' } = {}){
  if (!session) return '';
  const n = Math.max(2, Math.min(12, (copies | 0) + (copies % 2)));
  const [title, sub] = String(session.title || '').split(/\s+[—–-]\s+/);
  const front = `<div class="card front">${sessionPoster(session, { w:1200, h:800 })}</div>`;
  const line = (label, v) => `<div class="ln"><b>${label}</b> ${esc(v)}</div>`;
  const back = `<div class="card back"><table class="split"><tr><td class="msg">
      <div class="sum">You are summoned.</div>
      <div class="sess">${esc(campaign).toUpperCase()} · SESSION ${esc(session.n)}: ${esc(title)}${sub ? `, ${esc(sub)}` : ''}</div>
      <div class="hook">${esc(session.hook)}</div>
      ${line('When', when)}${line('Where', where)}${line('Bring', '')}
      <div class="sig">Come before the candles burn down. The Mists keep poor time.</div>
    </td><td><div class="stampbox">${stampSVG()}</div>${'<div class="addr"></div>'.repeat(4)}</td></tr></table></div>`;
  const pages = [];
  for (let i = 0; i < n; i += 2) pages.push(`<div class="pg">${front}${front}</div>`, `<div class="pg">${back}${back}</div>`);
  return `<div class="intro">${n} postcards, two to a page. Print on card stock, both sides, flipped on the long edge, so each back lands behind its front. Cut on the dashed lines. Hand them round, or post them to the players at home.</div>${pages.join('')}`;
}
