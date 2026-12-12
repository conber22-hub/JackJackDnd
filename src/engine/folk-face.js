/* FOLK FACES — the valley's own people get painted faces too: the farmer at the gate, the smith by the forge, a child
   with a button town, the elder with a candle, the watch with a blade, a pilgrim under a cowl. Each is built from the
   folk's role (what they wear, what they hold, what is behind them) and their name (skin, hair, the cast of the face),
   so the same person always has the same face. The camp dog gets a portrait of its own. Same cameo as the campaign's
   faces (engine/portrait.js). Pure: no DOM, no Three.js. */
import { portraitSVG } from './portrait.js';

const h32 = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const SKINS = ['pale', 'light', 'warm', 'olive', 'brown', 'sallow'];
const HAIRCOL = ['#2a1a10', '#4a3020', '#6a4a2a', '#8a6a40', '#1a1418', '#7a3a1a', '#3a2a1a'];
const GREY = ['#a8a49a', '#c8c0b0', '#8a8a80', '#d8d4cc'];

/* By role: [garb kinds, colours [c0, c1], hair styles, prop, backdrops, tones, marks, head, title] */
const ROLE = {
  farmer:   { garb:['apron', 'jacket', 'shawl'], col:[['#4a3a24', '#a89060'], ['#3a3a24', '#8a7a50'], ['#5a4030', '#c8b080']], hair:['short', 'hat', 'bun', 'long'], prop:['loaf', 'none'], back:['window', 'mist'], tone:['moss', 'stone'], mark:['tired', 'lines', 'none'], title:'Works the fields' },
  smith:    { garb:['apron'], col:[['#2a2420', '#6a3a20'], ['#3a2a20', '#8a5a30']], hair:['short', 'bald', 'bun'], prop:['none'], back:['oven'], tone:['ember'], mark:['burns', 'stubble', 'none'], head:[62, 72, .95], title:'At the anvil' },
  child:    { garb:['jacket', 'shawl', 'dress'], col:[['#3a4a6a', '#d8c890'], ['#6a3a2a', '#e0d0a8'], ['#3a5a3a', '#d8c8a0']], hair:['short', 'long', 'wild'], prop:['none'], back:['window', 'candles'], tone:['candle', 'moss'], mark:['smile', 'none'], head:[46, 58, .4], young:true, title:'Plays in the lane' },
  elder:    { garb:['shawl', 'coat', 'robe'], col:[['#3a2a3a', '#a89080'], ['#2a2a2a', '#8a7a6a']], hair:['bald', 'bun', 'covered', 'long'], prop:['candle', 'none'], back:['candles', 'window'], tone:['candle', 'wine'], mark:['lines'], grey:true, title:'Keeps a chair by the door' },
  watch:    { garb:['armour', 'coat'], col:[['#3a3a40', '#8a8a90'], ['#4a3a2a', '#9a6a4a']], hair:['hat', 'short', 'bun'], prop:['sword'], back:['banner', 'mist'], tone:['stone', 'night'], mark:['scar', 'stubble', 'tired'], title:'Of the watch' },
  priest:   { garb:['robe'], col:[['#1a1a20', '#e8e8e0'], ['#2a1a1a', '#d8c8a0']], hair:['bald', 'short', 'covered'], prop:['symbol'], back:['candles', 'halo'], tone:['candle', 'stone'], mark:['tired', 'none'], title:'Tends the shrine' },
  beggar:   { garb:['shawl'], col:[['#3a3428', '#6a5a48'], ['#2a2a24', '#5a5040']], hair:['wild', 'covered', 'long'], prop:['none'], back:['mist'], tone:['night', 'stone'], mark:['tired', 'warts', 'stubble'], title:'Knows which roof leaks least' },
  traveller:{ garb:['cape', 'shawl', 'dress', 'jacket'], col:[['#6a1a2a', '#d8a030'], ['#1a3a5a', '#e0b040'], ['#3a1a4a', '#c87830']], hair:['long', 'updo', 'covered', 'wild'], prop:['cards', 'none'], back:['candles'], tone:['ember', 'wine'], mark:['none', 'smile'], title:'Of the Reedwheel wagons' },
  peddler:  { garb:['coat', 'jacket'], col:[['#4a3a2a', '#b89a60'], ['#2a3a2a', '#a08a50']], hair:['hat'], prop:['ladle', 'none'], back:['mist', 'window'], tone:['stone', 'candle'], mark:['smile', 'stubble'], title:'Needles, salt, dry matches' },
  pilgrim:  { garb:['cowl'], col:[['#5a5048', '#c8b898'], ['#3a3a40', '#b8b0a0']], hair:['cowl'], prop:['candle'], back:['halo', 'mist'], tone:['stone', 'night'], mark:['tired', 'none'], title:'Carries a bell' },
  lostChild:{ garb:['shawl', 'jacket'], col:[['#3a4a5a', '#c8c0a8'], ['#5a3a2a', '#d0c0a0']], hair:['wild', 'long', 'short'], prop:['none'], back:['mist'], tone:['night'], mark:['tired'], head:[46, 58, .4], young:true, title:'Looking for a blue latch' },
  hermit:   { garb:['fur', 'robe'], col:[['#3a3020', '#7a6a50'], ['#2a2a1a', '#6a6040']], hair:['wild', 'long'], prop:['none'], back:['vines'], tone:['moss', 'marsh'], mark:['lines', 'warts'], grey:true, beard:.8, title:'Lives by the fire' },
  captive:  { garb:['shawl'], col:[['#2a2420', '#5a4a40']], hair:['wild', 'long', 'short'], prop:['none'], back:['mist'], tone:['night', 'stone'], mark:['tired', 'scar'], title:'Still here' },
};
export const FOLK_FACE_ROLES = [...Object.keys(ROLE), 'dog'];

/* p: one of the folk ({ id, role, name }). → a recipe for portraitSVG */
export function folkRecipe(p = {}){
  const role = ROLE[p.role] ? p.role : 'farmer', R = ROLE[role], k = h32(`${p.id || ''}:${p.name || ''}:${role}`);
  const at = (a, s) => a[(k >>> s) % a.length];
  const grey = R.grey || (!R.young && (k >>> 21) % 7 === 0), hcol = grey ? at(GREY, 3) : at(HAIRCOL, 3);
  const head = R.head || [50 + (k % 11), 68 + ((k >>> 5) % 9), .5 + ((k >>> 9) % 5) / 10];
  const [c0, c1] = at(R.col, 12), beardOdds = R.beard ?? (R.young ? 0 : .3);
  const bearded = ((k >>> 17) % 100) / 100 < beardOdds;
  return {
    id:'folk:' + (p.id || p.name || role), name:String(p.name || ''), title:R.title,
    skin:at(SKINS, 0), head, hair:[at(R.hair, 7), hcol], garb:[at(R.garb, 10), c0, c1], eyes:'',
    back:[at(R.back, 14), at(R.tone, 15)], mark:at(R.mark, 16), prop:at(R.prop, 19),
    beard:bearded ? hcol : undefined, beardStyle:bearded && (k >>> 23) % 3 === 0 ? 'moustache' : undefined,
    brows:role === 'watch' && (k >>> 25) % 2 ? 'sharp' : undefined,
  };
}

/* The camp dog: a shaggy head by the fire, with its name on the plate. */
const COATS = [['#6a4a2a', '#a8865a'], ['#2a2420', '#5a4a40'], ['#8a6a40', '#d8b888'], ['#a85a2a', '#e0a060']];
export function dogSVG(p = {}, opts = {}){
  const k = h32(`${p.id || ''}:${p.name || ''}:dog`), [c0, c1] = COATS[k % COATS.length], P = 'dg' + k.toString(36);
  const name = String(p.name || 'The dog').toUpperCase(), ears = (k >>> 4) % 2 ? 'up' : 'down';
  const ear = s => ears === 'up'
    ? `<path d="M${200 + s * 40} 150 L${200 + s * 92} 82 L${200 + s * 98} 178 Z" fill="${c0}"/><path d="M${200 + s * 52} 152 L${200 + s * 88} 104 L${200 + s * 90} 168 Z" fill="#3a2418" opacity=".5"/>`
    : `<path d="M${200 + s * 48} 150 C${200 + s * 110} 140 ${200 + s * 118} 230 ${200 + s * 96} 280 C${200 + s * 80} 262 ${200 + s * 66} 210 ${200 + s * 48} 186 Z" fill="${c0}"/>`;
  const w = opts.w || 400, h = opts.h || Math.round(w * 1.25);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="${w}" height="${h}" role="img" aria-label="${name}">
  <defs><radialGradient id="${P}bg" cx="50%" cy="60%" r="70%"><stop offset="0" stop-color="#6a3a14"/><stop offset="1" stop-color="#120806"/></radialGradient>
    <radialGradient id="${P}vig" cx="50%" cy="45%" r="62%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
    <linearGradient id="${P}fur" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c0}"/></linearGradient>
    <clipPath id="${P}oval"><ellipse cx="200" cy="236" rx="184" ry="230"/></clipPath></defs>
  <rect width="400" height="500" fill="#0a0806"/>
  <g clip-path="url(#${P}oval)">
    <rect width="400" height="500" fill="url(#${P}bg)"/>
    <g opacity=".7"><path d="M150 470 Q170 400 190 430 Q200 380 214 428 Q236 392 250 470 Z" fill="#e8902a"/><path d="M178 470 Q190 420 202 444 Q214 414 224 470 Z" fill="#f8d060"/></g>
    <path d="M90 500 C90 360 130 300 200 300 C270 300 310 360 310 500 Z" fill="url(#${P}fur)"/>
    ${ear(-1)}${ear(1)}
    <path d="M200 120 C258 120 286 170 284 222 C282 268 252 300 226 318 L174 318 C148 300 118 268 116 222 C114 170 142 120 200 120 Z" fill="url(#${P}fur)"/>
    <path d="M200 130 C214 160 214 220 206 250 L194 250 C186 220 186 160 200 130 Z" fill="${c1}" opacity=".55"/>
    <path d="M150 262 C150 236 176 226 200 226 C224 226 250 236 250 262 C250 296 228 322 200 322 C172 322 150 296 150 262 Z" fill="${c1}"/>
    <ellipse cx="200" cy="252" rx="22" ry="15" fill="#140c08"/><ellipse cx="194" cy="247" rx="6" ry="3.5" fill="#fff" opacity=".35"/>
    <path d="M200 266 L200 286 M200 286 Q186 298 172 290 M200 286 Q214 298 228 290" stroke="#140c08" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${(k >>> 6) % 2 ? `<path d="M190 292 Q200 320 210 292 Z" fill="#c8506a"/>` : ''}
    ${[-1, 1].map(s => `<ellipse cx="${200 + s * 38}" cy="200" rx="14" ry="13" fill="#1a0e08"/><circle cx="${200 + s * 38}" cy="200" r="8" fill="#5a3418"/><circle cx="${200 + s * 38 + 3}" cy="196" r="3" fill="#fff" opacity=".85"/><path d="M${200 + s * 24} 180 Q${200 + s * 38} 172 ${200 + s * 52} 182" stroke="#2a1a10" stroke-width="3" fill="none"/>`).join('')}
    ${(k >>> 8) % 3 === 0 ? `<path d="M120 330 Q200 372 280 330" stroke="#8a2a2a" stroke-width="12" fill="none"/>` : ''}
    <rect width="400" height="500" fill="url(#${P}vig)"/>
  </g>
  <ellipse cx="200" cy="236" rx="184" ry="230" fill="none" stroke="#c8a060" stroke-width="5"/>
  <ellipse cx="200" cy="236" rx="191" ry="237" fill="none" stroke="#5a4020" stroke-width="3"/>
  ${opts.plate === false ? '' : `<g><path d="M70 436 L330 436 L346 460 L330 484 L70 484 L54 460 Z" fill="#1a120a" stroke="#c8a060" stroke-width="2.5"/>
    <text x="200" y="460" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-size="23" letter-spacing="2" fill="#f2deb0">${name}</text>
    <text x="200" y="477" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-style="italic" font-size="13" fill="#c8b088">Sleeps by the camp fire</text></g>`}
</svg>`;
}

/* f: { r: role, n: name, s: seed or id } — what a card carries. → the painted face */
export function folkFaceSVG(f = {}, opts = {}){
  const p = { role:f.r || f.role, name:f.n || f.name, id:f.s ?? f.id };
  return p.role === 'dog' ? dogSVG(p, opts) : portraitSVG(folkRecipe(p), opts);
}
// Just the face, for small round places (the DM's hire list, the trade window)
export const folkBadgeSVG = (f = {}) => folkFaceSVG(f, { w:56, h:56, plate:false }).replace('viewBox="0 0 400 500"', `viewBox="${(f.r || f.role) === 'dog' ? '80 100 240 240' : '90 92 220 220'}" preserveAspectRatio="xMidYMid slice"`);
