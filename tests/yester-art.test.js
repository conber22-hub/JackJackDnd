import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { yesterMessage, yesterSVG, YESTER_VIEWS } from '../src/engine/yester-art.js';

test('three views of the hill, anything else is the green hill', () => {
  assert.deepEqual(YESTER_VIEWS, ['bloom', 'heart', 'grey']);
  assert.deepEqual(yesterMessage('heart', 2), { t:'yester', view:'heart', gaze:2 });
  assert.equal(yesterMessage('?').view, 'bloom');
});

test('bloom: pink flowers on the tree; heart: the green glow; grey: no colour left', () => {
  const b = yesterSVG(yesterMessage('bloom')), h = yesterSVG(yesterMessage('heart')), g = yesterSVG(yesterMessage('grey'));
  assert.match(b, /#d06a8a|#e898b0/);
  assert.match(b, /url\(#ysBreath\)/);
  assert.match(h, /url\(#ysHeartGlow\)/);
  assert.match(h, /#9aff8a/);
  assert.doesNotMatch(g, /#e898b0|#9aff8a|#4a7a30/);
  assert.match(g, /No one answers them now/);
  assert.ok((b.match(/<ellipse cx="800" cy="482"/g) || []).length === 1, 'hands joined');
  assert.ok(!(g.match(/<ellipse cx="800" cy="482"/g) || []).length, 'hands let go');
});

test('the sky goes red from Gaze 6', () => {
  assert.doesNotMatch(yesterSVG(yesterMessage('bloom', 5)), /#7a2018/);
  assert.match(yesterSVG(yesterMessage('bloom', 6)), /#7a2018/);
});

test('wired: session 17 on the Story tab, the TV case, the DM action', () => {
  const panels = readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  for (const v of YESTER_VIEWS) assert.match(panels, new RegExp(`data-act="ntYester" data-k="${v}"`));
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'yester'/);
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /case 'ntYester': showYester/);
});
