/* DAYS OFF, PAINTED — the hero at what they chose to do between adventures: a sickbed by a misted window, a stall in
   the market, a master and a slate, a desk in the library under a candle, a long table in the tavern, a lantern on
   the wall at night with eyes in the trees, a bench of tools and sparks. The hero wears their own colour.
   downtimeSVG(activity, { col, seed }, { w }). Pure: strings only. 640 by 300. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 11; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const DOWNTIME_KINDS = ['recuperate', 'work', 'train', 'research', 'carouse', 'watch', 'craft'];
const okCol = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#6a2a2a';

// a standing figure: body in a colour, a head, arms set by pose ('down', 'up' (a raised arm), 'point', 'hold')
function fig(x, y, c, { pose = 'down', skin = '#c8a080', s = 1, hair = '#2a1a10' } = {}){
  const S = v => f(v * s);
  const arm = pose === 'up' ? `<path d="M${x + S(8)} ${y - S(40)} L${x + S(20)} ${y - S(64)}" stroke="${c}" stroke-width="${S(7)}" stroke-linecap="round"/>`
    : pose === 'point' ? `<path d="M${x + S(8)} ${y - S(40)} L${x + S(32)} ${y - S(48)}" stroke="${c}" stroke-width="${S(7)}" stroke-linecap="round"/>`
    : pose === 'hold' ? `<path d="M${x + S(8)} ${y - S(40)} L${x + S(20)} ${y - S(30)}" stroke="${c}" stroke-width="${S(7)}" stroke-linecap="round"/>`
    : `<path d="M${x + S(9)} ${y - S(40)} L${x + S(11)} ${y - S(20)}" stroke="${c}" stroke-width="${S(7)}" stroke-linecap="round"/>`;
  return `<ellipse cx="${x}" cy="${y + 1}" rx="${S(16)}" ry="${S(4)}" fill="#000" opacity=".35"/>
  <path d="M${x - S(12)} ${y} L${x - S(10)} ${y - S(44)} Q${x} ${y - S(52)} ${x + S(10)} ${y - S(44)} L${x + S(12)} ${y} Z" fill="${c}" stroke="#140c08" stroke-width="1.5"/>
  <path d="M${x - S(9)} ${y - S(40)} L${x - S(12)} ${y - S(20)}" stroke="${c}" stroke-width="${S(7)}" stroke-linecap="round"/>${arm}
  <circle cx="${x}" cy="${y - S(58)}" r="${S(10)}" fill="${skin}" stroke="#140c08" stroke-width="1.2"/><path d="M${x - S(10)} ${y - S(60)} Q${x} ${y - S(74)} ${x + S(10)} ${y - S(60)} Q${x} ${y - S(66)} ${x - S(10)} ${y - S(60)} Z" fill="${hair}"/>`;
}
const candle = (x, y, s = 1) => `<circle cx="${x}" cy="${f(y - 18 * s)}" r="${f(34 * s)}" fill="#ffb040" opacity=".14"/><rect x="${f(x - 4 * s)}" y="${f(y - 14 * s)}" width="${f(8 * s)}" height="${f(14 * s)}" fill="#e8dcc0"/><ellipse cx="${x}" cy="${f(y - 20 * s)}" rx="${f(3 * s)}" ry="${f(6 * s)}" fill="#ffd070"/>`;
const planks = (fill, line, h = 230) => `<rect width="640" height="${h}" fill="${fill}"/>${Array.from({ length:17 }, (_, i) => `<path d="M${i * 40} 0 V${h}" stroke="${line}" stroke-width="3"/>`).join('')}`;
const books = (x, y, w, r) => { let s = '', px = x; while (px < x + w - 6){ const bw = 6 + r() * 7, bh = 22 + r() * 12; s += `<rect x="${f(px)}" y="${f(y - bh)}" width="${f(bw)}" height="${f(bh)}" fill="${['#6a1a1a', '#1a3a5a', '#3a5a2a', '#6a5a1a', '#4a2a4a', '#2a2a2a', '#7a4a1a'][Math.floor(r() * 7)]}" stroke="#140c08"/><path d="M${f(px + 1)} ${f(y - bh + 5)} h${f(bw - 2)}" stroke="#c8a050" stroke-width="1"/>`; px += bw + .5; } return s; };

const SCENE = {
  recuperate(c, r){
    return `${planks('#3a2818', '#2a1c10', 220)}<rect y="220" width="640" height="80" fill="#2a1c10"/>
    <rect x="70" y="40" width="130" height="110" fill="#1a2030" stroke="#1e120a" stroke-width="10"/><circle cx="160" cy="72" r="14" fill="#e8e0c8"/><path d="M70 120 Q135 100 200 124 V150 H70 Z" fill="#8a8aa0" opacity=".5"/><path d="M135 40 V150 M70 95 H200" stroke="#1e120a" stroke-width="6"/>
    <rect x="240" y="150" width="320" height="70" rx="6" fill="#5a3e24" stroke="#1e120a" stroke-width="4"/><rect x="236" y="110" width="22" height="110" rx="4" fill="#4a321c"/><rect x="546" y="130" width="20" height="90" rx="4" fill="#4a321c"/>
    <rect x="262" y="140" width="70" height="26" rx="12" fill="#e8dcc0"/><circle cx="300" cy="138" r="17" fill="#c8a080" stroke="#140c08" stroke-width="1.5"/><path d="M283 134 Q300 116 317 134 Q300 126 283 134" fill="#2a1a10"/><path d="M292 140 q3 2 6 0 M302 140 q3 2 6 0" stroke="#140c08" stroke-width="1.5" fill="none"/>
    <path d="M300 160 Q420 130 548 156 L548 200 Q420 210 300 200 Z" fill="${c}" stroke="#140c08" stroke-width="2"/><path d="M320 170 Q420 150 540 168" stroke="#000" stroke-width="2" opacity=".25" fill="none"/>
    <rect x="580" y="170" width="44" height="50" fill="#4a321c"/>${candle(594, 170)}<rect x="606" y="158" width="12" height="12" rx="2" fill="#8a7a6a"/><path d="M612 154 q-4 -8 0 -14 q4 -6 0 -12" stroke="#c8c0b0" stroke-width="2" fill="none" opacity=".6"/>
    <text x="440" y="110" font-family="Georgia,serif" font-size="22" fill="#e8dcc0" opacity=".6" font-style="italic">z</text><text x="458" y="92" font-family="Georgia,serif" font-size="16" fill="#e8dcc0" opacity=".45" font-style="italic">z</text>`;
  },
  work(c, r){
    return `<rect width="640" height="300" fill="#5a5e66"/><rect y="0" width="640" height="120" fill="#7a7e86"/>
    ${[[30, 90, 120], [170, 70, 110], [480, 80, 130]].map(([x, h, w]) => `<rect x="${x}" y="${190 - h}" width="${w}" height="${h}" fill="#4a3e32"/><path d="M${x - 8} ${190 - h} L${x + w / 2} ${150 - h} L${x + w + 8} ${190 - h} Z" fill="#3a2a22"/><rect x="${x + w / 2 - 10}" y="${200 - h * .55}" width="18" height="22" fill="#2a2018"/>`).join('')}
    <rect y="190" width="640" height="110" fill="#4a4640"/>${Array.from({ length:20 }, () => `<ellipse cx="${f(r() * 640)}" cy="${f(200 + r() * 90)}" rx="${f(8 + r() * 10)}" ry="4" fill="#3a3630"/>`).join('')}
    ${fig(360, 188, c, { pose:"hold" })}<rect x="250" y="160" width="220" height="60" fill="#5a4028" stroke="#1e1208" stroke-width="3"/><path d="M240 96 H480 L470 126 H250 Z" fill="#e8dcc0"/>${Array.from({ length:6 }, (_, i) => `<path d="M${250 + i * 40} 96 h20 l-2 30 h-20 Z" fill="${c}"/>`).join('')}
    <path d="M256 126 V160 M464 126 V160" stroke="#3a2614" stroke-width="5"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${280 + i * 18}" cy="156" r="8" fill="${['#a83a2a', '#c8a030', '#6a8a3a', '#a83a2a', '#c8a030'][i]}"/>`).join('')}<rect x="390" y="146" width="40" height="14" fill="#8a6a3e"/>
    ${fig(540, 250, '#4a5a6a', { pose:'point', s:1.1, hair:'#6a5a4a' })}
    ${[0, 1, 2].map(i => `<ellipse cx="440" cy="${156 - i * 4}" rx="9" ry="3" fill="#e8c860" stroke="#8a6a20"/>`).join('')}
    <rect x="100" y="230" width="44" height="34" fill="#6a4a28" stroke="#2a1a0e" stroke-width="2"/><rect x="150" y="240" width="34" height="24" fill="#6a4a28" stroke="#2a1a0e" stroke-width="2"/>`;
  },
  train(c){
    return `<rect width="640" height="300" fill="#2a241e"/>${Array.from({ length:5 }, (_, j) => Array.from({ length:11 }, (_, i) => `<rect x="${i * 64 - (j % 2) * 32}" y="${j * 44}" width="62" height="42" fill="#3a322a" stroke="#221c16"/>`).join('')).join('')}
    <rect y="220" width="640" height="80" fill="#1e1812"/>
    <rect x="90" y="50" width="200" height="120" fill="#1e2a22" stroke="#5a4028" stroke-width="10"/>
    <text x="110" y="90" font-family="Georgia,serif" font-size="22" fill="#e8e0d0" opacity=".85">ᚨ ᛒ ᚲ — a b c</text><text x="110" y="124" font-family="Georgia,serif" font-size="18" fill="#e8e0d0" opacity=".7">Sva, svanna, svaj</text>
    <path d="M110 140 h120" stroke="#e8e0d0" stroke-width="2" opacity=".5"/><rect x="250" y="160" width="24" height="6" fill="#e8e0d0"/>
    ${fig(330, 250, '#5a5650', { pose:'point', s:1.25, hair:'#c8c0b0' })}<path d="M318 190 Q330 214 342 190" fill="#e8e0d0"/>
    <rect x="430" y="190" width="70" height="8" fill="#5a4028"/><path d="M440 198 V250 M490 198 V250" stroke="#4a3220" stroke-width="5"/><path d="M432 190 L462 178 L466 190 Z M466 190 L470 178 L500 190 Z" fill="#e8dcc0" stroke="#6a5a40"/>
    ${fig(540, 254, c, { pose:'hold' })}<rect x="552" y="214" width="20" height="14" fill="#6a1a1a" stroke="#2a0a0a"/>`;
  },
  research(c, r){
    return `<rect width="640" height="300" fill="#1e1610"/>
    ${[40, 100, 160].map(y => `<rect x="0" y="${y}" width="640" height="8" fill="#4a3220"/>${books(4, y, 632, r)}`).join('')}
    <rect y="200" width="640" height="100" fill="#14100a"/>
    <rect x="160" y="200" width="320" height="16" fill="#5a3e24" stroke="#1e120a" stroke-width="3"/><path d="M180 216 V290 M460 216 V290" stroke="#3a2614" stroke-width="10"/>
    <path d="M250 200 Q290 186 320 196 Q350 186 390 200 Z" fill="#e8dcc0" stroke="#8a7a5a"/><path d="M320 196 V200" stroke="#8a7a5a"/>${[0, 1, 2, 3].map(i => `<path d="M${262 + i * 2} ${194 + i * 1} h${42 - i * 4} M${334} ${193 + i * 1.5} h${44 - i * 4}" stroke="#6a5a40" stroke-width="1"/>`).join('')}
    ${candle(214, 200, 1.2)}<rect x="420" y="186" width="18" height="14" rx="3" fill="#1a1a2a"/><path d="M432 186 L452 156" stroke="#e8e0d0" stroke-width="2"/>
    <rect x="396" y="190" width="18" height="10" fill="#6a1a1a"/><rect x="398" y="182" width="16" height="8" fill="#1a3a5a"/>
    <path d="M300 300 L296 240 Q320 226 344 240 L340 300 Z" fill="${c}" stroke="#140c08" stroke-width="2"/><circle cx="320" cy="226" r="14" fill="#2a1a10"/>`;
  },
  carouse(c, r){
    return `${planks('#4a2e18', '#3a2210', 230)}<rect y="230" width="640" height="70" fill="#2a1a0e"/>
    <path d="M500 230 V110 Q560 70 620 110 V230 Z" fill="#1a0e08" stroke="#5a5650" stroke-width="10"/><path d="M520 230 Q560 150 600 230 Z" fill="#ff8a30"/><path d="M534 230 Q560 180 586 230 Z" fill="#ffd070"/><circle cx="560" cy="200" r="90" fill="#ff8a30" opacity=".1"/>
    <rect x="40" y="40" width="100" height="70" fill="#6a1a1a"/><path d="M40 110 L90 130 L140 110 Z" fill="#6a1a1a"/><circle cx="90" cy="74" r="16" fill="#c8a050"/>
    ${fig(150, 250, '#5a4a3a', { pose:'up', hair:'#8a5a2a' })}${fig(260, 246, c, { pose:'up' })}${fig(370, 250, '#3a4a3a', { pose:'up', hair:'#c8c0b0' })}
    ${[170, 280, 390].map(x => `<rect x="${x - 4}" y="${172}" width="12" height="14" rx="2" fill="#8a6a3e" stroke="#2a1a0e"/><ellipse cx="${x + 2}" cy="171" rx="7" ry="3" fill="#f0ece0"/>`).join('')}
    <rect x="100" y="230" width="380" height="16" fill="#5a3e24" stroke="#1e120a" stroke-width="3"/><path d="M120 246 V290 M460 246 V290" stroke="#3a2614" stroke-width="10"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${170 + i * 70}" y="216" width="14" height="14" rx="2" fill="#8a6a3e" stroke="#2a1a0e"/>`).join('')}<rect x="240" y="222" width="10" height="10" fill="#e8e0d0" transform="rotate(20 245 227)"/><circle cx="244" cy="226" r="1.5" fill="#1a1a1a"/>`;
  },
  watch(c, r){
    return `<rect width="640" height="300" fill="#0c0e1a"/>${Array.from({ length:40 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 120)}" r="${f(.5 + r())}" fill="#e8e0c8" opacity="${f(.3 + r() * .6)}"/>`).join('')}
    <circle cx="520" cy="56" r="18" fill="#e8e0c8"/><circle cx="520" cy="56" r="40" fill="#e8e0c8" opacity=".1"/>
    <path d="M60 110 L74 66 L82 66 L84 46 L90 46 L92 66 L102 66 L114 110 Z" fill="#06060c"/><rect x="86" y="74" width="2.5" height="4" fill="#ff3a2a"/>
    ${Array.from({ length:18 }, (_, i) => { const x = i * 38 + r() * 14, h = 70 + r() * 50; return `<path d="M${f(x)} ${f(190 - h)} L${f(x + 22)} 190 L${f(x - 22)} 190 Z" fill="#081008"/>`; }).join('')}<rect y="186" width="640" height="30" fill="#081008"/>
    ${[[90, 176], [210, 160], [470, 170], [590, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#ffd040"/><circle cx="${x + 9}" cy="${y}" r="2.6" fill="#ffd040"/>`).join('')}
    <rect y="216" width="640" height="84" fill="#141210"/>${Array.from({ length:58 }, (_, i) => `<path d="M${i * 11} 300 V${f(226 + r() * 6)} l5 -8 l5 8 V300 Z" fill="#4a3622" stroke="#1a100a"/>`).join('')}
    <rect y="246" width="640" height="10" fill="#3a2614"/>
    ${fig(300, 246, c, { pose:'hold' })}<path d="M320 216 V226" stroke="#2a1a0e" stroke-width="1.5"/><rect x="315" y="224" width="10" height="13" rx="2" fill="#ffd070" stroke="#2a1a0e"/><circle cx="320" cy="230" r="40" fill="#ffb040" opacity=".18"/>
    <path d="M286 246 L272 150" stroke="#5a4a3a" stroke-width="3"/><path d="M268 150 L272 136 L276 150 Z" fill="#a8a8b0"/>`;
  },
  craft(c, r){
    return `${planks('#2e2218', '#221810', 220)}<rect y="220" width="640" height="80" fill="#1a120c"/>
    <rect x="60" y="40" width="240" height="110" fill="#4a3624" stroke="#2a1a0e" stroke-width="4"/>${Array.from({ length:40 }, (_, i) => `<circle cx="${72 + (i % 10) * 24}" cy="${52 + Math.floor(i / 10) * 26}" r="2" fill="#1a120c"/>`).join('')}
    <path d="M90 60 v50 M82 60 h16 v10 h-16 Z" stroke="#7a7a80" stroke-width="5" fill="#7a7a80"/><path d="M130 60 v56" stroke="#6a4a2a" stroke-width="5"/><path d="M130 60 l26 6 v40 l-26 4" fill="#9a9aa0" stroke="#4a4a50"/>
    <path d="M190 58 l10 54 M210 58 l-10 54" stroke="#5a5a60" stroke-width="5"/><path d="M240 60 v50" stroke="#6a4a2a" stroke-width="5"/><path d="M232 60 h16 l-8 -10 Z" fill="#9a9aa0"/>
    <path d="M520 220 V130 Q560 100 600 130 V220 Z" fill="#2a2420" stroke="#4a4440" stroke-width="6"/><path d="M536 220 Q560 160 584 220 Z" fill="#ff6a20"/><circle cx="560" cy="200" r="80" fill="#ff7a20" opacity=".12"/>
    <rect x="200" y="196" width="280" height="18" fill="#5a3e24" stroke="#1e120a" stroke-width="3"/><path d="M220 214 V290 M460 214 V290" stroke="#3a2614" stroke-width="12"/>
    <path d="M300 186 h70 l10 8 h-90 Z" fill="#9aa0a8" stroke="#4a4a50"/><path d="M370 188 h-70" stroke="#e8e8f0" stroke-width="1.5"/><rect x="380" y="186" width="20" height="8" fill="#5a3e24"/>
    ${fig(330, 290, c, { pose:'up', s:1.2 })}<path d="M352 214 l14 -12" stroke="#4a3220" stroke-width="5"/><rect x="360" y="194" width="16" height="10" fill="#6a6a70" transform="rotate(-40 368 199)"/>
    ${Array.from({ length:12 }, () => { const a = -Math.PI * (.15 + r() * .7), d = 10 + r() * 30; return `<path d="M340 186 l${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}" stroke="#ffc040" stroke-width="1.5"/>`; }).join('')}
    <path d="M140 300 v-30 h40 v30" fill="#4a3220"/>${[0, 1, 2].map(i => `<rect x="${144 + i * 12}" y="262" width="8" height="10" fill="#8a6a3e"/>`).join('')}`;
  },
};

export function downtimeSVG(activity, { col = '', seed = 1 } = {}, { w = 640 } = {}){
  const k = DOWNTIME_KINDS.includes(activity) ? activity : 'craft', r = rng(seed);
  const H = Math.round(w * 300 / 640);
  return `<svg viewBox="0 0 640 300" width="${w}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Days off: ${k}">${SCENE[k](okCol(col), r)}
  <rect width="640" height="300" fill="none" stroke="#000" stroke-width="10" opacity=".35"/></svg>`;
}
