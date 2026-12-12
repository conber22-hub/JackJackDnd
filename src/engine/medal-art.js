/* ACHIEVEMENTS AS MEDALS — each achievement (data/achievements.js) struck as a medal: its tier's metal (bronze,
   silver, gold) round a field in its group's colour, the group's mark at the centre (crossed blades for fighting,
   a d20 for luck, a road over hills for the road, two clasped hands for people, an eye for odd things), a ring of
   engraving that is the achievement's own, and a ribbon above. Not yet earned: dull and unstruck. Hidden: a dark
   blank with a question. medalSVG(a, { got, size }). Pure: strings only. A 100 by 120 box. */
const f = n => Math.round(n * 10) / 10;
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const hash = t => { let h = 2166136261; for (const c of String(t || '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

export const METAL = { bronze:['#f0b070', '#b06a2a', '#5a3010'], silver:['#ffffff', '#b8bcc4', '#5a5e68'], gold:['#fff0a8', '#e0a830', '#7a5010'] };
export const GROUP = {
  fighting:{ field:'#5a1418', ribbon:['#8a1a1a', '#2a0a0a'] }, luck:{ field:'#1e3a2a', ribbon:['#2a6a3a', '#0e2a14'] },
  'the-road':{ field:'#2a2a1a', ribbon:['#8a7a3a', '#3a3014'] }, people:{ field:'#1e2a4a', ribbon:['#2a4a8a', '#0e1a3a'] },
  odd:{ field:'#2a1a3a', ribbon:['#5a2a7a', '#1e0e2a'] },
};
const MARK = {
  fighting:c => `<path d="M-14 14 L12 -12 L14 -14 L12 -10 L-12 16 Z M14 14 L-12 -12 L-14 -14 L-12 -10 L12 16 Z" fill="${c}"/><path d="M-16 10 L-10 16 M16 10 L10 16" stroke="${c}" stroke-width="3"/><circle cx="-15" cy="15" r="2.5" fill="${c}"/><circle cx="15" cy="15" r="2.5" fill="${c}"/>`,
  luck:c => `<polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="none" stroke="${c}" stroke-width="2.5"/><polygon points="0,-7 7,5 -7,5" fill="${c}"/><path d="M0 -16 L0 -7 M14 -8 L7 5 M-14 -8 L-7 5 M14 8 L7 5 M-14 8 L-7 5 M0 16 L7 5 M0 16 L-7 5" stroke="${c}" stroke-width="1.2"/>`,
  'the-road':c => `<path d="M-17 4 Q-8 -8 0 -2 Q8 -12 17 2 L17 8 L-17 8 Z" fill="${c}" opacity=".55"/><path d="M-3 -2 L3 -2 L9 16 L-9 16 Z" fill="${c}"/><path d="M0 0 L0 3 M0 6 L0 9 M0 12 L0 15" stroke="#000" stroke-width="1.2" opacity=".4"/><circle cx="10" cy="-10" r="4" fill="${c}"/>`,
  people:c => `<circle cx="-8" cy="-9" r="5.5" fill="${c}"/><circle cx="8" cy="-9" r="5.5" fill="${c}"/><path d="M-19 16 Q-19 -1 -8 -1 Q2 -1 3 16 Z M-3 16 Q-2 -1 8 -1 Q19 -1 19 16 Z" fill="${c}"/>`,
  odd:c => `<path d="M-17 0 Q0 -14 17 0 Q0 14 -17 0 Z" fill="none" stroke="${c}" stroke-width="2.5"/><circle r="6" fill="${c}"/><circle r="2.5" fill="#000" opacity=".6"/>${[-12, -6, 0, 6, 12].map(x => `<path d="M${x} -${x === 0 ? 10 : 8} L${x * 1.15} -${x === 0 ? 15 : 12}" stroke="${c}" stroke-width="1.5"/>`).join('')}`,
};
export const MEDAL_GROUPS = Object.keys(GROUP);

let n = 0;
export function medalSVG(a = {}, { got = true, size = 34 } = {}){
  const P = `md${n++}_`, hidden = a.hidden && !got, tier = METAL[a.tier] ? a.tier : 'bronze', [hi, mid, lo] = METAL[tier];
  const G = GROUP[a.group] || GROUP.odd, h = hash(a.id || a.name), mark = MARK[a.group] || MARK.odd;
  // the engraving: a ring of small marks whose count and shape are the achievement's own
  const k = 12 + (h % 4) * 4, style = (h >> 3) % 3;
  const ring = Array.from({ length:k }, (_, i) => { const t = i / k * Math.PI * 2, x = Math.cos(t) * 30, y = Math.sin(t) * 30;
    return style === 0 ? `<circle cx="${f(x)}" cy="${f(y)}" r="1.5"/>` : style === 1 ? `<path d="M${f(x * .93)} ${f(y * .93)} L${f(x * 1.07)} ${f(y * 1.07)}" stroke-width="1.6"/>` : `<path d="M${f(x)} ${f(y - 2)} L${f(x + 2)} ${f(y)} L${f(x)} ${f(y + 2)} L${f(x - 2)} ${f(y)} Z"/>`; }).join('');
  const rb = got ? G.ribbon : ['#3a3430', '#1a1614'];
  const ribbon = `<path d="M30 0 L46 0 L50 44 L38 36 L26 44 Z" fill="${rb[0]}"/><path d="M54 0 L70 0 L74 44 L62 36 L50 44 Z" fill="${rb[1]}"/><path d="M40 0 L60 0 L56 40 L44 40 Z" fill="${rb[0]}" opacity=".85"/>`;
  let face;
  if (hidden) face = `<circle r="40" fill="#1a1614" stroke="#3a3430" stroke-width="5"/><circle r="31" fill="none" stroke="#2a2420" stroke-width="1.5"/><text y="12" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#5a5048">?</text>`;
  else face = `<circle r="40" fill="url(#${P}m)" stroke="${lo}" stroke-width="2"/><circle r="34" fill="${got ? G.field : '#2a2622'}" stroke="${lo}" stroke-width="2"/>
    <g fill="${got ? hi : '#5a544c'}" stroke="${got ? hi : '#5a544c'}" opacity=".8">${ring}</g>
    <g transform="scale(1.2)">${mark(got ? hi : '#6a645c')}</g>
    ${got ? `<path d="M-30 -16 A34 34 0 0 1 -6 -33" fill="none" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>` : ''}`;
  const dull = !got && !hidden;
  return `<svg class="medal" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="${f(size * 100 / 120)}" height="${size}" role="img" aria-label="${esc(hidden ? 'A hidden achievement' : `${a.name || 'An achievement'}${got ? '' : ' (not yet)'}`)}">
    <defs><radialGradient id="${P}m" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${dull ? '#8a847a' : hi}"/><stop offset=".55" stop-color="${dull ? '#5a544c' : mid}"/><stop offset="1" stop-color="${dull ? '#2a2622' : lo}"/></radialGradient></defs>
    ${ribbon}<g transform="translate(50 76)">${face}</g></svg>`;
}
