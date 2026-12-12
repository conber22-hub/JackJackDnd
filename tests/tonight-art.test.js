import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SESSIONS } from '../src/data/campaign.js';
import { tonightMessage, tonightSVG, medallionSlots } from '../src/engine/tonight-art.js';

const toks = n => Array.from({ length:n }, (_, i) => ({ id:'h' + i, kind:'pc', name:'Hero ' + i, look:{}, dead:i === 1 }));
test('the message is the company\'s, with the session number', () => {
  const m = tonightMessage(6, [...toks(3), { id:'m', kind:'monster', name:'Wolf' }], { day:13, gaze:4 });
  assert.equal(m.t, 'tonight'); assert.equal(m.n, 6); assert.equal(m.day, 13); assert.equal(m.heroes.length, 3);
  assert.ok(!m.heroes.some(h => h.name === 'Wolf'));
});

test('medallions sit centred and never off the screen', () => {
  for (const n of [1, 5, 8, 10]){
    const s = medallionSlots(n);
    assert.equal(s.length, n);
    assert.ok(s[0].cx - s[0].r > 0 && s.at(-1).cx + s.at(-1).r < 1600);
    assert.ok(Math.abs((s[0].cx + s.at(-1).cx) / 2 - 800) < 1);
  }
});

test('the opening: tonight\'s title, the day and moon, a medallion for each hero, the fallen dimmed', () => {
  const s = SESSIONS.find(x => x.n === 6), svg = tonightSVG(s, tonightMessage(6, toks(4), { day:13, gaze:3 }));
  assert.match(svg, /TONIGHT/); assert.match(svg, /Day 13, /); assert.equal((svg.match(/clip-path="url\(#tn\d\)"/g) || []).length, 4);
  assert.match(svg, /opacity="\.5"/); assert.doesNotMatch(svg, /NaN|undefined/);
  assert.doesNotMatch(svg, /#a01010/);
  assert.match(tonightSVG(s, tonightMessage(6, toks(2), { day:3, gaze:7 })), /#a01010/);
  assert.doesNotMatch(tonightSVG(s, { heroes:[], gaze:1 }), /Day /);
});

test('the Story tab offers it and the TV draws it', () => {
  assert.match(readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8'), /data-act="ntTonight"/);
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'tonight'/);
});
