import { test, expect } from '@playwright/test';
import { preparePage } from './helpers.js';

// ☣ The Chorus, and the rot on screen (ui/chorus.js): the Chorus whispers close to the hero's ear, a new
// stage lands like a diagnosis, and a small rot mark grows on a party card. This spec does NOT use the
// helpers' fixture: each test opens its own context (a fresh device) and prepares it, then asserts its own
// errors. The screens are driven through window.DreadDelve.chorus with hand-made data; taps are plain DOM
// clicks.
//
// Timing note: on this box a timer step takes ~2.4 s (the page's main thread is that slow), so the
// whisper's 350 ms line-at-a-time steps arrive about 2.4 s apart, and a 4 s hold can expire before a
// follow-up evaluate runs. Two harnesses deal with that, both test-only, both in this file: the lines
// accumulate (a later read shows every line revealed so far), so the spec polls for the full text instead
// of reading once; and patchHold stretches long timers (>= 1 s) to 60 s while it is on, so a whisper stays
// up for the runner to screenshot — the saves that must close on their own run with the patch off.
// Restore with unpatchHold before the next such whisper.
const SP = process.env.SC_SHOTS;   // a folder to keep screenshots in
async function begin(page, id, prefs = null){
  await page.evaluate(([id, prefs]) => { const D = window.DreadDelve, h = D.newHero('Fighter'); h.name = 'Vasha'; h.id = id; localStorage.setItem('dreaddelve.heroes.v1', JSON.stringify([h])); localStorage.removeItem('dreaddelve.role');
    if (prefs) localStorage.setItem('dreaddelve.handheld.v1', JSON.stringify(prefs)); }, [id, prefs]);
  await page.reload(); await page.waitForFunction(() => !!window.DreadDelve);
  await page.locator('[data-act="thRole"][data-k="wander"]').click();
  await page.locator(`[data-act="wdBegin"][data-id="${id}"]`).click();
  await expect(page.locator('#wanderHud')).toBeVisible();
  await expect(page.locator('#hhBoot')).toBeHidden({ timeout:30_000 });
  await page.evaluate(() => document.querySelectorAll('#cardLayer .pop').forEach(el => el.remove()));
}
const clearCards = page => page.evaluate(() => document.querySelectorAll('#cardLayer .pop').forEach(el => el.remove()));
// Escape closes a screen. A real Escape key never reaches a screen while the Wanderer runs: its capture-phase
// key handler turns Escape into press('b') and stops the event (Claude's hook routes that press to the open
// screen). So the spec proves the screen's own Escape handler by dispatching the key on the window — the
// handler is the same one a real key reaches outside the Wanderer — and proves Ⓑ through the press function,
// which is the path a real Escape takes in the Wanderer.
const pressEscape = page => page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { key:'Escape', bubbles:true, cancelable:true })));
const overflow = page => page.evaluate(() => ({ doc:document.documentElement.scrollWidth - innerWidth,
  w:document.querySelector('#chorusWhisper') ? document.querySelector('#chorusWhisper').scrollWidth - document.querySelector('#chorusWhisper').clientWidth : 0,
  s:document.querySelector('#chorusStage') ? document.querySelector('#chorusStage').scrollWidth - document.querySelector('#chorusStage').clientWidth : 0 }));

// One opener, defined once on the page: the whisper and the stage with hand-made data, the callbacks counted
// on the window (in order, by hero). The offer's words are Codex's CHORUS_OFFERS shape, the stage's rules
// ROT_STAGES' mechanics shape.
const defineOpener = page => page.evaluate(() => { window.__chTake = []; window.__chRefuse = []; window.__chDone = [];
  window.__openWhisper = args => window.DreadDelve.chorus.showWhisper(args, { onTake:() => window.__chTake.push(args.hero), onRefuse:() => window.__chRefuse.push(args.hero) });
  window.__openStage = args => window.DreadDelve.chorus.showRotStage(args, { onDone:id => window.__chDone.push(id) });
  window.__resetCh = () => { window.__chTake = []; window.__chRefuse = []; window.__chDone = []; }; });
// The whisper's state, read in one evaluate — including its rect and the screen's rect (the handheld's
// screen element when it exists, else the --hh-scr-* vars the whisper itself places by).
const whisperState = page => page.evaluate(() => { const el = document.querySelector('#chorusWhisper'); if (!el) return null;
  const r = el.getBoundingClientRect();
  const scr = document.querySelector('#hhScreen');
  let screen = null;
  if (scr){ const s = scr.getBoundingClientRect(); screen = [s.left, s.top, s.right, s.bottom]; }
  else { const cs = getComputedStyle(document.body);
    const x = parseFloat(cs.getPropertyValue('--hh-scr-x')), y = parseFloat(cs.getPropertyValue('--hh-scr-y')),
      w = parseFloat(cs.getPropertyValue('--hh-scr-w')), h = parseFloat(cs.getPropertyValue('--hh-scr-h'));
    if (Number.isFinite(x) && Number.isFinite(w)) screen = [x, y, x + w, y + h]; }
  const choices = el.querySelector('.ch-choices');
  return { text:el.querySelector('.ch-words')?.textContent || '', offer:el.querySelector('.ch-offer')?.textContent || '',
    cls:el.className,
    takeVisible:!!choices && choices.style.display !== 'none' && !!el.querySelector('[data-ch="take"]'),
    refuseVisible:!!choices && choices.style.display !== 'none' && !!el.querySelector('[data-ch="refuse"]'),
    price:el.querySelector('.ch-price')?.textContent || '',
    dim:!!document.querySelector('#chorusDim'),
    rect:[r.left, r.top, r.right, r.bottom].map(Math.round), screen:screen?.map(Math.round) ?? null }; });
const stageState = page => page.evaluate(() => { const el = document.querySelector('#chorusStage'); if (!el) return null;
  const r = el.getBoundingClientRect();
  const scr = document.querySelector('#hhScreen');
  let screen = null;
  if (scr){ const s = scr.getBoundingClientRect(); screen = [s.left, s.top, s.right, s.bottom]; }
  else { const cs = getComputedStyle(document.body);
    const x = parseFloat(cs.getPropertyValue('--hh-scr-x')), y = parseFloat(cs.getPropertyValue('--hh-scr-y')),
      w = parseFloat(cs.getPropertyValue('--hh-scr-w')), h = parseFloat(cs.getPropertyValue('--hh-scr-h'));
    if (Number.isFinite(x) && Number.isFinite(w)) screen = [x, y, x + w, y + h]; }
  return { name:el.querySelector('.ch-stage')?.textContent, line:el.querySelector('.ch-stage-line')?.textContent,
    marks:el.querySelector('.ch-marks')?.textContent, rules:[...el.querySelectorAll('.ch-rules li')].map(li => li.textContent),
    pips:el.querySelectorAll('.ch-pips .ch-pip.on').length,
    outcomes:[...el.querySelectorAll('.ch-outcomes button')].map(b => ({ id:b.dataset.outcome, hl:b.classList.contains('ch-hl') })),
    cls:el.className, rect:[r.left, r.top, r.right, r.bottom].map(Math.round), screen:screen?.map(Math.round) ?? null }; });
const waitWhisperGone = async (page, timeout = 20_000) =>
  await expect(page.locator('#chorusWhisper')).toHaveCount(0, { timeout });
const waitStageGone = async (page, timeout = 20_000) =>
  await expect(page.locator('#chorusStage')).toHaveCount(0, { timeout });
// A press, measured inside the page (the runner's round-trip alone is ~1–2 s on this box).
const pressWhisper = (page, name) => page.evaluate(n => { const took = window.DreadDelve.chorus.whisperPress(n);
  return { took, gone:!document.querySelector('#chorusWhisper') }; }, name);
const pressStage = (page, name) => page.evaluate(n => { const took = window.DreadDelve.chorus.rotStagePress(n);
  return { took, gone:!document.querySelector('#chorusStage') }; }, name);
// Stretch long timers while the patch is on (see the timing note): a whisper's 4 s hold runs 60 s instead,
// so it stays up for the runner to screenshot. Short line steps are untouched.
const patchHold = page => page.evaluate(() => { window.__realSetTimeout = window.__realSetTimeout || window.setTimeout;
  window.setTimeout = (fn, ms, ...rest) => window.__realSetTimeout(fn, (ms ?? 0) >= 1000 ? 60000 : ms, ...rest); });
const unpatchHold = page => page.evaluate(() => { if (window.__realSetTimeout) window.setTimeout = window.__realSetTimeout; });

const OFFER = { kind:'heal', text:'Let us put back a little of what the road took. Recover 4 hit points for one mark.', cost:{ n:1 } };
const TINGED = { hero:'Vasha', stage:1, name:'Tinged', text:'Your sweat smells of wet pages.', rules:[
  { kind:'advantage', text:'Advantage on saves against Seep spores.' },
  { kind:'disadvantage', text:'Disadvantage on Charisma checks to gain an unseeded creature’s trust.' }], marks:3 };
const TAKEN = { hero:'Vasha', stage:4, name:'Taken', text:'There is room in your voice for all the others.', rules:[
  { kind:'advantage', text:'Advantage on Wisdom checks to sense nearby Seep creatures.' },
  { kind:'disadvantage', text:'Disadvantage on Charisma checks to gain an unseeded creature’s trust.' }], marks:30,
  taken:{ text:'The Chorus has taken them. They are still alive. The DM chooses where their story goes next.', outcomes:[
    { id:'walkIntoMist', name:'The figure in the fog', text:'The hero walks into the fog alive.' },
    { id:'sharedVoice', name:'The night the Chorus speaks', text:'The hero remains with the party.' },
    { id:'watchAtTheOven', name:'The watch by the oven', text:'The hero retires to keep watch outside the bakehouse.' } ] } };

test('on a desktop: a whisper without an offer comes and goes; Take it and Refuse each call once; a press refuses; a stage lands and holds until pressed; Taken returns the chosen id; the badge grows and empties', async ({ browser, baseURL }) => {
  test.setTimeout(900_000);   // eight screens and six screenshots: this box needs the room (run 7 hit the 600 s cap at the badge screenshot)
  const context = await browser.newContext({ baseURL, viewport:{ width:1280, height:800 } });
  const p = await context.newPage();
  const errors = await preparePage(p);
  try {
    await begin(p, 'vasha-ch');
    await clearCards(p);
    await defineOpener(p);
    // 1. a whisper without an offer: it comes, its lines arrive a line at a time, and it goes on its own.
    // The hold is stretched while the lines are read, so the runner can see them all before it goes.
    await patchHold(p);
    await p.evaluate(() => window.__openWhisper({ hero:'Vasha', text:'Leave the latch up. We know how to sit quietly.', mine:true }));
    await expect(p.locator('#chorusWhisper')).toBeVisible();
    await expect(p.locator('#chorusWhisper')).toContainText('Leave the latch up.');
    await expect.poll(() => whisperState(p).then(s => s?.text.includes('We know how to sit quietly.')), { timeout:60_000 }).toBe(true);
    const w1 = await whisperState(p);
    expect(w1.cls).not.toContain('ch-other');
    expect(w1.dim).toBe(true);
    expect(w1.takeVisible).toBe(false);
    if (SP) await p.screenshot({ path:`${SP}/chorus-whisper.png` });
    await pressEscape(p);   // a press sends it on its way early, and no callback fires without an offer
    await waitWhisperGone(p, 5_000);
    await unpatchHold(p);
    expect(await p.evaluate(() => window.__chTake)).toEqual([]);
    expect(await p.evaluate(() => window.__chRefuse)).toEqual([]);
    // the same whisper, unpatched, goes on its own — and still calls nothing. The appearance check
    // is atomic with the open (one evaluate): the 4 s hold can expire during a runner round-trip, so a
    // locator poll after the open can miss the whisper entirely.
    const appeared = await p.evaluate(() => { window.__openWhisper({ hero:'Vasha', text:'Give us the edge of the blanket. You can keep the middle.', mine:true });
      return !!document.querySelector('#chorusWhisper'); });
    expect(appeared).toBe(true);
    await waitWhisperGone(p);
    expect(await p.evaluate(() => window.__chTake)).toEqual([]);
    expect(await p.evaluate(() => window.__chRefuse)).toEqual([]);
    // 2. with an offer: Take it calls onTake once, and the whisper goes at once
    await p.evaluate(offer => window.__openWhisper({ hero:'Vasha', text:'You needn’t keep watch in your sleep. We can count the footsteps.', offer, mine:true }), OFFER);
    await expect.poll(() => whisperState(p).then(s => s?.takeVisible), { timeout:60_000 }).toBe(true);
    const w2 = await whisperState(p);
    expect(w2.offer).toContain('Recover 4 hit points for one mark.');
    expect(w2.price).toContain('one more mark');
    if (SP) await p.screenshot({ path:`${SP}/chorus-offer.png` });
    await p.evaluate(() => document.querySelector('[data-ch="take"]').click());
    await waitWhisperGone(p, 5_000);
    expect(await p.evaluate(() => window.__chTake)).toEqual(['Vasha']);
    expect(await p.evaluate(() => window.__chRefuse)).toEqual([]);
    // 3. Refuse calls onRefuse once, shows the patient line, then goes
    await p.evaluate(offer => window.__openWhisper({ hero:'Vasha', text:'Tell us one thing you want to dream of. We will mind the rest.', offer, mine:true }), OFFER);
    await expect.poll(() => whisperState(p).then(s => s?.refuseVisible), { timeout:60_000 }).toBe(true);
    // the click and the read are atomic (one evaluate): the refusal line only holds 1.5 s, and a
    // locator poll after the click's round-trip can miss it entirely
    const refused = await p.evaluate(() => { document.querySelector('[data-ch="refuse"]').click();
      const el = document.querySelector('#chorusWhisper');
      return { refuse:window.__chRefuse.slice(), text:el?.querySelector('.ch-words')?.textContent || '' }; });
    expect(refused.refuse).toEqual(['Vasha']);
    expect(refused.text).toContain('As you like. The door stays open.');   // the Chorus is not offended; it is patient
    await waitWhisperGone(p);
    expect(await p.evaluate(() => window.__chTake)).toEqual(['Vasha']);
    // 4. a press refuses: Ⓑ while an offer is up
    await p.evaluate(offer => window.__openWhisper({ hero:'Vasha', text:'You can put down your name for a little while. We will hold it.', offer, mine:true }), OFFER);
    await expect.poll(() => whisperState(p).then(s => s?.takeVisible), { timeout:60_000 }).toBe(true);
    const pr = await pressWhisper(p, 'b');
    expect(pr.took).toBe(true);
    expect(await p.evaluate(() => window.__chRefuse)).toEqual(['Vasha', 'Vasha']);
    await waitWhisperGone(p);
    // 5. another player's hero, on the DM's screen: smaller, at the edge, no words, no choices
    await patchHold(p);
    await p.evaluate(() => window.__openWhisper({ hero:'Ves', text:'Stay where you are. We know the way back to your hands.', mine:false }));
    await expect(p.locator('#chorusWhisper')).toBeVisible();
    await expect(p.locator('#chorusWhisper')).toContainText('The Chorus, to Ves');
    const w5 = await whisperState(p);
    expect(w5.cls).toContain('ch-other');
    expect(w5.text).not.toContain('Stay where you are');
    expect(w5.takeVisible).toBe(false);
    expect(w5.dim).toBe(false);
    if (SP) await p.screenshot({ path:`${SP}/chorus-other.png` });
    await pressWhisper(p, 'b');
    await waitWhisperGone(p, 5_000);
    await unpatchHold(p);
    // 6. a stage lands and holds until pressed: still there after a wait, then a press dismisses it
    await p.evaluate(stage => window.__openStage(stage), TINGED);
    await expect(p.locator('#chorusStage')).toBeVisible();
    const st6 = await stageState(p);
    expect(st6).toMatchObject({ name:'Tinged', line:'Your sweat smells of wet pages.', marks:'3 marks', pips:2 });
    expect(st6.rules).toEqual(['✦Advantage on saves against Seep spores.', '✕Disadvantage on Charisma checks to gain an unseeded creature’s trust.']);   // the gift and the cost, marked
    if (SP) await p.screenshot({ path:`${SP}/chorus-stage.png` });
    await p.evaluate(() => new Promise(r => setTimeout(r, 3000)));   // it holds: no auto-close
    expect(await p.evaluate(() => !!document.querySelector('#chorusStage'))).toBe(true);
    const pr6 = await pressStage(p, 'a');
    expect(pr6).toMatchObject({ took:true, gone:true });
    await waitStageGone(p, 5_000);
    expect(await p.evaluate(() => window.__chDone)).toEqual([null]);
    // 7. Taken offers its outcomes: the arrows move the highlight, Ⓐ returns the chosen id
    await p.evaluate(stage => window.__openStage(stage), TAKEN);
    const st7 = await stageState(p);
    expect(st7).toMatchObject({ name:'Taken', marks:'30 marks', pips:5 });
    expect(st7.outcomes.map(o => o.id)).toEqual(['walkIntoMist', 'sharedVoice', 'watchAtTheOven']);
    expect(st7.outcomes[0].hl).toBe(true);
    if (SP) await p.screenshot({ path:`${SP}/chorus-taken.png` });
    await pressStage(p, 'down');
    const st7b = await stageState(p);
    expect(st7b.outcomes[1].hl).toBe(true);
    const pr7 = await pressStage(p, 'a');
    expect(pr7).toMatchObject({ took:true, gone:true });
    await waitStageGone(p, 5_000);
    expect(await p.evaluate(() => window.__chDone)).toEqual([null, 'sharedVoice']);
    // and a tap on an outcome chooses it outright
    await p.evaluate(stage => window.__openStage(stage), TAKEN);
    await p.evaluate(() => document.querySelector('[data-outcome="watchAtTheOven"]').click());
    await waitStageGone(p, 5_000);
    expect(await p.evaluate(() => window.__chDone)).toEqual([null, 'sharedVoice', 'watchAtTheOven']);
    // Ⓑ does nothing while Taken waits for its choice
    await p.evaluate(stage => window.__openStage(stage), TAKEN);
    const pr7b = await pressStage(p, 'b');
    expect(pr7b).toMatchObject({ took:true, gone:false });
    expect(await p.evaluate(() => !!document.querySelector('#chorusStage'))).toBe(true);
    await pressStage(p, 'a');
    await waitStageGone(p, 5_000);
    expect(await p.evaluate(() => window.__chDone)).toEqual([null, 'sharedVoice', 'watchAtTheOven', 'walkIntoMist']);
    // 8. the badge: it grows through the stages and empties on 0
    const badge = await p.evaluate(() => { const D = window.DreadDelve.chorus;
      const el = document.createElement('div'); el.id = 'chBadgeDemo'; document.body.appendChild(el);
      // pinned in clear space for the screenshot: loose in the body it sits under the fixed HUD
      el.style.cssText = 'position:fixed;left:16px;top:16px;z-index:70;background:#26211c;padding:6px 8px;border-radius:6px;';
      const read = () => ({ size:parseFloat(getComputedStyle(el.querySelector('.ch-mark') || el).fontSize) || 0,
        title:el.title, empty:el.children.length === 0, echo:el.querySelectorAll('.ch-mark').length });
      D.rotBadge(el, 0); const zero = read();
      D.rotBadge(el, 2); const two = read();
      D.rotBadge(el, 3); const tinged = read();
      D.rotBadge(el, 8); const rooted = read();
      D.rotBadge(el, 16); const near = read();
      D.rotBadge(el, 30); const taken = read();
      D.rotBadge(el, null); const nulled = read();
      D.rotBadge(el, 8); const again = read();
      D.rotBadge(null, 30);   // never throws
      D.rotBadge(el, 'not a number'); const junk = read();   // never throws, empties
      return { zero, two, tinged, rooted, near, taken, nulled, again, junk }; });
    expect(badge.zero).toMatchObject({ empty:true });
    expect(badge.two).toMatchObject({ empty:true });
    expect(badge.tinged.title).toContain('Tinged');
    expect(badge.rooted.title).toContain('Rooted');
    expect(badge.near.title).toContain('Near Taken');
    expect(badge.taken.title).toContain('Taken');
    expect(badge.taken.size).toBeGreaterThan(badge.tinged.size);
    expect(badge.rooted.size).toBeGreaterThan(badge.tinged.size);
    expect(badge.near.echo).toBe(2);
    expect(badge.taken.echo).toBe(2);
    expect(badge.tinged.echo).toBe(1);
    expect(badge.nulled).toMatchObject({ empty:true });
    expect(badge.again.title).toContain('Rooted');
    expect(badge.junk).toMatchObject({ empty:true });
    await p.evaluate(() => window.DreadDelve.chorus.rotBadge(document.getElementById('chBadgeDemo'), 16));
    if (SP) await p.locator('#chBadgeDemo').screenshot({ path:`${SP}/chorus-badge.png` });
    const o = await overflow(p);
    for (const v of Object.values(o)) expect(v).toBeLessThanOrEqual(1);
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});

test('on a phone held upright, with the handheld on: the whisper and the stage sit inside the screen, nothing cut off', async ({ browser, baseURL }) => {
  test.setTimeout(300_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:390, height:844 }, hasTouch:true, isMobile:true });
  const p = await context.newPage();
  const errors = await preparePage(p, { handheld:true });
  try {
    await begin(p, 'vasha-ch-ph', { mode:'on', full:false });
    await expect(p.locator('#handheld')).toBeVisible();
    await expect(p.locator('body')).toHaveClass(/\bhh\b/);
    await clearCards(p);
    await defineOpener(p);
    await patchHold(p);
    await p.evaluate(offer => window.__openWhisper({ hero:'Vasha', text:'Leave the latch up. We know how to sit quietly.', offer, mine:true }), OFFER);
    await expect.poll(() => whisperState(p).then(s => s?.takeVisible), { timeout:60_000 }).toBe(true);
    const w = await whisperState(p);
    expect(w.screen).not.toBeNull();
    expect(w.rect[0]).toBeGreaterThanOrEqual(w.screen[0] - 1);
    expect(w.rect[1]).toBeGreaterThanOrEqual(w.screen[1] - 1);
    expect(w.rect[2]).toBeLessThanOrEqual(w.screen[2] + 1);
    expect(w.rect[3]).toBeLessThanOrEqual(w.screen[3] + 1);
    if (SP) await p.screenshot({ path:`${SP}/chorus-phone.png` });
    await unpatchHold(p);   // the refusal's 1.5 s hold must not be stretched to 60 s by the patch
    await pressWhisper(p, 'b');
    await waitWhisperGone(p);
    await p.evaluate(stage => window.__openStage(stage), TINGED);
    const st = await stageState(p);
    expect(st.screen).not.toBeNull();
    expect(st.rect[0]).toBeGreaterThanOrEqual(st.screen[0] - 1);
    expect(st.rect[1]).toBeGreaterThanOrEqual(st.screen[1] - 1);
    expect(st.rect[2]).toBeLessThanOrEqual(st.screen[2] + 1);
    expect(st.rect[3]).toBeLessThanOrEqual(st.screen[3] + 1);
    const o = await overflow(p);
    for (const v of Object.values(o)) expect(v).toBeLessThanOrEqual(1);
    await pressStage(p, 'a');
    await waitStageGone(p, 5_000);
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});

test('on a phone held sideways, with the handheld on: the whisper and the stage sit inside the screen, nothing cut off', async ({ browser, baseURL }) => {
  test.setTimeout(300_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:844, height:390 }, hasTouch:true, isMobile:true });
  const p = await context.newPage();
  const errors = await preparePage(p, { handheld:true });
  try {
    await begin(p, 'vasha-ch-ls', { mode:'on', full:false });
    await expect(p.locator('#handheld')).toBeVisible();
    await expect(p.locator('body')).toHaveClass(/\bhh\b/);
    await clearCards(p);
    await defineOpener(p);
    await patchHold(p);
    await p.evaluate(offer => window.__openWhisper({ hero:'Vasha', text:'Leave the latch up. We know how to sit quietly.', offer, mine:true }), OFFER);
    await expect.poll(() => whisperState(p).then(s => s?.takeVisible), { timeout:60_000 }).toBe(true);
    const w = await whisperState(p);
    expect(w.screen).not.toBeNull();
    expect(w.rect[0]).toBeGreaterThanOrEqual(w.screen[0] - 1);
    expect(w.rect[1]).toBeGreaterThanOrEqual(w.screen[1] - 1);
    expect(w.rect[2]).toBeLessThanOrEqual(w.screen[2] + 1);
    expect(w.rect[3]).toBeLessThanOrEqual(w.screen[3] + 1);
    if (SP) await p.screenshot({ path:`${SP}/chorus-phone-landscape.png` });
    await unpatchHold(p);   // the refusal's 1.5 s hold must not be stretched to 60 s by the patch
    await pressWhisper(p, 'b');
    await waitWhisperGone(p);
    await p.evaluate(stage => window.__openStage(stage), TAKEN);
    const st = await stageState(p);
    expect(st.screen).not.toBeNull();
    expect(st.rect[0]).toBeGreaterThanOrEqual(st.screen[0] - 1);
    expect(st.rect[1]).toBeGreaterThanOrEqual(st.screen[1] - 1);
    expect(st.rect[2]).toBeLessThanOrEqual(st.screen[2] + 1);
    expect(st.rect[3]).toBeLessThanOrEqual(st.screen[3] + 1);
    const o = await overflow(p);
    for (const v of Object.values(o)) expect(v).toBeLessThanOrEqual(1);
    await pressStage(p, 'down');
    await pressStage(p, 'a');
    await waitStageGone(p, 5_000);
    expect(await p.evaluate(() => window.__chDone)).toEqual(['sharedVoice']);
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});

test('with reduced motion: everything is there at once', async ({ browser, baseURL }) => {
  test.setTimeout(300_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:1280, height:800 } });
  const p = await context.newPage();
  const errors = await preparePage(p);
  try {
    await begin(p, 'vasha-ch-rm');
    await clearCards(p);
    await defineOpener(p);
    await p.emulateMedia({ reducedMotion:'reduce' });
    // one atomic step: open, then read at once — every line and the choices, nothing arriving on a timer
    const atOnce = await p.evaluate(offer => { window.__openWhisper({ hero:'Vasha', text:'Leave the latch up. We know how to sit quietly.', offer, mine:true });
      const el = document.querySelector('#chorusWhisper');
      return { text:el?.querySelector('.ch-words')?.textContent || '',
        take:!!el?.querySelector('[data-ch="take"]'), refuse:!!el?.querySelector('[data-ch="refuse"]') }; }, OFFER);
    expect(atOnce.text).toContain('Leave the latch up.');
    expect(atOnce.text).toContain('We know how to sit quietly.');
    expect(atOnce.take).toBe(true);
    expect(atOnce.refuse).toBe(true);
    await pressWhisper(p, 'b');
    await waitWhisperGone(p);
    // and the stage: all there at once too
    const stageAtOnce = await p.evaluate(stage => { window.__openStage(stage);
      const el = document.querySelector('#chorusStage');
      return { name:el?.querySelector('.ch-stage')?.textContent, line:el?.querySelector('.ch-stage-line')?.textContent,
        rules:[...el.querySelectorAll('.ch-rules li')].map(li => li.textContent), marks:el?.querySelector('.ch-marks')?.textContent }; }, TINGED);
    expect(stageAtOnce).toMatchObject({ name:'Tinged', line:'Your sweat smells of wet pages.', marks:'3 marks' });
    expect(stageAtOnce.rules).toHaveLength(2);
    await pressStage(p, 'a');
    await waitStageGone(p, 5_000);
    expect(await p.evaluate(() => window.__chDone)).toEqual([null]);
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});
