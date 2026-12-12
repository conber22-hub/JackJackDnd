// 🖨 Creature cards to print for the real table: a quarter-Letter card for each kind of creature on this floor, four
// to a page, to cut apart and keep behind the screen. The front: the creature painted at the top (creature-art.js),
// its name, size and kind, and challenge; armour in a shield, hit points (the average and the dice), speed and
// initiative; the six scores; saves, senses and what it shrugs off; its attacks with to-hit and damage; and a row of
// wound boxes for up to four of them. When it has more to say than fits (traits, legendary resistance, reshapes),
// a second card follows with all of it. Pure: strings only, from the bestiary's own fields.
import { avgDice } from '../util/core.js';
import { creatureSVG } from './creature-art.js';
import { placeArt } from './standee-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const sgn = n => `${n >= 0 ? '+' : ''}${n}`;
const ABS = ['Str', 'Dex', 'Con', 'Int', 'Wis', 'Cha'];
const SIZE_WORD = { 1:'Medium', 2:'Large', 3:'Huge', 4:'Gargantuan' };

// A trait from the bestiary may carry <b> for its name and a few HTML entities; keep the bold, escape everything else.
export function traitHTML(t){
  const plain = String(t ?? '').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  return esc(plain.replace(/<(?!\/?b>)[^>]*>/gi, '')).replace(/&lt;b&gt;/g, '<b>').replace(/&lt;\/b&gt;/g, '</b>');
}
const textLen = t => String(t ?? '').replace(/<[^>]*>/g, '').length;

// how hard it hits, by challenge, for the card's corner colour
function crBand(cr){
  const n = String(cr).includes('/') ? 0.5 : +cr || 0;
  return n >= 17 ? '#7a1010' : n >= 11 ? '#8a3a10' : n >= 5 ? '#7a5a10' : n >= 1 ? '#3a5a30' : '#4a5a6a';
}
const hpOf = b => {
  const dice = typeof b.hp === 'string' && /d/i.test(b.hp) ? b.hp : '';
  const avg = +b.hpAverage || (dice ? avgDice(dice) : +b.hp || 1);
  return { avg, dice };
};
function defLine(def){
  if (!def) return '';
  const part = (label, list) => (list && list.length ? `<b>${label}</b> ${list.map(esc).join(', ')}` : '');
  return [part('Resists', def.resist), part('Immune', def.immune), part('Vulnerable', def.vuln), part('Never', def.condImmune)].filter(Boolean).join(' · ');
}
// the saves it is good at: from the bestiary's saves, or the ability modifier where none are listed
function saveLine(b){
  const s = b.saves || {}, out = [];
  for (const a of ABS){ const v = s[a.toLowerCase()]; const m = b.stats ? Math.floor(((+b.stats[a] || 10) - 10) / 2) : null; if (v != null && m != null && v !== m) out.push(`${a} ${sgn(v)}`); }
  return out.join(', ');
}

// One creature as one or two cards. Returns { front, back } (back is '' when everything fits on the front).
export function creatureCards(b, { copies = 1 } = {}){
  if (!b || !b.name) return { front:'', back:'' };
  const name = esc(b.name), { avg, dice } = hpOf(b);
  const kind = esc(b.sizeText || `${SIZE_WORD[Math.round(+b.size || 1)] || 'Medium'} ${b.fam ? String(b.fam) : 'creature'}`);
  const art = creatureSVG({ ...b, cr:undefined }, { w:640, plate:false, lite:true });
  const plate = `<svg class="pl" viewBox="0 0 360 150" width="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${name}">${placeArt(art, 0, 0, 360, 150, '0 100 640 330')}</svg>`;
  const scores = b.stats ? `<div class="ab">${ABS.map(a => { const v = +b.stats[a] || 10, m = Math.floor((v - 10) / 2); return `<span><small>${a.toUpperCase()}</small><b>${sgn(m)}</b><i>${v}</i></span>`; }).join('')}</div>` : '';
  const sv = saveLine(b), dl = defLine(b.def);
  const senses = b.senses ? esc(b.senses) : (b.passive ? `Passive Perception ${+b.passive}` : '');
  const info = [sv ? `<b>Saves</b> ${esc(sv)}` : '', senses ? `<b>Senses</b> ${senses}` : '', dl].filter(Boolean).map(x => `<p>${x}</p>`).join('');
  const atks = (b.attacks || []).slice(0, 5);
  const atkRows = atks.length ? `<table class="at"><tr><th>Attack</th><th>Hit</th><th>Damage</th></tr>${atks.map(a => `<tr><td>${esc(a.n)}</td><td>${sgn(+a.b || 0)}</td><td>${esc(a.d)}${a.d && /d/i.test(a.d) ? ` <small>(${avgDice(a.d)})</small>` : ''} ${esc(a.t || '')}</td></tr>`).join('')}</table>` : '';
  const n = Math.max(1, Math.min(4, copies | 0));
  const boxes = Math.min(avg, 40);
  const wounds = `<div class="wd"><small>Wounds${avg > 40 ? ' (write the rest)' : ''}</small>${Array.from({ length:n }, (_, i) => `<div class="wr"><em>${n > 1 ? String.fromCharCode(65 + i) : ''}</em>${'<i></i>'.repeat(boxes)}</div>`).join('')}</div>`;
  const traits = (b.traits || []).map(traitHTML), specials = (b.specials || []).map(s => esc(s.n)).filter(Boolean);
  const more = traits.reduce((s, t) => s + textLen(t), 0);
  const fitsFront = more <= 240 && traits.length <= 3;
  const traitList = `${traits.map(t => `<li>${t}</li>`).join('')}${specials.length ? `<li><b>Can also:</b> ${specials.join(', ')}</li>` : ''}`;
  const head = `<header style="border-color:${crBand(b.cr)}"><h2>${name}</h2><p>${kind}</p><span class="cr" style="background:${crBand(b.cr)}">CR ${esc(b.cr ?? '?')}</span></header>`;
  const nums = `<div class="nm"><span class="ac"><svg viewBox="0 0 40 44" width="34" height="37"><path d="M3 3 H37 V20 Q37 35 20 41 Q3 35 3 20 Z" fill="#fff" stroke="#3a2a1e" stroke-width="2.5"/><text x="20" y="27" font-size="15" text-anchor="middle" fill="#1a1410">${esc(b.ac)}</text></svg><small>Armour</small></span>`
    + `<span><b>${avg}</b><small>Hit points${dice ? ` · ${esc(dice)}` : ''}</small></span><span><b>${esc(b.spd || `${b.speed || 30} ft.`)}</b><small>Speed</small></span><span><b>${sgn(+b.init || 0)}</b><small>Initiative</small></span></div>`;
  const front = `<article class="cc">${head}${plate}${nums}${scores}${info}${atkRows}${fitsFront && traitList ? `<ul class="tr">${traitList}</ul>` : ''}${!fitsFront ? '<p class="see">More on its second card.</p>' : ''}${wounds}</article>`;
  const back = fitsFront ? '' : `<article class="cc bk${more > 2100 ? ' dense' : ''}">${head}<ul class="tr">${traitList}</ul></article>`;
  return { front, back };
}

// The kinds of creature among these tokens (heroes left out), one each, with how many of that kind are standing.
export function creatureCardList(tokens, best = {}){
  const out = new Map();
  for (const t of tokens || []){
    if (!t || t.kind !== 'monster' || t.dead) continue;
    const b = best[t.bid] || (t.name ? { id:t.bid || t.name, name:t.name, ac:t.ac, hp:t.maxHp || t.hp, cr:t.cr, attacks:t.attacks, size:t.size } : null);
    if (!b) continue;
    const k = b.id || b.name;
    if (out.has(k)) out.get(k).copies++; else out.set(k, { b, copies:1 });
  }
  return [...out.values()];
}

export const CARD_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{font:9.5px/1.3 Georgia,serif;color:#1a1410;margin:0}
  .intro{margin:8mm 10mm 4mm;font-size:12px;color:#5a4a3a} .intro h1{font-size:17px;margin:0 0 2px;color:#1a1410}
  .grid{display:grid;grid-template-columns:4.25in 4.25in;grid-auto-rows:5.5in;width:8.5in}
  .cc{width:4.25in;height:5.5in;padding:.16in .2in;border:1px dashed #b8a890;overflow:hidden;background:#fbf5e8;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column;gap:3px}
  header{position:relative;border-bottom:2.5px solid;padding:0 46px 2px 0} h2{font-size:15px;margin:0;line-height:1.1} header p{margin:0;font-style:italic;color:#6a5a4a;font-size:9px}
  .cr{position:absolute;right:0;top:0;color:#fff;border-radius:3px;padding:2px 5px;font-size:10px;font-weight:bold}
  .pl{display:block;border:1.5px solid #3a2a1e;border-radius:3px;height:1.45in;flex:none}
  .nm{display:flex;justify-content:space-between;align-items:center;gap:4px;border-bottom:1px solid #d8c8a8;padding-bottom:2px}
  .nm span{display:flex;flex-direction:column;align-items:center;text-align:center} .nm b{font-size:13px} .nm small{font-size:7.5px;color:#6a5a4a;text-transform:uppercase;letter-spacing:.4px}
  .ab{display:flex;justify-content:space-between} .ab span{display:flex;flex-direction:column;align-items:center;width:15%;border:1px solid #c8b898;border-radius:3px;background:#fff;padding:1px 0}
  .ab small{font-size:7px;color:#6a5a4a} .ab b{font-size:11px} .ab i{font-style:normal;font-size:7.5px;color:#6a5a4a}
  .cc p{margin:0} .see{color:#7a1010;font-style:italic}
  .at{width:100%;border-collapse:collapse} .at th{text-align:left;font-size:7.5px;text-transform:uppercase;color:#6a5a4a;border-bottom:1px solid #c8b898} .at td{padding:1px 2px;border-bottom:1px dotted #d8c8a8}
  .tr{margin:0;padding-left:12px} .tr li{margin:1px 0} .bk .tr{font-size:9px} .dense .tr{font-size:7.8px;line-height:1.22}
  .wd{margin-top:auto} .wd small{font-size:7.5px;text-transform:uppercase;color:#6a5a4a;letter-spacing:.4px} .wr{display:flex;flex-wrap:wrap;gap:1.5px;align-items:center;margin-top:1px}
  .wr em{font-style:normal;font-weight:bold;width:10px} .wr i{width:7px;height:7px;border:1px solid #5a4a3a;background:#fff;display:inline-block}
  @page{size:letter;margin:0} @media print{.intro{display:none}}`;

// The page: every card in a 2 by 2 grid per Letter sheet, with a line on how to cut them.
export function creatureCardsPage(entries, { title = 'Creature cards' } = {}){
  const cards = [];
  for (const { b, copies } of entries || []){ const c = creatureCards(b, { copies }); if (c.front) cards.push(c.front); if (c.back) cards.push(c.back); }
  if (!cards.length) return '';
  return `<div class="intro"><h1>${esc(title)}</h1>Cut along the dashed lines. Each creature has a card with its numbers and attacks, and a second card when it has more to tell. Tick a wound box for each point of damage, one row for each of them on the board.</div><div class="grid">${cards.join('')}</div>`;
}
