import test from 'node:test';
import assert from 'node:assert/strict';
import { artFields } from '../src/engine/card-art-fields.js';

test('chronicle art: a card keeps only the small fields its picture is drawn from', () => {
  assert.deepEqual(artFields({ title:'Session 11', lines:['a', 'b'], poster:11, secret:'x' }), { poster:11 });
  assert.deepEqual(artFields({ place:'vallaki', mood:'burned', seed:42.7, title:'Vallaki' }), { place:'vallaki', mood:'burned', seed:42 });
  assert.deepEqual(artFields({ downtime:{ a:'carouse', col:'#2a4a6a', seed:3 } }), { downtime:{ a:'carouse', col:'#2a4a6a', seed:3 } });
  assert.deepEqual(artFields({ fortune:['tome', 'symbol'] }), { fortune:['tome', 'symbol'] });
  assert.equal(artFields({ title:'A plain card', lines:['nothing to paint'] }), null);
  assert.equal(artFields({ mood:'watched', seed:3 }), null, 'a mood or a seed alone paints nothing');
  assert.equal(artFields(null), null);
});

test('chronicle art: nothing odd or big gets kept', () => {
  assert.equal(artFields({ place:'<img src=x onerror=alert(1)>' }), null);
  assert.equal(artFields({ poster:1e9 }), null);
  assert.equal(artFields({ gaze:42 }), null);
  assert.equal(artFields({ find:[{ n:'x'.repeat(5000) }] }), null);
  assert.equal(artFields({ creature:{ id:'zombie', name:'Zombie' } }).creature.id, 'zombie');
});
