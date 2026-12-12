/* THE NIGHT, AS THE CAMPAIGN GOES — which lines a Night roll (data/campaign.js NIGHT) can draw from.
   NIGHT.later[kind] holds lines that join the pool once a clock reaches a number: { clock, at, text }.
   Pure: no DOM. */
export function nightPool(night, kind, clocks = {}){
  const base = night[kind] || [];
  const later = (night.later?.[kind] || []).filter(l => (clocks[l.clock] || 0) >= l.at).map(l => l.text);
  return [...base, ...later];
}
// When the arc is under way its own lines come up about half the time, so they aren't buried in the old ones.
export function pickNight(night, kind, clocks = {}, rng = Math.random){
  const later = (night.later?.[kind] || []).filter(l => (clocks[l.clock] || 0) >= l.at).map(l => l.text);
  const pool = later.length && rng() < .5 ? later : nightPool(night, kind, clocks);
  return pool.length ? pool[Math.floor(rng() * pool.length)] : '';
}
