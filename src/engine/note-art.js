/* A NOTE CHANGES HANDS, PAINTED — the small picture on the TV's strip when the DM passes a private note: a folded
   letter sealed with red wax (for their eyes only), or, when it is the Count speaking into someone's head, a pale
   ear and the curl of a voice going into it, with his red eye above. noteSVG({ strahd }). Pure: strings only. 120 by 90. */
let n = 0;
export function noteSVG({ strahd = false } = {}, { w = 120 } = {}){
  const P = `nt${n++}_`, h = Math.round(w * 90 / 120);
  const body = strahd
    ? `<path d="M50 24 Q78 18 84 44 Q88 66 68 72 Q60 74 60 64 Q62 56 68 52 Q74 46 70 38 Q64 30 54 34 Q46 38 50 46" fill="#d8c8b8" stroke="#6a4a3a" stroke-width="2.4"/><path d="M60 42 Q66 44 64 52" stroke="#8a6a5a" stroke-width="2" fill="none"/>
       ${[0, 1, 2].map(i => `<path d="M${14 + i * 9} ${46 - i * 2} q8 -10 0 -20" stroke="#c84050" stroke-width="${2.6 - i * .6}" fill="none" opacity="${1 - i * .25}"/>`).join('')}
       <path d="M44 12 Q60 2 76 12 Q60 20 44 12 Z" fill="#1a0a0c"/><circle cx="60" cy="12" r="4" fill="#ff3040"/><circle cx="60" cy="12" r="12" fill="url(#${P}r)"/>`
    : `<path d="M18 26 H102 V74 H18 Z" fill="#e4d6b4" stroke="#8a7650" stroke-width="2"/><path d="M18 26 L60 54 L102 26" fill="#d4c4a0" stroke="#8a7650" stroke-width="2"/><path d="M18 74 L48 50 M102 74 L72 50" stroke="#8a7650" stroke-width="1.4" opacity=".6"/>
       <circle cx="60" cy="54" r="11" fill="#a82a2a"/><circle cx="60" cy="54" r="11" fill="none" stroke="#6a1414" stroke-width="2" stroke-dasharray="3 2"/><path d="M55 54 l5 -5 l5 5 l-5 5 Z" fill="#6a1414"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="${w}" height="${h}" role="img" aria-label="${strahd ? 'A voice' : 'A sealed note'}"><defs><radialGradient id="${P}r"><stop offset="0" stop-color="#ff3040" stop-opacity=".6"/><stop offset="1" stop-color="#ff3040" stop-opacity="0"/></radialGradient></defs>${body}</svg>`;
}
