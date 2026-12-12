import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slipLines, slipHTML, slipsPage, SLIP_KINDS, SLIP_CSS } from '../src/engine/whisper-slips.js';
import { NIGHT } from '../src/data/campaign.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test('whispers and omens: only the lines the story has reached', () => {
  const early = slipLines(NIGHT, {});
  assert.deepEqual(early.map(g => g.kind), ['rumor', 'omen']);
  assert.equal(early[0].lines.length, NIGHT.rumor.length);
  assert.equal(early[1].lines.length, NIGHT.omen.length);
  assert.ok(early.every(g => g.lines.every(l => !l.later)));
  const html = slipsPage(early);
  for (const l of NIGHT.later.rumor) assert.ok(!html.includes(l.text), 'no arc rumour before its clock');
  const late = slipLines(NIGHT, { undertow:3, price:1 });
  const r = late[0].lines.filter(l => l.later).map(l => l.text);
  assert.deepEqual(r, NIGHT.later.rumor.filter(l => ({ undertow:3, price:1 })[l.clock] >= l.at).map(l => l.text));
  assert.ok(r.length > 0 && !r.some(t => /miller's wheel/.test(t)), 'the at-4 line waits');
});

test('whispers and omens: slips, pages and the shelf', () => {
  const groups = slipLines(NIGHT, { undertow:6, price:3 });
  const html = slipsPage(groups);
  const n = groups.reduce((a, g) => a + g.lines.length, 0);
  assert.equal((html.match(/<td class="slip /g) || []).length, n);
  assert.equal((html.match(/<svg/g) || []).length, n, 'a painting on every slip');
  assert.ok((html.match(/class="pg"/g) || []).length >= 3);
  for (const k of SLIP_KINDS) assert.ok(html.includes(`<h1>${k.title}`));
  assert.ok(html.includes('class="slip rumor later"') && html.includes(' · lately'));
  assert.ok(slipHTML('omen', 'Seen', { text:'<b>' }).includes('&lt;b&gt;'));
  assert.match(SLIP_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.ok(PRINT_SHELF.some(g => g.items.some(i => i.act === 'printSlips')));
});
