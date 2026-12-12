import test from 'node:test';
import assert from 'node:assert/strict';
import { fortuneCardSVG, fortuneSpreadSVG, FORTUNE_IDS } from '../src/engine/fortune-art.js';
import { FORTUNE } from '../src/data/campaign.js';

test('every card of the fortune has its own painted face and the same back', () => {
  for (const f of FORTUNE) assert.ok(FORTUNE_IDS.includes(f.id), f.id);
  const faces = FORTUNE_IDS.map(id => fortuneCardSVG(id).replace(/fc\d+_/g, ''));
  assert.equal(new Set(faces).size, FORTUNE_IDS.length);
  for (const s of faces) assert.ok(!/NaN|undefined/.test(s));
  assert.equal(fortuneCardSVG('tome', { up:false }).replace(/fc\d+_/g, '').replace(/aria-label="[^"]*"/, ''), fortuneCardSVG('lair', { up:false }).replace(/fc\d+_/g, '').replace(/aria-label="[^"]*"/, ''));
});
test('the spread deals all five, face up only the ones turned', () => {
  const none = fortuneSpreadSVG([]), some = fortuneSpreadSVG(['tome', 'lair']), all = fortuneSpreadSVG({ tome:1, symbol:1, sword:1, ally:1, lair:1 });
  assert.ok(none.includes('0 of 5')); assert.ok(some.includes('2 of 5')); assert.ok(all.includes('5 of 5'));
  assert.ok(!none.includes('THE TOME')); assert.ok(some.includes('THE TOME')); assert.ok(some.includes('WHERE HE WAITS')); assert.ok(!some.includes('THE SWORD'));
  assert.ok(!/NaN|undefined/.test(all));
});
