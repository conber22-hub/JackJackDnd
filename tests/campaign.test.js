import test from 'node:test';
import assert from 'node:assert/strict';
import { newState } from '../src/engine/state.js';
import { SESSIONS, CLOCKS, CAST, CAMPAIGN } from '../src/data/campaign.js';
import { BEST } from '../src/data/bestiary.js';
import { TEMPLATES } from '../src/data/themes.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';
import { xpOf, budgetFor } from '../src/engine/encounter.js';

// Every session the Story tab offers has to point at real things: a tap builds a template that exists,
// places creatures the bestiary knows, names faces in the cast and ticks clocks the desk has.
test('the sessions run in order with nothing missing', () => {
  SESSIONS.forEach((s, i) => {
    assert.equal(s.n, i, `session ${i} is numbered ${s.n}`);
    for (const f of ['title', 'level', 'length', 'hook', 'premise', 'book', 'flood', 'open', 'ending', 'levelUp']) assert.ok(String(s[f] || '').trim(), `session ${s.n} has a ${f}`);
    assert.ok(s.gaze >= 1 && s.gaze <= 10, `session ${s.n} starts at a Gaze from 1 to 10`);
    assert.ok(s.scenes.length && s.scenes.every(sc => sc.t && sc.beats.length), `session ${s.n} has scenes with beats`);
  });
});

test('every session encounter, dungeon, face and clock is real', () => {
  for (const s of SESSIONS){
    for (const sc of s.scenes){
      if (sc.enc){
        assert.ok(['party', 'random', 'nest'].includes(sc.enc.where), `${s.n} · ${sc.t}: where`);
        for (const [id, n] of sc.enc.group){ assert.ok(BEST[id], `${s.n} · ${sc.t}: no creature "${id}"`); assert.ok(n, `${s.n} · ${sc.t}: a count for ${id}`); }
      }
      if (sc.delve){
        const tpl = TEMPLATES.find(t => t.id === sc.delve.template);
        assert.ok(tpl, `${s.n} · ${sc.t}: no template "${sc.delve.template}"`);
        assert.ok(!sc.delve.floors || sc.delve.floors <= tpl.floors.length, `${s.n} · ${sc.t}: asks for more floors than ${tpl.id} has`);
      }
    }
    for (const id of s.npcs || []) assert.ok(CAST.find(c => c.id === id), `session ${s.n}: no face "${id}"`);
    for (const id of Object.keys(s.tick || {})) assert.ok(CLOCKS.find(c => c.id === id), `session ${s.n}: no clock "${id}"`);
  }
});

test('every session is somewhere on the Valley map, and the map only names real sessions', () => {
  const ns = new Set(SESSIONS.map(s => s.n));
  for (const p of VALLEY_PLACES) for (const n of p.sessions) assert.ok(ns.has(n), `${p.id} names session ${n}`);
  // Session 0 is outside Barovia and 2 is under the Narrow House; the rest of the road is on the map
  for (const s of SESSIONS.filter(s => s.n > 2)) assert.ok(VALLEY_PLACES.some(p => p.sessions.includes(s.n)), `session ${s.n} is on the Valley map`);
});

test('Arc II opens at the Count\'s table, and its castle builds', () => {
  const s = SESSIONS.find(x => x.n === 11);
  assert.ok(s && /Ravenloft/.test(s.title));
  assert.match(CAMPAIGN.levels, /Arc II/);
  assert.deepEqual(VALLEY_PLACES.find(p => p.id === 'castle').sessions, [11, 19]);
  const sc = s.scenes.find(x => x.delve);
  const st = newState({ name:s.title, seed:'flood-s11-ravenloft', floors:sc.delve.floors, size:40, template:sc.delve.template, party:false });
  assert.equal(st.floors.length, sc.delve.floors);
  assert.ok(st.floors.every(f => f.W >= 56), 'the castle is built at its own size');
  // the guests' fight and the cistern are both placeable creatures
  assert.deepEqual(s.scenes.filter(x => x.enc).map(x => x.enc.label), ['The wolves under the table', 'In his water']);
});

test('Arc II: each arm against the Undertow comes from a real session in the arc', () => {
  assert.ok(CAMPAIGN.arms.length >= 5);
  for (const a of CAMPAIGN.arms){
    const s = SESSIONS.find(x => x.n === a.where);
    assert.ok(s && s.n >= 11, `${a.id} comes from session ${a.where}`);
    assert.ok(a.name && a.does, `${a.id} says what it is and does`);
  }
  assert.equal(new Set(CAMPAIGN.arms.map(a => a.id)).size, CAMPAIGN.arms.length);
});

test('Arc II fights are worth the evening: between a fifth of a high fight and half again over it', () => {
  for (const s of SESSIONS.filter(x => x.n >= 11)){
    const L = +String(s.level).match(/\d+/)[0], high = budgetFor([L, L, L, L], 'high');
    for (const sc of s.scenes.filter(x => x.enc)){
      const xp = sc.enc.group.reduce((t, [id, n]) => t + xpOf(BEST[id]) * n, 0);
      assert.ok(xp >= high * 0.2 && xp <= high * 1.5, `${s.n} · ${sc.enc.label}: ${xp} XP against a high budget of ${high}`);
    }
  }
});
