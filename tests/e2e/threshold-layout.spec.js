import { test, expect, preparePage } from './helpers.js';

for (const [width, height] of [[844, 390], [844, 320], [1280, 800], [390, 844]]){
  test(`the three threshold doors lay out correctly at ${width}×${height}`, async ({ browser, baseURL }) => {
    const mobile = width < 1000;
    const context = await browser.newContext({ baseURL, viewport:{ width, height }, isMobile:mobile, hasTouch:mobile });
    try {
      const page = await context.newPage();
      const errors = await preparePage(page);
      const doors = page.locator('#thDoors .th-door');
      await expect(doors).toHaveCount(3);
      await expect(page.locator('#thDoors')).toBeVisible();
      await page.evaluate(() => document.fonts.ready.then(() => true));
      // No click, tap or scrollIntoView: Playwright could otherwise scroll a hidden role into view.
      const fit = await doors.evaluateAll(elements => ({
        scroll:document.querySelector('#startModal').scrollTop,
        w:document.documentElement.clientWidth, h:visualViewport?.height ?? innerHeight,
        leftOverflow:document.documentElement.scrollWidth - document.documentElement.clientWidth,
        boxes:elements.map(el => { const b = el.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }),
      }));
      expect(fit.scroll).toBe(0);
      expect(fit.leftOverflow).toBeLessThanOrEqual(1);
      const [dm, join, solo] = fit.boxes;
      if (width > height){
        for (const [left, top, right, bottom] of fit.boxes){
          expect(left).toBeGreaterThanOrEqual(0); expect(right).toBeLessThanOrEqual(fit.w + 1);
          expect(top).toBeGreaterThanOrEqual(0); expect(bottom).toBeLessThanOrEqual(fit.h + 1);
        }
        expect(join[0]).toBeGreaterThan(dm[2]);
        expect(solo[0]).toBeGreaterThan(join[2]);
      } else {
        expect(join[1]).toBeGreaterThan(dm[3]);
        expect(solo[1]).toBeGreaterThan(join[3]);
      }
      await expect(page.locator('#startModal .th-memorial')).toContainText('Chance');
      if (process.env.VISUAL_SHOTS)
        await page.screenshot({ path:`${process.env.VISUAL_SHOTS}/threshold-${width}x${height}.png` });
      if (height === 390){
        await doors.filter({ hasText:'Accept the invitation' }).tap();
        await expect(page.locator('#thPlayer')).toBeVisible();
      }
      expect(errors).toEqual([]);
    } finally { await context.close(); }
  });
}
