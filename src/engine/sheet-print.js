// 🖨 A hero's sheet to print for the real table: one Letter page with the painted portrait, the six scores in shields,
// armour, hit points with a row of boxes to tick, speed and initiative; saves and skills with their proficiency dots;
// attacks; spell slots as bubbles to fill in and the spells by level; features; what they carry; and the Session 0
// answers (who they'd go back for, why they came) at the foot. Pure: strings only, from engine/hero.js.
import { ABILITIES, SKILLS } from '../data/srd.js';
import { heroStats, heroAttacks, heroSpells, heroResources } from './hero.js';
import { heroCameoSVG } from './hero-portrait.js';
import { heroLook } from './look.js';
import { migrateSheet } from './inventory.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
const sgn = n => `${n >= 0 ? '+' : ''}${n}`;
const FULL = { Str:'Strength', Dex:'Dexterity', Con:'Constitution', Int:'Intelligence', Wis:'Wisdom', Cha:'Charisma' };

// a score in a little heater shield: the modifier big, the score under it
function shield(a, score, m){
  return `<svg class="sh" viewBox="0 0 80 92" width="62" height="71" role="img" aria-label="${FULL[a]} ${score}"><path d="M6 6 H74 V44 Q74 74 40 88 Q6 74 6 44 Z" fill="#f6ecd8" stroke="#3a2a1e" stroke-width="3"/>`
    + `<path d="M12 12 H68 V44 Q68 68 40 80 Q12 68 12 44 Z" fill="none" stroke="#b08a52" stroke-width="1.5"/>`
    + `<text x="40" y="26" font-size="10" text-anchor="middle" fill="#6a5a4a" letter-spacing="1">${a.toUpperCase()}</text>`
    + `<text x="40" y="54" font-size="26" text-anchor="middle" fill="#1a1410">${sgn(m)}</text>`
    + `<circle cx="40" cy="70" r="10" fill="#fff" stroke="#3a2a1e" stroke-width="1.5"/><text x="40" y="74" font-size="11" text-anchor="middle" fill="#1a1410">${score}</text></svg>`;
}
// a big number in a frame (armour class gets a shield's outline)
const stat = (label, val, ac) => `<div class="st">${ac ? `<svg viewBox="0 0 60 66" width="54" height="59"><path d="M4 4 H56 V30 Q56 52 30 62 Q4 52 4 30 Z" fill="#fff" stroke="#3a2a1e" stroke-width="3"/><text x="30" y="40" font-size="22" text-anchor="middle" fill="#1a1410">${esc(val)}</text></svg>` : `<b>${esc(val)}</b>`}<span>${label}</span></div>`;
const dots = (n, cls = 'bub') => `<span class="${cls}">${'<i></i>'.repeat(Math.max(0, Math.min(20, n | 0)))}</span>`;

export function heroSheetHTML(sheet){
  if (!sheet || !sheet.cls) return '';
  const h = migrateSheet(sheet), st = heroStats(h), atks = heroAttacks(h, st), spells = heroSpells(h, st), res = heroResources(h, st);
  const name = esc(h.name || 'Hero'), look = h.look || heroLook(h);
  const portrait = heroCameoSVG(look, { name:h.name || 'Hero', id:h.id || h.name || 'hero' }, { plate:false });
  const line = `${esc(h.sp || '')}${h.spOpt ? ` (${esc(h.spOpt)})` : ''} ${esc(h.cls)} ${st.L}${st.sub ? ` · ${esc(st.sub)}` : ''}${h.bg ? ` · ${esc(h.bg)}` : ''}`;
  const hpBoxes = Math.min(60, st.hp);
  const prof = a => `<i class="pd${st.C.sv.includes(a) ? ' on' : ''}"></i>`;
  const saves = ABILITIES.map(a => `<li>${prof(a)}<b>${sgn(st.saves[a])}</b> ${FULL[a]}</li>`).join('');
  const skills = Object.entries(SKILLS).map(([s, a]) => `<li><i class="pd${st.prof.has(s) ? ' on' : ''}${st.expert.has(s) ? ' ex' : ''}"></i><b>${sgn(st.skills[s])}</b> ${esc(s)} <small>${a}</small></li>`).join('');
  const attacks = atks.length ? `<table class="atk"><tr><th>Attack</th><th>Hit</th><th>Damage</th></tr>${atks.slice(0, 8).map(x => `<tr><td>${esc(x.n)}</td><td>${sgn(+x.b || 0)}</td><td>${esc(x.d)} ${esc(x.t || '')}</td></tr>`).join('')}</table>` : '<p class="dim">No attacks yet.</p>';
  const slotRows = [
    ...(st.slots || []).map((n, i) => n ? `<li><b>Level ${i + 1}</b> ${dots(n)}</li>` : '').filter(Boolean),
    ...(st.pact ? [`<li><b>Pact, level ${st.pact.l}</b> ${dots(st.pact.n)}</li>`] : []),
  ].join('');
  const byLevel = {}; for (const s of spells) (byLevel[s.l] ||= []).push(s.n);
  const spellList = Object.keys(byLevel).sort((a, b) => a - b).map(l => `<li><b>${+l === 0 ? 'Cantrips' : `Level ${l}`}:</b> ${byLevel[l].map(esc).join(', ')}</li>`).join('');
  const magic = st.castAb ? `<section><h3>Spells <small>save DC ${st.dc} · attack ${sgn(st.spAtk)} · ${FULL[st.castAb]}</small></h3>${slotRows ? `<ul class="slots">${slotRows}</ul>` : ''}${spellList ? `<ul class="spl">${spellList}</ul>` : '<p class="dim">No spells chosen yet.</p>'}</section>` : '';
  const uses = res.filter(r => !r.slot && r.max > 0 && r.max <= 20).map(r => `<li><b>${esc(r.n)}</b> ${dots(r.max)} <small>${r.rest === 'short1' || r.rest === 'short' ? 'short rest' : 'long rest'}</small></li>`).join('');
  const features = st.features.map(f => `<li>${esc(f)}</li>`).join('');
  const inv = (h.inv || []).map(i => `${esc(i.n)}${i.qty > 1 ? ` ×${i.qty}` : ''}`).join(', ');
  const coins = Object.entries(h.coins || {}).filter(([, v]) => v > 0).map(([k, v]) => `${v} ${k}`).join(', ');
  const asks = [['Who they would go back for', h.goBackFor], ['Why they came', h.why], ['What shames them', h.ashamed], ['The smell of home', h.homeSmell]].filter(([, v]) => v && String(v).trim());
  return `<article class="hs"><header><div class="pt">${portrait}</div><div class="nm"><h1>${name}</h1><p>${line}</p>${h.player ? `<p class="dim">played by ${esc(h.player)}</p>` : ''}`
    + `<div class="stats">${stat('Armour', st.ac, true)}${stat('Speed', `${st.spd} ft`)}${stat('Initiative', sgn(st.init))}${stat('Proficiency', sgn(st.pb))}${stat('Passive Perception', st.passive)}</div></div></header>`
    + `<div class="abil">${ABILITIES.map(a => shield(a, st.sc[a], st.M(a))).join('')}</div>`
    + `<section class="hp"><h3>Hit points <small>most ${st.hp} · hit dice ${st.L} d${st.C.hd}</small></h3><div class="hpline"><span>Now <em></em></span><span>Temporary <em></em></span><span>Death saves ${dots(3, 'bub ok')} ${dots(3, 'bub no')}</span></div>${st.hp <= 60 ? `<div class="hpb">${'<i></i>'.repeat(hpBoxes)}</div><p class="dim">Tick a box for each point lost.</p>` : ''}</section>`
    + `<div class="cols"><div><section><h3>Saves</h3><ul class="sk">${saves}</ul></section><section><h3>Skills</h3><ul class="sk">${skills}</ul></section></div>`
    + `<div><section><h3>Attacks</h3>${attacks}</section>${magic}${uses ? `<section><h3>Uses</h3><ul class="slots">${uses}</ul></section>` : ''}<section><h3>Features</h3><ul class="ft">${features || '<li class="dim">None yet.</li>'}</ul></section>`
    + `<section><h3>Carried</h3><p>${inv || '<span class="dim">Nothing yet.</span>'}${coins ? `<br><small>${coins}</small>` : ''}</p></section></div></div>`
    + (asks.length ? `<footer>${asks.map(([k, v]) => `<p><b>${k}:</b> ${esc(String(v).slice(0, 220))}</p>`).join('')}</footer>` : '')
    + `</article>`;
}

export const SHEET_CSS = `
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
  @page{size:letter portrait;margin:10mm}
  body{font:11.5px/1.3 Georgia,serif;color:#1a1410;margin:0;background:#fff}
  .hs{width:190mm;margin:0 auto 8mm;padding:6mm 7mm;border:2px solid #3a2a1e;background:#fdf8ee;page-break-after:always;break-after:page;position:relative}
  .hs::before{content:"";position:absolute;inset:2.5mm;border:1px solid #c9a46a;pointer-events:none}
  header{display:flex;gap:5mm;align-items:stretch}
  .pt{flex:0 0 36mm;height:44mm;border:2px solid #3a2a1e;border-radius:3mm;overflow:hidden;background:#15100d}
  .pt svg{width:100%;height:100%;display:block}
  .nm{flex:1} h1{font-size:26px;margin:0;font-variant:small-caps;letter-spacing:.04em} .nm p{margin:1mm 0}
  .stats{display:flex;gap:3mm;margin-top:3mm;align-items:flex-end}
  .st{display:flex;flex-direction:column;align-items:center;min-width:17mm} .st b{font-size:20px;font-weight:normal;border:2px solid #3a2a1e;border-radius:2mm;padding:1mm 2mm;background:#fff;min-width:14mm;text-align:center}
  .st span{font-size:9px;color:#6a5a4a;text-transform:uppercase;letter-spacing:.06em;text-align:center}
  .abil{display:flex;justify-content:space-between;margin:3mm 0 1mm} .sh text{font-family:Georgia,serif}
  h3{font-size:11.5px;text-transform:uppercase;letter-spacing:.1em;margin:2.4mm 0 1mm;border-bottom:1px solid #b08a52;color:#3a2a1e} h3 small{text-transform:none;letter-spacing:0;color:#6a5a4a;font-weight:normal;float:right}
  .hpline{display:flex;gap:6mm;align-items:center} .hpline em{display:inline-block;width:18mm;height:7mm;border:1.5px solid #3a2a1e;border-radius:1.5mm;vertical-align:middle;background:#fff}
  .hpb{display:flex;flex-wrap:wrap;gap:1mm;margin-top:1.5mm} .hpb i{width:3.6mm;height:3.6mm;border:1px solid #6a5a4a;background:#fff}
  .cols{display:grid;grid-template-columns:62mm 1fr;gap:6mm}
  ul{list-style:none;margin:0;padding:0} .sk li{padding:.3mm 0} .sk b{display:inline-block;width:8mm;text-align:right;margin-right:1.5mm;font-weight:normal} .sk small{color:#8a7a68}
  .pd{display:inline-block;width:2.6mm;height:2.6mm;border-radius:50%;border:1px solid #3a2a1e;vertical-align:middle;background:#fff} .pd.on{background:#3a2a1e} .pd.ex{box-shadow:0 0 0 1px #fdf8ee,0 0 0 2px #3a2a1e}
  .bub i{display:inline-block;width:3.4mm;height:3.4mm;border-radius:50%;border:1.2px solid #3a2a1e;margin-right:.8mm;vertical-align:middle;background:#fff}
  .bub.ok i{border-color:#3a6a3a} .bub.no i{border-color:#8a2a2a}
  .slots li{padding:.5mm 0} .slots b{display:inline-block;min-width:24mm;font-weight:normal}
  .spl li,.ft li{padding:.3mm 0} .ft{columns:2;column-gap:5mm;font-size:11px}
  table.atk{width:100%;border-collapse:collapse} .atk th{text-align:left;font-size:10px;color:#6a5a4a;font-weight:normal;border-bottom:1px solid #c9a46a} .atk td{padding:.6mm 0;border-bottom:1px dotted #d8c8a8}
  footer{margin-top:4mm;border-top:1px solid #b08a52;padding-top:2mm;font-size:11px} footer p{margin:.6mm 0}
  .dim{color:#8a7a68}
  @media print{.hs{margin:0}}
  @media screen{body{background:#5a4a3a;padding:8mm}}`;

/* Every sheet given, one to a page. */
export function heroSheetsPage(sheets){
  return (sheets || []).map(heroSheetHTML).filter(Boolean).join('');
}
