import test from 'node:test';
import assert from 'node:assert/strict';
import { posterSVG, sessionPoster, sceneFor, posterForNumber, PALETTES } from '../src/engine/poster.js';
import { SESSIONS } from '../src/data/campaign.js';

const wellFormed = svg => {
  assert.match(svg, /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.ok(svg.trimEnd().endsWith('</svg>'));
  assert.ok(!/NaN|undefined|Infinity/.test(svg), 'no broken numbers');
  for (const tag of ['g', 'defs', 'linearGradient', 'radialGradient', 'filter']) {
    const open = (svg.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length, close = (svg.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    assert.equal(open, close, `<${tag}> opens and closes`);
  }
};

test('every session has a well-formed poster with its own title', () => {
  for (const s of SESSIONS) {
    const svg = sessionPoster(s, { w:960, h:540 });
    wellFormed(svg);
    assert.ok(PALETTES[sceneFor(s)], `session ${s.n} has a scene`);
    assert.match(svg, new RegExp(`SESSION ${s.n}<`));
  }
});

test('Arc II posters show their own places', () => {
  const scenes = Object.fromEntries(SESSIONS.filter(s => s.n >= 11).map(s => [s.n, sceneFor(s)]));
  assert.deepEqual(scenes, { 11:'castle', 12:'winery', 13:'abbey', 14:'marsh', 15:'tower', 16:'beacon', 17:'hill', 18:'lake', 19:'depths' });
});

test('the same session draws the same poster everywhere; text is escaped', () => {
  const s = SESSIONS.find(x => x.n === 11);
  assert.equal(sessionPoster(s), sessionPoster(s));
  const evil = posterSVG({ title:'<script>alert(1)</script>', sub:'"&\'' });
  wellFormed(evil); assert.ok(!evil.includes('<script>'));
  assert.equal(posterForNumber(SESSIONS, 999), '');
  assert.equal(posterForNumber(SESSIONS, '11'), sessionPoster(s));
});

test('Arc I has places of its own, not one village for every session', async () => {
  const { SESSIONS } = await import('../src/data/campaign.js');
  const { sceneFor, sessionPoster } = await import('../src/engine/poster.js');
  const arc1 = SESSIONS.filter(s => s.n <= 10).map(sceneFor);
  assert.ok(new Set(arc1).size >= 9, `Arc I scenes: ${arc1.join(', ')}`);
  for (const s of SESSIONS){ const svg = sessionPoster(s, { w:800, h:450 }); assert.ok(!/NaN|undefined/.test(svg), `session ${s.n}`); }
});

test('every place in the valley paints as its own vista', async () => {
  const { VALLEY_PLACES } = await import('../src/data/barovia-map.js');
  const { placePoster, sceneForPlace } = await import('../src/engine/poster.js');
  for (const p of VALLEY_PLACES){
    const svg = placePoster(p, { w:640, h:360 });
    assert.match(svg, /^<svg /); assert.ok(!/NaN|undefined/.test(svg), p.id);
    assert.ok(svg.includes(p.name.replace(/^The /, '').toUpperCase().replace(/'/g, '&#39;')), `${p.id} titled`);
    assert.ok(PALETTES[sceneForPlace(p)], `${p.id} has a palette`);
  }
  assert.equal(sceneForPlace({ id:'krezk', kind:'town' }), 'abbey');
  assert.equal(placePoster(null), '');
});

test('the cover is the castle with no frame and no title, filling its box', async () => {
  const { coverSVG, posterSVG } = await import('../src/engine/poster.js');
  const s = coverSVG();
  assert.ok(!s.includes('<text'), 'no title on the cover');
  assert.match(s, /preserveAspectRatio="xMidYMax slice"/);
  assert.ok(!/NaN|undefined/.test(s));
  assert.equal(s, coverSVG());
  assert.ok(posterSVG({ scene:'castle', title:'Still titled' }).includes('STILL TITLED'), 'posters keep their titles');
});
