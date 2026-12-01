/* ☣ THE CHORUS, AND THE ROT ON SCREEN: how the Seep feels on screen. A hero who takes the Seep's power on
   a Seep-touched Path pays for it in marks of the rot (Codex's engine/rot.js, data/rot.js); from Rooted on,
   the Chorus — every voice the Seep has ever taken — whispers to the hero at a rest, a fall, a kill, and
   sometimes offers something for one more mark. Claude has it in play (game/rot.js) but on screen it was
   plain cards. This module is the screens: the whisper, close and low, in a voice that isn't the game's;
   a new stage landing like a diagnosis; and a small rot mark for a party card or a token card. It takes
   plain data (the shapes are Codex's engine/rot.js and Claude's game/rot.js); Claude wires it in from
   rotWatch() and chorusSpeaks(), and waits for onDone before the turn moves on. Timers, not
   requestAnimationFrame: on a slow device a frame can take seconds, so an animation driven by frames would
   never finish (rounds 13–14). Things appear at full strength at once: a CSS transition fade-in never
   advances on this box's slow compositor (round 14). The whisper sits at z-index 50 — above the game, the
   HUD (40) and the captions' stack (41, low on the screen), beside the death save's moment (50) — and the
   stage at 51, below the victory and defeat screens (60). */
import { esc } from '../util/core.js';
import { rotStage } from '../engine/rot.js';

const LINE_MS = 350;        // one step of the whisper's line-at-a-time arrival
const WHISPER_MS = 4000;    // without an offer the whisper lingers about 4 s and goes
const REFUSE_MS = 1500;     // the patient line after a refusal, before it goes
const STAGES = ['Untouched', 'Tinged', 'Rooted', 'Near Taken', 'Taken'];

// The Chorus is not offended; it is patient. A refusal gets one of these, picked by a hash so the same
// whisper always answers the same way. All original, in the Chorus's voice.
const REFUSALS = [
  'We will wait. We are good at waiting.',
  'Keep it, then. We will keep the offer warm.',
  'No harm done. We will be here when the night is longer.',
  'As you like. The door stays open.',
];
const hashOf = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
const clampStage = n => { const v = Math.trunc(Number(n)); return Number.isFinite(v) ? Math.min(4, Math.max(0, v)) : 0; };
const clampMarks = n => { const v = Math.trunc(Number(n)); return Number.isFinite(v) ? Math.max(0, v) : 0; };
const heroName = h => typeof h === 'string' ? (h.trim() || 'Hero') : (h?.name?.trim() || 'Hero');

let wEl = null, wDim = null, wCur = null, wTimers = [];
let sEl = null, sCur = null, sTimers = [];

function ensureStyle(){
  if (document.getElementById('chorusStyle')) return;
  const s = document.createElement('style'); s.id = 'chorusStyle';
  s.textContent = `#chorusDim{position:fixed;z-index:49;pointer-events:none;
  background:radial-gradient(ellipse at 50% 55%, transparent 52%, rgba(3,6,3,.6) 100%)}
#chorusWhisper{position:fixed;z-index:50;left:50%;bottom:18vh;transform:translateX(-50%);
  width:min(520px,92vw);text-align:center;box-sizing:border-box;cursor:pointer}
#chorusWhisper *{box-sizing:border-box}
.ch-echoes{position:absolute;inset:0;pointer-events:none}
.ch-echo{position:absolute;font-family:var(--serif);font-style:italic;color:var(--seep);opacity:.13;
  white-space:nowrap;pointer-events:none}
.ch-words{position:relative;font-family:var(--serif);font-style:italic;font-size:17px;line-height:1.6;color:#d8e6c0}
.ch-words .ch-line{display:block;margin-top:2px}
.ch-offer{margin-top:10px;font-family:var(--serif);font-style:italic;font-size:15px;line-height:1.5;color:#cfe0ae}
.ch-choices{margin-top:12px;display:flex;gap:10px;justify-content:center}
.ch-choices button{pointer-events:auto;font-family:var(--ui);font-size:14px;padding:7px 16px;border-radius:8px;
  border:1px solid var(--seep);background:rgba(165,204,69,.12);color:var(--ink);cursor:pointer}
.ch-choices button.ch-refuse{border-color:var(--line);background:rgba(23,18,26,.8);color:var(--dim)}
.ch-price{margin-top:6px;font-size:11.5px;color:var(--faint);letter-spacing:.04em}
.ch-refusal{font-family:var(--serif);font-style:italic;font-size:15px;line-height:1.5;color:#b9cba0}
.ch-hint{margin-top:10px;font-size:10.5px;color:var(--faint);letter-spacing:.04em}
/* another player's hero, on the DM's screen: smaller, at the edge — the DM sees it happened without the
   table reading it. No dim, no words, no choices. */
#chorusWhisper.ch-other{left:auto;right:14px;bottom:14px;transform:none;width:min(260px,80vw);text-align:right;cursor:pointer}
#chorusWhisper.ch-other .ch-words{font-size:13px;color:var(--dim)}
/* the stage, landing like a diagnosis: the name large, its line under it, the rules small and plain, the
   mark count. It isn't death, so it doesn't look like the defeat screen — Seep green, not blood or mist. */
#chorusStage{position:fixed;z-index:51;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(420px,92vw);max-height:88vh;overflow-y:auto;
  background:linear-gradient(180deg,rgba(20,26,14,.97),rgba(11,10,13,.98));color:var(--ink);
  border:1px solid var(--seep);border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.7);
  font-family:var(--ui);padding:18px 20px 14px;text-align:center;box-sizing:border-box;cursor:pointer}
#chorusStage *{box-sizing:border-box}
.ch-bloom{font-size:22px;line-height:1;color:var(--seep)}
.ch-kicker{font-size:11px;color:var(--faint);letter-spacing:.08em;text-transform:uppercase;margin-top:8px}
.ch-stage{font-family:var(--regal);font-size:30px;line-height:1.15;color:var(--seep);margin-top:2px}
.ch-stage-line{font-family:var(--serif);font-style:italic;font-size:15px;line-height:1.5;color:var(--dim);margin-top:8px}
.ch-pips{margin-top:10px;display:flex;gap:6px;justify-content:center;font-size:13px;line-height:1}
.ch-pips .ch-pip{color:rgba(239,225,200,.22)}
.ch-pips .ch-pip.on{color:var(--seep)}
.ch-marks{font-size:11.5px;color:var(--faint);letter-spacing:.05em;margin-top:6px}
.ch-rules{margin:12px 0 0;padding:0;list-style:none;text-align:left}
.ch-rules li{font-size:13px;line-height:1.5;color:var(--dim);padding:5px 0 5px 20px;position:relative;border-top:1px solid rgba(239,225,200,.08)}
.ch-rules li .ch-gift{position:absolute;left:2px;color:var(--seep)}
.ch-rules li .ch-cost{position:absolute;left:2px;color:#d98a8a}
.ch-taken{margin-top:14px;text-align:left}
.ch-taken .ch-taken-text{font-family:var(--serif);font-style:italic;font-size:14px;line-height:1.5;color:var(--dim)}
.ch-outcomes{margin:10px 0 0;padding:0;list-style:none}
.ch-outcomes li{margin-top:8px}
.ch-outcomes button{display:block;width:100%;text-align:left;font-family:var(--ui);font-size:13px;line-height:1.45;
  padding:9px 12px;border-radius:8px;border:1px solid var(--line);background:rgba(23,18,26,.8);color:var(--ink);cursor:pointer}
.ch-outcomes button.ch-hl{border-color:var(--seep);background:rgba(165,204,69,.12)}
.ch-outcomes button b{display:block;font-family:var(--regal);font-size:15px;color:var(--seep);font-weight:400}
#chorusStage.ch-s4{border-color:#c9e37a;box-shadow:0 18px 50px rgba(0,0,0,.7),0 0 24px rgba(165,204,69,.25)}
/* the rot badge: a small element on a party card or a token card (~20px tall), a mark that grows from
   nothing (0) through the five stages, in the Seep's green, with the stage's name as its title */
.ch-badge{display:inline-flex;gap:1px;align-items:center;height:20px;line-height:1;vertical-align:middle}
.ch-badge .ch-mark{color:var(--seep)}
body.hh-lcd #chorusStage{border-radius:2px;box-shadow:none}
body.hh-lcd .ch-choices button,body.hh-lcd .ch-outcomes button{border-radius:2px}`;
  document.head.appendChild(s);
}

// Where a screen sits: centred in the handheld's screen, a card — not the whole screen — or in the middle
// of the desktop. The whisper is close and low: low in the screen on the handheld, low on the desktop.
function placeWhisper(){
  if (!wEl || !wCur) return;
  const cs = getComputedStyle(document.body);
  const on = document.body.classList.contains('hh');
  const x = parseFloat(cs.getPropertyValue('--hh-scr-x')), y = parseFloat(cs.getPropertyValue('--hh-scr-y')),
    w = parseFloat(cs.getPropertyValue('--hh-scr-w')), h = parseFloat(cs.getPropertyValue('--hh-scr-h'));
  const other = !wCur.mine;
  if (on && Number.isFinite(x) && Number.isFinite(w) && Number.isFinite(h) && w > 40 && h > 40){
    const bottom = innerHeight - (y + h) + 10;
    if (other) Object.assign(wEl.style, { left:'auto', right:`${innerWidth - (x + w) + 8}px`, bottom:`${bottom - 2}px`, width:`${Math.min(240, w - 16)}px`, transform:'none' });
    else Object.assign(wEl.style, { left:`${x + w / 2}px`, bottom:`${bottom}px`, width:`${Math.min(480, w - 16)}px`, transform:'translateX(-50%)' });
    if (wDim) Object.assign(wDim.style, { left:`${x}px`, top:`${y}px`, width:`${w}px`, height:`${h}px` });
  } else if (other){
    Object.assign(wEl.style, { left:'auto', right:'14px', bottom:'14px', width:'min(260px, 80vw)', transform:'none' });
    if (wDim) wDim.remove(), wDim = null;
  } else {
    Object.assign(wEl.style, { left:'50%', bottom:'18vh', width:'min(520px, 92vw)', transform:'translateX(-50%)' });
    if (wDim) Object.assign(wDim.style, { left:'0', top:'0', width:'100vw', height:'100vh' });
  }
}
function placeStage(){
  if (!sEl) return;
  const cs = getComputedStyle(document.body);
  const on = document.body.classList.contains('hh');
  const x = parseFloat(cs.getPropertyValue('--hh-scr-x')), y = parseFloat(cs.getPropertyValue('--hh-scr-y')),
    w = parseFloat(cs.getPropertyValue('--hh-scr-w')), h = parseFloat(cs.getPropertyValue('--hh-scr-h'));
  if (on && Number.isFinite(x) && Number.isFinite(w) && Number.isFinite(h) && w > 40 && h > 40){
    const pw = Math.min(400, w - 12);
    Object.assign(sEl.style, { left:`${x + w / 2}px`, top:`${y + h / 2}px`, width:`${pw}px`,
      maxHeight:`${Math.max(120, h - 16)}px`, transform:'translate(-50%,-50%)' });
  } else {
    Object.assign(sEl.style, { left:'50%', top:'50%', width:'min(420px, 92vw)', maxHeight:'88vh', transform:'translate(-50%,-50%)' });
  }
}

const clearW = () => { for (const t of wTimers) clearTimeout(t); wTimers = []; };
const clearS = () => { for (const t of sTimers) clearTimeout(t); sTimers = []; };
// The whisper's text, split into sentences so it can arrive a line at a time.
const splitLines = text => String(text || '').split(/(?<=[.!?])\s+/).map(l => l.trim()).filter(Boolean);
const echoWords = text => {
  const words = String(text || '').replace(/[.!?,;:'"]/g, '').split(/\s+/).filter(w => w.length > 2);
  if (!words.length) return [];
  const a = words[Math.floor(words.length / 2)] || words[0];
  const b = words[words.length - 1];
  return a === b ? [a] : [a, b];
};

function renderWhisper(){
  if (!wEl || !wCur) return;
  if (!wCur.mine){
    // another player's hero: only the attribution — the DM sees it happened without the table reading it
    wEl.querySelector('.ch-words').innerHTML = `<span class="ch-line">The Chorus, to ${esc(wCur.hero)}</span>`;
    return;
  }
  const shown = wCur.lines.slice(0, wCur.shown);
  const echoes = echoWords(wCur.text);
  // the faint repeats live in their own wrapper, behind the words — never inside .ch-words, where they
  // would pollute its text (and a screen reader's reading of the whisper)
  wEl.querySelector('.ch-echoes').innerHTML =
    echoes.map((w, i) => `<span class="ch-echo" style="left:${8 + i * 34}%;top:${2 + i * 14}px;transform:rotate(${i % 2 ? 4 : -5}deg)">${esc(w)}</span>`).join('');
  wEl.querySelector('.ch-words').innerHTML =
    shown.map(l => `<span class="ch-line">${esc(l)}</span>`).join('');
  const done = wCur.shown >= wCur.lines.length;
  const offerEl = wEl.querySelector('.ch-offer');
  if (wCur.offer && done){
    offerEl.innerHTML = `<span class="ch-line">${esc(wCur.offer.text)}</span>`;
    wEl.querySelector('.ch-choices').style.display = 'flex';
    wEl.querySelector('.ch-price').style.display = 'block';
  } else if (wCur.offer){
    offerEl.innerHTML = ''; wEl.querySelector('.ch-choices').style.display = 'none';
    wEl.querySelector('.ch-price').style.display = 'none';
  }
}

function whisperKey(e){
  if (!wCur) return;
  if (e.key === 'Escape'){ e.preventDefault(); whisperPress('b'); }
  else if (e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); whisperPress('a'); }
}
function whisperClick(e){
  if (!wCur) return;
  if (e.target.closest('[data-ch="take"]')){ takeWhisper(); return; }
  if (e.target.closest('[data-ch="refuse"]')){ refuseWhisper(); return; }
  // a tap on the whisper itself goes back, as any press does
  if (wCur.offer) refuseWhisper(); else closeWhisper();
}

function takeWhisper(){
  if (!wCur) return;
  const cb = wCur.onTake; closeWhisper(); cb?.();
}
function refuseWhisper(){
  if (!wCur || wCur.refused) return;
  wCur.refused = true;
  const cb = wCur.onRefuse; cb?.();
  // the Chorus is not offended; it is patient — one line, then it goes
  const line = REFUSALS[hashOf(`${wCur.hero}|${wCur.text}`) % REFUSALS.length];
  if (wEl){
    wEl.querySelector('.ch-words').innerHTML = `<span class="ch-refusal">${esc(line)}</span>`;
    const offerEl = wEl.querySelector('.ch-offer'); if (offerEl) offerEl.innerHTML = '';
    const ch = wEl.querySelector('.ch-choices'); if (ch) ch.style.display = 'none';
    const pr = wEl.querySelector('.ch-price'); if (pr) pr.style.display = 'none';
    const hint = wEl.querySelector('.ch-hint'); if (hint) hint.remove();
  }
  clearW();
  wTimers.push(setTimeout(closeWhisper, REFUSE_MS));
}

function openWhisper(item){
  const { args, opts } = item;
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lines = splitLines(args.text);
  wCur = { ...args, onTake:typeof opts?.onTake === 'function' ? opts.onTake : null,
    onRefuse:typeof opts?.onRefuse === 'function' ? opts.onRefuse : null,
    lines, shown:reduced ? lines.length : 0, refused:false, reduced };
  ensureStyle();
  wEl = document.createElement('div');
  wEl.id = 'chorusWhisper'; wEl.setAttribute('role', 'dialog'); wEl.setAttribute('aria-label', 'The Chorus whispers');
  if (!wCur.mine) wEl.classList.add('ch-other');
  wEl.innerHTML = `<div class="ch-echoes"></div><div class="ch-words"></div>` +
    (wCur.mine && wCur.offer
      ? `<div class="ch-offer"></div>
         <div class="ch-choices" style="display:none">
           <button type="button" data-ch="take">Take it</button>
           <button type="button" data-ch="refuse">Refuse</button>
         </div>
         <div class="ch-price" style="display:none">The price is one more mark.</div>`
      : '') +
    (wCur.mine ? `<div class="ch-hint">${wCur.offer ? 'Ⓐ takes · any other press refuses' : 'it lingers a moment, then goes'}</div>` : '');
  wEl.addEventListener('click', whisperClick);
  if (wCur.mine){
    wDim = document.createElement('div'); wDim.id = 'chorusDim';
    document.body.appendChild(wDim);
  }
  document.body.appendChild(wEl);
  placeWhisper();
  addEventListener('resize', placeWhisper); addEventListener('keydown', whisperKey);
  renderWhisper();
  if (wCur.mine && !reduced){
    // a line at a time, on timer steps — never a transition, and the shown count is kept in state so a
    // later render shows where it has reached, not the start
    const step = () => { if (!wCur) return;
      if (wCur.shown < wCur.lines.length){ wCur.shown++; renderWhisper(); wTimers.push(setTimeout(step, LINE_MS)); } };
    wTimers.push(setTimeout(step, LINE_MS));
  }
  else if (wCur.mine){ wCur.shown = wCur.lines.length; renderWhisper(); }
  if (!wCur.offer) wTimers.push(setTimeout(closeWhisper, WHISPER_MS));
}

export function showWhisper({ hero, text, offer, mine } = {}, { onTake, onRefuse } = {}){
  const clean = {
    hero:heroName(hero),
    text:String(text || '').trim(),
    offer:offer && typeof offer === 'object' ? {
      kind:String(offer.kind || ''),
      text:String(offer.text || '').trim(),
      cost:{ n:Math.max(1, Math.trunc(Number(offer.cost?.n) || 1)) },
    } : null,
    mine:mine !== false,   // the hero's own whisper unless told otherwise
  };
  if (!clean.text) return null;
  if (wCur) closeWhisper();   // a new whisper replaces one still up; the old offer simply passes
  openWhisper({ args:clean, opts:{ onTake, onRefuse } });
  return wEl;
}
export function closeWhisper(){
  if (!wCur) return;
  clearW(); wCur = null;
  if (wEl){ wEl.remove(); wEl = null; }
  if (wDim){ wDim.remove(); wDim = null; }
  removeEventListener('resize', placeWhisper); removeEventListener('keydown', whisperKey);
}
export const whisperOpen = () => !!wCur;
// Any press goes back (refuses) while an offer is up; Ⓐ / Enter / a tap on Take it takes. Without an
// offer a press just sends the whisper on its way early. Arrows do nothing: the whisper has nowhere to move.
export function whisperPress(name){
  if (!wCur) return false;
  switch (name){
    case 'a': case 'Enter': case 'enter': case ' ': case 'space':
      if (wCur.offer && wCur.mine) takeWhisper(); else closeWhisper();
      return true;
    case 'b': case 'back': case 'start': case 'Escape': case 'escape': case 'esc':
      if (wCur.offer && wCur.mine) refuseWhisper(); else closeWhisper();
      return true;
    default: return false;
  }
}

/* ---------- a new stage, landing like a diagnosis ---------- */
function renderStage(){
  if (!sEl || !sCur) return;
  const hl = sEl.querySelectorAll('.ch-outcomes button');
  hl.forEach((b, i) => b.classList.toggle('ch-hl', i === sCur.hl));
}
function stageKey(e){
  if (!sCur) return;
  if (e.key === 'Escape'){ e.preventDefault(); rotStagePress('b'); }
  else if (e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); rotStagePress('a'); }
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); rotStagePress(e.key === 'ArrowDown' ? 'down' : 'up'); }
}
function stageClick(e){
  if (!sCur) return;
  const btn = e.target.closest('[data-outcome]');
  if (btn){ chooseOutcome(btn.dataset.outcome); return; }
  if (!sCur.taken) closeRotStage(null);
}
function chooseOutcome(id){
  if (!sCur || !sCur.taken) return;
  const ok = sCur.taken.outcomes.some(o => o.id === id);
  if (!ok) return;
  closeRotStage(id);
}
function openStage(item){
  const { args, opts } = item;
  sCur = { ...args, onDone:typeof opts?.onDone === 'function' ? opts.onDone : null,
    hl:0, taken:args.taken && Array.isArray(args.taken.outcomes) && args.taken.outcomes.length ? args.taken : null };
  ensureStyle();
  sEl = document.createElement('div');
  sEl.id = 'chorusStage'; sEl.setAttribute('role', 'dialog'); sEl.setAttribute('aria-label', 'The rot deepens');
  if (sCur.stage === 4) sEl.classList.add('ch-s4');
  const pips = [0, 1, 2, 3, 4].map(i => `<span class="ch-pip${i <= sCur.stage ? ' on' : ''}">●</span>`).join('');
  const rules = (sCur.rules || []).map(r => {
    if (typeof r === 'string') return `<li>${esc(r)}</li>`;
    const kind = r?.kind === 'advantage' ? 'gift' : (r?.kind === 'disadvantage' || r?.kind === 'condition') ? 'cost' : null;
    return `<li>${kind ? `<span class="ch-${kind}">${kind === 'gift' ? '✦' : '✕'}</span>` : ''}${esc(r?.text || '')}</li>`;
  }).join('');
  sEl.innerHTML = `<div class="ch-bloom" aria-hidden="true">❋</div>
    <div class="ch-kicker">${esc(sCur.hero)} · the rot</div>
    <div class="ch-stage">${esc(sCur.name)}</div>
    <div class="ch-stage-line">${esc(sCur.text)}</div>
    <div class="ch-pips">${pips}</div>
    <div class="ch-marks">${sCur.marks} mark${sCur.marks === 1 ? '' : 's'}</div>
    ${rules ? `<ul class="ch-rules">${rules}</ul>` : ''}
    ${sCur.taken ? `<div class="ch-taken"><div class="ch-taken-text">${esc(sCur.taken.text)}</div>
      <ul class="ch-outcomes">${sCur.taken.outcomes.map(o =>
        `<li><button type="button" data-outcome="${esc(o.id)}"><b>${esc(o.name)}</b>${esc(o.text)}</button></li>`).join('')}</ul></div>` : ''}
    <div class="ch-hint">${sCur.taken ? 'choose what becomes of them' : 'Ⓐ dismiss'}</div>`;
  sEl.addEventListener('click', stageClick);
  document.body.appendChild(sEl);
  placeStage();
  addEventListener('resize', placeStage); addEventListener('keydown', stageKey);
  renderStage();
}

export function showRotStage({ hero, stage, name, text, rules, marks, taken } = {}, { onDone } = {}){
  const clean = {
    hero:heroName(hero),
    stage:clampStage(stage),
    name:String(name || STAGES[clampStage(stage)] || 'Tinged').trim(),
    text:String(text || '').trim(),
    rules:Array.isArray(rules) ? rules : [],
    marks:clampMarks(marks),
    taken:taken && typeof taken === 'object' ? {
      text:String(taken.text || '').trim(),
      outcomes:(Array.isArray(taken.outcomes) ? taken.outcomes : []).map(o => ({
        id:String(o?.id || ''), name:String(o?.name || '').trim(), text:String(o?.text || '').trim(),
      })).filter(o => o.id),
    } : null,
  };
  if (!clean.text && !clean.taken) return null;
  if (sCur) closeRotStage(null);   // a new stage replaces one still up
  openStage({ args:clean, opts:{ onDone } });
  return sEl;
}
export function closeRotStage(outcomeId){
  if (!sCur) return;
  const cb = sCur.onDone; clearS(); sCur = null;
  if (sEl){ sEl.remove(); sEl = null; }
  removeEventListener('resize', placeStage); removeEventListener('keydown', stageKey);
  cb?.(outcomeId === undefined ? null : outcomeId);
}
export const rotStageOpen = () => !!sCur;
// A plain stage holds until any press dismisses it. Taken is a choice the DM must make: the arrows move
// the highlight, Ⓐ / Enter / a tap chooses it, and Ⓑ does nothing — the choice can't be put off.
export function rotStagePress(name){
  if (!sCur) return false;
  if (sCur.taken){
    switch (name){
      case 'a': case 'Enter': case 'enter': case ' ': case 'space': {
        const o = sCur.taken.outcomes[sCur.hl]; if (o) chooseOutcome(o.id); return true; }
      case 'down': case 'right': sCur.hl = Math.min(sCur.taken.outcomes.length - 1, sCur.hl + 1); renderStage(); return true;
      case 'up': case 'left': sCur.hl = Math.max(0, sCur.hl - 1); renderStage(); return true;
      case 'b': case 'back': case 'start': case 'Escape': case 'escape': case 'esc': return true;   // the choice can't be put off
      default: return false;
    }
  }
  switch (name){
    case 'a': case 'b': case 'back': case 'start': case ' ': case 'space':
    case 'Enter': case 'enter': case 'Escape': case 'escape': case 'esc':
      closeRotStage(null); return true;
    default: return false;
  }
}

/* ---------- the rot badge: a small mark for a party card or a token card ---------- */
// A mark that grows from nothing (0) through the five stages, in the Seep's green, with the stage's name as
// its title. `marks` is the mark count (a number); 0 or null empties it. Never throws.
export function rotBadge(elm, marks){
  try {
    if (!elm || typeof elm !== 'object' || typeof elm.classList === 'undefined') return;
    ensureStyle();
    elm.classList.add('ch-badge');
    let n = null, stage = 0;
    if (typeof marks === 'number' || typeof marks === 'string'){ n = clampMarks(marks); stage = rotStage(n).stage; }
    else if (marks && typeof marks === 'object'){
      if (Number.isFinite(marks.stage)){ stage = clampStage(marks.stage); n = null; }
      else { n = clampMarks(marks.marks ?? marks.n ?? 0); stage = rotStage(n).stage; }
    }
    if (!marks || stage === 0){
      elm.replaceChildren(); elm.className = 'ch-badge';
      elm.removeAttribute('title'); return;
    }
    const name = STAGES[stage] || 'Tinged';
    elm.className = `ch-badge ch-s${stage}`;
    elm.innerHTML = `<span class="ch-mark" style="font-size:${10 + stage * 2}px;opacity:${0.55 + stage * 0.15}">❋</span>` +
      (stage >= 3 ? `<span class="ch-mark" style="font-size:${8 + stage}px;opacity:.5">❋</span>` : '');
    elm.title = n === null ? name : `${name} · ${n} mark${n === 1 ? '' : 's'}`;
  } catch {}
}
