/* SPELL SIGILS — a spell as a glowing circle drawn in code: an outer ring of runes (the spell's own, from its name),
   a star with a point for each level of the spell, and at the heart the mark of its school (a shield for abjuration,
   an eye for divination, a skull for necromancy, a mask for illusion …), in the colour of what it does: fire burns
   orange, cold is ice blue, necrotic a sick violet, radiant gold. It sits beside a spell's card when it's cast (on the
   TV and the phones too) and heads the spell in Look it up. Pure: no DOM, no Three.js. */

const f = n => Math.round(n * 10) / 10;
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export const SCHOOL_COL = { abjuration:'#6ab0ff', conjuration:'#e0b040', divination:'#c8e8ff', enchantment:'#ff80c0', evocation:'#ff8040', illusion:'#b080ff', necromancy:'#80d070', transmutation:'#f0d060' };
export const TYPE_COL = { fire:'#ff6a20', cold:'#80d8ff', necrotic:'#a060d0', radiant:'#ffe070', lightning:'#f0f0ff', thunder:'#8aa8e8', acid:'#a0e040', poison:'#60c040', psychic:'#ff70d0', force:'#c090ff', healing:'#80f0a0' };

// the school's mark, in a 100-box centred on 50,50, drawn in the spell's light
const MARK = {
  abjuration:'<path d="M50 18 L76 28 V50 Q76 72 50 84 Q24 72 24 50 V28 Z" fill="none" stroke-width="6"/><path d="M50 30 V72 M36 44 H64" stroke-width="5"/>',
  conjuration:'<path d="M28 82 V44 Q28 20 50 20 Q72 20 72 44 V82" fill="none" stroke-width="6"/><path d="M50 74 m0 -6 a6 6 0 1 1 -6 6 a12 12 0 0 1 12 -12 a18 18 0 0 1 18 18" fill="none" stroke-width="4"/>',
  divination:'<path d="M16 50 Q50 18 84 50 Q50 82 16 50Z" fill="none" stroke-width="6"/><circle cx="50" cy="50" r="12" stroke="none"/><path d="M50 14 V24 M50 76 V86 M22 26 l6 6 M78 26 l-6 6" stroke-width="4"/>',
  enchantment:'<path d="M50 80 L24 54 Q12 40 24 28 Q38 18 50 34 Q62 18 76 28 Q88 40 76 54 Z" fill="none" stroke-width="6"/><path d="M50 58 m0 -4 a4 4 0 1 1 -4 4 a8 8 0 0 1 8 -8 a12 12 0 0 1 12 12" fill="none" stroke-width="3.5"/>',
  evocation:'<path d="M50 12 L58 38 L84 30 L64 50 L84 70 L58 62 L50 88 L42 62 L16 70 L36 50 L16 30 L42 38 Z" stroke="none"/>',
  illusion:'<path d="M18 34 Q50 22 82 34 Q84 66 50 82 Q16 66 18 34Z" fill="none" stroke-width="6"/><path d="M30 48 q8 -8 16 0 q-8 6 -16 0z M54 48 q8 -8 16 0 q-8 6 -16 0z" stroke="none"/><path d="M38 66 Q50 58 62 66" fill="none" stroke-width="4"/>',
  necromancy:'<path d="M50 16 q-28 0 -28 28 q0 14 9 18 v12 h38 v-12 q9 -4 9 -18 q0 -28 -28 -28z" fill="none" stroke-width="6"/><circle cx="39" cy="46" r="7" stroke="none"/><circle cx="61" cy="46" r="7" stroke="none"/><path d="M42 74 v10 M50 74 v10 M58 74 v10" stroke-width="4"/>',
  transmutation:'<path d="M50 16 L84 76 H16 Z" fill="none" stroke-width="6"/><circle cx="50" cy="56" r="12" fill="none" stroke-width="5"/><path d="M50 16 V44" stroke-width="4"/>',
};
const RUNES = ['M-4 -6 L4 6 M4 -6 V6', 'M-4 -6 V6 L4 0', 'M0 -6 V6 M-4 -2 H4', 'M-4 6 L0 -6 L4 6', 'M-4 -6 H4 L-4 6 H4', 'M-4 -6 L4 0 L-4 6', 'M0 -6 L4 0 L0 6 L-4 0Z', 'M-4 -4 Q0 -10 4 -4 V6', 'M-4 6 V-6 L4 -2 L-4 2'];

const key = s => String(s || '').toLowerCase().trim();
export function sigilColour({ s, ty, k } = {}){ return TYPE_COL[key(ty)] || (key(k) === 'heal' ? TYPE_COL.healing : SCHOOL_COL[key(s)]) || '#d8c8a0'; }

/* The sigil for a spell { n, s (school), ty (damage type), l (level), k }, w px square. */
const cache = new Map();
export function sigilSVG(sp = {}, { w = 120 } = {}){
  const id = JSON.stringify([sp.n, sp.s, sp.ty, sp.l, sp.k, w]); if (cache.has(id)) return cache.get(id);
  const col = sigilColour(sp), school = key(sp.s), lvl = Math.max(0, Math.min(9, sp.l | 0)), r = rng(hash(sp.n || school || 'spell')), P = 'sg' + (hash(id) % 1e6).toString(36);
  let s = `<defs><radialGradient id="${P}g"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset=".45" stop-color="${col}" stop-opacity=".16"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="100" cy="100" r="100" fill="url(#${P}g)"/><g fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="100" cy="100" r="88" stroke-width="2.5" opacity=".9"/><circle cx="100" cy="100" r="72" stroke-width="1.6" opacity=".8"/>`;
  // the ring of runes, the spell's own (from its name)
  const n = 16; for (let i = 0; i < n; i++){ const a = i / n * Math.PI * 2 - Math.PI / 2, x = 100 + Math.cos(a) * 80, y = 100 + Math.sin(a) * 80;
    s += `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a * 180 / Math.PI + 90)})" d="${RUNES[Math.floor(r() * RUNES.length)]}" stroke-width="1.8"/>`; }
  // a star with a point for each level (a cantrip: a plain inner circle)
  if (lvl >= 1){ const pts = lvl + 2, step = pts % 2 ? 2 : (pts === 4 ? 1 : (pts === 6 ? 1 : 3)), q = [];
    for (let i = 0; i < pts; i++){ const a = (i * step) / pts * Math.PI * 2 - Math.PI / 2; q.push(`${f(100 + Math.cos(a) * 70)} ${f(100 + Math.sin(a) * 70)}`); }
    s += `<path d="M${q.join(' L')}Z" stroke-width="2" opacity=".75"/>`;
    if (pts === 4 || pts === 6){ const q2 = []; for (let i = 0; i < pts; i++){ const a = (i + .5) / pts * Math.PI * 2 - Math.PI / 2; q2.push(`${f(100 + Math.cos(a) * 70)} ${f(100 + Math.sin(a) * 70)}`); } s += `<path d="M${q2.join(' L')}Z" stroke-width="2" opacity=".75"/>`; }
    for (let i = 0; i < pts; i++){ const a = i / pts * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${f(100 + Math.cos(a) * 70)}" cy="${f(100 + Math.sin(a) * 70)}" r="3.5" fill="${col}" stroke="none"/>`; }
  } else s += `<circle cx="100" cy="100" r="52" stroke-width="1.6" stroke-dasharray="3 5" opacity=".8"/>`;
  s += `<circle cx="100" cy="100" r="40" fill="#0a0810" fill-opacity=".65" stroke-width="2"/></g>`;
  s += `<g transform="translate(64 64) scale(.72)" fill="${col}" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">${MARK[school] || '<circle cx="50" cy="50" r="14" stroke="none"/>'}</g>`;
  s += `<circle cx="100" cy="100" r="6" fill="#fff" opacity=".35"/>`;
  const svg = `<svg class="sigil" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${w}" height="${w}" role="img" aria-label="${String(sp.s || 'spell').replace(/[<>&"]/g, '')}">${s}</svg>`;
  cache.set(id, svg); return svg;
}
