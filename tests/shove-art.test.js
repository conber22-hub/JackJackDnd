import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { shoveSVG, SHOVE_OUTS } from '../src/engine/shove-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every way a shove can go is painted', () => {
  const seen = new Set();
  for (const out of SHOVE_OUTS){
    const svg = shoveSVG({ out });
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(!/NaN|undefined|P_g/.test(svg), out);
    seen.add(svg.replace(/sh\d+_/g, ''));
  }
  assert.equal(seen.size, SHOVE_OUTS.length);
  assert.equal(shoveSVG({ out:'flies' }), '');
});

test('the last bare fight cards carry pictures: shove, reshaping, healing, the dragged body, Endless Division', () => {
  const src = readFileSync(new URL('../src/game/combat.js', import.meta.url), 'utf8');
  assert.match(src, /shove:\{ o:out \}, title:`\$\{a\.name\} shoves/);
  assert.match(src, /creature:plateFor\(nb\), title:`\$\{nb\.name\}`/);
  assert.match(src, /sigil, title:`\$\{c\.name\}: \$\{nm\}`, sub:who\.length > 1/);
  assert.match(src, /creature:plateFor\(BEST\[w\.bid\], w\), title:`\$\{w\.name\} drags/);
  assert.match(src, /creature:plateFor\(BEST\.handswarm\), cm:'special', title:'Endless Division'/);
  assert.deepEqual(artFields({ shove:{ o:'prone', x:1 } }), { shove:{ o:'prone' } });
  assert.equal(artFields({ shove:{ o:'<b>' } }), null);
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /SHOVE_OUTS\.includes\(c\.shove\.o\) \? shoveSVG/);
});
