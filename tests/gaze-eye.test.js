import test from 'node:test';
import assert from 'node:assert/strict';
import { gazeSVG, gazeBadgeSVG, clampGaze } from '../src/engine/gaze-eye.js';

test('the Count\'s eye paints cleanly at every Gaze, and opens wider as he watches', () => {
  const opening = svg => { const m = /M-190 0 Q-85\.5 (-?[\d.]+)/.exec(svg); return -Number(m[1]); };
  let last = 0;
  for (let n = 1; n <= 10; n++){
    const s = gazeSVG(n), b = gazeBadgeSVG(n);
    for (const x of [s, b]) assert.ok(!/NaN|undefined/.test(x), `gaze ${n}`);
    assert.match(s, /viewBox="0 0 640 300"/); assert.match(s, new RegExp(`Strahd's Gaze ${n}`));
    const o = opening(s); assert.ok(o > last, `gaze ${n} opens wider`); last = o;
  }
});
test('bats from 7, a tear of blood from 9, and the same eye on every screen', () => {
  assert.ok(!/scale\(/.test(gazeSVG(6)));
  assert.ok(/scale\(/.test(gazeSVG(7)));
  assert.ok(!gazeSVG(8).includes('#8a0a0a') && gazeSVG(9).includes('#8a0a0a'));
  assert.equal(gazeSVG(5), gazeSVG(5)); assert.equal(gazeBadgeSVG(5), gazeBadgeSVG(5));
});
test('a Gaze out of range is held to 1–10', () => {
  assert.equal(clampGaze(0), 1); assert.equal(clampGaze(14), 10); assert.equal(clampGaze('x'), 1); assert.equal(clampGaze(4.4), 4);
  assert.match(gazeSVG(99), /Gaze 10/);
});
