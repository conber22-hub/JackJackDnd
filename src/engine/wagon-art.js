/* THE WAGON, PAINTED — a wagon the party built, side on, on the valley road: its frame (a handcart, a cart, a wagon,
   a covered wagon, a painted vardo with a chimney), its wheels (wood or iron-rimmed), its team (a pony, a draft horse,
   a yoke of oxen, or none), a canvas cover, planking or iron bands, and its fittings where you'd see them: a lockbox,
   lanterns on hooks, a spare wheel, bunks, a smithy box, salt barrels, glowing ward-runes. A hidden compartment is
   drawn only for the DM. Damage shows as cracks and broken boards. When trouble comes on the road it is painted
   over the scene: the Mists, the Bloom, an ambush, a thief in the night, a breakdown, a search by his men, a storm.
   wagonSVG(parts, { dmg, event, secret, seed }, { w }). Pure: strings only. 640 by 300. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 13; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const WAGON_FRAMES = ['handcart', 'cart', 'wagon', 'covered-wagon', 'vardo'];
export const WAGON_EVENTS = ['bloom', 'mists', 'ambush', 'theft', 'breakdown', 'search', 'storm'];
const FIT = ['lockbox', 'lantern-hooks', 'spare-wheel', 'bunks', 'smithy-box', 'salt-barrels', 'hidden-compartment', 'ward-runes'];
const GROUND = 252;

// the frame's size: bed length, bed height above the ground, wheel radius, wheels at
const SHAPE = {
  handcart:{ len:120, top:196, h:30, r:26, wheels:[0] },
  cart:{ len:170, top:186, h:36, r:32, wheels:[0] },
  wagon:{ len:250, top:184, h:38, r:30, wheels:[-80, 80] },
  'covered-wagon':{ len:250, top:184, h:38, r:30, wheels:[-80, 80] },
  vardo:{ len:220, top:186, h:30, r:30, wheels:[-70, 70] },
};

function wheel(x, y, r, iron, rot = 0){
  const rim = iron ? '#4a4a52' : '#5a3e22', spoke = iron ? '#3a3a40' : '#6a4a2a';
  let s = `<g transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${rim}" stroke-width="${iron ? 7 : 6}"/>`;
  if (iron) s += `<circle cx="${x}" cy="${y}" r="${r + 2}" fill="none" stroke="#7a7a84" stroke-width="2"/>` + Array.from({ length:10 }, (_, i) => { const a = i * Math.PI / 5; return `<circle cx="${f(x + Math.cos(a) * (r + 1))}" cy="${f(y + Math.sin(a) * (r + 1))}" r="1.6" fill="#9a9aa4"/>`; }).join('');
  for (let i = 0; i < 6; i++){ const a = i * Math.PI / 6; s += `<path d="M${f(x - Math.cos(a) * r)} ${f(y - Math.sin(a) * r)} L${f(x + Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}" stroke="${spoke}" stroke-width="3"/>`; }
  return s + `<circle cx="${x}" cy="${y}" r="${f(r * .2)}" fill="${iron ? '#5a5a62' : '#4a3220'}" stroke="#1a120a" stroke-width="1.5"/></g>`;
}

// a horse, side on, facing right: big or small
function horse(x, s, col){
  const S = v => f(v * s), y = GROUND;
  const leg = (dx, lift = 0) => `<path d="M${f(x + S(dx))} ${f(y - S(48))} L${f(x + S(dx + lift))} ${f(y - S(4))}" stroke="${col}" stroke-width="${S(8)}" stroke-linecap="round"/><rect x="${f(x + S(dx + lift) - S(5))}" y="${f(y - S(6))}" width="${S(10)}" height="${S(6)}" fill="#1a120a"/>`;
  return `<ellipse cx="${x}" cy="${y + 1}" rx="${S(50)}" ry="${S(5)}" fill="#000" opacity=".3"/>
  ${leg(-30)}${leg(-18, 4)}${leg(22)}${leg(32, -4)}
  <ellipse cx="${x}" cy="${f(y - S(60))}" rx="${S(44)}" ry="${S(20)}" fill="${col}" stroke="#140c08" stroke-width="1.5"/>
  <path d="M${f(x + S(28))} ${f(y - S(70))} L${f(x + S(48))} ${f(y - S(108))} L${f(x + S(60))} ${f(y - S(104))} L${f(x + S(44))} ${f(y - S(62))} Z" fill="${col}" stroke="#140c08" stroke-width="1.5"/>
  <path d="M${f(x + S(44))} ${f(y - S(112))} Q${f(x + S(74))} ${f(y - S(112))} ${f(x + S(80))} ${f(y - S(96))} Q${f(x + S(72))} ${f(y - S(90))} ${f(x + S(56))} ${f(y - S(96))} Z" fill="${col}" stroke="#140c08" stroke-width="1.5"/>
  <path d="M${f(x + S(46))} ${f(y - S(112))} l${S(2)} ${S(-10)} l${S(5)} ${S(9)}" fill="${col}" stroke="#140c08" stroke-width="1.2"/><circle cx="${f(x + S(62))}" cy="${f(y - S(104))}" r="${S(1.8)}" fill="#0a0604"/>
  <path d="M${f(x + S(30))} ${f(y - S(76))} Q${f(x + S(36))} ${f(y - S(98))} ${f(x + S(46))} ${f(y - S(112))}" stroke="#1a120a" stroke-width="${S(5)}" fill="none"/>
  <path d="M${f(x - S(42))} ${f(y - S(66))} q${S(-14)} ${S(10)} ${S(-10)} ${S(36)}" stroke="#1a120a" stroke-width="${S(6)}" fill="none" stroke-linecap="round"/>
  <path d="M${f(x + S(10))} ${f(y - S(78))} q${S(14)} ${S(10)} ${S(30)} ${S(4)}" stroke="#6a1a1a" stroke-width="${S(4)}" fill="none"/>`;
}
function ox(x, col){
  const y = GROUND, leg = dx => `<path d="M${x + dx} ${y - 40} V${y - 4}" stroke="${col}" stroke-width="10" stroke-linecap="round"/><rect x="${x + dx - 5}" y="${y - 6}" width="10" height="6" fill="#1a120a"/>`;
  return `<ellipse cx="${x}" cy="${y + 1}" rx="52" ry="5" fill="#000" opacity=".3"/>${leg(-32)}${leg(-20)}${leg(22)}${leg(34)}
  <path d="M${x - 46} ${y - 48} Q${x - 46} ${y - 84} ${x - 6} ${y - 82} L${x + 30} ${y - 84} Q${x + 48} ${y - 76} ${x + 46} ${y - 44} Q${x} ${y - 30} ${x - 46} ${y - 48} Z" fill="${col}" stroke="#140c08" stroke-width="1.5"/>
  <path d="M${x + 40} ${y - 82} Q${x + 64} ${y - 84} ${x + 70} ${y - 64} Q${x + 66} ${y - 52} ${x + 52} ${y - 56} Z" fill="${col}" stroke="#140c08" stroke-width="1.5"/>
  <path d="M${x + 52} ${y - 82} q-6 -14 -18 -12 M${x + 58} ${y - 82} q8 -14 20 -10" stroke="#e8dcc0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${x + 60}" cy="${y - 72}" r="2" fill="#0a0604"/>
  <path d="M${x - 46} ${y - 60} q-12 8 -8 30" stroke="#1a120a" stroke-width="4" fill="none"/>`;
}

function body(p, sh, cx, dmg, secret, r){
  const l = cx - sh.len / 2, t = sh.top, h = sh.h, R = sh.len + l;
  let s = '';
  const armour = p.armour || 'no-armour', wood = p.frame === 'vardo' ? '#6a2a1e' : '#6a4a2a';
  if (p.frame === 'vardo'){
    s += `<rect x="${l + 10}" y="${t - 96}" width="${sh.len - 20}" height="96" fill="#4a6a3a" stroke="#1a120a" stroke-width="2"/>
    <path d="M${l} ${t - 96} Q${cx} ${t - 150} ${R} ${t - 96} Z" fill="#6a1a1a" stroke="#1a120a" stroke-width="2"/>
    <path d="M${l + 10} ${t - 90} H${R - 10} M${l + 10} ${t - 8} H${R - 10}" stroke="#c8a030" stroke-width="4"/>
    ${Array.from({ length:7 }, (_, i) => `<path d="M${l + 24 + i * 28} ${t - 86} q6 8 0 16 q-6 8 0 16" stroke="#c8a030" stroke-width="2" fill="none" opacity=".7"/>`).join('')}
    <rect x="${cx - 20}" y="${t - 70}" width="40" height="32" rx="4" fill="${p.fittings?.includes('bunks') ? '#ffc860' : '#2a2018'}" stroke="#c8a030" stroke-width="3"/><path d="M${cx} ${t - 70} v32 M${cx - 20} ${t - 54} h40" stroke="#c8a030" stroke-width="2"/>
    <rect x="${R - 54}" y="${t - 150}" width="12" height="30" fill="#3a3430"/><path d="M${R - 48} ${t - 152} q-10 -12 2 -22 q10 -10 -4 -20" stroke="#9a9490" stroke-width="5" fill="none" opacity=".4"/>
    <path d="M${l - 4} ${t + 4} l-14 ${h + 10} M${l + 8} ${t + 4} l-14 ${h + 10}" stroke="#4a3220" stroke-width="3"/><path d="M${l - 8} ${t + 18} h12 M${l - 12} ${t + 32} h12" stroke="#4a3220" stroke-width="3"/>`;
  }
  // the bed
  s += `<rect x="${l}" y="${t}" width="${sh.len}" height="${h}" fill="${wood}" stroke="#1a120a" stroke-width="2"/>`;
  for (let i = 1; i < 3; i++) s += `<path d="M${l} ${f(t + i * h / 3)} H${R}" stroke="#3a2614" stroke-width="1.5" opacity=".7"/>`;
  if (armour === 'planking') s += `<rect x="${l - 3}" y="${t + 4}" width="${sh.len + 6}" height="${h - 8}" fill="#5a3e20" stroke="#1a120a" stroke-width="2"/>` + Array.from({ length:Math.floor(sh.len / 30) }, (_, i) => `<path d="M${l + 15 + i * 30} ${t + 4} v${h - 8}" stroke="#2a1a0e" stroke-width="2"/><circle cx="${l + 20 + i * 30}" cy="${t + 10}" r="1.6" fill="#8a8a90"/><circle cx="${l + 20 + i * 30}" cy="${t + h - 10}" r="1.6" fill="#8a8a90"/>`).join('');
  if (armour === 'iron-bands') s += Array.from({ length:Math.floor(sh.len / 40) + 1 }, (_, i) => `<rect x="${l + 6 + i * 40}" y="${t - 2}" width="10" height="${h + 4}" fill="#4a4a52" stroke="#2a2a30"/><circle cx="${l + 11 + i * 40}" cy="${t + 6}" r="1.8" fill="#9a9aa4"/><circle cx="${l + 11 + i * 40}" cy="${t + h - 6}" r="1.8" fill="#9a9aa4"/>`).join('');
  if (p.fittings?.includes('ward-runes')) s += `<rect x="${l}" y="${t}" width="${sh.len}" height="${h}" fill="#6ab4ff" opacity=".08"/>` + Array.from({ length:Math.floor(sh.len / 26) }, (_, i) => { const x = l + 14 + i * 26, y = t + h / 2; return `<path d="M${x} ${y - 8} v16 M${x} ${y - 8} l6 6 M${x} ${y} l-5 5" stroke="#8ad0ff" stroke-width="2" fill="none"/><circle cx="${x}" cy="${y}" r="10" fill="#6ab4ff" opacity=".15"/>`; }).join('');
  if (secret && p.fittings?.includes('hidden-compartment')) s += `<rect x="${l + sh.len * .3}" y="${t + h - 12}" width="${f(sh.len * .4)}" height="9" fill="none" stroke="#e8dcc0" stroke-width="1.5" stroke-dasharray="4 3" opacity=".8"/>`;
  // damage: cracks, then a board gone
  if (dmg > .25) s += `<path d="M${l + sh.len * .3} ${t} l6 10 l-4 8 l8 12" stroke="#140c08" stroke-width="2" fill="none"/>`;
  if (dmg > .5) s += `<path d="M${l + sh.len * .62} ${t + 4} h28 l-4 ${h / 3} h-22 Z" fill="#140c08"/><path d="M${l + sh.len * .2} ${t + h} l10 -14 l6 8" stroke="#140c08" stroke-width="2" fill="none"/>`;
  // a cover: the covered wagon's hoops, or a tarp over a cart's load
  if (p.frame === 'covered-wagon'){
    const torn = dmg > .5;
    s += `<path d="M${l + 6} ${t} Q${l - 6} ${t - 96} ${cx} ${t - 104} Q${R + 6} ${t - 96} ${R - 6} ${t} Z" fill="#d8ccb0" stroke="#6a5a40" stroke-width="2"/>`;
    s += [.22, .5, .78].map(k => `<path d="M${f(l + sh.len * k)} ${t} Q${f(l + sh.len * k + (k - .5) * 30)} ${t - 60} ${f(l + sh.len * k + (k - .5) * 16)} ${f(t - 100 + Math.abs(k - .5) * 14)}" stroke="#a8987a" stroke-width="2" fill="none"/>`).join('');
    if (torn) s += `<path d="M${cx + 30} ${t - 70} l14 10 l-6 14 l12 8 l-18 -4 Z" fill="#2a2018"/>`;
    if (p.fittings?.includes('bunks')) s += `<ellipse cx="${R - 4}" cy="${t - 40}" rx="8" ry="30" fill="#2a2018"/><rect x="${R - 10}" y="${t - 58}" width="8" height="10" fill="#6a2a2a"/><rect x="${R - 10}" y="${t - 34}" width="8" height="10" fill="#2a4a6a"/>`;
  } else if (p.cover === 'canvas' && p.frame !== 'vardo'){
    s += `<path d="M${l + 4} ${t} Q${cx} ${t - 46} ${R - 4} ${t} Z" fill="#b8a888" stroke="#6a5a40" stroke-width="2"/><path d="M${l + 30} ${t - 8} l-6 8 M${R - 30} ${t - 8} l6 8 M${cx} ${t - 22} v22" stroke="#4a3e2e" stroke-width="1.5"/>`;
  }
  // fittings on top and on the side
  const fit = new Set(p.fittings || []);
  const openTop = !['covered-wagon', 'vardo'].includes(p.frame) && p.cover !== 'canvas';
  if (fit.has('salt-barrels')){ const bx = openTop ? l + 30 : l - 26, by = openTop ? t : GROUND - 4;
    s += [0, 1].map(i => `<path d="M${bx + i * 26 - 11} ${by} V${by - 30} Q${bx + i * 26} ${by - 34} ${bx + i * 26 + 11} ${by - 30} V${by} Z" fill="#7a5a30" stroke="#2a1a0e" stroke-width="1.5"/><path d="M${bx + i * 26 - 11} ${by - 10} h22 M${bx + i * 26 - 11} ${by - 22} h22" stroke="#4a4a52" stroke-width="2"/><ellipse cx="${bx + i * 26}" cy="${by - 31}" rx="10" ry="4" fill="#f0ece0"/>`).join(''); }
  if (fit.has('lockbox')){ const bx = openTop ? R - 40 : R - 34, by = openTop ? t : t + h + 2;
    s += openTop ? `<rect x="${bx}" y="${by - 20}" width="30" height="20" fill="#5a3e20" stroke="#1a120a" stroke-width="1.5"/><path d="M${bx} ${by - 14} h30" stroke="#4a4a52" stroke-width="3"/><rect x="${bx + 12}" y="${by - 12}" width="7" height="8" rx="1" fill="#c8a030"/>`
      : `<rect x="${bx}" y="${by}" width="28" height="14" fill="#3a3a40" stroke="#1a1a20"/><rect x="${bx + 11}" y="${by + 3}" width="6" height="7" rx="1" fill="#c8a030"/>`; }
  if (fit.has('bunks') && openTop) s += [0, 1].map(i => `<rect x="${cx - 30 + i * 34}" y="${t - 12}" width="30" height="12" rx="6" fill="${i ? '#2a4a6a' : '#6a2a2a'}" stroke="#140c08"/>`).join('');
  if (fit.has('spare-wheel')) s += `<ellipse cx="${cx}" cy="${t + h / 2}" rx="${f(sh.r * .42)}" ry="${f(h / 2 - 2)}" fill="none" stroke="#3a2614" stroke-width="4"/><circle cx="${cx}" cy="${t + h / 2}" r="3" fill="#2a1a0e"/>`;
  if (fit.has('smithy-box')) s += `<rect x="${l + 12}" y="${t + h}" width="40" height="16" fill="#3a3430" stroke="#1a1a1a"/><path d="M${l + 20} ${t + h + 4} l10 8 M${l + 22} ${t + h + 12} l8 -6 M${l + 36} ${t + h + 4} v8 h8" stroke="#c8a050" stroke-width="1.5" fill="none"/>`;
  if (fit.has('lantern-hooks')) s += [R + 6, l - 6].map(x => `<path d="M${x} ${t + 2} v-26 h${x > cx ? -4 : 4}" stroke="#2a1a0e" stroke-width="2.5" fill="none"/><path d="M${x} ${t - 24} v6" stroke="#2a1a0e" stroke-width="1.5"/><rect x="${x - 5}" y="${t - 18}" width="10" height="13" rx="2" fill="#ffd070" stroke="#2a1a0e" stroke-width="1.5"/><circle cx="${x}" cy="${t - 12}" r="22" fill="#ffb040" opacity=".22"/>`).join('');
  return s;
}

const SKY = { night:['#0a0c18', '#1e1a2e', '#2e2430'], dusk:['#1e1e34', '#4a3040', '#7a4a3a'], storm:['#14161c', '#262a32', '#3a3e44'] };
export function wagonSVG(parts = {}, { dmg = 0, event = '', secret = false, seed = 1 } = {}, { w = 640 } = {}){
  const p = { frame:WAGON_FRAMES.includes(parts.frame) ? parts.frame : 'cart', wheels:parts.wheels === 'iron-wheels' ? 'iron-wheels' : 'wood-wheels',
    team:['pony', 'draft-horse', 'oxen'].includes(parts.team) ? parts.team : 'no-team', cover:parts.cover === 'canvas' ? 'canvas' : 'no-cover',
    armour:['planking', 'iron-bands'].includes(parts.armour) ? parts.armour : 'no-armour', fittings:(Array.isArray(parts.fittings) ? parts.fittings : []).filter(x => FIT.includes(x)) };
  const ev = WAGON_EVENTS.includes(event) ? event : '', r = rng(seed), id = `wg${(seed >>> 0).toString(36)}`;
  const d = Math.max(0, Math.min(1, +dmg || 0)), wrecked = d >= 1 || ev === 'breakdown';
  const sky = SKY[ev === 'storm' ? 'storm' : ['theft', 'mists', 'search'].includes(ev) ? 'night' : 'dusk'];
  const sh = SHAPE[p.frame], team = p.team !== 'no-team' && p.frame !== 'handcart';
  const cx = team ? (p.team === 'oxen' ? 236 : 246) : 320;
  const H = Math.round(w * 300 / 640);
  let s = `<svg viewBox="0 0 640 300" width="${w}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The wagon">
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs>
  <rect width="640" height="300" fill="url(#${id}s)"/>`;
  if (ev !== 'storm') s += Array.from({ length:24 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 90)}" r="${f(.5 + r() * .8)}" fill="#e8e0c8" opacity="${f(.25 + r() * .5)}"/>`).join('');
  s += `<path d="M0 170 L80 128 L160 150 L260 110 L360 146 L460 118 L560 150 L640 132 V210 H0 Z" fill="#16141e"/>`;
  s += Array.from({ length:15 }, (_, i) => { const x = i * 46 + r() * 16, h = 46 + r() * 44; return `<path d="M${f(x)} ${f(214 - h)} L${f(x + 18)} 214 L${f(x - 18)} 214 Z" fill="#0c120e"/>`; }).join('');
  s += `<rect y="210" width="640" height="90" fill="#1a1812"/><path d="M0 236 Q320 226 640 236 L640 272 Q320 264 0 272 Z" fill="#3a3226"/>`;
  s += Array.from({ length:14 }, () => `<ellipse cx="${f(r() * 640)}" cy="${f(242 + r() * 24)}" rx="${f(6 + r() * 10)}" ry="2.5" fill="#2a241a"/>`).join('');
  // the team, then the shafts or tongue to it
  const tx = cx + sh.len / 2;
  let wagon = '';
  if (team){
    const hitch = p.team === 'oxen' ? tx + 60 : tx + 66;
    wagon += `<path d="M${tx - 6} ${sh.top + sh.h - 6} L${hitch} ${GROUND - 58}" stroke="#4a3220" stroke-width="5"/>`;
    wagon += p.team === 'oxen' ? ox(tx + 112, '#6a4a30') + `<rect x="${tx + 150}" y="${GROUND - 92}" width="40" height="7" rx="3" fill="#4a3220"/>` : horse(tx + 104, p.team === 'draft-horse' ? 1.05 : .78, p.team === 'draft-horse' ? '#4a3020' : '#7a6a5a');
    if (p.team === 'draft-horse') wagon += [78, 92, 128, 140].map(dx => `<path d="M${tx + dx} ${GROUND - 2} q4 -8 8 0" fill="#e8dcc0"/>`).join('');
  } else if (p.frame === 'handcart'){
    wagon += `<path d="M${tx - 4} ${sh.top + 6} L${tx + 90} ${sh.top - 30}" stroke="#4a3220" stroke-width="5"/><path d="M${tx + 86} ${sh.top - 30} h14" stroke="#4a3220" stroke-width="7" stroke-linecap="round"/>
    <path d="M${cx - sh.len / 2 + 10} ${sh.top + sh.h} V${GROUND - 2}" stroke="#4a3220" stroke-width="4"/>`;
  } else wagon += `<path d="M${tx} ${sh.top + sh.h - 6} L${tx + 70} ${GROUND - 40}" stroke="#4a3220" stroke-width="5"/>`;
  // the body, tilted if a wheel's off
  // a wheel off: the body drops onto that side (a one-wheeled frame sits on the road)
  const tilt = !wrecked ? '' : sh.wheels.length > 1 ? `transform="rotate(7 ${cx + sh.wheels[0]} ${GROUND - sh.r})"` : `transform="translate(0 ${f(sh.r * .8)}) rotate(4 ${cx} ${GROUND})"`;
  let car = body(p, sh, cx, d, secret, r);
  const iron = p.wheels === 'iron-wheels', wy = GROUND - sh.r;
  sh.wheels.forEach((dx, i) => { if (wrecked && i === sh.wheels.length - 1) return; car += wheel(cx + dx, wy, sh.r, iron, i * 13); });
  s += `<ellipse cx="${cx}" cy="${GROUND + 2}" rx="${sh.len / 2 + 20}" ry="6" fill="#000" opacity=".35"/>` + wagon + `<g ${tilt}>${car}</g>`;
  if (wrecked){ const dx = sh.wheels[sh.wheels.length - 1]; s += `<ellipse cx="${cx + dx + 40}" cy="${GROUND + 6}" rx="${sh.r}" ry="8" fill="none" stroke="${iron ? '#4a4a52' : '#5a3e22'}" stroke-width="5"/><path d="M${cx + dx + 40 - sh.r} ${GROUND + 6} h${sh.r * 2}" stroke="${iron ? '#3a3a40' : '#6a4a2a'}" stroke-width="2"/>`; }

  // trouble on the road
  if (ev === 'mists') s += [150, 196, 236, 270].map((y, i) => `<path d="M-20 ${y} Q160 ${y - 16} 320 ${y} T660 ${y}" stroke="#c8c8d8" stroke-width="${34 - i * 4}" fill="none" opacity="${f(.22 + i * .06)}"/>`).join('') + `<rect width="640" height="300" fill="#c8c8d8" opacity=".12"/>`;
  if (ev === 'bloom') s += Array.from({ length:9 }, (_, i) => { const x = 40 + i * 68 + r() * 20; return `<path d="M${f(x)} 300 C${f(x - 20)} 260 ${f(x + 30)} 240 ${f(x + 6)} ${f(196 + r() * 30)}" stroke="#5a1a3a" stroke-width="${f(4 + r() * 4)}" fill="none" stroke-linecap="round"/><circle cx="${f(x + 6)}" cy="${f(220 + r() * 20)}" r="${f(4 + r() * 4)}" fill="#8a2a5a" stroke="#3a0a1a"/>`; }).join('') + `<rect width="640" height="300" fill="#5a1a3a" opacity=".1"/>`;
  if (ev === 'ambush') s += Array.from({ length:5 }, () => { const x = cx - sh.len / 2 + 20 + r() * (sh.len - 40), y = sh.top + 6 + r() * (sh.h - 12); return `<path d="M${f(x)} ${f(y)} l-26 -10" stroke="#3a2614" stroke-width="2"/><path d="M${f(x - 26)} ${f(y - 10)} l-6 -5 m6 5 l-7 1" stroke="#c8c0b0" stroke-width="2"/>`; }).join('')
    + [70, 120, 560].map(x => `<circle cx="${x}" cy="186" r="2" fill="#ffd040"/><circle cx="${x + 6}" cy="186" r="2" fill="#ffd040"/>`).join('') + Array.from({ length:3 }, (_, i) => `<path d="M${120 + i * 40} ${120 + i * 12} l60 20" stroke="#c8c0b0" stroke-width="2"/>`).join('');
  if (ev === 'theft') s += `<rect width="640" height="300" fill="#0a0c20" opacity=".35"/><path d="M${cx - sh.len / 2 - 40} ${GROUND} L${cx - sh.len / 2 - 36} ${GROUND - 46} Q${cx - sh.len / 2 - 28} ${GROUND - 66} ${cx - sh.len / 2 - 18} ${GROUND - 50} L${cx - sh.len / 2 - 14} ${GROUND} Z" fill="#06060a"/><circle cx="${cx - sh.len / 2 - 26}" cy="${GROUND - 60}" r="1.6" fill="#ffd040"/><ellipse cx="${cx - sh.len / 2 - 50}" cy="${GROUND - 26}" rx="12" ry="14" fill="#2a2418"/>`;
  if (ev === 'search') s += [cx - sh.len / 2 - 70, tx + 200].map((x, i) => `<path d="M${x - 10} ${GROUND} L${x - 8} ${GROUND - 46} Q${x} ${GROUND - 54} ${x + 8} ${GROUND - 46} L${x + 10} ${GROUND} Z" fill="#1a1a24"/><circle cx="${x}" cy="${GROUND - 56}" r="8" fill="#2a2a34"/><path d="M${x - 9} ${GROUND - 60} h18" stroke="#4a4a52" stroke-width="4"/>
    <path d="M${x + 12} ${GROUND - 40} V${GROUND - 92}" stroke="#3a2614" stroke-width="3"/>${i ? `<path d="M${x + 12} ${GROUND - 92} l-4 -12 l4 -10 l4 10 Z" fill="#a8a8b0"/>` : `<path d="M${x + 12} ${GROUND - 98} q-5 -10 0 -18 q5 8 0 18" fill="#ff8a30"/><circle cx="${x + 12}" cy="${GROUND - 104}" r="22" fill="#ff8a30" opacity=".2"/><rect x="${x + 14}" y="${GROUND - 92}" width="22" height="16" fill="#6a1a1a"/>`}`).join('');
  if (ev === 'storm') s += Array.from({ length:90 }, () => { const x = r() * 680, y = r() * 300; return `<path d="M${f(x)} ${f(y)} l-6 16" stroke="#9aa4b4" stroke-width="1.2" opacity=".5"/>`; }).join('')
    + `<path d="M470 0 L452 60 L470 60 L444 130" stroke="#f0f0ff" stroke-width="3" fill="none"/><rect width="640" height="300" fill="#8a9aba" opacity=".06"/>`;
  return s + `<rect width="640" height="300" fill="none" stroke="#000" stroke-width="10" opacity=".35"/></svg>`;
}

/* A wagon of the party's transport → the few small fields a card or a summary carries. */
export function wagonPic(wg, event = ''){
  if (!wg) return null;
  const parts = wg.design?.parts || {};
  return { p:{ frame:parts.frame || '', wheels:parts.wheels || '', team:parts.team || '', cover:parts.cover || '', armour:parts.armour || '', fittings:[...(wg.fittings || parts.fittings || [])] },
    d:wg.hp ? Math.round(100 * Math.min(1, (wg.damage || 0) / wg.hp)) / 100 : 0, ...(event ? { e:event } : {}) };
}
