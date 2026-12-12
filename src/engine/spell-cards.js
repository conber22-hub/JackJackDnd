// 🖨 Spell cards to print for the real table: a quarter-Letter card for every spell a hero knows, four to a page, so a
// player can lay their spells out in front of them. A dark band at the top holds the spell's glowing sigil
// (spell-sigil.js), its name, and its level and school; under it the casting time, range, components and duration,
// with concentration and ritual marked; then what the spell does and what it does with a higher slot, in the SRD
// 5.2.1 words the app already holds; and at the foot the hero's own spell save DC and attack bonus. Long spells get
// smaller type rather than a second card. Pure: strings only, from engine/hero.js.
import { heroStats, heroSpells } from './hero.js';
import { sigilSVG, sigilColour } from './spell-sigil.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const sgn = n => `${n >= 0 ? '+' : ''}${n}`;
const ORD = ['Cantrip', '1st level', '2nd level', '3rd level', '4th level', '5th level', '6th level', '7th level', '8th level', '9th level'];
const MAX_TEXT = 3000;

// the spell's words as paragraphs: escaped, its _italic_ run-in headings kept as italics, blank lines as breaks
export function spellTextHTML(text){
  let t = String(text ?? '').trim();
  if (t.length > MAX_TEXT) t = t.slice(0, t.lastIndexOf(' ', MAX_TEXT)) + ' …';
  return t.split(/\n\s*\n/).map(p => `<p>${esc(p.replace(/\s*\n\s*/g, ' ')).replace(/_([^_]{1,60})_/g, '<i>$1</i>').replace(/\*\*([^*]{1,60})\*\*/g, '<b>$1</b>')}</p>`).join('');
}

// One spell as a card. `hero` (optional) puts their name, save DC and spell attack at the foot.
export function spellCardHTML(sp, hero){
  if (!sp || !sp.n) return '';
  const col = sigilColour({ s:sp.school, ty:sp.ty, k:sp.k });
  const sigil = sigilSVG({ n:sp.n, s:sp.school, ty:sp.ty, l:sp.l, k:sp.k }, { w:64 });
  const lvl = ORD[Math.max(0, Math.min(9, sp.l | 0))];
  const conc = !!sp.conc || /concentration/i.test(sp.dur || ''), ritual = !!sp.ritual || /\britual\b/i.test(sp.time || '');
  const len = String(sp.text || '').length + String(sp.hl || '').length;
  const size = len > 2200 ? ' xs' : len > 1300 ? ' sm' : len < 650 ? ' lg' : '';
  const facts = [['Casting time', sp.time], ['Range', sp.range], ['Components', sp.comp], ['Duration', sp.dur]]
    .filter(([, v]) => v).map(([k, v]) => `<span><small>${k}</small>${esc(v)}</span>`).join('');
  const tags = [conc ? '<em class="cn">Concentration</em>' : '', ritual ? '<em class="rt">Ritual</em>' : '', sp.ty ? `<em style="border-color:${col}">${esc(sp.ty)}</em>` : ''].filter(Boolean).join('');
  const higher = sp.hl ? `<p class="hl"><b>${(sp.l | 0) === 0 ? 'Stronger later.' : 'With a higher slot.'}</b> ${esc(sp.hl)}</p>` : '';
  const foot = hero ? `<footer><b>${esc(hero.name)}</b>${hero.dc ? `<span>Save DC <b>${hero.dc}</b></span>` : ''}${hero.atk != null ? `<span>Spell attack <b>${sgn(hero.atk)}</b></span>` : ''}</footer>` : '';
  return `<article class="spc${size}"><header style="--c:${col}">${sigil}<div><h2>${esc(sp.n)}</h2><p>${lvl} · ${esc(sp.school || 'magic')}</p></div></header>`
    + `<div class="fx">${facts}</div>${tags ? `<div class="tg">${tags}</div>` : ''}<div class="tx">${spellTextHTML(sp.text)}${higher}</div>${foot}</article>`;
}

// Every spell a hero has, cantrips first, then by level and name, with their own numbers at the foot.
export function heroSpellCards(sheet){
  if (!sheet || !sheet.cls) return [];
  let st; try { st = heroStats(sheet); } catch { return []; }
  const list = heroSpells(sheet, st).slice().sort((a, b) => (a.l | 0) - (b.l | 0) || String(a.n).localeCompare(b.n));
  const hero = { name:sheet.name || 'Hero', dc:st.castAb ? st.dc : null, atk:st.castAb ? st.spAtk : null };
  return list.map(sp => spellCardHTML(sp, hero)).filter(Boolean);
}

export const SPELLCARD_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  body{font:9.5px/1.32 Georgia,serif;color:#1a1410;margin:0}
  .intro{margin:8mm 10mm 4mm;font-size:12px;color:#5a4a3a} .intro h1{font-size:17px;margin:0 0 2px;color:#1a1410}
  .grid{display:grid;grid-template-columns:4.25in 4.25in;grid-auto-rows:5.5in;width:8.5in}
  .spc{width:4.25in;height:5.5in;padding:.14in .18in;border:1px dashed #b8a890;overflow:hidden;background:#fbf5e8;break-inside:avoid;page-break-inside:avoid;display:flex;flex-direction:column;gap:4px}
  .spc header{display:flex;gap:8px;align-items:center;background:radial-gradient(circle at 34px 50%,#2a2030,#120c14 70%);border:1.5px solid var(--c);border-radius:5px;padding:4px 8px;color:#f4ead6}
  .spc header svg{flex:none} .spc h2{font-size:15px;margin:0;line-height:1.1;color:#fff} .spc header p{margin:1px 0 0;font-style:italic;color:#d8c8a8;font-size:9.5px}
  .fx{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;border-bottom:1px solid #d8c8a8;padding-bottom:3px}
  .fx span{display:flex;flex-direction:column} .fx small{font-size:7px;text-transform:uppercase;letter-spacing:.4px;color:#6a5a4a}
  .tg{display:flex;gap:4px;flex-wrap:wrap;align-items:flex-start} .tg em{font-style:normal;font-size:8px;border:1.2px solid #8a7a6a;border-radius:9px;padding:0 6px;text-transform:capitalize}
  .tg .cn{border-color:#7a1010;color:#7a1010} .tg .rt{border-color:#3a5a30;color:#3a5a30}
  .tx{flex:1;overflow:hidden} .tx p{margin:0 0 3px} .hl{border-top:1px dotted #c8b898;padding-top:2px}
  .lg .tx{font-size:11px;line-height:1.38} .sm .tx{font-size:8.2px;line-height:1.25} .xs .tx{font-size:7px;line-height:1.2}
  .spc footer{display:flex;justify-content:space-between;gap:6px;border-top:1.5px solid #3a2a1e;padding-top:2px;font-size:9px}
  @page{size:letter;margin:0} @media print{.intro{display:none}}`;

// The page: every card in a 2 by 2 grid per Letter sheet.
export function spellCardsPage(cards, { title = 'Spell cards' } = {}){
  if (!cards || !cards.length) return '';
  return `<div class="intro"><h1>${esc(title)}</h1>Cut along the dashed lines and lay your spells out in front of you. Turn a card face down when its slot is spent, if that helps you keep count.</div><div class="grid">${cards.join('')}</div>`;
}
