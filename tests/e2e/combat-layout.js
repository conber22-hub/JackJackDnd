import { expect } from '@playwright/test';

// Measure before tapping: Playwright would otherwise scroll a clipped End turn button into view.
export async function expectEndTurnInView(page, bar, button){
  await expect(page.locator(`${bar} .wd-weap`)).toContainText('to hit');
  for (const expanded of [false, true]){
    const bounds = await page.locator(bar).evaluate((panel, { button, expanded }) => {
      const weapon = panel.querySelector('.wd-weap b'), original = weapon.textContent;
      if (expanded) weapon.append(' • Engraved silver and black iron from the ancient barrow'.repeat(5));
      const outer = panel.getBoundingClientRect(), end = panel.querySelector(button).getBoundingClientRect();
      const info = panel.querySelector('.wd-fightinfo');
      const result = { full:end.top >= Math.max(0, outer.top) && end.bottom <= Math.min(innerHeight, outer.bottom)
        && end.left >= Math.max(0, outer.left) && end.right <= Math.min(innerWidth, outer.right),
        height:end.height, scrolling:info.scrollHeight > info.clientHeight, panelTop:panel.scrollTop };
      if (expanded) weapon.textContent = original;
      return result;
    }, { button, expanded });
    expect(bounds.full).toBe(true);
    expect(bounds.height).toBeGreaterThanOrEqual(30);
    expect(bounds.panelTop).toBe(0);
    if (expanded) expect(bounds.scrolling).toBe(true);
  }
}

// Observe in the page so the short-lived verdict isn't missed between test-runner polls.
export async function watchCombatDice(page, hud, actor){
  await page.evaluate(({ hud, actor }) => {
    const observer = new MutationObserver(() => {
      const dice = document.querySelector('#diceMo.land:not(.out)');
      if (!dice?.querySelector('.dm-who')?.textContent.startsWith(`${actor} → `)) return;
      const box = dice.getBoundingClientRect();
      const collisions = [...document.querySelectorAll(`${hud} .wd-where, ${hud} .wd-m`)].filter(el => {
        const r = el.getBoundingClientRect();
        return box.left < r.right && box.right > r.left && box.top < r.bottom && box.bottom > r.top;
      }).map(el => el.textContent);
      const screen = document.querySelector('#hhScreen').getBoundingClientRect();
      window.combatDiceLayout = { collisions, sum:dice.querySelector('.dm-sum').textContent,
        inScreen:box.left >= screen.left && box.right <= screen.right && box.top >= screen.top && box.bottom <= screen.bottom };
      observer.disconnect();
    });
    observer.observe(document.body, { attributes:true, attributeFilter:['class'], childList:true, subtree:true });
  }, { hud, actor });
}

export async function expectCombatDiceInView(page){
  await expect.poll(() => page.evaluate(() => window.combatDiceLayout)).toEqual({
    collisions:[], inScreen:true, sum:expect.stringMatching(/\d+\s*[+-]\d+ = \d+/),
  });
}
