// Coûts d'un objet (migration 9S, testé dans test/itemCosts.test.js) : énergie divine par coup (arme), énergie et énergie divine par heure tant qu'il est porté ou tenu.
const n = v => Number(v) || 0;
/** « ✦5 par coup · ⚡2 et ✦1 par heure porté » ; '' si aucun. */
export const costText = i => [n(i?.divine_attack_cost) ? `✦${n(i.divine_attack_cost)} par coup` : '',
  n(i?.energy_per_h) || n(i?.divine_per_h) ? `${[n(i.energy_per_h) ? `⚡${n(i.energy_per_h)}` : '', n(i.divine_per_h) ? `✦${n(i.divine_per_h)}` : ''].filter(Boolean).join(' et ')} par heure porté` : ''].filter(Boolean).join(' · ');
/** Coût affiché d'une attaque : « ⚡5 » ou « ⚡5 ✦3 ». */
export const attackCost = me => `⚡${me?.attack_cost ?? 5}${n(me?.attack_divine) ? ` ✦${me.attack_divine}` : ''}`;
/** Consommation par heure de l'équipement porté (barre des caractéristiques) ; null si aucune. */
export const gearPerHour = g => (n(g?.energy) || n(g?.divine) ? { v: `${[n(g.energy) ? `−${n(g.energy)}⚡` : '', n(g.divine) ? `−${n(g.divine)}✦` : ''].filter(Boolean).join(' ')}/h`,
  t: `Équipement porté : ${[n(g.energy) ? `${n(g.energy)} énergie` : '', n(g.divine) ? `${n(g.divine)} énergie divine` : ''].filter(Boolean).join(' et ')} par heure, après la régénération. À court d'énergie, l'objet retourne au sac.` } : null);
