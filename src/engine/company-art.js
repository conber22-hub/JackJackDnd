/* THE COMPANY ON THE TV — the heroes as a gallery of portraits on a dark wall, for the start of a night or the end of
   one: each hero's own painted face (engine/hero-portrait.js) in an oval gilt frame with a brass plate beneath (their
   name, their calling and level), candles in sconces between the frames, red damask above dark wood panelling, and
   the day in the valley over it all. A hero who has fallen keeps their frame, with a black ribbon across its corner
   and "Fallen" on the plate. From Gaze 6 the candlelight goes red and, high in the shadow of the moulding, two eyes
   watch the gallery. Up to five a row; six to ten make two rows.
   companyMessage() is what goes to the screen (names, callings, looks, who has fallen: what the table already sees).
   Pure: no DOM. */
import { heroCameoSVG } from './hero-portrait.js';

const f = n => Math.round(n * 10) / 10;
const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const clip = (s, n) => { s = String(s ?? '').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
export const COMPANY_MAX = 10;

// The heroes on the map → what the screen needs. tokens: state.tokens; lookOf(t): the hero's look.
export function companyMessage(tokens = [], { day = null, gaze = 1, lookOf = t => t.look || {} } = {}){
  const heroes = (tokens || []).filter(t => t && t.kind === 'pc').slice(0, COMPANY_MAX)
    .map(t => ({ id:String(t.id || t.name || ''), name:clip(t.name || 'Hero', 28), cls:clip(t.cls || '', 40), look:lookOf(t) || {}, dead:!!t.dead }));
  return { t:'company', heroes, day:Number.isFinite(+day) && +day > 0 ? Math.floor(+day) : null, gaze:Math.max(1, Math.min(10, Math.round(+gaze) || 1)) };
}

// Where each frame hangs: one row of up to five, or two rows.
export function frameSlots(n){
  const W = 1600, rows = n > 5 ? 2 : 1, per = rows === 2 ? Math.ceil(n / 2) : n, fw = rows === 2 ? 170 : 230, fh = fw * 1.25;
  const gap = Math.min(110, (W - 160 - per * fw) / Math.max(1, per - 1 || 1));
  return Array.from({ length:n }, (_, i) => {
    const row = rows === 2 ? (i < per ? 0 : 1) : 0, inRow = row ? n - per : per, k = row ? i - per : i;
    const span = inRow * fw + (inRow - 1) * gap, x = (W - span) / 2 + k * (fw + gap);
    return { x, y:rows === 2 ? (row ? 505 : 178) : 250, w:fw, h:fh };
  });
}

// A whole SVG nested at (x, y), w × h, filling the space (its own size and label dropped, its viewBox kept).
const nest = (svg, x, y, w, h) => svg.replace(/^<svg[^>]*>/, tag => `<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="${(/viewBox="([^"]*)"/.exec(tag) || [])[1] || '0 0 400 500'}" preserveAspectRatio="xMidYMid slice">`);

/* The painting, 1600 × 900. m: { heroes, day, gaze }. */
export function companySVG(m = {}, { w = 1600 } = {}){
  const heroes = Array.isArray(m.heroes) ? m.heroes.slice(0, COMPANY_MAX) : [], gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const W = 1600, H = 900, flame = red ? '#ff5a3a' : '#ffc860', glow = red ? '#c02818' : '#ffb040', slots = frameSlots(heroes.length);
  let s = `<defs>
    <linearGradient id="coWall" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="640"><stop offset="0" stop-color="#1a0608"/><stop offset=".55" stop-color="#3a0e12"/><stop offset="1" stop-color="#24080a"/></linearGradient>
    <linearGradient id="coWood" gradientUnits="userSpaceOnUse" x1="0" y1="640" x2="0" y2="${H}"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#120a06"/></linearGradient>
    <linearGradient id="coGilt" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1600" y2="900"><stop offset="0" stop-color="#f4d88a"/><stop offset=".3" stop-color="#9a6a24"/><stop offset=".55" stop-color="#e8c470"/><stop offset=".8" stop-color="#7a5018"/><stop offset="1" stop-color="#d8b060"/></linearGradient>
    <linearGradient id="coBrass" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="900"><stop offset="0" stop-color="#c8a050"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
    <radialGradient id="coGlow"><stop offset="0" stop-color="${glow}" stop-opacity=".5"/><stop offset=".4" stop-color="${glow}" stop-opacity=".14"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    <radialGradient id="coDark" gradientUnits="userSpaceOnUse" cx="800" cy="420" r="980"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
    <pattern id="coDamask" patternUnits="userSpaceOnUse" width="64" height="80"><path d="M32 6 C44 20 44 32 32 40 C20 32 20 20 32 6Z M32 40 C40 50 40 62 32 74 C24 62 24 50 32 40Z M0 40 C8 34 8 26 0 20 M64 40 C56 34 56 26 64 20" fill="none" stroke="#5a1a1e" stroke-width="2.2" opacity=".55"/><circle cx="32" cy="40" r="3" fill="#5a1a1e" opacity=".6"/></pattern>
  </defs>
  <rect width="${W}" height="640" fill="url(#coWall)"/><rect width="${W}" height="640" fill="url(#coDamask)"/>
  <rect y="0" width="${W}" height="54" fill="#140806"/><rect y="50" width="${W}" height="10" fill="#4a2c18"/><rect y="60" width="${W}" height="4" fill="#0a0403"/>
  <rect y="640" width="${W}" height="${H - 640}" fill="url(#coWood)"/><rect y="632" width="${W}" height="14" fill="#5a3820"/><rect y="646" width="${W}" height="3" fill="#0a0604"/>`;
  for (let x = 40; x < W; x += 260) s += `<rect x="${x}" y="676" width="220" height="190" rx="4" fill="none" stroke="#1a0e08" stroke-width="5"/><rect x="${x + 6}" y="682" width="208" height="178" rx="3" fill="none" stroke="#5a3a22" stroke-width="1.5" opacity=".6"/>`;
  // candles between and beside the frames
  const lights = [];
  if (slots.length){
    const byRow = {}; slots.forEach(sl => (byRow[sl.y] ||= []).push(sl));
    for (const row of Object.values(byRow)){
      const y = row[0].y + row[0].h * .45;
      lights.push([row[0].x - 58, y]); row.forEach((sl, i) => { if (i < row.length - 1) lights.push([(sl.x + sl.w + row[i + 1].x) / 2, y]); }); lights.push([row[row.length - 1].x + row[row.length - 1].w + 58, y]);
    }
  } else lights.push([600, 380], [1000, 380]);
  for (const [x, y] of lights) s += `<circle cx="${f(x)}" cy="${f(y - 30)}" r="190" fill="url(#coGlow)"/>`;
  // the frames, the faces and the plates
  heroes.forEach((h, i) => {
    const { x, y, w:fw, h:fh } = slots[i], cx = x + fw / 2, cy = y + fh / 2, rx = fw / 2, ry = fh / 2, P = `co${i}`;
    let face = '';
    try { face = heroCameoSVG(h.look && typeof h.look === 'object' ? h.look : {}, { name:String(h.name || 'Hero'), id:String(h.id || h.name || i) }, { plate:false, w:fw }); } catch { face = ''; }
    s += `<ellipse cx="${f(cx + 6)}" cy="${f(cy + 10)}" rx="${f(rx + 18)}" ry="${f(ry + 18)}" fill="#000" opacity=".55"/>
      <clipPath id="${P}c"><ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx - 4)}" ry="${f(ry - 4)}"/></clipPath>
      <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="#120a0a"/>
      <g clip-path="url(#${P}c)"${h.dead ? ' opacity=".72"' : ''}>${face ? nest(face, x, y, fw, fh) : ''}<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="#000" stroke-width="26" opacity=".35"/></g>
      <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx + 7)}" ry="${f(ry + 7)}" fill="none" stroke="url(#coGilt)" stroke-width="18"/>
      <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx + 15)}" ry="${f(ry + 15)}" fill="none" stroke="#5a3a10" stroke-width="2.5"/>
      <ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="#3a2408" stroke-width="2"/>
      <path d="M${f(cx - 14)} ${f(y - 14)} q14 -22 28 0 q-14 10 -28 0Z" fill="url(#coGilt)"/><circle cx="${f(cx)}" cy="${f(y - 18)}" r="5" fill="#f4d88a"/>`;
    for (let k = 0; k < 16; k++){ const a = k / 16 * Math.PI * 2; s += `<circle cx="${f(cx + Math.cos(a) * (rx + 7))}" cy="${f(cy + Math.sin(a) * (ry + 7))}" r="3" fill="#f8e4a0" opacity=".55"/>`; }
    if (h.dead) s += `<path d="M${f(x + fw - 54)} ${f(y - 6)} L${f(x + fw + 14)} ${f(y + 62)} L${f(x + fw + 14)} ${f(y + 92)} L${f(x + fw - 84)} ${f(y - 6)}Z" fill="#050505" opacity=".92"/><path d="M${f(x + fw - 30)} ${f(y + 30)} l-16 34 l14 -6 l8 14Z M${f(x + fw - 30)} ${f(y + 30)} l14 32 l-14 -4 l-6 14Z" fill="#0a0a0a"/>`;
    const pw = Math.max(fw * .9, 170), py = y + fh + 26;
    s += `<rect x="${f(cx - pw / 2)}" y="${f(py)}" width="${f(pw)}" height="${h.cls || h.dead ? 64 : 44}" rx="5" fill="url(#coBrass)" stroke="#4a3010" stroke-width="2"/>
      <circle cx="${f(cx - pw / 2 + 9)}" cy="${f(py + 10)}" r="2.5" fill="#4a3010"/><circle cx="${f(cx + pw / 2 - 9)}" cy="${f(py + 10)}" r="2.5" fill="#4a3010"/>
      <text x="${f(cx)}" y="${f(py + 28)}" font-family="Georgia,serif" font-size="${String(h.name || '').length > 16 ? 20 : 25}" font-weight="bold" text-anchor="middle" fill="#2a1804">${esc(h.name || 'Hero')}</text>
      ${h.cls || h.dead ? `<text x="${f(cx)}" y="${f(py + 52)}" font-family="Georgia,serif" font-size="16" font-style="italic" text-anchor="middle" fill="#3a2408">${h.dead ? 'Fallen' : esc(h.cls)}</text>` : ''}`;
  });
  for (const [x, y] of lights){
    s += `<path d="M${f(x - 22)} ${f(y + 30)} q22 18 44 0 l-6 -6 h-32Z" fill="url(#coBrass)"/><rect x="${f(x - 4)}" y="${f(y + 30)}" width="8" height="40" fill="#6a4818"/><path d="M${f(x - 10)} ${f(y + 70)} h20 l-10 14Z" fill="#6a4818"/>
      <rect x="${f(x - 7)}" y="${f(y - 14)}" width="14" height="40" rx="3" fill="#efe4cc"/><path d="M${f(x - 7)} ${f(y - 10)} q4 8 0 16" stroke="#d8ccb0" stroke-width="3" fill="none"/>
      <path d="M${f(x)} ${f(y - 46)} q11 18 0 30 q-11 -12 0 -30Z" fill="${flame}"/><path d="M${f(x)} ${f(y - 34)} q5 9 0 15 q-5 -6 0 -15Z" fill="#fff4c8"/>`;
  }
  if (red) s += `<g opacity="${f(.35 + (gaze - 6) * .12)}"><ellipse cx="770" cy="34" rx="12" ry="4" fill="#ff2a1a"/><ellipse cx="830" cy="34" rx="12" ry="4" fill="#ff2a1a"/><circle cx="770" cy="34" r="2" fill="#200"/><circle cx="830" cy="34" r="2" fill="#200"/></g>`;
  s += `<rect width="${W}" height="${H}" fill="url(#coDark)"/>`;
  s += `<text x="800" y="${heroes.length > 5 ? 100 : 150}" font-family="Georgia,serif" font-size="56" text-anchor="middle" fill="#efdcb0" letter-spacing="4" font-variant="small-caps">The Company</text>`;
  if (m.day) s += `<text x="800" y="${heroes.length > 5 ? 134 : 190}" font-family="Georgia,serif" font-size="24" font-style="italic" text-anchor="middle" fill="#c8a880">Day ${Math.floor(+m.day)} in the valley</text>`;
  if (!heroes.length) s += `<text x="800" y="420" font-family="Georgia,serif" font-size="30" font-style="italic" text-anchor="middle" fill="#b89878">The frames are waiting.</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${f(w * H / W)}" role="img" aria-label="The company">${s}</svg>`;
}

// The same gallery on paper, a landscape Letter page to prop up by the table or tape inside the DM's screen.
export const COMPANY_PRINT_CSS = `@page{size:letter landscape;margin:.3in}body{margin:0;background:#fff}
.intro{font:13px system-ui,sans-serif;background:#f4eee0;border:1px solid #c8b890;padding:8px 12px;margin:8px}@media print{.intro{display:none}}
.co{width:10.4in}.co svg{width:100%;height:auto;display:block;border:3px solid #3a2410}
.cap{font:italic 11px Georgia,serif;color:#5a4028;text-align:center;margin-top:4px}`;
export function companyPrintPage(m = {}){
  return `<div class="intro">The company's portraits on one landscape page. Print in colour; turn on background graphics if the wall prints white.</div>
<div class="co">${companySVG(m, { w:1600 })}</div><div class="cap">${(m.heroes || []).length ? esc((m.heroes || []).map(h => h.name).join(', ')) : 'The frames are waiting.'}</div>`;
}
