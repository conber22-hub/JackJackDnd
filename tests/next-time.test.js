import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SESSIONS } from '../src/data/campaign.js';
import { nextSession, nextTimeMessage, nextTimeSVG, wrap } from '../src/engine/next-time.js';

test('the next session follows the one tonight, and there is none after the last', () => {
  assert.equal(nextSession(SESSIONS, 0).n, 1);
  assert.equal(nextSession(SESSIONS, 10).n, 11);
  const last = Math.max(...SESSIONS.map(s => s.n));
  assert.equal(nextSession(SESSIONS, last), null); assert.equal(nextTimeMessage(SESSIONS, last), null);
});

test('only the number, the day and the Gaze go to the screens', () => {
  const m = nextTimeMessage(SESSIONS, 3, '  Friday,   7 PM ', 6);
  assert.deepEqual(m, { t:'nextTime', n:4, when:'Friday, 7 PM', gaze:6 });
  assert.equal(nextTimeMessage(SESSIONS, 3, 'x'.repeat(200)).when.length, 48);
});

test('the hook wraps into lines that fit', () => {
  const l = wrap('The hole in the lake goes all the way down to the bottom of the valley', 26);
  assert.ok(l.length > 1 && l.every(x => x.length <= 26));
  assert.deepEqual(wrap('', 10), []);
});

test('every session but the first can be teased: its title card, its hook, and when', () => {
  for (const s of SESSIONS.filter(x => x.n > 0)){
    const svg = nextTimeSVG(s, { when:'Friday <7>', gaze:2 });
    assert.match(svg, /Next time…/); assert.match(svg, new RegExp(`SESSION ${s.n}<`));
    assert.match(svg, /Friday &lt;7&gt;/); assert.doesNotMatch(svg, /NaN|undefined/);
    const first = wrap(s.hook, 26)[0];
    assert.ok(svg.includes(first.replace(/&/g, '&amp;').replace(/"/g, '&quot;')), first);
  }
  assert.doesNotMatch(nextTimeSVG(SESSIONS[2], {}), /We meet again/);
  assert.doesNotMatch(nextTimeSVG(SESSIONS[2], { gaze:5 }), /#7a0a0a/);
  assert.match(nextTimeSVG(SESSIONS[2], { gaze:6 }), /#7a0a0a/);
});

test('the Story tab offers it and the TV draws it', () => {
  assert.match(readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8'), /data-act="ntNext"/);
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'nextTime'/);
});
