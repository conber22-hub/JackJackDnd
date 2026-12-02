import { test, expect } from '@playwright/test';
import { preparePage, startDM } from './helpers.js';

// Software-rendered maps and the handheld boot can be slow in shared CI.
test.describe.configure({ timeout:120_000 });

const whisper = {
  hero:{ name:'Ves' },
  text:'Leave the latch up. We know how to sit quietly.',
  offer:{ kind:'heal', text:'Recover 4 hit points for one mark.', cost:{ n:1 } },
};
const diagnosis = { hero:'Ves', stage:2, marks:8 };
const taken = {
  hero:'Ves', stage:4, marks:30,
  taken:{ text:'They are still alive. The DM chooses what comes next.', outcomes:[
    { id:'keep', name:'Keep a place', text:'Ves stays with the party, with a new voice.' },
    { id:'road', name:'Take the long road', text:'Ves goes where the Chorus leads.' },
    { id:'return', name:'Find a way back', text:'The party takes on a search for a cure.' },
  ] },
};
const moment = page => page.locator('#chorusMoment');
const whisperOn = (page, args = whisper) => page.evaluate(args => {
  const C = window.DreadDelve.chorus;
  window.chorusResult = [];
  C.showWhisper(args, { onTake:() => window.chorusResult.push('take'), onRefuse:() => {
    // The refusal lingers briefly; read it at the callback instead of racing a browser round-trip.
    window.chorusRefusalLine = document.querySelector('#chorusMoment .ch-line')?.textContent;
    window.chorusResult.push('refuse');
  } });
}, args);
const stageOn = (page, args = diagnosis) => page.evaluate(args => {
  const C = window.DreadDelve.chorus;
  window.chorusResult = [];
  C.showRotStage(args, { onDone:id => window.chorusResult.push(id ?? 'continue') });
}, args);
const result = page => page.evaluate(() => window.chorusResult);
const press = (page, kind, button) => page.evaluate(([kind, button]) =>
  window.DreadDelve.chorus[kind](button), [kind, button]);

async function preparedDM(page){
  const errors = await preparePage(page);
  await startDM(page);
  return errors;
}

test('ambient words arrive in order, expire, and leave only a private aside for the DM', async ({ page }) => {
  const errors = await preparedDM(page);
  // Drive the reveal and hold deterministically without assuming compositor speed.
  const epoch = new Date('2026-12-02T00:00:00Z');
  await page.clock.install({ time:epoch });
  await page.clock.pauseAt(new Date(epoch.getTime() + 60_000));
  await whisperOn(page, { ...whisper, offer:null });
  await expect(moment(page).locator('.ch-line')).toHaveCount(1);
  await page.clock.runFor(300);
  await expect(moment(page).locator('.ch-line')).toHaveCount(2);
  await page.clock.fastForward(3999);
  await expect(moment(page)).toBeVisible();
  await page.clock.fastForward(1);
  await expect(moment(page)).toHaveCount(0);
  await whisperOn(page, { ...whisper, mine:false });
  await expect(moment(page)).toHaveText('The Chorus, to Ves');
  await expect(moment(page).getByRole('button')).toHaveCount(0);
  expect(await press(page, 'whisperPress', 'a')).toBe(false);
  await page.clock.fastForward(4000);
  await expect(moment(page)).toHaveCount(0);
  expect(await result(page)).toEqual([]);
  expect(errors).toEqual([]);
});

test('a tap takes once, a tap refuses once, another press refuses, and Enter takes', async ({ page }) => {
  const errors = await preparedDM(page);
  await whisperOn(page);
  const take = moment(page).getByRole('button', { name:'Take it one more mark' });
  await expect(take).toBeVisible();
  await take.click();
  expect(await press(page, 'whisperPress', 'a')).toBe(false);
  await expect(moment(page)).toHaveCount(0);
  expect(await result(page)).toEqual(['take']);

  await whisperOn(page);
  await moment(page).getByRole('button', { name:'Refuse' }).click();
  expect(await page.evaluate(() => window.chorusRefusalLine)).toContain('We can wait');
  await press(page, 'whisperPress', 'b');
  expect(await result(page)).toEqual(['refuse']);

  await whisperOn(page);
  expect(await press(page, 'whisperPress', 'x')).toBe(true);
  expect(await result(page)).toEqual(['refuse']);
  await page.evaluate(() => window.DreadDelve.chorus.closeWhisper());
  await whisperOn(page);
  await expect(take).toBeVisible();
  await page.keyboard.press('a'); // WASD's left key is not the controller's Ⓐ
  expect(await result(page)).toEqual(['refuse']);
  await page.evaluate(() => window.DreadDelve.chorus.closeWhisper());
  await whisperOn(page);
  await expect(take).toBeVisible();
  await page.keyboard.press('Enter');
  expect(await result(page)).toEqual(['take']);
  await expect(page.locator('#chorusStyle')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('a diagnosis holds and Taken waits for a named choice', async ({ page }) => {
  const errors = await preparedDM(page);
  await stageOn(page);
  const overlay = moment(page);
  await expect(overlay.getByRole('heading', { name:'Rooted' })).toBeVisible();
  await expect(overlay.locator('.ch-rules')).toContainText('Advantage');
  await expect(overlay.locator('.ch-rules')).toContainText('Disadvantage');
  await expect(overlay.locator('.ch-count')).toHaveText('8 marks');
  expect(await result(page)).toEqual([]);
  expect(await press(page, 'rotStagePress', 'b')).toBe(true);
  await expect(overlay).toHaveCount(0);
  expect(await result(page)).toEqual(['continue']);

  await stageOn(page, taken);
  await expect(overlay.getByRole('heading', { name:'Taken' })).toBeVisible();
  expect(await press(page, 'rotStagePress', 'b')).toBe(true);
  expect(await result(page)).toEqual([]);
  await overlay.getByRole('button', { name:/Take the long road/ }).click();
  await expect(overlay).toHaveCount(0);
  expect(await result(page)).toEqual(['road']);

  await stageOn(page, taken);
  await press(page, 'rotStagePress', 'a'); // focus but never pick blindly
  expect(await result(page)).toEqual([]);
  await press(page, 'rotStagePress', 'down');
  await press(page, 'rotStagePress', 'a');
  expect(await result(page)).toEqual(['road']);
  expect(errors).toEqual([]);
});

test('the badge grows by stage and clears on 0 or null', async ({ page }) => {
  const errors = await preparePage(page);
  const badge = await page.evaluate(() => {
    const C = window.DreadDelve.chorus, el = document.createElement('span');
    C.rotBadge(null, 7);
    return [1, 3, 8, 16, 30, 0, 30, null].map(n => {
      C.rotBadge(el, n);
      return [el.getAttribute('title'), el.querySelector('.rot-nodes')?.textContent.length ?? 0];
    });
  });
  expect(badge).toEqual([['Untouched',1], ['Tinged',2], ['Rooted',3], ['Near Taken',4],
    ['Taken',5], [null,0], ['Taken',5], [null,0]]);
  expect(errors).toEqual([]);
});

async function beginHandheld(page){
  const errors = await preparePage(page, { handheld:true });
  await page.evaluate(() => {
    const h = window.DreadDelve.newHero('Fighter'); h.name = 'Ves'; h.id = 'ves-chorus';
    localStorage.setItem('dreaddelve.heroes.v1', JSON.stringify([h]));
    localStorage.setItem('dreaddelve.handheld.v1', JSON.stringify({ mode:'on', full:false }));
    localStorage.removeItem('dreaddelve.role');
  });
  await page.reload();
  await page.locator('[data-act="thRole"][data-k="wander"]').click();
  await page.locator('[data-act="wdBegin"][data-id="ves-chorus"]').click();
  await expect(page.locator('#wanderHud')).toBeVisible();
  await expect(page.locator('#handheld')).toBeVisible();
  await expect(page.locator('#hhBoot')).toBeHidden({ timeout:30_000 });
  return errors;
}

async function fitsHandheld(page){
  const b = await page.evaluate(() => {
    const rect = el => { const r = el.getBoundingClientRect(); return [r.left,r.top,r.right,r.bottom]; };
    const cp = document.querySelector('#chorusMoment .ch-copy');
    return { panel:rect(cp), overlay:rect(cp.parentNode), screen:rect(document.querySelector('#hhScreen')),
      across:cp.scrollWidth - cp.clientWidth, doc:document.documentElement.scrollWidth - window.innerWidth };
  });
  expect(b.across).toBeLessThanOrEqual(1);
  expect(b.doc).toBeLessThanOrEqual(1);
  for (const box of [b.panel, b.overlay]){
    expect(box[0]).toBeGreaterThanOrEqual(b.screen[0] - 1);
    expect(box[1]).toBeGreaterThanOrEqual(b.screen[1] - 1);
    expect(box[2]).toBeLessThanOrEqual(b.screen[2] + 1);
    expect(box[3]).toBeLessThanOrEqual(b.screen[3] + 1);
  }
}

for (const [orientation, viewport] of [['portrait', { width:390, height:844 }], ['landscape', { width:844, height:390 }]]){
  test(`the moments stay in the phone's handheld screen in ${orientation}`, async ({ browser, baseURL }) => {
    test.setTimeout(240_000);
    const context = await browser.newContext({ baseURL, viewport, isMobile:true, hasTouch:true });
    try {
      const page = await context.newPage();
      const errors = await beginHandheld(page);
      await whisperOn(page);
      const refuse = moment(page).getByRole('button', { name:'Refuse' });
      await expect(refuse).toBeVisible();
      await fitsHandheld(page);
      if (process.env.SC_SHOTS) await page.screenshot({ path:`${process.env.SC_SHOTS}/chorus-${orientation}.png` });
      await refuse.tap();
      await page.evaluate(() => window.DreadDelve.chorus.closeWhisper());
      await stageOn(page, taken);
      await fitsHandheld(page);
      const choice = moment(page).getByRole('button', { name:/Find a way back/ });
      await choice.scrollIntoViewIfNeeded();
      await expect(choice).toBeInViewport();
      await choice.tap();
      expect(await result(page)).toEqual(['return']);
      expect(errors).toEqual([]);
    } finally { await context.close(); }
  });
}

test('reduced motion reveals everything at once and queues a threshold reached by acceptance', async ({ page }) => {
  const errors = await preparedDM(page);
  await page.emulateMedia({ reducedMotion:'reduce' });
  const snapshot = await page.evaluate(({ whisper, diagnosis }) => {
    const C = window.DreadDelve.chorus;
    window.chorusResult = [];
    C.showWhisper(whisper, { onTake:() => {
      window.chorusResult.push('take');
      C.showRotStage(diagnosis, { onDone:() => window.chorusResult.push('rooted') });
    } });
    const clip = () => document.getElementById('chorusMoment');
    const immediate = [clip().querySelectorAll('.ch-line').length, !!clip().querySelector('.ch-refuse'), !!clip().querySelector('.ch-echo')];
    C.showRotStage({ ...diagnosis, stage:1, marks:3 });
    C.whisperPress('a');
    const first = clip().querySelector('h2').textContent;
    C.rotStagePress('a');
    const second = clip().querySelector('h2').textContent;
    C.rotStagePress('a');
    return { immediate, first, second, done:window.chorusResult, gone:!clip() };
  }, { whisper, diagnosis });
  expect(snapshot).toEqual({ immediate:[2,true,false], first:'Tinged', second:'Rooted', done:['take','rooted'], gone:true });
  expect(errors).toEqual([]);
});
