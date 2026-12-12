import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heroRecipe, heroCameoSVG, heroBadgeSVG } from '../src/engine/hero-portrait.js';
import { heroLook } from '../src/engine/look.js';
import { portraitSVG } from '../src/engine/portrait.js';

const TIEF = { body:'tiefling', skin:'#a04848', hair:'long', hairCol:'#1a1418', horns:'curled', hornCol:'#2a2224', outfit:'robe', c1:'#3a1a4a', c2:'#c8a040', glow:true, eyes:'#ffd040' };
test('a hero with no picture gets a painted cameo from the look they chose', () => {
  const R = heroRecipe(TIEF, { name:'Vex', title:'Hexblade' });
  assert.equal(R.skin, '#a04848'); assert.equal(R.crown, 'horns'); assert.equal(R.eyes, '#ffd040'); assert.equal(R.garb[0], 'robe');
  assert.equal(heroRecipe({ body:'elf' }).ears, 'pointed');
  assert.equal(heroRecipe({ cloak:'hood', cloakCol:'#223344' }).hair.join(), 'covered,#223344');
  const s = heroCameoSVG(TIEF, { name:'Vex', title:'Hexblade' });
  assert.ok(s.includes('VEX') && s.includes('Hexblade')); assert.ok(!/NaN|undefined/.test(s));
  assert.equal(s, heroCameoSVG(TIEF, { name:'Vex', title:'Hexblade' }));
});
test('any sheet, even an empty one, paints; the badge is cropped to the face with no nameplate', () => {
  for (const h of [{}, { name:'Nobody' }, { name:'Kira', species:'Dwarf', cls:'Fighter' }]){
    const s = heroBadgeSVG(heroLook(h), { name:h.name });
    assert.ok(!/NaN|undefined/.test(s)); assert.ok(!s.includes('<text'));
    assert.match(s, /viewBox="90 92 220 220" preserveAspectRatio="xMidYMid slice"/);
  }
});
test('two heroes never share gradient ids on one page, and the campaign faces are unchanged', () => {
  const a = heroCameoSVG({ skin:'#d9a57e' }, { name:'A' }).match(/id="(pt[^"]+?)bg"/)[1], b = heroCameoSVG({ skin:'#6a4028' }, { name:'A' }).match(/id="(pt[^"]+?)bg"/)[1];
  assert.notEqual(a, b);
  assert.ok(portraitSVG('count').includes('STRAHD'));
});
