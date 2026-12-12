/* THE MONSTER'S GREAT MOMENTS, PAINTED — a legendary creature's legendary action, its Legendary Resistance, its lair
   acting on initiative 20, a creature changing as it is bloodied, and a special of its own: the card shows the
   creature's painted plate (engine/creature-art.js) with the moment laid over it. A legendary action crowns it in gold
   light; Legendary Resistance raises a pale shield with the spell breaking on it; the lair closes in (roots and dark
   from the edges, dust falling, the floor glowing); bloodied, red runs in from the edges and a crack opens across the
   frame; a special stirs the air round it in its own colour. Pure: strings only. Over a 640 by 480 plate. */
import { creatureSVG } from './creature-art.js';

const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const GOLD = '#f0c850';

/* A creature's plate from its bestiary entry, or from the token alone: the few fields the picture needs, no numbers. */
export const plateFor = (b, t = null) => b ? { id:b.id, name:b.name, shape:b.shape, color:b.color, eye:b.eye, fam:b.fam, size:b.size }
  : t ? { id:String(t.bid || t.id || t.name), name:String(t.name || 'A creature'), color:t.color } : null;

const LAYERS = {
  legend(r){
    return `<defs><radialGradient id="mmLg" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="${GOLD}" stop-opacity=".45"/><stop offset=".6" stop-color="${GOLD}" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="480" fill="url(#mmLg)"/>
      ${Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (.12 + i * .054); return `<path d="M320 -10 L${f(320 + Math.cos(a) * 700)} ${f(-10 + Math.sin(a) * 700)}" stroke="${GOLD}" stroke-width="${i % 2 ? 2 : 4}" opacity="${i % 2 ? .12 : .2}"/>`; }).join('')}
      <g transform="translate(320 40)"><path d="M-50 20 L-50 -8 L-30 6 L-14 -22 L0 0 L14 -22 L30 6 L50 -8 L50 20 Z" fill="${GOLD}" stroke="#6a4a10" stroke-width="2.5"/>
        ${[-30, 0, 30].map(x => `<circle cx="${x}" cy="10" r="4.5" fill="#b02030" stroke="#6a4a10" stroke-width="1.5"/>`).join('')}<circle r="60" fill="${GOLD}" opacity=".12"/></g>
      ${[[22, 22, 1, 1], [618, 22, -1, 1], [22, 458, 1, -1], [618, 458, -1, -1]].map(([x, y, sx, sy]) => `<path d="M${x} ${y + sy * 60} L${x} ${y} L${x + sx * 60} ${y} M${x + sx * 10} ${y + sy * 36} Q${x + sx * 10} ${y + sy * 10} ${x + sx * 36} ${y + sy * 10}" stroke="${GOLD}" stroke-width="4" fill="none"/>`).join('')}
      ${Array.from({ length: 24 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 360)}" r="${f(1 + r() * 2)}" fill="#fff0b0" opacity="${f(.4 + r() * .5)}"/>`).join('')}`;
  },
  resist(r){
    return `<g transform="translate(320 250)"><path d="M0 -190 Q120 -170 170 -130 Q170 60 0 190 Q-170 60 -170 -130 Q-120 -170 0 -190 Z" fill="#e8e0c0" opacity=".12" stroke="#f8f0c8" stroke-width="5" stroke-opacity=".65"/>
        <path d="M0 -170 Q104 -152 150 -118 Q150 50 0 168 Q-150 50 -150 -118 Q-104 -152 0 -170 Z" fill="none" stroke="#f8f0c8" stroke-width="1.5" opacity=".5"/>
        ${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + r(); return `<path d="M${f(Math.cos(a) * 196)} ${f(Math.sin(a) * 180)} L${f(Math.cos(a) * 250)} ${f(Math.sin(a) * 236)}" stroke="#b090ff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`; }).join('')}
        ${Array.from({ length: 16 }, () => { const a = r() * Math.PI * 2, d = 200 + r() * 60; return `<path d="M${f(Math.cos(a) * d)} ${f(Math.sin(a) * d * .9 - 6)} l${f(6 - r() * 12)} ${f(10 + r() * 8)} l${f(-4 + r() * 8)} 4" stroke="#d8c8ff" stroke-width="2" fill="none" opacity=".7"/>`; }).join('')}</g>
      <rect width="640" height="480" fill="#b090ff" opacity=".06"/>`;
  },
  lair(r){
    const root = (x0, y0, dx, dy) => { let x = x0, y = y0, d = `M${x} ${f(y)}`; for (let i = 0; i < 6; i++){ x += dx * (20 + r() * 24); y += dy * (14 + r() * 20) + (r() - .5) * 20; d += ` L${f(x)} ${f(y)}`; } return `<path d="${d}" stroke="#0e0a0c" stroke-width="${f(6 + r() * 8)}" fill="none" stroke-linecap="round"/>`; };
    return `<defs><radialGradient id="mmLr" cx="50%" cy="50%" r="60%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0a0004" stop-opacity=".9"/></radialGradient>
        <linearGradient id="mmLf" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#a02050" stop-opacity="0"/><stop offset="1" stop-color="#c02860" stop-opacity=".45"/></linearGradient></defs>
      <rect width="640" height="480" fill="url(#mmLf)"/><rect width="640" height="480" fill="url(#mmLr)"/>
      ${Array.from({ length: 5 }, () => root(0, r() * 480, 1, r() - .5)).join('')}${Array.from({ length: 5 }, () => root(640, r() * 480, -1, r() - .5)).join('')}
      ${Array.from({ length: 30 }, () => { const x = r() * 640, y = r() * 300, s = 2 + r() * 4; return `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="#8a7a6a" opacity="${f(.4 + r() * .5)}" transform="rotate(${f(r() * 90)} ${f(x)} ${f(y)})"/>`; }).join('')}
      ${Array.from({ length: 6 }, () => `<path d="M${f(80 + r() * 480)} 0 l0 ${f(30 + r() * 80)}" stroke="#a89888" stroke-width="1" opacity=".4" stroke-dasharray="2 6"/>`).join('')}`;
  },
  bloodied(r){
    const splat = (x, y, s) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><circle r="26" fill="#8a0a14"/>${Array.from({ length: 7 }, () => { const a = r() * Math.PI * 2, d = 24 + r() * 30; return `<circle cx="${f(Math.cos(a) * d)}" cy="${f(Math.sin(a) * d)}" r="${f(3 + r() * 8)}" fill="#8a0a14"/>`; }).join('')}</g>`;
    return `<defs><radialGradient id="mmBl" cx="50%" cy="50%" r="65%"><stop offset=".5" stop-color="#600008" stop-opacity="0"/><stop offset="1" stop-color="#600008" stop-opacity=".75"/></radialGradient></defs>
      <rect width="640" height="480" fill="url(#mmBl)"/>${splat(30, 40, 1.4)}${splat(610, 440, 1.6)}${splat(600, 60, .8)}${splat(40, 430, .9)}
      ${[60, 130, 520, 580].map(x => { const y = 40 + r() * 90; return `<path d="M${x} 0 L${x} ${f(y)}" stroke="#8a0a14" stroke-width="${f(3 + r() * 4)}" stroke-linecap="round"/><circle cx="${x}" cy="${f(y + 4)}" r="5" fill="#8a0a14"/>`; }).join('')}
      <path d="M0 180 L90 200 L150 170 L230 230 L300 210 L360 260 L450 236 L520 290 L640 270" stroke="#1a0004" stroke-width="5" fill="none" opacity=".75"/>
      <path d="M0 180 L90 200 L150 170 L230 230 L300 210 L360 260 L450 236 L520 290 L640 270" stroke="#ff4040" stroke-width="1.5" fill="none" opacity=".6"/>`;
  },
  special(r, col){
    return `${Array.from({ length: 7 }, (_, i) => { const rr = 120 + i * 26; return `<ellipse cx="320" cy="260" rx="${rr}" ry="${f(rr * .55)}" fill="none" stroke="${col}" stroke-width="${f(2 + r() * 3)}" stroke-dasharray="${f(30 + r() * 60)} ${f(20 + r() * 50)}" opacity="${f(.35 - i * .04)}" transform="rotate(${f(-20 + r() * 40)} 320 260)"/>`; }).join('')}
      ${Array.from({ length: 26 }, () => `<circle cx="${f(r() * 640)}" cy="${f(r() * 480)}" r="${f(1.5 + r() * 3)}" fill="${col}" opacity="${f(.3 + r() * .5)}"/>`).join('')}`;
  },
};
export const MONSTER_MOMENTS = Object.keys(LAYERS);
/* The creature's plate with the moment laid over it. kind: legend | resist | lair | bloodied | special. */
export function creatureMomentSVG(b, kind, { w = 640 } = {}){
  const art = creatureSVG(b, { w }); if (!LAYERS[kind]) return art;
  const r = rng(hash(`${b?.id || b?.name}:${kind}`)), col = /^#[0-9a-f]{6}$/i.test(b?.eye || '') ? b.eye : '#9cc23c';
  const i = art.lastIndexOf('</svg>');
  return `${art.slice(0, i)}<g class="moment">${LAYERS[kind](r, col)}</g></svg>`;
}
