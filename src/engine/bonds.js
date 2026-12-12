/* SESSION 0 BONDS — what each hero said round the table (data/campaign.js session 0), kept for the payoffs:
   the Count serves each hero's smell of home at dinner in session 11. Pure: no DOM. */
export const BOND_FIELDS = [
  { id:'home', label:'Smell of home', hint:'The Count serves it at dinner (session 11)' },
  { id:'owe', label:'Owes', hint:'One hero they owe something to' },
  { id:'distrust', label:'Distrusts', hint:'One hero they do not trust yet' },
  { id:'back', label:'Would go back for', hint:'One person they would go back for' },
  { id:'shame', label:'Ashamed of', hint:'One thing they are ashamed of' },
  { id:'fog', label:'Why the fog', hint:'Why they would walk into a fog that smells of churches' },
];
// One row per hero: the heroes on the table now, then anyone written down earlier who has since left.
export function bondRows(heroNames, bonds = {}){
  const names = [...new Set([...heroNames.filter(Boolean), ...Object.keys(bonds)])];
  return names.map(name => ({ name, ...Object.fromEntries(BOND_FIELDS.map(f => [f.id, bonds[name]?.[f.id] || ''])) }));
}
// The dinner courses: each hero's smell of home, in table order, for the ones written down.
export function dinnerCourses(heroNames, bonds = {}){
  return bondRows(heroNames, bonds).filter(r => r.home.trim()).map(r => ({ name:r.name, home:r.home.trim() }));
}
