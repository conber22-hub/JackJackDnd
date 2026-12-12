import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cribCardsPage, cribFront, cribBack, CRIB_CSS } from '../src/engine/crib-cards.js';
import { SCREEN_CONDITIONS, SCREEN_ACTIONS } from '../src/data/dm-screen.js';

test('the front has a turn and every action; the back every condition with its seal', () => {
  const f = cribFront(), b = cribBack();
  for (const [n] of SCREEN_ACTIONS) assert.ok(f.includes(`<b>${n}</b>`), n);
  assert.match(f, /Death saves\./);
  assert.match(f, /Concentration\./);
  assert.equal((b.match(/<li>/g) || []).length, SCREEN_CONDITIONS.length);
  assert.equal((b.match(/<svg/g) || []).length, SCREEN_CONDITIONS.length);
  assert.match(b, /<b>Seeded<\/b>/);
});

test('four fronts on one page, four backs on the next', () => {
  const html = cribCardsPage();
  assert.equal((html.match(/class="cb fr"/g) || []).length, 4);
  assert.equal((html.match(/class="cb bk"/g) || []).length, 4);
  assert.equal((html.match(/class="pg"/g) || []).length, 2);
  assert.match(CRIB_CSS, /@media print\{\.intro\{display:none\}\}/);
});
