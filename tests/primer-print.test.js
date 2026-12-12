import { test } from 'node:test';
import assert from 'node:assert/strict';
import { primerPage, PRIMER_CSS } from '../src/engine/primer-print.js';
import { PRIMER_GAZE, PRIMER_BLOOM, PRIMER_ALIVE, PRIMER_SAYINGS } from '../src/data/primer.js';

test('the primer: two sides of three panels, cover, back, flap, then Gaze, Bloom and staying alive', () => {
  const p = primerPage({ campaign:'Curse of Strahd' });
  assert.equal((p.match(/class="sd"/g) || []).length, 2);
  assert.equal((p.match(/class="pn/g) || []).length, 6);
  assert.match(p, /What the living/);
  assert.match(p, /CURSE OF STRAHD/);
  for (const [k] of [...PRIMER_BLOOM, ...PRIMER_ALIVE]) assert.ok(p.includes(k.replace(/'/g, "'")), k);
  for (const s of PRIMER_SAYINGS) assert.ok(p.includes(s), s);
  assert.equal((p.match(/class="fd"/g) || []).length, 9, 'lines to fill in');
  assert.match(PRIMER_CSS, /letter landscape/);
});

test('the Gaze steps cover 1 to 10 with no gap, each with its eye', () => {
  let next = 1;
  for (const [a, b] of PRIMER_GAZE){ assert.equal(a, next); assert.ok(b >= a); next = b + 1; }
  assert.equal(next, 11);
  const p = primerPage();
  assert.ok((p.match(/<svg/g) || []).length >= PRIMER_GAZE.length + 1);
});
