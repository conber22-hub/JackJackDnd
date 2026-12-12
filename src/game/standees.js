// 🖨 For the real table. Paper minis: the heroes and everyone on this floor, printed as fold-over standees for the real table
// (engine/standee-art.js draws them; this opens the print window). The DM's own Tokens tab button.
import { state, ui } from '../engine/state.js';
import { toast } from '../ui/hud.js';
import { standeePage, standeeList, STANDEE_CSS } from '../engine/standee-art.js';
import { battleMapPage, BATTLEMAP_CSS } from '../engine/battlemap-print.js';
import { tableTokensPage, TOKENS_CSS } from '../engine/table-tokens.js';

export function printStandees(){
  const list = standeeList(state?.tokens, ui.floor);
  if (!list.length){ toast('Nobody to print yet: add the heroes or put creatures on this floor.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the paper minis.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Paper minis</title><style>${STANDEE_CSS}</style></head><body>${standeePage(list, { title:`Paper minis · ${state.floors?.[ui.floor]?.name || 'the party'}` })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// The floor the DM is looking at as a battle map, one inch to a square over Letter pages: the whole floor ('all'), or
// only the ground the party has seen ('seen'). Never its secret doors or traps.
export function printBattleMap(mode = 'all'){
  const f = state?.floors?.[ui.floor]; if (!f) return;
  const seen = mode === 'seen' ? (state.explored?.[ui.floor] || new Set()) : null;
  const body = battleMapPage(f, { seen });
  if (!body){ toast(mode === 'seen' ? 'They have not seen any of this floor yet.' : 'This floor has no open ground to print.'); return; }
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the battle map.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Battle map · ${String(f.name || '').replace(/[<>&"]/g, '')}</title><style>${BATTLEMAP_CSS}</style></head><body>${body}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}

// Condition rings to drop over a mini's base, and an initiative tent for each hero and each kind of creature on this
// floor (engine/table-tokens.js). Rings print even with nobody on the board.
export function printTableTokens(){
  const list = standeeList(state?.tokens, ui.floor);
  const w = window.open('', '_blank'); if (!w){ toast('Allow pop-ups to print the table tokens.'); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Table tokens</title><style>${TOKENS_CSS}</style></head><body>${tableTokensPage(list, { title:`Table tokens · ${state.floors?.[ui.floor]?.name || 'the party'}` })}</body></html>`);
  w.document.close(); setTimeout(() => w.print(), 500);
}
