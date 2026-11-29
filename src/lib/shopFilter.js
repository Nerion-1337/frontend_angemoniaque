// Filtres de l'Hôtel de ville (2026-11-28) : catégorie (fournie par le serveur, `cat`) et rareté, sur la boutique, le marché et le coffre.
// Un sort s'apprend : « Sorts » et « Invocations » désignent leurs PARCHEMINS (objets), seuls vendables (migration 52).
export const CATS = [['all', 'Tout'], ['sort', 'Parchemins de sort'], ['objet', 'Objets'], ['structure', 'Parchemins de structure'], ['invocation', 'Parchemins d\'invocation'], ['ressource', 'Ressources']];
export const NO_FILTER = { cat: 'all', rar: 'all' };
/** Vrai si l'entrée passe le filtre (rareté absente = commun). */
export const passes = (x, f = NO_FILTER) => (f.cat === 'all' || x.cat === f.cat) && (f.rar === 'all' || (x.rarity || 'commun') === f.rar);
/** Boutique : objets (parchemins compris), triés par prix. */
export const shopEntries = shop => (shop?.items ?? []).map(i => ({ ...i, type: 'item' })).sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
