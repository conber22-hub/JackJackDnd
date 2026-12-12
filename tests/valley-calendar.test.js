import { test } from 'node:test';
import assert from 'node:assert/strict';
import { moonOf, moonPhase, phaseName, moonSVG, calendarDays, calendarPage, MOONS, MOON_DAYS, YEAR_DAYS } from '../src/engine/valley-calendar.js';
import { weatherFor } from '../src/engine/weather.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test('thirteen moons of 28 days make the weather\'s year', () => {
  assert.equal(MOONS.length * MOON_DAYS, YEAR_DAYS);
  assert.deepEqual(moonOf(1), { n:1, name:MOONS[0], first:1, year:1, season:'autumn' });
  assert.equal(moonOf(29).n, 2); assert.equal(moonOf(29).first, 29);
  assert.equal(moonOf(365).n, 1); assert.equal(moonOf(365).year, 2);
  // the moon's season agrees with the weather's season at the moon's middle day
  for (let n = 0; n < 13; n++){ const mid = n * 28 + 14; assert.equal(moonOf(mid).season, weatherFor(mid, { seed:'x' }).season, `moon ${n + 1}`); }
});

test('the moon is new on the first day and full on the fifteenth', () => {
  assert.equal(moonPhase(1), 0); assert.equal(phaseName(moonPhase(1)), 'New moon');
  assert.equal(phaseName(moonPhase(15)), 'Full moon'); assert.equal(phaseName(moonPhase(8)), 'First quarter');
  assert.match(moonSVG(.5), /<circle[^>]*fill="#f0e8c8"/);
  assert.doesNotMatch(moonSVG(0), /f0e8c8/);
  assert.match(moonSVG(.8), /scale\(-1 1\)/);   // waning lit on the left
});

test('the DM sees three likely days ahead, the players none', () => {
  const where = { 3:'Vallaki' };
  const dm = calendarDays({ day:10, seed:'s', gaze:3, where, here:'Krezk' });
  assert.equal(dm.length, 28); assert.equal(dm[0].day, 1);
  assert.ok(dm.slice(0, 10).every(b => b.wx)); assert.ok(dm.slice(10, 13).every(b => b.wx && b.likely)); assert.ok(dm.slice(13).every(b => !b.wx));
  assert.equal(dm[9].today, true); assert.equal(dm[9].place, 'Krezk'); assert.equal(dm[2].place, 'Vallaki');
  assert.equal(dm[14].full, true);
  assert.equal(dm[4].wx.kind, weatherFor(5, { seed:'s', gaze:3, hour:12 }).kind);
  const pl = calendarDays({ day:10, seed:'s', gaze:3, players:true });
  assert.ok(pl.slice(10).every(b => !b.wx && !b.likely));
});

test('the page has a box a day, today ringed, and only the DM\'s copy says likely', () => {
  const html = calendarPage({ day:33, seed:'s', gaze:2, where:{ 30:'Krezk & Co' } });
  assert.equal((html.match(/<td class="day/g) || []).length, 28);
  assert.equal((html.match(/day today/g) || []).length, 1);
  assert.match(html, /The Smoke Moon/); assert.match(html, /Krezk &amp; Co/); assert.match(html, /Likely:/);
  assert.doesNotMatch(calendarPage({ day:33, seed:'s', players:true }), /Likely:/);
});

test('both calendars are on the print shelf', () => {
  const all = PRINT_SHELF.flatMap(g => g.items).filter(i => i.act === 'printCalendar');
  assert.deepEqual(all.map(i => i.k || ''), ['', 'players']);
});

test('the moon lights an outdoor night: dim when new, bright when full, red from Gaze 6', async () => {
  const { moonlight, moonLit } = await import('../src/engine/valley-calendar.js');
  assert.equal(moonLit(1), 0); assert.equal(moonLit(15), 1);
  const nw = moonlight(1), full = moonlight(15), red = moonlight(15, 9), redNew = moonlight(1, 9);
  assert.ok(nw.k < 1 && full.k > 1);
  assert.equal(nw.color, redNew.color);   // no moon, no blood on it
  const R = c => parseInt(c.slice(1, 3), 16), B = c => parseInt(c.slice(5, 7), 16);
  assert.ok(R(red.color) - B(red.color) > R(full.color) - B(full.color));
});

test('players are sent the valley\'s day for their moon', async () => {
  const { redactForPlayers } = await import('../src/engine/redact.js');
  const s = { meta:{ seed:'x' }, floors:[], tokens:[], campaign:{ valley:{ day:15, hour:23 } } };
  const out = redactForPlayers(s);
  assert.equal(out.day, 15); assert.equal(out.hour, 23);
});

test('the season sets leaves, petals or fireflies drifting, and the weather can wash them out', async () => {
  const { seasonDrift } = await import('../src/engine/valley-calendar.js');
  assert.equal(seasonDrift({ day:5 }).kind, 'leaves'); assert.equal(seasonDrift({ day:5, gaze:7 }).red, true);
  assert.equal(seasonDrift({ day:5, fall:'drizzle' }).kind, 'leaves'); assert.equal(seasonDrift({ day:5, fall:'rain' }), null);
  assert.equal(seasonDrift({ day:9 * 28 + 3, hour:12 }).kind, 'petals'); assert.equal(seasonDrift({ day:9 * 28 + 3, hour:22 }), null);
  assert.equal(seasonDrift({ day:11 * 28 + 3, hour:22 }).kind, 'fireflies'); assert.equal(seasonDrift({ day:11 * 28 + 3, hour:12 }), null);
  assert.equal(seasonDrift({ day:11 * 28 + 3, hour:1, gaze:9 }).red, true);
  assert.equal(seasonDrift({ day:5 * 28 + 3 }), null);   // winter: the snow does it
  assert.equal(seasonDrift({}), null);
});
