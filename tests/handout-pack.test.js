import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handoutPick, handoutPackPage, isTall, HANDOUT_PACK_CSS } from '../src/engine/handout-pack.js';
import { HANDOUTS } from '../src/engine/handouts.js';

test('handouts are picked for one session or every one so far', () => {
  assert.deepEqual(handoutPick(0).map(h => h.id), HANDOUTS.filter(h => h.session === 0).map(h => h.id));
  assert.equal(handoutPick(8, 'sofar').length, HANDOUTS.filter(h => h.session <= 8).length);
  assert.equal(handoutPick(3).length, 0);
});

test('each handout gets its own page with nothing of the DM on it', () => {
  const list = handoutPick(0), html = handoutPackPage(list);
  assert.equal((html.match(/class="ho( tall)?"/g) || []).length, list.length);
  assert.match(html, /<svg [^>]*width="100%" height="100%"/);
  assert.ok(!/✂|figcaption/.test(html));
  assert.match(handoutPackPage([]), /No handouts for this session/);
  assert.match(HANDOUT_PACK_CSS, /size:letter landscape/);
  assert.match(HANDOUT_PACK_CSS, /@page tall\{size:letter portrait/);
  assert.equal(isTall('<svg viewBox="0 0 1100 1400">'), true);
  assert.equal(isTall('<svg viewBox="0 0 1200 900">'), false);
  assert.match(html, /class="ho tall"/);
});
