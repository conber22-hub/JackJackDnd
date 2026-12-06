import { test, preparePage, arena, startDM, expect } from './helpers.js';
import { expectEndTurnInView, watchCombatDice, expectCombatDiceInView } from './combat-layout.js';

test('seated combat HUD against a zombie (local state fixture, no WebRTC)', async ({ browser, baseURL }) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:390, height:844 }, isMobile:true, hasTouch:true });
  try {
    const p = await context.newPage();
    await preparePage(p, { handheld:true });
    await startDM(p);
    await arena(p, []);
    await p.evaluate(() => {
      const D = window.DreadDelve, h = D.newHero('Cleric');
      h.name = 'Ada'; h.id = 'ada-hh';
      const me = D.applyCharacter(h, { owner:'Ada' });
      me.floor = 0; me.x = 6; me.y = 10;
      D.placeMonster('zombie', { floor:0, x:7, y:10 });
      const z = D.get().tokens.find(x => x.kind === 'monster');
      z.hp = z.maxHp = 100;
      D.rollInitiative({ ids:[me.id, z.id] });
      if (D.get().combat.order[D.get().combat.idx] !== me.id) D.nextTurn();
      D.ui.role = 'player'; D.ui.myToken = me.id;
    });
    await expect(p.locator('#tbFight')).toContainText('Your turn');
    await expect(p.locator('body')).toHaveClass(/hh-subon/);
    await expectEndTurnInView(p, '#tbFight', '[data-tb="endturn"]');
    await watchCombatDice(p, '#tableHud', 'Ada');
    await p.evaluate(() => {
      const D = window.DreadDelve, me = D.tokById(D.ui.myToken), z = D.get().tokens.find(t => t.kind === 'monster');
      D.doAttack(me.id, z.id, 0, 'normal', { d20:15 });
    });
    await expectCombatDiceInView(p);
    await p.setViewportSize({ width:320, height:640 });
    await expectEndTurnInView(p, '#tbFight', '[data-tb="endturn"]');
    await p.setViewportSize({ width:844, height:390 });
    await expect(p.locator('body')).not.toHaveClass(/hh-subon/);
    expect(await p.locator('#tbFight .wd-fightinfo').evaluate(el => getComputedStyle(el).display)).toBe('contents');
    await expect(p.locator('#tbFight [data-tb="endturn"]')).toBeInViewport({ ratio:1 });
  } finally { await context.close(); }
});
