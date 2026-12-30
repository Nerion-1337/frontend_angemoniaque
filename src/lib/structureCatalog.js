// Catalogue des designs 3D de structures (données pures ; rendu : three/structures.js). L'admin en attribue un à chaque type de
// structure (buildings.model) ; vide = selon le type de construction (rendus « classiques » d'origine).
// 7 familles × 5 thèmes de race × 3 variantes, et pour les usines × 6 types de ressources : 90 + 90 = 180 designs.
export const RACES = [['human', 'Hommes', 'des Hommes'], ['demon', 'Démons', 'des Démons'], ['angel', 'Anges', 'des Anges'], ['nephilim', 'Néphilims', 'des Néphilims'], ['spectre', 'Spectres', 'des Spectres']];
/** Familles : clé, libellé, noms des 3 variantes, icône par défaut. */
export const FAMILIES = [
  ['capitale', 'Capitales', ['Citadelle', 'Palais', 'Cité étagée'], 'capitale'],
  ['porte', 'Portes', ['Arche fortifiée', 'Corps de garde', 'Porte à pylônes'], 'porte'],
  ['portail', 'Portails', ['Anneau de passage', 'Trilithe', 'Vortex d’éclats'], 'portail'],
  ['mur', 'Murs', ['Rempart crénelé', 'Mur à contreforts', 'Mur à échauguette'], 'mur'],
  ['tour', 'Tours', ['Tour ronde', 'Donjon carré', 'Tour de mage'], 'tour'],
  ['obelisque', 'Obélisques', ['Obélisque', 'Monolithe flottant', 'Triple aiguille'], 'obelisque'],
  ['usine', 'Usines', null, 'usine'],
];
/** Usines : un groupe de ressources (lib/resources*.js GROUPS) → noms des 3 variantes, icône. */
export const FACTORY_GROUPS = [
  ['bois', 'Bois', ['Scierie', 'Chantier forestier', 'Moulin à scie'], 'scierie'],
  ['minerai', 'Minerais', ['Forge', 'Fonderie', 'Mine'], 'forge'],
  ['abysses', 'Abysses', ['Pompe abyssale', 'Puits des profondeurs', 'Extracteur'], 'pompe'],
  ['eaux', 'Eaux peu profondes', ['Moulin à eau', 'Pêcherie', 'Écluse'], 'moulin_eau'],
  ['plaines', 'Plaines', ['Moulin à vent', 'Grange', 'Ferme'], 'moulin'],
  ['arides', 'Terres arides', ['Four à sable', 'Concentrateur solaire', 'Saline'], 'four'],
];
/** Rendus d'origine (avant ce catalogue) : gardés tels quels, choisis aussi automatiquement selon le type de construction. */
export const LEGACY = [
  ['capital_human', 'Hôtel de ville (classique)', 'capitale', 'capitale'], ['capital_demon', 'Bastion infernal (classique)', 'capitale', 'bastion'],
  ['capital_angel', 'Sanctuaire (classique)', 'capitale', 'sanctuaire'], ['door', 'Porte (classique)', 'porte', 'porte'], ['tower', 'Tour (classique)', 'tour', 'tour'],
  ['wall', 'Muraille (classique)', 'mur', 'mur'], ['factory', 'Atelier (classique)', 'usine', 'usine'], ['totem', 'Totem (classique)', 'obelisque', 'cristal'],
].map(([key, name, fam, icon]) => ({ key, name, fam, race: null, legacy: true, icon }));

export const STRUCTURES = [...LEGACY];
for (const [race, , of] of RACES) for (const [fam, , names, icon] of FAMILIES) {
  if (names) names.forEach((n, v) => STRUCTURES.push({ key: `${fam}_${race}_${v + 1}`, name: `${n} ${of}`, fam, race, v, icon }));
  else for (const [group, , gn, gicon] of FACTORY_GROUPS) gn.forEach((n, v) => STRUCTURES.push({ key: `usine_${race}_${group}_${v + 1}`, name: `${n} ${of}`, fam, race, group, v, icon: gicon }));
}
export const STRUCT = Object.fromEntries(STRUCTURES.map(s => [s.key, s]));
const KIND_MODEL = { door: 'door', tower: 'tower', factory: 'factory', totem: 'totem', wall: 'wall' };
/** Design d'une structure : celui choisi (buildings.model) s'il existe, sinon le rendu classique de son type de construction
 *  (capitale : selon sa race ; race sans rendu classique : sa Citadelle du catalogue, sinon celui des Hommes). */
export function structureFor({ model, kind, race } = {}) {
  if (model && STRUCT[model]) return STRUCT[model];
  if (kind === 'capital') return STRUCT[`capital_${race}`] ?? STRUCT[`capitale_${race}_1`] ?? STRUCT.capital_human;
  return STRUCT[KIND_MODEL[kind]] ?? STRUCT.wall;
}
