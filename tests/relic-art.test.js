import test from 'node:test';
import assert from 'node:assert/strict';
import { relicSVG, relicCardSVG, armsShelfSVG, RELIC_KINDS, RELIC_GLOW, RELIC_LABEL } from '../src/engine/relic-art.js';
import { CAMPAIGN } from '../src/data/campaign.js';

test('every one of Arc II\'s arms has its own painted relic, glow and label', () => {
  for (const a of CAMPAIGN.arms){
    assert.ok(RELIC_KINDS.includes(a.id), `no relic for ${a.id}`); assert.ok(RELIC_GLOW[a.id]); assert.ok(RELIC_LABEL[a.id]);
    const s = relicSVG(a.id); assert.match(s, /^<svg/); assert.ok(!/NaN|undefined/.test(s), a.id);
  }
  assert.equal(new Set(RELIC_KINDS.map(k => relicSVG(k).replace(/rl\d+_/g, ''))).size, RELIC_KINDS.length);
});
test('a relic not yet won is a dark shape with a question on it', () => {
  const dark = relicSVG('flame', { lit:false });
  assert.ok(dark.includes('>?<')); assert.ok(!dark.includes('#ffb040'));
  assert.ok(relicSVG('nothing-known').includes('>?<'));
});
test('the card and the shelf: the relic on velvet, all six in their alcoves with what is held lit', () => {
  const c = relicCardSVG('heart'); assert.match(c, /viewBox="0 0 640 320"/); assert.ok(!/NaN|undefined/.test(c));
  const sh = armsShelfSVG(CAMPAIGN.arms, { salt:true });
  assert.equal((sh.match(/>\?</g) || []).length, CAMPAIGN.arms.length - 1);
  assert.ok(sh.includes('The salt'));
  assert.equal((armsShelfSVG(CAMPAIGN.arms, Object.fromEntries(CAMPAIGN.arms.map(a => [a.id, true]))).match(/>\?</g) || []).length, 0);
});
