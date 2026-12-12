import test from 'node:test';
import assert from 'node:assert/strict';
import { condSeal, condSeals, SEAL_KINDS } from '../src/engine/cond-seals.js';
import { CONDITIONS } from '../src/data/dread.js';

test('every condition, and concentration, has its own painted seal in its colour', () => {
  for (const k of Object.keys(CONDITIONS)){ assert.ok(SEAL_KINDS.includes(k), `no seal for ${k}`);
    const s = condSeal(k); assert.match(s, /^<svg class="cseal"/); assert.ok(s.includes(CONDITIONS[k].color), k); assert.ok(!/NaN|undefined/.test(s)); }
  assert.ok(SEAL_KINDS.includes('concentration'));
  assert.equal(new Set(SEAL_KINDS.map(k => condSeal(k, { title:false }))).size, SEAL_KINDS.length);
});
test('a creature\'s seals: its conditions, its exhaustion, then what it holds in mind', () => {
  const s = condSeals({ conds:[{ n:'prone' }, { n:'charmed' }], exhaustion:2, conc:{ n:'Bless' } });
  assert.deepEqual([...s.matchAll(/aria-label="([^"]+)"/g)].map(m => m[1]), ['prone', 'charmed', 'exhaustion', 'concentration']);
  assert.equal(condSeals({}), ''); assert.equal(condSeals(null), '');
  assert.match(condSeal('some homebrew curse'), /<circle cx="50" cy="50" r="12"/);
});
