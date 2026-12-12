import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { signpostSVG, SIGN_DIRS } from '../src/engine/signpost-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('a signpost is lettered with its roads, north at the top, and a bare one carries the crescent', () => {
  const svg = signpostSVG({ ways:[{ to:'Tser Pool', dir:'sw' }, { to:'Vallaki', dir:'w' }, { to:'Krezk', dir:'nw' }] });
  assert.match(svg, /^<svg[^>]*viewBox="0 0 640 320"/);
  const order = ['Krezk', 'Vallaki', 'Tser Pool'].map(t => svg.indexOf(`>${t}<`));
  assert.ok(order.every(i => i > 0) && order[0] < order[1] && order[1] < order[2]);
  assert.ok(signpostSVG({ ways:[{ to:'<b>', dir:'e' }] }).includes('&lt;b&gt;'));
  const bare = signpostSVG({ scraped:true });
  assert.match(bare, /words scraped off/); assert.match(bare, /#c8a870/);
  assert.equal(SIGN_DIRS.length, 8);
});

test('the cards keep the signpost small, and the roads at night and side roads are painted', () => {
  assert.deepEqual(artFields({ sign:{ w:[['Vallaki', 'w'], ['X', 'up'], ['<b>', 'e']] } }), { sign:{ w:[['Vallaki', 'w']] } });
  assert.deepEqual(artFields({ sign:{ x:1 } }), { sign:{ x:1 } });
  const ways = readFileSync(new URL('../src/game/ways.js', import.meta.url), 'utf8');
  assert.match(ways, /sign:\{ x:1 \}/); assert.match(ways, /sign:\{ w:ways\.slice\(0, 6\)/); assert.match(ways, /lines:s\.lines, sign:s\.sign/);
  assert.match(readFileSync(new URL('../src/game/overworld.js', import.meta.url), 'utf8'), /title:'The night on the road'[^\n]*rest:\{ k:wagonOut\(\)\?\.bunks \? 'road' : 'camp'/);
  assert.match(readFileSync(new URL('../src/game/trails.js', import.meta.url), 'utf8'), /title:base\.name[^\n]*place:base\.id, mood:placeMood/);
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /signpostSVG\(\{ ways:/);
});
