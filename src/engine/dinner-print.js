// 🖨 The Count's table, for the real one (session 11): place cards and silver covers to set out before the players
// sit down. Place cards are tents to fold, one for each hero with the Count's crest above their name, one for Ireena,
// and one left blank for the empty chair that is laid and never explained. Cover cards are the reveal: the front is
// a silver cover on a plate by candlelight, and when it is lifted (the card turned over) the back says what is under
// it, the smell of home that hero's player wrote down at Session 0 (engine/bonds.js dinnerCourses). A hero with no
// smell written gets a cover with lines to write one in. Pure: strings only.
const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const f = n => Math.round(n * 10) / 10;

// The Count's crest: a bat with its wings spread over a ring, in old gold
export function crestSVG({ w = 90, col = '#b8903a' } = {}){
  const wing = side => { const s = side; return `M0 -6 C${s * 10} -18 ${s * 26} -22 ${s * 44} -14 C${s * 38} -8 ${s * 36} -2 ${s * 40} 6 C${s * 32} 2 ${s * 26} 4 ${s * 24} 10 C${s * 18} 4 ${s * 12} 6 ${s * 8} 12 C${s * 6} 6 ${s * 2} 4 0 6 Z`; };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -32 100 60" width="${w}" height="${f(w * .6)}" role="img" aria-label="The Count's crest">
    <circle r="20" fill="none" stroke="${col}" stroke-width="1.4" opacity=".8"/><circle r="23" fill="none" stroke="${col}" stroke-width=".6" opacity=".6"/>
    <path d="${wing(1)}" fill="${col}"/><path d="${wing(-1)}" fill="${col}"/>
    <ellipse cx="0" cy="0" rx="5" ry="8" fill="${col}"/><path d="M-3 -7 L-4 -13 L-1 -8 M3 -7 L4 -13 L1 -8" fill="${col}" stroke="${col}" stroke-width="1"/>
    <circle cx="-1.8" cy="-3" r=".9" fill="#5a0a0a"/><circle cx="1.8" cy="-3" r=".9" fill="#5a0a0a"/></svg>`;
}

// A silver cover on a plate on a red cloth, two candles behind; seed moves the light a little
export function coverSVG({ w = 300, seed = 1 } = {}){
  const r = (n => () => (n = (n * 1664525 + 1013904223) >>> 0) / 4294967296)(seed >>> 0 || 1);
  const cx = 150, l = 60 + r() * 30, rx = 240 - r() * 30, id = 'cv' + (seed % 1e6).toString(36);
  const U = 'gradientUnits="userSpaceOnUse"';
  const candle = (x, g) => `<rect x="${f(x - 5)}" y="52" width="10" height="46" fill="#e8dcc0"/><path d="M${f(x)} 34 Q${f(x + 6)} 44 ${f(x)} 52 Q${f(x - 6)} 44 ${f(x)} 34Z" fill="#ffc860"/><circle cx="${f(x)}" cy="45" r="26" fill="url(#${id}${g})"/>`;
  const glow = (g, x) => `<radialGradient id="${id}${g}" ${U} cx="${f(x)}" cy="45" r="26"><stop offset="0" stop-color="#ffd070" stop-opacity=".55"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient>`;
  // (user-space gradients: some print engines drop bounding-box ones)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="${w}" height="${f(w * 2 / 3)}" role="img" aria-label="A silver cover on a plate"><defs>${glow('g', l)}${glow('h', rx)}
    <linearGradient id="${id}s" ${U} x1="${cx - 70}" y1="0" x2="${cx + 70}" y2="0"><stop offset="0" stop-color="#5a5a64"/><stop offset=".35" stop-color="#f0f0f6"/><stop offset=".55" stop-color="#b8b8c4"/><stop offset="1" stop-color="#3a3a44"/></linearGradient>
    <linearGradient id="${id}c" ${U} x1="0" y1="120" x2="0" y2="200"><stop offset="0" stop-color="#5a0e16"/><stop offset="1" stop-color="#2a0408"/></linearGradient>
    <linearGradient id="${id}w" ${U} x1="0" y1="0" x2="0" y2="200"><stop offset="0" stop-color="#140a0c"/><stop offset="1" stop-color="#2a1416"/></linearGradient></defs>
    <rect width="300" height="200" fill="url(#${id}w)"/>${candle(l, 'g')}${candle(rx, 'h')}
    <rect y="120" width="300" height="80" fill="url(#${id}c)"/><path d="M0 120 L300 120" stroke="#8a2030" stroke-width="1.5"/>
    <ellipse cx="${cx}" cy="160" rx="96" ry="18" fill="#000" opacity=".4"/><ellipse cx="${cx}" cy="152" rx="92" ry="17" fill="#e8e4dc"/><ellipse cx="${cx}" cy="150" rx="78" ry="12" fill="#f8f6f0"/>
    <path d="M${cx - 70} 150 Q${cx - 70} 84 ${cx} 80 Q${cx + 70} 84 ${cx + 70} 150 Z" fill="url(#${id}s)"/>
    <path d="M${cx - 50} 138 Q${cx - 52} 100 ${cx - 20} 90" stroke="#fff" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>
    <ellipse cx="${cx}" cy="150" rx="70" ry="6" fill="none" stroke="#6a6a74" stroke-width="2"/>
    <rect x="${cx - 9}" y="70" width="18" height="10" rx="4" fill="url(#${id}s)"/><circle cx="${cx}" cy="68" r="7" fill="url(#${id}s)"/>
    <rect x="3" y="3" width="294" height="194" fill="none" stroke="#b8904a" stroke-width="2" opacity=".6"/></svg>`;
}

// A tent card: the back half upside down (so it stands right way up when folded), the crest over the name
export function placeCard(name, { blank = false } = {}){
  const face = `<div class="crest">${crestSVG({ w:96 })}</div><div class="nm">${blank ? '&nbsp;' : esc(name)}</div><div class="sub">${blank ? 'a place laid for no one he will name' : 'at the Count\'s table'}</div>`;
  return `<div class="tent"><div class="half back">${face}</div><div class="half">${face}</div></div>`;
}

// A cover card: the silver on the front, what is under it on the back, side by side to fold down the middle
export function coverCard(course, i = 0){
  const under = course.home ? `<p class="dish">${esc(course.home)}</p>` : `<div class="lines"><i></i><i></i><i></i></div>`;
  return `<div class="cv"><div class="side">${coverSVG({ w:240, seed:i + 7 })}<div class="for">For ${esc(course.name)}</div></div><div class="side bk"><small>Under the silver</small>${under}<div class="for">Lift it when the Count says so.</div></div></div>`;
}

export const DINNER_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{margin:0;font:11px/1.3 Georgia,serif;color:#1a1410}
  .intro{font:13px/1.4 Georgia,serif;padding:10px 14px;background:#f2ead8;border-bottom:1px solid #c8b898}
  @media print{.intro{display:none}}
  .pg{width:8.5in;padding:.35in .4in;page-break-after:always;break-after:page}
  .pg:last-child{page-break-after:auto;break-after:auto}
  h1{font-size:18px;margin:0;color:#3a0a0a} .hint{color:#6a5a4a;margin:1px 0 10px;font-size:10.5px}
  table.grid{border-collapse:separate;border-spacing:.16in;margin:-.16in}
  table.grid td{vertical-align:top;padding:0}
  .tent{width:3.6in;height:4in;border:1px solid #3a2a1e;background:#140c0e}
  .tent .half{height:2in;text-align:center;padding:.18in .15in 0;color:#e8d8b8}
  .tent .back{transform:rotate(180deg);border-bottom:1.5px dashed #a8885a}
  .tent .crest svg{display:block;margin:0 auto}
  .tent .nm{font-size:26px;font-style:italic;color:#f0dcb0;margin-top:6px;letter-spacing:.5px;min-height:32px}
  .tent .sub{font-size:9px;text-transform:uppercase;letter-spacing:1.2px;color:#b8904a;margin-top:4px}
  .cv{width:7.6in;height:2.3in;border:1px solid #3a2a1e;display:table;table-layout:fixed}
  .cv .side{display:table-cell;width:50%;vertical-align:middle;text-align:center;background:#1a1012;color:#e8d8b8;padding:8px}
  .cv .side svg{width:2.9in;height:auto;display:block;margin:0 auto}
  .cv .bk{background:#f4ead0;color:#2a1a0e;border-left:1.5px dashed #8a6a40;padding:12px 20px}
  .cv small{display:block;font-size:9px;text-transform:uppercase;letter-spacing:1.2px;color:#7a1010}
  .cv .dish{font-size:17px;font-style:italic;margin:10px 0}
  .cv .for{font-size:11px;color:#b8904a;margin-top:4px} .cv .bk .for{color:#7a6a58;font-size:9.5px}
  .cv .lines i{display:block;border-bottom:1px solid #a89878;height:22px}
  .row{margin-bottom:.14in}
  @page{size:letter;margin:0}`;

const grid = (cells, across = 2) => { let h = ''; for (let i = 0; i < cells.length; i += across) h += `<tr>${cells.slice(i, i + across).map(c => `<td>${c}</td>`).join('')}</tr>`; return `<table class="grid">${h}</table>`; };

// heroes: names round the table; courses: [{ name, home }] from dinnerCourses (any hero without one gets blank lines)
export function dinnerPages({ heroes = [], courses = [], guest = 'Ireena' } = {}){
  const names = [...new Set(heroes.filter(Boolean))];
  const places = [...names.map(n => placeCard(n)), ...(guest ? [placeCard(guest)] : []), placeCard('', { blank:true })];
  const pages = [];
  for (let i = 0; i < places.length; i += 4) pages.push(`<div class="pg"><h1>Place cards${i ? ' (more)' : ''}</h1><div class="hint">Cut round each card, fold along the dashed line so it stands as a tent, and set one at every place. The blank one goes before the chair nobody sits in. If they ask who it is for, he does not say.</div>${grid(places.slice(i, i + 4))}</div>`);
  const byName = Object.fromEntries(courses.map(c => [c.name, c.home]));
  const covers = (names.length ? names : courses.map(c => c.name)).map((n, i) => coverCard({ name:n, home:byName[n] || '' }, i));
  for (let i = 0; i < covers.length; i += 4) pages.push(`<div class="pg"><h1>Under the silver${i ? ' (more)' : ''}</h1><div class="hint">Cut each strip out and fold it down the middle, silver side up. Set it on the hero's plate. When the Count lifts the covers, turn it over: what is under it is the smell of home their player wrote down at Session 0. A blank one is yours to write in.</div>${covers.slice(i, i + 4).map(c => `<div class="row">${c}</div>`).join('')}</div>`);
  return `<div class="intro">For session 11, the Count's table: place cards to fold into tents, and the silver covers with what is under each. Print on Letter.</div>${pages.join('')}`;
}
