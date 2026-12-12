/* CREATURE PLATES — a painted plate for every creature in the bestiary, drawn entirely in code as an SVG string
   (no DOM, no files, no art prompts). Each mini shape on the map (wolf, wraith, hag, the Seep's husks and its
   Mind …) has a figure drawn here, tinted from the creature's own colour and eyes, set against a backdrop for
   its family (Barovia's moonlit pines, the Seep's dripping mine, Saint Andral's crypt, the road at dusk), with
   ground fog, a rim of light and a nameplate. The same creature gives the same plate on every screen, so the
   table sends only its id and each phone and TV draws it itself. Pure: no DOM, no Three.js. */

const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const f = n => Math.round(n * 10) / 10;
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hex = c => { const m = /^#?([0-9a-f]{6})$/i.exec(String(c || '').trim()) || /^#?([0-9a-f]{3})$/i.exec(String(c || '').trim()); if (!m) return [128, 120, 110]; let s = m[1]; if (s.length === 3) s = s.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); };
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };

/* ---------- backdrops, by family ---------- */
// sky top, sky low, ground, accent (moon/glow/rim)
const BACKS = {
  barovia:{ top:'#0c1424', low:'#2a3448', ground:'#0a0c10', glow:'#d8e4ff', kind:'pines' },
  seep:   { top:'#040a08', low:'#123026', ground:'#050806', glow:'#7af0c0', kind:'mine' },
  bloom:  { top:'#0a0a06', low:'#2a3418', ground:'#080806', glow:'#c8f070', kind:'woods' },
  andral: { top:'#0a0a10', low:'#2a2a38', ground:'#08080a', glow:'#e8ecff', kind:'crypt' },
  dread:  { top:'#0e0610', low:'#341a30', ground:'#0a060a', glow:'#ffb8e0', kind:'graves' },
  folk:   { top:'#140a0a', low:'#5a2a18', ground:'#0c0806', glow:'#ffb060', kind:'road' },
  srd:    { top:'#0c0c0e', low:'#30302e', ground:'#0a0a0a', glow:'#f0e0c0', kind:'stone' },
};
const familyBack = fam => BACKS[fam] || (fam === 'library' ? BACKS.srd : BACKS.barovia);

function backdrop(B, P, r){
  let s = `<rect width="640" height="480" fill="url(#${P}sky)"/>`;
  if (B.kind === 'pines' || B.kind === 'graves' || B.kind === 'road'){
    const mx = 120 + r() * 400;
    s += `<circle cx="${f(mx)}" cy="92" r="64" fill="${B.glow}" opacity=".08"/><circle cx="${f(mx)}" cy="92" r="34" fill="${mix(B.glow, '#ffffff', .3)}" opacity="${B.kind === 'road' ? .35 : .55}"/>`;
  }
  if (B.kind === 'pines' || B.kind === 'woods'){
    for (let i = 0; i < 16; i++){ const x = i * 44 - 10 + r() * 20, h = 120 + r() * 120, w = 26 + r() * 16, y = 410;
      s += `<path d="M${f(x)} ${f(y - h)} L${f(x - w)} ${y} L${f(x + w)} ${y} Z" fill="${mix(B.top, B.low, .35)}" opacity="${f(.55 + r() * .35)}"/>`; }
  }
  if (B.kind === 'graves'){
    for (let i = 0; i < 9; i++){ const x = 20 + i * 72 + r() * 20, h = 40 + r() * 34;
      s += `<path d="M${f(x)} 412 v-${f(h)} a16 16 0 0 1 32 0 v${f(h)} Z" fill="${mix(B.top, B.low, .5)}"/>`;
      if (r() < .4) s += `<path d="M${f(x + 16)} ${f(412 - h - 30)} v26 M${f(x + 6)} ${f(412 - h - 20)} h20" stroke="${mix(B.top, B.low, .5)}" stroke-width="5"/>`; }
  }
  if (B.kind === 'road'){
    s += `<path d="M0 360 Q160 330 320 352 T640 340 L640 420 L0 420 Z" fill="${mix(B.low, '#000000', .55)}"/><path d="M250 480 Q300 400 330 356 Q350 400 420 480 Z" fill="${mix(B.low, B.ground, .5)}" opacity=".6"/>`;
  }
  if (B.kind === 'mine'){
    s += `<path d="M0 0 H640 V70 Q560 120 520 60 Q460 130 400 70 Q330 140 270 74 Q200 130 150 64 Q90 120 0 80 Z" fill="#020403"/>`;
    for (let i = 0; i < 4; i++){ const x = 60 + i * 170 + r() * 30; s += `<path d="M${f(x)} 0 v410 M${f(x - 18)} 0 v410" stroke="#1c1408" stroke-width="10" opacity=".8"/><path d="M${f(x - 30)} 40 h60" stroke="#1c1408" stroke-width="12"/>`; }
    for (let i = 0; i < 14; i++){ const x = r() * 640, l = 20 + r() * 60; s += `<path d="M${f(x)} ${f(60 + r() * 30)} v${f(l)}" stroke="${B.glow}" stroke-width="2" opacity="${f(.15 + r() * .25)}" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(95 + l)}" r="2.5" fill="${B.glow}" opacity=".5"/>`; }
  }
  if (B.kind === 'crypt' || B.kind === 'stone'){
    for (let i = 0; i < 4; i++){ const x = 10 + i * 170;
      s += `<path d="M${x} 410 V160 a75 75 0 0 1 150 0 V410" fill="none" stroke="${mix(B.low, '#000000', .3)}" stroke-width="18"/>`; }
    if (B.kind === 'crypt') for (let i = 0; i < 5; i++){ const x = 40 + i * 140 + r() * 30, y = 330 + r() * 40;
      s += `<rect x="${f(x)}" y="${f(y)}" width="10" height="${f(410 - y)}" fill="#d8d0b8" opacity=".5"/><ellipse cx="${f(x + 5)}" cy="${f(y - 8)}" rx="5" ry="10" fill="#ffd890"/><circle cx="${f(x + 5)}" cy="${f(y - 6)}" r="26" fill="#ffd890" opacity=".1"/>`; }
  }
  s += `<rect y="400" width="640" height="80" fill="${B.ground}"/>`;
  return s;
}

/* ---------- the figures ----------
   Each drawer works in its own frame: feet on y = 0, centred on x = 0, about 300 tall for a man-sized creature.
   c = { body, lit, dark, eye, glow, line, r, b } (b is the creature). */
const eyes = (c, pts, rad = 5) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${rad * 2.6}" fill="${c.eye}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${rad}" fill="${c.eye}"/>`).join('');
const blade = (x1, y1, x2, y2, col = '#c8ccd0') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="6" stroke-linecap="round"/><path d="M${f(x1 + (x2 - x1) * .1 - 14)} ${f(y1 + (y2 - y1) * .1)} h28" stroke="#6a5a3a" stroke-width="6" stroke-linecap="round"/>`;
const id = (c, ...k) => k.some(w => String(c.b.id || '').includes(w) || String(c.b.name || '').toLowerCase().includes(w));

function cloakFigure(c, { hood = false, hat = false, helm = false, bulk = 1, prop = 'blade' } = {}){
  const w = 48 * bulk;
  let s = `<path d="M${-w} -205 Q${-w - 10} -120 ${-w - 26} 0 H${w + 26} Q${w + 10} -120 ${w} -205 Q0 -222 ${-w} -205 Z" fill="url(#${c.P}body)"/>`;
  s += `<path d="M${-w + 6} -200 Q-20 -110 -34 0" stroke="${c.dark}" stroke-width="3" fill="none" opacity=".6"/><path d="M${w - 6} -200 Q20 -110 34 0" stroke="${c.dark}" stroke-width="3" fill="none" opacity=".6"/>`;
  s += `<path d="M${-w} -200 Q${-w - 22} -140 ${-w - 14} -96" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/>`;
  s += `<circle cx="0" cy="-238" r="27" fill="${c.skin}"/><path d="M-27 -238 a27 27 0 0 0 54 0" fill="${c.dark}" opacity=".35"/>`;
  s += eyes(c, [[-9, -241], [9, -241]], 3);
  if (hood) s += `<path d="M-40 -205 Q-46 -280 0 -284 Q46 -280 40 -205 Q30 -236 0 -238 Q-30 -236 -40 -205 Z" fill="${c.dark}"/><path d="M-26 -246 Q0 -276 26 -246 L24 -214 Q0 -208 -24 -214 Z" fill="#000" opacity=".55"/>` + eyes(c, [[-9, -236], [9, -236]], 3);
  if (hat) s += `<ellipse cx="0" cy="-262" rx="56" ry="10" fill="${c.dark}"/><path d="M-28 -262 Q-26 -300 0 -302 Q26 -300 28 -262 Z" fill="${c.dark}"/><path d="M20 -280 Q60 -310 70 -290" stroke="${c.lit}" stroke-width="4" fill="none"/>`;
  if (helm) s += `<path d="M-30 -232 Q-32 -276 0 -278 Q32 -276 30 -232 Z" fill="#8a9098"/><rect x="-24" y="-246" width="48" height="6" fill="#20242a"/><path d="M0 -278 v-14" stroke="#8a9098" stroke-width="5"/>`;
  if (prop === 'blade') s += `<path d="M${w} -200 Q${w + 26} -150 ${w + 30} -112" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/>` + blade(w + 30, -112, w + 76, -250);
  if (prop === 'staff') s += `<path d="M${w} -200 Q${w + 26} -150 ${w + 24} -120" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M${w + 26} 0 V-300" stroke="#5a4028" stroke-width="7"/><circle cx="${w + 26}" cy="-306" r="14" fill="${c.glow}"/><circle cx="${w + 26}" cy="-306" r="44" fill="${c.glow}" opacity=".18"/>`;
  if (prop === 'lantern') s += `<path d="M${w} -200 Q${w + 24} -150 ${w + 20} -112" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M${w + 20} -112 v14" stroke="#2a2a2a" stroke-width="3"/><rect x="${w + 8}" y="-98" width="24" height="32" rx="4" fill="#ffd070"/><circle cx="${w + 20}" cy="-82" r="50" fill="#ffd070" opacity=".15"/>`;
  return s;
}

const D = {
  humanoid(c){
    const b = c.b;
    if (id(c, 'knight', 'guard', 'veteran')) return cloakFigure(c, { helm:true, prop:'blade' }) + `<path d="M-70 -170 l40 -10 l4 70 q-22 34 -44 0 Z" fill="${c.lit}" stroke="${c.dark}" stroke-width="4"/>`;
    if (id(c, 'mage', 'priest', 'fanatic')) return cloakFigure(c, { hood:id(c, 'fanatic'), prop:'staff' });
    if (id(c, 'captain', 'noble')) return cloakFigure(c, { hat:id(c, 'captain'), prop:id(c, 'captain') ? 'blade' : 'none' });
    if (id(c, 'commoner', 'spy')) return cloakFigure(c, { prop:'lantern' });
    if (id(c, 'berserker', 'thug') || c.bulk) return cloakFigure(c, { bulk:c.bulk || 1.3 });
    return cloakFigure(c, { hood:id(c, 'cultist', 'scout', 'bandit') || (hash(b.id) & 1) === 1 });
  },
  skeleton(c){
    const bone = c.lit, sh = c.dark; let s = '';
    if (id(c, 'wight')) s += `<path d="M-60 -210 Q-80 -100 -96 0 H96 Q80 -100 60 -210 Z" fill="${mix(c.body, '#000', .55)}"/><path d="M-62 -214 Q0 -196 62 -214 L66 -196 Q0 -176 -66 -196 Z" fill="#6a5a48"/>`;
    s += `<path d="M-30 -110 L-38 -56 L-30 0 M30 -110 L38 -56 L30 0" stroke="${bone}" stroke-width="9" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M0 -205 V-112" stroke="${bone}" stroke-width="8"/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M0 ${-196 + i * 16} q-38 4 -34 22 M0 ${-196 + i * 16} q38 4 34 22" stroke="${bone}" stroke-width="5" fill="none"/>`;
    s += `<path d="M-34 -118 q34 -16 68 0 q-6 18 -34 18 q-28 0 -34 -18 Z" fill="${bone}"/>`;
    s += `<path d="M-46 -205 H46 M-46 -205 L-66 -150 L-58 -96 M46 -205 L70 -150 L86 -110" stroke="${bone}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-24 -214 h48 v-12 h-48 Z" fill="${bone}"/><circle cx="0" cy="-246" r="28" fill="${bone}"/><rect x="-16" y="-232" width="32" height="18" rx="4" fill="${bone}"/>`;
    s += `<path d="M-14 -224 v8 M-5 -224 v8 M5 -224 v8 M14 -224 v8" stroke="${sh}" stroke-width="2"/><ellipse cx="-11" cy="-248" rx="8" ry="9" fill="#0a0808"/><ellipse cx="11" cy="-248" rx="8" ry="9" fill="#0a0808"/><path d="M0 -238 l-4 8 h8 Z" fill="#0a0808"/>`;
    s += eyes(c, [[-11, -248], [11, -248]], 3);
    if (id(c, 'wight')) s += `<path d="M-30 -270 l8 -16 l8 12 l8 -16 l8 16 l8 -12 l8 16 Z" fill="#b89a48"/>`;
    s += blade(86, -110, 130, -260, id(c, 'wight') ? '#20262a' : '#9a8a70');
    return s;
  },
  zombie(c){
    let s = `<path d="M-40 0 L-30 -110 M30 0 L22 -60 L36 -110" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-46 -112 Q-50 -190 10 -214 Q60 -220 66 -170 Q70 -120 48 -104 Q0 -90 -46 -112 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-46 -112 l8 22 l10 -16 l12 22 l10 -18 l14 20 l12 -20 l12 18 l8 -24" fill="url(#${c.P}body)"/>`;
    s += `<path d="M40 -196 Q110 -196 150 -178 M20 -180 Q100 -160 150 -146" stroke="url(#${c.P}body)" stroke-width="20" stroke-linecap="round" fill="none"/>`;
    for (const [x, y] of [[150, -178], [150, -146]]) s += `<path d="M${x} ${y} l20 -6 M${x} ${y} l22 2 M${x} ${y} l18 10" stroke="${c.lit}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<ellipse cx="54" cy="-238" rx="28" ry="32" fill="${c.skin}" transform="rotate(18 54 -238)"/><path d="M42 -216 q14 14 30 4 l-4 16 q-14 6 -26 -4 Z" fill="#1a0e0e"/>`;
    if (id(c, 'ghoul')) s += `<path d="M44 -214 l4 8 l4 -8 l4 8 l4 -8 l4 8" stroke="#e8e0c8" stroke-width="2" fill="none"/>`;
    s += eyes(c, [[44, -246], [66, -240]], 4);
    if (id(c, 'revenant')) s += `<path d="M-20 -190 l30 50" stroke="#2a0a0a" stroke-width="5"/>`;
    return s;
  },
  bellghoul(c){ return D.zombie(c) + `<path d="M40 -222 q-6 30 -12 40 h52 q-6 -10 -12 -40 Z" fill="#a87a30" stroke="#5a3a10" stroke-width="3"/><circle cx="54" cy="-176" r="6" fill="#5a3a10"/>`; },
  wolf(c){
    if (id(c, 'werewolf')) return D.werewolf(c);
    const big = c.b.size > 1 ? 1.15 : 1; let s = `<g transform="scale(${big})">`;
    s += `<path d="M70 -110 Q140 -150 170 -90" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-60 -20 L-66 0 M-30 -20 L-24 0 M52 -20 L46 0 M86 -24 L96 0" stroke="${c.dark}" stroke-width="16" stroke-linecap="round"/>`;
    s += `<path d="M-80 -60 L-78 -6 M-50 -60 L-44 -4 M60 -70 L54 -4 M90 -70 L100 -4" stroke="url(#${c.P}body)" stroke-width="18" stroke-linecap="round"/>`;
    s += `<path d="M-100 -150 Q-40 -170 40 -146 Q100 -140 110 -100 Q110 -60 80 -54 Q0 -46 -70 -54 Q-104 -70 -100 -150 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-100 -150 l10 -20 l10 16 l10 -22 l10 18 l12 -20 l10 18 l12 -16 l10 14" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-96 -150 Q-150 -160 -176 -122 L-214 -104 Q-216 -90 -200 -86 L-150 -84 Q-110 -84 -86 -100 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-150 -150 l-6 -34 l20 22 Z M-128 -152 l0 -34 l16 26 Z" fill="${c.dark}"/>`;
    s += `<path d="M-212 -96 l6 8 l6 -8 l6 8 l6 -8 l6 8" stroke="#f0ece0" stroke-width="3" fill="none"/>`;
    s += eyes(c, [[-170, -124]], 4);
    if (id(c, 'bloomed')) for (let i = 0; i < 6; i++) s += `<circle cx="${-60 + i * 24}" cy="${-56 + (i % 2) * 4}" r="${5 + (i % 3)}" fill="#a8c860" stroke="#3a4a1a" stroke-width="2"/>`;
    if (id(c, 'count')) s += `<path d="M-60 -140 q20 30 50 10" stroke="#c83040" stroke-width="5" fill="none"/>`;
    return s + '</g>';
  },
  werewolf(c){
    let s = `<path d="M-34 0 L-40 -60 L-20 -120 M34 0 L44 -60 L22 -120" stroke="url(#${c.P}body)" stroke-width="26" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-60 -130 Q-70 -230 0 -250 Q70 -230 60 -130 Q0 -110 -60 -130 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-60 -220 Q-110 -170 -110 -110 M60 -220 Q110 -170 112 -110" stroke="url(#${c.P}body)" stroke-width="24" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-110 -110 l-10 20 M-110 -110 l0 22 M-110 -110 l10 20 M112 -110 l-10 20 M112 -110 l0 22 M112 -110 l10 20" stroke="#e8e0d0" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M-30 -250 Q-34 -290 0 -294 Q34 -290 30 -250 L18 -226 Q0 -214 -18 -226 Z" fill="url(#${c.P}body)"/><path d="M-14 -238 L-6 -200 L6 -200 L14 -238 Z" fill="${c.body}"/><path d="M-30 -282 l-8 -30 l22 18 Z M30 -282 l8 -30 l-22 18 Z" fill="${c.dark}"/>`;
    s += `<path d="M-8 -204 l4 8 l4 -8 l4 8" stroke="#f0ece0" stroke-width="2" fill="none"/>` + eyes(c, [[-12, -258], [12, -258]], 4);
    return s;
  },
  swarm(c){
    const r = c.r; let s = '';
    if (id(c, 'bat')){
      for (let i = 0; i < 46; i++){ const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 150, x = f(Math.cos(a) * d * 1.4), y = f(-190 + Math.sin(a) * d), k = f(.6 + r() * 1.1);
        s += `<path transform="translate(${x} ${y}) scale(${k}) rotate(${f(r() * 40 - 20)})" d="M-22 0 Q-14 -14 -6 -6 Q-2 -12 0 -4 Q2 -12 6 -6 Q14 -14 22 0 Q12 -4 6 4 Q0 8 -6 4 Q-12 -4 -22 0 Z" fill="${mix(c.body, '#000', r() * .5)}"/>`; }
      return s + eyes(c, [[-30, -196], [-22, -196], [60, -150], [68, -150]], 2);
    }
    if (id(c, 'giant-rat')) return D.rat(c, 0, 0, 1.6);
    for (let i = 0; i < 18; i++){ const x = -190 + r() * 380, y = -10 - r() * 70, k = .6 + r() * .5; s += D.rat(c, x, y, k, r() < .5); }
    return s;
  },
  rat(c, x, y, k, flip = false){
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(flip ? -k : k)} ${f(k)})"><path d="M40 -10 Q90 -6 110 -30" stroke="#c89a8a" stroke-width="5" fill="none"/>
      <path d="M-60 -16 Q-40 -56 10 -54 Q46 -50 46 -16 Q40 0 -10 0 Q-50 0 -60 -16 Z" fill="url(#${c.P}body)"/><path d="M-56 -24 L-86 -12 Q-80 -2 -60 -4 Z" fill="${c.body}"/>
      <circle cx="-44" cy="-42" r="9" fill="${c.dark}"/><path d="M-86 -12 l-10 -4 M-86 -12 l-10 4" stroke="#c8c0b0" stroke-width="1.5"/>${eyes(c, [[-64, -22]], 2.5)}</g>`;
  },
  wraith(c){
    if (id(c, 'wisp')) return `<circle cx="0" cy="-200" r="120" fill="${c.body}" opacity=".12"/><circle cx="0" cy="-200" r="60" fill="${c.body}" opacity=".3"/><circle cx="0" cy="-200" r="26" fill="${mix(c.body, '#fff', .6)}"/>`;
    if (id(c, 'shadow')) return `<g filter="url(#${c.P}soft)"><path d="M-40 0 Q-60 -120 -50 -200 Q-36 -236 0 -240 Q36 -236 50 -200 Q60 -120 40 0 Z" fill="#000" opacity=".92"/><circle cx="0" cy="-262" r="28" fill="#000"/></g><path d="M-50 -200 Q-110 -140 -120 -60 M50 -200 Q110 -150 128 -80" stroke="#000" stroke-width="18" stroke-linecap="round" fill="none" opacity=".85"/>` + eyes(c, [[-10, -264], [10, -264]], 2);
    const tall = id(c, 'mist-thing') ? .95 : id(c, 'unbaptized') ? .7 : 1;
    let s = `<g transform="scale(${tall})"><g filter="url(#${c.P}${id(c, 'mist-thing') ? 'soft' : 'glow'})" opacity=".85"><path d="M-56 -200 Q-90 -140 -80 -60 L-60 -80 L-50 -30 L-30 -70 L-14 -20 L0 -64 L16 -18 L30 -66 L48 -28 L58 -78 L82 -56 Q90 -140 56 -200 Q30 -232 0 -234 Q-30 -232 -56 -200 Z" fill="${c.body}" opacity=".75"/>`;
    s += `<path d="M-56 -196 Q-120 -170 -150 -120 M56 -196 Q120 -170 150 -120" stroke="${c.body}" stroke-width="16" stroke-linecap="round" fill="none" opacity=".7"/>`;
    s += `<ellipse cx="0" cy="-252" rx="30" ry="36" fill="${mix(c.body, '#fff', .35)}" opacity=".9"/></g>`;
    if (id(c, 'banshee', 'ghost')) s += `<path d="M-34 -262 Q-70 -300 -60 -200 M34 -262 Q70 -300 60 -200" stroke="${id(c, 'banshee') ? '#0a0a0a' : mix(c.body, '#fff', .5)}" stroke-width="10" fill="none" opacity=".8"/>`;
    s += `<ellipse cx="-11" cy="-258" rx="7" ry="9" fill="#050608"/><ellipse cx="11" cy="-258" rx="7" ry="9" fill="#050608"/><ellipse cx="0" cy="-232" rx="${id(c, 'banshee', 'specter') ? 9 : 5}" ry="${id(c, 'banshee', 'specter') ? 14 : 6}" fill="#050608"/>`;
    return s + eyes(c, [[-11, -258], [11, -258]], 2) + '</g>';
  },
  vampire(c){
    const lining = id(c, 'vampire', 'count') ? '#8a1020' : mix(c.body, '#000', .3);
    let s = `<path d="M-40 -220 Q-130 -200 -170 -90 Q-150 -100 -140 -60 Q-120 -80 -100 -30 Q-80 -60 -60 0 H60 Q80 -60 100 -30 Q120 -80 140 -60 Q150 -100 170 -90 Q130 -200 40 -220 Z" fill="${mix(c.body, '#000', .45)}"/>`;
    s += `<path d="M-30 -212 Q-110 -190 -146 -100 Q-110 -120 -90 -50 Q-60 -90 -44 -10 H44 Q60 -90 90 -50 Q110 -120 146 -100 Q110 -190 30 -212 Z" fill="${lining}"/>`;
    s += `<path d="M-36 -214 Q-40 -100 -30 0 H30 Q40 -100 36 -214 Q0 -228 -36 -214 Z" fill="#0e0a0e"/><path d="M-10 -214 L0 -160 L10 -214 Z" fill="#e8e0d8"/>`;
    s += `<path d="M-44 -214 L-58 -270 L-24 -226 Z M44 -214 L58 -270 L24 -226 Z" fill="${lining}"/>`;
    s += `<ellipse cx="0" cy="-246" rx="22" ry="28" fill="#e8dcd8"/><path d="M-22 -252 Q-22 -280 0 -280 Q22 -280 22 -252 L12 -262 L0 -250 L-12 -262 Z" fill="#100a0e"/>`;
    s += `<path d="M-6 -226 l2 7 l2 -6 M2 -226 l2 7 l2 -6" stroke="#fff" stroke-width="1.5" fill="none"/>` + eyes(c, [[-8, -248], [8, -248]], 3);
    if (id(c, 'dinner')) s += `<path d="M46 -150 l10 -30 h20 l10 30 q-20 14 -40 0 Z M66 -150 v40 M54 -110 h24" stroke="#d8d0c8" stroke-width="2" fill="#6a0a18"/>`;
    return s;
  },
  weaver(c){
    let s = '';
    for (let i = 0; i < 10; i++) s += `<path d="M320 -420 L${f(320 - Math.cos(i * .17) * 700)} ${f(-420 + Math.sin(i * .17) * 700)}" stroke="#d8d8d0" stroke-width="1" opacity=".18"/>`;
    for (let k = 1; k < 7; k++) s += `<path d="M${320 - k * 90} -420 Q${f(320 - k * 60)} ${f(-420 + k * 40)} 320 ${-420 + k * 90}" stroke="#d8d8d0" stroke-width="1" fill="none" opacity=".15"/>`;
    for (const sd of [-1, 1]) for (let i = 0; i < 4; i++){ const a = -40 + i * 26, kx = sd * (90 + i * 26), ky = -170 - (i < 2 ? 30 : 10), fx = sd * (150 + i * 30), fy = 0;
      s += `<path d="M${sd * 20} ${-110 + i * 6} L${kx} ${ky} L${fx} ${fy}" stroke="url(#${c.P}body)" stroke-width="${14 - i}" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`; void a; }
    s += `<ellipse cx="60" cy="-120" rx="80" ry="64" fill="url(#${c.P}body)"/><ellipse cx="-34" cy="-110" rx="44" ry="36" fill="${c.body}"/>`;
    if (id(c, 'ossuary')) for (let i = 0; i < 5; i++) s += `<path d="M${10 + i * 22} -176 q10 56 0 112" stroke="${mix(c.lit, '#fff', .3)}" stroke-width="5" fill="none"/>`;
    else s += `<path d="M10 -150 Q60 -170 120 -140 M4 -112 Q60 -130 130 -104" stroke="${c.dark}" stroke-width="10" fill="none"/>`;
    s += `<path d="M-70 -100 l-8 26 M-58 -98 l4 26" stroke="#d8c8b0" stroke-width="5" stroke-linecap="round"/>`;
    return s + eyes(c, [[-56, -126], [-44, -130], [-62, -114], [-48, -116], [-36, -122]], 3);
  },
  templar(c){
    const golem = id(c, 'golem'), husk = id(c, 'husk');
    let s = `<path d="M-32 0 L-30 -110 M32 0 L30 -110" stroke="${golem ? c.body : '#7a8088'}" stroke-width="30" stroke-linecap="square"/>`;
    s += `<path d="M-56 -210 L-40 -104 H40 L56 -210 Q0 -226 -56 -210 Z" fill="${golem ? `url(#${c.P}body)` : '#8a9098'}"/><path d="M-40 -104 H40 L46 -84 H-46 Z" fill="#5a6068"/>`;
    s += `<ellipse cx="-62" cy="-204" rx="28" ry="20" fill="${golem ? c.body : '#9aa0a8'}"/><ellipse cx="62" cy="-204" rx="28" ry="20" fill="${golem ? c.body : '#9aa0a8'}"/>`;
    s += `<path d="M70 -200 L84 -120" stroke="${golem ? c.body : '#7a8088'}" stroke-width="24" stroke-linecap="round"/>` + blade(84, -120, 110, -280);
    s += `<path d="M-110 -200 h64 v80 q-32 50 -64 0 Z" fill="${husk ? '#c8c8c0' : golem ? '#4a3a2a' : c.body}" stroke="${c.dark}" stroke-width="4"/>`;
    if (husk) s += `<path d="M-78 -186 v60 M-104 -160 h52" stroke="#e8e8f0" stroke-width="6"/>`;
    if (golem){ s += `<circle cx="0" cy="-246" r="30" fill="${c.skin}"/><path d="M-40 -180 L30 -120 M-20 -210 L-10 -110 M-28 -240 h56" stroke="#100808" stroke-width="3" stroke-dasharray="6 4"/>` + eyes(c, [[-10, -250], [12, -248]], 4); }
    else s += `<path d="M-30 -222 Q-32 -282 0 -284 Q32 -282 30 -222 Z" fill="#9aa0a8"/><rect x="-24" y="-258" width="48" height="8" fill="#08090a"/>` + eyes(c, [[-9, -254], [9, -254]], 3);
    if (husk) for (let i = 0; i < 7; i++) s += `<path d="M${-40 + i * 12} -150 q${(i % 2 ? 1 : -1) * 20} -40 ${(i % 2 ? -1 : 1) * 6} -90" stroke="#6a9a6a" stroke-width="4" fill="none" opacity=".85"/>`;
    return s;
  },
  hag(c){
    let s = `<path d="M-20 0 Q-30 -60 -10 -110 M30 0 Q40 -60 20 -110" stroke="${c.dark}" stroke-width="18" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-70 0 Q-80 -110 -40 -170 Q0 -220 60 -200 Q80 -150 70 -60 Q66 -20 80 0 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M40 -190 Q110 -170 140 -130" stroke="${c.skin}" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M140 -130 l24 -4 M140 -130 l22 10 M140 -130 l14 22" stroke="#2a2018" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M-50 -150 Q-90 -120 -96 0" stroke="#5a4028" stroke-width="8" fill="none"/>`;
    s += `<circle cx="60" cy="-220" r="28" fill="${c.skin}"/><path d="M80 -224 Q114 -214 96 -196 Q88 -206 80 -206 Z" fill="${c.skin}"/><path d="M70 -196 Q86 -186 92 -170 Q78 -176 66 -190 Z" fill="${c.skin}"/>`;
    for (let i = 0; i < 12; i++) s += `<path d="M${40 + i * 3} -244 Q${f(10 - i * 6)} ${-220 + i * 8} ${f(-6 - i * 4)} ${-150 + i * 6}" stroke="${id(c, 'night') ? '#8a8a88' : '#141410'}" stroke-width="3" fill="none"/>`;
    s += eyes(c, [[64, -226], [78, -224]], 3);
    return s;
  },
  scarecrow(c){
    let s = `<path d="M0 0 V-300" stroke="#4a3020" stroke-width="16"/><path d="M-140 -230 H140" stroke="#4a3020" stroke-width="14"/>`;
    s += `<path d="M-130 -236 L-120 -130 L-70 -150 L-50 -60 L0 -80 L50 -60 L70 -150 L120 -130 L130 -236 Z" fill="url(#${c.P}body)"/>`;
    for (const x of [-126, 126]) for (let i = 0; i < 6; i++) s += `<path d="M${x} -132 l${(i - 2.5) * 6} 30" stroke="#d8b860" stroke-width="3"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M${-36 + i * 10} -80 l${(i - 3.5) * 3} 34" stroke="#d8b860" stroke-width="3"/>`;
    s += `<circle cx="0" cy="-268" r="36" fill="#b8a070"/><path d="M-36 -268 a36 36 0 0 0 72 0" fill="#7a6040" opacity=".4"/>`;
    s += id(c, 'watcher') ? `<path d="M-22 -252 Q0 -232 22 -252" stroke="#a01818" stroke-width="5" fill="none"/>` : `<path d="M-22 -250 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6" stroke="#1a0e08" stroke-width="3" fill="none"/>`;
    s += `<path d="M-18 -280 l10 10 M-8 -280 l-10 10 M8 -280 l10 10 M18 -280 l-10 10" stroke="#1a0e08" stroke-width="3"/>` + eyes(c, [[-13, -275], [13, -275]], 2);
    s += `<path d="M-50 -294 Q0 -290 50 -294 L30 -300 Q20 -350 -6 -346 Q-20 -320 -30 -300 Z" fill="#2a2018"/>`;
    for (const [x, y] of [[-200, -330], [170, -360], [220, -300]]) s += `<path transform="translate(${x} ${y})" d="M-20 0 Q-10 -12 0 -2 Q10 -12 20 0 Q10 -4 0 4 Q-10 -4 -20 0 Z" fill="#050505"/>`;
    return s;
  },
  lich(c){
    const half = id(c, 'half', 'andral2');
    let s = `<path d="M-60 -200 Q-80 -100 -96 0 H96 Q80 -100 60 -200 Q0 -220 -60 -200 Z" fill="url(#${c.P}body)"/><path d="M-14 -200 L-20 0 M14 -200 L20 0" stroke="${c.dark}" stroke-width="4"/>`;
    s += `<path d="M-56 -196 Q-110 -170 -130 -230" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M-130 -230 l-14 -16 M-130 -230 l-4 -22 M-130 -230 l8 -20" stroke="#e8e0c8" stroke-width="4" stroke-linecap="round"/>`;
    s += `<path d="M90 0 V-320" stroke="#a8a8b0" stroke-width="7"/><circle cx="90" cy="-330" r="16" fill="${c.glow}"/><circle cx="90" cy="-330" r="50" fill="${c.glow}" opacity=".2"/>`;
    s += `<ellipse cx="0" cy="-238" rx="26" ry="32" fill="#e8dcc0"/><ellipse cx="-10" cy="-242" rx="7" ry="8" fill="#0a0808"/><ellipse cx="10" cy="-242" rx="7" ry="8" fill="#0a0808"/>` + eyes(c, [[-10, -242], [10, -242]], 3);
    for (let i = 0; i < 11; i++){ const a = Math.PI * (1.08 + i * .084), x = f(Math.cos(a) * 58), y = f(-250 + Math.sin(a) * 58); s += `<path d="M${x} ${y} l${f(Math.cos(a) * 18)} ${f(Math.sin(a) * 18)}" stroke="#d8dce8" stroke-width="4" stroke-linecap="round"/>`; }
    if (half) s += `<path d="M0 -270 Q30 -250 26 -210 Q40 -160 20 -100 Q50 -140 70 -120" stroke="#6aa070" stroke-width="7" fill="none"/><ellipse cx="14" cy="-236" rx="14" ry="22" fill="#7aa878" opacity=".85"/>`;
    return s;
  },
  candle(c){
    if (id(c, 'flameskull')){
      let s = `<g transform="translate(0 -120)">`;
      for (let i = 0; i < 7; i++) s += `<path d="M${-30 + i * 10} -150 Q${-50 + i * 16} -230 ${-20 + i * 8} ${-300 + (i % 2) * 30} Q${10 + i * 4} -220 ${-10 + i * 10} -150 Z" fill="${c.eye}" opacity=".5"/>`;
      s += `<circle cx="0" cy="-130" r="44" fill="#e8dcc0"/><rect x="-24" y="-104" width="48" height="26" rx="6" fill="#e8dcc0"/><ellipse cx="-16" cy="-132" rx="11" ry="13" fill="#0a0808"/><ellipse cx="16" cy="-132" rx="11" ry="13" fill="#0a0808"/>`;
      return s + eyes(c, [[-16, -132], [16, -132]], 5) + '</g>';
    }
    let s = `<path d="M-50 0 Q-56 -120 -46 -230 Q0 -250 46 -230 Q56 -120 50 0 Z" fill="url(#${c.P}body)"/>`;
    for (let i = 0; i < 9; i++){ const x = -44 + i * 11; s += `<path d="M${x} -232 q-4 ${30 + (i * 37) % 60} 2 ${50 + (i * 53) % 70}" stroke="${c.lit}" stroke-width="7" stroke-linecap="round" fill="none"/>`; }
    s += `<path d="M0 -240 v-30" stroke="#1a1410" stroke-width="5"/><path d="M0 -270 Q-16 -300 0 -340 Q16 -300 0 -270 Z" fill="#ffd060"/><circle cx="0" cy="-300" r="70" fill="#ffd060" opacity=".14"/>`;
    return s + eyes(c, [[-12, -200], [12, -200]], 3);
  },
  dwarf(c){
    let s = `<path d="M-30 0 V-70 M30 0 V-70" stroke="${c.dark}" stroke-width="28"/><path d="M-70 -170 Q-80 -80 -60 -60 H60 Q80 -80 70 -170 Q0 -190 -70 -170 Z" fill="url(#${c.P}body)"/>`;
    s += `<circle cx="0" cy="-196" r="32" fill="${c.skin}"/><path d="M-32 -190 Q-40 -110 0 -90 Q40 -110 32 -190 Q0 -174 -32 -190 Z" fill="#c8ccd0"/>`;
    s += `<path d="M-34 -204 Q-34 -244 0 -244 Q34 -244 34 -204 Z" fill="#5a4a30"/><circle cx="0" cy="-236" r="8" fill="#ffd070"/>`;
    s += `<path d="M70 -160 L130 -280" stroke="#5a4028" stroke-width="8"/><path d="M100 -290 Q140 -300 170 -260 Q140 -280 120 -270 Z" fill="#9aa0a8"/>`;
    for (let i = 0; i < 22; i++) s += `<circle cx="${f((c.r() - .5) * 120)}" cy="${f(-60 - c.r() * 160)}" r="${f(1.5 + c.r() * 2.5)}" fill="#f0f4ff" opacity=".8"/>`;
    return s + eyes(c, [[-10, -200], [10, -200]], 3);
  },
  seepling(c){
    let s = '';
    for (const [x, y, k] of [[0, 0, 1.4], [-150, -10, .8], [140, -24, .7]]){
      s += `<g transform="translate(${x} ${y}) scale(${k})">`;
      for (let i = 0; i < 6; i++){ const sd = i < 3 ? -1 : 1, j = i % 3; s += `<path d="M${sd * 20} -40 Q${sd * (60 + j * 16)} ${-90 + j * 10} ${sd * (80 + j * 20)} 0" stroke="${c.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
      s += `<ellipse cx="0" cy="-50" rx="46" ry="38" fill="url(#${c.P}body)"/><ellipse cx="0" cy="-50" rx="24" ry="18" fill="${c.glow}" opacity=".5"/>` + eyes(c, [[-14, -60], [14, -60]], 3) + '</g>';
    }
    return s;
  },
  husk(c){
    let s = cloakFigure(c, { prop:id(c, 'vessel') ? 'none' : 'lantern' });
    s += `<path d="M-14 -200 Q-34 -150 -10 -100 Q0 -120 10 -100 Q34 -150 14 -200 Z" fill="#050806"/><path d="M-10 -186 Q0 -150 10 -186" stroke="${c.glow}" stroke-width="5" fill="none"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M${-6 + i * 2} -150 q${(i - 4) * 14} ${-20 - i * 6} ${(i - 4) * 26} ${-30 - i * 10}" stroke="${c.glow}" stroke-width="3" fill="none" opacity=".75"/>`;
    if (id(c, 'vessel')) s += `<path d="M56 -196 Q100 -150 120 -60" stroke="#d8d0b8" stroke-width="10" fill="none"/>`;
    return s;
  },
  bloat(c){
    let s = `<path d="M-40 0 V-50 M40 0 V-50" stroke="${c.dark}" stroke-width="20"/><ellipse cx="0" cy="-130" rx="104" ry="96" fill="url(#${c.P}body)"/><ellipse cx="10" cy="-110" rx="54" ry="44" fill="${c.glow}" opacity=".35"/>`;
    s += `<path d="M-60 -200 Q0 -310 60 -200 Q50 -160 0 -170 Q-50 -160 -60 -200 Z" fill="${c.dark}"/><ellipse cx="0" cy="-222" rx="24" ry="28" fill="${c.skin}"/><ellipse cx="0" cy="-206" rx="8" ry="10" fill="#0a0806"/>`;
    for (let i = 0; i < 5; i++) s += `<path d="M${-40 + i * 20} -40 q2 ${10 + i * 6} 0 ${24 + i * 4}" stroke="${c.glow}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
    return s + eyes(c, [[-9, -228], [9, -228]], 3);
  },
  stalker(c){
    let s = '';
    for (const [hx, hy, kx, ky, fx] of [[-60, -110, -120, -230, -190], [-30, -110, -40, -250, -90], [60, -110, 110, -240, 190], [90, -100, 180, -200, 250]])
      s += `<path d="M${hx} ${hy} L${kx} ${ky} L${f((kx + fx) / 2)} ${f(ky / 2.4)} L${fx} 0" stroke="url(#${c.P}body)" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-90 -100 Q0 -150 110 -104 Q120 -80 100 -76 Q0 -60 -84 -80 Z" fill="url(#${c.P}body)"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M${-70 + i * 22} -112 v-10" stroke="${c.lit}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="M-90 -96 Q-140 -110 -160 -80 Q-150 -60 -110 -70 Z" fill="${c.body}"/><path d="M-160 -80 Q-130 -66 -110 -72" stroke="#0a0606" stroke-width="7" fill="none"/>`;
    return s + (id(c, 'bloom') ? '' : eyes(c, [[-140, -90]], 3));
  },
  quill(c){
    let s = `<path d="M0 0 Q-20 -60 0 -120" stroke="url(#${c.P}body)" stroke-width="26" fill="none"/><path d="M-60 0 Q-30 -20 0 -10 Q30 -20 60 0" stroke="${c.dark}" stroke-width="10" fill="none"/>`;
    const r = c.r;
    if (!id(c, 'cyst')) for (let i = 0; i < 26; i++){ const a = r() * Math.PI * 2, l = 60 + r() * 50; s += `<path d="M${f(Math.cos(a) * 60)} ${f(-190 + Math.sin(a) * 60)} l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}" stroke="#e8e0c8" stroke-width="4" stroke-linecap="round"/>`; }
    s += `<circle cx="0" cy="-190" r="76" fill="url(#${c.P}body)"/>`;
    for (let i = 0; i < 6; i++){ const a = i * 1.1; s += `<path d="M${f(Math.cos(a) * 20)} ${f(-190 + Math.sin(a) * 20)} Q${f(Math.cos(a + .3) * 50)} ${f(-190 + Math.sin(a + .3) * 50)} ${f(Math.cos(a) * 72)} ${f(-190 + Math.sin(a) * 72)}" stroke="${c.dark}" stroke-width="3" fill="none"/>`; }
    if (id(c, 'cyst')) s += `<circle cx="0" cy="-190" r="40" fill="${c.glow}" opacity=".25"/>`;
    else for (let i = 0; i < 7; i++){ const a = r() * 6.28; s += `<ellipse cx="${f(Math.cos(a) * 46)}" cy="${f(-190 + Math.sin(a) * 46)}" rx="5" ry="7" fill="#1a0606"/>`; }
    return s;
  },
  bulwark(c){
    let s = `<path d="M-70 0 L-60 -80 M70 0 L60 -80" stroke="url(#${c.P}body)" stroke-width="44"/>`;
    s += `<path d="M-130 -60 Q-160 -230 -40 -290 Q60 -320 130 -240 Q170 -150 130 -60 Q0 -30 -130 -60 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-120 -230 Q-210 -170 -200 -40" stroke="url(#${c.P}body)" stroke-width="46" stroke-linecap="round" fill="none"/><path d="M130 -220 Q220 -160 210 -40" stroke="url(#${c.P}body)" stroke-width="46" stroke-linecap="round" fill="none"/>`;
    if (id(c, 'carrier')) s += `<ellipse cx="10" cy="-150" rx="70" ry="64" fill="${c.glow}" opacity=".25"/><path d="M-20 -170 q20 -20 40 0 q-20 30 -40 0 M0 -120 q20 -20 40 0 q-20 30 -40 0" fill="${c.dark}" opacity=".7"/>`;
    else for (let i = 0; i < 6; i++){ const x = -90 + i * 36, y = -200 + (i % 2) * 40; s += `<path d="M${x - 14} ${y} q14 -20 28 0 q-14 16 -28 0" fill="#e8e0c8"/><circle cx="${x + 14}" cy="${y - 34}" r="14" fill="#e8e0c8"/><circle cx="${x + 9}" cy="${y - 36}" r="3.5" fill="#0a0808"/><circle cx="${x + 19}" cy="${y - 36}" r="3.5" fill="#0a0808"/>`; }
    s += `<circle cx="0" cy="-286" r="22" fill="${c.skin}"/>`;
    return s + eyes(c, [[-8, -288], [8, -288]], 3);
  },
  colossus(c){
    let s = `<path d="M-60 0 L-50 -180 M60 0 L56 -180" stroke="url(#${c.P}body)" stroke-width="54"/>`;
    s += `<path d="M-110 -190 Q-120 -340 0 -360 Q120 -340 110 -190 Q0 -170 -110 -190 Z" fill="url(#${c.P}body)"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${-90 + i * 22} -340 Q${-70 + i * 18} -260 ${-90 + i * 22} -190" stroke="${c.dark}" stroke-width="5" fill="none"/>`;
    s += `<path d="M-110 -330 Q-200 -260 -190 -120 M110 -330 Q200 -260 196 -120" stroke="url(#${c.P}body)" stroke-width="50" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M196 -120 L250 -400" stroke="#4a4a50" stroke-width="16"/><path d="M220 -410 h60 l-30 -30 Z" fill="#8a8a90"/>`;
    s += `<circle cx="0" cy="-384" r="34" fill="${c.skin}"/>` + eyes(c, [[-12, -388], [12, -388]], 4);
    s += `<g transform="translate(-170 0)"><path d="M-8 0 V-30 M8 0 V-30" stroke="#0a0806" stroke-width="5"/><path d="M-10 -30 v-24 h20 v24 Z" fill="#0a0806"/><circle cx="0" cy="-62" r="7" fill="#0a0806"/><path d="M12 -48 l14 -20" stroke="#0a0806" stroke-width="3"/><circle cx="28" cy="-72" r="16" fill="#ffd070" opacity=".35"/></g>`;
    return s;
  },
  mind(c){
    let s = `<path d="M-200 0 Q-210 -220 0 -250 Q210 -220 200 0 Z" fill="url(#${c.P}body)"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${-170 + i * 40} -20 Q${-190 + i * 44} -120 ${-140 + i * 34} -200 Q${-110 + i * 26} -130 ${-150 + i * 40} -40" stroke="${c.dark}" stroke-width="5" fill="none" opacity=".7"/>`;
    for (const [x, y] of [[-90, -120], [40, -170], [110, -80], [-20, -60]]) s += `<ellipse cx="${x}" cy="${y}" rx="22" ry="28" fill="${c.lit}" opacity=".55"/><ellipse cx="${x - 7}" cy="${y - 6}" rx="4" ry="5" fill="#0a0808"/><ellipse cx="${x + 7}" cy="${y - 6}" rx="4" ry="5" fill="#0a0808"/><ellipse cx="${x}" cy="${y + 10}" rx="6" ry="4" fill="#0a0808"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M${-180 + i * 50} 0 q${(i % 2 ? 1 : -1) * 30} 20 ${(i % 2 ? 1 : -1) * 60} 10" stroke="${c.glow}" stroke-width="4" fill="none" opacity=".6"/>`;
    return s + `<ellipse cx="0" cy="-130" rx="160" ry="90" fill="${c.glow}" opacity=".08"/>`;
  },
  undertow(c){
    let s = '';
    for (let i = 0; i < 16; i++){ const x = -300 + i * 40; s += `<path d="M${x} 0 Q${x + (i % 2 ? 40 : -40)} -150 ${x + 10} ${-260 - (i % 3) * 40}" stroke="url(#${c.P}body)" stroke-width="${18 + (i % 3) * 6}" stroke-linecap="round" fill="none"/>`; }
    s += `<path d="M-280 0 Q-260 -200 0 -230 Q260 -200 280 0 Z" fill="url(#${c.P}body)"/>`;
    for (const [x, y, r] of [[-140, -100, 16], [-40, -160, 22], [70, -110, 18], [160, -60, 14], [0, -60, 26]]) s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * .6)}" fill="#020806"/><path d="M${x - r} ${y} q${r} ${f(r * .5)} ${r * 2} 0" stroke="#e8e0c8" stroke-width="2" fill="none"/>`;
    return s + eyes(c, [[-90, -180], [-70, -184], [120, -150], [140, -146], [20, -200]], 5);
  },
  hand(c, x = 0, y = 0, k = 1, rot = 0){
    const fing = [-18, -6, 6, 18].map((fx, i) => { const ex = f(fx * 1.35), ey = -100 + Math.abs(fx) * .9 - (i === 1 || i === 2 ? 8 : 0);
      return `<path d="M${fx} -50 L${ex} ${ey}" stroke="${c.dark}" stroke-width="13" stroke-linecap="round"/><path d="M${fx} -50 L${ex} ${ey}" stroke="${c.lit}" stroke-width="9" stroke-linecap="round"/><circle cx="${ex}" cy="${f(ey + 2)}" r="3.2" fill="#1a1410"/>`; }).join('');
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(k)})"><path d="M-24 -26 L-52 -58" stroke="${c.dark}" stroke-width="14" stroke-linecap="round"/><path d="M-24 -26 L-52 -58" stroke="${c.lit}" stroke-width="10" stroke-linecap="round"/>
      <path d="M-26 -8 Q-30 -54 0 -56 Q30 -54 26 -8 Q0 4 -26 -8 Z" fill="${c.body}" stroke="${c.dark}" stroke-width="2"/>${fing}<path d="M-14 -8 h28" stroke="${c.dark}" stroke-width="4" opacity=".6"/></g>`;
  },
  dragon(c){
    let s = `<path d="M-20 -170 Q-120 -330 -260 -320 Q-210 -290 -200 -250 Q-170 -270 -150 -230 Q-120 -250 -100 -200 Q-60 -220 -40 -150 Z" fill="${c.dark}"/>`;
    s += `<path d="M90 -140 Q150 -100 210 -60 Q250 -40 280 -70 Q250 -20 200 -20 Q130 -40 70 -100 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-60 -60 L-70 0 M-20 -60 L-10 0 M60 -60 L70 0 M100 -70 L110 0" stroke="url(#${c.P}body)" stroke-width="22" stroke-linecap="round"/>`;
    s += `<path d="M-90 -120 Q-60 -170 40 -160 Q110 -150 120 -100 Q110 -60 40 -56 Q-60 -50 -90 -120 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M-80 -130 Q-140 -170 -150 -250 Q-150 -280 -130 -290" stroke="url(#${c.P}body)" stroke-width="34" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M-150 -300 Q-120 -310 -110 -290 L-170 -262 Q-196 -258 -200 -272 Z" fill="${c.body}"/><path d="M-130 -298 l20 -36 l-4 34 Z M-142 -300 l4 -34 l10 32 Z" fill="${c.lit}"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M${-70 + i * 22} -162 l10 -18 l8 16" fill="${c.dark}"/>`;
    s += `<path d="M30 -150 Q60 -330 230 -360 Q190 -320 190 -280 Q160 -300 150 -250 Q120 -280 110 -220 Q80 -250 70 -160 Z" fill="url(#${c.P}body)" opacity=".95"/>`;
    s += `<path d="M30 -150 L230 -360 M50 -152 L190 -280 M60 -156 L150 -250" stroke="${c.dark}" stroke-width="3"/>`;
    s += `<path d="M-196 -268 q-30 6 -50 -6 q20 -10 40 -6" fill="${c.glow}" opacity=".6"/>`;
    return s + eyes(c, [[-150, -290]], 4);
  },
  bird(c){
    let s = `<path d="M-40 0 V-40 M10 0 V-40" stroke="#2a2018" stroke-width="6"/><path d="M-160 0 Q0 -20 160 0" stroke="#3a2a1a" stroke-width="14" fill="none"/>`;
    s += `<path d="M-70 -40 Q-90 -120 -40 -170 Q10 -190 40 -150 Q60 -110 40 -60 Q10 -30 -70 -40 Z" fill="url(#${c.P}body)"/>`;
    s += `<path d="M40 -60 L120 -20 L110 -10 L30 -40 Z" fill="${c.dark}"/><path d="M-50 -140 Q20 -150 40 -60" stroke="${c.dark}" stroke-width="5" fill="none"/>`;
    s += `<circle cx="-30" cy="-180" r="30" fill="url(#${c.P}body)"/><path d="M-58 -184 L-96 -170 L-56 -168 Z" fill="#2a2218"/>`;
    return s + eyes(c, [[-40, -188]], 3);
  },
  handmass(c){
    let s = `<ellipse cx="0" cy="-110" rx="170" ry="110" fill="${c.dark}"/>`;
    const r = c.r;
    for (let i = 0; i < 12; i++) s += D.hand(c, (r() - .5) * 220, -60 - r() * 100, .7 + r() * .3, r() * 360);
    for (let i = 0; i < 18; i++){ const a = Math.PI * (1.05 + r() * .9), d = 80 + r() * 30; s += D.hand(c, Math.cos(a) * d * 1.5, -100 + Math.sin(a) * d, .6 + r() * .3, (a * 180 / Math.PI) + 90); }
    return s;
  },
};
D.hand0 = D.hand;
function handSwarm(c){ const r = c.r; let s = ''; for (let i = 0; i < 9; i++) s += D.hand(c, -200 + i * 50 + r() * 20, -r() * 60, .8 + r() * .5, r() * 40 - 20); return s; }

const SCALE = { 1:1, 2:1.12, 3:1 };
// a dragon's colour is in its name
const TINTS = { red:'#a8302a', blue:'#3a5aa8', green:'#3a7a48', black:'#2a2830', white:'#d8dce4', gold:'#c8a040', silver:'#b8c0c8', brass:'#b89048', bronze:'#a8783a', copper:'#b8683a' };
/* The plate for a creature (the bestiary entry itself, or anything with name/shape/color/eye/fam/size).
   opts: w, h (default 640×480), plate (the nameplate, default true), lite (no blur filters, for long lists). */
export function creatureSVG(b, { w = 640, h, plate = true, lite = false } = {}){
  b = b || {};
  h = h || Math.round(w * .75);
  const key = String(b.id || b.name || 'thing'), seed = hash(key), r = rng(seed);
  const P = 'cr' + (hash(key + w + (lite ? 'l' : '')) % 1e8).toString(36);
  const nm0 = String(b.name || '').toLowerCase();
  const tint = /dragon|wyrm|drake/.test(nm0) && Object.entries(TINTS).find(([k]) => nm0.includes(k));
  const B = familyBack(b.fam), body = tint ? tint[1] : /raven|crow/.test(nm0) ? '#2a2a32' : b.color || '#8a8078';
  const c = { P, b, r, body, lit:mix(body, '#ffffff', .28), dark:mix(body, '#000000', .55), skin:mix(body, '#e8dcd0', .55), eye:b.eye || '#ff5a4a', glow:B.glow };
  const nm = String(b.name || '').toLowerCase();
  // the SRD's creatures stand on the map as the nearest mini shape; a few kinds get a truer figure of their own
  const kin = /dragon|wyrm|wyvern|drake/.test(nm) ? 'dragon' : /\b(raven|owl|eagle|hawk|vulture|blood hawk|crow|roc|griffon|hippogriff)\b/.test(nm) ? 'bird' : null;
  const shape = kin || (b.shape === 'hand' ? null : (D[b.shape] ? b.shape : 'humanoid'));
  if (/\b(giant|ogre|troll|ettin|cyclops)\b/.test(nm) && shape === 'humanoid') c.bulk = 1.35;
  let fig = shape ? D[shape](c) : handSwarm(c);
  if (lite) fig = fig.replace(/ filter="url\(#[^)]*\)"/g, '');   // (no blur filters in a long list: the figure stands without its glow)
  const big = kin === 'dragon' ? .9 : b.size >= 3 ? .92 : b.size === 2 ? 1.05 : 1, sc = SCALE[b.size] || 1;
  const defs = `<defs>
    <linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B.top}"/><stop offset=".85" stop-color="${B.low}"/></linearGradient>
    <linearGradient id="${P}body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.lit}"/><stop offset=".55" stop-color="${body}"/><stop offset="1" stop-color="${c.dark}"/></linearGradient>
    <radialGradient id="${P}vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
    <linearGradient id="${P}fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(B.low, '#d8dce0', .5)}" stop-opacity="0"/><stop offset="1" stop-color="${mix(B.low, '#d8dce0', .5)}" stop-opacity=".55"/></linearGradient>
    ${lite ? '' : `<filter id="${P}glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="${P}soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="${P}rim" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="d"/><feFlood flood-color="${B.glow}" flood-opacity=".55"/><feComposite in2="d" operator="in" result="rim"/><feOffset dx="3" dy="-2" in="rim" result="o"/><feGaussianBlur in="o" stdDeviation="2" result="rb"/><feMerge><feMergeNode in="rb"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`}
  </defs>`;
  let s = defs + backdrop(B, P, r);
  s += `<ellipse cx="320" cy="412" rx="${f(170 * big)}" ry="20" fill="#000" opacity=".55"/>`;
  s += `<g transform="translate(320 410) scale(${f(big * sc * .92)})"${lite ? '' : ` filter="url(#${P}rim)"`}>${fig}</g>`;
  s += `<rect y="330" width="640" height="150" fill="url(#${P}fog)"/>`;
  for (let i = 0; i < 5; i++) s += `<ellipse cx="${f(r() * 640)}" cy="${f(392 + r() * 40)}" rx="${f(120 + r() * 160)}" ry="${f(10 + r() * 10)}" fill="${mix(B.low, '#e0e4e8', .55)}" opacity="${f(.08 + r() * .1)}"/>`;
  s += `<rect width="640" height="480" fill="url(#${P}vig)"/>`;
  if (plate){
    const nm = String(b.name || ''), fs = nm.length > 26 ? 20 : nm.length > 18 ? 24 : 28;
    s += `<rect x="150" y="418" width="340" height="48" rx="6" fill="#120e0a" stroke="#b8904a" stroke-width="2.5"/><text x="320" y="${b.cr != null ? 444 : 450}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${fs}" fill="#ecdcb4">${esc(nm)}</text>`;
    if (b.cr != null) s += `<text x="320" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="2" fill="#a8906a">CHALLENGE ${esc(b.cr)}</text>`;
  }
  s += `<rect x="3" y="3" width="634" height="474" fill="none" stroke="#2a2018" stroke-width="6"/><rect x="9" y="9" width="622" height="462" fill="none" stroke="#b8904a" stroke-width="1.2" opacity=".6"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="${w}" height="${h}" role="img" aria-label="${esc(b.name || 'A creature')}">${s}</svg>`;
}
/* A round badge of the creature for small places (the TV's turn order): its plate without the nameplate, cropped to
   the figure. Kept per creature, since the turn order is redrawn with every change. */
const BADGES = new Map();
export function creatureBadgeSVG(b){
  const k = JSON.stringify([b?.id, b?.name, b?.shape, b?.color, b?.eye, b?.fam, b?.size]);
  if (!BADGES.has(k)){
    if (BADGES.size > 200) BADGES.clear();
    const crop = (b?.size || 1) >= 2 || ['mind', 'undertow', 'handmass', 'bulwark', 'colossus', 'swarm', 'wolf', 'weaver', 'stalker', 'seepling', 'hand'].includes(b?.shape) ? '80 40 480 400' : '150 80 340 340';
    BADGES.set(k, creatureSVG({ ...b, cr:undefined }, { w:64, h:64, plate:false, lite:true }).replace('viewBox="0 0 640 480"', `viewBox="${crop}" preserveAspectRatio="xMidYMid slice"`));
  }
  return BADGES.get(k);
}
export const CREATURE_SHAPES = Object.keys(D).filter(k => !['rat', 'werewolf', 'hand0', 'dragon', 'bird'].includes(k)).concat('hand');
