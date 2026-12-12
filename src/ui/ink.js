// 🖋 Every button, heading and fold anywhere in the app that opens with an emoji gets the inked drawing instead
// (engine/ui-icons.js), as it appears: only that first bit of text is swapped for the drawing, so the element's own
// listeners, its neighbours and anything typed into the page are left as they were. Muse's victory and defeat screens
// keep their own look.
import { iconSVG, inkTarget } from '../engine/ui-icons.js';

const HEADS = 'button,h2,h3,h4,summary';
const KEEP = '#victory,#defeat,textarea,[contenteditable],.no-ink';
export function inkNode(el){
  if (!el || el.nodeType !== 1 || el.closest?.(KEEP)) return false;
  const first = el.firstChild;
  if (!first || first.nodeType !== 3) return false;
  const t = inkTarget(first.nodeValue); if (!t) return false;
  const tpl = document.createElement('template');
  tpl.innerHTML = iconSVG(t.id, { size:el.tagName === 'H2' ? 18 : 15 });
  el.insertBefore(tpl.content.firstChild, first);
  first.nodeValue = t.rest;
  return true;
}
export function inkTree(root){
  if (!root || root.nodeType !== 1) return 0;
  let n = 0;
  if (root.matches(HEADS) && inkNode(root)) n++;
  for (const el of root.querySelectorAll(HEADS)) if (inkNode(el)) n++;
  return n;
}
let queued = new Set(), raf = 0;
export function startInk(){
  if (typeof document === 'undefined' || startInk.on) return; startInk.on = true;
  inkTree(document.body);
  new MutationObserver(list => {
    for (const m of list){
      if (m.type === 'characterData'){ const p = m.target.parentElement; if (p) queued.add(p); continue; }
      for (const n of m.addedNodes) if (n.nodeType === 1) queued.add(n); else if (n.nodeType === 3 && n.parentElement) queued.add(n.parentElement);
    }
    if (queued.size && !raf) raf = requestAnimationFrame(() => { raf = 0; const q = queued; queued = new Set(); for (const el of q) if (el.isConnected) inkTree(el); });
  }).observe(document.body, { childList:true, subtree:true, characterData:true });
}
