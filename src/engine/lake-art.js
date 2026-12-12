/* 🌊 LAKE ZAROVICH ON THE TV (sessions 18 and 19) — three paintings of the night the water turns over.
   · still: the lake so still it holds the whole sky, every star, the castle on its pillar and Vallaki's lights
     along the far edge, all of it again upside down in the water;
   · breath: a long way out, the reflected stars go out in a ring and come back crooked, as if something very large
     has breathed in under the surface;
   · turns: the water turning over: a great slow spiral opening in the middle of the lake, mist pouring off its lip
     and a cold green light coming up from very far down.
   From Gaze 6 the sky low over the castle burns red, and the lake holds that too. Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
export const LAKE_VIEWS = ['still', 'breath', 'turns'];
export const lakeMessage = (view, gaze = 1) => ({ t:'lake', view:LAKE_VIEWS.includes(view) ? view : 'still', gaze:Math.max(1, Math.min(10, +gaze || 1)) });
const rnd = seed => { let v = seed >>> 0; return () => { v = (v + 0x6D2B79F5) | 0; let t = Math.imul(v ^ (v >>> 15), v | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const HZ = 470;   // the far shore's waterline

// the sky above the waterline: stars, the castle on its pillar, the far shore with Vallaki's lights
function sky(red){
  const r = rnd(1818); let stars = '';
  for (let i = 0; i < 150; i++){ const x = r() * 1600, y = r() * (HZ - 60), s = .6 + r() * 1.6; stars += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s)}" fill="#e4ecf8" opacity="${f(.35 + r() * .6)}"/>`; }
  let lights = ''; for (let i = 0; i < 16; i++){ const x = 980 + i * 26 + r() * 14; lights += `<rect x="${f(x)}" y="${f(HZ - 16 - r() * 8)}" width="3" height="5" fill="#ffc870"/>`; }
  return `<rect width="1600" height="${HZ}" fill="url(#lkSky)"/>${red ? `<rect width="1600" height="${HZ}" fill="url(#lkRed)"/>` : ''}${stars}
    <circle cx="1280" cy="120" r="34" fill="#efe8d4" opacity=".92"/><circle cx="1280" cy="120" r="80" fill="url(#lkMoon)"/>
    <g transform="translate(260 0)"><path d="M220 ${HZ} L250 330 L280 250 L300 210 L330 200 L350 236 L380 330 L410 ${HZ}Z" fill="#06070c"/>
    <path d="M276 210 V120 L284 94 L292 120 V210 M300 200 V146 L308 124 L316 146 V200 M318 210 V160 L325 142 L332 160 V210" stroke="#06070c" stroke-width="12"/>
    <rect x="268" y="170" width="74" height="44" fill="#06070c"/>${red ? `<rect x="290" y="178" width="4" height="7" fill="#e02010"/><rect x="314" y="190" width="4" height="7" fill="#e02010"/>` : ''}</g>
    <path d="M0 ${HZ} L0 ${HZ - 30} Q200 ${HZ - 44} 420 ${HZ - 26} T900 ${HZ - 34} T1600 ${HZ - 24} V${HZ}Z" fill="#090a10"/>
    <path d="M980 ${HZ - 20} l10 -26 l10 26 M1060 ${HZ - 22} h40 v-18 l-20 -14 l-20 14z M1150 ${HZ - 22} h30 v-14 l-15 -10 l-15 10z M1240 ${HZ - 24} v-34 l6 -10 l6 10 v34" fill="#090a10" stroke="#090a10"/>
    ${lights}`;
}
// the same sky upside down in the water, dimmer
function mirror(red){ return `<g transform="translate(0 ${HZ * 2}) scale(1 -1)" opacity=".62">${sky(red)}</g>`; }

function breathRings(){
  let s = '';
  for (let i = 0; i < 5; i++){ const rx = 70 + i * 70, ry = 10 + i * 9; s += `<ellipse cx="760" cy="640" rx="${rx}" ry="${ry}" fill="none" stroke="#a8b8d0" stroke-width="${f(2.4 - i * .35)}" opacity="${f(.5 - i * .08)}"/>`; }
  return `<ellipse cx="760" cy="640" rx="300" ry="44" fill="url(#lkHole)"/>${s}`;
}
function vortex(){
  let s = '';
  for (let k = 0; k < 7; k++){
    let d = ''; const a0 = k * Math.PI * 2 / 7;
    for (let i = 0; i <= 60; i++){ const t = i / 60, a = a0 + t * 4.2, rr = 420 * (1 - t) + 18; d += `${i ? 'L' : 'M'}${f(760 + Math.cos(a) * rr)} ${f(650 + Math.sin(a) * rr * .2)}`; }
    s += `<path d="${d}" stroke="#9ab0c8" stroke-width="${f(3.4 - k * .25)}" fill="none" opacity=".42"/>`;
  }
  const r = rnd(1919); let mist = '';
  for (let i = 0; i < 40; i++){ const a = r() * Math.PI * 2, rr = 330 + r() * 150; mist += `<ellipse cx="${f(760 + Math.cos(a) * rr)}" cy="${f(640 + Math.sin(a) * rr * .2 - 10 - r() * 30)}" rx="${f(50 + r() * 70)}" ry="${f(8 + r() * 10)}" fill="#c8d4e0" opacity="${f(.04 + r() * .07)}"/>`; }
  return `<ellipse cx="760" cy="650" rx="460" ry="96" fill="url(#lkVortex)"/>${s}<ellipse cx="760" cy="652" rx="120" ry="22" fill="url(#lkDeep)"/><ellipse cx="760" cy="652" rx="60" ry="10" fill="#b8ffd8" opacity=".55"/>${mist}`;
}

export function lakeSVG(m = {}, { w = 1600 } = {}){
  const view = LAKE_VIEWS.includes(m.view) ? m.view : 'still', gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const U = 'gradientUnits="userSpaceOnUse"';
  const title = view === 'still' ? 'The lake holds the sky' : view === 'breath' ? 'Something breathes in' : 'The water turns over';
  const sub = view === 'turns' ? 'Lake Zarovich. The hole goes all the way down.' : 'Lake Zarovich, beside Vallaki';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" role="img" aria-label="${title}">
    <defs><linearGradient id="lkSky" ${U} x1="0" y1="0" x2="0" y2="${HZ}"><stop offset="0" stop-color="#04060c"/><stop offset="1" stop-color="#18203a"/></linearGradient>
      <radialGradient id="lkRed" ${U} cx="580" cy="${HZ}" r="560" gradientTransform="translate(580 ${HZ}) scale(1 .5) translate(-580 -${HZ})"><stop offset="0" stop-color="#a01810" stop-opacity=".7"/><stop offset="1" stop-color="#a01810" stop-opacity="0"/></radialGradient>
      <radialGradient id="lkMoon" ${U} cx="1280" cy="120" r="80"><stop offset="0" stop-color="#f4ecd4" stop-opacity=".35"/><stop offset="1" stop-color="#f4ecd4" stop-opacity="0"/></radialGradient>
      <linearGradient id="lkWater" ${U} x1="0" y1="${HZ}" x2="0" y2="900"><stop offset="0" stop-color="#000" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
      <radialGradient id="lkHole" ${U} cx="760" cy="640" r="300"><stop offset="0" stop-color="#020306" stop-opacity=".95"/><stop offset=".7" stop-color="#020306" stop-opacity=".6"/><stop offset="1" stop-color="#020306" stop-opacity="0"/></radialGradient>
      <radialGradient id="lkVortex" ${U} cx="760" cy="650" r="460"><stop offset="0" stop-color="#020406"/><stop offset=".55" stop-color="#06101a" stop-opacity=".9"/><stop offset="1" stop-color="#06101a" stop-opacity="0"/></radialGradient>
      <radialGradient id="lkDeep" ${U} cx="760" cy="652" r="120"><stop offset="0" stop-color="#7affc0" stop-opacity=".85"/><stop offset="1" stop-color="#0a3a2a" stop-opacity="0"/></radialGradient>
      <radialGradient id="lkVig" ${U} cx="800" cy="450" r="950"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    <rect width="1600" height="900" fill="#03040a"/>${sky(red)}${mirror(red)}<rect y="${HZ}" width="1600" height="${900 - HZ}" fill="url(#lkWater)"/>
    <path d="M0 ${HZ} H1600" stroke="#2a3040" stroke-width="1.5"/>
    ${view === 'breath' ? breathRings() : view === 'turns' ? vortex() : ''}
    <path d="M0 900 V840 Q160 820 300 836 L420 860 Q520 870 600 900Z" fill="#05060a"/><path d="M60 836 l4 -60 l4 60 M84 842 l3 -44 l3 44 M110 838 l3 -52 l3 52 M1460 880 l4 -50 l4 50 M1490 884 l3 -36 l3 36" stroke="#05060a" stroke-width="3"/>
    <rect width="1600" height="900" fill="url(#lkVig)"/>
    <text x="60" y="76" font-family="Georgia,serif" font-size="40" letter-spacing="4" fill="${view === 'turns' ? '#b8f0d0' : '#c8d4e4'}">${title.toUpperCase()}</text>
    <text x="62" y="112" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#9aa4b4">${sub}</text></svg>`;
}
