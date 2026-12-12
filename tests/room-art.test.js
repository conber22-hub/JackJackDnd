import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { roomSVG, ROOM_ART } from '../src/engine/room-art.js';
import { ROOM_TYPES } from '../src/data/rooms.js';
import { THEMES } from '../src/data/themes.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every kind of room is painted, in any floor\'s colours', () => {
  assert.deepEqual([...ROOM_ART].sort(), Object.keys(ROOM_TYPES).sort());
  const seen = new Set();
  for (const t of ROOM_ART){
    for (const th of Object.values(THEMES).filter(x => x.floor)){
      const svg = roomSVG({ t, c:[th.floor, th.wall, th.trim, th.mist], cave:(th.cave || 0) > .6, s:4 });
      assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
      assert.ok(!/NaN|undefined|P_/.test(svg), `${t} on ${th.id}`);
    }
    seen.add(roomSVG({ t, s:1 }).replace(/rm\d+_/g, ''));
  }
  assert.equal(seen.size, ROOM_ART.length);
  assert.notEqual(roomSVG({ t:'crypt', cave:true }).replace(/rm\d+_/g, ''), roomSVG({ t:'crypt' }).replace(/rm\d+_/g, ''));
  assert.equal(roomSVG({ t:'ballroom' }), '');
  assert.ok(!/url\(javascript/.test(roomSVG({ t:'lair', c:['red;x', 'url(javascript:1)'] })));
});

test('reading a room aloud shows it, and it survives the Chronicle', () => {
  assert.match(readFileSync(new URL('../src/game/rooms.js', import.meta.url), 'utf8'), /room:\{ t:r\.type \|\| 'chamber', c:\[th\.floor, th\.wall, th\.trim, th\.mist\]/);
  assert.deepEqual(artFields({ room:{ t:'crypt', c:['#112233', 'bad', '#445566'], cave:1, s:3.5 } }), { room:{ t:'crypt', c:['#112233', '', '#445566'], cave:true, s:3 } });
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /ROOM_ART\.includes\(c\.room\.t\) \? roomSVG/);
});
