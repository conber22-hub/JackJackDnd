import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { standeeOf, standeeSVG, standeePage, standeeList, STANDEE_CSS } from '../src/engine/standee-art.js';
import { BEST } from '../src/data/bestiary.js';

const big = Object.values(BEST).find(b => b.size === 2);
const huge = Object.values(BEST).find(b => b.size === 3);

test('a standee is one inch to a square: a hero or a Medium creature one inch wide, a Large one two', () => {
  const hero = standeeSVG(standeeOf({ kind:'pc', name:'Ilse', id:'h1' }));
  assert.match(hero, /width="25\.4mm"/);
  assert.match(standeeSVG(standeeOf({ kind:'monster', bid:'zombie', name:'Zombie' })), /width="25\.4mm"/);
  assert.match(standeeSVG(standeeOf({ kind:'monster', bid:big.id, name:big.name })), /width="50\.8mm"/);
  assert.match(standeeSVG(standeeOf({ kind:'monster', bid:huge.id, name:huge.name })), /width="76\.2mm"/);
  assert.equal(standeeOf({ kind:'monster', bid:'zombie', name:'Zombie', size:9 }).sq, 4, 'clamped');
});

test('it folds: two base tabs, the back upside down above the front, three dashed fold lines, the name on both faces', () => {
  const s = standeeSVG(standeeOf({ kind:'monster', bid:'zombie', name:'Zombie' }));
  assert.equal((s.match(/stroke-dasharray/g) || []).length, 3);
  assert.equal((s.match(/<clipPath id="sdc\d+">/g) || []).length, 2, 'the picture twice, each kept to its panel');
  assert.equal((s.match(/<svg/g) || []).length, 1, 'one svg, no nested ones');
  assert.ok((s.match(/rotate\(180/g) || []).length >= 2, 'the back and its name upside down');
  assert.equal((s.match(/>Zombie</g) || []).length, 4, 'on both faces and both tabs');
  const [w, h] = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
  const mm = s.match(/width="([\d.]+)mm" height="([\d.]+)mm"/).slice(1).map(Number);
  assert.ok(Math.abs(w / h - mm[0] / mm[1]) < .01, 'printed in proportion');
});

test('names are cleaned and long ones get smaller letters', () => {
  const s = standeeSVG(standeeOf({ kind:'pc', name:'<b>Bob</b>', id:'x' }));
  assert.ok(!s.includes('<b>'));
  const size = n => +standeeSVG(standeeOf({ kind:'pc', name:n, id:n })).match(/font-size="([\d.]+)" fill="#f1e3c0"/)[1];
  assert.ok(size('Rictavio the Bard') < size('Al'));
});

test('who gets printed: every hero, then one of each creature on this floor, never the fallen or the gone', () => {
  const T = [
    { id:'a', kind:'pc', name:'Ilse', floor:2 }, { id:'b', kind:'pc', name:'Dorin', floor:0, dead:true },
    { id:'c', kind:'monster', bid:'zombie', name:'Zombie', floor:0 }, { id:'d', kind:'monster', bid:'zombie', name:'Zombie', floor:0 },
    { id:'e', kind:'monster', bid:'zombie', name:'Zombie', floor:1 }, { id:'f', kind:'npc', name:'Ismark', floor:0 },
    { id:'g', kind:'monster', bid:'wolf', name:'Wolf', floor:0, flags:{ gone:true } }];
  assert.deepEqual(standeeList(T, 0).map(t => t.id), ['a', 'c', 'f']);
  const page = standeePage(standeeList(T, 0));
  assert.equal((page.match(/class="standee"/g) || []).length, 3);
  assert.match(page, /3 figures, one inch to a square/);
  assert.match(STANDEE_CSS, /print-color-adjust:exact/);
});

test('the Tokens tab has the button and it prints', () => {
  const panels = fs.readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  assert.match(panels, /data-act="printMinis"[^>]*>🖨 Print paper minis</);
  const events = fs.readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8');
  assert.match(events, /case 'printMinis': printStandees\(\); break;/);
  assert.match(events, /import \{ printStandees[^}]*\} from '\.\.\/game\/standees\.js';/);
});
