import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COUNTERS, NUMBER_COLS, counterSVG, countersPage } from '../src/engine/counters-print.js';
import { ICONS } from '../src/engine/ui-icons.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test('every counter has a drawing, a colour and something to say', () => {
  for (const c of COUNTERS){
    assert.ok(ICONS[c.icon], `${c.id} has an inked drawing`);
    assert.match(c.col, /^#[0-9a-f]{6}$/i); assert.ok(c.n > 0 && c.about);
    const svg = counterSVG(c); assert.match(svg, /width="26mm"/); assert.match(svg, new RegExp(c.label.toUpperCase()));
  }
  assert.match(counterSVG({ num:7, col:'#112233', ink:'#ffffff' }), />7<\/text>/);
  assert.doesNotMatch(counterSVG({ label:'<x>', col:'red' }), /<x>/);
});

test('the sheet fills a page of counters and a page of numbers', () => {
  const html = countersPage();
  const total = COUNTERS.reduce((a, c) => a + c.n, 0) + NUMBER_COLS.length * 12;
  assert.equal((html.match(/class="ctr"/g) || []).length, total);
  assert.ok(COUNTERS.reduce((a, c) => a + c.n, 0) <= 56, 'the counters fit eight rows of seven');
  assert.equal((countersPage({ kinds:['salt'], numbers:0 }).match(/class="ctr"/g) || []).length, 8);
  assert.ok(PRINT_SHELF.flatMap(g => g.items).some(i => i.act === 'printCounters'));
});
