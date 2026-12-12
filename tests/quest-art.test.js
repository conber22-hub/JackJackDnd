import test from 'node:test';
import assert from 'node:assert/strict';
import { questScrollSVG, questSealSVG, VIGNETTES, SEALS, QUEST_ART_IDS } from '../src/engine/quest-art.js';
import { QUESTS } from '../src/data/wander.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every quest has its own picture, and whoever asks it a seal', () => {
  for (const q of QUESTS){
    assert.ok(VIGNETTES[q.id], `picture for ${q.id}`);
    assert.ok(SEALS[q.from] || q.from === undefined, `seal for ${q.from}`);
  }
  assert.equal(QUEST_ART_IDS.length, Object.keys(VIGNETTES).length);
});

test('the scroll marks the steps done, rings the one you are on, and stamps it when done', () => {
  const q = QUESTS.find(x => x.steps.length === 2);
  const start = questScrollSVG({ id:q.id, s:0 }), mid = questScrollSVG({ id:q.id, s:1 }), done = questScrollSVG({ id:q.id, s:2, d:1 });
  for (const s of [start, mid, done]) assert.match(s, /^<svg[^>]+viewBox="0 0 640 360"/);
  const ticks = s => (s.match(/M-14 2 L-5 12 L16 -12/g) || []).length;
  assert.deepEqual([ticks(start), ticks(mid), ticks(done)], [0, 1, 2]);
  assert.ok(start.includes('#9a2020') && !start.includes('rotate(-14)'));
  assert.ok(done.includes('rotate(-14)'), 'stamped');
  assert.equal(questScrollSVG({ id:q.id, s:1 }), mid, 'the same scroll every time');
});

test('an unknown quest still gets a scroll, and the seal is small and closed', () => {
  assert.match(questScrollSVG({ id:'nope' }), /<\/svg>$/);
  assert.match(questScrollSVG(), /<\/svg>$/);
  const seal = questSealSVG('west', { w:20, done:true });
  assert.match(seal, /width="20"/); assert.match(seal, /<\/svg>$/);
});

test('a card keeps its quest as a few small fields', () => {
  assert.deepEqual(artFields({ title:'x', quest:{ id:'wolves', s:1, junk:'y' } }), { quest:{ id:'wolves', s:1, d:0 } });
  assert.deepEqual(artFields({ quest:{ id:'west', s:99, d:true } }).quest, { id:'west', s:9, d:1 });
  assert.equal(artFields({ quest:{ id:'<script>' } }), null);
});
