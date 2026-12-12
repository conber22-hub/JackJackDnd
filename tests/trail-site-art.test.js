import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { trailSiteSVG, TRAIL_SITE_ART } from '../src/engine/trail-site-art.js';
import { TRAIL_SITES } from '../src/data/road-exploration.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every side road place is painted, each its own picture', () => {
  assert.deepEqual([...TRAIL_SITE_ART].sort(), TRAIL_SITES.map(s => s.name).sort());
  const seen = new Set();
  for (const s of TRAIL_SITES){
    const svg = trailSiteSVG(s.name);
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(!/NaN|undefined/.test(svg), s.name);
    seen.add(svg.replace(/ts\d+_/g, ''));
  }
  assert.equal(seen.size, TRAIL_SITES.length);
  assert.equal(trailSiteSVG('Nowhere'), '');
});

test('reaching a side road place shows it', () => {
  assert.match(readFileSync(new URL('../src/game/trails.js', import.meta.url), 'utf8'), /flair:siteBlurb\(name\), site:name/);
  assert.deepEqual(artFields({ site:'The Widow’s Ford' }), { site:'The Widow’s Ford' });
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /TRAIL_SITE_ART\.includes\(c\.site\) \? trailSiteSVG/);
});
