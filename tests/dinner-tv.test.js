import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dinnerMessage, dinnerSVG, seatSpots } from '../src/engine/dinner-tv.js';

const heroes = ['Mira', 'Ash', 'Kestrel'];
const courses = [{ name:'Mira', home:'Woodsmoke and baked apples' }, { name:'Ash', home:'Rain on hot stone' }];

test('every hero gets a place, Ireena among them, covers down until lifted', () => {
  const m = dinnerMessage({ heroes, courses });
  assert.equal(m.t, 'dinner');
  assert.deepEqual(m.seats.map(s => s.name), ['Mira', 'Ash', 'Ireena', 'Kestrel']);
  assert.ok(m.seats.every(s => !s.lifted));
  assert.ok(m.seats.every(s => !('home' in s)), 'no smell of home reaches the screen before its cover lifts');
  assert.equal(m.reveal, '');
});

test('only a lifted cover sends its words, and Ireena\'s never lifts', () => {
  const m = dinnerMessage({ heroes, courses, lifted:['Mira', 'Ireena', 'Nobody'], reveal:'Mira', gaze:7 });
  assert.equal(m.seats.find(s => s.name === 'Mira').home, 'Woodsmoke and baked apples');
  assert.equal(m.seats.find(s => s.name === 'Ash').home, undefined);
  assert.equal(m.seats.find(s => s.name === 'Ireena').lifted, false);
  assert.equal(m.reveal, 'Mira');
  assert.equal(dinnerMessage({ heroes, courses, lifted:[], reveal:'Ash' }).reveal, '', 'no reveal for a cover still down');
});

test('places alternate sides and grow nearer the foot of the table', () => {
  const s = seatSpots(6);
  assert.deepEqual(s.map(p => p.side), [-1, 1, -1, 1, -1, 1]);
  assert.ok(s[4].y > s[2].y && s[2].y > s[0].y);
  assert.ok(s[4].s > s[0].s);
});

test('the painting: the empty chair, the covers, the words under a lifted one; red from Gaze 6', () => {
  const calm = dinnerSVG(dinnerMessage({ heroes, courses }));
  assert.match(calm, /THE COUNT'S TABLE/);
  assert.match(calm, /No one has said for whom/);
  assert.doesNotMatch(calm, /UNDER/);
  assert.equal((calm.match(/url\(#dnSilver\)"\/><path d="M-42/g) || []).length, 4);
  const up = dinnerSVG(dinnerMessage({ heroes, courses, lifted:['Mira'], reveal:'Mira', gaze:6 }));
  assert.match(up, /UNDER MIRA'S COVER/);
  assert.match(up, /Woodsmoke and baked apples/);
  assert.match(up, /#c02818/);
  assert.doesNotMatch(calm, /#c02818/);
  const blank = dinnerSVG(dinnerMessage({ heroes, courses:[], lifted:['Kestrel'], reveal:'Kestrel' }));
  assert.match(blank, /cannot say how he knew/);
});

test('wired: Story tab buttons, the TV case, the DM action', () => {
  assert.match(readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8'), /data-act="ntDinner"/);
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'dinner'/);
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /case 'ntDinner': showDinner/);
});
