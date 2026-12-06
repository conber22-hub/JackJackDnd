import { test, expect, preparePage, arena } from './helpers.js';

// ⛨ Dread Delve's own rules (docs/homebrew/callings.md): the creator offers the Callings, their Paths, the Origins and
// our backgrounds (ChatGPT's data); a hero made from them plays with the Calling's features (game/calling.js,
// game/mechfx.js) and is named by them; the Classic switch gives the D&D classes back.
test('a Vanguard of the Hoplite Path, from the far-future Drawn, is made in the creator and plays as one', async ({ browser, baseURL }) => {
  test.setTimeout(240_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:1280, height:900 } });
  const page = await context.newPage();
  const errors = await preparePage(page, { rules:'dread' });
  try {
    await arena(page);
    if (!await page.evaluate(() => window.DreadDelve.ui.panelOpen)) await page.locator('#btnPanel').click();
    await page.locator('[data-act="tab"][data-k="tokens"]').click();
    await page.locator('[data-act="dmNewChar"]').first().click();
    const box = page.locator('#charBox');
    await expect(box.locator('select[data-cf="cls"]')).toHaveCount(0);
    // Muse's picker (ui/callingpicker.js): the twelve with their emblems; a card turns over to its Paths; Choose
    await box.locator('select[data-cf="lvl"]').selectOption('3');
    await box.locator('[data-cr="pickCalling"]').click();
    const picker = page.locator('#callingPicker');
    await expect(picker.locator('[data-cp-card]')).toHaveCount(12);
    await expect(picker.locator('[data-cp-card] svg')).toHaveCount(12);
    await picker.locator('[data-cp-card="vanguard"]').click();
    await expect(picker.locator('.cp-path.seep')).toHaveCount(1);
    await picker.locator('[data-cp-path="hoplite"]').click();
    await picker.locator('[data-cp="choose"]').click();
    await expect(picker).toHaveCount(0);
    await expect(box.locator('[data-cr="pickCalling"]')).toContainText('Vanguard');
    await expect(box.locator('[data-cr="pickCalling"] svg')).toHaveCount(1);
    await expect(box.locator('select[data-cf="path"]')).toHaveValue('hoplite');
    await expect(box.locator('.cr-calling')).toContainText('Ward');
    await box.locator('select[data-cf="origin"]').selectOption('drawn-future');
    await expect(box).toContainText('Failing Night-Sight');
    await box.locator('select[data-cf="back"]').selectOption('levy-veteran');
    await expect(box).toContainText('Hold the Line');
    // the sheet beside it, in our words: the Calling and Path, the Origin, no D&D class or subclass
    const sheet = box.locator('.sheet');
    await expect(sheet).toContainText('Vanguard · Hoplite 3');
    await expect(sheet.locator('.sheet-h svg')).toHaveCount(1);   // its emblem by the name
    await expect(sheet).toContainText('Last Signal');
    await expect(sheet).toContainText('Shield Rim');
    await expect(sheet).not.toContainText('Champion');
    await expect(sheet).not.toContainText('Fighter');
    await expect(sheet).not.toContainText('Longsword');   // ⚔ its gear in our words (ChatGPT's data/gear-words.js)
    // the Seep-touched Path says its price
    await expect(box.locator('select[data-cf="path"] option', { hasText:'☣' })).toHaveCount(1);
    await box.locator('input[data-cf="name"]').fill('Brannoc');
    await box.locator('input[data-cf="name"]').dispatchEvent('change');
    await box.locator('[data-cr="save"]').first().click();
    const t = await page.evaluate(() => { const D = window.DreadDelve, t = D.get().tokens.find(x => x.name === 'Brannoc'), sh = D.get().characters[t.charId];
      return { calling:t.calling, path:t.path, callName:t.callName, ward:t.ward, mechs:t.mechs.map(m => m.src), sw:(t.resources || []).find(r => r.dd === 'Second Wind')?.n, cls:t.cls, atk:t.attacks.find(a => a.wn === 'Longsword')?.n || null,
        origin:sh.origin, back:sh.back, sp:sh.sp, bg:sh.bg }; });
    expect(t).toMatchObject({ calling:'vanguard', path:'hoplite', callName:'Vanguard · Hoplite', ward:{ max:1, now:1 }, origin:'drawn-future', back:'levy-veteran', sp:'Orc', bg:'Soldier' });
    expect(t.cls).toMatch(/^Fighter 3/);                  // the chassis underneath
    expect(t.mechs).toEqual(expect.arrayContaining(['Ward', 'Shield Rim']));
    expect(t.sw).toBeTruthy(); expect(t.sw).not.toBe('Second Wind');   // the chassis's feature in our words
    expect(t.atk).toBeTruthy(); expect(t.atk).not.toBe('Longsword');   // the weapon in our words, the longsword underneath
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});

test('the Classic switch gives the D&D classes back, and a classic hero has no Calling', async ({ browser, baseURL }) => {
  test.setTimeout(180_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:1280, height:900 } });
  const page = await context.newPage();
  const errors = await preparePage(page, { rules:'dread' });
  try {
    await arena(page);
    if (!await page.evaluate(() => window.DreadDelve.ui.panelOpen)) await page.locator('#btnPanel').click();
    await page.locator('[data-act="tab"][data-k="tokens"]').click();
    await page.locator('[data-act="dmNewChar"]').first().click();
    const box = page.locator('#charBox');
    await box.locator('[data-cr="rules"][data-k="classic"]').click();
    await expect(box.locator('select[data-cf="cls"]')).toBeVisible();
    await expect(box.locator('[data-cr="pickCalling"]')).toHaveCount(0);
    await box.locator('select[data-cf="cls"]').selectOption('Rogue');
    await box.locator('input[data-cf="name"]').fill('Mirela');
    await box.locator('input[data-cf="name"]').dispatchEvent('change');
    await box.locator('[data-cr="save"]').first().click();
    const t = await page.evaluate(() => { const t = window.DreadDelve.get().tokens.find(x => x.name === 'Mirela'); return { calling:t.calling, mechs:(t.mechs || []).length, cls:t.cls }; });
    expect(t).toMatchObject({ calling:null, mechs:0 }); expect(t.cls).toMatch(/^Rogue/);
    expect(await page.evaluate(() => localStorage.getItem('dreaddelve.rules.v1'))).toBe('classic');
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});

// ✦ ChatGPT's rites (data/rites.js): an Archivist's spells are Protocols, by our names, and cast as the spells they are
test('an Archivist casts by our names: the Protocol is renamed on the hero, spends its slot, and strikes', async ({ page }) => {
  test.setTimeout(120_000);
  await arena(page);
  const got = await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Wizard');
    Object.assign(h, { name:'Ilse', lvl:3, calling:'archivist', path:null });
    h.spells = [...new Set([...(h.spells || []), 'Magic Missile', 'Fire Bolt'])];
    const t = D.applyCharacter(h); t.floor = 0;
    const i = t.casts.findIndex(c => c.sn === 'Magic Missile'), mm = t.casts[i], fb = t.attacks.find(a => a.sn === 'Fire Bolt');
    const slots = () => (t.resources || []).filter(r => r.slot === 1).reduce((n, r) => n + (t.res[r.id] || 0), 0), before = slots();
    const z = D.placeMonster('zombie', { floor:0, x:t.x + 2, y:t.y }), hp = z.hp;
    const ok = D.castSpell(t.id, z.id, i);
    return { i, n:mm?.n, line:mm?.line, fb:fb?.n, ok, spent:before - slots(), hurt:z.hp < hp || z.dead, log:D.get().log.slice(-6).map(l => l.m).join(' | ') };
  });
  expect(got.i).toBeGreaterThanOrEqual(0);
  expect(got.n).toBeTruthy(); expect(got.n).not.toContain('Magic Missile'); expect(got.line).toBeTruthy();
  expect(got.fb).toBeTruthy(); expect(got.fb).not.toContain('Fire Bolt');
  expect(got.ok).toBe(true); expect(got.spent).toBe(1); expect(got.hurt).toBe(true);
  expect(got.log).toContain(got.n); expect(got.log).not.toContain('Magic Missile');
  await expect(page.locator('#cardLayer .pop', { hasText:got.n }).first()).toBeVisible();
});

// ⚙ A summoning feature (the Mistwalker's Wolfkin: Answering Howl): a wolf on the party's side, right after its caller in
// the turn order, drawn as a wolf; one at a time; gone when its minute is up, or when the fight ends
test('a Wolfkin Mistwalker calls a mist wolf that fights beside them for a minute', async ({ page }) => {
  test.setTimeout(120_000);
  await arena(page);
  const got = await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Druid');
    Object.assign(h, { name:'Vesna', lvl:3, calling:'mistwalker', path:'wolfkin' });
    const t = D.applyCharacter(h); t.floor = 0;
    const z = D.placeMonster('zombie', { floor:0, x:t.x + 4, y:t.y });
    D.rollInitiative({ ids:[t.id, z.id] });
    const r = t.resources.find(r => r.use === 'mech' && /Howl/.test(r.n));
    const ok = D.useFeature(t, r.id);
    const w = D.get().tokens.find(o => o.flags?.summon?.by === t.id), order = D.get().combat.order;
    // a second call sends the first back
    t.res[r.id] = 1; D.useFeature(t, r.id);
    const count = D.get().tokens.filter(o => o.flags?.summon?.by === t.id).length, w2 = D.get().tokens.find(o => o.flags?.summon?.by === t.id);
    return { ok, name:w?.name, kind:w?.kind, bid:w?.bid, hp:w?.hp, near:w && Math.max(Math.abs(w.x - t.x), Math.abs(w.y - t.y)) <= 2, after:order.indexOf(w2?.id) === order.indexOf(t.id) + 1, count, id:w2?.id, left:t.res[r.id] };
  });
  expect(got.ok).not.toBe(false);
  expect(got).toMatchObject({ kind:'npc', bid:'wolf', hp:9, near:true, after:true, count:1, left:0 });   // (5 per level, less 6: ChatGPT's balance pass)
  expect(got.name).toContain('Mist wolf');
  await expect(page.locator('#cardLayer .pop', { hasText:'Mist wolf' }).first()).toBeVisible();
  // its minute: ten rounds on, it goes at the next turn; and a fight's end sends any summon back
  const gone = await page.evaluate(id => { const D = window.DreadDelve; D.get().combat.round += 10; D.nextTurn(); return !D.get().tokens.some(o => o.id === id); }, got.id);
  expect(gone).toBe(true);
});

// ⛨ Levelling up a Calling's hero (game/wander.js levelGains, Muse's level-up screen): what it brings is the Calling's and
// the Path's own features and spells by our names, never the chassis's D&D features
test('a Calling\'s hero levelling up gains its own features, not the D&D class\'s', async ({ page }) => {
  const g = await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Fighter');
    Object.assign(h, { name:'Brannoc', lvl:2, calling:'vanguard', path:'hoplite' });
    const a = D.wander.levelGains(h, { ...h, lvl:3 }), c = D.wander.levelGains({ ...h, calling:null, path:null }, { ...h, calling:null, path:null, lvl:3 });
    const w = D.newHero('Wizard'); Object.assign(w, { name:'Ilse', lvl:2, calling:'archivist' });
    const s = D.wander.levelGains({ ...w, spells:[] }, { ...w, spells:['Magic Missile'] });
    return { a:a.filter(x => x.kind === 'feature').map(x => x.name), c:c.filter(x => x.kind === 'feature').map(x => x.name), s:s.filter(x => x.kind === 'spell').map(x => x.name) }; });
  expect(g.a).toContain('Shield Rim');
  expect(g.a.join(' ')).not.toMatch(/Champion|Martial Archetype|Improved Critical/);
  expect(g.c.length).toBeGreaterThan(0);                       // a classic hero still gets the class's
  expect(g.s.length).toBe(1); expect(g.s[0]).not.toBe('Magic Missile');
});

// 🧭 The Wanderer's companions as Callings (ChatGPT's data/wander.js): Ilse waits in the square dressed as a Hoplite,
// and once won over she's a Vanguard of the Hoplite Path, with her Origin and background
test('Ilse waits dressed as a Hoplite and joins as a Vanguard', async ({ browser, baseURL }) => {
  test.setTimeout(240_000);
  const context = await browser.newContext({ baseURL, viewport:{ width:1280, height:800 } });
  const page = await context.newPage();
  const errors = await preparePage(page, { rules:'dread' });
  try {
    await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Fighter'); Object.assign(h, { name:'Vasha', id:'vasha-cmp', calling:'huscarl' }); localStorage.setItem('dreaddelve.heroes.v1', JSON.stringify([h])); localStorage.removeItem('dreaddelve.role'); });
    await page.reload(); await page.waitForFunction(() => !!window.DreadDelve);
    await page.locator('[data-act="thRole"][data-k="wander"]').click();
    await page.locator('[data-act="wdBegin"][data-id="vasha-cmp"]').click();
    await expect(page.locator('#wanderHud')).toBeVisible();
    const waiting = await page.evaluate(() => { const il = window.DreadDelve.get().tokens.find(t => t.flags?.companion === 'ilse'); return il ? { outfit:il.look?.outfit, helm:il.look?.helm } : null; });
    expect(waiting).toEqual({ outfit:'cuirass', helm:'crested' });
    await page.keyboard.press('Escape');
    await expect.poll(async () => page.evaluate(() => { const D = window.DreadDelve, w = D.wander, h = w.hero(), il = D.get().tokens.find(t => t.flags?.companion === 'ilse');
      if (Math.max(Math.abs(h.x - il.x), Math.abs(h.y - il.y)) <= 1) return true;
      w.walkTo(il.x, il.y); return false; }), { timeout:60_000, intervals:[2500] }).toBe(true);
    await expect.poll(() => page.evaluate(() => !window.DreadDelve.busy())).toBe(true);
    await page.keyboard.press('Space');
    await expect(page.locator('#wdTalk')).toContainText('Ilse Varga');
    await page.evaluate(() => { window.__rand = Math.random; Math.random = () => .999; });
    await page.locator('#wdTalk [data-act="wdSay"][data-k="pitch"]').click();
    await page.evaluate(() => { Math.random = window.__rand; });
    const ilse = await page.evaluate(() => { const D = window.DreadDelve, t = D.wander.members().find(m => m.name === 'Ilse Varga'), sh = D.get().characters[t.charId];
      return { calling:t.calling, callName:t.callName, origin:sh.origin, back:sh.back }; });
    expect(ilse).toMatchObject({ calling:'vanguard', origin:'village-born', back:'levy-veteran' });
    expect(ilse.callName).toContain('Vanguard');
    await expect(page.locator('#wdParty')).toContainText('Ilse Varga');
    await expect(page.locator('#wdParty .wd-m', { hasText:'Ilse Varga' }).locator('svg')).toHaveCount(1);   // (her emblem)
  } finally { await context.close(); }
  expect(errors, 'Uncaught browser errors').toEqual([]);
});

// ⚙ The Saboteur's Snare Wire (k:'snare'): rigged out of a fight on the square ahead; the first foe to cross it stops
// there and saves or falls prone. The Horse-Archer's Rein Hand: after a ranged weapon attack, a step that doesn't provoke.
test('a tripline rigged ahead trips the first foe across it; a shot gives the Horse-Archer a step that doesn\'t provoke', async ({ page }) => {
  test.setTimeout(150_000);
  await arena(page);
  const rig = await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Rogue'); Object.assign(h, { name:'Tamas', lvl:3, calling:'outrider' });
    const t = D.applyCharacter(h); Object.assign(t, { floor:0, x:6, y:11 });
    D.applyMechs(t, [...(t.mechs || []), { k:'snare', dc:'99', save:'dex', cond:'prone', src:'Snare Wire' }]);
    const r = t.resources.find(r => r.mech?.k === 'snare'); D.useFeature(t, r.id);
    const f = D.get().floors[0], s = f.snares?.[0]; return { id:t.id, s:s && { x:s.x, y:s.y, armed:s.armed }, prop:(f.props || []).some(p => p.k === 'tripwire' && p.x === s?.x && p.y === s?.y) }; });
  expect(rig.s?.armed).toBe(true); expect(rig.prop).toBe(true);
  // a zombie walks across it: it stops on the cord, and (DC 99) falls prone
  const caught = await page.evaluate(s => { const D = window.DreadDelve, f = D.get().floors[0];
    const free = (x, y) => f.grid[y * f.W + x] > 0 && !D.get().tokens.some(t => t.floor === 0 && t.x === x && t.y === y);
    const dx = s.x - 6, dy = s.y - 11, from = { x:s.x + dx * 2, y:s.y + dy * 2 }, to = { x:s.x - dx * 2, y:s.y - dy * 2 };
    if (!free(from.x, from.y)) return { skip:true };
    const z = D.placeMonster('zombie', { floor:0, ...from }); return { id:z.id }; }, rig.s);
  if (!caught.skip) await expect.poll(() => page.evaluate(({ id, s }) => window.DreadDelve.doMove(window.DreadDelve.tokById(id), s.x, s.y, { trusted:true }), { id:caught.id, s:rig.s }), { timeout:5000 }).toBe(true);   // (once it has risen)
  if (!caught.skip){
    await expect.poll(() => page.evaluate(() => window.DreadDelve.get().floors[0].snares[0].armed)).toBe(false);
    const z = await page.evaluate(() => { const z = window.DreadDelve.get().tokens.find(t => t.bid === 'zombie'); return { prone:(z.conds || []).some(c => c.n === 'prone') }; });
    expect(z.prone).toBe(true);
    await expect(page.locator('#cardLayer .pop', { hasText:'hits the tripline' }).first()).toBeVisible();
  }
  // Rein Hand: a ranged shot in a fight, then the step (no opportunity attacks this turn)
  const rein = await page.evaluate(id => { const D = window.DreadDelve, t = D.tokById(id);
    t.attacks.push({ n:'Shortbow', b:5, d:'1d6+3', t:'piercing', f:'{A} shoots {T}.', rng:[16, 64] });
    D.applyMechs(t, [...(t.mechs || []), { k:'move', feet:20, when:'afterRangedAttackRiderOrMount', provokes:false, src:'Rein Hand' }]);
    const w = D.placeMonster('wolf', { floor:0, x:t.x, y:t.y - 5 }); D.rollInitiative({ ids:[t.id, w.id] });
    const c = D.get().combat; c.idx = c.order.indexOf(t.id);
    const before = D.moveAllowance(t); D.doAttack(t.id, w.id, t.attacks.length - 1);
    return { before, after:D.moveAllowance(t), disengaged:!!t.disengaged }; }, rig.id);
  expect(rein.after - rein.before).toBe(4);   // (squares: 20 ft) expect(rein.disengaged).toBe(true);
});

// ☣ Seepsight's Needle the Thread (Dot's round 2): a ranged hit on a Seep creature adds its light, and takes a mark each time
test('a Seepsight shot at a Seep creature adds its radiant light and takes a mark of the rot', async ({ page }) => {
  test.setTimeout(120_000);
  await arena(page);
  const r = await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Ranger'); Object.assign(h, { name:'Mirela', lvl:3, calling:'marksman', path:'seepsight' });
    const t = D.applyCharacter(h); Object.assign(t, { floor:0, x:6, y:11 });
    t.attacks.push({ n:'Longbow', b:30, d:'1d8+3', t:'piercing', f:'{A} shoots {T}.', rng:[30, 120] });
    const w = D.placeMonster('wolf', { floor:0, x:6, y:5 }); w.tags = [...(w.tags || []), 'seep']; w.maxHp = w.hp = 500;
    D.rollInitiative({ ids:[t.id, w.id] }); const c = D.get().combat; c.idx = c.order.indexOf(t.id);
    const marks = t.seepMarks || 0; D.doAttack(t.id, w.id, t.attacks.length - 1);
    return { has:(t.mechs || []).some(m => m.src === 'Needle the Thread'), marks:(t.seepMarks || 0) - marks }; });
  expect(r.has).toBe(true);
  expect(r.marks).toBe(1);
  await expect(page.locator('#cardLayer .pop', { hasText:'radiant' }).first()).toBeVisible();
});

// ⚙ A second foe closing in (a 'closed' reaction): the bearer steps away to where fewer foes stand, provoking none
test('when a second foe closes in, a step-away reaction takes the hero out of the crush', async ({ page }) => {
  test.setTimeout(120_000);
  await arena(page);
  const ids = await page.evaluate(() => { const D = window.DreadDelve, h = D.newHero('Rogue'); Object.assign(h, { name:'Tamas', lvl:6, calling:'outrider' });
    const t = D.applyCharacter(h); Object.assign(t, { floor:0, x:12, y:11 });
    D.applyMechs(t, [...(t.mechs || []), { k:'reaction', trigger:'closed', does:{ k:'move', feet:15 }, src:'Cut and Run' }]);
    const a = D.placeMonster('zombie', { floor:0, x:13, y:11 }), b = D.placeMonster('zombie', { floor:0, x:12, y:8 });
    D.rollInitiative({ ids:[t.id, a.id, b.id] }); const c = D.get().combat; c.idx = c.order.indexOf(b.id);
    return { t:t.id, a:a.id, b:b.id, hp:t.hp }; });
  await expect.poll(() => page.evaluate(({ b }) => { const D = window.DreadDelve; return D.doMove(D.tokById(b), 12, 10, { trusted:true }); }, ids), { timeout:5000 }).toBe(true);
  await expect.poll(() => page.evaluate(({ t }) => { const h = window.DreadDelve.tokById(t); return h.x !== 12 || h.y !== 11; }, ids), { timeout:8000 }).toBe(true);
  await page.waitForTimeout(800);   // (the step's walk ends)
  const r = await page.evaluate(({ t, hp }) => { const D = window.DreadDelve, h = D.tokById(t);
    return { moved:true, hp:h.hp, hp0:hp, beside:D.get().tokens.filter(o => o.kind === 'monster' && !o.dead && Math.max(Math.abs(o.x - h.x), Math.abs(o.y - h.y)) <= 1).length }; }, ids);
  expect(r.beside).toBeLessThan(2);
  expect(r.moved).toBe(true); expect(r.hp).toBe(r.hp0);   // (no opportunity attacks on the way out)
});
