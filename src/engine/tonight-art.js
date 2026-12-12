/* TONIGHT — the opening of a night on the TV, like the title before a film: tonight's session painted across the
   whole screen with its own title, "Tonight" and the day and moon in the valley across the top, and along the
   bottom the company, each hero's face in a small gilt medallion with their name beneath (a fallen hero's medallion
   dimmed, a black ribbon over it). From Gaze 6 the top band reads in red, and the Count's eye is open above them.
   Built from what the table already sees (names, faces, the day). Pure: strings only. */
import { sessionPoster } from './poster.js';
import { heroCameoSVG } from './hero-portrait.js';
import { companyMessage } from './company-art.js';
import { moonLine } from './valley-calendar.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const f = n => Math.round(n * 10) / 10;
const nest = (svg, x, y, w, h) => svg.replace(/^<svg[^>]*>/, tag => `<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="${(/viewBox="([^"]*)"/.exec(tag) || [])[1] || `0 0 ${w} ${h}`}" preserveAspectRatio="xMidYMid slice">`);

export const tonightMessage = (n, tokens, o = {}) => ({ ...companyMessage(tokens, o), t:'tonight', n:Number.isInteger(+n) ? +n : 0 });

// Where each medallion sits along the bottom: centred, up to ten.
export function medallionSlots(n, W = 1600){
  const r = n > 7 ? 44 : 54, gap = n > 7 ? 30 : 44, span = n * r * 2 + (n - 1) * gap;
  return Array.from({ length:n }, (_, i) => ({ cx:(W - span) / 2 + r + i * (2 * r + gap), r }));
}

// session: { n, title }; m: tonightMessage().
export function tonightSVG(session, m = {}, { w = 1600 } = {}){
  if (!session) return '';
  const W = 1600, H = 900, heroes = (m.heroes || []).slice(0, 10), gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const day = Number.isFinite(+m.day) && +m.day > 0 ? Math.floor(+m.day) : null;
  const when = day ? `Day ${day}, ${moonLine(day).replace(/^(\w)/, c => c.toLowerCase())}` : '';
  const slots = medallionSlots(heroes.length), cy = 790;
  let meds = '';
  heroes.forEach((h, i) => {
    const { cx, r } = slots[i], P = `tn${i}`;
    let face = ''; try { face = heroCameoSVG(h.look && typeof h.look === 'object' ? h.look : {}, { name:String(h.name || 'Hero'), id:String(h.id || i) }, { plate:false, w:r * 2 }); } catch { face = ''; }
    meds += `<circle cx="${f(cx + 4)}" cy="${f(cy + 6)}" r="${f(r + 10)}" fill="#000" opacity=".55"/><clipPath id="${P}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></clipPath>
      <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#160c0c"/><g clip-path="url(#${P})"${h.dead ? ' opacity=".5"' : ''}>${face ? nest(face, cx - r, cy - r * 1.05, r * 2, r * 2.5) : ''}</g>
      <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r + 4)}" fill="none" stroke="url(#tnGilt)" stroke-width="8"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r + 9)}" fill="none" stroke="#4a3010" stroke-width="2"/>
      ${h.dead ? `<path d="M${f(cx + r * .2)} ${f(cy - r - 8)} L${f(cx + r + 8)} ${f(cy - r * .2)} L${f(cx + r + 8)} ${f(cy + r * .25)} L${f(cx - r * .25)} ${f(cy - r - 8)}Z" fill="#050505"/>` : ''}
      <text x="${f(cx)}" y="${f(cy + r + 34)}" text-anchor="middle" font-family="Georgia,serif" font-size="${heroes.length > 7 ? 18 : 21}" fill="${h.dead ? '#a09080' : '#f2e2c0'}" stroke="#000" stroke-width="3" paint-order="stroke">${esc(h.name)}</text>`;
  });
  const eye = red ? `<g transform="translate(1490 156)"><path d="M-46 0 q46 -30 92 0 q-46 30 -92 0z" fill="#f0d8c0"/><circle r="15" fill="#a01010"/><ellipse rx="4" ry="13" fill="#100"/><path d="M-46 0 q46 -30 92 0" fill="none" stroke="#300" stroke-width="3"/></g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}">
    <defs><linearGradient id="tnTop" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="170"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="tnBot" gradientUnits="userSpaceOnUse" x1="0" y1="${heroes.length ? 640 : 900}" x2="0" y2="900"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></linearGradient>
      <linearGradient id="tnGilt" gradientUnits="userSpaceOnUse" x1="0" y1="${cy - 60}" x2="0" y2="${cy + 60}"><stop offset="0" stop-color="#f4d880"/><stop offset=".5" stop-color="#8a6420"/><stop offset="1" stop-color="#e8c060"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="#050303"/>${nest(sessionPoster(session, { w:1600, h:900 }), 0, heroes.length ? -90 : 0, W, H)}
    <rect width="${W}" height="170" fill="url(#tnTop)"/>${heroes.length ? `<rect y="600" width="${W}" height="300" fill="url(#tnBot)"/>` : ''}
    <text x="1540" y="62" text-anchor="end" font-family="Georgia,serif" font-size="34" letter-spacing="8" fill="${red ? '#e86a5a' : '#e8d0a0'}">TONIGHT</text>
    ${when ? `<text x="1540" y="98" text-anchor="end" font-family="Georgia,serif" font-size="22" font-style="italic" fill="${red ? '#d89080' : '#d8c098'}">${esc(when)}</text>` : ''}
    <path d="M1240 ${when ? 114 : 80} h300" stroke="${red ? '#8a2018' : '#a08050'}" stroke-width="1.5"/>
    ${eye}${meds}</svg>`;
}
