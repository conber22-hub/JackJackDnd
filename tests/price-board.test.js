import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceBoardPage, priceRow, coinWords, gazeMarkup, sellerBoard, wareOf, SELLERS, PRICE_CSS } from '../src/engine/price-board.js';
import { stockFor } from '../src/engine/trade.js';
import { SELLER_STOCK, ODD_STOCK } from '../src/data/trade.js';
import { PRINT_SHELF } from '../src/engine/print-shelf.js';

test('price board: coins said the way the table says them', () => {
  assert.equal(coinWords(2), '2 gp');
  assert.equal(coinWords(0.5), '5 sp');
  assert.equal(coinWords(0.01), '1 cp');
  assert.equal(coinWords(1.63), '1 gp 6 sp 3 cp');
  assert.equal(coinWords(0), 'free');
  assert.equal(gazeMarkup(0), 1); assert.equal(gazeMarkup(2), 1); assert.ok(Math.abs(gazeMarkup(5) - 1.3) < 1e-9);
});

test('price board: prices match what the trade window asks at the same Gaze', () => {
  for (const gaze of [1, 4, 7]){
    const stock = stockFor({ id:'s1', role:'smith' }, { place:'vallaki', gaze, day:1, seed:3 });
    assert.ok(stock.length);
    for (const s of stock) assert.equal(priceRow(s.n, gaze).gp, s.gp, `${s.n} at Gaze ${gaze}`);
  }
  assert.equal(priceRow('Longsword', 0).price, '15 gp');
  assert.match(priceRow('Dagger').what, /1d4 piercing/);
  assert.match(priceRow('Shield').what, /AC \+2/);
  assert.equal(priceRow('Nothing at all'), null);
});

test('price board: one page with every seller and every good', () => {
  const html = priceBoardPage({ gaze:5 });
  assert.equal((html.match(/class="pg"/g) || []).length, 1);
  assert.equal((html.match(/class="board"/g) || []).length, SELLERS.length);
  for (const n of [...Object.values(SELLER_STOCK).flat(), ...ODD_STOCK]) assert.ok(html.includes(`>${n.replace("'", '&#39;').replace('&#39;', "'")}<`) || html.includes(n), n);
  assert.match(html, /up 30 in a hundred/);
  assert.doesNotMatch(priceBoardPage({ gaze:1 }), /up \d+ in a hundred/);
  assert.ok((html.match(/<svg/g) || []).length >= 7, 'faces and painted tables');
  assert.equal(wareOf('Bell'), null); assert.equal(wareOf('Handaxe').k, 'axe'); assert.equal(wareOf('Potion of Healing').k, 'potion');
  assert.ok(sellerBoard({ role:'nobody', title:'X', line:'' }).includes('<ul></ul>'));
  assert.match(PRICE_CSS, /@media print\{\.intro\{display:none\}\}/);
  assert.ok(PRINT_SHELF.some(g => g.items.some(i => i.act === 'printPrices')));
});
