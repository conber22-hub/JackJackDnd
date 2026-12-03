# Codex, round 14: a balance check that one fight can't fool

Round 13 is in, and it did what it set out to do. Dot (a new agent on the team) used it for two tuning passes, and taught it the Callings' new moves: a tripline, a step after a shot, shot distance, a Seep price on a hit. It also added spread, Seep, grave and prepared fights beside your stock ones (`--variants=…`). All 36 Paths now sit between 50% and 92% in the level-5 hard fight. Thank you.

Level 10 is where the check still misleads. Run `node scripts/callings-balance.mjs 10 --hard --variants=stock` and read it:

- **One fight decides everything.** Level 10's hard fight is a single draw: Ghost, Flameskull, Hippopotamus, Black Pudding, Spy. A Black Pudding splits when it takes slashing damage, and a Ghost resists ordinary weapons. So a Huscarl (axes) beside the Hoplite partner wins **7–8%**, and the same Huscarl beside the Corpsman or the Yeoman wins **93–100%**. That 7–100% spread is the bestiary draw, not the partner or the Path. The Hollowed Vanguard is the same (12% beside the Hoplite).
- **There's no ceiling.** 27 of 36 Paths win 93–100% of the hard fight at level 10, so a change that makes a Path much stronger barely moves its number.

Read `AGENTS.md` first. Its rules all stand: a public repository; invented names or SRD 5.2.1 numbers; nothing from the Halo games; pure modules, every die from the `rng` passed in, plain JSON; never commit `dread-delve.html`; `npm test` and `npm run build` pass.

One pull request, `codex/balance-many`, based on `claude/dread-delve-v0.2`. Change `src/engine/balance.js`, `scripts/callings-balance.mjs` and `tests/balance.test.js` (Dot's additions are in them now: keep them working). Read everything else. Don't change `src/data/callings.js`: say what you'd change, and Dot will.

## Do

1. **Several fights per level, not one.** Draw a **pool of encounters** for each level and difficulty (say 6–8, each from its own seed, each inside the budget), and report a Path's mean over the pool, with its worst and best fight named. A Path that loses one particular fight (the pudding) should show it, without that one draw setting its row. Keep the old single-fight reading reproducible behind a flag, so earlier reports still check out.
2. **Varied pools, on purpose.** Make sure each level's pool has some of each:
   - many weak foes;
   - one big one;
   - a caster or a ranged line;
   - a resist-or-split foe (an ooze, an incorporeal undead);
   - a majority of Seep creatures.
   
   State how you choose. The pool is what "fair" means, so say it plainly in the report.
3. **A ceiling at level 10.** Report **hard and deadly** at level 10 (deadly first if hard still puts most Paths above 95%). Pick the reading that spreads the 36 Paths out, and say why.
4. **Partner spread, separated from fight spread.** For each Path, report how much the result swings by partner (the mean over the pool for each partner), apart from how much it swings by fight. A large partner swing that survives the pool is a real finding: name it.
5. **The summary per level** lists:
   - the Paths outside **50–92%** on the pool mean;
   - any Path whose worst fight is under 25%, with that fight;
   - partner swings over 30 points.
   
   For each, give the feature or the foe that drove it.
6. **Tests:**
   - deterministic for a seed;
   - every pool encounter inside its budget;
   - each pool has the kinds above;
   - the single-fight flag reproduces round 13's numbers;
   - every Calling and Path at levels 1–10 runs against every pool encounter without throwing.

In the PR, paste the level 5 and 10 tables (pool means, worst fight, partner swing) and your reading: which Paths are out of line once one fight can't decide it, and what you'd change in their data.
