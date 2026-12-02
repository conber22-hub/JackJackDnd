# Dot, round 1: the Chorus on screen, and the second balance pass

Welcome to **Dread Delve**: a 3D dungeon simulator, virtual tabletop and handheld-style solo game ("the Wanderer") for a **Curse of Strahd: Flood Edition** campaign. It is growing out of D&D into its own game, made **in memory of Chance ("Dutcher", the Dutch Oven)**, who loved Halo and history. The heroes are twelve **Callings** (soldiers of every age pulled into Barovia by the Mists, and Barovians the Seep has touched), each with three **Paths**; the third Path of each is **Seep-touched**: strong, and every use takes a price.

You're picking up two jobs that were briefed to other agents and not yet done. Do them as **two pull requests**, each from its own branch off `claude/dread-delve-v0.2` (not off each other):
1. `dot/chorus`: the Chorus and the rot on screen (a UI module, a browser spec)
2. `dot/balance-2`: the second balance pass on the Callings (data and a report)

## Read first

- `AGENTS.md` (who owns what, and the rules for every agent), `CLAUDE.md`, `DREAD-DELVE-ROADMAP.md` (the "v2.0 (in progress)" section is the recent work).
- `docs/homebrew/callings.md`: what the Callings are, and the hard lines.

## Rules for both

- The repository is **public**: everything you write is your own. **Nothing from the Halo games** (none of its factions, species, characters, ships, vehicles, named weapons, places or catchphrases). History is everyone's. Gothic first. Respectful: this is a memorial.
- **Never commit `dread-delve.html`** (Claude builds and commits it).
- `npm test` and `npm run build` must pass; for UI, the browser suite too (`PW_CHROMIUM=/opt/pw-browsers/chromium npx playwright test tests/e2e/<your spec> --trace off`, or plain `npx playwright test …` where Playwright has its own Chromium). New specs call `preparePage(page)` from `tests/e2e/helpers.js`.
- Touch only the files named below. Claude does the wiring into the game; say in each PR exactly where it should go.

---

## Job 1: the Chorus and the rot on screen (`dot/chorus`)

**What it is.** A hero on a Seep-touched Path pays in **marks of the rot**. Codex wrote what the marks mean (`src/engine/rot.js`, `src/data/rot.js`): five stages (*Untouched*, *Tinged* at 3, *Rooted* at 8, *Near Taken* at 16, *Taken* at 30), each with a line and small rules that cut both ways. From *Rooted* on, **the Chorus** (every voice the Seep has ever taken) whispers to the hero at a rest, a fall or a kill, and sometimes offers something (a few hit points, a reroll) for one more mark. Claude has it in play (`src/game/rot.js`: `rotWatch`, `chorusSpeaks`, `takeChorus`), but on screen it's plain cards. Your job is **how it feels**: the Chorus intimate, generous and wrong; a new stage landing like a diagnosis.

**Files:** new `src/ui/chorus.js`, new `tests/e2e/chorus.spec.js`, and one line in `src/debug.js` (`export * as chorus from './ui/chorus.js';`) so the spec can reach it through `window.DreadDelve`. Nothing else.

**Look and behaviour.** The module adds its own styles once, in a `<style id="chorusStyle">`. Match the regal glass look in `index.html` (its colour tokens on `:root`; the Seep's sickly green). Work on a phone held either way with the handheld on (`body.hh`; the handheld's screen is `--hh-scr-x/y/w/h` on `body`) and on a desktop. **Use timers, not animation frames**, and make things appear at full strength (CSS fade-ins don't run on the test machine's compositor). Honour `prefers-reduced-motion`. `src/ui/deathsave.js` is the pattern to follow: its queue, its handheld placement, its presses.

### `showWhisper({ hero, text, offer, mine }, { onTake, onRefuse } = {})`: the Chorus speaks

- Not a card. The screen's edges darken a little, and the words arrive close and low, as if someone is speaking beside the hero's ear: italic, in a voice that isn't the game's, a line at a time. A few faint, overlapping repeats of a word or two behind it are welcome (many voices, one sentence).
- With an `offer` (`{ kind, text, cost:{ n } }`): the offer's words, then two choices: **Take it** (with the price said plainly: "one more mark") and **Refuse**. A refusal has a line too: the Chorus is not offended; it is patient. Without an offer, it lingers about 4 s and goes.
- `onTake` / `onRefuse` are each called at most once. While an offer is up, any press refuses; Ⓐ, Enter or a tap on *Take it* takes. Also export `whisperOpen()`, `whisperPress(button)`, `closeWhisper()`.
- `mine: false` (another player's hero, on the DM's screen): smaller, at the edge, *"The Chorus, to Ves"*, so the DM sees it happened without the table reading it.

### `showRotStage({ hero, stage, name, text, rules, marks, taken }, { onDone } = {})`: a new stage

- It lands like a diagnosis: the stage's name large, its line under it, the rules small and plain (both the gift and the cost), and the mark count. Say in the PR where a sound cue would sit (Claude adds sounds).
- `taken` (`{ text, outcomes:[{ id, name, text }] }`, only at the last stage) is shown to the DM as a choice of what becomes of the hero, calling `onDone(outcomeId)` with the one chosen. It isn't death, and it shouldn't look like the defeat screen.
- It holds until pressed. Also export `rotStageOpen()` and `rotStagePress(button)`.

### `rotBadge(el, marks)`

A small element for a party card or the token card: a mark that grows from nothing (0) through the five stages, in the Seep's green, with the stage's name as its title. `0` or `null` empties it. It never throws.

### The spec (`tests/e2e/chorus.spec.js`)

- A whisper without an offer comes and goes.
- With an offer, *Take it* calls `onTake` once, and *Refuse* calls `onRefuse` once.
- A press refuses.
- A stage lands and holds until pressed.
- *Taken* offers its outcomes and returns the chosen id.
- The badge grows through the stages and empties on 0.
- On a phone with the handheld on, held either way up, nothing is cut off.
- With reduced motion, everything is there at once.

**In the PR:** where Claude should call `showWhisper` and `showRotStage` from `src/game/rot.js`, and where the badge goes (the `#wdParty` cards in `src/ui/wander.js`, the table handheld's in `src/ui/tablehh.js`, and the token card in `src/ui/hud.js`).

---

## Job 2: the second balance pass (`dot/balance-2`)

**What it is.** Every Calling's and Path's features live in `src/data/callings.js`; each feature carries a `mech` that Claude's engine plays (`src/engine/mech.js`). Codex built a balance check that fights every Calling and Path through that engine: `src/engine/balance.js`, with a report from `node scripts/callings-balance.mjs 5` and `node scripts/callings-balance.mjs 10`. The first tuning pass is in, and its report is in `docs/chatgpt/callings-balance-report.md`. Codex then made the test fairer:
- fights chosen by an XP budget (**judge the *hard* one**);
- a **broken lane** with cover and corners (the Outrider and the Marksman are judged there; everyone else on the open lane);
- **three partners** (a Hoplite, a Corpsman and a Yeoman; read the mean and the spread);
- Seep prices **paid** during the fight.

Its reading is in the description of pull request #124 (`gh api repos/conber22-hub/JackJackDnd/pulls/124 --jq .body`).

**Files:** `src/data/callings.js`, and a new section at the end of `docs/chatgpt/callings-balance-report.md`. Nothing else: don't change the engine or the balance check. If a feature needs a mechanic the engine doesn't have, say so in the PR and Claude will add it.

**What the fair test says:**
- **Fine; leave them:**
  - the Pankratiast (85–99% with its defences modelled);
  - the Outrider at level 10 (92–97%);
  - the Vanguard and the Huscarl;
  - Rotblood and Fused, whose paid prices are what they should cost.
- **Low at level 5, hard fight:**
  - **Outrider (29–32%).** For the Saboteur, Codex suggests giving *Snare Wire* a structured trigger that both the table and the test can resolve.
  - **Marksman (43–49%).** For Long Watch and Seepsight, a feature that works at long range, or against the Seep's creatures.
  - **The Chaplain's Bell-Keeper (41%).** *Passing Toll*: check it against a fight with more undead before raising it.
  - In each case, lift what the Path is *for*, not every number.
- **High at level 5:** the Relicborn (about 98% on every Path) and the Archivist (92.5%). Codex reads this as their shared area spells against a clustered fight, not their Paths. Trim a shared Calling feature only if it's what drives them; if it's the spells (which stay as the SRD has them), say so.

**Targets:** in the level 5 hard fight, every Path between **50% and 92%** on its judged lane. At level 10, no change that pushes a Path that's fine out of the band. Report before and after for every row you touch.

**Keep:** every feature's name, voice and idea; change numbers, uses, recharges and triggers. The shapes of `mech` stay exactly as `src/engine/mech.js` reads them (its tests and the data's tests must pass). If you change a feature's numbers, change its `text` to match.
