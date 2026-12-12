// 🤚 A player's own lines and veils, kept on their phone (engine/safety-tools.js). Every change goes to the DM whole,
// with no name on it; the DM's side keeps it under a scrambled key.
import { ui } from '../engine/state.js';
import { sendHost } from '../net/table.js';
import { renderPanel } from '../ui/panels.js';

const KEY = 'dreaddelve.linesVeils';
export function myLv(){
  if (!ui.myLv){ try { ui.myLv = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {} }
  if (!ui.myLv || typeof ui.myLv !== 'object') ui.myLv = {};
  ui.myLv.marks ||= {}; ui.myLv.extras ||= [];
  return ui.myLv;
}
export function saveLv(change){
  const L = myLv(); change(L);
  try { localStorage.setItem(KEY, JSON.stringify(L)); } catch {}
  sendHost({ t:'lv', marks:L.marks, extras:L.extras });
  renderPanel();
}
