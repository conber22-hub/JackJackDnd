import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wineryMessage, winerySVG, WINERY_VIEWS } from '../src/engine/winery-art.js';

test('three views of the vineyard, anything else is the vines', () => {
  assert.deepEqual(WINERY_VIEWS, ['vines', 'cellar', 'saved']);
  assert.deepEqual(wineryMessage('cellar', 4), { t:'winery', view:'cellar', gaze:4 });
  assert.equal(wineryMessage('?').view, 'vines');
});

test('each painting has its own words and pieces', () => {
  const v = winerySVG(wineryMessage('vines')), c = winerySVG(wineryMessage('cellar')), s = winerySVG(wineryMessage('saved'));
  assert.match(v, /THE VINEYARD IN THE RAIN/);
  assert.match(v, /#ffc870/, 'light under the press house door');
  assert.match(c, /url\(#wnMust\)/);
  assert.match(c, /#d06a8a/, 'the Bloom on the staves');
  assert.match(s, /opens its gate only for wine/);
  assert.match(s, /#c8c0b8/, 'smoke from the chimney');
});

test('the sky over the slope is red from Gaze 6', () => {
  assert.doesNotMatch(winerySVG(wineryMessage('vines', 5)), /#6a1a14/);
  assert.match(winerySVG(wineryMessage('vines', 6)), /#6a1a14/);
});

test('wired: session 12 on the Story tab, the TV case, the DM action', () => {
  const panels = readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  for (const v of WINERY_VIEWS) assert.match(panels, new RegExp(`data-act="ntWinery" data-k="${v}"`));
  assert.match(panels, /wineryDesk\(s\.n\)/);
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'winery'/);
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /case 'ntWinery': showWinery/);
});
