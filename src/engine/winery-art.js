/* 🍇 THE WIZARD OF WINES ON THE TV (session 12) — three paintings of the vineyard west of Vallaki.
   · vines: rows of dark vines running down the slope in the rain, tied to their stakes like penitents, and the
     press house at the top with every shutter barred and one line of light under the door;
   · cellar: below the press house, the vats and barrels by lantern light, and the Bloom come up the drains: pink
     growth on the staves, the must glowing where it has been stirred, rings on its skin as if it were singing;
   · saved: the morning after, the rain gone, casks roped onto a wagon for Krezk and smoke from the press house
     chimney.
   From Gaze 6 the sky over the slope is red. Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
export const WINERY_VIEWS = ['vines', 'cellar', 'saved'];
export const wineryMessage = (view, gaze = 1) => ({ t:'winery', view:WINERY_VIEWS.includes(view) ? view : 'vines', gaze:Math.max(1, Math.min(10, +gaze || 1)) });
const rnd = seed => { let v = seed >>> 0; return () => { v = (v + 0x6D2B79F5) | 0; let t = Math.imul(v ^ (v >>> 15), v | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// the rows of vines down the slope in perspective, converging toward the press house
function rows(c, leaf){
  let s = '';
  for (let k = -6; k <= 6; k++){
    const xTop = 800 + k * 34, xBot = 800 + k * 260;
    s += `<path d="M${xTop} 470 L${xBot} 900" stroke="#2a1c10" stroke-width="2" opacity=".6"/>`;
    for (let i = 1; i <= 9; i++){ const t = i / 10, tt = t * t, x = xTop + (xBot - xTop) * tt, y = 470 + 430 * tt, sc = .2 + tt * 1.2;
      s += `<path d="M${f(x)} ${f(y)} V${f(y - 46 * sc)}" stroke="${c}" stroke-width="${f(3 * sc)}"/><ellipse cx="${f(x)}" cy="${f(y - 40 * sc)}" rx="${f(18 * sc)}" ry="${f(14 * sc)}" fill="${leaf}"/>`; }
  }
  return s;
}
function pressHouse(lit, smoke){
  return `<path d="M680 470 V380 L800 320 L920 380 V470Z" fill="#2a2018"/><path d="M670 384 L800 316 L930 384" stroke="#1a120c" stroke-width="10" fill="none"/>
    <rect x="880" y="320" width="22" height="50" fill="#2a2018"/>
    ${[700, 744, 832, 876].map(x => `<rect x="${x}" y="400" width="26" height="30" fill="#14100c"/><path d="M${x} 400 l26 30 M${x + 26} 400 l-26 30" stroke="#3a2a1a" stroke-width="3"/>`).join('')}
    <rect x="786" y="420" width="28" height="50" fill="#14100c"/>${lit ? '<path d="M786 468 h28" stroke="#ffc870" stroke-width="3"/>' : ''}
    ${smoke ? '<path d="M891 316 q-14 -30 6 -56 q20 -26 -2 -60" stroke="#c8c0b8" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>' : ''}`;
}
function rain(){ const r = rnd(1212); let s = ''; for (let i = 0; i < 220; i++){ const x = r() * 1700 - 100, y = r() * 900; s += `<path d="M${f(x)} ${f(y)} l-10 30" stroke="#a8b4c4" stroke-width="1.2" opacity="${f(.15 + r() * .3)}"/>`; } return s; }

function vines(red){
  return `<path d="M0 520 Q400 440 800 450 Q1200 440 1600 520 V900 H0Z" fill="#1a1e12"/>${rows('#2a1c10', '#1e2a14')}${pressHouse(true, false)}${rain()}`;
}
function cellar(){
  const r = rnd(1221); let barrels = '';
  const barrel = (x, y, sc, bloom) => {
    let b = `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(70 * sc)}" ry="${f(80 * sc)}" fill="#5a3418"/>${[-.6, 0, .6].map(k => `<path d="M${f(x - 70 * sc)} ${f(y + k * 64 * sc)} H${f(x + 70 * sc)}" stroke="#2a1a0c" stroke-width="${f(6 * sc)}"/>`).join('')}<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(70 * sc)}" ry="${f(80 * sc)}" fill="none" stroke="#2a1a0c" stroke-width="${f(4 * sc)}"/>`;
    if (bloom) for (let i = 0; i < 9; i++){ const a = r() * Math.PI * 2, rr = r() * 60 * sc; b += `<circle cx="${f(x + Math.cos(a) * rr)}" cy="${f(y + Math.sin(a) * rr)}" r="${f((4 + r() * 9) * sc)}" fill="${r() < .5 ? '#d06a8a' : '#e898b0'}" opacity=".9"/>`; }
    return b;
  };
  for (let i = 0; i < 5; i++) barrels += barrel(110 + i * 150, 520, .9, i % 2 === 1);
  for (let i = 0; i < 4; i++) barrels += barrel(1100 + i * 150, 520, .9, i === 2);
  return `<rect width="1600" height="900" fill="#120c08"/>
    <path d="M0 0 H1600 V260 Q800 140 0 260Z" fill="#1e1610"/>${Array.from({ length:9 }, (_, i) => `<path d="M${i * 200} 0 Q${i * 200 + 100} 140 ${i * 200 + 200} 0" stroke="#2a2018" stroke-width="10" fill="none"/>`).join('')}
    <rect y="620" width="1600" height="280" fill="#1a120c"/>
    ${barrels}
    <ellipse cx="800" cy="720" rx="240" ry="66" fill="#3a2414"/><ellipse cx="800" cy="700" rx="230" ry="54" fill="#5a1838"/><ellipse cx="800" cy="700" rx="230" ry="54" fill="url(#wnMust)"/>
    ${[40, 80, 120, 170].map((rx, i) => `<ellipse cx="800" cy="700" rx="${rx}" ry="${f(rx * .23)}" fill="none" stroke="#ffb0d0" stroke-width="2" opacity="${f(.6 - i * .12)}"/>`).join('')}
    <path d="M560 700 Q540 640 600 600 M1040 700 Q1060 640 1000 600" stroke="#c06080" stroke-width="6" fill="none" opacity=".7"/>
    <path d="M800 690 q-30 -40 0 -80 q30 -40 0 -80" stroke="#ffb0d0" stroke-width="2" fill="none" opacity=".35"/>
    <g transform="translate(400 330)"><path d="M0 -40 V-10" stroke="#3a2a1a" stroke-width="4"/><rect x="-16" y="-10" width="32" height="40" fill="#2a1a0c"/><rect x="-11" y="-5" width="22" height="30" fill="#ffc870"/><circle cy="10" r="90" fill="url(#wnLamp)"/></g>
    <g transform="translate(1200 330)"><path d="M0 -40 V-10" stroke="#3a2a1a" stroke-width="4"/><rect x="-16" y="-10" width="32" height="40" fill="#2a1a0c"/><rect x="-11" y="-5" width="22" height="30" fill="#ffc870"/><circle cy="10" r="90" fill="url(#wnLamp)"/></g>`;
}
function saved(){
  let casks = '';
  for (let i = 0; i < 6; i++){ const x = 300 + (i % 3) * 58, y = 760 - Math.floor(i / 3) * 52; casks += `<ellipse cx="${x}" cy="${y}" rx="30" ry="26" fill="#6a4020"/><ellipse cx="${x}" cy="${y}" rx="30" ry="26" fill="none" stroke="#2a1a0c" stroke-width="4"/><circle cx="${x}" cy="${y}" r="5" fill="#2a1a0c"/>`; }
  return `<path d="M0 520 Q400 440 800 450 Q1200 440 1600 520 V900 H0Z" fill="#2a3418"/>${rows('#3a2a18', '#3a5a24')}${pressHouse(false, true)}
    <g><rect x="250" y="790" width="240" height="20" fill="#4a3018"/><circle cx="280" cy="826" r="30" fill="none" stroke="#2a1a0c" stroke-width="8"/><circle cx="460" cy="826" r="30" fill="none" stroke="#2a1a0c" stroke-width="8"/>${casks}
      <path d="M270 700 Q360 680 450 706" stroke="#c8a870" stroke-width="3" fill="none"/><path d="M490 800 L560 780" stroke="#4a3018" stroke-width="6"/></g>`;
}

export function winerySVG(m = {}, { w = 1600 } = {}){
  const view = WINERY_VIEWS.includes(m.view) ? m.view : 'vines', gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const U = 'gradientUnits="userSpaceOnUse"';
  const title = view === 'vines' ? 'The vineyard in the rain' : view === 'cellar' ? 'Something sings in the vats' : 'The vintage is saved';
  const sub = view === 'vines' ? 'The Wizard of Wines. Every shutter barred.' : view === 'cellar' ? 'The Bloom loves sugar.' : 'Casks for Krezk, which opens its gate only for wine.';
  const sky = view === 'saved' ? ['#6a88b0', red ? '#c86040' : '#f0d8b0'] : ['#14161e', red ? '#6a1a14' : '#3a3e48'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" role="img" aria-label="${title}">
    <defs><linearGradient id="wnSky" ${U} x1="0" y1="0" x2="0" y2="520"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
      <radialGradient id="wnMust" ${U} cx="800" cy="700" r="230" gradientTransform="translate(800 700) scale(1 .24) translate(-800 -700)"><stop offset="0" stop-color="#ff90c0" stop-opacity=".8"/><stop offset="1" stop-color="#ff90c0" stop-opacity="0"/></radialGradient>
      <radialGradient id="wnLamp" ${U} cx="0" cy="10" r="90"><stop offset="0" stop-color="#ffc870" stop-opacity=".45"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient>
      <radialGradient id="wnVig" ${U} cx="800" cy="450" r="950"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#wnSky)"/>
    ${view === 'cellar' ? cellar() : view === 'saved' ? saved() : vines(red)}
    <rect width="1600" height="900" fill="url(#wnVig)"/>
    <text x="60" y="76" font-family="Georgia,serif" font-size="40" letter-spacing="4" fill="${view === 'cellar' ? '#ffb0d0' : '#f0e4c8'}" stroke="#000" stroke-width="4" paint-order="stroke">${title.toUpperCase()}</text>
    <text x="62" y="112" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#e0d4bc" stroke="#000" stroke-width="3" paint-order="stroke">${sub}</text></svg>`;
}
