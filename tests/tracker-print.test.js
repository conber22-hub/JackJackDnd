import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trackerPage, paperDialSVG, TRACKER_CSS } from '../src/engine/tracker-print.js';
import { CLOCKS } from '../src/data/campaign.js';
import { DREAD } from '../src/data/dread.js';

test('a paper dial has a wedge per step and tints only the ticked ones', () => {
  const c = CLOCKS.find(k => k.id === 'bloom');
  const svg = paperDialSVG(c, 3);
  assert.equal((svg.match(/<path /g) || []).length, c.max);
  assert.equal((svg.match(/fill-opacity="0.55"|fill-opacity=".55"/g) || []).length, 3);
  assert.match(svg, /3 of 8/);
  assert.match(paperDialSVG(c, 99), /8 of 8/);
});

test('the tracker page rings the Gaze the party is at and draws every clock', () => {
  const html = trackerPage({ gaze:4, clocks:{ patience:2 }, levels:DREAD, list:CLOCKS });
  assert.equal((html.match(/class="gs/g) || []).length, 10);
  assert.equal((html.match(/class="gs at"/g) || []).length, 1);
  assert.match(html, new RegExp(DREAD[4].n));
  for (const c of CLOCKS) assert.ok(html.includes(c.label.replace(/'/g, "'")), c.id);
  assert.equal((html.match(/class="ck/g) || []).length, CLOCKS.length);
  assert.match(TRACKER_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.match(trackerPage({ gaze:40, levels:DREAD, list:[] }), /class="gs at"><div class="gn">10</);
});
