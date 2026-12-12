import test from 'node:test';
import assert from 'node:assert/strict';
import { clockSVG, clockCardSVG, CLOCK_LOOK, CLOCK_MARKS } from '../src/engine/clock-art.js';
import { CLOCKS } from '../src/data/campaign.js';

const wedges = s => (s.match(/<path d="M[^"]*A40 40/g) || []).length;
const lit = s => (s.match(/fill="url\(#ck\d+_w\)"/g) || []).length;
test('every campaign clock has its colour and its own mark', () => {
  for (const c of CLOCKS){ assert.ok(CLOCK_LOOK[c.id], c.id); assert.ok(CLOCK_MARKS.includes(CLOCK_LOOK[c.id].mark), c.id); }
  assert.equal(new Set(Object.values(CLOCK_LOOK).map(l => l.mark)).size, Object.keys(CLOCK_LOOK).length);
});
test('a dial has one wedge per step and fills as it ticks, never past full', () => {
  for (const c of CLOCKS){
    for (const k of [0, 1, c.max, c.max + 3]){
      const s = clockSVG(c, k); assert.equal(wedges(s), c.max); assert.equal(lit(s), Math.min(k, c.max)); assert.ok(!/NaN|undefined/.test(s));
    }
  }
});
test('the full card: the dial big, the clock named', () => {
  const s = clockCardSVG(CLOCKS[0]); assert.match(s, /viewBox="0 0 640 320"/); assert.ok(s.includes(CLOCKS[0].label.toUpperCase().replace(/'/g, '\'')) || s.includes('PATIENCE'));
  assert.ok(!/NaN|undefined/.test(s));
});
