# Muse brief, round 19: ☣ the Chorus, and the rot on screen

A hero in Dread Delve who takes the Seep's power on a **Seep-touched Path** pays for it in **marks of the rot**. Codex wrote what the marks mean (`src/engine/rot.js`, `src/data/rot.js`): five stages (*Untouched*, *Tinged* at 3, *Rooted* at 8, *Near Taken* at 16, *Taken* at 30), each with a line and small rules that cut both ways; from *Rooted* on, **the Chorus** (every voice the Seep has ever taken) whispers to the hero at a rest, a fall, a kill, and sometimes offers something (a few hit points, a reroll) for one more mark. Claude has it in play (`src/game/rot.js`), but on screen it's plain cards: a stage arrives as a card, the Chorus's whisper is a card with a *Take it* button. This round is **how it feels on screen**: the Chorus should feel intimate, generous and wrong; a new stage should land like a diagnosis.

The same rules apply:
- Read `AGENTS.md` first. The repository is public: everything you make is your own. Nothing from the Halo games. Respectful: this game is made in memory of Chance ("Dutcher", the Dutch Oven).
- Work on `muse/chorus`, one pull request, against `claude/dread-delve-v0.2`. Start from the current branch.
- Never commit `dread-delve.html`.
- `npm test`, `npm run build` and the browser suite must pass (`preparePage(page)` in new specs).
- Touch only what's named here. Your module puts its own styles in a `<style id="…">` it adds once; match the regal glass look in `index.html` (its colour tokens on `:root`, the Seep's sickly green `--seep` where there is one). Work on a phone held either way (the handheld, `body.hh`; `--hh-scr-*` is its screen) and on a desktop. Timers, not frames; things appear at full strength (no CSS fade-ins: they don't run on this box's compositor); `prefers-reduced-motion`.

## What's there (read; don't change)

- `src/engine/rot.js` and `src/data/rot.js` (Codex): `rotStage(marks)`, `chorusWhisper(marks, …)` → `{ text, offer }`, the offers' words (`CHORUS_OFFERS`), the stages' names, lines and rules (`ROT_STAGES`).
- `src/game/rot.js` (Claude): when a stage changes (`rotWatch`), when the Chorus speaks (`chorusSpeaks`) and what taking an offer does (`takeChorus`). Read it to see what you'll be handed.
- Your own `src/ui/deathsave.js`: its queue, its handheld placement and its presses are the pattern to follow.

## Do

### `src/ui/chorus.js`

`showWhisper({ hero, text, offer, mine }, { onTake, onRefuse } = {})`: **the Chorus speaks**.
- Not a card. The screen's edges darken a little, and the words arrive close and low, as if someone is speaking beside the hero's ear: italic, in a voice that isn't the game's, perhaps a line at a time. Several faint, overlapping repeats of a word or two behind it are welcome (many voices, one sentence).
- With an `offer` (`{ kind, text, cost:{ n } }`): the offer's words, then two choices: **Take it** (and the price, "one more mark", said plainly) and **Refuse**. A refusal has a line too (the Chorus is not offended; it is patient). Without an offer it lingers about 4 s and goes.
- `onTake` / `onRefuse` are called once. Any press goes back (refuses) while an offer is up; Ⓐ / Enter / a tap on *Take it* takes. `whisperOpen()`, `whisperPress(button)`, `closeWhisper()`.
- `mine` false (another player's hero, on the DM's screen): smaller, at the edge, *"The Chorus, to Ves"*, so the DM sees it happened without the table reading it.

### `showRotStage({ hero, stage, name, text, rules, marks, taken }, { onDone } = {})`: **a new stage**

- Lands like a diagnosis: the stage's name large, its line under it, the rules small and plain (both the gift and the cost), the mark count. A quiet sound cue is Claude's (say in the PR where one would sit).
- `taken` (`{ text, outcomes:[{ id, name, text }] }`, only at the last stage): shown to the DM as a choice of what becomes of the hero; `onDone(outcomeId)` with the one chosen. It isn't death; it shouldn't look like the defeat screen.
- Holds until pressed. `rotStageOpen()`, `rotStagePress(button)`.

### `rotBadge(el, marks)`

A small element for a party card or the token card: a mark that grows from nothing (0) through the five stages, in the Seep's green, with the stage's name as its title. `0` or `null` empties it. Never throws.

### A spec

`tests/e2e/chorus.spec.js`: a whisper without an offer comes and goes; with an offer, *Take it* calls `onTake` once and *Refuse* calls `onRefuse` once; a press refuses; a stage lands and holds until pressed; *Taken* offers its outcomes and returns the chosen id; the badge grows through the stages and empties on 0; on a phone with the handheld on (both ways up) nothing is cut off; reduced motion: everything is there at once.

## Hook for Claude (not in this PR)

Say in the PR exactly where Claude should call `showWhisper` and `showRotStage` from `src/game/rot.js`, and where the badge goes (`#wdParty` cards in `src/ui/wander.js`, the table handheld's in `src/ui/tablehh.js`, the token card in `src/ui/hud.js`).
