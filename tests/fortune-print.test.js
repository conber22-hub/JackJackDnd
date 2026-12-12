import { test } from 'node:test';
import assert from 'node:assert/strict';
import { foldCard, readingSlips, fortunePrintPage, FORTUNE_PRINT_CSS } from '../src/engine/fortune-print.js';
import { FORTUNE_IDS } from '../src/engine/fortune-art.js';
import { FORTUNE } from '../src/data/campaign.js';

test('each card folds: its face and its back side by side', () => {
  for (const id of FORTUNE_IDS){
    const c = foldCard(id);
    assert.equal((c.match(/<svg/g) || []).length, 2, id);
    assert.match(c, /class="side bk"/);
    assert.match(c, /A card, face down/);
  }
  assert.equal(foldCard('nope'), '');
});

test('slips carry only the words the DM wrote, escaped', () => {
  const s = readingSlips({ tome:'In the <burned> library', sword:'   ', lair:'Under the chapel' }, FORTUNE);
  assert.equal(s.length, 2);
  assert.match(s[0], /&lt;burned&gt;/);
  assert.ok(s[0].includes(FORTUNE.find(f => f.id === 'tome').label));
});

test('the page: five cards, and a second page only when there are words', () => {
  const blank = fortunePrintPage({}, FORTUNE);
  assert.equal((blank.match(/class="fold"/g) || []).length, 5);
  assert.equal((blank.match(/class="pg"/g) || []).length, 1);
  assert.equal((fortunePrintPage({ ally:'The hunter' }, FORTUNE).match(/class="pg"/g) || []).length, 2);
  assert.match(FORTUNE_PRINT_CSS, /size:letter/);
});
