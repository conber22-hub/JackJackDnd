/* 🔥 THE BEACON OF ARGYNVOSTHOLT ON THE TV (session 16) — three paintings for the night the dead order's fire is lit.
   · dark: the burned hall on its ridge in falling snow, roofless, its broken tower crowned by an empty black cage;
   · lit: the cage blazing with the fire that burns wet, white-gold at the heart and blue at the edges, the snow
     turning to sparks as it falls through the light, a beam thrown out over the valley;
   · afar: the whole valley seeing it, from the lake shore: the ridge across the black water, the beacon a star on it
     with its light laid across the lake, and far off the castle on its crag. From Gaze 6 the castle's windows are lit
     red and its eye is open, watching the fire.
   Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
export const BEACON_VIEWS = ['dark', 'lit', 'afar'];
export const beaconMessage = (view, gaze = 1) => ({ t:'beacon', view:BEACON_VIEWS.includes(view) ? view : 'dark', gaze:Math.max(1, Math.min(10, +gaze || 1)) });
const rnd = seed => { let v = seed >>> 0; return () => { v = (v + 0x6D2B79F5) | 0; let t = Math.imul(v ^ (v >>> 15), v | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// the ridge and the hall's silhouette, from the near view
function hall(fill){
  return `<path d="M0 700 L180 640 L360 610 L520 560 L640 540 L980 540 L1120 580 L1300 620 L1600 660 V900 H0Z" fill="${fill}"/>
    <path d="M620 545 V420 L650 420 L652 400 L690 400 L692 420 L760 420 V380 L790 382 L796 360 L820 368 L826 420 L900 420 V400 L930 404 L934 420 L1000 420 V545Z" fill="${fill}"/>
    <path d="M690 430 h20 v40 h-20z M740 430 h20 v40 h-20z M860 430 h20 v40 h-20z M910 430 h20 v40 h-20z" fill="#000" opacity=".35"/>
    <path d="M1000 545 V250 L1010 230 L1018 244 L1030 218 L1042 240 L1052 226 L1060 250 V545Z" fill="${fill}"/>
    <path d="M1022 300 h14 v30 h-14z M1022 380 h14 v30 h-14z" fill="#000" opacity=".4"/>`;
}
// the iron cage on the tower's top: empty, or full of the fire
function cage(lit){
  const bars = [-22, -11, 0, 11, 22].map(dx => `<path d="M${1030 + dx} 168 Q${1030 + dx * 1.15} 196 ${1030 + dx} 222" stroke="#0a0606" stroke-width="3.5" fill="none"/>`).join('');
  const fire = lit ? `<circle cx="1030" cy="190" r="240" fill="url(#bcHalo)"/><circle cx="1030" cy="192" r="70" fill="url(#bcCore)"/>
    <path d="M1004 222 Q996 190 1012 168 Q1012 186 1022 184 Q1018 158 1034 136 Q1036 166 1046 170 Q1052 156 1050 146 Q1068 178 1058 222Z" fill="#9ad0ff" opacity=".85"/>
    <path d="M1012 222 Q1008 196 1020 180 Q1022 194 1030 192 Q1028 170 1038 156 Q1042 180 1050 186 Q1054 204 1050 222Z" fill="#fff4d0"/>` : '';
  return `${fire}<ellipse cx="1030" cy="168" rx="26" ry="6" fill="none" stroke="#0a0606" stroke-width="4"/>${bars}<path d="M1000 222 H1060" stroke="#0a0606" stroke-width="6"/><path d="M1030 162 V148" stroke="#0a0606" stroke-width="4"/>`;
}
function snow(r, n, lit){
  let s = '';
  for (let i = 0; i < n; i++){
    const x = r() * 1600, y = r() * 900, d = Math.hypot(x - 1030, y - 190), near = lit && d < 300;
    s += near ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.5 + r() * 2)}" fill="${r() < .5 ? '#ffd880' : '#bfe4ff'}" opacity="${f(.6 + r() * .4)}"/>`
      : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1 + r() * 2.4)}" fill="#e8eef4" opacity="${f(.25 + r() * .5)}"/>`;
  }
  return s;
}
function near(view){
  const lit = view === 'lit', r = rnd(lit ? 16 : 61);
  const beam = lit ? `<path d="M1030 190 L0 330 L0 520 Z" fill="url(#bcBeam)"/>` : '';
  return `<rect width="1600" height="900" fill="url(#${lit ? 'bcSkyLit' : 'bcSky'})"/>${beam}
    <path d="M0 760 Q300 700 560 720 T1100 700 T1600 720 V900 H0Z" fill="${lit ? '#2a2630' : '#14161c'}"/>
    ${hall(lit ? '#0c0a10' : '#08090c')}
    ${lit ? `<path d="M620 545 V420 L650 420 L652 400 L690 400 L692 420 L760 420 V380 L790 382 L796 360 L820 368 L826 420 L900 420 V400 L930 404 L934 420 L1000 420 V250 L1010 230 L1018 244 L1030 218 L1042 240 L1052 226 L1060 250" stroke="#ffd890" stroke-width="2.5" fill="none" opacity=".5"/>` : ''}
    ${cage(lit)}
    <path d="M0 700 L180 640 L360 610 L520 560 L640 540 L980 540 L1120 580 L1300 620 L1600 660" stroke="${lit ? '#c8d8e8' : '#7a8898'}" stroke-width="5" fill="none" opacity=".55"/>
    ${snow(r, 260, lit)}`;
}
function afar(gaze){
  const r = rnd(1616), red = gaze >= 6;
  let stars = ''; for (let i = 0; i < 90; i++) stars += `<circle cx="${f(r() * 1600)}" cy="${f(r() * 380)}" r="${f(.6 + r() * 1.3)}" fill="#dfe8f4" opacity="${f(.3 + r() * .6)}"/>`;
  let glints = ''; for (let i = 0; i < 46; i++){ const y = 566 + i * 6.4, w = 10 + i * 3.4 + r() * 40, x = 1120 + (r() - .5) * (20 + i * 4); glints += `<path d="M${f(x - w / 2)} ${f(y)} h${f(w)}" stroke="${i < 8 ? '#fff4d0' : '#ffd890'}" stroke-width="${f(1.6 + i * .07)}" opacity="${f(.9 - i * .015)}"/>`; }
  const castle = `<path d="M160 540 L210 470 L240 480 L280 400 L310 470 L360 540Z" fill="#0a0a10"/>
    <path d="M236 470 V360 L244 330 L252 360 V470 M262 470 V390 L270 360 L278 390 V470 M220 470 V400 L227 380 L234 400 V470" stroke="#0a0a10" stroke-width="12"/>
    <rect x="216" y="412" width="74" height="60" fill="#0a0a10"/>
    ${red ? `<rect x="240" y="420" width="5" height="9" fill="#e02010"/><rect x="262" y="430" width="5" height="9" fill="#e02010"/><rect x="226" y="440" width="5" height="9" fill="#e02010"/>
      <g transform="translate(258 300)"><path d="M-34 0 q34 -22 68 0 q-34 22 -68 0z" fill="#f0d8c0"/><circle r="11" fill="#a01010"/><ellipse rx="3" ry="9.5" fill="#100"/></g>` : ''}`;
  return `<rect width="1600" height="900" fill="url(#bcSkyFar)"/>${stars}
    <path d="M0 560 L120 520 L300 530 L480 500 L700 520 L900 470 L1040 430 L1120 420 L1200 436 L1360 480 L1600 500 V560Z" fill="#0c0e16"/>
    ${castle}
    <circle cx="1120" cy="404" r="160" fill="url(#bcHaloFar)"/><circle cx="1120" cy="406" r="8" fill="#fff8e0"/>
    <path d="M1120 380 V432 M1094 406 H1146" stroke="#fff4d0" stroke-width="2" opacity=".8"/>
    <rect y="560" width="1600" height="340" fill="url(#bcLake)"/>${glints}
    <path d="M0 860 Q200 830 420 850 T900 846 T1600 862 V900 H0Z" fill="#06060a"/>
    <path d="M60 852 l6 -42 l6 42 M90 858 l4 -30 l4 30 M1500 850 l5 -36 l5 36" stroke="#06060a" stroke-width="3"/>
    <text x="60" y="836" font-family="Georgia,serif" font-style="italic" font-size="26" fill="#c8b890">From the shore of Lake Zarovich, the whole valley can see it.</text>`;
}

export function beaconSVG(m = {}, { w = 1600 } = {}){
  const view = BEACON_VIEWS.includes(m.view) ? m.view : 'dark', gaze = Math.max(1, Math.min(10, +m.gaze || 1));
  const U = 'gradientUnits="userSpaceOnUse"';
  const title = view === 'dark' ? 'The beacon is dark' : view === 'lit' ? 'The beacon burns' : 'Seen across the valley';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="${w}" height="${Math.round(w * 900 / 1600)}" role="img" aria-label="${title}">
    <defs><linearGradient id="bcSky" ${U} x1="0" y1="0" x2="0" y2="900"><stop offset="0" stop-color="#0c1018"/><stop offset="1" stop-color="#2a3240"/></linearGradient>
      <linearGradient id="bcSkyLit" ${U} x1="0" y1="0" x2="0" y2="900"><stop offset="0" stop-color="#141a28"/><stop offset=".5" stop-color="#3a3a48"/><stop offset="1" stop-color="#4a4450"/></linearGradient>
      <linearGradient id="bcSkyFar" ${U} x1="0" y1="0" x2="0" y2="560"><stop offset="0" stop-color="#05070e"/><stop offset="1" stop-color="#1a2032"/></linearGradient>
      <radialGradient id="bcHalo" ${U} cx="1030" cy="190" r="240"><stop offset="0" stop-color="#fff0c0" stop-opacity=".75"/><stop offset=".35" stop-color="#ffc870" stop-opacity=".3"/><stop offset="1" stop-color="#80b8ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="bcCore" ${U} cx="1030" cy="192" r="70"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#fff0c0" stop-opacity=".8"/><stop offset="1" stop-color="#ffd080" stop-opacity="0"/></radialGradient>
      <radialGradient id="bcHaloFar" ${U} cx="1120" cy="404" r="160"><stop offset="0" stop-color="#fff0c0" stop-opacity=".8"/><stop offset=".25" stop-color="#ffc870" stop-opacity=".25"/><stop offset="1" stop-color="#ffc870" stop-opacity="0"/></radialGradient>
      <linearGradient id="bcBeam" ${U} x1="1030" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff0c0" stop-opacity=".45"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></linearGradient>
      <linearGradient id="bcLake" ${U} x1="0" y1="560" x2="0" y2="900"><stop offset="0" stop-color="#121624"/><stop offset="1" stop-color="#05060a"/></linearGradient>
      <radialGradient id="bcVig" ${U} cx="800" cy="450" r="950"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
    ${view === 'afar' ? afar(gaze) : near(view)}
    <rect width="1600" height="900" fill="url(#bcVig)"/>
    <text x="60" y="76" font-family="Georgia,serif" font-size="40" letter-spacing="4" fill="${view === 'dark' ? '#b8c4d0' : '#f4dca0'}">${title.toUpperCase()}</text>
    <text x="62" y="112" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#a8a090">Argynvostholt, on the ridge north of the lake</text></svg>`;
}
