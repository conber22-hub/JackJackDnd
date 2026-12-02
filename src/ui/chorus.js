/* The rot's two moments share a queue: accepting a whisper can cross a stage
   threshold in its callback. No adjudication or network decisions live here. */
import { ROT_STAGES } from '../data/rot.js';

const queue = [];
let current = null, finishing = false;
const confirm = button => ['a', 'enter', 'ⓐ'].includes(String(button).toLowerCase());
const heroName = hero => (typeof hero === 'string' ? hero : hero?.name) || 'the hero';
const markCount = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
const marksLabel = n => `${n} mark${n === 1 ? '' : 's'}`;
const style = `
#chorusMoment {
  position:fixed; z-index:51; inset:0; display:grid; justify-items:center; align-items:center;
  isolation:isolate; grid-template-rows:minmax(0,1fr); padding:clamp(6px,2vmin,20px); overflow:hidden;
  color:var(--ink,#f4ecdf); pointer-events:none;
}
body.hh #chorusMoment {
  inset:auto; left:var(--hh-scr-x,0px); top:var(--hh-scr-y,0px);
  width:var(--hh-scr-w,100vw); height:var(--hh-scr-h,100dvh); padding:6px;
}
#chorusMoment.ch-whisper {align-items:end; padding-bottom:clamp(24px,9vh,96px);
  background:radial-gradient(ellipse at 50% 42%,transparent 27%,#090e08ce 100%);}
body.hh #chorusMoment.ch-whisper {padding-bottom:8px;}
#chorusMoment.ch-private {justify-items:end; align-items:start; background:none; padding:8px;}
#chorusMoment.ch-stage {background:radial-gradient(ellipse at top,#3343158a,#09090bea 75%);}
#chorusMoment.ch-modal {pointer-events:auto;}
#chorusMoment .ch-copy {
  min-width:0; max-width:100%; max-height:100%; width:min(32rem,100%); overflow:auto;
  overscroll-behavior:contain; overflow-wrap:anywhere; touch-action:pan-y; text-align:center;
}
#chorusMoment .ch-copy:focus:not(:focus-visible) {outline:0;}
#chorusMoment.ch-whisper .ch-copy {padding:8px 12px;
  background:radial-gradient(ellipse at 50% 66%,#0b1008ec 15%,transparent 75%);}
#chorusMoment.ch-private .ch-copy {width:auto; max-width:100%; padding:4px 10px; border-radius:var(--r-sm,11px);
  background:var(--glass-strong,#141119); color:var(--seep,#a5cc45); font:italic .85rem var(--serif,Georgia,serif);}
#chorusMoment .ch-kicker {font:600 .64rem var(--ui,sans-serif); letter-spacing:.18em;
  text-transform:uppercase; color:var(--seep,#a5cc45);}
#chorusMoment .ch-line {position:relative; margin:.26em 0; color:#edf2d7;
  font:italic 500 clamp(1.15rem,3.4vmin,1.65rem)/1.14 Georgia,serif;
  text-shadow:0 1px 3px #070905,0 2px 12px #080b04;}
#chorusMoment .ch-echo {position:absolute; right:3%; top:-.58em; opacity:.24;
  color:var(--seep,#a5cc45); font-size:.7em; pointer-events:none;}
#chorusMoment .ch-offer {margin:.5em auto; max-width:29rem; color:#e0e6ca;
  font:italic .9rem/1.25 Georgia,serif; text-shadow:0 1px 5px #050703;}
#chorusMoment .ch-actions {display:flex; flex-wrap:wrap; justify-content:center; gap:6px; margin-top:8px;}
#chorusMoment button {
  min-height:36px; max-width:100%; border:1px solid var(--line-2,#756e62);
  border-radius:var(--r-sm,11px); background:#1c2115; color:var(--ink,#f4ecdf);
  padding:5px 12px; font:600 .78rem/1.2 var(--ui,sans-serif); white-space:normal; cursor:pointer; touch-action:manipulation;
}
#chorusMoment button:hover,#chorusMoment button:focus-visible {border-color:var(--seep,#a5cc45);}
#chorusMoment .ch-take {border-color:#7b964c; background:#273419;}
#chorusMoment .ch-price {display:block; margin-top:2px; color:#d5e69b; font-size:.68rem; font-weight:500;}
#chorusMoment.ch-stage .ch-copy {
  padding:clamp(8px,2.2vmin,22px); border:1px solid #83975190; border-top-color:#bacc8b;
  border-radius:var(--r-lg,20px); background:var(--glass-strong,#151219);
  box-shadow:var(--spec,inset 0 1px 0 #ffffff20),var(--lift,0 8px 25px #0008);
}
#chorusMoment .ch-stage-name {margin:0; font:700 clamp(1.7rem,5vmin,3.45rem)/1 var(--regal,Georgia,serif);
  color:#e2ecc6;}
#chorusMoment .ch-rules {display:grid; gap:3px; margin:.5em auto; padding:0; list-style:none;
  font:.78rem/1.25 var(--ui,sans-serif); color:var(--ink,#f4ecdf);}
#chorusMoment .ch-count,#chorusMoment .ch-taken-text {margin:.35em 0; font:.8rem/1.25 var(--ui,sans-serif);}
#chorusMoment .ch-count {color:#c5d49c;}
#chorusMoment .ch-outcomes {display:grid; gap:4px;}
#chorusMoment .ch-outcome {display:grid; gap:2px; width:100%; text-align:left;}
#chorusMoment .ch-outcome:focus {outline:2px solid var(--seep,#a5cc45); outline-offset:-2px;}
#chorusMoment .ch-outcome span {font-weight:400; color:var(--ink,#f4ecdf);}
body.hh #chorusMoment .ch-line {font-size:1.07rem;}
body.hh #chorusMoment .ch-stage-name {font-size:1.65rem;}
body.hh #chorusMoment .ch-rules {font-size:.72rem;}
body.hh #chorusMoment button {min-height:32px;}
.rot-badge .rot-growth {display:inline-flex; align-items:center; gap:.12em; color:var(--seep,#a5cc45);
  font:600 .72rem/1 var(--ui,sans-serif); vertical-align:middle; white-space:nowrap;}
.rot-badge .rot-growth::before {content:'☣'; font-size:1em;}
.rot-badge .rot-nodes {letter-spacing:.09em; color:#d3e78e;}
`;

function ensureStyle(){
  if (document.getElementById('chorusStyle')) return;
  const sheet = document.createElement('style');
  sheet.id = 'chorusStyle'; sheet.textContent = style; document.head.append(sheet);
}

function element(parent, tag, className, text){
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  parent.append(node);
  return node;
}

function button(parent, cls, label, action){
  const owner = current;
  const el = element(parent, 'button', cls, label);
  el.type = 'button';
  el.addEventListener('click', event => { event.stopPropagation(); if (current === owner) action(); });
  return el;
}

function after(item, ms, action){
  item.timers.push(setTimeout(() => { if (current === item) action(); }, ms));
}

function finish(){
  const item = current;
  if (!item) return;
  for (const timer of item.timers) clearTimeout(timer);
  if (item.root.contains(document.activeElement) && item.previous?.isConnected)
    item.previous.focus({ preventScroll:true });
  item.root.remove();
  window.removeEventListener('keydown', onKey, true);
  current = null;
  if (!finishing) nextMoment();
}

function complete(cb, ...args){
  // A callback may enqueue a new stage. Let earlier queued moments keep their order.
  finishing = true;
  try { finish(); cb?.(...args); }
  finally { finishing = false; nextMoment(); }
}

function resolveWhisper(take){
  const item = current;
  if (item?.kind !== 'whisper' || item.passive || !item.args.offer || item.resolved || (take && !item.offerReady)) return;
  item.resolved = true;
  if (take){ complete(item.opts.onTake); return; }
  for (const timer of item.timers) clearTimeout(timer);
  item.timers.length = 0;
  item.copy.replaceChildren();
  const line = element(item.copy, 'p', 'ch-line', 'Of course. We can wait.');
  line.setAttribute('role', 'status');
  item.copy.focus({ preventScroll:true });
  after(item, 1400, finish);
  item.opts.onRefuse?.();
}

function revealWhisper(item){
  const { hero, text, offer } = item.args;
  if (item.args.mine === false){
    item.copy.textContent = `The Chorus, to ${heroName(hero)}`;
    after(item, 4000, finish);
    return;
  }
  // Separate sentences and explicit breaks, but keep each revealed line at full opacity.
  const lines = String(text ?? '').trim().split(/\n+|(?<=[.!?])\s+/).filter(Boolean);
  const words = element(item.copy, 'div', 'ch-words');
  if (item.passive) words.setAttribute('role', 'status');
  else words.setAttribute('aria-live', 'polite');
  const showLine = (line, i) => {
    const p = element(words, 'p', 'ch-line', line);
    if (i === 0 && !item.reduced){
      const echo = element(p, 'span', 'ch-echo', line.split(/\s+/).slice(0, 2).join(' '));
      echo.setAttribute('aria-hidden', 'true');
    }
  };
  lines.forEach((line, i) => {
    if (!i || item.reduced) showLine(line, i);
    else after(item, i * 300, () => showLine(line, i));
  });
  if (!offer){
    after(item, 4000 + (item.reduced ? 0 : Math.max(0, lines.length - 1) * 300), finish);
    return;
  }
  const showOffer = () => {
    element(words, 'p', 'ch-offer', offer.text);
    const actions = element(item.copy, 'div', 'ch-actions');
    const price = markCount(offer.cost?.n) || 1;
    const take = button(actions, 'ch-take', 'Take it', () => resolveWhisper(true));
    element(take, 'span', 'ch-price', price === 1 ? 'one more mark' : `${price} more marks`);
    button(actions, 'ch-refuse', 'Refuse', () => resolveWhisper(false));
    item.offerReady = true;
  };
  const delay = item.reduced ? 0 : 300 * lines.length;
  if (delay) after(item, delay, showOffer);
  else showOffer();
}

function revealStage(item){
  const { hero, stage, name, text, rules, marks, taken } = item.args;
  const info = ROT_STAGES.find(row => row.stage === stage);
  element(item.copy, 'div', 'ch-kicker', `The rot · ${heroName(hero)}`);
  element(item.copy, 'h2', 'ch-stage-name', name ?? info?.name ?? 'The rot');
  element(item.copy, 'p', 'ch-line', text ?? info?.text);
  const lines = (rules ?? info?.mechanics ?? []).map(rule => typeof rule === 'string' ? rule : rule?.text).filter(Boolean);
  if (lines.length){
    const list = element(item.copy, 'ul', 'ch-rules');
    for (const line of lines) element(list, 'li', '', line);
  }
  element(item.copy, 'p', 'ch-count', marksLabel(markCount(marks)));
  const outcomes = Array.isArray(taken?.outcomes) ? taken.outcomes : [];
  if (outcomes.length){
    element(item.copy, 'p', 'ch-taken-text', taken.text);
    const choices = element(item.copy, 'div', 'ch-outcomes');
    item.choices = outcomes.map(outcome => {
      const choice = button(choices, 'ch-outcome', outcome.name, () => complete(item.opts.onDone, outcome.id));
      element(choice, 'span', '', outcome.text);
      return choice;
    });
  } else {
    const actions = element(item.copy, 'div', 'ch-actions');
    button(actions, '', 'Continue', () => complete(item.opts.onDone));
  }
}

function nextMoment(){
  if (current || finishing || !queue.length) return null;
  const item = current = queue.shift();
  const { kind, args } = item;
  item.timers = [];
  item.previous = document.activeElement;
  item.passive = kind === 'whisper' && (args.mine === false || !args.offer);
  item.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ensureStyle();
  const root = item.root = element(document.body, 'div', `ch-${kind}${args.mine === false ? ' ch-private' : ''}${item.passive ? '' : ' ch-modal'}`);
  root.id = 'chorusMoment';
  const copy = item.copy = element(root, 'section', 'ch-copy');
  if (!item.passive){
    copy.setAttribute('role', 'dialog');
    copy.setAttribute('aria-modal', 'true');
    copy.setAttribute('aria-label', kind === 'stage' ? (args.name ?? 'The rot') : 'The Chorus');
    copy.tabIndex = -1;
    copy.focus({ preventScroll:true });
    window.addEventListener('keydown', onKey, true);
  } else if (args.mine === false) copy.setAttribute('role', 'status');
  if (kind === 'whisper') revealWhisper(item);
  else revealStage(item);  // The stage lands here, at full strength.
  return root;
}

function onKey(event){
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Tab'){
    const controls = [...current.copy.querySelectorAll('button')];
    event.preventDefault(); event.stopImmediatePropagation();
    if (controls.length){
      const i = controls.indexOf(document.activeElement);
      const next = i < 0 ? (event.shiftKey ? controls.length - 1 : 0) :
        (i + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
      controls[next].focus();
    }
    return;
  }
  if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
  event.preventDefault(); event.stopImmediatePropagation();
  if (event.repeat) return;
  // The literal A key walks left in-game; only Enter is the keyboard shortcut for the controller's Ⓐ.
  const key = event.key.toLowerCase();
  if (current.kind === 'stage') rotStagePress(({ w:'up', a:'left', s:'down', d:'right' })[key] ?? key);
  else if (key === ' ' && document.activeElement?.classList.contains('ch-take')) resolveWhisper(true);
  else whisperPress(key === 'enter' ? 'enter' : 'keyboard');
}

export function showWhisper({ hero, text, offer, mine } = {}, { onTake, onRefuse } = {}){
  queue.push({ kind:'whisper', args:{ hero, text, offer, mine }, opts:{ onTake, onRefuse } });
  return nextMoment();
}

export const whisperOpen = () => current?.kind === 'whisper';
// (Claude's: a whisper waiting on an answer, Take it or Refuse; the game's own keys stand aside while it does)
export const whisperWaits = () => whisperOpen() && !current.passive && !current.resolved;
export function closeWhisper(){ if (whisperOpen()) finish(); }
export function whisperPress(button){
  if (!whisperOpen()) return false;
  if (current.passive) return false;  // aside/ambient lines never steal a player action
  if (current.resolved) finish();
  else if (confirm(button)) resolveWhisper(true);
  else resolveWhisper(false);
  return true;
}

export function showRotStage({ hero, stage, name, text, rules, marks, taken } = {}, { onDone } = {}){
  queue.push({ kind:'stage', args:{ hero, stage, name, text, rules, marks, taken }, opts:{ onDone } });
  return nextMoment();
}

export const rotStageOpen = () => current?.kind === 'stage';
export function rotStagePress(button){
  if (!rotStageOpen()) return false;
  const { choices, opts } = current;
  if (!choices){ complete(opts.onDone); return true; }
  const key = String(button).toLowerCase();
  const i = choices.indexOf(document.activeElement);
  if (['up', 'left', 'arrowup', 'arrowleft', 'down', 'right', 'arrowdown', 'arrowright'].includes(key)){
    const backwards = ['up', 'left', 'arrowup', 'arrowleft'].includes(key);
    choices[i < 0 ? (backwards ? choices.length - 1 : 0) :
      (i + (backwards ? -1 : 1) + choices.length) % choices.length].focus();
  } else if (confirm(button) || key === ' '){
    // Never choose a Taken outcome on a stray confirm before one has been selected.
    if (i >= 0) choices[i].click();
    else choices[0].focus();
  }
  return true;
}

export function rotBadge(el, marks){
  try {
    const n = markCount(marks);
    el.replaceChildren();
    el.classList.toggle('rot-badge', n > 0);
    if (!n){ el.removeAttribute('title'); return; }
    ensureStyle();
    const { stage, name } = ROT_STAGES.findLast(row => n >= row.n);
    el.title = name;
    const growth = element(el, 'span', 'rot-growth');
    growth.dataset.stage = stage;
    growth.setAttribute('role', 'img');
    growth.setAttribute('aria-label', `${name}, ${marksLabel(n)}`);
    const nodes = element(growth, 'span', 'rot-nodes', '•'.repeat(stage + 1));
    nodes.setAttribute('aria-hidden', 'true');
  } catch { /* Optional badge hosts must not break the party HUD. */ }
}
