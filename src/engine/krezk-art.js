/* ⛪ KREZK ON THE TV (session 13) — three paintings of the walled village under the mountain.
   · gate: Krezk's wall, older than the village, shut in daylight; a face over the top looking at the bottles in
     their hands, and the gate opened exactly wide enough for one person, warm light in the gap;
   · pool: the pool by the chapel, the one water in the valley the Seep cannot put a skin on: perfectly clear, the
     chapel and the mountain held in it, a pale light lying on the bottom;
   · abbey: the abbey on its crag above the village at dusk, one window lit, the long stair up the rock, and the
     village roofs below.
   From Gaze 6 the sky behind the mountain burns red. Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
export const KREZK_VIEWS = ['gate', 'pool', 'abbey'];
export const krezkMessage = (view, gaze = 1) => ({ t:'krezk', view:KREZK_VIEWS.includes(view) ? view : 'gate', gaze:Math.max(1, Math.min(10, +gaze || 1)) });
const rnd = seed => { let v = seed >>> 0; return () => { v = (v + 0x6D2B79F5) | 0; let t = Math.imul(v ^ (v >>> 15), v | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// stone courses on a wall face, between x0..x1 and y0..y1
function courses(x0, x1, y0, y1, seed, c = '#1a1612'){
  const r = rnd(seed); let s = '';
  for (let y = y0 + 34; y < y1; y += 34){ s += `<path d="M${x0} ${y} H${x1}" stroke="${c}" stroke-width="2" opacity=".6"/>`;
    for (let x = x0 + (y / 34 % 2 ? 30 : 0) + r() * 20; x < x1; x += 60 + r() * 30) s += `<path d="M${f(x)} ${y - 34} V${y}" stroke="${c}" stroke-width="2" opacity=".5"/>`; }
  return s;
}
function mountain(red){
  return `<path d="M0 520 L200 380 L360 300 L520 160 L640 90 L760 170 L900 120 L1080 260 L1260 220 L1440 330 L1600 300 V900 H0Z" fill="${red ? '#2a1418' : '#1e2430'}"/>
    <path d="M562 134 L640 90 L706 128 L690 140 L672 132 L650 150 L626 136 L600 152 L584 140Z M866 140 L900 120 L948 152 L930 156 L912 146 L890 160Z" fill="#c8d0dc" opacity=".6"/>`;
}
function gate(red){
  return `${mountain(red)}
    <rect x="0" y="330" width="1600" height="570" fill="#4a4238"/>${courses(0, 1600, 330, 900, 1313)}
    <path d="M0 330 ${Array.from({ length:27 }, (_, i) => `H${i * 60 + 20} V306 H${i * 60 + 50} V330`).join(' ')} H1600" fill="none" stroke="#4a4238" stroke-width="2"/>
    ${Array.from({ length:27 }, (_, i) => `<rect x="${i * 60 + 20}" y="300" width="30" height="32" fill="#4a4238"/>`).join('')}
    <path d="M620 900 V560 Q620 430 800 410 Q980 430 980 560 V900Z" fill="#1a120c"/>
    <path d="M636 900 V566 Q636 446 790 428 V900Z" fill="#3a2414"/><path d="M810 428 Q964 446 964 566 V900 H810Z" fill="#3a2414"/>
    <path d="M790 428 L810 428 L810 900 L790 900Z" fill="#ffd890"/><path d="M790 900 L810 900 L900 900 L860 900Z" fill="#ffd890"/>
    <path d="M800 900 L680 900 L790 640 L810 640 L920 900Z" fill="url(#kzSpill)"/>
    ${Array.from({ length:8 }, (_, i) => `<circle cx="${i % 2 ? 950 : 650}" cy="${480 + Math.floor(i / 2) * 110}" r="9" fill="#14100c"/>`).join('')}
    <g transform="translate(1040 300)"><ellipse cx="0" cy="0" rx="26" ry="30" fill="#d8b898"/><path d="M-28 -6 Q-30 -40 0 -42 Q30 -40 28 -6 Q20 -26 0 -26 Q-20 -26 -28 -6Z" fill="#3a2a1a"/>
      <circle cx="-9" cy="-2" r="3.4" fill="#1a1008"/><circle cx="9" cy="-2" r="3.4" fill="#1a1008"/><path d="M-6 14 h12" stroke="#6a3a2a" stroke-width="2.5"/>
      <path d="M-34 6 q-10 6 -6 14 M34 6 q10 6 6 14" stroke="#c8a888" stroke-width="10" stroke-linecap="round" fill="none"/></g>`;
}
function pool(red){
  const r = rnd(1331); let glints = '';
  for (let i = 0; i < 26; i++){ const x = 260 + r() * 1040, y = 690 + r() * 170; glints += `<path d="M${f(x)} ${f(y)} h${f(20 + r() * 50)}" stroke="#e8f4ff" stroke-width="1.4" opacity="${f(.15 + r() * .3)}"/>`; }
  const chapel = `<path d="M640 600 V420 L800 330 L960 420 V600Z" fill="#5a524a"/><path d="M770 330 V230 L800 180 L830 230 V330" fill="#5a524a"/><path d="M800 150 V214 M784 170 H816" stroke="#2a241e" stroke-width="7"/>
    <path d="M770 600 V500 Q770 470 800 466 Q830 470 830 500 V600Z" fill="#1a140e"/><path d="M690 450 v50 h30 v-50 q-15 -20 -30 0Z M880 450 v50 h30 v-50 q-15 -20 -30 0Z" fill="#ffd890" opacity=".85"/>
    <path d="M640 420 L800 330 L960 420" stroke="#3a322a" stroke-width="8" fill="none"/>${courses(640, 960, 420, 600, 77, '#3a322a')}`;
  return `${mountain(red)}<rect y="560" width="1600" height="340" fill="#2a2a24"/>
    ${chapel}
    <ellipse cx="800" cy="770" rx="640" ry="118" fill="url(#kzPool)"/><ellipse cx="800" cy="770" rx="640" ry="118" fill="none" stroke="#6a6458" stroke-width="16"/>
    <ellipse cx="800" cy="800" rx="260" ry="44" fill="url(#kzBottom)"/>
    <g clip-path="url(#kzPoolClip)"><g transform="translate(0 1200) scale(1 -1)" opacity=".55">${chapel}</g>${glints}</g>`;
}
function abbey(red){
  const r = rnd(1333); let roofs = '';
  for (let i = 0; i < 14; i++){ const x = 120 + i * 100 + r() * 30, y = 780 + r() * 40, w = 60 + r() * 30; roofs += `<path d="M${f(x)} ${f(y)} l${f(w / 2)} -36 l${f(w / 2)} 36z" fill="#1a1410"/><rect x="${f(x + 6)}" y="${f(y)}" width="${f(w - 12)}" height="70" fill="#14100c"/>${r() < .4 ? `<rect x="${f(x + w / 2 - 4)}" y="${f(y + 18)}" width="8" height="10" fill="#ffc870"/>` : ''}`; }
  let stair = ''; for (let i = 0; i < 18; i++){ const t = i / 17; stair += `<path d="M${f(1060 - t * 260)} ${f(760 - t * 330)} h22" stroke="#8a8070" stroke-width="3" opacity=".6"/>`; }
  return `${mountain(red)}
    <path d="M760 900 L760 430 Q780 380 860 360 Q980 350 1060 420 L1200 600 L1260 900Z" fill="#1a1a20"/>
    ${stair}
    <path d="M780 380 V250 H820 V220 L850 190 L880 220 V250 H980 V380Z" fill="#2a2830"/><path d="M850 150 L870 190 H830Z" fill="#2a2830"/><path d="M850 116 V150 M838 128 H862" stroke="#2a2830" stroke-width="6"/>
    <path d="M800 280 v30 h16 v-30 q-8 -12 -16 0Z M900 280 v30 h16 v-30 q-8 -12 -16 0Z" fill="#14121a"/><path d="M940 280 v30 h16 v-30 q-8 -12 -16 0Z" fill="#ffd890"/>
    <circle cx="948" cy="295" r="40" fill="url(#kzWin)"/>
    <rect y="780" width="1600" height="120" fill="#0e0c0a"/>${roofs}`;
}

export function krezkSVG(m = {}, { w = 1600 } = {}){
  const view = KREZK_VIEWS.includes(m.view) ? m.view : 'gate', gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const U = 'gradientUnits="userSpaceOnUse"';
  const title = view === 'gate' ? 'The gate opens for wine' : view === 'pool' ? 'The pool that holds' : 'The abbey above';
  const sub = view === 'gate' ? 'Krezk. Exactly wide enough for one person at a time.' : view === 'pool' ? 'Krezk. The one water the Seep cannot put a skin on.' : 'Krezk. It has been taking in the sick, and not giving them back.';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" role="img" aria-label="${title}">
    <defs><linearGradient id="kzSky" ${U} x1="0" y1="0" x2="0" y2="560"><stop offset="0" stop-color="#202838"/><stop offset="1" stop-color="${red ? '#8a2418' : '#a8a090'}"/></linearGradient>
      <linearGradient id="kzSpill" ${U} x1="0" y1="640" x2="0" y2="900"><stop offset="0" stop-color="#ffd890" stop-opacity=".1"/><stop offset="1" stop-color="#ffd890" stop-opacity=".45"/></linearGradient>
      <radialGradient id="kzPool" ${U} cx="800" cy="770" r="640" gradientTransform="translate(800 770) scale(1 .2) translate(-800 -770)"><stop offset="0" stop-color="#1a3440"/><stop offset="1" stop-color="#0a1820"/></radialGradient>
      <radialGradient id="kzBottom" ${U} cx="800" cy="800" r="260" gradientTransform="translate(800 800) scale(1 .18) translate(-800 -800)"><stop offset="0" stop-color="#e8f8ff" stop-opacity=".55"/><stop offset="1" stop-color="#e8f8ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="kzWin" ${U} cx="948" cy="295" r="40"><stop offset="0" stop-color="#ffd890" stop-opacity=".6"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>
      <clipPath id="kzPoolClip"><ellipse cx="800" cy="770" rx="632" ry="110"/></clipPath>
      <radialGradient id="kzVig" ${U} cx="800" cy="450" r="950"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#kzSky)"/>
    ${view === 'gate' ? gate(red) : view === 'pool' ? pool(red) : abbey(red)}
    <rect width="1600" height="900" fill="url(#kzVig)"/>
    <text x="60" y="76" font-family="Georgia,serif" font-size="40" letter-spacing="4" fill="#f0e4c8" stroke="#000" stroke-width="4" paint-order="stroke">${title.toUpperCase()}</text>
    <text x="62" y="112" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#e0d4bc" stroke="#000" stroke-width="3" paint-order="stroke">${sub}</text></svg>`;
}
