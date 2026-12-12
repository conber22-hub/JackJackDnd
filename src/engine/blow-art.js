/* THE BLOW, PAINTED — a small medallion on every attack card: what struck (a sword, an axe, a hammer, a dagger, a
   spear, an arrow, jaws, claws, a fist, or a spell's bolt in its element), coloured by the damage it does, and how it
   went: a hit leaves a red arc and drops, a critical bursts gold behind it, a miss sweeps through empty air, a block
   rings off a shield in sparks, and a natural 1 sees the weapon slip and fall. Pure: no DOM, no Three.js. */
const f = n => Math.round(n * 10) / 10;
export const BLOW_KINDS = ['sword', 'axe', 'hammer', 'dagger', 'spear', 'arrow', 'bite', 'claw', 'fist', 'bolt'];
export const BLOW_OUTCOMES = ['hit', 'crit', 'miss', 'block', 'fumble'];
const TYPE = { slashing:'#dcdce4', piercing:'#c8ccd4', bludgeoning:'#b8a888', fire:'#ff7a20', cold:'#80d0ff', lightning:'#f0f060',
  thunder:'#a8a8ff', acid:'#a0e040', poison:'#60c040', necrotic:'#9a5ac8', radiant:'#ffe080', psychic:'#e060c0', force:'#80a0ff' };
const WORDS = [
  ['bolt', /\b(ray|bolt|blast|orb|eldritch|fire ?bolt|spark|beam|lance of)\b/i],
  ['arrow', /bow|crossbow|arrow|sling|dart|shot|quill|spine/i],
  ['bite', /bite|jaw|fang|maw|gore|beak/i],
  ['claw', /claw|talon|rake|nail|scratch/i],
  ['fist', /fist|slam|punch|unarmed|tentacle|grab|kick|knuckle|hand/i],
  ['axe', /axe|hatchet|cleaver/i],
  ['hammer', /hammer|mace|club|maul|flail|morningstar|staff|cudgel|sap/i],
  ['dagger', /dagger|knife|sickle|shiv|stiletto|kris/i],
  ['spear', /spear|pike|javelin|trident|glaive|halberd|lance|pitchfork|harpoon/i],
  ['sword', /sword|blade|scimitar|rapier|sabre|saber|katana|falchion/i],
];
/* name: the attack's or weapon's name; t: its damage type; spell: a spell that strikes. → one of BLOW_KINDS */
export function blowKind(name = '', t = '', spell = false){
  if (spell) return 'bolt';
  for (const [k, re] of WORDS) if (re.test(name)) return k;
  return { slashing:'sword', piercing:'spear', bludgeoning:'hammer' }[t] || (TYPE[t] ? 'bolt' : 'sword');
}

// The things that strike, drawn pointing up from (0,0) at the grip; about 150 long.
const STEEL = '#c8ccd4', WOOD = '#6a4a2a', DARK = '#2a2420';
function weapon(k, c){
  switch (k){
    case 'sword': return `<path d="M-7 -30 L-6 -150 L0 -170 L6 -150 L7 -30 Z" fill="${STEEL}" stroke="#000" stroke-width="2"/><path d="M0 -36 L0 -160" stroke="#fff" stroke-width="2" opacity=".5"/>
      <rect x="-26" y="-34" width="52" height="9" rx="3" fill="#b08a40" stroke="#000" stroke-width="2"/><rect x="-5" y="-25" width="10" height="34" fill="${DARK}"/><circle cy="14" r="8" fill="#b08a40" stroke="#000" stroke-width="2"/>`;
    case 'axe': return `<rect x="-5" y="-150" width="10" height="170" rx="4" fill="${WOOD}" stroke="#000" stroke-width="2"/>
      <path d="M4 -146 C40 -160 58 -132 52 -96 C46 -104 30 -110 4 -106 Z" fill="${STEEL}" stroke="#000" stroke-width="2"/><path d="M48 -140 C56 -124 56 -110 50 -100" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`;
    case 'hammer': return `<rect x="-5" y="-130" width="10" height="150" rx="4" fill="${WOOD}" stroke="#000" stroke-width="2"/>
      <rect x="-30" y="-164" width="60" height="36" rx="5" fill="#8a8a90" stroke="#000" stroke-width="2"/><path d="M-26 -158 L26 -158" stroke="#fff" stroke-width="2" opacity=".4"/>`;
    case 'dagger': return `<path d="M-6 -20 L-5 -100 L0 -116 L5 -100 L6 -20 Z" fill="${STEEL}" stroke="#000" stroke-width="2"/><rect x="-16" y="-24" width="32" height="7" rx="3" fill="#8a6a3a" stroke="#000" stroke-width="2"/><rect x="-4" y="-17" width="8" height="26" fill="${DARK}"/>`;
    case 'spear': return `<rect x="-4" y="-130" width="8" height="160" rx="3" fill="${WOOD}" stroke="#000" stroke-width="2"/><path d="M0 -176 C10 -160 12 -144 0 -128 C-12 -144 -10 -160 0 -176 Z" fill="${STEEL}" stroke="#000" stroke-width="2"/>`;
    case 'arrow': return `<rect x="-2.5" y="-140" width="5" height="160" fill="#8a6a40"/><path d="M0 -168 L10 -138 L-10 -138 Z" fill="${STEEL}" stroke="#000" stroke-width="2"/>
      <path d="M-2 10 L-14 28 L-14 4 L-2 -14 Z M2 10 L14 28 L14 4 L2 -14 Z" fill="#c84030" stroke="#000" stroke-width="1.5"/>`;
    case 'bite': return `<g transform="translate(0 -84)"><path d="M-62 -10 Q0 -70 62 -10 L50 -6 Q0 -50 -50 -6 Z" fill="${DARK}" stroke="#000" stroke-width="2"/><path d="M-62 14 Q0 72 62 14 L50 10 Q0 52 -50 10 Z" fill="${DARK}" stroke="#000" stroke-width="2"/>
      ${[-40, -22, -6, 10, 26, 42].map((x, i) => `<path d="M${x - 6} ${-34 + Math.abs(x) * .3} L${x} ${-12 + Math.abs(x) * .25} L${x + 6} ${-34 + Math.abs(x) * .3} Z" fill="#f2ece0"/><path d="M${x - 4} ${34 - Math.abs(x) * .3} L${x + 2} ${12 - Math.abs(x) * .25} L${x + 8} ${34 - Math.abs(x) * .3} Z" fill="#f2ece0"/>`).join('')}</g>`;
    case 'claw': return [-34, 0, 34].map(x => `<path d="M${x - 10} 10 C${x - 14} -60 ${x + 6} -120 ${x + 26} -150 C${x + 14} -110 ${x + 4} -60 ${x + 8} 10 Z" fill="#e8e0d0" stroke="#000" stroke-width="2"/>`).join('');
    case 'fist': return `<g transform="translate(0 -90)"><rect x="-40" y="-34" width="80" height="62" rx="20" fill="#c89a7a" stroke="#000" stroke-width="2.5"/>${[-26, -9, 9, 26].map(x => `<path d="M${x} -34 L${x} -8" stroke="#000" stroke-width="2" opacity=".55"/><ellipse cx="${x}" cy="-30" rx="8" ry="5" fill="#e0b898"/>`).join('')}
      <path d="M-40 6 Q-56 4 -54 -14 Q-50 -26 -36 -18" fill="#c89a7a" stroke="#000" stroke-width="2.5"/><rect x="-30" y="28" width="60" height="44" fill="${DARK}"/></g>`;
    case 'bolt': default: return `<g transform="translate(0 -96)"><circle r="40" fill="${c}" opacity=".35"/><circle r="26" fill="${c}" opacity=".7"/><circle r="13" fill="#fff" opacity=".9"/>
      <path d="M0 40 L-10 120 L0 150 L10 120 Z" fill="${c}" opacity=".5"/></g>`;
  }
}
// what the element adds around a bolt: flames, frost, a crackle, a skull of shadow, a sun
function elementMark(t, c){
  if (t === 'fire') return [0, 1, 2, 3, 4].map(i => { const a = -1.9 + i * .45; return `<path d="M${f(Math.cos(a) * 44)} ${f(-96 + Math.sin(a) * 44)} q6 -22 0 -34 q14 14 8 34 Z" fill="#ffb040" opacity=".85"/>`; }).join('');
  if (t === 'cold') return [0, 60, 120].map(a => `<path d="M0 -150 L0 -42" transform="rotate(${a} 0 -96)" stroke="#e0f4ff" stroke-width="4"/>`).join('');
  if (t === 'lightning' || t === 'thunder') return `<path d="M-30 -150 L-6 -110 L-20 -104 L12 -48 L0 -100 L14 -104 Z" fill="#fff8a0" stroke="#000" stroke-width="1.5"/>`;
  if (t === 'necrotic') return `<g transform="translate(0 -98)"><path d="M-14 -8 Q0 -26 14 -8 Q16 6 8 10 L-8 10 Q-16 6 -14 -8 Z" fill="#1a0e20"/><circle cx="-5" cy="-6" r="3.5" fill="${c}"/><circle cx="5" cy="-6" r="3.5" fill="${c}"/></g>`;
  if (t === 'radiant') return [...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<path d="M${f(Math.cos(a) * 30)} ${f(-96 + Math.sin(a) * 30)} L${f(Math.cos(a) * 56)} ${f(-96 + Math.sin(a) * 56)}" stroke="#fff4c0" stroke-width="4" stroke-linecap="round"/>`; }).join('');
  if (t === 'acid' || t === 'poison') return [[-30, -60], [24, -54], [-8, -40]].map(([x, y]) => `<path d="M${x} ${y} q6 10 0 16 q-6 -6 0 -16 Z" fill="${c}"/>`).join('');
  return '';
}

/* b: { w: what struck (BLOW_KINDS), t: damage type, o: outcome (BLOW_OUTCOMES), s: a seed }. → SVG */
export function blowSVG(b = {}, { w = 120 } = {}){
  const k = BLOW_KINDS.includes(b.w) ? b.w : 'sword', o = BLOW_OUTCOMES.includes(b.o) ? b.o : 'hit', t = TYPE[b.t] ? b.t : '';
  const c = TYPE[t] || '#dcdce4', id = `bl${k}${o}${t}`.replace(/\W/g, ''), miss = o === 'miss';
  const ang = o === 'fumble' ? 150 : k === 'arrow' || k === 'spear' || k === 'bolt' ? 45 : -38;
  let back = '', front = '';
  if (o === 'crit'){
    back = `<circle r="92" fill="url(#${id}gold)"/>` + [...Array(16)].map((_, i) => { const a = i * Math.PI / 8; return `<path d="M${f(Math.cos(a) * 30)} ${f(Math.sin(a) * 30)} L${f(Math.cos(a + .1) * 96)} ${f(Math.sin(a + .1) * 96)} L${f(Math.cos(a - .1) * 96)} ${f(Math.sin(a - .1) * 96)} Z" fill="#ffd860" opacity="${i % 2 ? .35 : .6}"/>`; }).join('');
    front = `<path d="M-64 38 Q0 -12 64 -40" stroke="#c0101a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-64 38 Q0 -12 64 -40" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`
      + [[-30, 40], [-8, 52], [16, 34], [40, 22]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${4 + i % 2}" ry="${6 + i % 3}" fill="#a0101a"/>`).join('');
  } else if (o === 'hit'){
    back = `<circle r="70" fill="${c}" opacity=".12"/>`;
    front = `<path d="M-58 30 Q0 -6 58 -30" stroke="#a0101a" stroke-width="7" fill="none" stroke-linecap="round"/>` + [[-20, 38], [6, 46], [28, 30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="6" fill="#8a0e16"/>`).join('');
  } else if (miss){
    back = [0, 1, 2].map(i => `<path d="M${-80 + i * 10} ${-20 - i * 22} Q0 ${-70 - i * 16} ${80 - i * 8} ${-10 - i * 20}" stroke="#a8a8b0" stroke-width="${3 - i * .6}" fill="none" opacity="${.5 - i * .12}"/>`).join('');
  } else if (o === 'block'){
    front = `<g transform="translate(34 18)"><path d="M0 -50 L44 -36 C44 10 30 36 0 54 C-30 36 -44 10 -44 -36 Z" fill="#6a4a2a" stroke="#c8a060" stroke-width="5"/><path d="M0 -40 L0 44 M-34 -2 L34 -2" stroke="#c8a060" stroke-width="4"/></g>`
      + [...Array(9)].map((_, i) => { const a = -2.6 + i * .32; return `<path d="M${f(-4 + Math.cos(a) * 10)} ${f(-12 + Math.sin(a) * 10)} L${f(-4 + Math.cos(a) * 34)} ${f(-12 + Math.sin(a) * 34)}" stroke="#ffe080" stroke-width="3" stroke-linecap="round"/>`; }).join('');
  } else if (o === 'fumble'){
    back = `<path d="M-50 70 L60 70" stroke="#5a4a3a" stroke-width="3" opacity=".6"/>`;
    front = [[-30, -40], [-12, -60], [8, -48]].map(([x, y]) => `<path d="M${x} ${y} l6 -10" stroke="#c8c8d0" stroke-width="3" stroke-linecap="round" opacity=".7"/>`).join('');
  }
  // (the weapon is drawn grip-down, about 170 long: centred on the medallion, then turned)
  const at = o === 'fumble' ? 'translate(6 42) ' : miss ? 'translate(-22 6) ' : '', sc = k === 'bite' || k === 'fist' || k === 'claw' ? .9 : .78;
  const weap = `<g transform="${at}rotate(${ang}) scale(${o === 'fumble' ? sc * .85 : sc}) translate(0 84)" opacity="${miss ? .6 : 1}">${weapon(k, c)}${k === 'bolt' ? elementMark(t, c) : ''}</g>`;
  const glow = t && k !== 'bolt' && !['slashing', 'piercing', 'bludgeoning'].includes(t) ? `<g transform="${at}rotate(${ang}) scale(${sc}) translate(0 84)" opacity=".55"><path d="M0 -40 L0 -160" stroke="${c}" stroke-width="16" stroke-linecap="round" filter="url(#${id}blur)"/></g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -110 220 220" width="${w}" height="${w}" role="img" aria-label="${k}, ${o}">
  <defs><radialGradient id="${id}bg"><stop offset="0" stop-color="#2a2026"/><stop offset="1" stop-color="#08060a"/></radialGradient>
    <radialGradient id="${id}gold"><stop offset="0" stop-color="#fff0a0" stop-opacity=".9"/><stop offset=".6" stop-color="#e0a020" stop-opacity=".35"/><stop offset="1" stop-color="#e0a020" stop-opacity="0"/></radialGradient>
    <filter id="${id}blur"><feGaussianBlur stdDeviation="6"/></filter><clipPath id="${id}c"><circle r="100"/></clipPath></defs>
  <circle r="104" fill="url(#${id}bg)" stroke="${o === 'crit' ? '#e0b040' : o === 'miss' || o === 'fumble' ? '#5a5050' : '#8a1a20'}" stroke-width="6"/>
  <g clip-path="url(#${id}c)">${back}${glow}${weap}${front}</g>
  <circle r="104" fill="none" stroke="#c8a060" stroke-width="1.5" opacity=".6"/>
</svg>`;
}
