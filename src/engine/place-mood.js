/* A PLACE'S MOOD, PAINTED OVER ITS VISTA — the mood the DM sets for a place on the Story or Valley tab
   (data/campaign.js PLACE_STATES) shows on its picture: eyes in the dark when it is watched, bars and a padlock when
   it is sealed, the Bloom creeping in from the edges when it blooms, smoke and embers when it has burned, warm
   lanterns and banners when it is allied. Quiet adds nothing. moodLayer gives the layer for engine/poster.js to lay
   over the scene, under the title. Pure: strings only. */
const f = n => Math.round(n * 10) / 10;
const rng = seed => { let s = (seed >>> 0) || 7; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
export const MOODS = ['quiet', 'watched', 'sealed', 'blooming', 'burned', 'allied'];
// the mood of a valley place, from the campaign's record (a place with no mood of its own is quiet)
export const placeMood = (place, campaign) => { const m = place && campaign?.places?.[place.state || place.id]; return MOODS.includes(m) ? m : 'quiet'; };

export function moodLayer(mood, W, H, seed = 1, id = 'pm'){
  const r = rng(seed * 31 + 5), u = H / 900;
  if (mood === 'watched'){
    const eyes = Array.from({ length:7 }, () => { const x = W * (.06 + r() * .88), y = H * (.56 + r() * .12), s = u * (3 + r() * 3);
      return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 3.5)}" fill="#e8c040" opacity=".12"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s)}" ry="${f(s * .7)}" fill="#ffd860"/><ellipse cx="${f(x + s * 3.4)}" cy="${f(y)}" rx="${f(s)}" ry="${f(s * .7)}" fill="#ffd860"/>`; }).join('');
    const bx = W * .9, by = H * .12;
    return `<g><rect width="${W}" height="${H}" fill="#3a0a10" opacity=".14"/>${eyes}
      <path d="M${f(W)} ${f(by + 40 * u)} Q${f(bx)} ${f(by + 30 * u)} ${f(W * .8)} ${f(by + 50 * u)}" stroke="#08060a" stroke-width="${f(8 * u)}" fill="none"/>
      <path d="M${f(bx)} ${f(by + 30 * u)} q${f(-14 * u)} ${f(-30 * u)} ${f(-4 * u)} ${f(-44 * u)} q${f(10 * u)} ${f(-6 * u)} ${f(16 * u)} ${f(2 * u)} l${f(14 * u)} ${f(-2 * u)} l${f(-10 * u)} ${f(8 * u)} q${f(8 * u)} ${f(20 * u)} ${f(-2 * u)} ${f(40 * u)} l${f(-6 * u)} ${f(26 * u)} Z" fill="#08060a"/>
      <circle cx="${f(bx + 4 * u)}" cy="${f(by - 6 * u)}" r="${f(2.5 * u)}" fill="#e83a2a"/></g>`;
  }
  if (mood === 'sealed'){
    const n = 11, bars = Array.from({ length:n }, (_, i) => { const x = W * (.04 + i * .92 / (n - 1));
      return `<rect x="${f(x - 6 * u)}" y="${f(H * .42)}" width="${f(12 * u)}" height="${f(H * .58)}" fill="#141016" stroke="#3a3440" stroke-width="${f(2 * u)}"/><path d="M${f(x - 12 * u)} ${f(H * .42)} L${f(x)} ${f(H * .36)} L${f(x + 12 * u)} ${f(H * .42)} Z" fill="#141016"/>`; }).join('');
    const cx = W / 2, cy = H * .52;
    return `<g><rect width="${W}" height="${H}" fill="#0a0c14" opacity=".25"/>${bars}
      <rect x="0" y="${f(H * .47)}" width="${W}" height="${f(14 * u)}" fill="#1a161c" stroke="#3a3440" stroke-width="${f(2 * u)}"/>
      <path d="M${f(cx - 22 * u)} ${f(cy - 4 * u)} L${f(cx - 22 * u)} ${f(cy - 26 * u)} Q${f(cx)} ${f(cy - 56 * u)} ${f(cx + 22 * u)} ${f(cy - 26 * u)} L${f(cx + 22 * u)} ${f(cy - 4 * u)}" fill="none" stroke="#8a8078" stroke-width="${f(8 * u)}"/>
      <rect x="${f(cx - 36 * u)}" y="${f(cy - 6 * u)}" width="${f(72 * u)}" height="${f(60 * u)}" rx="${f(6 * u)}" fill="#5a4a30" stroke="#2a2014" stroke-width="${f(3 * u)}"/>
      <circle cx="${f(cx)}" cy="${f(cy + 18 * u)}" r="${f(7 * u)}" fill="#1a1008"/><rect x="${f(cx - 3 * u)}" y="${f(cy + 20 * u)}" width="${f(6 * u)}" height="${f(16 * u)}" fill="#1a1008"/>
      <circle cx="${f(cx + 70 * u)}" cy="${f(cy + 40 * u)}" r="${f(22 * u)}" fill="#8a1a1a" stroke="#4a0a0a" stroke-width="${f(3 * u)}"/></g>`;
  }
  if (mood === 'blooming'){
    const cyst = (x, y, s) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s)}" fill="#c86a9a" stroke="#4a1a3a" stroke-width="${f(2 * u)}"/><circle cx="${f(x - s * .3)}" cy="${f(y - s * .3)}" r="${f(s * .35)}" fill="#f0b0d0" opacity=".7"/>`;
    const creep = side => { const x0 = side < 0 ? 0 : W; let s = '';
      for (let i = 0; i < 9; i++){ const y = H * (.42 + r() * .58), L = W * (.08 + r() * .22), x1 = x0 - side * L, bend = H * (.08 + r() * .1) * (r() < .5 ? -1 : 1);
        s += `<path d="M${f(x0)} ${f(y)} Q${f((x0 + x1) / 2)} ${f(y + bend)} ${f(x1)} ${f(y - bend * .4)}" stroke="#3a6a2a" stroke-width="${f((6 + r() * 10) * u)}" fill="none" stroke-linecap="round"/>`;
        if (r() < .8) s += cyst(x1, y, (8 + r() * 14) * u); }
      return s; };
    const spores = Array.from({ length:40 }, () => `<circle cx="${f(r() * W)}" cy="${f(r() * H * .8)}" r="${f((1 + r() * 2.5) * u)}" fill="#c8f0a0" opacity="${f(.2 + r() * .4)}"/>`).join('');
    return `<g><rect width="${W}" height="${H}" fill="#3a8a2a" opacity=".13"/><rect y="${f(H * .7)}" width="${W}" height="${f(H * .3)}" fill="#2a4a1a" opacity=".35"/>${creep(-1)}${creep(1)}${spores}</g>`;
  }
  if (mood === 'burned'){
    const G = `${id}mb`;
    const smoke = Array.from({ length:3 }, () => { const x = W * (.18 + r() * .64), drift = (40 + r() * 60) * u; let s = '';
      for (let i = 0; i < 16; i++){ const t = i / 15, y = H * (.6 - t * .55), rr = (14 + t * 60) * u;
        s += `<circle cx="${f(x + drift * t * t * 3 + (r() - .5) * 10 * u)}" cy="${f(y)}" r="${f(rr)}" fill="${t < .2 ? '#5a3220' : '#3e3638'}" opacity="${f(.55 - t * .35)}"/>`; }
      return `<ellipse cx="${f(x)}" cy="${f(H * .62)}" rx="${f(110 * u)}" ry="${f(46 * u)}" fill="url(#${G}g)"/>` + s; }).join('');
    const embers = Array.from({ length:50 }, () => `<circle cx="${f(r() * W)}" cy="${f(H * (.15 + r() * .6))}" r="${f((1 + r() * 2) * u)}" fill="${r() < .5 ? '#ffb040' : '#ff6a20'}" opacity="${f(.4 + r() * .5)}"/>`).join('');
    return `<g><defs><radialGradient id="${G}g"><stop offset="0" stop-color="#ff8a30" stop-opacity=".6"/><stop offset="1" stop-color="#ff5a10" stop-opacity="0"/></radialGradient>
      <linearGradient id="${G}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a20" stop-opacity="0"/><stop offset=".6" stop-color="#ff6a20" stop-opacity=".22"/><stop offset="1" stop-color="#ff6a20" stop-opacity="0"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="#5a1a08" opacity=".2"/><rect y="${f(H * .4)}" width="${W}" height="${f(H * .3)}" fill="url(#${G}h)"/>${smoke}${embers}</g>`;
  }
  if (mood === 'allied'){
    const n = 9, line = Array.from({ length:n }, (_, i) => { const x = W * (.12 + i * .76 / (n - 1)), y = H * .2 + Math.sin(i / (n - 1) * Math.PI) * H * .06;
      return `<circle cx="${f(x)}" cy="${f(y + 10 * u)}" r="${f(26 * u)}" fill="#ffd070" opacity=".18"/><rect x="${f(x - 6 * u)}" y="${f(y)}" width="${f(12 * u)}" height="${f(18 * u)}" rx="${f(3 * u)}" fill="#ffc860" stroke="#5a3a1a" stroke-width="${f(1.5 * u)}"/>`; }).join('');
    const banner = (x, s) => `<rect x="${f(x - 3 * u)}" y="${f(H * .08)}" width="${f(6 * u)}" height="${f(H * .5)}" fill="#2a1a0e"/>
      <path d="M${f(x + s * 3 * u)} ${f(H * .1)} l${f(s * 70 * u)} 0 l${f(s * -16 * u)} ${f(24 * u)} l${f(s * 16 * u)} ${f(24 * u)} l${f(s * -70 * u)} 0 Z" fill="#c8a040" stroke="#6a4a1a" stroke-width="${f(2 * u)}"/>
      <circle cx="${f(x + s * 30 * u)}" cy="${f(H * .1 + 24 * u)}" r="${f(9 * u)}" fill="#6a1a1a"/>`;
    return `<g><rect width="${W}" height="${H}" fill="#c89040" opacity=".1"/>
      <path d="M${f(W * .1)} ${f(H * .19)} Q${f(W / 2)} ${f(H * .32)} ${f(W * .9)} ${f(H * .19)}" fill="none" stroke="#2a1a0e" stroke-width="${f(2 * u)}"/>${line}${banner(W * .06, 1)}${banner(W * .94, -1)}</g>`;
  }
  return '';
}
