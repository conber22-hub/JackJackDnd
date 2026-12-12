/* NEXT TIME — the TV at the end of a night: the next session's painted title card in a gilt frame, its hook as a
   teaser, and, if the DM says, when the table meets again ("Friday, 7 PM"). Only the title card and the hook go up:
   both are written to be told to players. A wax seal in the corner; from Gaze 6 the room around it bleeds red.
   Pure: strings only. The screen draws it from the session's number, like a title card (ui/screen.js). */
import { sessionPoster } from './poster.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const f = n => (+n).toFixed(1).replace(/\.0$/, '');

// The session after `cur`, or null when the book is done.
export const nextSession = (sessions, cur) => [...sessions].sort((a, b) => a.n - b.n).find(s => s.n > +cur) || null;

export const nextTimeMessage = (sessions, cur, when = '', gaze = 1) => {
  const s = nextSession(sessions, cur); if (!s) return null;
  return { t:'nextTime', n:s.n, when:String(when || '').replace(/\s+/g, ' ').trim().slice(0, 48), gaze:Math.max(1, Math.min(10, gaze | 0 || 1)) };
};

// Words into lines of about `n` letters.
export function wrap(text, n){
  const out = []; let line = '';
  for (const w of String(text || '').split(/\s+/).filter(Boolean)){
    if (line && (line + ' ' + w).length > n){ out.push(line); line = w; } else line = line ? line + ' ' + w : w;
  }
  if (line) out.push(line);
  return out;
}

const nest = (svg, x, y, w, h) => svg.replace(/^<svg[^>]*>/, tag => `<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="${(/viewBox="([^"]*)"/.exec(tag) || [])[1] || `0 0 ${w} ${h}`}" preserveAspectRatio="xMidYMid slice">`);

// session: { n, title, hook }; m: { when, gaze }.
export function nextTimeSVG(session, m = {}, { w = 1600 } = {}){
  if (!session) return '';
  const W = 1600, H = 900, gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const px = 90, py = 170, pw = 900, ph = Math.round(900 * 9 / 16);
  const poster = nest(sessionPoster(session, { w:1600, h:900 }), px, py, pw, ph);
  const hook = wrap(session.hook, 26).slice(0, 7);
  const hookY = 330, lh = 46;
  const when = String(m.when || '').trim();
  const whenY = hookY + hook.length * lh + 70;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}">
    <defs><radialGradient id="ntG" gradientUnits="userSpaceOnUse" cx="540" cy="440" r="900"><stop offset="0" stop-color="${red ? '#5a1010' : '#3a2618'}"/><stop offset="1" stop-color="#0a0606"/></radialGradient>
      <linearGradient id="ntGilt" gradientUnits="userSpaceOnUse" x1="${px}" y1="${py}" x2="${px + pw}" y2="${py + ph}"><stop offset="0" stop-color="#f0d070"/><stop offset=".45" stop-color="#8a6420"/><stop offset=".7" stop-color="#e8c060"/><stop offset="1" stop-color="#6a4810"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#ntG)"/>
    <g transform="translate(0 70)"><g transform="rotate(-1.5 ${px + pw / 2} ${py + ph / 2})">
      <rect x="${px - 30}" y="${py - 30}" width="${pw + 60}" height="${ph + 60}" fill="#000" opacity=".55" transform="translate(12 16)"/>
      <rect x="${px - 30}" y="${py - 30}" width="${pw + 60}" height="${ph + 60}" fill="url(#ntGilt)"/>
      <rect x="${px - 14}" y="${py - 14}" width="${pw + 28}" height="${ph + 28}" fill="none" stroke="#4a3008" stroke-width="4"/>
      <rect x="${px - 22}" y="${py - 22}" width="${pw + 44}" height="${ph + 44}" fill="none" stroke="#fff0b0" stroke-width="1.5" opacity=".6"/>
      ${poster}
      <rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="none" stroke="#2a1a06" stroke-width="3"/>
    </g>
    <text x="1060" y="230" font-family="Georgia,serif" font-size="30" fill="#c8a060" letter-spacing="6">SESSION ${esc(session.n)}</text>
    <text x="1060" y="290" font-family="Georgia,serif" font-size="68" font-style="italic" fill="#f2e2c0">Next time…</text>
    ${hook.map((l, i) => `<text x="1062" y="${hookY + 34 + i * lh}" font-family="Georgia,serif" font-size="34" fill="${red ? '#f0b0a0' : '#e8d4b0'}">${esc(l)}</text>`).join('')}
    ${when ? `<path d="M1062 ${whenY - 34} h360" stroke="#8a6a3a" stroke-width="2"/><text x="1062" y="${whenY + 6}" font-family="Georgia,serif" font-size="26" font-style="italic" fill="#c8a060">We meet again</text>
      <text x="1062" y="${whenY + 52}" font-family="Georgia,serif" font-size="40" fill="#ffd890">${esc(when)}</text>` : ''}
    <g transform="translate(${px + pw - 10} ${py + ph + 20})"><circle r="48" fill="#000" opacity=".4" transform="translate(5 7)"/>
      <path d="M0 -50 q18 6 30 -6 q6 18 22 22 q-10 14 0 30 q-18 4 -20 22 q-16 -8 -32 4 q-6 -18 -24 -18 q6 -18 -6 -32 q16 -6 18 -22 q14 8 12 0z" fill="#8a1418"/>
      <circle r="30" fill="#a01c20"/><circle r="30" fill="none" stroke="#6a0c10" stroke-width="3"/>
      <path d="M-20 4 q8 -16 20 -6 q12 -10 20 6 q-6 -4 -10 2 l-10 8 l-10 -8 q-4 -6 -10 -2z" fill="#6a0c10"/></g></g>
    ${red ? `<path d="M0 0 H${W}" stroke="#7a0a0a" stroke-width="14"/>${[140, 420, 760, 1180, 1440].map((x, i) => `<path d="M${x} 0 v${30 + i * 13 % 40} q-6 10 0 14 q6 -4 0 -14" stroke="#7a0a0a" stroke-width="7" fill="#7a0a0a"/>`).join('')}` : ''}
    <rect width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="50" opacity=".45"/></svg>`;
}
