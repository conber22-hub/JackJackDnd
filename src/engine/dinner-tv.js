/* 🍷 THE COUNT'S TABLE ON THE TV (session 11) — the long table in the great hall seen from its foot: candelabras
   down the middle, a silver cover at every hero's place with their name on a tent card, Ireena's place laid among
   them, and at the head the high-backed chair under the crest, laid for someone and empty. The DM lifts the covers one
   at a time from the Story tab: the lifted cover hangs over its plate, steam rises, and across the bottom the TV
   reads what was under it, the smell of home that hero's player wrote at Session 0 (engine/bonds.js dinnerCourses).
   Only a lifted cover's words reach the screen. From Gaze 6 the windows burn red and the candles gutter crimson.
   Pure: strings only. */
import { crestSVG } from './dinner-print.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const f = n => Math.round(n * 10) / 10;

/* heroes: names at the table; courses: [{ name, home }]; lifted: names whose covers are up; reveal: the name just
   lifted (its words go across the bottom). Ireena sits among them; her cover never lifts. */
export function dinnerMessage({ heroes = [], courses = [], lifted = [], reveal = '', gaze = 1, guest = 'Ireena' } = {}){
  const home = Object.fromEntries(courses.map(c => [c.name, c.home]));
  const up = new Set(lifted.filter(n => heroes.includes(n)));
  const seats = heroes.slice(0, 9).map(name => ({ name, lifted:up.has(name), ...(up.has(name) && home[name] ? { home:home[name] } : {}) }));
  if (guest) seats.splice(Math.min(2, seats.length), 0, { name:guest, guest:true, lifted:false });
  const r = up.has(reveal) ? reveal : '';
  return { t:'dinner', seats, reveal:r, gaze:Math.max(1, Math.min(10, +gaze || 1)) };
}

// Where each place sits: alternate sides from the head of the table down to its foot, nearer places larger.
export function seatSpots(n){
  const per = Math.ceil(n / 2);
  return Array.from({ length:n }, (_, i) => {
    const side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
    const t = .14 + (per > 1 ? row / (per - 1) : .5) * .7;
    const y = 470 + t * 330, hw = 200 + t * 330, s = .42 + t * .58;
    return { side, t:f(t), x:f(800 + side * hw * .66), y:f(y), s:f(s) };
  });
}

const wrap = (text, n) => { const out = []; let line = ''; for (const w of String(text || '').split(/\s+/).filter(Boolean)){ if (line && (line + ' ' + w).length > n){ out.push(line); line = w; } else line = line ? line + ' ' + w : w; } if (line) out.push(line); return out; };

export function dinnerSVG(m = {}, { w = 1600 } = {}){
  const W = 1600, H = 900, gaze = Math.max(1, Math.min(10, +m.gaze || 1)), red = gaze >= 6;
  const seats = (m.seats || []).slice(0, 10), spots = seatSpots(seats.length);
  const flame = red ? '#ff5a3a' : '#ffc860', glowC = red ? '#ff3a20' : '#ffc060';
  const U = 'gradientUnits="userSpaceOnUse"';
  // the hall: stone wall, two tall windows, banners
  const win = x => `<path d="M${x - 70} 380 V170 Q${x - 70} 80 ${x} 60 Q${x + 70} 80 ${x + 70} 170 V380Z" fill="url(#dnWin)"/>
    <path d="M${x} 66 V380 M${x - 70} 230 H${x + 70}" stroke="#1a1014" stroke-width="7"/><path d="M${x - 70} 380 V170 Q${x - 70} 80 ${x} 60 Q${x + 70} 80 ${x + 70} 170 V380Z" fill="none" stroke="#2a1c1c" stroke-width="10"/>`;
  const banner = x => `<path d="M${x - 38} 110 H${x + 38} V330 L${x} 300 L${x - 38} 330Z" fill="#4a0a10"/><path d="M${x - 38} 110 H${x + 38}" stroke="#b8903a" stroke-width="5"/>
    ${crestSVG({ w:64 }).replace(/^<svg([^>]*) width="[^"]*" height="[^"]*"/, `<svg$1 x="${x - 32}" y="160" width="64" height="38.4"`)}`;
  // the empty chair at the head
  const chair = `<path d="M720 470 V240 Q720 170 800 150 Q880 170 880 240 V470Z" fill="#1a0c0e" stroke="#4a2a1a" stroke-width="5"/>
    <path d="M740 460 V250 Q740 196 800 182 Q860 196 860 250 V460Z" fill="#3a0a12"/>
    ${crestSVG({ w:90, col:'#c8a040' }).replace(/^<svg([^>]*) width="[^"]*" height="[^"]*"/, `<svg$1 x="755" y="214" width="90" height="54"`)}
    <path d="M700 150 l20 -26 l20 26 M860 150 l20 -26 l20 26" fill="#1a0c0e" stroke="#4a2a1a" stroke-width="4"/>`;
  // the table in perspective
  const table = `<path d="M600 440 L1000 440 L1430 900 L170 900Z" fill="url(#dnWood)"/>
    <path d="M700 440 L900 440 L1110 900 L490 900Z" fill="#eae2d0" opacity=".9"/><path d="M700 440 L900 440 L1110 900 L490 900Z" fill="url(#dnRun)"/>
    <path d="M600 440 L1000 440" stroke="#2a140c" stroke-width="6"/>`;
  // candelabras down the middle
  const cand = (y, s) => { const h = 120 * s, x = 800; let out = `<path d="M${x} ${y} V${f(y - h)} M${f(x - 46 * s)} ${f(y - h * .7)} Q${x} ${f(y - h * .45)} ${f(x + 46 * s)} ${f(y - h * .7)}" stroke="#b8903a" stroke-width="${f(5 * s)}" fill="none"/><ellipse cx="${x}" cy="${y}" rx="${f(26 * s)}" ry="${f(7 * s)}" fill="#8a6a2a"/>`;
    for (const dx of [-46, 0, 46]){ const cx = x + dx * s, cy = y - (dx ? h * .7 : h); out += `<rect x="${f(cx - 4 * s)}" y="${f(cy - 26 * s)}" width="${f(8 * s)}" height="${f(26 * s)}" fill="#efe4c8"/><circle cx="${f(cx)}" cy="${f(cy - 34 * s)}" r="${f(40 * s)}" fill="url(#dnGlow)"/><path d="M${f(cx)} ${f(cy - 46 * s)} Q${f(cx + 6 * s)} ${f(cy - 34 * s)} ${f(cx)} ${f(cy - 26 * s)} Q${f(cx - 6 * s)} ${f(cy - 34 * s)} ${f(cx)} ${f(cy - 46 * s)}Z" fill="${flame}"/>`; }
    return out; };
  // a place: plate, cover (down or lifted), the tent card with the name
  const place = (seat, p, i) => {
    const s = p.s, x = p.x, y = p.y, rx = 74 * s, ry = 16 * s;
    let out = `<ellipse cx="${x}" cy="${f(y + 6 * s)}" rx="${f(rx + 6 * s)}" ry="${f(ry + 4 * s)}" fill="#000" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="${f(rx)}" ry="${f(ry)}" fill="#ece8de"/><ellipse cx="${x}" cy="${f(y - 1 * s)}" rx="${f(rx * .8)}" ry="${f(ry * .7)}" fill="#faf8f2"/>`;
    const dome = (dx, dy, tilt) => `<g transform="translate(${f(x + dx)} ${f(y + dy)}) rotate(${tilt}) scale(${s})"><path d="M-60 0 Q-60 -58 0 -62 Q60 -58 60 0Z" fill="url(#dnSilver)"/><path d="M-42 -10 Q-44 -40 -16 -50" stroke="#fff" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/><ellipse cy="0" rx="60" ry="6" fill="none" stroke="#6a6a74" stroke-width="2"/><circle cy="-68" r="7" fill="url(#dnSilver)"/></g>`;
    if (seat.lifted){
      out += `<ellipse cx="${x}" cy="${f(y - 4 * s)}" rx="${f(rx * .55)}" ry="${f(ry * .5)}" fill="#7a4a2a"/><circle cx="${x}" cy="${f(y - 20 * s)}" r="${f(60 * s)}" fill="url(#dnGlow)" opacity=".7"/>`;
      for (const k of [-1, 0, 1]) out += `<path d="M${f(x + k * 18 * s)} ${f(y - 10 * s)} q${f(14 * s)} ${f(-24 * s)} 0 ${f(-48 * s)} q${f(-14 * s)} ${f(-24 * s)} 0 ${f(-48 * s)}" stroke="#f4ece0" stroke-width="${f(3 * s)}" fill="none" opacity=".45" stroke-linecap="round"/>`;
      out += dome(p.side * 84 * s, -58 * s, p.side * 30);
    } else out += dome(0, 0, 0);
    // the tent card, toward the middle of the table
    const tx = x - p.side * rx * 1.05, ty = y + 6 * s, tw = Math.max(70, 104 * s), th = Math.max(22, 30 * s), fs = Math.max(13, 17 * s);
    out += `<path d="M${f(tx - tw / 2)} ${f(ty)} L${f(tx - tw / 2 + 6 * s)} ${f(ty - th)} H${f(tx + tw / 2 - 6 * s)} L${f(tx + tw / 2)} ${f(ty)}Z" fill="${seat.guest ? '#f0e4d0' : '#f6eedc'}" stroke="#8a6a3a" stroke-width="${f(1.5 * s)}"/>
      <text x="${f(tx)}" y="${f(ty - th * .3)}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="${f(fs)}" fill="#2a1408" textLength="${f(Math.min(tw - 10 * s, String(seat.name).length * fs * .55))}" lengthAdjust="spacingAndGlyphs">${esc(seat.name)}</text>`;
    return out;
  };
  const order = seats.map((seat, i) => ({ seat, p:spots[i], i })).sort((a, b) => a.p.y - b.p.y);
  const rev = (m.seats || []).find(s => s.name === m.reveal && s.lifted);
  const lines = rev?.home ? wrap(rev.home, 64).slice(0, 2) : [];
  const caption = rev ? `<rect y="${H - (lines.length > 1 ? 150 : 118)}" width="${W}" height="${lines.length > 1 ? 150 : 118}" fill="url(#dnBand)"/>
    <text x="${W / 2}" y="${H - (lines.length > 1 ? 106 : 74)}" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="5" fill="${red ? '#e88070' : '#c8a868'}">UNDER ${esc(String(rev.name).toUpperCase())}'S COVER</text>
    ${lines.length ? lines.map((l, i) => `<text x="${W / 2}" y="${H - (lines.length > 1 ? 62 : 32) + i * 40}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="34" fill="#f4e6c8">${i === 0 ? '“' : ''}${esc(l)}${i === lines.length - 1 ? '”' : ''}</text>`).join('') : `<text x="${W / 2}" y="${H - 32}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="32" fill="#f4e6c8">Something warm, and you cannot say how he knew.</text>`}` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}" role="img" aria-label="The Count's table">
    <defs><linearGradient id="dnWall" ${U} x1="0" y1="0" x2="0" y2="470"><stop offset="0" stop-color="#0c0809"/><stop offset="1" stop-color="#22161a"/></linearGradient>
      <linearGradient id="dnWin" ${U} x1="0" y1="60" x2="0" y2="380"><stop offset="0" stop-color="${red ? '#c02818' : '#5a6a8a'}"/><stop offset="1" stop-color="${red ? '#5a0808' : '#1a2034'}"/></linearGradient>
      <linearGradient id="dnWood" ${U} x1="0" y1="440" x2="0" y2="900"><stop offset="0" stop-color="#1e0e08"/><stop offset="1" stop-color="#4a2410"/></linearGradient>
      <linearGradient id="dnRun" ${U} x1="0" y1="440" x2="0" y2="900"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient>
      <linearGradient id="dnSilver" ${U} x1="-60" y1="0" x2="60" y2="0"><stop offset="0" stop-color="#5a5a64"/><stop offset=".35" stop-color="#f0f0f6"/><stop offset=".55" stop-color="#b8b8c4"/><stop offset="1" stop-color="#3a3a44"/></linearGradient>
      <radialGradient id="dnGlow"><stop offset="0" stop-color="${glowC}" stop-opacity=".55"/><stop offset="1" stop-color="${glowC}" stop-opacity="0"/></radialGradient>
      <radialGradient id="dnVig" ${U} cx="800" cy="460" r="900"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
      <linearGradient id="dnBand" ${U} x1="0" y1="${H - 160}" x2="0" y2="${H}"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".35" stop-color="#000" stop-opacity=".82"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#dnWall)"/>
    <path d="M0 470 L600 440 L1000 440 L1600 470 V900 H0Z" fill="#120a08"/>
    ${win(330)}${win(1270)}${banner(560)}${banner(1040)}
    ${chair}${table}
    ${cand(520, .55)}${order.filter(o => o.p.y < 640).map(o => place(o.seat, o.p, o.i)).join('')}${cand(650, .78)}${order.filter(o => o.p.y >= 640).map(o => place(o.seat, o.p, o.i)).join('')}${cand(860, 1.05)}
    <rect width="${W}" height="${H}" fill="url(#dnVig)"/>
    <text x="60" y="70" font-family="Georgia,serif" font-size="38" letter-spacing="4" fill="${red ? '#e86a5a' : '#e8d0a0'}">THE COUNT'S TABLE</text>
    <text x="62" y="106" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#b8a080">A place is laid at the head. No one has said for whom.</text>
    ${caption}</svg>`;
}
