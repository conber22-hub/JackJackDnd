import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creatureCards, creatureCardList, creatureCardsPage, traitHTML, CARD_CSS } from '../src/engine/creature-cards.js';
import { BEST } from '../src/data/bestiary.js';

test('a creature card carries its painting, numbers, scores and attacks', () => {
  const b = BEST['srd-aboleth'];
  const { front, back } = creatureCards(b, { copies:2 });
  assert.match(front, /class="cc"/);
  assert.match(front, /<svg class="pl"/);
  assert.match(front, /Aboleth/);
  assert.match(front, new RegExp(`>${b.hpAverage}<`));
  assert.match(front, /Tentacle|Multiattack/);
  assert.match(front, /STR/);
  assert.equal((front.match(/class="wr"/g) || []).length, 2, 'a wound row for each of them');
  assert.ok(back.includes('class="cc bk'), 'a long creature gets a second card');
  assert.match(back, /Legendary Resistance/);
});

test('a short creature fits on one card', () => {
  const { front, back } = creatureCards({ id:'rat', name:'Cellar Rat', cr:'0', ac:10, hp:'1d4', speed:20, init:0, size:1, attacks:[{ n:'Bite', b:2, d:'1', t:'piercing' }], traits:['<b>Keen Smell.</b> Sniffs out blood.'] });
  assert.equal(back, '');
  assert.match(front, /Keen Smell/);
  assert.match(front, /Hit points · 1d4/);
});

test('traits keep their bold and nothing else', () => {
  assert.equal(traitHTML('<b>Bad.</b> it&#x27;s <script>x</script> & ok &lt;span class="m"&gt;y'), "<b>Bad.</b> it's x &amp; ok y");
  const { front } = creatureCards({ name:'<img src=x>', ac:'"1', hp:5, attacks:[{ n:'<i>', b:0, d:'1d4', t:'x' }] });
  assert.doesNotMatch(front, /<img/); assert.match(front, /&lt;i&gt;/);
});

test('the list keeps one card per kind and counts them', () => {
  const toks = [{ kind:'pc', name:'Ilse' }, { kind:'monster', bid:'srd-aboleth', name:'Aboleth' }, { kind:'monster', bid:'srd-aboleth', name:'Aboleth 2' }, { kind:'monster', bid:'stalker', name:'Hollowstalker' }, { kind:'monster', bid:'stalker', name:'x', dead:true }];
  const list = creatureCardList(toks, BEST);
  assert.equal(list.length, 2);
  assert.equal(list[0].copies, 2);
  const page = creatureCardsPage(list);
  assert.ok((page.match(/class="cc/g) || []).length >= 3);
  assert.match(CARD_CSS, /size:letter/);
  assert.equal(creatureCardsPage([]), '');
});
