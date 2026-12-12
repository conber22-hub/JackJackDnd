/* RELICS OF ARC II — the six arms against the Undertow (data/campaign.js CAMPAIGN.arms), painted in code.
   relicSVG(id): one relic, lit (held) or a dark shape with a question in it (still out in the valley).
   relicCardSVG(id): the relic on a velvet cloth under candlelight, for the card when the party wins it.
   armsShelfSVG(arms, held): all six in their alcoves on a shelf, for the DM's Story tab and the TV.
   Pure: strings only. Each relic is drawn in a 200 by 200 box, resting on y 170. */
const f = n => Math.round(n * 10) / 10;
const esc = x => String(x ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

// glow colour of each relic, for its halo and its alcove's light
// what each is called on the shelf, short enough to fit under its alcove
export const RELIC_LABEL = { salt:'The salt', pool:'Pool water', map:'Drain map', anatomy:'The anatomy', flame:'The flame', heart:'Green heart' };
export const RELIC_GLOW = { salt:'#f0ece0', pool:'#9ad8ff', map:'#e8c878', anatomy:'#e06a5a', flame:'#ffd070', heart:'#7ae08a' };

const R = {
  // 🧂 a burlap sack of the Count's salt, open, white crystals heaped and spilling
  salt: P => `<path d="M58 170 Q50 120 64 96 Q70 86 66 76 L134 76 Q130 86 136 96 Q150 120 142 170 Z" fill="url(#${P}burlap)" stroke="#5a4426" stroke-width="2"/>
    <path d="M64 96 Q100 104 136 96" fill="none" stroke="#4a3820" stroke-width="3"/>
    <path d="M62 92 Q100 100 138 92" fill="none" stroke="#a88a58" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M66 80 Q84 52 100 50 Q118 52 134 80 Q100 88 66 80 Z" fill="#f4f1ea"/><path d="M76 76 Q90 58 102 56 Q92 66 88 78 Z" fill="#fff" opacity=".9"/>
    <path d="M100 50 Q118 54 134 80" fill="none" stroke="#c8c4bc" stroke-width="2"/>
    ${[[150,168],[158,165],[146,163],[164,169],[154,170],[140,169],[170,166]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="${3 + i % 2}" height="${3 + i % 2}" transform="rotate(${i * 23} ${x} ${y})" fill="#f4f1ea"/>`).join('')}
    <path d="M70 110 L82 112 M72 130 L84 128 M116 118 L128 120 M110 146 L126 144" stroke="#6a5030" stroke-width="1.5"/>
    <circle cx="100" cy="128" r="11" fill="#7a1a1a" stroke="#4a0a0a" stroke-width="2"/><text x="100" y="133" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="bold" fill="#d8a080">S</text>`,
  // 💧 a flask of water from the pool of Krezk, glowing pale blue, silver neck and chain
  pool: P => `<path d="M88 40 L112 40 L112 64 Q146 84 146 124 Q146 170 100 170 Q54 170 54 124 Q54 84 88 64 Z" fill="url(#${P}glass)" stroke="#c8dce8" stroke-width="2.5"/>
    <path d="M58 122 Q78 112 100 120 Q122 128 142 118 Q144 168 100 166 Q56 168 58 122 Z" fill="url(#${P}water)"/>
    <path d="M62 120 Q82 112 100 119 Q120 126 140 117" fill="none" stroke="#e8f8ff" stroke-width="2" opacity=".9"/>
    <path d="M70 90 Q64 110 68 140" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>
    <rect x="84" y="28" width="32" height="14" rx="3" fill="#a8b0b8" stroke="#6a7480" stroke-width="2"/><rect x="90" y="16" width="20" height="14" rx="3" fill="#8a6a44"/>
    <path d="M116 36 Q150 40 156 70 Q160 96 150 110" fill="none" stroke="#c0c8d0" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M100 136 l0 -10 m-5 5 l10 0" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>
    ${[[84,148],[116,140],[96,156]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".7"/>`).join('')}`,
  // 🗺 the hag of Berez's map of the drains: blue channels running to a whirl marked in red
  map: P => `<path d="M26 66 L164 56 L176 152 L36 164 Z" fill="url(#${P}parch)" stroke="#6a4e2a" stroke-width="2"/>
    <path d="M164 56 Q182 60 176 76 L170 70 Z" fill="#c8a868"/><ellipse cx="34" cy="115" rx="10" ry="52" fill="#b89858" stroke="#6a4e2a" stroke-width="2"/>
    <g fill="none" stroke="#3a5a7a" stroke-width="2.5" stroke-linecap="round"><path d="M48 80 Q70 92 90 88 Q108 84 120 104"/><path d="M60 146 Q80 130 100 128 Q112 126 120 112"/><path d="M160 70 Q148 92 128 104"/><path d="M164 140 Q146 128 130 114"/></g>
    <g fill="none" stroke="#3a5a7a" stroke-width="1.5"><path d="M124 108 m-14 0 a14 14 0 1 1 14 14 a9 9 0 1 1 -9 -9 a4 4 0 1 1 4 4"/></g>
    <path d="M114 100 l14 14 m0 -14 l-14 14" stroke="#a81a1a" stroke-width="4" stroke-linecap="round"/>
    <g stroke="#6a4e2a" stroke-width="1" opacity=".6"><path d="M56 112 l10 -3 M64 122 l8 -2 M140 136 l10 2 M144 80 l8 2"/></g>
    <text x="70" y="158" font-family="Georgia,serif" font-style="italic" font-size="10" fill="#5a3e1a">where it turns</text>`,
  // 📖 the last hunter's anatomy of the Seep: an open folio, a ribbed shape drawn on it, its mind ringed in red
  anatomy: P => `<path d="M100 72 Q70 60 26 66 L22 160 Q64 152 100 166 Z" fill="url(#${P}parch)" stroke="#5a3a1e" stroke-width="2"/>
    <path d="M100 72 Q130 60 174 66 L178 160 Q136 152 100 166 Z" fill="url(#${P}parch2)" stroke="#5a3a1e" stroke-width="2"/>
    <path d="M18 162 Q60 156 100 172 Q140 156 182 162 L182 168 Q140 162 100 178 Q60 162 18 168 Z" fill="#4a2a14"/>
    <path d="M100 72 L100 166" stroke="#5a3a1e" stroke-width="2"/>
    <g fill="none" stroke="#4a3018" stroke-width="1.6"><path d="M40 130 Q48 96 62 92 Q78 90 84 112 Q88 132 76 144 Q58 150 40 130 Z"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${50 + i * 8} ${100 + i} Q${54 + i * 8} ${122} ${50 + i * 8} ${142 - i}"/>`).join('')}</g>
    <circle cx="70" cy="104" r="9" fill="none" stroke="#b81a1a" stroke-width="3"/><path d="M79 100 L92 86" stroke="#b81a1a" stroke-width="2"/>
    <g stroke="#6a4a2a" stroke-width="1.4" opacity=".75">${[86, 96, 106, 116, 126, 136, 146].map(y => `<path d="M112 ${y} L${160 - (y % 20)} ${y - 1}"/>`).join('')}</g>
    <path d="M140 66 L146 120 L150 112 L154 120 L150 64 Z" fill="#7a1a1a"/>`,
  // 🏮 the flame of Argynvostholt: an iron lantern lit from the beacon, a fire that burns wet
  flame: P => `<circle cx="100" cy="108" r="58" fill="url(#${P}halo)"/>
    <path d="M86 26 Q100 12 114 26" fill="none" stroke="#2a2420" stroke-width="5"/>
    <path d="M74 44 L126 44 L118 30 L82 30 Z" fill="#3a322c" stroke="#1a1612" stroke-width="2"/>
    <rect x="74" y="44" width="52" height="96" fill="url(#${P}lglass)" stroke="#2a2420" stroke-width="4"/>
    <path d="M100 132 Q78 116 92 92 Q96 104 102 100 Q96 80 108 64 Q110 84 120 96 Q126 120 100 132 Z" fill="#ffb040"/>
    <path d="M100 130 Q88 118 96 104 Q100 112 104 108 Q102 96 108 88 Q114 106 112 118 Q110 128 100 130 Z" fill="#fff0b8"/>
    <path d="M100 128 Q94 120 98 112 Q102 118 104 114 Q106 122 100 128 Z" fill="#6ac0ff"/>
    <path d="M100 44 L100 140 M74 92 L126 92" stroke="#2a2420" stroke-width="3" opacity=".6"/>
    <path d="M68 140 L132 140 L138 156 L62 156 Z" fill="#3a322c" stroke="#1a1612" stroke-width="2"/><rect x="58" y="156" width="84" height="12" rx="2" fill="#2a2420"/>
    <path d="M74 140 Q82 150 80 160" fill="none" stroke="#8ac8f0" stroke-width="2" opacity=".6"/>`,
  // 💚 the green heart of Yester Hill: a living seed, veined and beating green, roots and a first leaf
  heart: P => `<circle cx="100" cy="110" r="56" fill="url(#${P}ghalo)"/>
    <g fill="none" stroke="#5a3a1e" stroke-width="3" stroke-linecap="round"><path d="M92 150 Q80 162 64 166"/><path d="M100 152 Q100 162 96 170"/><path d="M108 150 Q122 160 140 164"/><path d="M80 160 Q72 166 70 172"/></g>
    <path d="M100 152 Q58 130 62 96 Q66 72 86 74 Q96 76 100 88 Q104 76 114 74 Q134 72 138 96 Q142 130 100 152 Z" fill="url(#${P}heart)" stroke="#1e5a2a" stroke-width="2.5"/>
    <g fill="none" stroke="#b8f0a8" stroke-width="1.5" opacity=".8"><path d="M100 90 L100 142"/><path d="M100 104 Q86 100 76 92"/><path d="M100 116 Q116 110 126 100"/><path d="M100 128 Q86 124 80 116"/></g>
    <path d="M80 86 Q74 96 78 108" fill="none" stroke="#e8ffe0" stroke-width="4" stroke-linecap="round" opacity=".5"/>
    <path d="M100 76 Q98 60 108 46 Q128 44 130 30 Q132 50 114 58 Q104 62 102 76" fill="#4aa85a" stroke="#1e5a2a" stroke-width="2"/>`,
};
export const RELIC_KINDS = Object.keys(R);

let n = 0;
const defs = P => `<defs>
  <linearGradient id="${P}burlap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b89a68"/><stop offset="1" stop-color="#7a5e36"/></linearGradient>
  <linearGradient id="${P}glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8eef8" stop-opacity=".45"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".15"/><stop offset="1" stop-color="#a8c8d8" stop-opacity=".4"/></linearGradient>
  <linearGradient id="${P}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bde8ff"/><stop offset="1" stop-color="#3a8ad0"/></linearGradient>
  <linearGradient id="${P}parch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecd8a8"/><stop offset="1" stop-color="#c8a868"/></linearGradient>
  <linearGradient id="${P}parch2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd8a8"/><stop offset="1" stop-color="#d0b070"/></linearGradient>
  <radialGradient id="${P}halo"><stop offset="0" stop-color="#ffd070" stop-opacity=".55"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient>
  <radialGradient id="${P}ghalo"><stop offset="0" stop-color="#7ae08a" stop-opacity=".5"/><stop offset="1" stop-color="#7ae08a" stop-opacity="0"/></radialGradient>
  <linearGradient id="${P}lglass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe8a8" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a30" stop-opacity=".4"/></linearGradient>
  <radialGradient id="${P}heart" cx=".4" cy=".35"><stop offset="0" stop-color="#9af0a0"/><stop offset=".6" stop-color="#3aa04a"/><stop offset="1" stop-color="#1a5a24"/></radialGradient>
  <radialGradient id="${P}cand" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#5a2a1e"/><stop offset=".6" stop-color="#2a1210"/><stop offset="1" stop-color="#0c0606"/></radialGradient>
</defs>`;

// One relic: lit, or (not yet won) a dark shape with a question mark on it
function relicBody(id, P, lit){
  const draw = R[id];
  if (!draw) return `<circle cx="100" cy="110" r="44" fill="#2a2420" stroke="#8a7050" stroke-width="3"/><text x="100" y="126" text-anchor="middle" font-family="Georgia,serif" font-size="44" fill="#c8a868">?</text>`;
  if (lit) return draw(P);
  return `<g opacity=".9" style="filter:none"><g fill="#16110d" stroke="#3a3026" stroke-width="2">${draw(P).replace(/fill="[^"]*"/g, 'fill="#16110d"').replace(/stroke="(?!#3a3026)[^"]*"/g, 'stroke="#3a3026"')}</g></g>
    <text x="100" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="#6a5a44" opacity=".9">?</text>`;
}
export function relicSVG(id, { w = 120, lit = true } = {}){
  const P = `rl${n++}_`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${w}" height="${w}" role="img" aria-label="${esc(id)}">${defs(P)}${relicBody(id, P, lit)}</svg>`;
}

// The card's picture: the relic on dark velvet, candle at each side, its glow behind it
export function relicCardSVG(id, { w = 640, name = '' } = {}){
  const P = `rc${n++}_`, h = Math.round(w / 2), g = RELIC_GLOW[id] || '#e8c878';
  const candle = x => `<rect x="${x - 7}" y="196" width="14" height="70" fill="#e8dcc0"/><path d="M${x - 7} 200 q4 8 0 16" stroke="#c8bca0" fill="none" stroke-width="2"/>
    <ellipse cx="${x}" cy="186" rx="5" ry="11" fill="#ffd070"/><ellipse cx="${x}" cy="189" rx="2.5" ry="6" fill="#fff8d8"/><circle cx="${x}" cy="186" r="40" fill="url(#${P}cg)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320" width="${w}" height="${h}" role="img" aria-label="${esc(name || id)}">${defs(P)}
  <defs><radialGradient id="${P}rg"><stop offset="0" stop-color="${g}" stop-opacity=".5"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${P}cg"><stop offset="0" stop-color="#ffd070" stop-opacity=".35"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient>
  <linearGradient id="${P}vel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1418"/><stop offset="1" stop-color="#1e080a"/></linearGradient></defs>
  <rect width="640" height="320" fill="url(#${P}cand)"/>
  <path d="M0 250 Q160 228 320 236 Q480 244 640 228 L640 320 L0 320 Z" fill="url(#${P}vel)"/>
  <path d="M60 268 Q200 252 320 258 Q460 266 600 254" fill="none" stroke="#6a2026" stroke-width="2" opacity=".6"/>
  ${candle(110)}${candle(530)}
  <circle cx="320" cy="150" r="130" fill="url(#${P}rg)"/>
  <ellipse cx="320" cy="252" rx="92" ry="10" fill="#000" opacity=".45"/>
  <g transform="translate(200 44) scale(1.2)">${relicBody(id, P, true)}</g>
  <rect x="4" y="4" width="632" height="312" fill="none" stroke="#b8904a" stroke-width="2" opacity=".7"/></svg>`;
}

// All the arms on one shelf: each in its own alcove, lit and labelled if held, dark if still out there
export function armsShelfSVG(arms = [], held = {}, { w = 720 } = {}){
  const P = `sh${n++}_`, k = Math.max(1, arms.length), cw = 120, W = cw * k, H = 190;
  const cells = arms.map((a, i) => {
    const x = i * cw, on = !!held[a.id], g = RELIC_GLOW[a.id] || '#e8c878';
    const short = RELIC_LABEL[a.id] || String(a.name).split(/ of | from /)[0];
    return `<g transform="translate(${x} 0)">
      <path d="M10 160 L10 46 Q60 4 110 46 L110 160 Z" fill="${on ? '#2a1e16' : '#120d0a'}" stroke="#5a4630" stroke-width="2"/>
      ${on ? `<circle cx="60" cy="110" r="48" fill="url(#${P}g${i})"/><defs><radialGradient id="${P}g${i}"><stop offset="0" stop-color="${g}" stop-opacity=".45"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient></defs>` : ''}
      <g transform="translate(16 46) scale(.44)">${relicBody(a.id, P, on)}</g>
      <text x="60" y="180" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="${on ? '#e8d6a8' : '#6a5a44'}">${esc(short.length > 16 ? short.slice(0, 15) + '…' : short)}</text>
    </g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}" role="img" aria-label="The arms against the Undertow">${defs(P)}
    <rect width="${W}" height="${H}" fill="#0c0806"/>${cells}
    <rect x="0" y="160" width="${W}" height="8" fill="#4a3424"/><rect x="0" y="168" width="${W}" height="2" fill="#1a120c"/></svg>`;
}
