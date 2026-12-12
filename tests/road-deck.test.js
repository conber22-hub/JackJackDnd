import { test } from 'node:test';
import assert from 'node:assert/strict';
import { roadDeckPage, roadCardHTML, roadWhen, roadBrings, ROAD_DECK_CSS } from '../src/engine/road-deck.js';
import { ROAD_EVENTS } from '../src/data/barovia-map.js';
import { BEST } from '../src/data/bestiary.js';

test('a road card says what it brings, when it comes and how common it is', () => {
  const hounds = ROAD_EVENTS.find(e => e.label === 'The Count\'s hounds');
  const html = roadCardHTML(hounds, BEST);
  assert.match(html, /Count's hounds/);
  assert.match(html, /Barovian Wolf ×2/);
  assert.match(html, /Gaze 4 or more/);
  assert.equal((html.match(/<i class="on">/g) || []).length, hounds.w);
  assert.equal(roadWhen({}), 'Any time');
  assert.match(roadWhen({ undertow:3, bloom:true }), /Undertow clock 3 or more, once the Bloom is loose/);
  assert.equal(roadBrings({ enc:[['zombie', 1]] }, BEST), BEST.zombie.name);
});

test('the deck has every event, nine to a page, and a page of backs', () => {
  const html = roadDeckPage(ROAD_EVENTS, BEST);
  assert.equal((html.match(/class="rc/g) || []).length, ROAD_EVENTS.length);
  assert.equal((html.match(/class="pg"/g) || []).length, Math.ceil(ROAD_EVENTS.length / 9) + 1);
  assert.equal((html.match(/class="bc"/g) || []).length, 9);
  assert.match(html, /THE ROAD/);
  assert.ok(!/<script/i.test(html));
  assert.match(ROAD_DECK_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.match(roadCardHTML({ label:'<b>x</b>', text:'a & b' }, BEST), /&lt;b&gt;x&lt;\/b&gt;.*a &amp; b/s);
});
