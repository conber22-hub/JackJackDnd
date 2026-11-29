# Codex, round 13: a fairer test of the Callings

Round 12 is in: the casters have their spells in the balance check, and ChatGPT's first tuning pass came from your tables (`docs/chatgpt/callings-balance-report.md`). Thank you. The Ward now comes from the data, as you suggested.

That report shows where the test itself is too blunt to guide the next pass:
- **Level 5 has no ceiling to measure under.** 33 of 36 Paths win more than 97% of party fights.
- **The Outrider and the Pankratiast are low at level 10**, but the duel leaves out what they rely on: cover, hiding and traps for the Outrider; *Turn the Wrist* and defensive Breath for the Pankratiast.
- **Every party has the same partner**, the Vanguard Hoplite, so changing one Calling moves all 36 rows.
- **The Seep prices are recorded but never paid**, so a Seep-touched Path looks stronger than it plays.

Read `AGENTS.md` first; its rules all stand (a public repository; invented names or SRD 5.2.1 numbers; nothing from the Halo games; pure modules, every die from the `rng` passed in, plain JSON; never commit `dread-delve.html`; `npm test` and `npm run build` pass).

One pull request, `codex/balance-fair`, based on `claude/dread-delve-v0.2`. Change `src/engine/balance.js`, `scripts/callings-balance.mjs` and `tests/balance.test.js`; read everything else. Don't change `src/data/callings.js`: say what you'd change, and ChatGPT will.

## Do

1. **Encounters by budget.** Choose each level's foes by an encounter budget you state (easy, hard and deadly, from the SRD's XP thresholds for a party of two), drawn from the bestiary with a fixed seed, so level 5 has a *hard* and a *deadly* fight that the strongest Paths don't always win. Report the hard fight first.
2. **A lane with cover.** An open lane and a broken lane: low walls and pillars for half and three-quarters cover, a corner to hide behind. Let the Outrider hide (its chassis's Cunning Action) and use Sneak Attack from it, and let ranged foes use cover too. Report both lanes; the broken lane is what the Outrider's and the Marksman's rows are judged on.
3. **The Pankratiast's defences.** Model *Turn the Wrist* (the deflection, as the chassis's Deflect Attacks has it) and a defensive use of Breath (Patient Defense: the Dodge for a point) by a simple rule you state: spend Breath on defence when bloodied, or when the foe hits hard.
4. **Partners.** Three fixed partners beside the tested hero, each level-matched: a Vanguard Hoplite, a Chaplain Corpsman and a Marksman Yeoman. Report the mean over the three, with the spread, so one Calling's tuning doesn't move every row.
5. **The Seep paid.** A second Seep-touched column with the prices *applied*: hit points lost and maximum drained during the fight, marks counted. Report win rates with and without.
6. **The report** gains a short summary per level: the Paths outside the band in the hard fight, with the features that drove them.
7. **Tests:** deterministic for a seed; an encounter's XP is inside its budget; cover changes a ranged attacker's hit rate; a hidden Outrider gets Sneak Attack and an exposed one with no ally adjacent doesn't; Turn the Wrist reduces damage; a paid Seep price lowers HP during the fight; every Calling and Path at levels 1–10 runs in every mode without throwing.

In the PR, paste the level 5 and 10 tables (hard fight, broken lane, three partners) and your reading: which Paths are still out of line, and what you'd change in their data.
