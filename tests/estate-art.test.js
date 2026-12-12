import test from 'node:test';
import assert from 'node:assert/strict';
import { estateSceneSVG, estatePicOf, moduleIds, hashName, ESTATE_KINDS } from '../src/engine/estate-art.js';
import { MODULES } from '../src/data/holdings.js';
import { KINDS } from '../src/data/holdings.js';

test('estate art: every kind of holding paints, empty or full', () => {
  assert.deepEqual([...ESTATE_KINDS].sort(), Object.keys(KINDS).sort());
  const all = MODULES.map(m => m.id);
  for (const kind of ESTATE_KINDS){
    for (const built of [[], all]){
      const s = estateSceneSVG({ kind, built, crew:9, wagons:5, seed:hashName(kind) });
      assert.match(s, /^<svg [^>]*viewBox="0 0 640 300"/);
      assert.ok(s.endsWith('</svg>'));
      assert.ok(!/NaN|undefined/.test(s), `${kind} paints clean`);
    }
  }
});

test('estate art: what stands changes the picture, and work in progress stands in scaffolding', () => {
  const bare = estateSceneSVG({ kind:'outpost', seed:1 });
  const walled = estateSceneSVG({ kind:'outpost', built:['palisade', 'gate', 'watchtower'], seed:1 });
  const going = estateSceneSVG({ kind:'outpost', building:['cottage'], seed:1 });
  assert.notEqual(bare, walled);
  assert.notEqual(bare, going);
  assert.match(going, /stroke="#8a6a3e"/, 'scaffold poles');
  assert.match(estateSceneSVG({ kind:'house', built:['cottage', 'kitchen'], seed:2 }), /stroke="#9a9490"/, 'kitchen smoke');
  assert.match(estateSceneSVG({ kind:'fort', built:['hall', 'stone-wall'], raid:true, seed:3 }), /#ff5a20/, 'raid torches');
});

test('estate art: a summary from the phones turns into the scene, by id or by name', () => {
  assert.deepEqual(moduleIds([{ name:'Cottage' }, { id:'well', name:'Well' }, 'gate', { name:'Nonsense' }]), ['cottage', 'well', 'gate']);
  const pic = estatePicOf({ holding:{ name:'The Lantern House', kind:'house' }, modules:[{ name:'Cottage', built:true }, { id:'garden', name:'Garden', built:false }],
    building:[{ name:'Well', pct:40 }], crew:[{}, {}], wagons:[{}] });
  assert.deepEqual(pic.built, ['cottage']);
  assert.deepEqual(pic.building, ['garden', 'well']);
  assert.equal(pic.crew, 2); assert.equal(pic.wagons, 1);
  assert.equal(pic.seed, hashName('The Lantern House'));
  assert.equal(estatePicOf(null), null);
  assert.equal(estateSceneSVG(pic), estateSceneSVG(pic), 'the same place paints the same way on every screen');
});
