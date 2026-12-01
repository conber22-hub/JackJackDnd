import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANIONS, LIKES, MOOD, QUESTS } from '../src/data/wander.js';
import { CALLINGS } from '../src/data/callings.js';
import { ORIGINS, BACKS } from '../src/data/origins.js';
import { SKILLS, SPELLS, WEAPONS } from '../src/data/srd.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';
import { advanceQuests, questOpen } from '../src/engine/wander-life.js';

const places = new Set(VALLEY_PLACES.map(p => p.id));
const spells = new Set(SPELLS.map(s => s.n));
const weapons = new Set(WEAPONS.map(w => w.n));
const forbidden = /\b(?:Master Chief|Covenant|Cortana|Spartan|Sangheili|Unggoy|Jiralhanae|Gravemind|Forerunner|UNSC|ODST|Warthog|Pelican|Needler|Halo|Flood|Arbiter|Guilty Spark|Mjolnir)\b/i;

test('six distinct Callings have recruitable sheets, reactions and personal quests', () => {
  assert.equal(COMPANIONS.length, 6);
  assert.equal(new Set(COMPANIONS.map(c => c.calling)).size, 6);
  assert.equal(new Set(COMPANIONS.map(c => c.id)).size, 6);
  assert.equal(new Set(QUESTS.map(q => q.id)).size, QUESTS.length);
  for (const c of COMPANIONS){
    const calling = CALLINGS[c.calling], path = calling.paths.find(p => p.id === c.path);
    assert.ok(path && !path.seep, c.name);
    assert.equal(c.cls, calling.chassis);
    assert.ok(ORIGINS[c.origin] && BACKS[c.back] && places.has(c.place));
    for (const field of ['near','hello','ask','pitch','yes','no','join','title','blurb','color']) assert.ok(c[field]?.trim(), field);
    assert.ok(SKILLS[c.check.skill] && SKILLS[c.check.alt] && c.check.dc > 0);
    assert.ok(c.weapons.length && c.weapons.every(w => weapons.has(w)));
    assert.ok(c.spells.every(s => spells.has(s)));
    assert.ok(Object.values(LIKES[c.id]).some(n => n > 0) && Object.values(LIKES[c.id]).some(n => n < 0));
    for (const k of ['up','down','devoted','warm','wary','cold','leaving']) assert.ok(MOOD[c.id][k]?.trim(), c.id + '/' + k);
    const quests = QUESTS.filter(q => q.from === c.id);
    assert.equal(quests.length, 1);
    const [q] = quests, party = [{ id:c.id }];
    assert.equal(questOpen(q, { party, approval:{ [c.id]:24 } }), false);
    assert.equal(questOpen(q, { party, approval:{ [c.id]:25 } }), true);
    for (const step of q.steps){
      assert.ok(['arrive','win','rest'].includes(step.k));
      if (step.k !== 'win' || step.place) assert.ok(places.has(step.place));
      if (step.near) assert.ok(places.has(step.near));
    }
    assert.doesNotMatch(JSON.stringify([c, LIKES[c.id], MOOD[c.id], q]), forbidden);
  }
});

test('Rada’s story ends after a night back in the village, at the Dutch Oven', () => {
  const q = QUESTS.find(q => q.from === 'rada');
  const advance = (states, k, place, room = null) => advanceQuests(states, [q], { k, place, room }).quests;
  let states = advance([{ id:q.id, step:0 }], 'arrive', 'village');
  states = advance(states, 'rest', 'krezk');
  assert.ok(!states[0].done);
  assert.ok(!advance(states, 'rest', 'village', 'The tavern')[0].done);   // (the village, but not the Oven: Claude's room step)
  assert.ok(advance(states, 'rest', 'village', 'The Dutch Oven')[0].done);
  assert.match(q.reward.text, /Dutch Oven/);
});
