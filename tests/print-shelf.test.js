import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PRINT_SHELF, printShelfHTML, shelfCount } from '../src/engine/print-shelf.js';

test('every print on the shelf is a button the app answers', () => {
  const events = readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8');
  for (const g of PRINT_SHELF) for (const it of g.items) assert.ok(events.includes(`case '${it.act}'`), it.act);
  const acts = new Set(PRINT_SHELF.flatMap(g => g.items.map(i => i.act + (i.k || ''))));
  assert.equal(acts.size, shelfCount());   // nothing listed twice
});

test('the shelf draws its groups and buttons, folded away', () => {
  const html = printShelfHTML();
  assert.match(html, /^<details class="shelf"><summary>Everything to print for game night \(\d+\)/);
  assert.equal((html.match(/class="shelf-g"/g) || []).length, PRINT_SHELF.length);
  assert.equal((html.match(/<button /g) || []).length, shelfCount());
  assert.match(html, /data-act="printMap" data-k="seen"/);
  assert.match(html, /Players&#39;|Players' valley map/);
});
