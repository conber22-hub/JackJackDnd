import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { poolReport, poolResults, report } from '../scripts/callings-balance.mjs';
import { BEST } from '../src/data/bestiary.js';
import { CALLINGS } from '../src/data/callings.js';
import { benchmarkParty, benchmarkPool, simulate, simulateParty } from '../src/engine/balance.js';
import { budgetFor, xpOf } from '../src/engine/encounter.js';
import { defensesFor } from '../src/engine/defenses.js';
import { isMelee } from '../src/engine/movement.js';
import { riteName } from '../src/engine/rites.js';
import { mulberry32 } from '../src/util/core.js';

const hoplite = lvl => ({ calling:'vanguard', path:'hoplite', lvl });
const target = (d, b, speed) => ({
  hp:300, ac:10, speed, saveMod:0, attacks:[{ n:'Strike', d, b, t:'bludgeoning', m:1 }],
});

test('a seeded trial is repeatable with an id or the corresponding bestiary entry', () => {
  const setup = { calling:'huscarl', path:'rotblood', lvl:5, foe:'husk', fights:30 };
  const result = simulate({ ...setup, rng:mulberry32(52) });
  assert.deepEqual(result, simulate({ ...setup, foe:BEST.husk, rng:mulberry32(52) }));
  assert.deepEqual(result, JSON.parse(JSON.stringify(result)));
  assert.ok(result.featuresUsed['Red Blisters'] > 0);
  assert.ok(result.seep.marks + result.seep.drain + result.seep.hp > 0);
});

test('the same level five build usually beats a CR 1/4 foe and loses to CR 8', () => {
  const setup = { calling:'warden', path:'last-bastion', lvl:5 };
  assert.equal(BEST.wolf.cr, '1/4');
  assert.equal(BEST['srd-frost-giant'].cr, '8');
  assert.ok(simulate({ ...setup, foe:'wolf', rng:mulberry32(37) }).won >= .95);
  assert.ok(simulate({ ...setup, foe:'srd-frost-giant', rng:mulberry32(37) }).won <= .05);
});

test('a level five Archivist wins more often with spells than in the old duel', () => {
  const setup = { calling:'archivist', path:'strategist', lvl:5, fights:100 };
  const old = simulate({ ...setup, spells:false });
  const result = simulate(setup);
  assert.ok(result.won > old.won);
  assert.ok(result.spells.casts[riteName('Fireball', 'archivist')] > 0);
  assert.deepEqual(old.spells.slotsSpent, {});
});

test('a long fight exhausts the prepared caster’s slots and then uses the free cantrip', () => {
  const result = simulate({ calling:'archivist', lvl:3, foe:target('0', -10, 25), fights:1, rng:mulberry32(2) });
  assert.deepEqual(result.spells.slotsSpent, { 1:4, 2:2 });
  assert.equal(result.spells.casts[riteName('Scorching Ray', 'archivist')], 2);
  assert.equal(result.spells.cantrips[riteName('Fire Bolt', 'archivist')], result.rounds - 6);
});

test('a new concentration spell replaces the previous one and damage can break the active spell', () => {
  const foe = target('7', 50, 35);
  const result = simulate({ calling:'chaplain', lvl:5, foe, fights:1, rng:mulberry32(2) });
  const { started, replaced, broken, casts } = result.spells;
  assert.ok(casts[riteName('Spiritual Weapon', 'chaplain')] > 0);
  assert.ok(casts[riteName('Shield of Faith', 'chaplain')] > 0);
  assert.ok(replaced > 0);
  assert.ok(broken > 0);
  assert.equal(started, replaced + broken);
});

test('a single area cast hits multiple party foes and each takes half on its save', () => {
  const foe = { ...target('200', 50, 60), init:-20, hp:13, ac:100, saveMod:25 };
  const { heroes:[archivist], party } = simulateParty({
    heroes:[{ calling:'archivist', lvl:5 }, hoplite(5)], foes:[foe, foe], fights:1, rng:() => .49,
  });
  // Eight fixed 3s deal 24 raw damage, halved to 12 per foe on their successful saves.
  assert.equal(archivist.spells.casts[riteName('Fireball', 'archivist')], 1);
  assert.equal(archivist.dmgDealt, 24);
  assert.equal(party.rounds, 1);
  assert.equal(party.won, 0);
});

test('an aura helps the other hero, and a fallen ally can trigger a reaction', () => {
  const base = { ...target('1', 50, 35), init:50, hp:50, ac:20 };
  const frightening = { ...base, attacks:[{ ...base.attacks[0], on:{ cond:'frightened', save:'wis', dc:15 } }] };
  const { heroes:[templar, partner] } = simulateParty({
    heroes:[{ calling:'warden', path:'templar', lvl:10 }, hoplite(10)], foes:[frightening], fights:1, rng:() => .49,
  });
  assert.ok(templar.featuresUsed.Processional > 0);
  assert.equal(partner.featuresUsed.Processional, undefined);

  const lethal = { ...base, attacks:[{ ...base.attacks[0], d:'42' }] };
  const { heroes:[warden] } = simulateParty({
    heroes:[{ calling:'warden', path:'last-bastion', lvl:3 }, hoplite(3)], foes:[lethal], fights:1, rng:() => .49,
  });
  assert.ok(warden.featuresUsed['Reach the Fallen'] > 0);
});

test('a seeded party gives the Outrider Sneak Attack and keeps its damage in the individual row', () => {
  // Use the base Calling: tuned Paths may give a solo archer advantage.
  const outrider = { calling:'outrider', lvl:5 };
  const setup = { heroes:[outrider, hoplite(5)], fights:30 };
  const run = () => simulateParty({ ...setup, rng:mulberry32(11) });
  const result = run();
  assert.deepEqual(result, run());
  assert.deepEqual(result, JSON.parse(JSON.stringify(result)));
  const [hero, partner] = result.heroes;
  assert.equal(simulate({ ...outrider, fights:30 }).featuresUsed.Ambush, undefined);
  assert.ok(hero.featuresUsed.Ambush > 0);
  assert.equal(partner.featuresUsed.Ambush, undefined);
  assert.equal(result.party.featuresUsed.Ambush, hero.featuresUsed.Ambush);
  assert.ok(Math.abs(result.party.dmgDealt - hero.dmgDealt - partner.dmgDealt) < 1e-9);
});

test('party healing and the Hoplite’s ally-hit reaction can both fire', () => {
  const { heroes:[chaplain, partner] } = simulateParty({
    heroes:[{ calling:'chaplain', path:'corpsman', lvl:10 }, hoplite(10)], fights:30,
  });
  assert.ok(chaplain.spells.allyHeals > 0);
  assert.ok(partner.featuresUsed['Lock Shields'] > 0);
});

test('every Calling and Path simulates at each level from one to ten in both modes', () => {
  for (let lvl = 1; lvl <= 10; lvl++){
    const { foes, budget, xp } = benchmarkParty(lvl);
    assert.ok(foes.length >= 2);
    assert.equal(budget, budgetFor([lvl, lvl], 'high'));
    assert.equal(xp, foes.reduce((sum, id) => sum + xpOf(BEST[id]), 0));
    assert.ok(xp <= budget);
    for (const { id:calling, paths } of Object.values(CALLINGS)){
      for (const { id:path } of paths){
        const hero = { calling, path, lvl };
        const duel = simulate({ ...hero, fights:2 });
        const { heroes, party } = simulateParty({ heroes:[hero, hoplite(lvl)], foes, fights:2 });
        for (const result of [duel, ...heroes, party]){
          assert.ok(result.won >= 0 && result.won <= 1);
          assert.ok(result.rounds >= 1 && result.rounds <= 30);
          for (const value of [result.dmgDealt, result.dmgTaken, result.hpLeft, ...Object.values(result.featuresUsed)]){
            assert.ok(Number.isFinite(value) && value >= 0, `${calling} / ${path} at level ${lvl}`);
          }
        }
      }
    }
  }
});

test('all three encounter tiers spend the two-character budget and reproduce the roster', () => {
  for (let lvl = 1; lvl <= 20; lvl++){
    let previous = 0;
    for (const [difficulty, tier] of [['easy','low'], ['hard','moderate'], ['deadly','high']]){
      const group = benchmarkParty(lvl, difficulty);
      assert.deepEqual(group, benchmarkParty(lvl, difficulty));
      assert.equal(group.budget, budgetFor([lvl, lvl], tier));
      assert.equal(group.xp, group.foes.reduce((sum, id) => sum + xpOf(BEST[id]), 0));
      assert.ok(group.xp > previous && group.xp <= group.budget);
      previous = group.budget;
    }
  }
});

test('level five hard and deadly fights separate a ranged scout and an area caster', () => {
  const run = (hero, difficulty) => simulateParty({
    heroes:[{ ...hero, lvl:5 }, hoplite(5)], foes:benchmarkParty(5, difficulty).foes,
    lane:'broken', formation:'flanks', fights:100, seed:16,
  }).party.won;
  const caster = { calling:'relicborn', path:'keyed' };
  for (const difficulty of ['hard','deadly']){
    const strong = run(caster, difficulty);
    assert.ok(strong < 1 && strong > run({ calling:'outrider', path:'saboteur' }, difficulty) + .1);
  }
});

test('a pillar lowers ranged hit rate, and a hidden solo Outrider can Ambush', () => {
  const foe = { ...target('0', -20, 0), hp:1000, ac:14 };
  const setup = { calling:'marksman', lvl:1, foe, fights:30, seed:42 };
  const open = simulate(setup), broken = simulate({ ...setup, lane:'broken' });
  assert.ok(open.hits / open.attackRolls > broken.hits / broken.attackRolls + .15);
  const solo = { calling:'outrider', lvl:5, foe, fights:1, rng:() => .65 };
  assert.ok(!simulate(solo).featuresUsed.Ambush);
  const hidden = simulate({ ...solo, lane:'broken' }).featuresUsed;
  assert.ok(hidden.Mistcloak > 0 && hidden.Ambush > 0);
  assert.ok(!simulate({ ...solo, lane:'broken', lvl:1 }).featuresUsed.Mistcloak);
});

test('a pressed Outrider spends its bonus escaping and only the Horse-Archer gets the extra step', () => {
  const foe = { ...target('0', 0, 40), hp:200, ac:11, init:50 };
  const run = path => simulate({ calling:'outrider', path, lvl:5, foe, lane:'broken', fights:1, rng:() => .65 }).featuresUsed;
  const rider = run('horse-archer'), scout = run('saboteur');
  assert.ok(rider.Disengage > 0 && rider['Rein Hand'] > 0);
  assert.equal(rider['Slip Away'], rider.Disengage);
  assert.equal(rider.Mistcloak, undefined);
  assert.equal(scout['Rein Hand'], undefined);
});

test('Turn the Wrist deflects physical hits and a bloodied fighter spends Breath on Dodge', () => {
  const foe = { ...target('15', 56, 45), hp:20, ac:5, init:60 };
  const run = (t, d) => simulate({ calling:'pankratiast', lvl:5, fights:1, rng:() => .5,
    foe:{ ...foe, attacks:[{ ...foe.attacks[0], t, d }] } });
  const physical = run('bludgeoning', '15'), force = run('force', '15');
  assert.equal(physical.featuresUsed['Turn the Wrist'], 1);
  assert.equal(force.dmgTaken - physical.dmgTaken, 15);
  assert.equal(run('force', '19').featuresUsed['Patient Defense'], 1);
});

test('direct Seep costs bypass protection, and maximum drain persists through recovery', () => {
  const setup = { calling:'relicborn', path:'fused', lvl:5, spells:false, fights:1, rng:() => .6,
    foe:{ ...target('0', -20, 0), hp:100 } };
  const quoted = simulate(setup), paid = simulate({ ...setup, paid:true });
  assert.ok(paid.seep.hp > 0);
  assert.equal(quoted.hpLeft - paid.hpLeft, paid.seep.hp);
  const hollowed = { calling:'vanguard', path:'hollowed', lvl:5, fights:1, rng:() => .5, foe:target('25', 30, 50) };
  const drained = simulate({ ...hollowed, paid:true });
  assert.ok(drained.seep.drain > 0);
  assert.equal(simulate(hollowed).maxHpLeft - drained.maxHpLeft, drained.seep.drain);
  assert.ok(drained.hpLeft <= drained.maxHpLeft);
});

test('every Path runs at levels 1–10 across difficulties, lanes, partners and applicable prices', () => {
  for (let lvl = 1; lvl <= 10; lvl++){
    const partners = [hoplite(lvl), { calling:'chaplain', path:'corpsman', lvl }, { calling:'marksman', path:'yeoman', lvl }];
    for (const difficulty of ['hard','easy','deadly']){
      const { foes } = benchmarkParty(lvl, difficulty);
      for (const c of Object.values(CALLINGS)) for (const p of c.paths){
        const hero = { calling:c.id, path:p.id, lvl };
        for (const lane of ['open','broken']) for (const partner of partners) for (const paid of (p.seep ? [false,true] : [false])){
          const r = simulateParty({ heroes:[hero,partner], foes, fights:1, seed:11+lvl, lane, paid, formation:'flanks' });
          assert.ok([0,1].includes(r.party.won) && Number.isFinite(r.party.dmgDealt));
        }
      }
    }
  }
});

test('a level report includes every Path in six party tables and the reference duel', () => {
  const output = report([3], 1);
  const tables = output.split(/^### /m).slice(1);
  assert.equal(tables.length, 7);
  assert.match(tables[0], /^Two-hero party · hard · broken lane/);
  assert.match(output, /Hard fight band/);
  assert.match(output, /Hoplite \/ Corpsman \/ Yeoman/);
  assert.match(output, /Paid win/);
  for (const t of tables){
    for (const c of Object.values(CALLINGS)) for (const p of c.paths)
      assert.equal(t.split('\n').filter(line => line.startsWith(`| ${c.name} | ${p.name} | `)).length, 1);
  }
  assert.match(output, /Largest changes from the weapons and damage-cantrip duel/);
});

function withPathMech(calling, path, mech, body){
  const features = CALLINGS[calling].paths.find(p => p.id === path).features[3];
  const original = [...features];
  features.splice(0, features.length, { ...original[0], mech });
  try { return body(); } finally { features.splice(0, features.length, ...original); }
}

test('a prepared Snare Wire makes the first crossing foe stop and save, then stays spent', () => {
  withPathMech('outrider', 'saboteur', { k:'snare', dc:'12', save:'dex', cond:'prone', uses:'2/shortRest' }, () => {
    const foe = { ...target('0', -5, 40), init:50 };
    const base = { heroes:[{ calling:'outrider', path:'saboteur', lvl:5 }, { calling:'marksman', path:'yeoman', lvl:5 }],
      foes:[foe, foe], fights:1 };
    const fail = simulateParty({ ...base, prepared:true, rng:() => .25 });
    assert.deepEqual(fail.heroes[0].snares, { placed:1, triggered:1, failed:1, fell:1, stoppedFeet:5 });
    assert.equal(fail.heroes[0].featuresUsed['Snare Wire'], 1); // only one line despite two uses
    assert.equal(fail.party.dmgDealt, 600); // both crossing foes fought
    const pass = simulateParty({ ...base, prepared:true, rng:() => .75 });
    assert.deepEqual(pass.heroes[0].snares, { placed:1, triggered:1, failed:0, fell:0, stoppedFeet:5 });
    const unprepared = simulateParty({ ...base, rng:() => .25 });
    assert.equal(unprepared.heroes[0].snares.placed, 0);
  });
});

test('the generic ranged weapon step works on a miss', () => {
  withPathMech('outrider', 'horse-archer', { k:'move', feet:20, when:'afterRangedAttack', provokes:false }, () => {
    const foe = { ...target('0', 0, 0), hp:200, ac:50, init:50 };
    const result = simulate({ calling:'outrider', path:'horse-archer', lvl:5, foe, lane:'broken', fights:1, rng:() => .65 });
    assert.equal(result.hits, 0);
    assert.ok(result.featuresUsed['Rein Hand'] > 0);
  });
});

test('the distance context distinguishes a far shot from the weapon’s long band', () => {
  const hero = { calling:'marksman', path:'seepsight', lvl:5 };
  const targetFoe = { ...target('0', -5, 0), hp:250, init:50 };
  const run = (when, distant = false) => withPathMech('marksman', 'seepsight',
    { k:'extraDamage', dice:'1', type:'radiant', when:`firstRound+${when}` }, () => {
      const setup = { heroes:[hero, hoplite(5)], fights:1, rng:() => .75 };
      const foes = [distant ? { ...targetFoe, x:220 } : targetFoe];
      return simulateParty({ ...setup, foes }).heroes[0].featuresUsed['Thread Reader'] ?? 0;
    });
  assert.ok(run('far') > 0); // 40 ft is far but within Longbow’s normal range
  assert.equal(run('longRange'), 0);
  assert.ok(run('longRange', true) > 0);
});

test('every damaging Seep rider pays its own hit price, but immunity does not charge', () => {
  const cost = { k:'seepCost', what:'mark', amount:'1' };
  const rider = { k:'extraDamage', dice:'1', type:'radiant', when:'vsSeep',
    also:[cost, { k:'seepCost', what:'lose HP equal to proficiency' }] };
  // Put the rider under a move to catch wrongly charging the source rather than the rider.
  withPathMech('marksman', 'seepsight', { k:'move', feet:5, when:'afterHide', also:[rider] }, () => {
    const foe = { ...target('0', -5, 0), fam:'seep' };
    const setup = { calling:'marksman', path:'seepsight', lvl:5, fights:1, rng:() => .75, paid:true };
    const paid = simulate({ ...setup, foe });
    assert.ok(paid.hits > 1);
    assert.equal(paid.seep.marks, paid.hits);
    assert.equal(paid.featuresUsed['Thread Reader'], paid.hits);
    const quoted = simulate({ ...setup, foe, paid:false });
    assert.equal(quoted.hits, paid.hits);
    assert.equal(quoted.seep.hp, quoted.hits * 3);
    assert.equal(paid.hpLeft, 1);
    assert.equal(quoted.hpLeft - paid.hpLeft, paid.seep.hp);
    assert.equal(simulate({ ...setup, foe:{ ...foe, def:{ immune:['radiant'] } } }).seep.marks, 0);
    assert.equal(simulate({ ...setup, foe:{ ...foe, fam:'beast' } }).seep.marks, 0);
  });
});

test('later waves cannot be hit early and prevent a premature win', () => {
  const foe = { ...target('0', -5, 0), hp:2 };
  const setup = { heroes:[hoplite(5), { ...hoplite(5), path:'breacher' }], fights:1, rng:() => .75 };
  const delayed = simulateParty({ ...setup, foes:[foe, { ...foe, round:4 }] });
  const allAtOnce = simulateParty({ ...setup, foes:[foe, foe] });
  assert.equal(delayed.party.won, 1);
  assert.equal(delayed.party.dmgDealt, 4);
  assert.equal(delayed.party.rounds, 4);
  assert.ok(delayed.party.rounds > allAtOnce.party.rounds);
  assert.doesNotThrow(() => simulateParty({ ...setup, foes:[{ id:'wolf', round:2, x:-120 }] }));
  for (const x of [12, Infinity, Number.MAX_SAFE_INTEGER + 1])
    assert.throws(() => simulateParty({ ...setup, foes:[{ id:'wolf', x }] }), /multiple of 5 feet/);
  assert.throws(() => simulateParty({ ...setup, foes:[{ id:'wolf', round:0 }] }), /whole round/);
});

const poolRoster = e => e.foes.map(f => BEST[f.id ?? f]);
const difficulties = ['easy', 'hard', 'deadly'];

test('each seeded pool stays in budget and guarantees all five matchup shapes', () => {
  for (let lvl = 1; lvl <= 10; lvl++) for (const [i, difficulty] of difficulties.entries()){
    for (const seed of [13, 41, 0xffffffff]){
      const p = benchmarkPool(lvl, difficulty, seed);
      assert.equal(p.budget, budgetFor([lvl, lvl], ['low', 'moderate', 'high'][i]));
      assert.deepEqual(p, benchmarkPool(lvl, difficulty, seed));
      assert.deepEqual(p, JSON.parse(JSON.stringify(p)));
      assert.equal(new Set(p.encounters.map(e => e.seed)).size, 7);
      for (const e of p.encounters){
        assert.ok(e.foes.length <= 8 && e.xp > 0 && e.xp <= p.budget);
        assert.equal(e.xp, poolRoster(e).reduce((n, f) => n + xpOf(f), 0));
      }
      const byKind = Object.fromEntries(p.encounters.map(e => [e.kind, e]));
      const swarm = poolRoster(byKind.swarm);
      assert.ok(swarm.length >= 6 && swarm.every(f => xpOf(f) <= p.budget / 6));
      const solo = poolRoster(byKind.solo);
      assert.equal(solo.length, 1);
      assert.ok(xpOf(solo[0]) >= p.budget / 2);
      assert.ok(poolRoster(byKind.ranged).filter(f =>
        f.attacks.some(a => a.d && Number.isFinite(a.b) && !isMelee(a))).length >= 2);
      assert.ok(poolRoster(byKind.warded).some(f => {
        const { immune, resist } = defensesFor(f);
        return ['bludgeoning', 'piercing', 'slashing'].some(t => immune.includes(t) || resist.includes(t));
      }));
      const seep = poolRoster(byKind.seep).filter(f => f.fam === 'seep');
      assert.ok(seep.length * 2 > byKind.seep.foes.length);
      assert.ok(seep.reduce((n, f) => n + xpOf(f), 0) * 2 > byKind.seep.xp);
      assert.ok(byKind.spread.foes.some(f => f.round === 2));
    }
  }
  assert.notDeepEqual(benchmarkPool(5, 'hard', 13).encounters.map(e => e.foes),
    benchmarkPool(5, 'hard', 41).encounters.map(e => e.foes));
});

test('every Calling, with or without a Path, runs against every pool encounter at levels 1–10', () => {
  for (let lvl = 1; lvl <= 10; lvl++) for (const difficulty of difficulties){
    const { encounters } = benchmarkPool(lvl, difficulty);
    for (const c of Object.values(CALLINGS)) for (const p of [null, ...c.paths]) for (const e of encounters){
      const hero = { calling:c.id, path:p?.id, lvl };
      const { party, heroes } = simulateParty({ heroes:[hero, hoplite(lvl)], foes:e.foes, fights:1,
        formation:'flanks', lane:['outrider', 'marksman'].includes(c.id) ? 'broken' : 'open',
        paid:!!p?.seep, seed:e.seed });
      assert.ok(party.won === 0 || party.won === 1);
      assert.equal(heroes.length, 2);
      assert.ok(party.rounds >= 1 && party.rounds <= 30);
    }
  }
});

test('the pooled report separates both axes and names the extreme matchups', () => {
  const result = poolResults([10], { fights:3, paths:['rotblood', 'seepsight'] });
  assert.deepEqual(result, poolResults([10], { fights:3, paths:['rotblood', 'seepsight'] }));
  assert.deepEqual(result.levels[0].pools.map(p => p.difficulty), ['deadly', 'hard']);
  const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-12);
  const m = values => values.reduce((sum, n) => sum + n, 0) / values.length;
  for (const { rows } of result.levels[0].pools) for (const r of rows){
    const wins = r.fightsByEncounter.map(e => m(e.wins));
    near(r.worst.won, Math.min(...wins));
    near(r.best.won, Math.max(...wins));
    near(r.fightSwing, Math.max(...wins) - Math.min(...wins));
    r.partnerMeans.forEach((p, i) => near(p, m(r.fightsByEncounter.map(e => e.wins[i]))));
    near(r.partnerSwing, Math.max(...r.partnerMeans) - Math.min(...r.partnerMeans));
    near(r.won, m(r.partnerMeans));
    assert.ok(r.fightsByEncounter.some(e => e.kind === r.worst.kind && e.won === r.worst.won));
  }
  const markdown = poolReport(result);
  for (const label of ['Worst fight', 'Best fight', 'Partner swing', 'Pool mean outside 50–92%', 'Worst fight under 25%', 'Partner swing over 30 pp'])
    assert.ok(markdown.includes(label), label);
});

test('the single-fight CLI flag preserves the original matched JSON including all Dot variants', () => {
  const cli = fileURLToPath(new URL('../scripts/callings-balance.mjs', import.meta.url));
  // Compare the same roster and pre-tuning data as the original fingerprint.
  // Hoplite and Yeoman also contribute their historical stats as partners.
  const dataURL = new URL('../src/data/callings.js', import.meta.url).href;
  const historical = 'data:text/javascript,' + encodeURIComponent(`
    import { CALLINGS } from ${JSON.stringify(dataURL)};
    CALLINGS.vanguard.signature.mech.max = 'lvl/2+pb';
    for (const id of ['saboteur', 'seepsight', 'yeoman']){
      const c = Object.values(CALLINGS).find(c => c.paths.some(p => p.id === id));
      const path = c.paths.find(p => p.id === id);
      for (const [level, features] of Object.entries(path.features))
        path.features[level] = features.filter(f => f.mech.when !== 'invoked1min+surrounded');
    }
  `);
  const legacy = execFileSync(process.execPath, ['--import', historical, cli, '5', '10', '--single-fight', '--hard',
    '--variants=stock,spread,seep,grave,prepared', '--paths=horse-archer,saboteur,seepsight',
    '--fights=8', '--json']);
  // Captured before Round 14, from 61884f55 with the same runner minus --single-fight.
  assert.equal(createHash('sha256').update(legacy).digest('hex'),
    '1fae44dbbae680c83fb8edb6f3fe828f410d2394df39c659860b8b1d18e5f6b7');
});

test('crowd cover spends once, not a bonus action, and protects only inside the crush', () => {
  const hero = { calling:'outrider', path:'carrier', lvl:10 };
  const partner = { calling:'marksman', path:'yeoman', lvl:10 };
  const foe = (x, speed = 0) => ({ ...target('8', 16, speed), x, hp:120 });
  const read = foes => simulateParty({ heroes:[hero,partner], foes, lane:'broken', paid:true, seed:23, fights:8 }).heroes[0];
  const solo = read([foe(-5)]);
  assert.equal(solo.featuresUsed['Pack Shell'], undefined);
  assert.equal(solo.featuresUsed['Pack Shell (shielded)'], undefined);
  const spaced = read([foe(-20), foe(20)]);
  assert.equal(spaced.featuresUsed['Pack Shell'], 1);
  assert.equal(spaced.featuresUsed['Pack Shell (shielded)'], undefined);
  assert.ok(spaced.featuresUsed['Slip Away'] > 0);
  const swarm = benchmarkPool(10, 'deadly').encounters.find(e => e.kind === 'swarm');
  const crowded = simulateParty({ heroes:[hero,partner], foes:swarm.foes, lane:'broken', paid:true,
    formation:'flanks', seed:swarm.seed ^ 11, fights:8 }).heroes[0];
  assert.ok(crowded.featuresUsed['Pack Shell'] > 0 && crowded.featuresUsed['Pack Shell'] <= 1);
  assert.ok(crowded.featuresUsed['Pack Shell (shielded)'] > 0);
});
