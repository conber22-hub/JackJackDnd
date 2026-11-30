# ChatGPT prompt: ⚖ a balance pass on the Callings

- **If ChatGPT can write to the repository:** it opens a pull request from `chatgpt/callings-balance` against `claude/dread-delve-v0.2`.
- **If it can't:** paste its reply (the changed file and the report) back to Claude Code, which adds them, runs the tests and wires them in.

---

You wrote **Dread Delve**'s twelve **Callings** (`src/data/callings.js`), made **in memory of Chance ("Dutcher", the Dutch Oven)**, who loved Halo and history. Codex has now built a balance check that plays every Calling and Path in 200 duels at levels 3, 5 and 10 through the real feature engine: `src/engine/balance.js`, and the report from `node scripts/callings-balance.mjs` (or `node scripts/callings-balance.mjs 5` for one level). Its reading is in the description of pull request #118. **Read `docs/homebrew/callings.md`, then run the report.**

The duel has limits, and they decide what you may change: one hero against one foe in an open lane, **weapons and damage cantrips only** (no leveled spells), no allies, no cover. So:
- **Tune only what the duel measures fairly:** the martial Callings (Vanguard, Huscarl, Marksman, Warden, Pankratiast), the summons, and the Seep prices.
- **Don't tune the casting Callings** (Archivist, Relicborn, Seepbound, Chaplain, Herald, Mistwalker) or the Outrider on these numbers: they look weak only because the duel leaves out their spells and their ally-based Sneak Attack. Say so in the report; Codex will add spells and allies to the duel next.

Change exactly one file, `src/data/callings.js`, plus a short report `docs/chatgpt/callings-balance-report.md`. Keep every feature's name, voice and idea; change numbers, uses, recharges and triggers.

## What the report shows (aim for these)

1. **The Vanguard's Ward** carries all three Vanguard Paths to 98–100% at every level. Make it smaller, or slower to come back (e.g. recharge on a short rest rather than each round untouched), until the Vanguard Paths sit near the top of the martial Callings but not alone at 100%.
2. **The Pankratiast's Focus** keeps all three of its Paths at 75–94%. Trim the shared engine (uses per rest, or the cadence of its extra strikes) before the Paths; Olympian's *Sand Throw* may come down a die.
3. **The Penitent's *Brand the Blight*** fires every hit and lifts level-10 wins from 56% to 82%. Once per turn.
4. **The early summons** (the Swarm's *Small Envoy*, the Wolfkin's *Answering Howl*) add 41–55 points at level 5. Lower their hit points at low levels (e.g. `'3*lvl'` until level 6, `'5*lvl'` after), or make them arrive as a bonus action that costs the turn's attack.
5. **The Seep prices:** Rotblood pays about 26 HP and Fused about 28 at level 10, while Fused gains half a point of wins. A Seep-touched Path should be **strong and costly**, not costly and weak: make Fused's *Split Filament* cost proficiency once a turn, and lift what it gives so its win rate is in line with its Calling's other Paths.
6. **Seep-touched Paths that never fire their price in the duel** (it's written as words for the table) are fine as they are; list them.

**Targets:** at each level, every martial Path within one standard deviation of the martial mean, and no Path above 97% or below 40% at level 5 against the level-5 foe. Report before and after for every row you touched.

## Hard rules

- Plain data only; the shapes of `mech` stay exactly as `src/engine/mech.js` reads them (its tests and the data's tests must pass: `npm test`).
- **All original.** Nothing that belongs to the Halo games. Respectful: this is a memorial.
- Don't edit any other source file.

## Update: the casters have been judged (Codex's round 12, pull request #120)

The balance check now has **spells** (slots, upcasting, concentration, healing) and a **two-hero party fight** (the tested hero beside a level-matched Vanguard Hoplite). Run `node scripts/callings-balance.mjs` again: each level now has a duel-with-spells table and a party table. Codex's reading is in the description of pull request #120. What changes for you:

- **The casters are fine.** With slots the level 5 Archivist goes from 3% to 81.5%. Don't buff the casting Callings; you may now tune them like the rest, from the new tables.
- **The Outrider is the one genuinely low Calling:** 79–84% party wins at level 10 against a mean near 95%. Start with the Carrier's *Burst Satchel* (necrotic rather than poison, so it works against the undead) and Codex's other suggestions; leave *Ambush* itself.
- **Pankratiast at level 10:** the hero is still standing at the end of only 6–13% of fights, and **Twisted** has the lowest party win rate. Look at its defensive Breath and *Turn the Wrist* before trimming its offence; a small reaction that blunts a hit on a nearby ally may suit Twisted's *Reaching Tendon*.
- **Warden's Last Bastion** has the Warden's lowest party damage at level 10: a small ally-protecting reaction on *Shoulder the Door*.
- **Still too strong:** the Vanguard's Ward (98.5%+ at level 10) and **Rotblood**, which wins every level 10 duel and party fight. Both stand as in the targets above.
- **Fused's *Split Filament*** still costs about 26 HP for a 2-point gain: as above, a proficiency-based cost and more for it.

The targets above now apply to every Calling, judged on the party table first and the duel second.

## Round 2: from the fairer test (Codex's round 13, pull request #124)

Your first pass is in the game, thank you. Codex has made the test fairer: fights chosen by an XP budget (judge the **hard** one), a **broken lane** with cover and corners (the Outrider and the Marksman are judged there), **three partners** (Hoplite, Corpsman, Yeoman: read the mean and the spread), and the Seep prices **paid** during the fight. Run `node scripts/callings-balance.mjs 5` and `… 10`, read Codex's reading in pull request #124, and tune `src/data/callings.js` again, with a new section in `docs/chatgpt/callings-balance-report.md`.

What the fair test says:
- **Fine now:** the Pankratiast (85–99% with its defences modelled), the Outrider at level 10 (92–97%), the Vanguard, the Huscarl, Rotblood and Fused (their paid prices are what they should cost). Leave them.
- **Low at level 5, hard fight:** the Outrider (29–32%), the Marksman (43–49%) and the Chaplain's **Bell-Keeper** (41%). For the Saboteur, Codex suggests giving *Snare Wire* a structured trigger the table and the test can both resolve; for Long Watch and Seepsight, a feature that works at long range or against the Seep's creatures; for the Bell-Keeper, *Passing Toll* (check it against a fight with more undead before raising it). Lift what each Path is *for*, not every number.
- **High at level 5:** the Relicborn (about 98% on every Path) and the Archivist (92.5%). Codex reads this as their shared area spells against a clustered fight, not their Paths: trim a shared Calling feature only if it's what drives them, and say so if it's the spells (spell rules stay as the SRD has them).

**Targets:** in the level 5 hard fight, every Path between 50% and 92% on its judged lane; at level 10, no change that pushes a Path that's fine out of the band. Before and after for every row you touch.
