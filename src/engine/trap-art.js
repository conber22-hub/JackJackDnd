/* TRAPS, PAINTED — the dungeon corridor by torchlight, and the trap in it: first the tell a sharp eye catches (a
   flagstone sitting proud, a glint of wire, a blister in the floor, a drain where none should be, seams in the
   walls, a tripwire, fingertips between the stones, a groaning timber), then, sprung, what it does (the floor tips
   into the dark, the wire sings red, the air goes green and something small falls out, the water pulls, the walls'
   teeth close, the bell rings far off, the hands close, the ceiling comes down). A secret door is a seam of light.
   trapSVG(kind, { sprung, seed }, { w }). Pure: strings only. 640 by 300. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 17; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const TRAP_ART = ['pit', 'wire', 'spore', 'font', 'grinder', 'bell', 'hands', 'collapse', 'secret'];
const VX = 320, VY = 128, FL = 172;   // the vanishing point; where the floor meets the far wall
// a point on the floor, u across (-1 left wall .. 1 right wall), v depth (0 near .. 1 far)
const P = (u, v) => { const y = 300 - (300 - FL) * v, half = 320 - (320 - 92) * v; return [f(VX + u * half), f(y)]; };

function corridor(r, lightCol = '#ff9a40'){
  let s = `<rect width="640" height="300" fill="#0e0c0c"/>`;
  // walls and ceiling
  s += `<path d="M0 0 L${VX - 92} ${VY - 42} L${VX - 92} ${FL} L0 300 Z" fill="#2a2420"/><path d="M640 0 L${VX + 92} ${VY - 42} L${VX + 92} ${FL} L640 300 Z" fill="#241e1a"/>`;
  s += `<path d="M0 0 H640 L${VX + 92} ${VY - 42} H${VX - 92} Z" fill="#161210"/><rect x="${VX - 92}" y="${VY - 42}" width="184" height="${FL - VY + 42}" fill="#0a0808"/>`;
  // stone courses on the walls
  for (let i = 1; i < 8; i++){ const k = i / 8; const yl0 = f(k * (VY - 42)), yl1 = f(300 - k * (300 - FL));
    s += `<path d="M0 ${f(300 * k)} L${VX - 92} ${f(VY - 42 + (FL - VY + 42) * k)}" stroke="#1a1614" stroke-width="2"/><path d="M640 ${f(300 * k)} L${VX + 92} ${f(VY - 42 + (FL - VY + 42) * k)}" stroke="#16120e" stroke-width="2"/>`; }
  for (let i = 0; i < 6; i++){ const x = 30 + i * 36 + r() * 10, t = x / (VX - 92); s += `<path d="M${f(x)} ${f(t * (VY - 42))} V${f(300 - t * (300 - FL))}" stroke="#1a1614" stroke-width="1.5" opacity=".6"/><path d="M${f(640 - x)} ${f(t * (VY - 42))} V${f(300 - t * (300 - FL))}" stroke="#14100c" stroke-width="1.5" opacity=".6"/>`; }
  // the floor and its flagstones
  s += `<path d="M0 300 L${VX - 92} ${FL} H${VX + 92} L640 300 Z" fill="#3a332c"/>`;
  for (let j = 1; j < 7; j++){ const v = 1 - Math.pow(1 - j / 7, 1.6); const [x0, y] = P(-1, v), [x1] = P(1, v); s += `<path d="M${x0} ${y} H${x1}" stroke="#221e1a" stroke-width="2"/>`; }
  for (let i = -3; i <= 3; i++){ const [a, b] = P(i / 3.5, 0), [c, d] = P(i / 3.5, 1); s += `<path d="M${a} ${b} L${c} ${d}" stroke="#221e1a" stroke-width="2"/>`; }
  // a torch on the left wall, its light on the stones
  s += `<radialGradient id="tl" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(120 120) scale(260)"><stop offset="0" stop-color="${lightCol}" stop-opacity=".34"/><stop offset="1" stop-color="${lightCol}" stop-opacity="0"/></radialGradient>
  <rect width="640" height="300" fill="url(#tl)"/><path d="M112 150 l8 -30 l8 30 Z" fill="#3a2614"/><path d="M114 124 Q120 92 126 124 Z" fill="#ff8a30"/><path d="M117 124 Q120 104 123 124 Z" fill="#ffd070"/>`;
  return s;
}

const SCENE = {
  pit(sprung, r){
    const a = P(-.32, .26), b = P(.32, .26), c = P(.32, .5), d = P(-.32, .5);
    if (!sprung) return `<path d="M${a} L${b} L${c} L${d} Z" fill="#4a423a" stroke="#1a1410" stroke-width="2"/><path d="M${d} L${c}" stroke="#d8c8a0" stroke-width="1.5" opacity=".6"/><path d="M${a} L${b}" stroke="#0a0806" stroke-width="4"/>
      <path d="M${f(+b[0] - 6)} ${f(+b[1] - 6)} l4 -6 m2 8 l6 -2" stroke="#ffe0a0" stroke-width="1.5"/>`;
    // the hole, the flagstone hanging from its far edge, and the dark going down
    return `<path d="M${a} L${b} L${c} L${d} Z" fill="#000"/>
      <path d="M${d} L${c} L${f(+c[0] - 8)} ${f(+c[1] + 44)} L${f(+d[0] + 8)} ${f(+d[1] + 44)} Z" fill="#2a241e" stroke="#0a0806" stroke-width="2"/><path d="M${d} L${c}" stroke="#6a5a48" stroke-width="3"/>
      ${Array.from({ length:5 }, () => `<circle cx="${f(+a[0] + 40 + r() * (b[0] - a[0] - 80))}" cy="${f(+c[1] + 52 + r() * 18)}" r="${f(2 + r() * 2.5)}" fill="#3a332c"/>`).join('')}
      <path d="M${a} L${b}" stroke="#5a5048" stroke-width="3"/>`;
  },
  wire(sprung, r){
    const y = 176;
    if (!sprung) return `<path d="M${VX - 140} ${y + 8} L${VX + 140} ${y - 6}" stroke="#d8dce8" stroke-width="1" opacity=".7"/><circle cx="${VX + 40}" cy="${y - 1}" r="5" fill="#ffffff" opacity=".8"/><path d="M${VX + 34} ${y - 1} h12 M${VX + 40} ${y - 7} v12" stroke="#fff" stroke-width="1"/>`;
    return `<path d="M${VX - 180} ${y + 10} L${VX + 180} ${y - 8}" stroke="#e8ecf8" stroke-width="2"/><path d="M${VX - 180} ${y + 10} L${VX + 180} ${y - 8}" stroke="#fff" stroke-width="8" opacity=".15"/>
      ${Array.from({ length:14 }, () => { const x = VX - 120 + r() * 240; return `<ellipse cx="${f(x)}" cy="${f(y + 6 + r() * 70)}" rx="2" ry="3.4" fill="#a81a1a"/>`; }).join('')}
      ${[0, 1, 2].map(i => `<path d="M${VX - 60 + i * 50} ${y - 20 - i * 4} q10 -8 20 0" stroke="#e8ecf8" stroke-width="1.5" fill="none" opacity=".5"/>`).join('')}`;
  },
  spore(sprung, r){
    const [x, y] = P(0, .3);
    if (!sprung) return `<ellipse cx="${x}" cy="${y}" rx="40" ry="12" fill="#3a4a2a" stroke="#1a2010" stroke-width="2"/><ellipse cx="${x}" cy="${f(+y - 4)}" rx="26" ry="8" fill="#5a6a3a"/><ellipse cx="${f(+x - 8)}" cy="${f(+y - 6)}" rx="6" ry="2" fill="#a8b87a" opacity=".6"/>`;
    return `<ellipse cx="${x}" cy="${y}" rx="44" ry="13" fill="#1a2010"/><path d="M${f(+x - 40)} ${y} q-6 -14 6 -18 M${f(+x + 40)} ${y} q6 -14 -6 -18" stroke="#3a4a2a" stroke-width="5" fill="none"/>
      ${Array.from({ length:16 }, () => `<circle cx="${f(+x - 140 + r() * 280)}" cy="${f(+y - 150 + r() * 150)}" r="${f(18 + r() * 34)}" fill="#6a9a3a" opacity="${f(.1 + r() * .14)}"/>`).join('')}
      <g transform="translate(${f(+x + 50)} ${f(+y + 6)})"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#4a5a2a" stroke="#1a2010" stroke-width="1.5"/>${[-1, 1].map(s => `<path d="M${s * 8} 4 l${s * 6} 8 M${s * 4} 6 l${s * 2} 9" stroke="#1a2010" stroke-width="2"/>`).join('')}<circle cx="-4" cy="-2" r="1.6" fill="#e8ff8a"/><circle cx="3" cy="-2" r="1.6" fill="#e8ff8a"/></g>
      <rect width="640" height="300" fill="#4a7a2a" opacity=".12"/>`;
  },
  font(sprung, r){
    const [x, y] = P(0, .32);
    if (!sprung) return `<ellipse cx="${x}" cy="${y}" rx="30" ry="9" fill="#2a2620" stroke="#4a443a" stroke-width="3"/>${[-12, 0, 12].map(d => `<path d="M${f(+x + d)} ${f(+y - 7)} v14" stroke="#1a1612" stroke-width="2"/>`).join('')}<path d="M${f(+x - 70)} ${f(+y + 6)} q30 -4 40 -4" stroke="#5a6a7a" stroke-width="3" fill="none" opacity=".6"/>`;
    return `<ellipse cx="${x}" cy="${y}" rx="170" ry="44" fill="#1a2a3a"/>${[150, 116, 84, 54, 26].map((rx, i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${f(rx * .26)}" fill="none" stroke="${i % 2 ? '#3a5a7a' : '#5a7a9a'}" stroke-width="3" opacity=".8" transform="rotate(${i * 7} ${x} ${y})"/>`).join('')}
      <ellipse cx="${x}" cy="${y}" rx="14" ry="4" fill="#000"/>${Array.from({ length:10 }, () => `<path d="M${f(+x - 150 + r() * 300)} ${f(+y - 30 + r() * 60)} q8 -4 16 0" stroke="#a8c8e8" stroke-width="1.5" fill="none" opacity=".6"/>`).join('')}`;
  },
  grinder(sprung, r){
    const teeth = (x0, dir, n, h) => Array.from({ length:n }, (_, i) => { const y = 60 + i * (180 / n); return `<path d="M${x0} ${f(y)} l${dir * h} ${f(90 / n)} l${-dir * h} ${f(90 / n)} Z" fill="#d8ccb0" stroke="#3a3228" stroke-width="1.5"/>`; }).join('');
    if (!sprung) return `${[150, 180].map(x => `<path d="M${x} 70 V${f(300 - (x / (VX - 92)) * (300 - FL))}" stroke="#0a0806" stroke-width="3"/>`).join('')}${[460, 490].map(x => `<path d="M${x} 70 V${f(300 - ((640 - x) / (VX - 92)) * (300 - FL))}" stroke="#0a0806" stroke-width="3"/>`).join('')}<path d="M170 140 l4 6 m2 -8 l4 4" stroke="#d8ccb0" stroke-width="1.5"/>`;
    return `<rect x="140" y="50" width="60" height="210" fill="#1a1612"/><rect x="440" y="50" width="60" height="210" fill="#1a1612"/>${teeth(200, 1, 9, 46)}${teeth(440, -1, 9, 46)}
      <path d="M210 220 q60 -10 110 6" stroke="#6a1a1a" stroke-width="3" fill="none" opacity=".6"/><path d="M60 40 l30 10 M580 40 l-30 10 M70 260 l30 -6 M570 262 l-30 -6" stroke="#e8dcc0" stroke-width="2" opacity=".4"/>`;
  },
  bell(sprung, r){
    const wire = `<path d="M${VX - 150} 238 L${VX + 150} 232" stroke="#c8b890" stroke-width="1.2" opacity="${sprung ? .9 : .6}"/><path d="M${VX + 150} 232 L${VX + 168} 24" stroke="#c8b890" stroke-width="1" opacity=".45"/><circle cx="${VX + 168}" cy="24" r="4" fill="none" stroke="#8a7a5a" stroke-width="2"/>`;
    if (!sprung) return wire + `<circle cx="${VX + 150}" cy="232" r="3" fill="#8a7a5a"/>`;
    return wire + `<g transform="rotate(-18 ${VX} 46)"><path d="M${VX} 40 v10" stroke="#3a2614" stroke-width="3"/><path d="M${VX - 26} 96 Q${VX - 24} 50 ${VX} 48 Q${VX + 24} 50 ${VX + 26} 96 Z" fill="#a8803a" stroke="#4a3418" stroke-width="2"/><circle cx="${VX}" cy="98" r="5" fill="#4a3418"/></g>
      ${[40, 64, 90].map((rr, i) => `<path d="M${VX + rr} ${70 - rr / 2} Q${VX + rr + 14} 76 ${VX + rr} ${76 + rr / 2} M${VX - rr} ${70 - rr / 2} Q${VX - rr - 14} 76 ${VX - rr} ${76 + rr / 2}" stroke="#e8d8a8" stroke-width="${3 - i * .7}" fill="none" opacity="${f(.7 - i * .18)}"/>`).join('')}
      ${[[520, 200], [600, 170], [460, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#ffd040"/><circle cx="${x + 8}" cy="${y}" r="2.4" fill="#ffd040"/>`).join('')}`;
  },
  hands(sprung, r){
    const hand = (x, y, s, open) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M-10 0 C-12 -20 -8 -34 0 -36 C8 -34 12 -20 10 0 Z" fill="#d8d0c0" stroke="#4a4438" stroke-width="1.5"/>${[-8, -3, 2, 7].map((dx, i) => `<path d="M${dx} -32 q${open ? (i - 1.5) * 4 : 1} -16 ${open ? (i - 1.5) * 3 : 0} -${16 + (i % 2) * 4}" stroke="#d8d0c0" stroke-width="5" stroke-linecap="round" fill="none"/>`).join('')}</g>`;
    if (!sprung) return [[-.2, .2], [.12, .32], [.32, .16]].map(([u, v]) => { const [x, y] = P(u, v); return [-9, -3, 3, 9].map((d, i) => `<ellipse cx="${f(+x + d)}" cy="${f(+y - 3 - (i % 2) * 2)}" rx="3" ry="5" fill="#d8d0c0" stroke="#4a4438" stroke-width="1"/>`).join('') + `<path d="M${f(+x - 16)} ${y} h32" stroke="#1a1612" stroke-width="3"/>`; }).join('');
    return Array.from({ length:9 }, (_, i) => { const [x, y] = P(-.7 + r() * 1.4, .05 + r() * .5); return hand(x, y, 1.3 - (+y < 220 ? .5 : 0) + r() * .3, i % 3 !== 0); }).join('') + `<rect width="640" height="300" fill="#d8d0c0" opacity=".04"/>`;
  },
  collapse(sprung, r){
    if (!sprung) return `<rect x="${VX - 120}" y="30" width="240" height="14" fill="#4a3220" stroke="#1a100a" stroke-width="2"/><path d="M${VX - 20} 30 l10 14 l6 -10 l8 10" stroke="#0a0806" stroke-width="2" fill="none"/>
      ${[0, 1, 2].map(i => `<circle cx="${VX - 30 + i * 22}" cy="${60 + i * 26}" r="1.6" fill="#8a7a6a"/>`).join('')}`;
    return `<path d="M${VX - 150} 20 L${VX + 160} 40 L${VX + 130} 70 L${VX - 170} 52 Z" fill="#4a3220" stroke="#1a100a" stroke-width="2"/>
      ${Array.from({ length:24 }, () => { const x = VX - 220 + r() * 440, y = 140 + r() * 140, s = 8 + r() * 20; return `<path d="M${f(x)} ${f(y)} l${f(s)} ${f(-s * .3)} l${f(s * .4)} ${f(s * .8)} l${f(-s)} ${f(s * .3)} Z" fill="${['#4a423a', '#5a5248', '#3a332c'][Math.floor(r() * 3)]}" stroke="#1a1410"/>`; }).join('')}
      ${Array.from({ length:10 }, () => `<circle cx="${f(VX - 260 + r() * 520)}" cy="${f(100 + r() * 180)}" r="${f(30 + r() * 50)}" fill="#a89a88" opacity=".12"/>`).join('')}`;
  },
  secret(sprung){
    // a door-shaped seam in the right-hand wall, light leaking round it
    const wy = x => { const t = (640 - x) / (VX - 92); return [f(t * (VY - 42)), f(300 - t * (300 - FL))]; };
    const [t0, b0] = wy(470), [t1, b1] = wy(550);
    const top0 = f(+b0 - (b0 - t0) * .62), top1 = f(+b1 - (b1 - t1) * .62);
    const door = `M470 ${b0} L470 ${top0} L550 ${top1} L550 ${b1}`;
    return `${sprung ? `<path d="${door} Z" fill="#ffd890" opacity=".12"/>` : ''}<path d="${door}" fill="none" stroke="#0a0806" stroke-width="4"/><path d="${door}" fill="none" stroke="#ffd890" stroke-width="${sprung ? 2.5 : 1.2}" opacity="${sprung ? .95 : .45}"/>
      ${sprung ? `<path d="M470 ${b0} L420 ${f(+b0 + 30)} L520 ${f(+b1 + 40)} L550 ${b1} Z" fill="#ffd890" opacity=".1"/>` : ''}`;
  },
};

export function trapSVG(kind, { sprung = false, seed = 1 } = {}, { w = 640 } = {}){
  const k = TRAP_ART.includes(kind) ? kind : 'pit', r = rng(seed), H = Math.round(w * 300 / 640);
  const light = sprung && k === 'spore' ? '#a8d870' : '#ff9a40';
  return `<svg viewBox="0 0 640 300" width="${w}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${sprung ? 'A trap goes off' : 'A trap, found'}">${corridor(r, light)}${SCENE[k](!!sprung, r)}
  ${sprung && k !== 'secret' ? '<rect width="640" height="300" fill="#6a0a0a" opacity=".08"/>' : ''}<rect width="640" height="300" fill="none" stroke="#000" stroke-width="10" opacity=".4"/></svg>`;
}
