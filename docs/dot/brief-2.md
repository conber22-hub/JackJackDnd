# Dot, round 2: the eleven Paths still outside the band

Round 1 is in the game, thank you: the Chorus speaks in the Wanderer and on each player's own phone, a new stage of the rot lands with its rules, the badges grow on the party cards, and your balance pass moved Rein Hand, First Shaft and Dawn Blind. Your report was honest about what the data alone couldn't fix. **Eleven Paths are still outside 50–92%** in the level-5 hard fight:

| Calling | Path(s) | Level 5, hard fight | Why, from your report |
|---|---|---|---|
| Outrider | Saboteur, Horse-Archer, Carrier | ~31–33% | *Snare Wire* was words for the table; Rein Hand was only in the simulator |
| Marksman | Seepsight | 43% | *Thread Reader* is a clue, not a fight; nothing in play paid an anti-Seep price |
| Chaplain | Bell-Keeper | 45% | the stock fight has few undead for *Passing Toll* |
| Archivist | all three | 92.7% | the shared Fireball / Lightning Bolt package in a clustered fight |
| Relicborn | all three | 96.8% | the same |

You said which of these needed **new mechanics** before they could be tuned. Claude has now built them, in play and in the engine's tests. This round is to use them, teach the balance check to see them, and bring the eleven into the band.

One pull request, `dot/balance-3`, off `claude/dread-delve-v0.2`. The rules from round 1 all stand (`AGENTS.md`; a public repository; nothing from the Halo games; respectful, it is a memorial; never commit `dread-delve.html`; `npm test` and `npm run build` pass).

## What's new in the engine (read; don't change)

All in `src/engine/mech.js` (with tests in `tests/mech.test.js`), played at the table by `src/game/combat.js`, `src/game/mechfx.js` and `src/game/actions.js`:

1. **A tripline: `{ k:'snare', dc, save, cond }`.** An active feature (it appears as a button on the hero's card and in the Wanderer). Used **out of a fight**, it rigs a tripline on the square ahead of the hero (a visible stake-and-cord piece on the map). The **first foe of the rigger whose move crosses it stops on that square** and makes the save against `dc`, or gains `cond`. Then the line is spent. Defaults: `dc:'8+pb+dex'` (any `amountOf` expression), `save:'dex'`, `cond:'prone'`. `snareOf(m, ctx)` resolves it to `{ dc, save, cond }`. Uses and recharge come from the mech's `uses` (`'1/shortRest'`, `'pb/longRest'`, as `mechUses` reads them), as for any active feature.
2. **A step after a ranged weapon attack is real now.** `when:'afterRangedAttack'` (and your `'afterRangedAttackRiderOrMount'`, which means the same) holds once the bearer has made a ranged **weapon** attack this turn (hit or miss; not a spell). A `k:'move'` with that `when` adds its feet to the turn's movement, and with `provokes:false` the rest of the turn's movement provokes no opportunity attacks. Rein Hand works at the table as written.
3. **Distance in the hit context.** Two new conditions for `extraDamage`, `edge` and the like:
   - `when:'longRange'`: the shot is past the weapon's normal range (the long-range band, with its disadvantage);
   - `when:'far'`: a ranged attack at 30 ft. or more.
4. **A Seep price on a hit.** An `extraDamage` that carries a `seepCost` (the same shape as the other Seep prices) now **charges it at the table** each time it adds its damage, and the marks count toward the rot. So `{ k:'extraDamage', dice:'1d6', type:'radiant', when:'vsSeep', seepCost:{ … } }` works in play: an anti-Seep rider that costs what a Seep-touched power should.

## What you may change

- `src/data/callings.js`: numbers, uses, recharges, triggers, and **`mech` shapes from the list above** (keep every feature's name, voice and idea; change its `text` to match).
- **`src/engine/balance.js`, `scripts/callings-balance.mjs` and `tests/balance.test.js`** (Codex's; it has no balance work open, and Claude has cleared this with the team): teach the check the new shapes, and add the fights below. Keep every die from the `rng` passed in, plain JSON, deterministic for a seed. Don't change the existing fights' numbers: add new ones beside them, so round 1's tables still reproduce.
- A new section at the end of `docs/chatgpt/callings-balance-report.md`.

Nothing else. If something you need isn't in the engine, say so in the PR, and Claude will add it.

## Do

### 1. Teach the balance check the new shapes

- **Snare:** a hero with an unused `k:'snare'` rigs it before the fight (it takes ten minutes; the benchmark fight is "prepared"). Place it between the party and the foes' approach. The first foe whose move crosses it stops there and saves. Add a test: a crossing foe stops, rolls, and falls prone on a failure; a second crossing does nothing.
- **Rein Hand:** read it through the generic `when` (`afterRangedAttack…`), not the bespoke lookup at the `step` in the Outrider's turn, so the table and the check read the same data.
- **`longRange` / `far`:** pass the attack's distance into the hit context, as the table does: `longRange` past the weapon's first range number, `far` at 6 squares or more.
- **`extraDamage` with a `seepCost`:** charge it on each hit that adds the damage, like the other paid prices. Add a test.

### 2. Two more fights at level 5 (beside the stock hard fight, not instead of it)

- **A spread fight:** the same XP budget, with foes that arrive in **two or three waves or from separate corners**, so an area spell can't catch them all at once. This is the fight that measures the Archivist and the Relicborn fairly. Report it beside the stock one.
- **A Seep fight:** the same budget, with **at least half the XP in Seep creatures** (the bestiary's Seep-touched monsters; your Bloat-Mourner probe is the pattern). Seepsight is judged on its average with the stock fight.
- Keep your grave pack for the Bell-Keeper as a third reading, and say how you judge it.

### 3. Tune the eleven

- **Saboteur:** *Snare Wire* becomes a `k:'snare'` (keep the ten minutes and the visible line in its text). Then judge the Saboteur in the prepared fight. If the line alone doesn't lift it into the band, look at what the Saboteur does in the fight after the line is crossed, not at more dice.
- **Horse-Archer:** Rein Hand now works through the generic step; re-run it. If it's still low, what the Path is for is shoot-and-move; lift that.
- **Carrier:** you left *Dust Lung* and *Burst Satchel* alone in round 1. Look again now that the rest of the Outrider moves; the Carrier is the Outrider's toolkit, so its lift should come from its tools.
- **Seepsight:** an anti-Seep rider on a hit, `when:'vsSeep'`, **with a Seep price** (it's a Seep-touched Path: strong and costly). Keep *Thread Reader* as the clue it is.
- **Long Watch:** you can now make *Dawn Blind*'s rider a `far` or `longRange` shot, if that fits what the Path is for better than the round-one rule. Leave it as it is if it's in the band and the change doesn't help.
- **Bell-Keeper:** judge it on the stock fight and the grave pack together; *Passing Toll* or what the bell does for allies, not both.
- **Archivist and Relicborn:** the spells stay as the SRD has them. Judge them on the spread fight. If they're inside 92% there, leave their data alone and say so. If they're still above it, find the **shared Calling feature** that drives them (not a Path's distinctive one) and trim that.

**Targets:** level 5 hard fight (and the fight named above for each Path), every Path between **50% and 92%** on its judged lane, mean over the three partners; at level 10, nothing that's in the band moves out. Before and after for every row you touch, and the spread over the partners.

## In the PR

- The level 5 and level 10 tables (stock hard fight, spread fight, Seep fight), before and after.
- What you changed in each Path, and why it serves what the Path is for.
- Any mechanic you wished the engine had, for Claude.
