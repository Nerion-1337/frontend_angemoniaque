// Filtres de l'Hôtel de ville (2026-11-28) : catégorie (fournie par le serveur, `cat`) et rareté, sur la boutique, le marché et le coffre.
// Un sort s'apprend : « Sorts » et « Invocations » désignent leurs PARCHEMINS (objets), seuls vendables (migration 52).
export const CATS = [['all', 'Tout'], ['sort', 'Parchemins de sort'], ['objet', 'Objets'], ['structure', 'Parchemins de structure'], ['invocation', 'Parchemins d\'invocation'], ['ressource', 'Ressources']];
/** Pastille de chaque catégorie (lettre dans un cercle ; nom complet au survol). */
export const CAT_LETTER = { objet: 'O', sort: 'S', structure: 'B', ressource: 'R', invocation: 'I' };
const RAR_KEYS = ['commun', 'rare', 'epique', 'legendaire', 'divin', 'unique'];
/** Clé de rareté : les anciens objets portent le LIBELLÉ (« Épique ») ; absente ou inconnue = commun. */
export const rarKey = r => { const k = String(r ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return RAR_KEYS.includes(k) ? k : 'commun'; };
export const NO_FILTER = { cat: [], rar: [] };
/** Vrai si l'entrée passe le filtre : catégories et raretés choisies (plusieurs ; liste vide = toutes ; rareté absente = commun). */
export const passes = (x, f = NO_FILTER) => (!f.cat.length || f.cat.includes(x.cat)) && (!f.rar.length || f.rar.includes(rarKey(x.rarity)));
/** Boutique : objets (parchemins compris), triés par prix. */
export const shopEntries = shop => (shop?.items ?? []).map(i => ({ ...i, type: 'item' })).sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
