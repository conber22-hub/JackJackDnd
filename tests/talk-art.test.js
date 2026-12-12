import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { talkSVG, TALK_WAYS, TALK_FEELS } from '../src/engine/talk-art.js';
import { artFields } from '../src/engine/card-art-fields.js';

test('every way of talking to the folk is painted, warm when it works and cold when it does not', () => {
  const seen = new Set();
  for (const a of TALK_WAYS) for (const ok of [true, false]){
    const svg = talkSVG({ a, ok, folk:{ r:'farmer', n:'Ilka', s:'3' }, now:TALK_FEELS[0] });
    assert.match(svg, /^<svg[^>]*viewBox="0 0 640 280"/);
    assert.ok(!/NaN|undefined/.test(svg), a);
    assert.match(svg, /<svg x="392" y="40"/, `${a}: the person's face`);
    seen.add(svg.replace(/tk\d+_/g, ''));
  }
  assert.equal(seen.size, TALK_WAYS.length * 2 - 1);   // (can't pay looks the same either way)
  assert.match(talkSVG({ a:'persuade', ok:true }), /It works/);
  assert.match(talkSVG({ a:'deceive', ok:false, now:'hostile' }), /Now hostile/);
  assert.match(talkSVG({ a:'insight', folk:{ r:'dog', s:'2' } }), /viewBox="80 100 240 240"/);
  assert.equal(talkSVG({ a:'sing' }), '');
});

test('the talking cards carry their picture, and it survives the Chronicle', () => {
  const src = readFileSync(new URL('../src/game/folk.js', import.meta.url), 'utf8');
  assert.match(src, /talk:\{ a:approach, ok:!!out\.ok, f:faceOf\(p\), now:feel \}/);
  assert.match(src, /talk:\{ a:'broke', f:faceOf\(p\) \}/);
  assert.deepEqual(artFields({ talk:{ a:'bribe', ok:1, f:{ r:'smith', n:'Petru', s:'9', x:'drop' }, now:'friendly' } }), { talk:{ a:'bribe', ok:true, f:{ r:'smith', n:'Petru', s:'9' }, now:'friendly' } });
  assert.equal(artFields({ talk:{ a:'<script>' } }), null);
  assert.match(readFileSync(new URL('../src/ui/hud.js', import.meta.url), 'utf8'), /TALK_WAYS\.includes\(c\.talk\.a\) \? talkSVG/);
});
