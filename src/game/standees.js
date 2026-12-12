// 🖨 Paper minis: the heroes and everyone on this floor, printed as fold-over standees for the real table
// (engine/standee-art.js draws them; this opens the print window). The DM's own Tokens tab button.
import { state, ui } from '../engine/state.js';
import { toast } from '../ui/hud.js';
import { standeePage, standeeList, STANDEE_CSS } from '../engine/standee-art.js';

export function printStandees(){
  const list = standeeList(state?.tokens, ui.floor);
  if (!list.length){ toast('Nobody to print yet: add the heroes or put creatures on this floor.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the paper minis.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Paper minis</title><style>${STANDEE_CSS}</style></head><body>${standeePage(list, { title:`Paper minis · ${state.floors?.[ui.floor]?.name || 'the party'}` })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}
