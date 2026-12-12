/* ARMS AGAINST THE UNDERTOW — Arc II's checklist (data/campaign.js CAMPAIGN.arms).
   Pure: given the arms and which the party holds, say what's held, what's missing and what the finale costs them. */
export function armsReport(arms, held = {}){
  const have = arms.filter(a => held[a.id]), lack = arms.filter(a => !held[a.id]);
  return { have, lack, extraFloors:lack.length,
    line: lack.length === 0 ? `All ${arms.length} in hand. The Undertow has no door left to close.`
      : `${have.length} of ${arms.length} in hand. In session 19, add a floor's worth of Shift for each of the ${lack.length} missing.` };
}
