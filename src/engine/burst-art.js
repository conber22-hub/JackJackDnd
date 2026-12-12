/* BLASTS, PAINTED — when a creature or a trap fills an area (a dragon's breath, a fireball, a burst of rot, a
   thunderclap), the card shows it going off: the blast in the shape and colour of its damage (fire billowing up,
   cold as shards of ice, lightning forking from the centre, acid splashing and dripping, poison rolling out as a
   green cloud, necrotic tendrils, radiant rays, thunder in rings of shock, psychic as a pink spiral, force as blue
   shards, stones and spikes and blades for the rest), its reach in feet, and the ones it caught standing round it:
   those who failed the save thrown back and lit in its colour, those who saved down behind their arms.
   burstSVG({ ty, ft, n, s }, { w }). Pure: strings only. 640 by 280. */
export const BURST_TYPES = ['acid', 'bludgeoning', 'cold', 'fire', 'force', 'lightning', 'necrotic', 'piercing', 'poison', 'psychic', 'radiant', 'slashing', 'thunder'];
const COL = { acid:['#9ad040', '#3a6a10'], bludgeoning:['#9a8a76', '#3a2e24'], cold:['#b8e8ff', '#3a7ab0'], fire:['#ffb040', '#c03010'], force:['#90a8ff', '#3040c0'], lightning:['#f0f0ff', '#7a8aff'], necrotic:['#a070c0', '#2a0a3a'], piercing:['#d0d0d8', '#5a5a6a'], poison:['#80c060', '#2a5a20'], psychic:['#ff90d0', '#a02a80'], radiant:['#fff0a0', '#e0a020'], slashing:['#e0e0e8', '#8a2a2a'], thunder:['#c8d0e8', '#4a5a8a'] };
const f = v => Math.round(v * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 11; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const hash = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
let n = 0;
const CX = 320, CY = 190;

const BLAST = {
  fire:(P, r, [l, d]) => `${Array.from({ length:11 }, (_, i) => { const x = CX - 120 + i * 24 + (r() - .5) * 10, h = 70 + r() * 80 - Math.abs(i - 5) * 10; return `<path d="M${f(x - 22)} ${CY + 10} Q${f(x - 26)} ${f(CY - h * .5)} ${f(x + (r() - .5) * 16)} ${f(CY - h)} Q${f(x + 26)} ${f(CY - h * .5)} ${f(x + 22)} ${CY + 10} Z" fill="${i % 2 ? d : l}" opacity=".85"/>`; }).join('')}
    ${Array.from({ length:7 }, (_, i) => `<path d="M${CX - 60 + i * 20} ${CY + 6} Q${CX - 66 + i * 20} ${CY - 30} ${CX - 58 + i * 20} ${CY - 50 - (i % 3) * 14} Q${CX - 48 + i * 20} ${CY - 30} ${CX - 50 + i * 20} ${CY + 6} Z" fill="#fff4c0" opacity=".8"/>`).join('')}
    ${Array.from({ length:18 }, () => `<circle cx="${f(CX + (r() - .5) * 300)}" cy="${f(CY - 40 - r() * 120)}" r="${f(1 + r() * 2)}" fill="${l}"/>`).join('')}`,
  cold:(P, r, [l, d]) => `${Array.from({ length:16 }, (_, i) => { const a = Math.PI * (1.05 + i * .06), len = 60 + r() * 90, x = CX + Math.cos(a) * len, y = CY + Math.sin(a) * len * .8, b = 8 + r() * 6;
    return `<path d="M${f(CX + Math.cos(a + Math.PI / 2) * b)} ${f(CY + Math.sin(a + Math.PI / 2) * b)} L${f(x)} ${f(y)} L${f(CX - Math.cos(a + Math.PI / 2) * b)} ${f(CY - Math.sin(a + Math.PI / 2) * b)} Z" fill="${i % 2 ? l : d}" stroke="#fff" stroke-width="1" opacity=".9"/>`; }).join('')}
    ${Array.from({ length:24 }, () => { const x = CX + (r() - .5) * 420, y = 30 + r() * 180; return `<path d="M${f(x - 4)} ${f(y)} H${f(x + 4)} M${f(x)} ${f(y - 4)} V${f(y + 4)}" stroke="#e8f8ff" stroke-width="1.5" opacity=".7"/>`; }).join('')}<ellipse cx="${CX}" cy="${CY + 10}" rx="200" ry="22" fill="${l}" opacity=".35"/>`,
  lightning:(P, r, [l, d]) => `${Array.from({ length:7 }, (_, i) => { let x = CX, y = CY - 10, s = `M${x} ${y}`; const a = Math.PI * (1.1 + i * .13); for (let k = 0; k < 6; k++){ x += Math.cos(a) * 30 + (r() - .5) * 30; y += Math.sin(a) * 24 + (r() - .5) * 20; s += ` L${f(x)} ${f(y)}`; }
    return `<path d="${s}" stroke="${d}" stroke-width="9" fill="none" opacity=".5"/><path d="${s}" stroke="${l}" stroke-width="3" fill="none"/>`; }).join('')}<circle cx="${CX}" cy="${CY - 10}" r="40" fill="url(#${P}c)"/>`,
  acid:(P, r, [l, d]) => `<ellipse cx="${CX}" cy="${CY + 10}" rx="150" ry="20" fill="${d}" opacity=".8"/>${Array.from({ length:14 }, (_, i) => { const a = Math.PI * (1.08 + i * .06), len = 60 + r() * 80, x = CX + Math.cos(a) * len, y = CY + Math.sin(a) * len;
    return `<path d="M${CX} ${CY} Q${f((CX + x) / 2 + (r() - .5) * 30)} ${f(y - 20)} ${f(x)} ${f(y)}" stroke="${l}" stroke-width="${f(4 + r() * 5)}" fill="none" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(5 + r() * 5)}" fill="${l}"/><path d="M${f(x)} ${f(y + 4)} v${f(8 + r() * 12)}" stroke="${l}" stroke-width="3" stroke-linecap="round"/>`; }).join('')}
    ${Array.from({ length:6 }, () => `<path d="M${f(CX + (r() - .5) * 220)} ${CY + 2} q4 -14 8 0" stroke="#e0ffa0" stroke-width="2" fill="none" opacity=".7"/>`).join('')}`,
  poison:(P, r, [l, d]) => `${Array.from({ length:16 }, (_, i) => `<circle cx="${f(CX + (r() - .5) * 360)}" cy="${f(CY - 20 - r() * 90)}" r="${f(30 + r() * 40)}" fill="${i % 3 ? l : d}" opacity="${f(.18 + r() * .2)}"/>`).join('')}
    ${Array.from({ length:5 }, (_, i) => `<path d="M${CX - 150 + i * 70} ${CY - 60} q20 -20 40 0 q20 20 40 0" stroke="${l}" stroke-width="2" fill="none" opacity=".5"/>`).join('')}<circle cx="${CX}" cy="${CY - 40}" r="80" fill="url(#${P}c)" opacity=".7"/>`,
  necrotic:(P, r, [l, d]) => `<ellipse cx="${CX}" cy="${CY + 8}" rx="140" ry="18" fill="#0a0410"/>${Array.from({ length:12 }, (_, i) => { const x0 = CX - 110 + i * 20, x1 = CX - 220 + i * 40 + (r() - .5) * 30, y1 = CY - 60 - r() * 90;
    return `<path d="M${x0} ${CY + 6} C${f(x0 + (r() - .5) * 60)} ${f(CY - 40)} ${f(x1 + (r() - .5) * 60)} ${f(y1 + 40)} ${f(x1)} ${f(y1)}" stroke="${i % 2 ? d : l}" stroke-width="${f(3 + r() * 5)}" fill="none" stroke-linecap="round" opacity=".85"/>`; }).join('')}
    ${Array.from({ length:5 }, () => { const x = CX + (r() - .5) * 200, y = CY - 40 - r() * 80; return `<circle cx="${f(x)}" cy="${f(y)}" r="2.5" fill="#d0a0ff"/>`; }).join('')}`,
  radiant:(P, r, [l, d]) => `${Array.from({ length:24 }, (_, i) => { const a = Math.PI * 2 * i / 24, len = i % 2 ? 140 : 220; return `<path d="M${CX} ${CY - 30} L${f(CX + Math.cos(a - .05) * len)} ${f(CY - 30 + Math.sin(a - .05) * len * .7)} L${f(CX + Math.cos(a + .05) * len)} ${f(CY - 30 + Math.sin(a + .05) * len * .7)} Z" fill="${i % 2 ? d : l}" opacity=".45"/>`; }).join('')}
    <circle cx="${CX}" cy="${CY - 30}" r="90" fill="url(#${P}c)"/><circle cx="${CX}" cy="${CY - 30}" r="22" fill="#fffbe0"/>`,
  thunder:(P, r, [l, d]) => `${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${CX}" cy="${CY}" rx="${40 + i * 50}" ry="${14 + i * 14}" fill="none" stroke="${i % 2 ? d : l}" stroke-width="${6 - i}" opacity="${f(.9 - i * .15)}"/>`).join('')}
    ${Array.from({ length:12 }, () => { const x = CX + (r() - .5) * 300, y = CY - r() * 20; return `<path d="M${f(x)} ${f(y)} l${f((r() - .5) * 10)} -${f(6 + r() * 10)}" stroke="#8a8a90" stroke-width="3"/>`; }).join('')}<circle cx="${CX}" cy="${CY - 4}" r="30" fill="url(#${P}c)"/>`,
  psychic:(P, r, [l, d]) => `${[0, 1, 2].map(k => { let s = ''; for (let t = 0; t < 60; t++){ const a = t * .32 + k * 2.1, rr = 4 + t * 3; s += `${t ? 'L' : 'M'}${f(CX + Math.cos(a) * rr)} ${f(CY - 40 + Math.sin(a) * rr * .6)} `; } return `<path d="${s}" stroke="${k === 1 ? d : l}" stroke-width="${3 - k * .6}" fill="none" opacity=".85"/>`; }).join('')}<circle cx="${CX}" cy="${CY - 40}" r="60" fill="url(#${P}c)"/>`,
  force:(P, r, [l, d]) => `${Array.from({ length:14 }, (_, i) => { const a = Math.PI * 2 * i / 14 + r() * .2, len = 70 + r() * 90, x = CX + Math.cos(a) * len, y = CY - 30 + Math.sin(a) * len * .6, s = 10 + r() * 10;
    return `<polygon points="${f(x)},${f(y - s)} ${f(x + s * .86)},${f(y - s / 2)} ${f(x + s * .86)},${f(y + s / 2)} ${f(x)},${f(y + s)} ${f(x - s * .86)},${f(y + s / 2)} ${f(x - s * .86)},${f(y - s / 2)}" fill="${l}" stroke="${d}" stroke-width="2" opacity=".75"/>`; }).join('')}<circle cx="${CX}" cy="${CY - 30}" r="60" fill="url(#${P}c)"/>`,
  bludgeoning:(P, r, [l, d]) => `${Array.from({ length:22 }, () => { const a = Math.PI * (1.05 + r() * .9), len = 40 + r() * 160, x = CX + Math.cos(a) * len, y = CY + Math.sin(a) * len * .7, s = 6 + r() * 12; return `<path d="M${f(x - s)} ${f(y)} L${f(x - s * .4)} ${f(y - s)} L${f(x + s)} ${f(y - s * .6)} L${f(x + s * .6)} ${f(y + s * .5)} Z" fill="${l}" stroke="${d}" stroke-width="2"/>`; }).join('')}
    <ellipse cx="${CX}" cy="${CY + 8}" rx="90" ry="16" fill="#2a2018"/>${Array.from({ length:8 }, (_, i) => `<path d="M${CX} ${CY + 8} l${f(Math.cos(i * .785) * 90)} ${f(Math.sin(i * .785) * 16)}" stroke="#0a0806" stroke-width="2"/>`).join('')}`,
  piercing:(P, r, [l, d]) => `${Array.from({ length:18 }, (_, i) => { const x = CX - 200 + i * 23 + (r() - .5) * 8, h = 30 + r() * 60; return `<path d="M${f(x - 6)} ${CY + 12} L${f(x + (r() - .5) * 8)} ${f(CY + 12 - h)} L${f(x + 6)} ${CY + 12} Z" fill="${l}" stroke="${d}" stroke-width="1.5"/>`; }).join('')}`,
  slashing:(P, r, [l, d]) => `${Array.from({ length:7 }, (_, i) => { const y = CY - 120 + i * 22, x0 = CX - 200 + (r() - .5) * 40; return `<path d="M${f(x0)} ${f(y + 40)} Q${CX} ${f(y - 20)} ${f(x0 + 400)} ${f(y + 30)}" stroke="${l}" stroke-width="${f(3 + r() * 4)}" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${f(x0 + 40)} ${f(y + 36)} Q${CX} ${f(y - 14)} ${f(x0 + 360)} ${f(y + 30)}" stroke="${d}" stroke-width="1.5" fill="none" opacity=".7"/>`; }).join('')}`,
};
BLAST.unknown = (P, r) => BLAST.force(P, r, ['#d08080', '#6a1a1a']);

// one of those caught, standing at (x, y): thrown back and lit if they failed, down behind their arms if they saved
const caught = (x, y, saved, away, l, s = 1) => saved
  ? `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><ellipse cx="0" cy="0" rx="14" ry="4" fill="#000" opacity=".5"/><path d="M-12 0 Q-14 -24 -2 -30 Q10 -24 12 0 Z" fill="#14121a"/><circle cx="${away * 4}" cy="-34" r="7" fill="#14121a"/><path d="M${away * -10} -40 Q${away * -16} -28 ${away * -6} -22 M${away * -4} -44 Q${away * -12} -30 ${away * 2} -24" stroke="#14121a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${away * -14} -42 V-18" stroke="${l}" stroke-width="2" opacity=".6"/></g>`
  : `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(${away * 24})"><ellipse cx="0" cy="0" rx="14" ry="4" fill="#000" opacity=".5"/><path d="M-6 0 L-4 -20 L4 -20 L8 0" stroke="#14121a" stroke-width="5" fill="none"/><path d="M-9 -20 Q-10 -40 0 -46 Q10 -40 9 -20 Z" fill="#14121a"/><circle cx="0" cy="-54" r="8" fill="#14121a"/><path d="M-8 -40 L${-20} -54 M8 -40 L20 -54" stroke="#14121a" stroke-width="4" stroke-linecap="round"/><path d="M-9 -20 Q-10 -40 0 -46 Q10 -40 9 -20 Z M0 -62 a8 8 0 0 1 0 16" fill="none" stroke="${l}" stroke-width="2.5" opacity=".9"/></g>`;

export function burstSVG({ ty = '', ft = 0, n:hit = 0, s:saved = 0 } = {}, { w = 640 } = {}){
  const type = BURST_TYPES.includes(ty) ? ty : 'unknown', P = `bu${n++}_`, r = rng(hash(type + ft + hit));
  const [l, d] = COL[type] || ['#d08080', '#6a1a1a'], k = Math.max(0, Math.min(8, hit | 0)), sv = Math.max(0, Math.min(k, saved | 0)), feet = Math.max(0, Math.min(999, ft | 0));
  const people = Array.from({ length:k }, (_, i) => { const side = i % 2 ? 1 : -1, j = i >> 1, x = CX + side * (150 + j * 46), y = CY + 34 - j * 5 + (j % 2) * 6; return caught(x, y, i < sv, side, l, 1.15 - j * .05); }).join('');   // round the edge, out of the blast's heart
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" width="${w}" height="${Math.round(w * 280 / 640)}" role="img" aria-label="${type === 'unknown' ? 'A blast' : `A blast of ${type}`}${feet ? `, ${feet} feet` : ''}">
    <defs><linearGradient id="${P}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0a10"/><stop offset="1" stop-color="#1e1a1c"/></linearGradient>
    <radialGradient id="${P}c"><stop offset="0" stop-color="${l}" stop-opacity=".9"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}g" cx=".5" cy=".68" r=".6"><stop offset="0" stop-color="${l}" stop-opacity=".35"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
    <rect width="640" height="280" fill="url(#${P}s)"/><path d="M0 196 H640 V280 H0 Z" fill="#221c1a"/>${Array.from({ length:9 }, (_, i) => `<path d="M${i * 80 - 20} 280 L${f(CX + (i * 80 - 20 - CX) * .3)} 196" stroke="#16120f" stroke-width="2"/>`).join('')}<path d="M0 224 H640 M0 254 H640" stroke="#16120f" stroke-width="2"/>
    <rect width="640" height="280" fill="url(#${P}g)"/><ellipse cx="${CX}" cy="${CY + 30}" rx="270" ry="34" fill="none" stroke="${l}" stroke-width="2" stroke-dasharray="10 8" opacity=".5"/>
    ${BLAST[type](P, r, [l, d])}${people}
    ${feet ? `<text x="24" y="262" font-family="Georgia,serif" font-size="18" fill="${l}">${feet} ft.</text>` : ''}
    <text x="616" y="262" text-anchor="end" font-family="Georgia,serif" font-size="16" fill="#d8d0c8">${k ? `${hit | 0} caught${sv ? `, ${sv} saved` : ''}` : 'No one close enough'}</text>
    <rect width="640" height="280" fill="url(#${P}v)"/><rect x="3" y="3" width="634" height="274" fill="none" stroke="${d}" stroke-width="2" opacity=".8"/></svg>`;
}
