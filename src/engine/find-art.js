/* PAINTED FINDS — what the party turns up, laid out on a candle-lit table and drawn in code as an SVG string
   (no DOM, no files, no art prompts). A find's words ("a potion of healing, the wax seal unbroken", "a silvered
   dagger wrapped in oilcloth", "{coins} hidden in the grain") pick the things to draw: a stoppered flask with its
   colour, a dagger, a bundle of letters in black ribbon, a pile of old coins. A room's hoard and a magic item are
   drawn the same way, and a magic thing glows the colour of its rarity. A card carries only a short list of what
   to draw ({ k:'potion', t:'#b02020', g:'rare' }), so every phone and TV paints it itself. Pure: no DOM, no Three.js. */

const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const f = n => Math.round(n * 10) / 10;
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hex = c => { const m = /^#?([0-9a-f]{6})$/i.exec(String(c || '').trim()); if (!m) return [140, 120, 100]; return [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)); };
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const dk = (c, t = .35) => mix(c, '#000000', t), lt = (c, t = .35) => mix(c, '#ffffff', t);

export const RARITY_GLOW = { common:'#e8e0c8', uncommon:'#7ce08a', rare:'#6aa8ff', 'very rare':'#c080ff', legendary:'#ffa040', artifact:'#ff5050' };
const METAL = { gold:'#d8b040', silver:'#c4c8d0', copper:'#b8683a', platinum:'#dfe4ea', electrum:'#d0c890' };

/* ---------- the things, each drawn standing on (or lying on) the table at 0,0 ---------- */
const D = {
  coins(t = METAL.gold, g, r){ const c = t; let s = '';
    const stack = (x, n) => { for (let i = 0; i < n; i++){ const y = -i * 7; s += `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="${dk(c, .45)}"/><ellipse cx="${x}" cy="${y - 3}" rx="22" ry="7" fill="${c}"/><ellipse cx="${x - 4}" cy="${y - 4}" rx="10" ry="2.6" fill="${lt(c, .45)}" opacity=".7"/>`; } };
    stack(-30, 6 + Math.floor(r() * 4)); stack(10, 3 + Math.floor(r() * 4));
    for (let i = 0; i < 6; i++){ const x = f(-60 + r() * 120), y = f(4 + r() * 14); s += `<ellipse cx="${x}" cy="${y}" rx="13" ry="4.5" fill="${dk(c, .3)}"/><ellipse cx="${x}" cy="${f(y - 1.5)}" rx="13" ry="4.5" fill="${c}"/><path d="M${f(+x - 5)} ${f(y - 2)} h8" stroke="${dk(c, .5)}" stroke-width="1.4"/>`; }
    return s; },
  potion(t = '#b02020'){ return `<ellipse cx="0" cy="2" rx="44" ry="9" fill="#000" opacity=".35"/>
    <path d="M-10 -96 h20 v24 q36 12 36 46 a36 34 0 0 1 -72 0 q0 -34 36 -46 z" fill="#c8dce0" opacity=".22" stroke="#e8f4f4" stroke-opacity=".55" stroke-width="2"/>
    <path d="M-34 -30 a34 30 0 0 0 68 0 q0 -6 -2 -10 q-32 8 -64 0 q-2 4 -2 10z" fill="${t}"/><path d="M-30 -32 q30 9 60 0" stroke="${lt(t, .4)}" stroke-width="3" fill="none" opacity=".7"/>
    <ellipse cx="-14" cy="-44" rx="7" ry="16" fill="#fff" opacity=".28"/><rect x="-12" y="-108" width="24" height="16" rx="3" fill="#8a5a32"/><rect x="-14" y="-96" width="28" height="6" rx="2" fill="#7a1010"/>`; },
  vial(t = '#cfe8ff'){ return `<ellipse cx="0" cy="2" rx="22" ry="6" fill="#000" opacity=".35"/><ellipse cx="0" cy="-50" rx="34" ry="54" fill="${t}" opacity=".12"/>
    <rect x="-12" y="-92" width="24" height="92" rx="11" fill="#dfeef4" opacity=".25" stroke="#f0faff" stroke-opacity=".6" stroke-width="2"/><rect x="-10" y="-56" width="20" height="54" rx="9" fill="${t}" opacity=".85"/>
    <rect x="-7" y="-86" width="4" height="70" rx="2" fill="#fff" opacity=".35"/><rect x="-11" y="-104" width="22" height="14" rx="3" fill="#8a5a32"/>`; },
  dagger(t = '#c8ccd4'){ return `<ellipse cx="0" cy="4" rx="70" ry="9" fill="#000" opacity=".35"/><g transform="rotate(-8)">
    <path d="M-10 -8 L64 -4 L76 0 L64 4 L-10 8 Z" fill="${t}"/><path d="M-10 0 L72 0" stroke="${lt(t, .5)}" stroke-width="1.5"/><rect x="-18" y="-16" width="8" height="32" rx="3" fill="#6a5030"/>
    <rect x="-56" y="-6" width="38" height="12" rx="4" fill="#3a2414"/><path d="M-52 -6 v12 M-44 -6 v12 M-36 -6 v12 M-28 -6 v12" stroke="#5a3a20" stroke-width="2"/><circle cx="-60" cy="0" r="8" fill="${dk(t, .1)}"/></g>`; },
  sword(t = '#c8ccd4'){ return `<ellipse cx="0" cy="4" rx="118" ry="10" fill="#000" opacity=".35"/><g transform="rotate(-5)">
    <path d="M-40 -7 L104 -5 L120 0 L104 5 L-40 7 Z" fill="${t}"/><path d="M-40 0 H112" stroke="${dk(t, .35)}" stroke-width="2.5"/><rect x="-50" y="-24" width="10" height="48" rx="3" fill="#8a6a30"/>
    <rect x="-96" y="-6" width="46" height="12" rx="4" fill="#2a1a10"/><circle cx="-102" cy="0" r="10" fill="#8a6a30"/></g>`; },
  axe(t = '#b8bcc4'){ return `<ellipse cx="0" cy="4" rx="96" ry="9" fill="#000" opacity=".35"/><g transform="rotate(-6)"><rect x="-90" y="-5" width="170" height="10" rx="4" fill="#6a4426"/>
    <path d="M50 -6 Q56 -40 90 -46 Q80 -20 84 0 Q80 20 90 46 Q56 40 50 6 Z" fill="${t}"/><path d="M86 -40 Q78 0 86 40" stroke="${lt(t, .5)}" stroke-width="2" fill="none"/></g>`; },
  hammer(t = '#9aa0a8'){ return `<ellipse cx="0" cy="4" rx="90" ry="9" fill="#000" opacity=".35"/><g transform="rotate(-6)"><rect x="-86" y="-5" width="150" height="10" rx="4" fill="#6a4426"/>
    <rect x="58" y="-28" width="34" height="56" rx="5" fill="${t}"/><rect x="58" y="-28" width="34" height="10" rx="4" fill="${lt(t, .3)}"/></g>`; },
  bow(){ return `<ellipse cx="0" cy="4" rx="100" ry="9" fill="#000" opacity=".35"/><path d="M-100 -6 Q0 -60 100 -6" fill="none" stroke="#6a4426" stroke-width="7" stroke-linecap="round"/><path d="M-100 -6 L100 -6" stroke="#e0d8c0" stroke-width="1.5"/>
    <rect x="-10" y="-38" width="20" height="12" rx="3" fill="#3a2414"/><path d="M-70 8 L80 0" stroke="#8a6a40" stroke-width="3"/><path d="M80 0 l-10 -5 v10z" fill="#aab"/><path d="M-70 8 l-10 -6 m10 6 l-10 6" stroke="#ddd" stroke-width="2"/>`; },
  spear(t = '#b8bcc4'){ return `<ellipse cx="0" cy="4" rx="124" ry="8" fill="#000" opacity=".3"/><path d="M-120 2 L92 -10" stroke="#6a4426" stroke-width="7" stroke-linecap="round"/><path d="M88 -16 L124 -14 L90 -2 Z" fill="${t}"/><path d="M90 -14 L122 -13" stroke="${lt(t, .5)}" stroke-width="1.5"/>`; },
  arrows(){ let s = '<ellipse cx="0" cy="4" rx="60" ry="8" fill="#000" opacity=".35"/>'; for (let i = 0; i < 5; i++){ const y = -2 - i * 5, x = -6 + i * 3; s += `<path d="M${x - 60} ${y} L${x + 56} ${y - 6}" stroke="#8a6a40" stroke-width="3"/><path d="M${x + 56} ${y - 6} l-9 -4 v9z" fill="#aab"/><path d="M${x - 60} ${y} l-9 -5 m9 5 l-9 5" stroke="#e8e0d0" stroke-width="2"/>`; } return s; },
  shield(t = '#7a2a22'){ return `<ellipse cx="0" cy="2" rx="56" ry="9" fill="#000" opacity=".35"/><path d="M-48 -120 H48 V-60 Q48 -16 0 0 Q-48 -16 -48 -60 Z" fill="${t}" stroke="#8a8a90" stroke-width="6"/>
    <path d="M0 -112 V-8 M-40 -70 H40" stroke="${lt(t, .3)}" stroke-width="5" opacity=".6"/><circle cx="0" cy="-70" r="10" fill="#b8bcc4"/>`; },
  armor(t = '#9aa0aa'){ return `<ellipse cx="0" cy="2" rx="60" ry="9" fill="#000" opacity=".35"/><rect x="-4" y="-40" width="8" height="40" fill="#4a3020"/><rect x="-30" y="-4" width="60" height="8" rx="3" fill="#4a3020"/>
    <path d="M-44 -150 Q-20 -160 0 -150 Q20 -160 44 -150 L54 -126 L40 -118 L38 -58 Q0 -44 -38 -58 L-40 -118 L-54 -126 Z" fill="${t}"/>
    <path d="M0 -150 V-50" stroke="${dk(t, .35)}" stroke-width="2"/><path d="M-34 -100 Q0 -88 34 -100 M-36 -80 Q0 -68 36 -80" stroke="${dk(t, .3)}" stroke-width="2" fill="none"/><ellipse cx="-18" cy="-122" rx="8" ry="16" fill="#fff" opacity=".18"/>`; },
  helmet(t = '#8a8a7a'){ return `<ellipse cx="0" cy="2" rx="48" ry="8" fill="#000" opacity=".35"/><path d="M-44 -6 Q-44 -78 0 -80 Q44 -78 44 -6 Z" fill="${t}"/><rect x="-50" y="-12" width="100" height="10" rx="4" fill="${dk(t, .25)}"/>
    <ellipse cx="-14" cy="-56" rx="10" ry="18" fill="#fff" opacity=".16"/><circle cx="22" cy="-44" r="7" fill="#111"/>`; },
  letters(){ let s = '<ellipse cx="0" cy="4" rx="70" ry="10" fill="#000" opacity=".35"/>'; for (let i = 0; i < 5; i++){ const y = -i * 6, tw = (i % 2 ? 2 : -2); s += `<g transform="translate(0 ${y}) rotate(${tw})"><path d="M-58 -9 L58 -9 L58 9 L-58 9 Z" fill="${['#e8dcc0', '#dccfae', '#efe4cc'][i % 3]}" stroke="#9a8a6a" stroke-width="1"/><path d="M-58 -9 L0 4 L58 -9" stroke="#b8a888" fill="none"/></g>`; }
    return s + '<path d="M-6 -42 V8 M-62 -14 H62" stroke="#111" stroke-width="6"/><path d="M-6 -16 q-22 -22 -26 -2 q8 10 26 2 q22 -22 26 -2 q-8 10 -26 2" fill="none" stroke="#111" stroke-width="5"/>'; },
  book(t = '#5a2418'){ return `<ellipse cx="0" cy="4" rx="74" ry="10" fill="#000" opacity=".35"/><path d="M-64 -4 L54 -12 L66 0 L-52 8 Z" fill="#e8dcc0"/><path d="M-64 -4 L-64 -18 L54 -26 L54 -12 Z" fill="${dk(t, .2)}"/>
    <path d="M-64 -18 L54 -26 L66 -14 L-52 -6 Z" fill="${t}"/><path d="M-52 -6 L66 -14 L66 0 L-52 8 Z" fill="#d8ccb0"/><path d="M-52 -2 L66 -10 M-52 2 L66 -6" stroke="#b0a080" stroke-width="1"/>
    <path d="M-40 -14 L40 -20" stroke="#c8a040" stroke-width="2"/><path d="M20 -16 v22" stroke="#8a1010" stroke-width="4"/>`; },
  scroll(){ return `<ellipse cx="0" cy="4" rx="70" ry="9" fill="#000" opacity=".35"/><rect x="-60" y="-24" width="120" height="24" rx="12" fill="#e2d4b0"/><ellipse cx="60" cy="-12" rx="7" ry="12" fill="#c8b890"/><ellipse cx="60" cy="-12" rx="3" ry="6" fill="#a09068"/>
    <path d="M-60 -4 Q-40 6 -10 0" fill="#e2d4b0"/><rect x="-6" y="-26" width="12" height="28" fill="#7a1a14"/><circle cx="0" cy="-12" r="9" fill="#a01818"/><circle cx="0" cy="-12" r="4" fill="#701010"/>`; },
  map(){ return `<ellipse cx="0" cy="4" rx="88" ry="12" fill="#000" opacity=".3"/><path d="M-84 -2 L-60 -30 L80 -32 L90 -4 L-70 4 Z" fill="#e0cfa4"/><path d="M-84 -2 L-70 4 L90 -4 L84 4 L-76 10 Z" fill="#c8b488"/>
    <path d="M-50 -14 Q-20 -26 0 -14 T50 -20" stroke="#6a4a2a" stroke-width="2" fill="none" stroke-dasharray="4 3"/><path d="M44 -24 l8 8 m0 -8 l-8 8" stroke="#a01010" stroke-width="3"/><path d="M-40 -22 l6 -6 6 6 M-24 -20 l5 -5 5 5" stroke="#5a3a20" fill="none" stroke-width="1.5"/>`; },
  key(t = '#b8903a'){ return `<ellipse cx="0" cy="4" rx="56" ry="8" fill="#000" opacity=".35"/><circle cx="-34" cy="-4" r="16" fill="none" stroke="${t}" stroke-width="7"/><rect x="-18" y="-8" width="68" height="8" rx="3" fill="${t}"/>
    <path d="M34 0 v12 h6 v-6 h6 v8 h6 v-14" fill="${t}"/><path d="M-50 -4 q-18 -6 -24 6 q14 6 24 -6 q-10 16 -2 26" stroke="#a01818" stroke-width="4" fill="none"/>`; },
  ring(t = '#c4c8d0', g){ return `<ellipse cx="0" cy="3" rx="32" ry="7" fill="#000" opacity=".35"/><ellipse cx="0" cy="-22" rx="26" ry="22" fill="none" stroke="${dk(t, .3)}" stroke-width="10"/><ellipse cx="0" cy="-22" rx="26" ry="22" fill="none" stroke="${t}" stroke-width="6"/>
    <path d="M-20 -36 Q0 -48 20 -36" stroke="${lt(t, .5)}" stroke-width="2" fill="none"/><path d="M-10 -46 L0 -58 L10 -46 L0 -40Z" fill="${g ? RARITY_GLOW[g] || '#6a1a2a' : '#6a1a2a'}"/>`; },
  amulet(t = '#d8b040', g){ const st = g ? RARITY_GLOW[g] || '#3a8ac8' : '#3a8ac8'; return `<ellipse cx="0" cy="3" rx="50" ry="9" fill="#000" opacity=".3"/><path d="M-46 2 Q-40 -22 -18 -30 M46 2 Q40 -22 18 -30" stroke="${t}" stroke-width="2.5" fill="none" stroke-dasharray="3 2"/>
    <ellipse cx="0" cy="-26" rx="22" ry="27" fill="${t}"/><ellipse cx="0" cy="-26" rx="14" ry="18" fill="${st}"/><ellipse cx="-5" cy="-32" rx="4" ry="6" fill="#fff" opacity=".5"/>`; },
  locket(t = '#c4c8d0'){ return D.amulet(t, null).replace('#3a8ac8', dk(t, .25)) + `<path d="M-8 -30 q8 10 16 0" stroke="${lt(t, .3)}" fill="none" stroke-width="2"/>`; },
  gem(t = '#c03050'){ return `<ellipse cx="0" cy="3" rx="34" ry="7" fill="#000" opacity=".35"/><path d="M-26 -34 L-14 -48 H14 L26 -34 L0 -2 Z" fill="${t}"/><path d="M-26 -34 H26 M-14 -48 L-6 -34 L0 -2 L6 -34 L14 -48" stroke="${lt(t, .35)}" stroke-width="1.5" fill="none"/>
    <path d="M-14 -48 L-6 -34 L-26 -34Z" fill="${lt(t, .35)}" opacity=".7"/>`; },
  orb(t = '#8ab8e8'){ return `<ellipse cx="0" cy="2" rx="42" ry="8" fill="#000" opacity=".35"/><path d="M-30 0 L-22 -18 H22 L30 0Z" fill="#4a3020"/><circle cx="0" cy="-54" r="40" fill="${t}" opacity=".55"/>
    <circle cx="0" cy="-54" r="40" fill="none" stroke="${lt(t, .5)}" stroke-width="2"/><ellipse cx="-14" cy="-70" rx="10" ry="14" fill="#fff" opacity=".4"/><path d="M-26 -66 q10 -16 28 -18" stroke="#fff" stroke-opacity=".35" fill="none" stroke-width="3"/>`; },
  goblet(t = '#c4c8d0'){ return `<ellipse cx="0" cy="2" rx="36" ry="7" fill="#000" opacity=".35"/><ellipse cx="0" cy="-3" rx="26" ry="6" fill="${dk(t, .2)}"/><rect x="-5" y="-48" width="10" height="44" fill="${t}"/><circle cx="0" cy="-30" r="7" fill="${t}"/>
    <path d="M-30 -96 Q-30 -50 0 -48 Q30 -50 30 -96 Z" fill="${t}"/><ellipse cx="0" cy="-96" rx="30" ry="8" fill="${dk(t, .45)}"/><path d="M-20 -90 Q-20 -60 -6 -56" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none"/>
    <circle cx="-12" cy="-72" r="4" fill="#a01830"/><circle cx="12" cy="-72" r="4" fill="#2050a0"/>`; },
  symbol(t = '#d8b040'){ let s = `<ellipse cx="0" cy="3" rx="44" ry="8" fill="#000" opacity=".3"/>`; for (let i = 0; i < 12; i++){ const a = i * Math.PI / 6; s += `<path d="M${f(Math.cos(a) * 18)} ${f(-40 + Math.sin(a) * 18)} L${f(Math.cos(a + .13) * 34)} ${f(-40 + Math.sin(a + .13) * 34)} L${f(Math.cos(a + .26) * 18)} ${f(-40 + Math.sin(a + .26) * 18)}Z" fill="${t}"/>`; }
    return s + `<circle cx="0" cy="-40" r="18" fill="${dk(t, .1)}"/><circle cx="0" cy="-40" r="11" fill="${lt(t, .3)}"/><path d="M-40 2 Q-26 -26 -6 -30 M40 2 Q26 -26 6 -30" stroke="${dk(t, .2)}" stroke-width="2" fill="none"/>`; },
  bones(){ return `<ellipse cx="0" cy="4" rx="76" ry="10" fill="#000" opacity=".35"/><path d="M-66 -4 L40 6" stroke="#d8d0b8" stroke-width="9" stroke-linecap="round"/><circle cx="-68" cy="-9" r="6" fill="#d8d0b8"/><circle cx="-70" cy="1" r="6" fill="#d8d0b8"/>
    <path d="M10 -58 Q-16 -58 -16 -32 Q-16 -18 -6 -14 V-2 H28 V-14 Q38 -18 38 -32 Q38 -58 10 -58Z" fill="#e2dac2"/><ellipse cx="-1" cy="-32" rx="7" ry="8" fill="#1a1410"/><ellipse cx="22" cy="-32" rx="7" ry="8" fill="#1a1410"/>
    <path d="M10 -22 l-4 7 h8z" fill="#2a2018"/><path d="M0 -6 v4 M6 -6 v4 M12 -6 v4 M18 -6 v4 M24 -6 v4" stroke="#6a6050" stroke-width="1.5"/>`; },
  garlic(){ let s = '<ellipse cx="0" cy="4" rx="64" ry="9" fill="#000" opacity=".35"/><path d="M-70 -30 Q0 -6 70 -30" stroke="#a89060" stroke-width="5" fill="none"/>'; for (let i = 0; i < 5; i++){ const x = -48 + i * 24, y = -10 - Math.abs(2 - i) * -2;
    s += `<path d="M${x} ${y - 26} Q${x - 16} ${y - 10} ${x - 12} ${y} Q${x} ${y + 6} ${x + 12} ${y} Q${x + 16} ${y - 10} ${x} ${y - 26}Z" fill="#ece4d4"/><path d="M${x} ${y - 24} V${y + 2} M${x - 6} ${y - 18} Q${x - 8} ${y - 6} ${x - 5} ${y + 2}" stroke="#c8bca4" stroke-width="1.2" fill="none"/>`; } return s; },
  cloth(t = '#3a3a4a'){ return `<ellipse cx="0" cy="4" rx="76" ry="10" fill="#000" opacity=".35"/><path d="M-66 0 Q-70 -20 -60 -26 H60 Q70 -20 66 0 Z" fill="${dk(t, .2)}"/><path d="M-62 -24 Q-66 -44 -54 -48 H54 Q66 -44 62 -24 Z" fill="${t}"/>
    <path d="M-60 -46 Q-64 -60 -50 -62 H50 Q64 -60 60 -46 Z" fill="${lt(t, .12)}"/><path d="M-50 -54 h100 M-56 -34 h112" stroke="${lt(t, .25)}" stroke-width="1.5" opacity=".6"/><path d="M-40 -62 q20 -12 40 0" stroke="#8a6a3a" stroke-width="2" fill="none"/>`; },
  sack(t = '#a08a62'){ return `<ellipse cx="0" cy="3" rx="52" ry="9" fill="#000" opacity=".35"/><path d="M-12 -92 Q-50 -80 -50 -36 Q-50 0 0 2 Q50 0 50 -36 Q50 -80 12 -92 Z" fill="${t}"/>
    <path d="M-12 -92 l-8 -16 q12 6 20 0 q8 6 20 0 l-8 16" fill="${lt(t, .1)}"/><path d="M-14 -90 Q0 -84 14 -90" stroke="#5a4426" stroke-width="5" fill="none"/><path d="M-34 -50 Q-30 -20 -10 -8" stroke="${dk(t, .25)}" stroke-width="2" fill="none"/>`; },
  bottle(t = '#1e3a24'){ return `<ellipse cx="0" cy="2" rx="28" ry="7" fill="#000" opacity=".35"/><path d="M-22 -2 V-74 Q-22 -92 -8 -100 V-136 H8 V-100 Q22 -92 22 -74 V-2 Z" fill="${t}"/>
    <rect x="-16" y="-70" width="32" height="34" fill="#d8ccb0" opacity=".8"/><rect x="-9" y="-146" width="18" height="12" fill="#7a1a14"/><rect x="-16" y="-96" width="6" height="88" rx="3" fill="#fff" opacity=".18"/>`; },
  jar(t = '#8a9a5a'){ return `<ellipse cx="0" cy="2" rx="40" ry="8" fill="#000" opacity=".35"/><rect x="-34" y="-82" width="68" height="82" rx="14" fill="${t}" opacity=".55" stroke="#dfe8d0" stroke-opacity=".4" stroke-width="2"/>
    <path d="M-20 -30 q12 -14 30 -4 l8 -6 v14 l-8 -4 q-18 8 -30 0z" fill="#b8b8a0" opacity=".8"/><rect x="-36" y="-92" width="72" height="14" rx="4" fill="#5a4a30"/><rect x="-24" y="-74" width="8" height="62" rx="4" fill="#fff" opacity=".2"/>`; },
  ore(t = '#c4c8d0'){ let s = '<ellipse cx="0" cy="4" rx="66" ry="10" fill="#000" opacity=".35"/>'; for (const [x, y, rr] of [[-34, -16, 26], [16, -22, 32], [52, -10, 18]]){
    s += `<path d="M${x - rr} 2 L${x - rr * .8} ${y - rr * .4} L${x - rr * .2} ${y - rr * .8} L${x + rr * .6} ${y - rr * .5} L${x + rr} 2 Z" fill="#4a4440"/><path d="M${x - rr * .5} ${y} L${x} ${y - rr * .4} L${x + rr * .4} ${y + rr * .2}" stroke="${t}" stroke-width="4" fill="none"/>`; } return s; },
  tools(){ return `<ellipse cx="0" cy="4" rx="80" ry="10" fill="#000" opacity=".35"/><path d="M-70 -2 L50 -14" stroke="#6a4426" stroke-width="8" stroke-linecap="round"/><path d="M40 -46 Q60 -20 52 18 L46 -14 Q30 -36 40 -46Z" fill="#7a7a80"/>
    <path d="M-60 -10 h28 v-36 h-28z" fill="#3a3a30"/><path d="M-56 -46 q10 -14 20 0" stroke="#3a3a30" stroke-width="3" fill="none"/><rect x="-54" y="-40" width="16" height="22" fill="#ffcf70" opacity=".8"/>`; },
  cards(){ let s = '<ellipse cx="0" cy="4" rx="56" ry="8" fill="#000" opacity=".3"/>'; for (let i = 0; i < 6; i++){ const a = -36 + i * 14; s += `<g transform="rotate(${a} 0 4)"><rect x="-14" y="-64" width="28" height="44" rx="3" fill="#efe6d0" stroke="#6a1a1a" stroke-width="1.5"/><rect x="-9" y="-58" width="18" height="32" fill="none" stroke="#6a1a1a" stroke-width="1"/>${i === 5 ? '<circle cx="0" cy="-42" r="6" fill="#6a1a1a"/>' : ''}</g>`; } return s; },
  doll(){ return `<ellipse cx="0" cy="3" rx="34" ry="7" fill="#000" opacity=".35"/><path d="M-24 0 Q-26 -40 0 -46 Q26 -40 24 0Z" fill="#6a2a3a"/><path d="M-24 0 q24 8 48 0" stroke="#e8d8c8" stroke-width="5" fill="none"/>
    <circle cx="0" cy="-60" r="16" fill="#efe0d0"/><path d="M-17 -62 Q-18 -82 0 -80 Q18 -82 17 -62 Q16 -72 0 -72 Q-16 -72 -17 -62" fill="#d8b070"/><circle cx="-6" cy="-60" r="2.6" fill="#111"/><circle cx="6" cy="-60" r="2.6" fill="#111"/><path d="M-3 -52 q3 2 6 0" stroke="#a04040" fill="none"/>`; },
  toy(){ return `<ellipse cx="0" cy="4" rx="64" ry="9" fill="#000" opacity=".35"/><path d="M-66 0 Q-60 -26 -20 -24 L40 -22 Q66 -20 62 0 Z" fill="#c8b8d8"/><path d="M-50 -12 h100 M-56 -4 h112" stroke="#a898b8" stroke-dasharray="4 4"/>
    <rect x="16" y="-44" width="6" height="24" fill="#a07040" transform="rotate(30 19 -32)"/><circle cx="34" cy="-50" r="14" fill="#b88a50"/><path d="M24 -60 l-4 -10 8 6z M44 -60 l4 -10 -8 6z" fill="#b88a50"/><circle cx="30" cy="-52" r="2" fill="#111"/><circle cx="38" cy="-52" r="2" fill="#111"/>`; },
  candle(){ let s = '<ellipse cx="0" cy="3" rx="50" ry="8" fill="#000" opacity=".35"/>'; for (const [x, h] of [[-26, 34], [4, 52], [30, 22]]) s += `<rect x="${x - 8}" y="${-h}" width="16" height="${h}" fill="#e6dcc4"/><path d="M${x - 8} ${-h} q4 10 0 18" stroke="#d0c4a8" stroke-width="3" fill="none"/><path d="M${x} ${-h} v-6" stroke="#222" stroke-width="2"/>`;
    return s + '<ellipse cx="4" cy="-66" rx="6" ry="12" fill="#ffcf60"/><ellipse cx="4" cy="-63" rx="3" ry="6" fill="#fff6d0"/>'; },
  hair(){ return `<ellipse cx="0" cy="3" rx="54" ry="8" fill="#000" opacity=".3"/><path d="M-50 -4 Q-20 -24 6 -10 Q30 2 54 -12" stroke="#e8d08a" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-48 -2 Q-18 -18 6 -6 Q30 6 52 -6" stroke="#c8a860" stroke-width="3" fill="none"/>
    <path d="M0 -14 q-14 -16 -18 0 q8 6 18 0 q14 -16 18 0 q-8 6 -18 0" fill="none" stroke="#2a2a6a" stroke-width="4"/>`; },
  boots(t = '#5a3a22'){ const one = x => `<path d="M${x - 14} -96 H${x + 14} V-30 Q${x + 40} -26 ${x + 42} -6 V0 H${x - 16} Z" fill="${t}"/><path d="M${x - 14} -96 H${x + 14} V-84 H${x - 14}Z" fill="${dk(t, .3)}"/><path d="M${x - 16} -4 H${x + 42}" stroke="#1a1008" stroke-width="5"/>`;
    return `<ellipse cx="0" cy="3" rx="60" ry="8" fill="#000" opacity=".35"/>${one(-36)}${one(6)}`; },
  gloves(t = '#6a4a2a'){ return `<ellipse cx="0" cy="4" rx="60" ry="8" fill="#000" opacity=".35"/><path d="M-60 -2 Q-62 -22 -40 -24 L-6 -26 Q4 -30 10 -22 L4 -14 L-2 0 Z" fill="${t}"/><path d="M-6 -26 l16 -12 M-10 -24 l12 -20" stroke="${t}" stroke-width="7" stroke-linecap="round"/>
    <path d="M8 2 Q4 -18 26 -22 L52 -22 Q62 -18 58 -8 L60 2 Z" fill="${dk(t, .12)}"/><rect x="-60" y="-16" width="16" height="14" fill="${dk(t, .3)}"/>`; },
  belt(t = '#5a3a22'){ return `<ellipse cx="0" cy="4" rx="70" ry="9" fill="#000" opacity=".3"/><path d="M-66 -6 Q-70 -34 0 -36 Q70 -34 66 -6 Q60 6 0 6 Q-60 6 -66 -6Z" fill="none" stroke="${t}" stroke-width="12"/><rect x="-14" y="-10" width="28" height="22" rx="3" fill="none" stroke="#c8a040" stroke-width="4"/>`; },
  hat(t = '#2a2a30'){ return `<ellipse cx="0" cy="3" rx="60" ry="9" fill="#000" opacity=".35"/><ellipse cx="0" cy="-6" rx="58" ry="12" fill="${t}"/><path d="M-28 -10 Q-30 -66 0 -70 Q30 -66 28 -10Z" fill="${lt(t, .06)}"/><path d="M-28 -22 Q0 -14 28 -22 V-14 Q0 -6 -28 -14Z" fill="#8a1a1a"/>`; },
  crown(t = '#d8b040'){ return `<ellipse cx="0" cy="3" rx="46" ry="8" fill="#000" opacity=".35"/><path d="M-40 0 V-40 L-24 -24 L-10 -52 L0 -30 L10 -52 L24 -24 L40 -40 V0Z" fill="${t}"/><rect x="-40" y="-14" width="80" height="12" fill="${dk(t, .2)}"/><circle cx="0" cy="-8" r="5" fill="#a01830"/><circle cx="-24" cy="-8" r="4" fill="#2050a0"/><circle cx="24" cy="-8" r="4" fill="#2050a0"/>`; },
  bag(t = '#7a5a3a'){ return `<ellipse cx="0" cy="3" rx="46" ry="8" fill="#000" opacity=".35"/><path d="M-40 -6 Q-44 -60 -24 -66 H24 Q44 -60 40 -6 Q0 6 -40 -6Z" fill="${t}"/><path d="M-30 -66 Q-30 -40 0 -36 Q30 -40 30 -66" fill="${dk(t, .15)}"/><circle cx="0" cy="-38" r="5" fill="#c8a040"/><path d="M-24 -66 Q0 -110 24 -66" stroke="${dk(t, .3)}" stroke-width="5" fill="none"/>`; },
  wand(t = '#5a3a22'){ return `<ellipse cx="0" cy="4" rx="66" ry="7" fill="#000" opacity=".3"/><path d="M-60 -2 L60 -10" stroke="${t}" stroke-width="7" stroke-linecap="round"/><path d="M-60 -2 L-30 -4" stroke="${dk(t, .3)}" stroke-width="9" stroke-linecap="round"/><circle cx="62" cy="-10" r="5" fill="#fff6d0"/>`; },
  staff(t = '#6a4426'){ return `<ellipse cx="0" cy="4" rx="120" ry="9" fill="#000" opacity=".3"/><path d="M-120 2 L100 -12" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M100 -12 q14 -16 4 -30 q-12 -6 -14 8" stroke="${t}" stroke-width="7" fill="none"/><circle cx="104" cy="-28" r="9" fill="#a8d8ff" opacity=".9"/>`; },
  rod(t = '#b8bcc4'){ return `<ellipse cx="0" cy="4" rx="80" ry="8" fill="#000" opacity=".3"/><path d="M-76 0 L60 -10" stroke="${t}" stroke-width="8" stroke-linecap="round"/><circle cx="68" cy="-11" r="13" fill="${dk(t, .1)}"/><circle cx="68" cy="-11" r="7" fill="#d8b040"/><path d="M-40 -3 l4 -6 m10 5 l4 -6" stroke="${dk(t, .3)}" stroke-width="2"/>`; },
  horn(t = '#d8c8a0'){ return `<ellipse cx="0" cy="4" rx="64" ry="8" fill="#000" opacity=".3"/><path d="M-60 -6 Q-10 -6 30 -34 Q46 -46 56 -30 Q40 -14 26 0 Q-10 12 -60 6 Z" fill="${t}"/><path d="M-20 -6 v10 M0 -12 v14 M20 -22 v18" stroke="${dk(t, .3)}" stroke-width="3"/><ellipse cx="54" cy="-36" rx="8" ry="12" fill="${dk(t, .5)}"/>`; },
  lamp(t = '#8a6a30'){ return `<ellipse cx="0" cy="2" rx="34" ry="7" fill="#000" opacity=".35"/><circle cx="0" cy="-46" r="36" fill="#ffcf70" opacity=".14"/><rect x="-22" y="-8" width="44" height="8" fill="${t}"/><rect x="-18" y="-70" width="36" height="62" fill="#ffcf70" opacity=".55" stroke="${t}" stroke-width="4"/>
    <ellipse cx="0" cy="-36" rx="6" ry="12" fill="#fff6d0"/><path d="M-22 -70 L0 -86 L22 -70Z" fill="${t}"/><path d="M-8 -90 q8 -14 16 0" stroke="${t}" stroke-width="3" fill="none"/>`; },
  rope(){ let s = '<ellipse cx="0" cy="3" rx="54" ry="9" fill="#000" opacity=".35"/>'; for (let i = 0; i < 6; i++) s += `<ellipse cx="0" cy="${-6 - i * 7}" rx="${48 - i * 2}" ry="12" fill="none" stroke="${i % 2 ? '#a88a58' : '#b89a68'}" stroke-width="7"/>`; return s; },
  mirror(t = '#c8a040'){ return `<ellipse cx="0" cy="2" rx="36" ry="7" fill="#000" opacity=".35"/><rect x="-6" y="-30" width="12" height="30" fill="${t}"/><ellipse cx="0" cy="-74" rx="32" ry="44" fill="${t}"/><ellipse cx="0" cy="-74" rx="24" ry="36" fill="#9ab0c0"/><path d="M-10 -96 q-10 20 0 40" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none"/>`; },
  figurine(t = '#2a2a2a'){ return `<ellipse cx="0" cy="2" rx="36" ry="7" fill="#000" opacity=".35"/><rect x="-26" y="-12" width="52" height="12" rx="3" fill="#5a4a3a"/><path d="M-20 -12 Q-24 -40 -10 -50 Q-6 -70 10 -66 L22 -74 L18 -56 Q26 -40 20 -12Z" fill="${t}"/><circle cx="6" cy="-62" r="2" fill="#e0c040"/>`; },
  lute(t = '#9a6a3a'){ return `<ellipse cx="0" cy="4" rx="80" ry="9" fill="#000" opacity=".3"/><ellipse cx="-30" cy="-16" rx="40" ry="20" fill="${t}"/><circle cx="-30" cy="-16" r="8" fill="#2a1a10"/><rect x="6" y="-20" width="70" height="8" fill="${dk(t, .3)}" transform="rotate(-6 6 -16)"/><path d="M-60 -16 L76 -24" stroke="#e8e0c8" stroke-width=".8"/>`; },
  chest(t = '#6a4426'){ return `<ellipse cx="0" cy="3" rx="54" ry="9" fill="#000" opacity=".35"/><rect x="-46" y="-48" width="92" height="48" rx="3" fill="${t}"/><path d="M-46 -48 Q0 -76 46 -48Z" fill="${lt(t, .1)}"/><path d="M-46 -48 h92 M-30 -62 v62 M30 -62 v62" stroke="#8a8a80" stroke-width="5"/><rect x="-7" y="-46" width="14" height="16" fill="#c8a040"/>`; },
  blood(){ return `<ellipse cx="0" cy="2" rx="70" ry="12" fill="#3a0808" opacity=".8"/><ellipse cx="-14" cy="0" rx="34" ry="7" fill="#6a1010" opacity=".8"/><ellipse cx="30" cy="4" rx="12" ry="3" fill="#5a0c0c"/>`; },
  fish(){ return D.jar('#8a9a5a'); },
  raven(t = '#1a1a1e'){ return `<ellipse cx="0" cy="3" rx="40" ry="7" fill="#000" opacity=".35"/><path d="M-34 -4 Q-30 -40 0 -44 Q20 -64 34 -52 L46 -50 L34 -44 Q30 -20 14 -4Z" fill="${t}"/><path d="M-34 -4 l-12 -10 m12 10 l-14 -2" stroke="${t}" stroke-width="5"/><circle cx="28" cy="-54" r="3" fill="#c8e0ff"/>`; },
};
export const FIND_KINDS = Object.keys(D);

/* ---------- words to things ---------- */
const WORDS = [
  [/potion|elixir|philter|oil of/i, 'potion'], [/holy water|vial|phial/i, 'vial'], [/trident|spear|javelin|lance|\bpike\b/i, 'spear'], [/longsword|sword|blade|scimitar|rapier|sabre/i, 'sword'], [/dagger|knife|sickle/i, 'dagger'],
  [/\baxe\b|halberd|glaive/i, 'axe'], [/hammer|maul|mace|flail|club|morningstar/i, 'hammer'], [/\bbow\b|crossbow|longbow|shortbow/i, 'bow'], [/arrows?|bolts?|quiver|ammunition/i, 'arrows'],
  [/shield/i, 'shield'], [/miner.s helmet|helmet|\bhelm\b/i, 'helmet'], [/armou?r|mail|breastplate|plate\b/i, 'armor'],
  [/letters?|envelope/i, 'letters'], [/scroll/i, 'scroll'], [/\bmap\b|chart/i, 'map'], [/diary|book|ledger|sermons?|hymnal|tome|manual|libram|journal|family trees/i, 'book'],
  [/\bkeys?\b/i, 'key'], [/\brings?\b(?!\s+around)/i, 'ring'], [/locket/i, 'locket'], [/brooch|amulet|necklace|periapt|medallion|pendant|talisman|scarab/i, 'amulet'],
  [/holy symbol|sun ?disk|morninglord/i, 'symbol'], [/goblet|chalice|\bcup\b|\bbowl\b|brazier|censer/i, 'goblet'], [/moonstone|\bgems?\b|\bjewels?\b|ruby|emerald|sapphire|diamond|pearl|ioun|\bstone of\b/i, 'gem'],
  [/crystal ball|\borb\b|sphere/i, 'orb'], [/crown|circlet|tiara|headband/i, 'crown'], [/\bhat\b|cap of/i, 'hat'],
  [/bones?|skull|skeleton|shroud/i, 'bones'], [/garlic/i, 'garlic'], [/cloak|cape|robe|mantle|clothes|finery|scarves|carpet|blanket of/i, 'cloth'],
  [/\bsalt\b|flour|grain|turnips|onions|sack|rations|supplies/i, 'sack'], [/wine|bottle|decanter|flask|jug/i, 'bottle'], [/pickled|fish/i, 'jar'],
  [/silver ore|\bore\b|vein of|fool.s silver/i, 'ore'], [/\bpicks?\b|tools|lunch pail|lamp oil/i, 'tools'], [/deck|cards|fortune/i, 'cards'], [/dolls?\b|figurine|statuette/i, 'doll'],
  [/rattle|knitted blanket/i, 'toy'], [/candle|offering bowl/i, 'candle'], [/lock of .*hair|hair tied/i, 'hair'], [/boots|slippers/i, 'boots'], [/gloves|gauntlets|bracers/i, 'gloves'],
  [/\bbelt\b|girdle/i, 'belt'], [/\bbag\b|haversack|pouch|purse/i, 'bag'], [/\bwand\b/i, 'wand'], [/\bstaff\b|quarterstaff|broom/i, 'staff'], [/\brod\b/i, 'rod'], [/horn\b/i, 'horn'],
  [/lantern|\blamp\b/i, 'lamp'], [/\brope\b/i, 'rope'], [/mirror/i, 'mirror'], [/lute|harp|pipes|drum|instrument|fiddle|lyre/i, 'lute'], [/raven|crow/i, 'raven'], [/dried blood/i, 'blood'],
];
const COIN = /(\d+)?\s*(copper|silver|gold|electrum|platinum) (?:pieces|coins?)|\bcoins?\b/i;
const TINT = {
  potion:[[/healing/i, '#c01818'], [/poison/i, '#3a9a2a'], [/fire|flame/i, '#e8701a'], [/invisib/i, '#dde8f0'], [/giant/i, '#8a5a2a'], [/water breathing|swimming/i, '#2a8ac8'], [/flying|climbing/i, '#c8d8ff'], [/mind|clairvoy/i, '#a050d0'], [/heroism|courage/i, '#e8c040'], [/.*/, '#7a3ab0']],
  book:[[/diary|journal/i, '#3a2a4a'], [/hymnal|sermon/i, '#2a2a2a'], [/ledger/i, '#3a4a2a'], [/.*/, '#5a2418']],
  ring:[[/gold/i, METAL.gold], [/.*/, METAL.silver]], cloth:[[/fur/i, '#6a5040'], [/good cloak/i, '#2a3a5a'], [/finery|noble/i, '#5a1a2a'], [/scarves/i, '#8a3a6a'], [/.*/, '#3a3a4a']],
  sack:[[/salt/i, '#d8d4cc'], [/flour/i, '#c8c4b4'], [/.*/, '#a08a62']], goblet:[[/gold/i, METAL.gold], [/.*/, METAL.silver]], key:[[/silver/i, METAL.silver], [/.*/, '#b8903a']],
  gem:[[/moonstone|pearl/i, '#d8e4f0'], [/emerald/i, '#2aa860'], [/sapphire/i, '#2a5ac8'], [/diamond/i, '#e8f4ff'], [/.*/, '#c03050']],
  dagger:[[/silver/i, '#dfe4ea'], [/.*/, '#b8bcc4']], sword:[[/silver/i, '#dfe4ea'], [/.*/, '#b8bcc4']], symbol:[[/gilt|gold|morninglord/i, METAL.gold], [/.*/, METAL.silver]],
};
const tintFor = (k, text) => { const t = TINT[k]; if (!t) return undefined; for (const [re, c] of t) if (re.test(text)) return c; };

/* What a line of found words shows: up to three things, in the order the words name them, coins with their metal. */
export function findKinds(text){
  const s = String(text || ''); if (!s || /^dm:/i.test(s.trim())) return [];
  const hits = [];
  for (const [re, k] of WORDS){ const m = re.exec(s); if (m && !hits.some(h => h.k === k)) hits.push({ k, i:m.index }); }
  const c = COIN.exec(s); if (c){ const metal = (c[2] || (/gold/i.test(s) ? 'gold' : 'silver')).toLowerCase(); hits.push({ k:'coins', i:c.index, t:METAL[metal] }); }
  // a ring "too small for any living finger" is a ring, not a set of bones; "bones in a shroud" keep their coins
  return hits.sort((a, b) => a.i - b.i).slice(0, 3).map(h => ({ k:h.k, ...(h.t || tintFor(h.k, s) ? { t:h.t || tintFor(h.k, s) } : {}) }));
}

/* A catalogue item (a magic item, a weapon, a piece of gear) as one thing to draw, glowing if it's magic. */
export function itemFind(item){
  const n = String(item?.n || item?.name || item || ''), type = String(item?.type || ''), rar = String(item?.rarity || '').toLowerCase().replace(/\s*\(.*$/, '').trim();
  const byType = /^potion/i.test(type) ? 'potion' : /^ring/i.test(type) ? 'ring' : /^wand/i.test(type) ? 'wand' : /^staff/i.test(type) ? 'staff' : /^rod/i.test(type) ? 'rod' : /^scroll/i.test(type) ? 'scroll'
    : /^armor/i.test(type) ? (/shield/i.test(n) ? 'shield' : 'armor') : '';
  const k = byType || findKinds(n)[0]?.k || (/weapon/i.test(type) ? 'sword' : 'gem');
  const g = RARITY_GLOW[rar] ? rar : (item?.magic || (type && rar !== 'mundane') ? 'uncommon' : undefined);   // (a catalogue's magic item whose rarity varies still glows)
  const t = tintFor(k, n);
  return { k, ...(t ? { t } : {}), ...(g ? { g } : {}) };
}

/* A room's hoard as things on the table: its coins by metal, its items, its art. */
export function hoardFinds(h){
  if (!h) return [];
  const out = [], c = h.coins || {};
  for (const [m, key] of [['gp', 'gold'], ['sp', 'silver'], ['cp', 'copper'], ['pp', 'platinum']]) if (c[m] > 0 && out.length < 2) out.push({ k:'coins', t:METAL[key] });
  for (const it of h.items || []) if (out.length < 5) out.push(itemFind({ ...it, rarity:it.rarity === 'mundane' ? '' : it.rarity }));
  for (const a of h.art || []) if (out.length < 5){ const f0 = findKinds(a.desc)[0]; if (f0) out.push(f0); }
  for (const k of h.keys || []) if (out.length < 5) out.push({ k:'key' });
  return out;
}

/* ---------- the table ---------- */
// each thing's half-width and height as drawn, so the big ones (a sword, a staff) shrink to their place on the table
const SIZE = { sword:[122, 30], spear:[124, 26], staff:[124, 50], bow:[104, 50], axe:[96, 50], hammer:[92, 34], dagger:[76, 20], map:[92, 36], book:[72, 30], letters:[66, 46], scroll:[70, 30],
  cloth:[72, 64], bones:[78, 60], tools:[80, 50], rod:[82, 26], lute:[82, 40], garlic:[72, 36], toy:[68, 62], wand:[68, 16], ore:[72, 50], belt:[74, 40], gloves:[64, 40], horn:[66, 50],
  coins:[66, 70], arrows:[70, 40], armor:[60, 160], bottle:[30, 148], shield:[56, 120], blood:[70, 14], candle:[50, 80], key:[60, 24], hair:[56, 30], cards:[56, 70], rope:[54, 50],
  potion:[44, 110], vial:[34, 106], mirror:[34, 118], lamp:[36, 94], orb:[42, 96], goblet:[36, 104], boots:[50, 96], sack:[52, 110], jar:[40, 92], chest:[54, 76], doll:[34, 82] };
const clean = list => (Array.isArray(list) ? list : [list]).map(x => typeof x === 'string' ? { k:x } : x).filter(x => x && D[x.k]).slice(0, 5);

export function findSVG(list, { w = 640, h, seed } = {}){
  const L = clean(list); if (!L.length) return '';
  const W = 640, H = 320, key = seed ?? JSON.stringify(L), r = rng(hash(key)), P = 'fd' + (hash(key) % 1e6).toString(36);
  const left = r() < .5, cx = left ? 70 : 570;
  let s = `<defs><radialGradient id="${P}l" cx="${cx / W}" cy=".45" r=".9"><stop offset="0" stop-color="#7a4a22"/><stop offset=".35" stop-color="#2a1a10"/><stop offset="1" stop-color="#08060a"/></radialGradient>
    <linearGradient id="${P}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a22"/><stop offset="1" stop-color="#1a0e08"/></linearGradient>
    <radialGradient id="${P}p" cx="${(cx + (left ? 220 : -220)) / W}" cy=".85" r=".6"><stop offset="0" stop-color="#ffcf80" stop-opacity=".32"/><stop offset="1" stop-color="#ffcf80" stop-opacity="0"/></radialGradient>
    <radialGradient id="${P}v" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
    ${Object.entries(RARITY_GLOW).map(([k, c]) => `<radialGradient id="${P}g${k.replace(' ', '')}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".5" stop-color="${c}" stop-opacity=".18"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
    <rect width="${W}" height="${H}" fill="url(#${P}l)"/>`;
  for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++){ const x = i * 80 - (row % 2) * 40 + r() * 6, y = row * 32; s += `<rect x="${f(x)}" y="${y}" width="76" height="29" rx="3" fill="#000" opacity="${f(.12 + r() * .14)}"/>`; }
  s += `<path d="M0 226 H${W} V${H} H0Z" fill="url(#${P}t)"/><path d="M0 226 H${W}" stroke="#8a5a32" stroke-width="3" opacity=".6"/>`;
  for (let i = 0; i < 6; i++){ const y = 238 + i * 14 + r() * 4; s += `<path d="M0 ${f(y)} Q${W / 2} ${f(y + r() * 6 - 3)} ${W} ${f(y + 2)}" stroke="#000" stroke-width="1.2" opacity=".35" fill="none"/>`; }
  s += `<rect y="226" width="${W}" height="${H - 226}" fill="url(#${P}p)"/>`;
  // the candle that lights them
  s += `<circle cx="${cx}" cy="150" r="90" fill="#ffcf70" opacity=".07"/><rect x="${cx - 12}" y="178" width="24" height="70" fill="#e6dcc4"/><path d="M${cx - 12} 178 q6 14 0 26" stroke="#d0c4a8" stroke-width="4" fill="none"/>
    <ellipse cx="${cx}" cy="160" rx="8" ry="17" fill="#ffc050"/><ellipse cx="${cx}" cy="165" rx="4" ry="9" fill="#fff6d0"/><ellipse cx="${cx}" cy="250" rx="34" ry="7" fill="#000" opacity=".4"/>`;
  const n = L.length, sc = [0, 2, 1.6, 1.35, 1.1, .95][n], span = left ? [165, 622] : [18, 475], slot = (span[1] - span[0]) / n;
  L.forEach((it, i) => {
    const [hw, ht] = SIZE[it.k] || [52, 100], k = Math.min(sc * (i % 2 ? 1.04 : .96), slot * .56 / hw, 236 / ht);
    const x = span[0] + slot * (i + .5), y = 266 + (n > 1 ? (i % 2) * 20 : 8);
    const glow = it.g && RARITY_GLOW[it.g] ? `<ellipse cx="0" cy="-40" rx="96" ry="88" fill="url(#${P}g${it.g.replace(' ', '')})"/>` : '';
    s += `<g transform="translate(${f(x)} ${f(y)}) scale(${f(k * 100) / 100})">${glow}${D[it.k](it.t, it.g, r)}</g>`;
  });
  s += `<rect width="${W}" height="${H}" fill="url(#${P}v)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${f(h ?? w * H / W)}" role="img" aria-label="What was found">${s}</svg>`;
}
