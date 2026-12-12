/* CAST PORTRAITS — a painted cameo for each face of the campaign, drawn entirely in code as an SVG string
   (no DOM, no files, no art prompts). A bust built from a few parts (the head's shape, skin, hair, what they
   wear, a mark, a thing in hand, what hangs behind them), lit from one side with a candle-warm rim on the
   other, set in an oval frame with a brass nameplate. Same face → the same portrait on every screen, so the
   table sends only the face's id and each phone and TV draws it itself. */

const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const f = n => Math.round(n * 10) / 10;
function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// skin: lit, shadow
// a skin given as a colour (a hero's): its shadow, a darker and cooler shade of it
const shade = c => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return '#' + [r * .5, g * .44, b * .5 + 12].map(v => Math.round(Math.min(255, v)).toString(16).padStart(2, '0')).join(''); };
const SKIN = {
  pale:  ['#e8d6cc', '#7a6470'], light:['#efc9a8', '#8a5a48'], warm:['#d9a07a', '#6e3e2a'],
  olive: ['#c89a6a', '#5e4228'], brown:['#9a6440', '#3e2416'], sallow:['#c8bc8a', '#5a5236'],
  grey:  ['#b8beb8', '#4a5054'],
};
// backdrops: centre → edge, and the accent (frame jewel, rim light)
const BACK = {
  crimson:['#5a1820', '#12060a', '#ff9a5a'], night:['#1e2846', '#070a14', '#b8c8ff'], ember:['#6a3010', '#140804', '#ffb050'],
  candle: ['#4a3418', '#0e0a06', '#ffd890'], moss:  ['#24381c', '#060a05', '#c8e890'], wine:  ['#4a1430', '#0e040a', '#ff8aa8'],
  stone:  ['#384048', '#0a0c0e', '#e0e8f0'], marsh: ['#2a3420', '#080a06', '#d8e0a0'], sea:   ['#103038', '#030a0c', '#80f0e0'],
};

/* The recipes. name/title are what the nameplate says. */
export const FACES = {
  count:     { name:'Strahd', title:'The Count', skin:'pale', head:[54, 80, .55], hair:['slick', '#120c10'], garb:['coat', '#140a10', '#8a1420'], eyes:'#ff3030', back:['window', 'crimson'], mark:'none', prop:'none', brows:'sharp' },
  ireena:    { name:'Ireena Kolyana', title:'The burgomaster\'s daughter', skin:'light', head:[50, 70, .5], hair:['long', '#a0482a'], garb:['dress', '#3a4a5a', '#c8b89a'], eyes:'', back:['mist', 'night'], mark:'scarf', prop:'none' },
  ismark:    { name:'Ismark', title:'The lesser, they call him', skin:'light', head:[56, 72, .8], hair:['short', '#5a3a20'], garb:['jacket', '#3a2a1a', '#8a6a3a'], eyes:'', back:['candles', 'candle'], mark:'stubble', prop:'none' },
  eva:       { name:'Madam Eva', title:'Reader of the cards', skin:'brown', head:[52, 70, .6], hair:['covered', '#7a1a3a'], garb:['shawl', '#2a1438', '#c89a3a'], eyes:'#f0d080', back:['candles', 'wine'], mark:'lines', prop:'cards' },
  tamsa:     { name:'Tamsa', title:'Keeper of the Dutch Oven', skin:'warm', head:[56, 68, .75], hair:['bun', '#6a4a2a'], garb:['apron', '#5a3a2a', '#e8dcc0'], eyes:'', back:['oven', 'ember'], mark:'flour', prop:'loaf' },
  donavich:  { name:'Father Donavich', title:'Priest of the village', skin:'light', head:[54, 74, .65], hair:['bald', '#8a8a80'], garb:['robe', '#1a1a20', '#e8e8e0'], eyes:'', back:['candles', 'candle'], mark:'tired', prop:'symbol', beard:'#9a948a' },
  lucian:    { name:'Father Lucian', title:'Priest of Saint Andral\'s', skin:'olive', head:[52, 72, .6], hair:['short', '#2a2420'], garb:['robe', '#20181a', '#e8e0d0'], eyes:'', back:['candles', 'candle'], mark:'tired', prop:'candle' },
  vargas:    { name:'Baron Vargas', title:'Baron of Vallaki', skin:'warm', head:[60, 72, .9], hair:['short', '#2a1a10'], garb:['jacket', '#2a3a6a', '#d8b040'], eyes:'', back:['banner', 'crimson'], mark:'smile', prop:'medal', beard:'#2a1a10', beardStyle:'moustache' },
  fiona:     { name:'Lady Fiona Wachter', title:'Of the house of Wachter', skin:'light', head:[50, 74, .5], hair:['updo', '#3a2a22'], garb:['dress', '#0e0c10', '#d8d0c0'], eyes:'', back:['window', 'night'], mark:'lace', prop:'none', brows:'sharp' },
  abbot:     { name:'The Abbot', title:'Of the abbey above Krezk', skin:'pale', head:[50, 76, .55], hair:['cowl', '#e8e4dc'], garb:['cowl', '#d8d4cc', '#a0a8b0'], eyes:'#ffe8b0', back:['halo', 'stone'], mark:'none', prop:'none' },
  van:       { name:'The last hunter', title:'Silver and old scars', skin:'olive', head:[56, 76, .85], hair:['hat', '#2a2018'], garb:['jacket', '#3a3428', '#a8a8b0'], eyes:'', back:['mist', 'night'], mark:'scar', prop:'stake', beard:'#8a8478' },
  winemaker: { name:'The vintner', title:'Of the Wizard of Wines', skin:'warm', head:[58, 70, .85], hair:['short', '#5a4030'], garb:['apron', '#3a2a20', '#7a2a40'], eyes:'', back:['vines', 'wine'], mark:'none', prop:'glass', beard:'#5a4030' },
  marta:     { name:'Marta Holloway', title:'Of the Lantern & Ladle', skin:'warm', head:[56, 68, .75], hair:['bun', '#8a5a3a'], garb:['apron', '#4a3a2a', '#e8dcc0'], eyes:'', back:['oven', 'candle'], mark:'flour', prop:'ladle' },
  stranger:  { name:'The stranger', title:'Drinking nothing in the Snug', skin:'pale', head:[50, 76, .5], hair:['slick', '#d8d0c0'], garb:['cape', '#0c0a10', '#4a1a2a'], eyes:'', back:['candles', 'wine'], mark:'none', prop:'batpin', brows:'sharp' },
  krezkov:   { name:'Dmitri Krezkov', title:'Burgomaster of Krezk', skin:'light', head:[62, 74, .9], hair:['short', '#6a6058'], garb:['fur', '#2a2420', '#8a7a68'], eyes:'', back:['halo', 'stone'], mark:'tired', prop:'none', beard:'#6a6058' },
  hag:       { name:'The hag of Berez', title:'Who trades in memories', skin:'sallow', head:[52, 78, .45], hair:['wild', '#c8c4b0'], garb:['shawl', '#2a3020', '#6a7a3a'], eyes:'#d8f070', back:['reeds', 'marsh'], mark:'warts', prop:'none', nose:'long' },
  knight:    { name:'The last knight', title:'Of Argynvostholt', skin:'grey', head:[56, 76, .8], hair:['short', '#3a3430'], garb:['armour', '#3a3836', '#ff7a2a'], eyes:'#a8e0ff', back:['banner', 'ember'], mark:'burns', prop:'sword' },
  singer:    { name:'The first singer', title:'Of Yester Hill', skin:'warm', head:[50, 72, .5], hair:['long', '#3a2a1a'], garb:['dress', '#2a4a24', '#d8c890'], eyes:'#a0ff80', back:['vines', 'moss'], mark:'rot', prop:'none', crown:'flowers' },
  // the Wanderer's companions (data/wander.js), met on the roads when the valley is walked alone
  ilse:      { name:'Ilse Varga', title:'The last of the village watch', skin:'light', head:[52, 76, .7], hair:['bun', '#6a4a30'], garb:['coat', '#4a3a2a', '#9a6a4a'], eyes:'', back:['mist', 'night'], mark:'scar', prop:'sword', brows:'sharp' },
  dorin:     { name:'Brother Dorin', title:'A priest who stopped praying', skin:'pale', head:[48, 78, .5], hair:['short', '#4a3a30'], garb:['cowl', '#6a6a70', '#9a98a8'], eyes:'', back:['candles', 'stone'], mark:'tired', prop:'candle' },
  tamas:     { name:'Tamas Holt', title:'A lamplighter with light fingers', skin:'warm', head:[52, 64, .6], hair:['hat', '#3a3020'], garb:['jacket', '#3a4a2a', '#5f7a52'], eyes:'', back:['window', 'night'], mark:'smile', prop:'none' },
  ness:      { name:'Ness Vale', title:'The last voice on the wire', skin:'olive', head:[50, 72, .6], hair:['short', '#1e1a18'], garb:['armour', '#4a5a64', '#658594'], eyes:'', back:['mist', 'sea'], mark:'scar', prop:'none' },
  melas:     { name:'Melas of the Quay', title:'The wrestler with one sandal', skin:'olive', head:[62, 72, .95], hair:['bald', '#8a8a80'], garb:['jacket', '#5a4a3a', '#e0d4b8'], eyes:'', back:['candles', 'ember'], mark:'lines', prop:'none', beard:'#c8c0b0' },
  rada:      { name:'Rada Vesk', title:'The woman who rang for bread', skin:'warm', head:[52, 72, .6], hair:['bun', '#b8b4ac'], garb:['apron', '#3a2a24', '#c8b898'], eyes:'', back:['candles', 'candle'], mark:'lines', prop:'none' },
  undertow:  { name:'The Undertow', title:'Under every floor', skin:'grey', head:[60, 84, .5], hair:['wild', '#0a2a2a'], garb:['cowl', '#062024', '#2ac0b0'], eyes:'#5af0e0', back:['halo', 'sea'], mark:'rot', prop:'none' },
};
export const FACE_IDS = Object.keys(FACES);

// a stranger nobody wrote a recipe for: built from the id, so it is at least always the same stranger
function generic(id){
  const r = rng(hash(id)), pick = a => a[Math.floor(r() * a.length)];
  return { name:id, title:'', skin:pick(Object.keys(SKIN)), head:[50 + r() * 12, 68 + r() * 10, .5 + r() * .4], hair:[pick(['short', 'long', 'bun', 'bald', 'slick']), pick(['#2a1a10', '#5a3a20', '#8a6a4a', '#c8c0b0', '#1a1418'])],
    garb:[pick(['jacket', 'dress', 'apron', 'robe', 'shawl']), pick(['#2a2a3a', '#3a2a1a', '#1a2a1a', '#3a1a1a']), '#c8b898'], eyes:'', back:[pick(['mist', 'candles', 'window']), pick(Object.keys(BACK))], mark:'none', prop:'none' };
}
export function faceRecipe(id){ return FACES[id] || generic(id); }

/* ---------- the parts ---------- */
const W = 400, H = 500, CX = 200, CY = 212;

function backdrop(kind, B, P){
  const [c0, c1, acc] = B;
  let out = `<rect width="${W}" height="${H}" fill="url(#${P}bg)"/>`;
  if (kind === 'window'){   // a tall arched window, moonlight through it
    out += `<g opacity=".55"><path d="M262 420 L262 120 Q310 52 358 120 L358 420 Z" fill="${acc}" opacity=".18"/><path d="M262 420 L262 120 Q310 52 358 120 L358 420 Z" fill="none" stroke="#000" stroke-width="7"/>
      <path d="M310 70 L310 420 M262 210 L358 210 M262 310 L358 310" stroke="#000" stroke-width="5"/><circle cx="330" cy="150" r="20" fill="${acc}" opacity=".55"/></g>`;
  } else if (kind === 'candles'){
    for (const [x, h] of [[48, 120], [76, 90], [330, 110], [358, 80]]){
      out += `<rect x="${x - 6}" y="${430 - h}" width="12" height="${h}" fill="#d8c8a0" opacity=".35"/><ellipse cx="${x}" cy="${418 - h}" rx="5" ry="11" fill="${acc}"/><circle cx="${x}" cy="${420 - h}" r="34" fill="url(#${P}glow)"/>`;
    }
  } else if (kind === 'oven'){   // the mouth of a bread oven, burning
    out += `<path d="M40 470 L40 330 Q200 210 360 330 L360 470 Z" fill="#1a0c06" opacity=".85"/><path d="M80 470 L80 360 Q200 270 320 360 L320 470 Z" fill="${acc}" opacity=".55"/>
      <circle cx="200" cy="400" r="160" fill="url(#${P}glow)"/>`;
  } else if (kind === 'reeds'){
    const r = rng(7); for (let i = 0; i < 26; i++){ const x = r() * W, h = 120 + r() * 200, b = (r() - .5) * 40;
      out += `<path d="M${f(x)} ${H} Q${f(x + b * .4)} ${f(H - h * .6)} ${f(x + b)} ${f(H - h)}" stroke="#0a0e06" stroke-width="${f(2 + r() * 3)}" fill="none" opacity=".8"/>`;
      if (r() < .4) out += `<ellipse cx="${f(x + b)}" cy="${f(H - h + 10)}" rx="4" ry="14" fill="#1a1006" opacity=".8"/>`; }
  } else if (kind === 'vines'){
    const r = rng(11); for (let i = 0; i < 9; i++){ const x = r() * W;
      out += `<path d="M${f(x)} 0 C${f(x + 40)} 120 ${f(x - 40)} 240 ${f(x + 10)} ${H}" stroke="#060a04" stroke-width="4" fill="none" opacity=".7"/>`;
      for (let k = 0; k < 6; k++){ const y = r() * H, xx = x + Math.sin(y / 60) * 30; out += `<circle cx="${f(xx)}" cy="${f(y)}" r="${f(6 + r() * 6)}" fill="${r() < .3 ? acc : '#0a1206'}" opacity="${r() < .3 ? .35 : .7}"/>`; } }
  } else if (kind === 'banner'){   // a hanging banner, torn at the foot
    out += `<path d="M60 0 L140 0 L140 300 L120 280 L100 310 L80 282 L60 300 Z" fill="${acc}" opacity=".22"/><path d="M262 0 L342 0 L342 260 L322 240 L302 272 L282 244 L262 262 Z" fill="${acc}" opacity=".18"/>`;
  } else if (kind === 'halo'){
    out += `<circle cx="${CX}" cy="${CY - 20}" r="150" fill="url(#${P}glow)"/><circle cx="${CX}" cy="${CY - 20}" r="118" fill="none" stroke="${acc}" stroke-width="2" opacity=".35"/>`;
  }
  // mist across the foot, always
  out += `<ellipse cx="${CX}" cy="${H - 30}" rx="260" ry="80" fill="${c0}" opacity=".35"/>`;
  return out;
}

function headPath(w, l, jaw){
  const x0 = CX - w, x1 = CX + w, top = CY - l * 1.08, mid = CY - l * .08;
  return `M${f(x0)} ${f(mid)} C${f(x0)} ${f(top)} ${f(x1)} ${f(top)} ${f(x1)} ${f(mid)} C${f(x1)} ${f(CY + l * .42)} ${f(CX + w * jaw * .62)} ${f(CY + l * .86)} ${CX} ${f(CY + l)} C${f(CX - w * jaw * .62)} ${f(CY + l * .86)} ${f(x0)} ${f(CY + l * .42)} ${f(x0)} ${f(mid)} Z`;
}

// the hair that hangs behind the shoulders
function hairBack(style, col, w, l){
  if (style === 'long') return `<path d="M${CX - w - 10} ${CY - l * .4} C${CX - w - 34} ${CY + l * .6} ${CX - w - 40} ${CY + l * 1.5} ${CX - w - 24} ${CY + l * 2.1} L${CX + w + 24} ${CY + l * 2.1} C${CX + w + 40} ${CY + l * 1.5} ${CX + w + 34} ${CY + l * .6} ${CX + w + 10} ${CY - l * .4} Z" fill="${col}"/>`;
  if (style === 'wild'){ let s = ''; const r = rng(3); for (let i = 0; i < 34; i++){ const side = i % 2 ? 1 : -1, x = CX + side * (w * .2 + r() * w * 1.05), len = l * (1.2 + r() * 1.1);
    s += `<path d="M${f(CX + side * r() * w * .5)} ${f(CY - l * 1.05)} C${f(x + side * 30)} ${f(CY)} ${f(x + side * (10 + r() * 40))} ${f(CY + len * .6)} ${f(x + side * (r() * 50))} ${f(CY + len)}" stroke="${col}" stroke-width="${f(5 + r() * 7)}" fill="none" stroke-linecap="round" opacity=".9"/>`; } return s; }
  return '';
}
// the hair on top, and what's worn on the head
function hairFront(style, col, w, l, P){
  const top = CY - l * 1.1;
  switch (style){
    case 'slick': return `<path d="M${CX - w - 2} ${f(CY - l * .1)} C${CX - w - 6} ${f(top - 10)} ${CX + w + 6} ${f(top - 10)} ${CX + w + 2} ${f(CY - l * .1)} C${CX + w - 6} ${f(CY - l * .55)} ${CX + 18} ${f(CY - l * .62)} ${CX} ${f(CY - l * .45)} C${CX - 18} ${f(CY - l * .62)} ${CX - w + 6} ${f(CY - l * .55)} ${CX - w - 2} ${f(CY - l * .1)} Z" fill="${col}"/>`;
    case 'short': return `<path d="M${CX - w - 3} ${f(CY - l * .2)} C${CX - w - 8} ${f(top - 14)} ${CX + w + 8} ${f(top - 14)} ${CX + w + 3} ${f(CY - l * .2)} L${CX + w - 4} ${f(CY - l * .5)} Q${CX + 10} ${f(CY - l * .78)} ${CX - w + 8} ${f(CY - l * .52)} Z" fill="${col}"/>`;
    case 'long':  return `<path d="M${CX - w - 6} ${f(CY + l * .2)} C${CX - w - 12} ${f(top - 18)} ${CX + w + 12} ${f(top - 18)} ${CX + w + 6} ${f(CY + l * .2)} C${CX + w - 2} ${f(CY - l * .3)} ${CX + 20} ${f(CY - l * .7)} ${CX + 4} ${f(CY - l * .78)} C${CX - 20} ${f(CY - l * .6)} ${CX - w + 4} ${f(CY - l * .4)} ${CX - w - 6} ${f(CY + l * .2)} Z" fill="${col}"/>`;
    case 'bun':   return `<circle cx="${CX + 6}" cy="${f(top - 14)}" r="${f(w * .42)}" fill="${col}"/>` + hairFront('short', col, w, l, P);
    case 'updo':  return `<ellipse cx="${CX}" cy="${f(top - 2)}" rx="${f(w * .78)}" ry="${f(w * .5)}" fill="${col}"/>` + hairFront('slick', col, w, l, P);
    case 'bald':  return `<path d="M${CX - w - 2} ${f(CY - l * .05)} C${CX - w - 4} ${f(CY - l * .45)} ${CX - w + 10} ${f(CY - l * .55)} ${CX - w + 14} ${f(CY - l * .4)} L${CX - w + 4} ${f(CY + l * .05)} Z M${CX + w + 2} ${f(CY - l * .05)} C${CX + w + 4} ${f(CY - l * .45)} ${CX + w - 10} ${f(CY - l * .55)} ${CX + w - 14} ${f(CY - l * .4)} L${CX + w - 4} ${f(CY + l * .05)} Z" fill="${col}"/><ellipse cx="${CX - w * .3}" cy="${f(top + 16)}" rx="${f(w * .35)}" ry="10" fill="#fff" opacity=".12"/>`;
    case 'covered': return `<path d="M${CX - w - 14} ${f(CY + l * .3)} C${CX - w - 22} ${f(top - 26)} ${CX + w + 22} ${f(top - 26)} ${CX + w + 14} ${f(CY + l * .3)} L${CX + w + 2} ${f(CY + l * .1)} C${CX + w - 4} ${f(CY - l * .62)} ${CX - w + 4} ${f(CY - l * .62)} ${CX - w - 2} ${f(CY + l * .1)} Z" fill="${col}"/>
      <path d="M${CX - w + 2} ${f(CY - l * .5)} Q${CX} ${f(CY - l * .72)} ${CX + w - 2} ${f(CY - l * .5)}" stroke="#e8c050" stroke-width="3" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>`;
    case 'hat':   return hairFront('short', col, w, l, P) + `<path d="M${CX - w - 54} ${f(CY - l * .62)} Q${CX} ${f(CY - l * .9)} ${CX + w + 54} ${f(CY - l * .62)} Q${CX} ${f(CY - l * .7)} ${CX - w - 54} ${f(CY - l * .62)} Z" fill="#14100c"/>
      <path d="M${CX - w * .9} ${f(CY - l * .74)} C${CX - w * .9} ${f(top - 30)} ${CX + w * .9} ${f(top - 30)} ${CX + w * .9} ${f(CY - l * .74)} Z" fill="#1c1610"/><path d="M${CX - w * .9} ${f(CY - l * .8)} L${CX + w * .9} ${f(CY - l * .8)}" stroke="#5a4a30" stroke-width="5"/>`;
    case 'wild':  { let s = `<path d="M${CX - w - 4} ${f(CY - l * .05)} C${CX - w - 10} ${f(top - 16)} ${CX + w + 10} ${f(top - 16)} ${CX + w + 4} ${f(CY - l * .05)} C${CX + w - 8} ${f(CY - l * .5)} ${CX + 30} ${f(CY - l * .66)} ${CX - 6} ${f(CY - l * .6)} C${CX - 30} ${f(CY - l * .5)} ${CX - w + 4} ${f(CY - l * .4)} ${CX - w - 4} ${f(CY - l * .05)} Z" fill="${col}"/>`; const r = rng(5);
      for (let i = 0; i < 12; i++){ const side = i % 2 ? 1 : -1, x = CX + side * (w * .3 + r() * w * .7); s += `<path d="M${f(x)} ${f(top + 4)} q${side * 16} ${f(l * .5)} ${side * (6 + r() * 14)} ${f(l * (.6 + r() * .7))}" stroke="${col}" stroke-width="${f(3 + r() * 4)}" fill="none" stroke-linecap="round"/>`; }
      return s; }
    case 'cowl':  return '';   // the cowl is drawn with the garb, over the head
    default: return '';
  }
}

function garb(kind, c0, c1, w, l, P){
  const ny = CY + l * .78, sy = CY + l * 1.55;   // neck foot, shoulder line
  const body = `M0 ${H} L0 ${f(sy + 70)} C30 ${f(sy + 10)} 110 ${f(sy - 8)} ${CX - 40} ${f(ny + 30)} L${CX + 40} ${f(ny + 30)} C290 ${f(sy - 8)} 370 ${f(sy + 10)} ${W} ${f(sy + 70)} L${W} ${H} Z`;
  let s = `<path d="${body}" fill="${c0}"/><path d="${body}" fill="url(#${P}cloth)"/>`;
  switch (kind){
    case 'coat':   // the high collar rising behind the head, red-lined, a white stock at the throat
      s = `<path d="M${CX - 34} ${f(ny + 30)} L${CX - w - 64} ${f(CY - l * .5)} L${CX - w - 40} ${f(sy + 20)} Z M${CX + 34} ${f(ny + 30)} L${CX + w + 64} ${f(CY - l * .5)} L${CX + w + 40} ${f(sy + 20)} Z" fill="${c1}"/>
        <path d="M${CX - 30} ${f(ny + 34)} L${CX - w - 72} ${f(CY - l * .62)} L${CX - w - 58} ${f(sy + 40)} Z M${CX + 30} ${f(ny + 34)} L${CX + w + 72} ${f(CY - l * .62)} L${CX + w + 58} ${f(sy + 40)} Z" fill="${c0}"/>` + s +
        `<path d="M${CX - 26} ${f(ny + 22)} L${CX} ${f(ny + 90)} L${CX + 26} ${f(ny + 22)} Z" fill="#e8e0d4"/><path d="M${CX - 14} ${f(ny + 40)} Q${CX} ${f(ny + 60)} ${CX + 14} ${f(ny + 40)} L${CX} ${f(ny + 84)} Z" fill="#cfc4b4"/>
        <circle cx="${CX}" cy="${f(ny + 52)}" r="7" fill="${c1}" stroke="#d8b060" stroke-width="2"/>`;
      break;
    case 'cape':
      s += `<path d="M${CX - 60} ${f(ny + 20)} Q${CX} ${f(ny + 6)} ${CX + 60} ${f(ny + 20)} L${CX + 120} ${f(sy + 30)} Q${CX} ${f(sy + 6)} ${CX - 120} ${f(sy + 30)} Z" fill="${c1}" opacity=".9"/>
        <path d="M${CX - 22} ${f(ny + 24)} L${CX} ${f(ny + 76)} L${CX + 22} ${f(ny + 24)} Z" fill="#e8e0d4"/>`;
      break;
    case 'robe':   // a cassock, a white band at the throat
      s += `<path d="M${CX - 34} ${f(ny + 24)} Q${CX} ${f(ny + 44)} ${CX + 34} ${f(ny + 24)} L${CX + 30} ${f(ny + 36)} Q${CX} ${f(ny + 56)} ${CX - 30} ${f(ny + 36)} Z" fill="${c1}"/>
        <path d="M${CX} ${f(ny + 52)} L${CX} ${H}" stroke="#000" stroke-width="2" opacity=".5"/>`;
      break;
    case 'cowl':   // a deep hood, drawn over the head afterwards (see portrait)
      break;
    case 'armour':  // plates on the shoulders, a gorget, embers in the seams
      s += `<path d="M${CX - 44} ${f(ny + 26)} Q${CX} ${f(ny + 50)} ${CX + 44} ${f(ny + 26)} L${CX + 50} ${f(ny + 60)} Q${CX} ${f(ny + 84)} ${CX - 50} ${f(ny + 60)} Z" fill="#4a4846" stroke="#1a1816" stroke-width="3"/>`;
      for (const side of [-1, 1]) for (let k = 0; k < 3; k++){
        const x = CX + side * (96 + k * 10), y = sy + 14 + k * 26;
        s += `<path d="M${x - side * 70} ${f(y - 10)} Q${x + side * 10} ${f(y - 40)} ${x + side * 74} ${f(y + 30)} L${x + side * 70} ${f(y + 44)} Q${x} ${f(y - 8)} ${x - side * 70} ${f(y + 14)} Z" fill="${k % 2 ? '#2e2c2a' : '#46423e'}" stroke="#141210" stroke-width="3"/>
          <path d="M${x - side * 60} ${f(y + 6)} Q${x + side * 6} ${f(y - 18)} ${x + side * 64} ${f(y + 36)}" stroke="${c1}" stroke-width="1.6" fill="none" opacity=".75"/>`;
      }
      break;
    case 'apron':  // a work dress, the bib of an apron and its straps
      s += `<path d="M${CX - 62} ${f(sy + 30)} L${CX + 62} ${f(sy + 30)} L${CX + 70} ${H} L${CX - 70} ${H} Z" fill="${c1}" opacity=".92"/>
        <path d="M${CX - 62} ${f(sy + 32)} L${CX - 44} ${f(ny + 34)} M${CX + 62} ${f(sy + 32)} L${CX + 44} ${f(ny + 34)}" stroke="${c1}" stroke-width="9" opacity=".92"/>`;
      break;
    case 'dress':  // a scooped neckline, edged in a pale trim
      s += `<path d="M${CX - 58} ${f(ny + 34)} Q${CX - 50} ${f(sy + 46)} ${CX} ${f(sy + 50)} Q${CX + 50} ${f(sy + 46)} ${CX + 58} ${f(ny + 34)} Q${CX} ${f(ny + 26)} ${CX - 58} ${f(ny + 34)} Z" fill="url(#${P}skin)"/>
        <path d="M${CX - 60} ${f(ny + 34)} Q${CX - 52} ${f(sy + 48)} ${CX} ${f(sy + 52)} Q${CX + 52} ${f(sy + 48)} ${CX + 60} ${f(ny + 34)}" stroke="${c1}" stroke-width="5" fill="none"/>
        <path d="M${CX - 30} ${f(sy + 30)} Q${CX} ${f(sy + 40)} ${CX + 30} ${f(sy + 30)}" stroke="#000" stroke-width="6" fill="none" opacity=".12"/>`;
      break;
    case 'jacket':  // lapels, a row of buttons
      s += `<path d="M${CX - 30} ${f(ny + 26)} L${CX - 6} ${f(sy + 70)} L${CX - 56} ${f(sy + 10)} Z M${CX + 30} ${f(ny + 26)} L${CX + 6} ${f(sy + 70)} L${CX + 56} ${f(sy + 10)} Z" fill="#000" opacity=".35"/>
        <path d="M${CX - 22} ${f(ny + 28)} L${CX} ${f(sy + 60)} L${CX + 22} ${f(ny + 28)} Z" fill="#d8d0c0" opacity=".85"/>` +
        [0, 1, 2].map(k => `<circle cx="${CX + 20}" cy="${f(sy + 80 + k * 30)}" r="4" fill="${c1}"/>`).join('');
      break;
    case 'shawl':   // a fringed shawl over the shoulders
      s += `<path d="M0 ${f(sy + 40)} C80 ${f(sy - 20)} 150 ${f(ny + 30)} ${CX} ${f(ny + 30)} C250 ${f(ny + 30)} 320 ${f(sy - 20)} ${W} ${f(sy + 40)} L${W} ${f(sy + 110)} L${CX} ${f(sy + 170)} L0 ${f(sy + 110)} Z" fill="${c1}" opacity=".85"/>` +
        Array.from({ length:24 }, (_, i) => { const x = i * 17 + 4, y = sy + 110 + (1 - Math.abs(x - CX) / CX) * 60; return `<path d="M${x} ${f(y)} l2 16" stroke="${c1}" stroke-width="2"/>`; }).join('');
      break;
    case 'fur':     // a heavy coat with a fur collar (a dead son's coat, over his own): two rows of tufts
      for (let row = 0; row < 2; row++) s += Array.from({ length:44 }, (_, i) => { const a = Math.PI * (i / 43), rr = 112 - row * 22, x = CX - Math.cos(a) * rr * 1.15, y = ny + 52 + row * 16 - Math.sin(a) * 12 + ((i * 7) % 5) * 2;
        return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(9 + (i % 3))}" ry="${f(7 + (i % 2) * 2)}" fill="${(i + row) % 3 ? c1 : '#5a4a3a'}"/>`; }).join('');
      break;
  }
  return s;
}

// what's on the face, beyond the face itself
function mark(kind, w, l, skin, P){
  const r = rng(hash(kind) + w);
  switch (kind){
    case 'scarf': return `<path d="M${CX - 34} ${f(CY + l * .78)} Q${CX} ${f(CY + l * 1.02)} ${CX + 34} ${f(CY + l * .78)} L${CX + 40} ${f(CY + l * 1.18)} Q${CX} ${f(CY + l * 1.36)} ${CX - 40} ${f(CY + l * 1.18)} Z" fill="#7a2a2a"/><path d="M${CX + 24} ${f(CY + l * 1.2)} l14 60 l12 -4 l-10 -58 Z" fill="#6a2222"/>`;
    case 'stubble': return `<path d="${headPath(w * .86, l * .98, .9)}" fill="#000" opacity=".1" clip-path="url(#${P}jaw)"/>`;
    case 'tired': return [-1, 1].map(s => `<path d="M${f(CX + s * w * .42 - 14)} ${f(CY + l * .16)} Q${f(CX + s * w * .42)} ${f(CY + l * .26)} ${f(CX + s * w * .42 + 14)} ${f(CY + l * .16)}" stroke="${skin[1]}" stroke-width="2" fill="none" opacity=".6"/>`).join('');
    case 'lines': return [-1, 1].map(s => `<path d="M${f(CX + s * w * .72)} ${f(CY - l * .02)} l${s * 10} -6 M${f(CX + s * w * .72)} ${f(CY + l * .06)} l${s * 11} 2" stroke="${skin[1]}" stroke-width="1.6" opacity=".7"/>`).join('') + `<path d="M${CX - 22} ${f(CY + l * .52)} Q${CX - 30} ${f(CY + l * .7)} ${CX - 24} ${f(CY + l * .78)} M${CX + 22} ${f(CY + l * .52)} Q${CX + 30} ${f(CY + l * .7)} ${CX + 24} ${f(CY + l * .78)}" stroke="${skin[1]}" stroke-width="1.6" fill="none" opacity=".6"/>`;
    case 'flour': return Array.from({ length:40 }, () => `<circle cx="${f(CX - w + r() * w * 2)}" cy="${f(CY - l * .3 + r() * l * 2.6)}" r="${f(.8 + r() * 1.8)}" fill="#fff" opacity="${f(.25 + r() * .4)}"/>`).join('');
    case 'smile': return `<path d="M${CX - 26} ${f(CY + l * .6)} Q${CX} ${f(CY + l * .78)} ${CX + 26} ${f(CY + l * .6)}" stroke="#f4ece0" stroke-width="3" fill="none"/>`;
    case 'lace': return Array.from({ length:13 }, (_, i) => { const a = Math.PI * (i / 12), x = CX - Math.cos(a) * 46, y = CY + l * .95 + Math.sin(a) * 20; return `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="none" stroke="#e8e0d0" stroke-width="2"/>`; }).join('');
    case 'scar': return `<path d="M${f(CX + w * .2)} ${f(CY - l * .4)} L${f(CX + w * .6)} ${f(CY + l * .3)}" stroke="#e8c0b0" stroke-width="3" opacity=".7"/><path d="M${f(CX + w * .3)} ${f(CY - l * .2)} l8 -4 M${f(CX + w * .42)} ${f(CY)} l8 -4" stroke="#e8c0b0" stroke-width="1.5" opacity=".6"/>`;
    case 'warts': return Array.from({ length:5 }, () => `<circle cx="${f(CX - w * .6 + r() * w * 1.2)}" cy="${f(CY - l * .2 + r() * l)}" r="${f(2 + r() * 2.5)}" fill="${skin[1]}" opacity=".7"/>`).join('');
    case 'burns': return `<g clip-path="url(#${P}headclip)">` + Array.from({ length:5 }, () => { const x = CX - w + r() * w * 2, y = CY - l + r() * l * 1.8; return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(10 + r() * 18)}" ry="${f(6 + r() * 12)}" fill="#1a1210" opacity=".55"/><path d="M${f(x - 8)} ${f(y)} l6 -4 l5 6 l7 -5" stroke="#ff7a2a" stroke-width="1.3" fill="none" opacity=".85"/>`; }).join('') + '</g>';
    case 'rot': return `<g clip-path="url(#${P}headclip)"><path d="M${CX + 4} ${f(CY - l * 1.1)} C${CX - 10} ${f(CY - l * .2)} ${CX + 16} ${f(CY + l * .3)} ${CX - 4} ${f(CY + l * 1.1)} L${CX + w + 10} ${f(CY + l * 1.1)} L${CX + w + 10} ${f(CY - l * 1.1)} Z" fill="#4a8a3a" opacity=".5"/>` +
      Array.from({ length:9 }, () => { const x = CX + 10 + r() * w * .9, y = CY - l * .6 + r() * l * 1.4; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.5 + r() * 3)}" fill="#c8f0a0" opacity=".8"/>`; }).join('') + '</g>';
    default: return '';
  }
}

function prop(kind, l, c1){
  const ny = CY + l * .78, sy = CY + l * 1.55;
  switch (kind){
    case 'cards': return [-1, 0, 1].map(k => `<g transform="translate(${CX + 70 + k * 26} ${H - 70}) rotate(${k * 14})"><rect x="-24" y="-40" width="48" height="76" rx="4" fill="#efe4c8" stroke="#3a2a10" stroke-width="2"/><rect x="-18" y="-34" width="36" height="64" rx="2" fill="none" stroke="#9a2a3a" stroke-width="1.5"/><circle cx="0" cy="-2" r="${k === 0 ? 10 : 7}" fill="${k === 0 ? '#9a2a3a' : '#3a2a10'}"/></g>`).join('');
    case 'ladle': return `<path d="M${CX + 150} ${f(sy - 40)} L${CX + 60} ${H - 50}" stroke="#7a6a5a" stroke-width="7" stroke-linecap="round"/><ellipse cx="${CX + 52}" cy="${H - 38}" rx="30" ry="20" fill="#8a7a6a" stroke="#3a3028" stroke-width="3"/>`;
    case 'loaf': return `<ellipse cx="${CX + 80}" cy="${H - 46}" rx="58" ry="30" fill="#b8742e"/><path d="M${CX + 46} ${H - 56} q10 -12 20 0 M${CX + 74} ${H - 60} q10 -12 20 0 M${CX + 102} ${H - 56} q10 -12 20 0" stroke="#e8c080" stroke-width="3" fill="none"/>`;
    case 'symbol': return `<path d="M${CX - 30} ${f(ny + 40)} Q${CX} ${f(sy + 70)} ${CX + 30} ${f(ny + 40)}" stroke="#a89060" stroke-width="2" fill="none"/><circle cx="${CX}" cy="${f(sy + 66)}" r="16" fill="#d8b860" stroke="#5a4020" stroke-width="2"/>` +
      Array.from({ length:8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${f(CX + Math.cos(a) * 18)} ${f(sy + 66 + Math.sin(a) * 18)} L${f(CX + Math.cos(a) * 26)} ${f(sy + 66 + Math.sin(a) * 26)}" stroke="#d8b860" stroke-width="3"/>`; }).join('');
    case 'candle': return `<rect x="${CX + 96}" y="${H - 120}" width="20" height="120" fill="#e8dcc0"/><ellipse cx="${CX + 106}" cy="${H - 134}" rx="7" ry="15" fill="#ffd060"/><ellipse cx="${CX + 106}" cy="${H - 130}" rx="3" ry="7" fill="#fff"/>`;
    case 'medal': return `<path d="M${CX - 50} ${f(sy + 30)} l10 26 l10 -26 Z" fill="#a02030"/><circle cx="${CX - 40}" cy="${f(sy + 66)}" r="13" fill="#e0b840" stroke="#7a5a10" stroke-width="2"/><path d="M${CX - 40} ${f(sy + 58)} l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4 l6 -1 Z" fill="#fff4c0"/>`;
    case 'stake': return `<path d="M${CX - 160} ${H} L${CX - 110} ${f(sy - 30)}" stroke="#6a4a2a" stroke-width="12" stroke-linecap="round"/><path d="M${CX - 110} ${f(sy - 30)} l-4 -30 l14 24 Z" fill="#c8c8d0"/>`;
    case 'glass': return `<path d="M${CX + 70} ${H - 110} Q${CX + 70} ${H - 70} ${CX + 92} ${H - 64} Q${CX + 114} ${H - 70} ${CX + 114} ${H - 110} Z" fill="#fff" opacity=".22" stroke="#e8e8f0" stroke-width="2"/><path d="M${CX + 72} ${H - 92} Q${CX + 92} ${H - 82} ${CX + 112} ${H - 92} Q${CX + 112} ${H - 70} ${CX + 92} ${H - 66} Q${CX + 72} ${H - 70} ${CX + 72} ${H - 92} Z" fill="#8a1028"/><path d="M${CX + 92} ${H - 64} L${CX + 92} ${H - 30} M${CX + 76} ${H - 28} L${CX + 108} ${H - 28}" stroke="#e8e8f0" stroke-width="3"/>`;
    case 'batpin': return `<path d="M${CX + 46} ${f(sy + 30)} q8 -8 16 0 q8 -8 16 0 q-4 4 -6 10 q-4 -4 -10 -2 q-6 -2 -10 2 q-2 -6 -6 -10 Z" fill="#c8c8d0" transform="translate(-16 0)"/>`;
    case 'sword': return `<path d="M${CX - 120} ${H} L${CX - 120} ${H - 90}" stroke="#5a4a3a" stroke-width="12"/><path d="M${CX - 150} ${H - 90} L${CX - 90} ${H - 90}" stroke="#8a8070" stroke-width="10" stroke-linecap="round"/><circle cx="${CX - 120}" cy="${H - 110}" r="11" fill="#8a8070"/>`;
    default: return '';
  }
}

/* The portrait. opts: { w, h, plate (default true): the nameplate } */
// id: a face of the campaign by its id, or a recipe of its own (a hero's, from engine/hero-portrait.js)
export function portraitSVG(id, opts = {}){
  const own = id && typeof id === 'object', R = own ? id : faceRecipe(id);
  if (own) id = String(R.id || R.name || 'hero');
  const P = `pt${hash(own ? id + JSON.stringify(R) : id).toString(36)}`;
  const [w, l, jaw] = R.head, skin = SKIN[R.skin] || (/^#[0-9a-f]{6}$/i.test(R.skin || '') ? [R.skin, shade(R.skin)] : SKIN.light), B = BACK[R.back?.[1]] || BACK.night;
  const [style, hcol] = R.hair, [gk, g0, g1] = R.garb, acc = B[2];
  const ey = CY + l * .04, ex = w * .42, ny = CY + l * .78;
  const plate = opts.plate !== false;
  const defs = `<defs>
    <radialGradient id="${P}bg" cx="45%" cy="38%" r="75%"><stop offset="0" stop-color="${B[0]}"/><stop offset="1" stop-color="${B[1]}"/></radialGradient>
    <radialGradient id="${P}glow"><stop offset="0" stop-color="${acc}" stop-opacity=".55"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
    <linearGradient id="${P}skin" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="${skin[0]}"/><stop offset=".55" stop-color="${skin[0]}"/><stop offset="1" stop-color="${skin[1]}"/></linearGradient>
    <linearGradient id="${P}cloth" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
    <radialGradient id="${P}vig" cx="50%" cy="45%" r="62%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
    <radialGradient id="${P}eye"><stop offset="0" stop-color="${R.eyes || '#000'}" stop-opacity=".9"/><stop offset="1" stop-color="${R.eyes || '#000'}" stop-opacity="0"/></radialGradient>
    <clipPath id="${P}oval"><ellipse cx="${CX}" cy="${H / 2 - 14}" rx="184" ry="230"/></clipPath>
    <clipPath id="${P}headclip"><path d="${headPath(w, l, jaw)}"/></clipPath>
    <clipPath id="${P}jaw"><rect x="0" y="${f(CY + l * .35)}" width="${W}" height="${H}"/></clipPath>
    <filter id="${P}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${hash(id) % 97}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0"/></filter>
  </defs>`;
  // the face's features
  const brows = R.brows === 'sharp'
    ? [-1, 1].map(s => `<path d="M${f(CX + s * (ex - 18))} ${f(ey - 16)} L${f(CX + s * (ex + 16))} ${f(ey - 24)}" stroke="${hcol}" stroke-width="5" stroke-linecap="round"/>`).join('')
    : [-1, 1].map(s => `<path d="M${f(CX + s * (ex - 16))} ${f(ey - 17)} Q${f(CX + s * ex)} ${f(ey - 24)} ${f(CX + s * (ex + 16))} ${f(ey - 18)}" stroke="${style === 'cowl' ? '#5a5048' : hcol}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('');
  const eyes = [-1, 1].map(s => { const x = CX + s * ex;
    return `<ellipse cx="${f(x)}" cy="${f(ey - 2)}" rx="20" ry="12" fill="${skin[1]}" opacity=".35"/>
      <path d="M${f(x - 13)} ${f(ey)} Q${f(x)} ${f(ey - 9)} ${f(x + 13)} ${f(ey)} Q${f(x)} ${f(ey + 6)} ${f(x - 13)} ${f(ey)} Z" fill="${R.eyes ? '#120808' : '#f2ece4'}"/>
      <circle cx="${f(x + s * -1)}" cy="${f(ey - 1)}" r="4.6" fill="${R.eyes || '#2a1c14'}"/>${R.eyes ? `<circle cx="${f(x)}" cy="${f(ey - 1)}" r="16" fill="url(#${P}eye)"/>` : ''}<circle cx="${f(x + 1.5)}" cy="${f(ey - 2.5)}" r="1.3" fill="#fff" opacity=".9"/>
      <path d="M${f(x - 14)} ${f(ey - 1)} Q${f(x)} ${f(ey - 11)} ${f(x + 14)} ${f(ey - 1)}" stroke="#1a0e0a" stroke-width="2.2" fill="none"/>`; }).join('');
  const longNose = R.nose === 'long';
  const nose = `<path d="M${CX + 3} ${f(ey + 2)} C${CX + 10} ${f(CY + l * .3)} ${CX + (longNose ? 20 : 14)} ${f(CY + l * (longNose ? .56 : .42))} ${CX + 4} ${f(CY + l * (longNose ? .54 : .44))}" stroke="${skin[1]}" stroke-width="3" fill="none" opacity=".75"/>
    <path d="M${CX - 12} ${f(CY + l * .44)} Q${CX - 4} ${f(CY + l * .49)} ${CX + 2} ${f(CY + l * .45)}" stroke="${skin[1]}" stroke-width="2" fill="none" opacity=".6"/>`;
  const my = CY + l * .64;
  const mouth = `<path d="M${CX - 18} ${f(my)} Q${CX} ${f(my + (R.mark === 'smile' ? 6 : 2))} ${CX + 18} ${f(my - 1)}" stroke="#4a1e1a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M${CX - 10} ${f(my + 7)} Q${CX} ${f(my + 10)} ${CX + 10} ${f(my + 7)}" stroke="#fff" stroke-width="1.6" fill="none" opacity=".25"/>`;
  const beard = !R.beard ? '' : R.beardStyle === 'moustache'
    ? `<path d="M${CX - 34} ${f(my - 2)} Q${CX - 16} ${f(my - 16)} ${CX} ${f(my - 8)} Q${CX + 16} ${f(my - 16)} ${CX + 34} ${f(my - 2)} Q${CX + 16} ${f(my - 6)} ${CX} ${f(my - 3)} Q${CX - 16} ${f(my - 6)} ${CX - 34} ${f(my - 2)} Z" fill="${R.beard}"/>`
    : `<path d="M${f(CX - w + 2)} ${f(CY + l * .15)} C${f(CX - w + 4)} ${f(CY + l * .9)} ${CX - 20} ${f(CY + l * 1.22)} ${CX} ${f(CY + l * 1.24)} C${CX + 20} ${f(CY + l * 1.22)} ${f(CX + w - 4)} ${f(CY + l * .9)} ${f(CX + w - 2)} ${f(CY + l * .15)} C${f(CX + w - 10)} ${f(CY + l * .6)} ${CX + 26} ${f(my - 10)} ${CX} ${f(my - 6)} C${CX - 26} ${f(my - 10)} ${f(CX - w + 10)} ${f(CY + l * .6)} ${f(CX - w + 2)} ${f(CY + l * .15)} Z M${CX - 14} ${f(my - 1)} Q${CX} ${f(my + 6)} ${CX + 14} ${f(my - 1)} Q${CX} ${f(my + 12)} ${CX - 14} ${f(my - 1)} Z" fill="${R.beard}" fill-rule="evenodd"/>`;
  const neck = `<path d="M${f(CX - w * .46)} ${f(CY + l * .55)} L${f(CX - w * .5)} ${f(ny + 44)} Q${CX} ${f(ny + 60)} ${f(CX + w * .5)} ${f(ny + 44)} L${f(CX + w * .46)} ${f(CY + l * .55)} Z" fill="url(#${P}skin)"/><path d="M${f(CX - w * .46)} ${f(CY + l * .8)} Q${CX} ${f(CY + l * 1.05)} ${f(CX + w * .46)} ${f(CY + l * .8)}" fill="none" stroke="#000" stroke-width="10" opacity=".2"/>`;
  const ears = [-1, 1].map(s => R.ears === 'pointed'   // an elf's (or a half-elf's): long and swept back
    ? `<path d="M${f(CX + s * (w - 6))} ${f(ey - 4)} L${f(CX + s * (w + 30))} ${f(ey - 40)} L${f(CX + s * (w - 2))} ${f(ey + 26)} Z" fill="${s < 0 ? skin[0] : skin[1]}"/>`
    : `<ellipse cx="${f(CX + s * (w - 2))}" cy="${f(ey + 10)}" rx="9" ry="17" fill="${s < 0 ? skin[0] : skin[1]}"/>`).join('');
  const head = `${ears}<path d="${headPath(w, l, jaw)}" fill="url(#${P}skin)"/>
    <path d="${headPath(w, l, jaw)}" fill="none" stroke="${acc}" stroke-width="3" opacity=".45" clip-path="url(#${P}rim)"/>
    <ellipse cx="${f(CX - w * .5)}" cy="${f(CY + l * .3)}" rx="${f(w * .22)}" ry="${f(l * .12)}" fill="#e06a5a" opacity=".12"/>`;
  const cowlHood = gk === 'cowl'
    ? `<path d="M${CX - w - 46} ${H} C${CX - w - 60} ${f(CY + l * .2)} ${CX - w - 30} ${f(CY - l * 1.5)} ${CX} ${f(CY - l * 1.5)} C${CX + w + 30} ${f(CY - l * 1.5)} ${CX + w + 60} ${f(CY + l * .2)} ${CX + w + 46} ${H} L${CX + w + 8} ${H} C${CX + w + 16} ${f(CY + l * .5)} ${CX + w + 10} ${f(CY - l * 1.06)} ${CX} ${f(CY - l * 1.1)} C${CX - w - 10} ${f(CY - l * 1.06)} ${CX - w - 16} ${f(CY + l * .5)} ${CX - w - 8} ${H} Z" fill="${g0}"/>
       <path d="M${CX - w - 8} ${H} C${CX - w - 16} ${f(CY + l * .5)} ${CX - w - 10} ${f(CY - l * 1.06)} ${CX} ${f(CY - l * 1.1)}" stroke="#000" stroke-width="10" fill="none" opacity=".35"/>
       <path d="M${CX + w + 8} ${H} C${CX + w + 16} ${f(CY + l * .5)} ${CX + w + 10} ${f(CY - l * 1.06)} ${CX} ${f(CY - l * 1.1)}" stroke="#000" stroke-width="18" fill="none" opacity=".45"/>`
    : '';
  const crown = R.crown === 'horns'   // a tiefling's (or anyone's): two horns sweeping back from the brow
    ? [-1, 1].map(s => `<path d="M${f(CX + s * w * .45)} ${f(CY - l * .78)} C${f(CX + s * w * .9)} ${f(CY - l * 1.5)} ${f(CX + s * (w + 40))} ${f(CY - l * 1.3)} ${f(CX + s * (w + 46))} ${f(CY - l * .7)} C${f(CX + s * (w + 20))} ${f(CY - l * 1.02)} ${f(CX + s * w * .8)} ${f(CY - l * 1.0)} ${f(CX + s * w * .7)} ${f(CY - l * .62)} Z" fill="${R.hornCol || '#2a2224'}" stroke="#000" stroke-opacity=".4" stroke-width="2"/>`).join('')
    : R.crown === 'flowers'
    ? Array.from({ length:9 }, (_, i) => { const a = Math.PI * (1.08 + i * .105), x = CX + Math.cos(a) * (w + 6), y = CY - l * .35 + Math.sin(a) * (l * .78);
        const c = ['#f8e0f0', '#f0c040', '#ffffff', '#e8a0c8'][i % 4]; return `<g transform="translate(${f(x)} ${f(y)})">${[0, 1, 2, 3, 4].map(p => `<ellipse cx="0" cy="-6" rx="4" ry="7" fill="${c}" transform="rotate(${p * 72})"/>`).join('')}<circle r="3" fill="#c87a10"/></g>`; }).join('')
    : '';
  const title = esc(R.title || ''), name = esc(R.name || id);
  const nameplate = plate ? `<g><path d="M70 ${H - 64} L330 ${H - 64} L346 ${H - 40} L330 ${H - 16} L70 ${H - 16} L54 ${H - 40} Z" fill="#1a120a" stroke="#c8a060" stroke-width="2.5"/>
      <text x="${CX}" y="${H - 40}" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-size="${name.length > 16 ? 17 : name.length > 14 ? 19 : 23}" letter-spacing="${name.length > 16 ? 1 : 2}" fill="#f2deb0">${name.toUpperCase()}</text>
      ${title ? `<text x="${CX}" y="${H - 23}" text-anchor="middle" font-family="'Cormorant Garamond',Georgia,serif" font-style="italic" font-size="13" fill="#c8b088">${title}</text>` : ''}</g>` : '';
  const ww = opts.w || W, hh = opts.h || Math.round(ww * H / W);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${ww}" height="${hh}" role="img" aria-label="${name}">${defs}
    <clipPath id="${P}rim"><rect x="${CX + 10}" y="0" width="${W}" height="${H}"/></clipPath>
    <rect width="${W}" height="${H}" fill="#0a0806"/>
    <g clip-path="url(#${P}oval)">
      ${backdrop(R.back?.[0], B, P)}
      ${hairBack(style, hcol, w, l)}
      ${garb(gk, g0, g1, w, l, P)}
      ${neck}${head}
      ${R.mark === 'stubble' || R.mark === 'burns' || R.mark === 'rot' ? '' : ''}
      ${eyes}${brows}${nose}${mouth}${beard}
      ${mark(R.mark, w, l, skin, P)}
      ${hairFront(style, hcol, w, l, P)}${cowlHood}${crown}
      ${prop(R.prop, l, g1)}
      <rect width="${W}" height="${H}" fill="url(#${P}vig)"/>
      <rect width="${W}" height="${H}" filter="url(#${P}grain)" opacity=".12" style="mix-blend-mode:overlay"/>
    </g>
    <ellipse cx="${CX}" cy="${H / 2 - 14}" rx="184" ry="230" fill="none" stroke="#c8a060" stroke-width="5"/>
    <ellipse cx="${CX}" cy="${H / 2 - 14}" rx="191" ry="237" fill="none" stroke="#5a4020" stroke-width="3"/>
    <circle cx="${CX}" cy="${H / 2 - 251}" r="9" fill="${acc}" stroke="#c8a060" stroke-width="3"/>
    ${nameplate}
  </svg>`;
}
