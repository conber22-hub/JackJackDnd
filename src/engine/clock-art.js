/* THE CAMPAIGN'S CLOCKS, PAINTED (data/campaign.js CLOCKS). Each clock is a dial cut into as many wedges as it has
   steps, filled in its own colour as it ticks, with its own mark at the centre: the Count's goblet for his patience,
   a cyst flower for the Bloom, a torch for the riot, a bell for the abbey, a salt cellar, a whirlpool for the
   Undertow, scales for his price. clockSVG for the Story tab's rows; clockCardSVG for the card when one fills.
   Pure: strings only. */
const f = n => Math.round(n * 100) / 100;
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

export const CLOCK_LOOK = {
  patience:{ col:'#b02a3a', mark:'goblet' }, bloom:{ col:'#8ac040', mark:'cyst' }, riot:{ col:'#e07a2a', mark:'torch' },
  abbey:{ col:'#c8b8e8', mark:'bell' }, salt:{ col:'#e8e4d8', mark:'salt' }, undertow:{ col:'#3a8ad0', mark:'whirl' }, price:{ col:'#d8a840', mark:'scales' },
};
// the centre marks, drawn in a box of -20..20
const MARK = {
  goblet:c => `<path d="M-11 -16 L11 -16 Q11 0 0 4 Q-11 0 -11 -16 Z" fill="${c}"/><path d="M-9 -12 L9 -12 Q8 -2 0 1 Q-8 -2 -9 -12 Z" fill="#5a0a14"/><rect x="-1.5" y="3" width="3" height="10" fill="${c}"/><ellipse cx="0" cy="15" rx="9" ry="3" fill="${c}"/>`,
  cyst:c => `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(${a})" fill="${c}" opacity=".9"/>`).join('')}<circle r="7" fill="#4a1a3a"/><circle r="3.5" fill="#e0a0c0"/>`,
  torch:c => `<rect x="-2.5" y="-2" width="5" height="18" rx="1" fill="#6a4a2a"/><path d="M0 -18 Q10 -8 6 0 Q2 4 0 -2 Q-2 4 -6 0 Q-10 -8 0 -18 Z" fill="${c}"/><path d="M0 -10 Q4 -4 2 0 Q0 2 -2 0 Q-4 -4 0 -10 Z" fill="#ffe0a0"/>`,
  bell:c => `<path d="M-12 8 Q-12 -14 0 -15 Q12 -14 12 8 L15 11 L-15 11 Z" fill="${c}"/><circle cy="14" r="3" fill="${c}"/><rect x="-2" y="-19" width="4" height="5" fill="${c}"/>`,
  salt:c => `<path d="M-8 -10 L8 -10 L10 14 L-10 14 Z" fill="${c}"/><ellipse cy="-10" rx="8" ry="3" fill="#a8a49a"/>${[-4, 0, 4].map(x => `<circle cx="${x}" cy="-13" r="1.2" fill="#3a3630"/>`).join('')}${[[13, 12], [16, 9], [14, 15]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2.5" height="2.5" fill="${c}"/>`).join('')}`,
  whirl:c => `<path d="M0 0 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a9 9 0 1 1 18 0 a13 13 0 1 1 -26 0 a17 17 0 1 1 34 0" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  scales:c => `<rect x="-1.5" y="-16" width="3" height="28" fill="${c}"/><rect x="-16" y="-14" width="32" height="2.5" fill="${c}"/><path d="M-14 -12 L-19 0 L-9 0 Z M14 -12 L9 2 L19 2 Z" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M-20 0 Q-14 6 -8 0 Z M8 2 Q14 8 20 2 Z" fill="${c}"/><rect x="-8" y="12" width="16" height="3" fill="${c}"/>`,
};
export const CLOCK_MARKS = Object.keys(MARK);

// The dial alone, centred on 0,0 with radius 40
function dial(c, filled, P){
  const L = CLOCK_LOOK[c.id] || { col:'#c8a868', mark:null }, max = Math.max(1, c.max | 0), on = Math.max(0, Math.min(max, filled | 0));
  const full = on >= max, r = 40, ri = 15;
  let s = `<circle r="${r + 4}" fill="#16110d" stroke="#5a4630" stroke-width="3"/>`;
  for (let i = 0; i < max; i++){
    const a0 = (i / max) * Math.PI * 2 - Math.PI / 2, a1 = ((i + 1) / max) * Math.PI * 2 - Math.PI / 2, big = a1 - a0 > Math.PI ? 1 : 0;
    const p = (rr, a) => `${f(Math.cos(a) * rr)} ${f(Math.sin(a) * rr)}`;
    s += `<path d="M${p(ri, a0)} L${p(r, a0)} A${r} ${r} 0 ${big} 1 ${p(r, a1)} L${p(ri, a1)} A${ri} ${ri} 0 ${big} 0 ${p(ri, a0)} Z" fill="${i < on ? `url(#${P}w)` : '#241a14'}" stroke="#0c0806" stroke-width="2.5"/>`;
  }
  s += `<circle r="${r + 1}" fill="none" stroke="${full ? L.col : '#8a7050'}" stroke-width="${full ? 3 : 1.5}" opacity="${full ? 1 : .6}"/>`;
  s += `<circle r="${ri - 1}" fill="#0c0806"/>`;
  const mk = MARK[L.mark];
  if (mk) s += `<g transform="scale(.6)" opacity="${on ? 1 : .55}">${mk(on ? L.col : '#6a5a44')}</g>`;
  return { s, col:L.col, full };
}
const grad = (P, col) => `<defs><radialGradient id="${P}w" cx="0" cy="0" r="44" gradientUnits="userSpaceOnUse"><stop offset=".3" stop-color="${col}" stop-opacity=".7"/><stop offset="1" stop-color="${col}"/></radialGradient>
  <radialGradient id="${P}h"><stop offset="0" stop-color="${col}" stop-opacity=".45"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>`;

let n = 0;
export function clockSVG(c, filled = 0, { size = 34 } = {}){
  const P = `ck${n++}_`, d = dial(c || {}, filled, P);
  return `<svg class="clk-dial" xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100" width="${size}" height="${size}" role="img" aria-label="${esc(c?.label || 'Clock')}: ${filled | 0} of ${c?.max | 0}">${grad(P, d.col)}${d.full ? `<circle r="50" fill="url(#${P}h)"/>` : ''}${d.s}</svg>`;
}
// The card when a clock fills: the dial big and glowing in the dark, its name under it
export function clockCardSVG(c, filled = c?.max, { w = 640 } = {}){
  const P = `cc${n++}_`, d = dial(c || {}, filled, P), h = Math.round(w / 2);
  const rays = Array.from({ length:12 }, (_, i) => `<path d="M0 0 L${f(Math.cos(i * Math.PI / 6 - .06) * 220)} ${f(Math.sin(i * Math.PI / 6 - .06) * 220)} L${f(Math.cos(i * Math.PI / 6 + .06) * 220)} ${f(Math.sin(i * Math.PI / 6 + .06) * 220)} Z" fill="${d.col}" opacity=".05"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${h}" role="img" aria-label="${esc(c?.label || 'A clock')}">${grad(P, d.col)}
    <rect width="640" height="320" fill="#0c0806"/><g transform="translate(320 140)">${rays}<circle r="120" fill="url(#${P}h)"/><g transform="scale(2.3)">${d.s}</g></g>
    <text x="320" y="300" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="2" fill="${d.col}">${esc(String(c?.label || '').toUpperCase())}</text>
    <rect x="4" y="4" width="632" height="312" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}
