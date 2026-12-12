import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { krezkMessage, krezkSVG, KREZK_VIEWS } from '../src/engine/krezk-art.js';

test('three views of Krezk, anything else is the gate', () => {
  assert.deepEqual(KREZK_VIEWS, ['gate', 'pool', 'abbey']);
  assert.deepEqual(krezkMessage('pool', 3), { t:'krezk', view:'pool', gaze:3 });
  assert.equal(krezkMessage('?').view, 'gate');
});

test('each painting has its own words and pieces', () => {
  const g = krezkSVG(krezkMessage('gate')), p = krezkSVG(krezkMessage('pool')), a = krezkSVG(krezkMessage('abbey'));
  assert.match(g, /THE GATE OPENS FOR WINE/);
  assert.match(g, /url\(#kzSpill\)/);
  assert.match(p, /clip-path="url\(#kzPoolClip\)"/);
  assert.match(p, /cannot put a skin on/);
  assert.equal((p.match(/scale\(1 -1\)/g) || []).length, 1, 'the chapel held once, inside the pool');
  assert.match(a, /not giving them back/);
  assert.match(a, /url\(#kzWin\)/);
});

test('the sky burns red behind the mountain from Gaze 6', () => {
  assert.doesNotMatch(krezkSVG(krezkMessage('abbey', 5)), /#8a2418/);
  assert.match(krezkSVG(krezkMessage('abbey', 6)), /#8a2418/);
});

test('wired: session 13 on the Story tab, the TV case, the DM action', () => {
  const panels = readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  for (const v of KREZK_VIEWS) assert.match(panels, new RegExp(`data-act="ntKrezk" data-k="${v}"`));
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'krezk'/);
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /case 'ntKrezk': showKrezk/);
});
