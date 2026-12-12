/* 🌳 YESTER HILL ON THE TV (session 17) — three paintings of the hill where the singers found something to sing to.
   · bloom: the bare hill gone green to the knee, flowers that open and close, and at the top, in the ring of stones,
     a tree that breathes, the Bloom grafted into it in swollen pink flowers; the singers round it hand in hand;
   · heart: the graft cut back and the bark opened, and inside, the tree's own heart, still green, glowing: the
     valley's life from before the Count and before the Bloom;
   · grey: the heart taken, the hill gone grey again, the flowers shut, the tree a dead thing and the singers on
     their knees in the ring, with no voice left to answer them.
   From Gaze 6 the sky behind the hill is red. Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
export const YESTER_VIEWS = ['bloom', 'heart', 'grey'];
export const yesterMessage = (view, gaze = 1) => ({ t:'yester', view:YESTER_VIEWS.includes(view) ? view : 'bloom', gaze:Math.max(1, Math.min(10, +gaze || 1)) });
const rnd = seed => { let v = seed >>> 0; return () => { v = (v + 0x6D2B79F5) | 0; let t = Math.imul(v ^ (v >>> 15), v | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// the ring of stones on the hilltop: back stones first, front stones after the tree
const STONES = Array.from({ length:9 }, (_, i) => { const a = Math.PI * (i / 9) * 2 + .2; return { x:800 + Math.cos(a) * 330, y:520 + Math.sin(a) * 70, back:Math.sin(a) < 0, h:70 + (i * 37 % 40) }; });
const stone = (s, c) => `<path d="M${f(s.x - 22)} ${f(s.y)} L${f(s.x - 18)} ${f(s.y - s.h)} Q${f(s.x)} ${f(s.y - s.h - 14)} ${f(s.x + 18)} ${f(s.y - s.h + 4)} L${f(s.x + 22)} ${f(s.y)}Z" fill="${c}"/>`;
// the singers in their ring, standing or kneeling
function singers(kneel, c){
  let s = '';
  for (let i = 0; i < 14; i++){
    const a = Math.PI * 2 * i / 14 + .1, x = 800 + Math.cos(a) * 230, y = 528 + Math.sin(a) * 50, sc = .8 + (Math.sin(a) + 1) * .16, h = (kneel ? 34 : 58) * sc;
    s += `<g opacity="${Math.sin(a) < 0 ? .75 : 1}"><path d="M${f(x - 10 * sc)} ${f(y)} L${f(x - 7 * sc)} ${f(y - h)} Q${f(x)} ${f(y - h - 6 * sc)} ${f(x + 7 * sc)} ${f(y - h)} L${f(x + 10 * sc)} ${f(y)}Z" fill="${c}"/><circle cx="${f(x)}" cy="${f(y - h - 8 * sc)}" r="${f(7 * sc)}" fill="${c}"/></g>`;
  }
  // hands: a line through them at shoulder height, unless they have let go
  return s + (kneel ? '' : `<ellipse cx="800" cy="${f(528 - 46)}" rx="230" ry="50" fill="none" stroke="${c}" stroke-width="3" opacity=".7"/>`);
}
function tree(view){
  const grey = view === 'grey', bark = grey ? '#3a3a3a' : '#2a1c14';
  let t = `<path d="M770 520 Q760 430 780 360 Q740 320 690 300 Q730 300 784 330 Q790 290 770 240 Q800 270 806 320 Q840 280 890 270 Q850 300 820 350 Q840 430 830 520Z" fill="${bark}"/>
    <path d="M700 520 q40 -20 70 -10 M830 510 q40 -14 80 6" stroke="${bark}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  if (view === 'bloom'){
    const r = rnd(1717);
    t += `<ellipse cx="800" cy="300" rx="170" ry="110" fill="#2a4a20" opacity=".9"/>`;
    for (let i = 0; i < 26; i++){ const x = 640 + r() * 320, y = 210 + r() * 170, rr = 10 + r() * 16; t += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${r() < .5 ? '#d06a8a' : '#e898b0'}" opacity=".92"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr * .35)}" fill="#6a1a30"/>`; }
    t += `<path d="M780 420 q-20 -30 6 -60 q-30 -10 -20 -40" stroke="#c06080" stroke-width="7" fill="none" opacity=".8"/><ellipse cx="800" cy="300" rx="200" ry="130" fill="url(#ysBreath)"/>`;
  } else if (view === 'heart'){
    t += `<path d="M786 460 Q770 420 788 380 Q800 360 812 380 Q830 420 814 460Z" fill="#0a0604"/><circle cx="800" cy="420" r="120" fill="url(#ysHeartGlow)"/>
      <path d="M800 452 C780 436 772 418 784 406 C792 398 800 404 800 412 C800 404 808 398 816 406 C828 418 820 436 800 452Z" fill="#9aff8a"/>
      <path d="M690 380 l-30 -14 M700 360 l-34 4 M906 372 l30 -10" stroke="#8a4a5a" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <circle cx="660" cy="364" r="9" fill="#7a3a4a" opacity=".6"/><circle cx="940" cy="360" r="8" fill="#7a3a4a" opacity=".6"/>`;
  } else {
    t += `<path d="M786 460 Q770 420 788 380 Q800 360 812 380 Q830 420 814 460Z" fill="#141414"/>`;
  }
  return t;
}
// the hillside: grass and opening flowers, or grey
function hill(view){
  const r = rnd(1771), grey = view === 'grey';
  let s = `<path d="M0 900 L0 640 Q300 520 520 520 L1080 520 Q1300 520 1600 640 V900Z" fill="${grey ? '#3a3a38' : '#1e3a18'}"/>`;
  if (!grey){
    for (let i = 0; i < 120; i++){ const x = r() * 1600, y = 560 + r() * 340; if (y < 520 + Math.abs(x - 800) * .14) continue; const sc = .4 + (y - 520) / 380;
      s += `<path d="M${f(x)} ${f(y)} q${f(-3 * sc)} ${f(-18 * sc)} ${f(2 * sc)} ${f(-30 * sc)}" stroke="#4a7a30" stroke-width="${f(2 * sc)}" fill="none"/>`;
      if (r() < .45) s += `<circle cx="${f(x + 2 * sc)}" cy="${f(y - 30 * sc)}" r="${f(5 * sc)}" fill="${view === 'bloom' ? (r() < .5 ? '#e898b0' : '#f4e0a0') : '#c8e0a0'}"/>`;
    }
  } else {
    for (let i = 0; i < 60; i++){ const x = r() * 1600, y = 560 + r() * 340, sc = .4 + (y - 520) / 380; s += `<path d="M${f(x)} ${f(y)} q${f(-3 * sc)} ${f(-12 * sc)} ${f(4 * sc)} ${f(-18 * sc)}" stroke="#6a6a64" stroke-width="${f(1.6 * sc)}" fill="none"/><circle cx="${f(x + 4 * sc)}" cy="${f(y - 18 * sc)}" r="${f(2.4 * sc)}" fill="#5a5a56"/>`; }
  }
  return s;
}

export function yesterSVG(m = {}, { w = 1600 } = {}){
  const view = YESTER_VIEWS.includes(m.view) ? m.view : 'bloom', gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6, grey = view === 'grey';
  const U = 'gradientUnits="userSpaceOnUse"';
  const title = view === 'bloom' ? 'The hill is green' : view === 'heart' ? 'The heart is still green' : 'The hill goes grey';
  const sub = view === 'bloom' ? 'Yester Hill. The singers have found something that sings back.' : view === 'heart' ? 'Under the graft, the valley\'s life from before the Count.' : 'Yester Hill. No one answers them now.';
  const stoneC = grey ? '#505050' : '#3a3a40', folk = grey ? '#1a1a1a' : '#14100c';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" role="img" aria-label="${title}">
    <defs><linearGradient id="ysSky" ${U} x1="0" y1="0" x2="0" y2="640"><stop offset="0" stop-color="${grey ? '#2a2a2e' : '#1a1830'}"/><stop offset="1" stop-color="${red ? '#7a2018' : grey ? '#6a6a6c' : '#c88a5a'}"/></linearGradient>
      <radialGradient id="ysBreath" ${U} cx="800" cy="300" r="200"><stop offset="0" stop-color="#f0a0c0" stop-opacity=".25"/><stop offset="1" stop-color="#f0a0c0" stop-opacity="0"/></radialGradient>
      <radialGradient id="ysHeartGlow" ${U} cx="800" cy="420" r="120"><stop offset="0" stop-color="#c8ffb0" stop-opacity=".9"/><stop offset=".4" stop-color="#6ae05a" stop-opacity=".35"/><stop offset="1" stop-color="#3a8a2a" stop-opacity="0"/></radialGradient>
      <radialGradient id="ysVig" ${U} cx="800" cy="450" r="950"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#ysSky)"/>
    ${grey ? '' : `<circle cx="1260" cy="560" r="70" fill="${red ? '#c03020' : '#f0b070'}" opacity=".85"/>`}
    <path d="M0 640 Q200 600 400 610 L520 560 Q800 470 1080 560 L1200 610 Q1400 600 1600 640 V900 H0Z" fill="${grey ? '#2a2a2a' : '#0e1a0c'}" opacity=".6"/>
    <g transform="translate(800 600) scale(1.4) translate(-800 -520)">${hill(view)}
    ${STONES.filter(s => s.back).map(s => stone(s, stoneC)).join('')}
    ${tree(view)}
    ${singers(grey, folk)}
    ${STONES.filter(s => !s.back).map(s => stone(s, stoneC)).join('')}</g>
    <rect width="1600" height="900" fill="url(#ysVig)"/>
    <text x="60" y="76" font-family="Georgia,serif" font-size="40" letter-spacing="4" fill="${view === 'heart' ? '#c8ffb0' : grey ? '#c8c8c4' : '#f4dca0'}">${title.toUpperCase()}</text>
    <text x="62" y="112" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#c8bca8">${sub}</text></svg>`;
}
