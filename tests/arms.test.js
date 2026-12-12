import test from 'node:test';
import assert from 'node:assert/strict';
import { armsReport } from '../src/engine/arms.js';
import { CAMPAIGN } from '../src/data/campaign.js';
import { newCampaign } from '../src/engine/state.js';

test('arms report: nothing held, some held, all held', () => {
  const A = CAMPAIGN.arms;
  const none = armsReport(A, {});
  assert.equal(none.have.length, 0); assert.equal(none.extraFloors, A.length); assert.match(none.line, /0 of 6/);
  const some = armsReport(A, { salt:true, heart:true, map:false });
  assert.deepEqual(some.have.map(a => a.id), ['salt', 'heart']); assert.equal(some.extraFloors, A.length - 2);
  const all = armsReport(A, Object.fromEntries(A.map(a => [a.id, true])));
  assert.equal(all.extraFloors, 0); assert.match(all.line, /All 6/);
});

test('a new campaign starts holding no arms', () => {
  assert.deepEqual(newCampaign().arms, {});
});
