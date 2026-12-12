/* RESOURCES & RESTS — spell slots, class features and Hit Dice on a hero's token (t.resources are the
   maxima from the sheet, t.res what is left), spending them, and the party's short and long rests. */
import { state, log } from '../engine/state.js';
import { rollDice, esc, bus } from '../util/core.js';
import { showCard, toast } from '../ui/hud.js';
import { addCond } from './rules.js';
import { heal } from './combat.js';
import { runMech, restoreDrain, mechCtx, rotHooks } from './mechfx.js';
import { guessPlace } from './rest.js';
import { mechTempHp, tempGive } from '../engine/mech.js';
const restTemp = t => { if (!t.mechs?.length) return; const g = mechTempHp(t.mechs, 'rest', mechCtx(t)); if (g.n) t.thp = tempGive(t.thp, g.n); };
import { changed } from './session.js';
import { longRest as fearRest } from '../engine/horror.js';

const resOf = (t, id) => t.resources?.find(r => r.id === id);
export const left = (t, id) => t.res?.[id] ?? 0;

// When a sheet is updated, keep what was SPENT (a level-up's new slots and Hit Dice arrive full); new resources
// start full. oldMax: the maxima before the update (without it, what is left is kept, clamped).
export function fillResources(t, oldMax = null){
  if (!t.resources){ delete t.res; return; }
  const prev = t.res || {}; t.res = {};
  for (const r of t.resources){
    const spent = oldMax && r.id in prev && oldMax[r.id] != null ? Math.max(0, oldMax[r.id] - prev[r.id]) : null;
    t.res[r.id] = Math.max(0, Math.min(r.max, spent == null ? prev[r.id] ?? r.max : r.max - spent));
  }
}
export function adjustRes(t, id, delta){
  const r = resOf(t, id); if (!r) return;
  t.res[r.id] = Math.max(0, Math.min(r.max, left(t, id) + delta)); changed();
}

/* ---------- spell slots ---------- */
// The lowest slot that can cast a spell of this level (slots and pact slots both count).
export function slotFor(t, lvl){
  return (t.resources || []).filter(r => r.slot >= lvl && left(t, r.id) > 0).sort((a, b) => a.slot - b.slot || (a.id === 'pact') - (b.id === 'pact'))[0] || null;
}
// Spend what a spell costs. Tokens without a sheet (the default party, monsters) cast freely.
// Returns null when nothing is left to cast it with, else a note for the card.
// again: a sustained spell (Spiritual Weapon, Moonbeam…) — using it again on a later turn costs nothing.
const freeFor = (t, name) => (t.resources || []).find(r => r.free && name.startsWith(r.free) && left(t, r.id) > 0);
// The slot that would pay for a spell: the one at level `at` if asked for (upcasting), else the lowest that will do.
export function slotToUse(t, lvl, at = null){
  if (at && at > lvl){ const r = (t.resources || []).filter(r => r.slot === at && left(t, r.id) > 0).sort((a, b) => (a.id === 'pact') - (b.id === 'pact'))[0]; if (r) return r; }
  return slotFor(t, lvl);
}
// The slot levels a hero could cast a spell of this level with right now (for "cast it at level…").
export const slotLevels = (t, lvl) => [...new Set((t.resources || []).filter(r => r.slot >= lvl && left(t, r.id) > 0).map(r => r.slot))].sort((a, b) => a - b);
export function spendSpell(t, lvl, name = '', again = false, at = null){
  if (!lvl || !t.resources) return '';
  if (again && t.sustain === name) return `${name} is still going — no new slot`;
  const fr = !at || at <= lvl ? freeFor(t, name) : null;   // a free casting is at the spell's own level
  const note = fr ? (t.res[fr.id]--, `${fr.n.replace(/ \(.*\)$/, '')} — no slot (${t.res[fr.id]} left)`) : null;
  if (!fr){ const r = slotToUse(t, lvl, at); if (!r) return null; t.res[r.id]--; t.castAt = r.slot; if (again) t.sustain = name; return `${r.id === 'pact' ? `pact (level ${r.slot})` : `level ${r.slot}`} slot · ${t.res[r.id]} left`; }
  t.castAt = lvl;
  if (again) t.sustain = name;
  return note;
}
export const canCast = (t, lvl, name = '', again = false) => !lvl || !t.resources || (again && t.sustain === name) || !!freeFor(t, name) || !!slotFor(t, lvl);

/* ---------- class features ---------- */
// Use one charge of a feature. Lay on Hands goes to `target` (or the hero), everything else to the hero.
// The features that take a bonus action (Second Wind, Rage, Bardic Inspiration, Wild Shape): one of them, or a potion, a turn
export const BONUS_FEATS = new Set(['wind', 'rage', 'inspire', 'wild']);
export function useFeature(t, id, target = t){
  const r = resOf(t, id); if (!r || r.slot) return false;
  if (left(t, id) <= 0){ toast(`${t.name} has no ${r.n} left — a rest brings it back.`); return false; }
  const lines = []; let cost = 1;
  if (r.use === 'rage'){ addCond(t, 'raging', 10); lines.push(`Raging for up to a minute: half damage from bludgeoning, piercing and slashing; +${t.rageDmg || 2} damage on melee hits.`); }
  else if (r.use === 'secondwind' || r.use === 'hitdie'){
    if (t.dead){ toast(`${t.name} is down.`); return false; }
    const n = Math.max(1, rollDice(r.use === 'hitdie' ? `1d${r.die}${r.mod >= 0 ? '+' : ''}${r.mod}` : r.dice).total);
    heal(t, n); lines.push(`<b>+${n} HP</b> (${t.hp}/${t.maxHp})`);
  }
  else if (r.use === 'lay'){
    if (target.dead && target.kind === 'monster'){ toast(`${target.name} is beyond healing.`); return false; }
    cost = Math.min(5, left(t, id)); heal(target, cost);
    lines.push(`${esc(target.name)} <b>+${cost} HP</b>`);
  }
  else if (r.use === 'recover'){
    const got = recoverSlots(t, r); if (!got.length){ toast(`${t.name} has no spent slots to recover.`); return false; }
    lines.push(`Back: ${got.join(', ')}`);
  }
  else if (r.use === 'mech'){   // ⚙ a Calling's (engine/mech.js, game/mechfx.js)
    if (t.dead){ toast(`${t.name} is down.`); return false; }
    if (r.mech?.k === 'snare' && state.combat.active){ toast(`${r.n}: out of a fight. It takes ten minutes to rig.`); return false; }
    const got = runMech(t, r.mech || {}, target, heal); if (!got) return false; lines.push(...got);
  }
  else if (r.text) lines.push(esc(r.text));
  t.res[id] -= cost;
  bus.emit('feature', { t, id, n:r.n, target });   // (its name over them: ui/fightfx.js)
  showCard({ kind:'', feat:{ id, left:t.res[id], max:r.max }, title:`${t.name}: ${r.n}`, sub:`${t.res[id]} of ${r.max} left`, lines });   // 🛡 its crest, a bead for each use (engine/feat-crest.js)
  log(`${t.name} uses ${r.n}.`);
  changed(); return true;
}
function recoverSlots(t, r){
  const got = [];
  if (r.points){ const s = resOf(t, 'sorcery'); if (!s) return got; const n = Math.min(r.points, s.max - left(t, 'sorcery')); if (n > 0){ t.res.sorcery += n; got.push(`${n} Sorcery Point${n > 1 ? 's' : ''}`); } return got; }
  // Magical Cunning brings back half the pact slots; Eldritch Master (Warlock 20) all of them
  if (r.pact){ const p = resOf(t, 'pact'); if (!p) return got; const n = Math.min(r.pact === 'all' ? p.max : Math.ceil(p.max / 2), p.max - left(t, 'pact')); if (n > 0){ t.res.pact += n; got.push(`${n} pact slot${n > 1 ? 's' : ''}`); } return got; }
  let budget = r.lv || 1;
  for (const s of (t.resources || []).filter(s => s.slot && s.slot < 6 && s.id !== 'pact').sort((a, b) => b.slot - a.slot)){   // Arcane Recovery: nothing of level 6 or higher
    while (s.slot <= budget && left(t, s.id) < s.max){ t.res[s.id]++; budget -= s.slot; got.push(`a level ${s.slot} slot`); }
  }
  return got;
}

/* ---------- rests ---------- */
const party = () => state.tokens.filter(t => t.kind === 'pc' && !t.flags?.gone);
// 🌙 the rest's picture (engine/rest-art.js): where they likely are, everyone in their own colour, sitting or asleep
function restArt(list, mode){
  const who = (list || []).filter(t => !t.dead), col = who.map(t => /^#[0-9a-f]{6}$/i.test(t.color || '') ? t.color : '');
  let k = 'camp'; try { k = guessPlace(); } catch { /* no floor yet */ }
  return { k, s:who.length, w:0, c:'', col, m:mode };
}
export function shortRest(list = party()){
  for (const t of list) for (const r of t.resources || []){
    if (r.rest === 'short') t.res[r.id] = r.max;
    else if (r.rest === 'short1') t.res[r.id] = Math.min(r.max, left(t, r.id) + 1);
  }
  for (const t of list){ if (t.ward?.max > 0) t.ward = { ...t.ward, now:t.ward.max, hit:false }; restTemp(t); }   // ⛨ whole again; ⚙ a Calling's after-rest temporary hit points
  showCard({ kind:'', title:'A short rest', sub:'An hour', rest:restArt(list, 'short'), flair:'Bandages, a pipe, a whetstone. Nobody quite sleeps.', lines:[`Short-rest features are back (one charge of the one-a-rest ones). Spend ${(list || []).some(t => t.calling) ? 'rest dice' : 'Hit Dice'} from each hero\'s card to heal.`] });
  log('The party takes a short rest.'); changed();
}
export function longRest(list = party(), quiet = false){
  for (const t of list){
    if (t.dead) continue;                      // the fallen don't rest; they need raising first
    restoreDrain(t);   // (what the rot drained comes back first: game/mechfx.js)
    t.hp = t.maxHp; t.flags.bloodied = false; delete t.sustain;
    if (t.ward?.max > 0) t.ward = { ...t.ward, now:t.ward.max, hit:false };   // ⛨ (engine/mech.js)
    delete t.thp; restTemp(t);   // (temporary hit points end with a long rest; a Calling's may come with it)
    t.conds = (t.conds || []).filter(c => c.n === 'seeded');
    if (t.exhaustion) t.exhaustion > 1 ? t.exhaustion-- : delete t.exhaustion;   // a long rest: one level of exhaustion less
    for (const r of t.resources || []) t.res[r.id] = r.max;
    // 😱 fear's short marks fade with sleep; a quiet night eases one point of stress (engine/horror.js)
    const holder = state.characters?.[t.charId] || t;
    if (holder.horror) holder.horror = fearRest({ horror:holder.horror }, { safe:true }).horror;
  }
  if (!quiet) for (const t of list) if (!t.dead && t.seepMarks > 0) rotHooks.speak?.(t, 'rest');   // ☣ the Chorus, in the quiet after (game/rot.js)
  if (state.campaign) state.campaign.lastRestId = `rest-${Date.now().toString(36)}`;   // 🔥 the fire's scenes key on the rest (ui/ledger.js)
  for (const t of state.tokens) delete t.lres;   // a new day: Legendary Resistance comes back too
  if (!quiet) showCard({ kind:'', title:'A long rest', sub:'Eight hours', rest:restArt(list, 'long'), flair:'They sleep, after a fashion. In Barovia the dreams are not entirely their own.', lines:['Full HP, every slot and feature back, Hit Dice restored, conditions gone.'] });
  log('The party takes a long rest.'); changed();
}
