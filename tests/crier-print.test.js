import test from 'node:test';
import assert from 'node:assert/strict';
import { crierPage, headlineFor, HEADLINES, woodcut, CRIER_CSS } from '../src/engine/crier-print.js';
import { VALLEY_PLACES } from '../src/data/barovia-map.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test('the headline follows the Gaze, and every step of it is used', () => {
  assert.equal(headlineFor(1).head, HEADLINES[0].head);
  assert.equal(headlineFor(6).head, 'Red Sky Over the Castle');
  assert.equal(headlineFor(7).head, 'Red Sky Over the Castle');
  assert.equal(headlineFor(10).head, 'His Eye Is Open');
  for (const h of HEADLINES) assert.equal(headlineFor(h.at), h);
});

test('the woodcut is the town\'s painting pressed to sepia', () => {
  const s = woodcut(VALLEY_PLACES.find(p => p.id === 'vallaki'));
  assert.match(s, /<filter id="crSep"/); assert.match(s, /<g filter="url\(#crSep\)">/); assert.match(s, /<\/g><\/svg>$/);
  assert.equal(woodcut(null), '');
});

test('the page: masthead, date and sky, headline, rumours, notices, prices, advice', () => {
  const h = crierPage({ day:13, moon:'waxing gibbous, the Wolf Moon', sky:'fog, cold', gaze:6, place:VALLEY_PLACES.find(p => p.id === 'vallaki'),
    rumours:['The burgomaster pays <extra>.', 'Two'], notices:[{ name:'Ilse', offences:[{ label:'Brawling', fine:5 }], fine:5 }], prices:[{ n:'Torch', price:'1 cp' }] });
  assert.match(h, /The Valley Crier/); assert.match(h, /PRINTED AT VALLAKI/); assert.match(h, /Day 13, waxing gibbous, the Wolf Moon/);
  assert.match(h, /Today: fog, cold/); assert.match(h, /Red Sky Over the Castle/); assert.match(h, /pays &lt;extra&gt;/);
  assert.match(h, /Wanted: Ilse\.<\/b> Brawling/); assert.match(h, /Fine 5 gp/); assert.match(h, /Torch/); assert.match(h, /Prices up this week/);
  assert.doesNotMatch(h, /NaN|undefined/);
  const empty = crierPage({});
  assert.match(empty, /The taverns are quiet/); assert.match(empty, /No one is wanted/); assert.doesNotMatch(empty, /Prices up/);
  assert.match(CRIER_CSS, /@media print\{\.intro\{display:none\}\}/);
});

test('the Crier is on the print shelf', () => {
  assert.ok(PRINT_SHELF.some(g => g.items.some(i => i.act === 'printCrier')));
});

test('the back rows grow grimmer with the Gaze and letters stay in their own words', async () => {
  const { crierPage } = await import('../src/engine/crier-print.js');
  const calm = crierPage({ gaze:1 }), dark = crierPage({ gaze:9 });
  assert.match(calm, /Lost and Found/);
  assert.match(calm, /goat/);
  assert.doesNotMatch(calm, /There is no road there/);
  assert.match(dark, /doll in a wet dress/);
  assert.match(dark, /Leave the door open tonight/);
  assert.equal((dark.match(/Letters to the Crier/g) || []).length, 1);
});
