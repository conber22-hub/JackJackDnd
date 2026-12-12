/* One painted face for any token, for every small round place that used to show an initial letter: the pocket
   sheet, the turn strip on phones and the handheld, the victory and defeat screens, level up and death saves.
   Creatures get their badge from the bestiary (or a plain one drawn from their name); heroes, allies and folk get
   their cameo from their look, or from their sheet when they have no look of their own. Pure: strings only. */
import { BEST } from '../data/bestiary.js';
import { creatureBadgeSVG } from './creature-art.js';
import { heroBadgeSVG } from './hero-portrait.js';
import { heroLook } from './look.js';

export function tokenFaceSVG(t, sheet = null){
  if (!t && !sheet) return '';
  const who = t || sheet;
  if (who.kind === 'monster'){
    const b = BEST[who.bid];
    return creatureBadgeSVG(b || { id:who.bid || who.id || who.name, name:who.name || 'A creature' });
  }
  const look = who.look || heroLook(sheet || who);
  return heroBadgeSVG(look, { name:who.name || sheet?.name || 'Hero', id:who.id || sheet?.id || who.name });
}
// A face for a name alone (a save's hero list, a summary), when only the name and maybe an id are known.
export const nameFaceSVG = (name, id = name) => heroBadgeSVG(heroLook({ name, id }), { name, id });
