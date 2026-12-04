# Dot, round 3: tuning on the pool

Your round 2 is in the game: the tripline, the Horse-Archer's shoot-and-move, the Carrier's dust charge and *Needle the Thread* all play at the table, and every Path sat in the band on the readings you were given. Thank you.

Codex has since made the balance check much harder to fool (round 14, pull request #128; its full report is in `docs/codex/round-14-report.md`, read it first). Each level is now judged on a **pool of seven fights** instead of one:
- a swarm;
- a solo;
- a ranged line;
- a weapon-resistant lead;
- a Seep majority;
- a close assault;
- spread reinforcements.

The check reports each Path's pool mean, its worst and best fight, its **fight swing** and its **partner swing**. At level 10, the **deadly** pool is the one that spreads the Paths out (66–94%, none above 95%), so **tune level 10 on deadly**, with hard kept as a guardrail. The old 7% Huscarl was the luck of one fight (a Black Pudding and a Ghost); on the pool it's 94–96%.

One pull request, `dot/balance-4`, off `claude/dread-delve-v0.2`. The rules from rounds 1 and 2 all stand (`AGENTS.md`; a public repository; nothing from the Halo games; respectful, it is a memorial; never commit `dread-delve.html`; `npm test` and `npm run build` pass).

**Files:** `src/data/callings.js` and a new section at the end of `docs/chatgpt/callings-balance-report.md`. The check is Codex's again. You may still touch `src/engine/balance.js`, but only where it doesn't yet play a shape you use at the moment it fires (e.g. a `move` or `tempHp` with `when:'surrounded'`). Add a test for it in `tests/balance.test.js`, and list each such change in the PR for Codex. If a feature needs a mechanic the engine doesn't have, say so in the PR and Claude will add it, as last round.

Run:

```sh
node scripts/callings-balance.mjs 5 10 --fights=64
node scripts/callings-balance.mjs 10 --deadly --fights=64
```

(`--paths=id,id` narrows a run while you experiment; `--json` gives every matchup.)

## What the pool says

### A little too strong (pool mean above 92%)

| Reading | Paths | What Codex suggests |
|---|---|---|
| Level 5 hard | **Relicborn** Lattice 95.0, Keyed 95.0, Fused 94.0 | the shared Relicborn chassis (its early burst or defence), one notch, one edit at a time. Not the three Path riders |
| Level 5 hard | **Vanguard** Hoplite 93.4, Hollowed 93.7 | a smaller early Ward, or a stricter refill. Leave *Shield Rim* and *Packed Wound* alone until the Ward's effect is measured |
| Level 5 hard | **Pankratiast** Pit-Fighter 94.2; Olympian and Twisted 92.6 | *Inside Elbow* to a flat +2 instead of 1d4. Check shared Focus before touching Olympian or Twisted |
| Level 10 deadly | **Relicborn** Lattice 92.6, Keyed 93.8, Fused 92.6 | the same shared Relicborn change; then *Ground Wire* on its own if Keyed still leads |

These are small overages. Aim just inside the band; don't knock a Calling to the bottom of it.

### Folds against a crowd (level 10 deadly swarm, worst fight under 25%)

Seepsight 7.3%, Saboteur 14.6%, Long Watch 14.6%, Bell-Keeper 17.2%, Voice of the Chorus 17.7%, Standard-Bearer 17.7%, Carrier 19.3%, Yeoman 19.8%, Drummer 19.8%, Hollow Voice 21.9%.

These are the back line: shooters, singers and bell-ringers. Their pool means are fine (66–75%), so **this isn't a call for more damage.** It's a call for **an answer to being swarmed**: a narrow, once-a-fight crowd response that fits each Calling's voice (a step away, a push, a moment of cover, a ring of sound that holds them back). Use the shapes the engine already has (`move`, `reaction`, `edge`, `ward`/`tempHp`, `burst`, conditions), and keep it narrow:
- something that triggers when the hero is **surrounded** or **bloodied**. `when:'surrounded'` is new: two or more foes within reach. Claude added it for this round, at the table and in the balance check. It combines like the others, e.g. `'surrounded+bloodied'`;
- once per short rest;
- **not** a permanent damage rider, and not a wider Seepsight rider.

Lift each Path's worst fight above 25% without pushing its pool mean above 92%.

### Partner swing

The Saboteur swings about 30 points by partner (best beside the Hoplite, worst beside the Yeoman), the Carrier about 31 on Codex's spot-check. Two back-liners together have no one holding the line. Say whether the crowd response above narrows it; don't chase it otherwise.

## Targets

- Level 5 hard pool and level 10 deadly pool: every Path's mean between **50% and 92%**.
- Level 10 deadly: the ten back-line Paths' worst fight above **25%**.
- Level 10 hard: nothing that's below 95% today goes above it.
- Before and after for every row you touch: pool mean, worst fight, partner swing.

**Keep:** every feature's name, voice and idea. Change numbers, uses, recharges and triggers, and add a crowd response where it fits. A new feature needs a name and a line in the Calling's voice; change a feature's `text` whenever you change its numbers.
