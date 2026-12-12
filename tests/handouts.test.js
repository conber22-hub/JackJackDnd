import test from 'node:test';
import assert from 'node:assert/strict';
import { HANDOUTS, handoutsFor, handoutSVG } from '../src/engine/handouts.js';
import { SESSIONS } from '../src/data/campaign.js';

test('every handout is a well-formed picture for a real session', () => {
  const ids = new Set();
  for (const h of HANDOUTS) {
    assert.ok(!ids.has(h.id), `${h.id} is unique`); ids.add(h.id);
    assert.ok(SESSIONS.some(s => s.n === h.session), `${h.id}: session ${h.session} exists`);
    const svg = handoutSVG(h.id);
    assert.match(svg, /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.ok(svg.endsWith('</svg>'));
    assert.ok(!/NaN|undefined|Infinity/.test(svg), `${h.id}: no broken numbers`);
    for (const tag of ['g', 'defs', 'text', 'filter', 'clipPath']) {
      const open = (svg.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length, close = (svg.match(new RegExp(`</${tag}>`, 'g')) || []).length;
      assert.equal(open, close, `${h.id}: <${tag}> opens and closes`);
    }
    assert.equal(handoutSVG(h.id), svg, `${h.id} draws the same every time`);
  }
  assert.deepEqual(handoutsFor(11).map(h => h.id), ['invitation']);
  assert.equal(handoutSVG('nope'), '');
});
