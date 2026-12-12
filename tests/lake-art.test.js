import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lakeMessage, lakeSVG, LAKE_VIEWS } from '../src/engine/lake-art.js';

test('three views of the lake, anything else is the still lake', () => {
  assert.deepEqual(LAKE_VIEWS, ['still', 'breath', 'turns']);
  assert.deepEqual(lakeMessage('turns', 5), { t:'lake', view:'turns', gaze:5 });
  assert.equal(lakeMessage('?').view, 'still');
});

test('the sky is held upside down in the water, on a solid ground', () => {
  const s = lakeSVG(lakeMessage('still'));
  assert.match(s, /scale\(1 -1\)/);
  assert.match(s, /^<svg[^>]*>\s*<defs>[\s\S]*?<\/defs>\s*<rect width="1600" height="900" fill="#03040a"\/>/);
  assert.match(s, /THE LAKE HOLDS THE SKY/);
  assert.doesNotMatch(s, /lkHole\)|lkDeep\)/);
});

test('breath rings, the turning spiral with its green light; red sky from Gaze 6', () => {
  assert.match(lakeSVG(lakeMessage('breath')), /url\(#lkHole\)/);
  const t = lakeSVG(lakeMessage('turns'));
  assert.match(t, /url\(#lkDeep\)/);
  assert.match(t, /all the way down/);
  assert.doesNotMatch(lakeSVG(lakeMessage('still', 5)), /url\(#lkRed\)/);
  assert.match(lakeSVG(lakeMessage('still', 6)), /url\(#lkRed\)/);
});

test('wired: sessions 18 and 19 on the Story tab, the TV case, the DM action', () => {
  const panels = readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  assert.match(panels, /if \(n !== 18 && n !== 19\) return ''/);
  for (const v of LAKE_VIEWS) assert.match(panels, new RegExp(`data-act="ntLake" data-k="${v}"`));
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'lake'/);
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /case 'ntLake': showLake/);
});
