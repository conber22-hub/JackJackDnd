import test from 'node:test';
import assert from 'node:assert/strict';
import { BOND_FIELDS, bondRows, dinnerCourses } from '../src/engine/bonds.js';
import { newCampaign } from '../src/engine/state.js';

test('bond rows: heroes on the table first, then heroes written down earlier', () => {
  const rows = bondRows(['Ash', 'Bree'], { Cole:{ home:'pine smoke' }, Ash:{ owe:'Bree' } });
  assert.deepEqual(rows.map(r => r.name), ['Ash', 'Bree', 'Cole']);
  assert.equal(rows[0].owe, 'Bree'); assert.equal(rows[1].home, ''); assert.equal(rows[2].home, 'pine smoke');
  for (const f of BOND_FIELDS) assert.ok(f.id in rows[0]);
});

test('dinner courses: only heroes with a smell of home written down', () => {
  assert.deepEqual(dinnerCourses(['Ash', 'Bree'], { Bree:{ home:' bread in a cold kitchen ' } }), [{ name:'Bree', home:'bread in a cold kitchen' }]);
  assert.deepEqual(dinnerCourses([], {}), []);
});

test('a new campaign starts with no bonds written down', () => {
  assert.deepEqual(newCampaign().bonds, {});
});
