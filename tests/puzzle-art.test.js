import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makePuzzle, view, act, KINDS } from '../src/engine/puzzles.js';
import { puzzleArtSVG, SIGNS } from '../src/engine/puzzle-art.js';
import { SYMBOLS } from '../src/data/puzzles.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every kind of puzzle paints as it stands, and gold when solved', () => {
  for (const k of KINDS) for (const d of [1, 2, 3]){
    const v = view(makePuzzle(k.id, { seed:`t${d}`, difficulty:d }));
    const a = puzzleArtSVG(v);
    assert.match(a, /^<svg[\s\S]*<\/svg>$/, k.id); assert.ok(!/NaN|undefined/.test(a), k.id);
    assert.ok(!/pzSolved\)"/.test(a)); assert.match(puzzleArtSVG({ ...v, solved:true }), /url\(#pzSolved\)/);
  }
  assert.equal(puzzleArtSVG(null), ''); assert.equal(puzzleArtSVG({ kind:'nope' }), '');
});
test('every seal sign is drawn', () => { for (const s of SYMBOLS) assert.ok(SIGNS[s.id], s.id); });
test('the mirrors board: each pane can be tapped (or not, on a card), and the light is drawn along its path', () => {
  const v = view(makePuzzle('mirrors', { seed:'m', difficulty:2 }));
  const panes = v.grid.join('').split('').filter(c => c === '/' || c === '\\').length;
  assert.equal((puzzleArtSVG(v).match(/data-pz='\{"type":"rotate"/g) || []).length, panes);
  assert.equal((puzzleArtSVG(v, { tap:false }).match(/data-pz=/g) || []).length, 0);
  assert.match(puzzleArtSVG(v), /<polyline points="/);
});
test('the picture follows the play: a rung bell swings and is numbered', () => {
  const s = makePuzzle('levers', { seed:'b', difficulty:1 }), v = view(s);
  const one = view(act(s, { type:'pull', lever:0 }).state);
  assert.notEqual(puzzleArtSVG(v), puzzleArtSVG(one));
});
test('the picture uses only the public view: nothing secret goes into it, and the Chronicle can keep it', () => {
  const s = makePuzzle('riddle', { seed:'r', difficulty:2 });
  assert.ok(!puzzleArtSVG(view(s, { dm:true })).includes(s.secret.answer));
  assert.ok(artFields({ puzzle:view(s) }).puzzle);
});
