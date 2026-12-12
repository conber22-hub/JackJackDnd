import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { breakMessage, breakSVG, BREAK_MINUTES } from '../src/engine/break-art.js';

test('the break goes to the screens as a length, not a clock time', () => {
  assert.deepEqual(breakMessage(10, 3), { t:'break', secs:600, gaze:3 });
  assert.equal(breakMessage(0.1).secs, 60); assert.equal(breakMessage(500).secs, 3600); assert.equal(breakMessage('x').secs, 600);
  assert.equal(breakMessage(5, 99).gaze, 10);
  assert.deepEqual(BREAK_MINUTES, [5, 10, 15]);
});

const candleTop = s => +s.match(/<rect x="760" y="([\d.]+)" width="80"/)[1];
test('the candle burns down as the minutes go, and goes out', () => {
  const full = breakSVG({ left:600, secs:600, at:'8:42 PM' }), half = breakSVG({ left:300, secs:600 }), done = breakSVG({ left:0, secs:600 });
  assert.ok(candleTop(full) < candleTop(half) && candleTop(half) < candleTop(done));
  assert.match(full, /Back in 10 minutes, at 8:42 PM/); assert.match(full, /#ffc44a/);
  assert.match(breakSVG({ left:50, secs:600 }), /Back in 1 minute</);
  assert.match(done, /Back to the table/); assert.doesNotMatch(done, /#ffc44a/);
  for (const s of [full, half, done]) assert.doesNotMatch(s, /NaN|undefined/);
});

test('from Gaze 6 something waits in the window', () => {
  assert.doesNotMatch(breakSVG({ gaze:5 }), /#e02020/);
  assert.match(breakSVG({ gaze:6 }), /#e02020/);
  assert.match(breakSVG({ at:'<b>' }), /&lt;b&gt;/);
});

test('the Night tab offers it and the TV counts it down from its own clock', () => {
  const p = readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8'), sc = readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8');
  for (const m of BREAK_MINUTES) assert.match(p, new RegExp(`data-act="ntBreak" data-k="${m}"`));
  assert.match(sc, /case 'break'/); assert.match(sc, /until:Date\.now\(\)/);
});
