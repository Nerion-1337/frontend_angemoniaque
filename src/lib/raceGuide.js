// Page « Races & rangs » (#races) : helpers purs (testés dans test/raceGuide.test.js). Données : GET /ranking/guide.
import { isDark } from './raceColors.js';
export const STATS = [['hp_max', 'Points de vie'], ['recovery', 'Régénération / h'], ['energy_max', 'Énergie'], ['divine_energy_max', 'Énergie divine'], ['strength', 'Force'], ['agility', 'Agilité'], ['see', 'Vision (cases)'], ['gain_xp_hour', 'XP gagnée / h']];
/** Plus forte valeur visible de chaque caractéristique, toutes races confondues : longueur des barres. */
export const statMax = races => Object.fromEntries(STATS.map(([k]) => [k, Math.max(1, ...races.flatMap(r => r.ranks.map(s => Number(s.stats?.[k]) || 0)))]));
/** Largeur d'une barre en % : racine carrée, pour que les premiers rangs (100 PV face à 5000) restent lisibles. */
export const barPct = (v, max) => (v > 0 ? Math.max(3, Math.round(100 * Math.sqrt(Math.min(1, v / max)))) : 0);
const nb = v => Number(v).toLocaleString('fr-FR');
export const fmt = nb;
export const placesText = c => !c ? null : c.count != null ? (c.count === 0 ? 'Fermé' : c.count === 1 ? 'Une seule place' : `${nb(c.count)} places`) : c.percent >= 100 ? 'Ouvert à tous' : `${nb(c.percent)} % des joueurs au plus`;
/** Dégâts reçus : « moitié moins », « 25 % de moins », « 50 % de plus » ou normal. */
export const sensText = p => (p === 100 ? 'normaux' : p === 0 ? 'aucun' : p < 100 ? `${100 - p} % de moins` : `${p - 100} % de plus`);
/** Comment commencer dans cette race. */
export const entryText = r => r.selectable ? `Se choisit à la création d’un personnage${r.perAccount != null ? ` (${r.perAccount} par compte au plus)` : ''}.`
  : r.access?.length ? 'Ne se choisit pas à la création : on le devient par transformation.' : 'Aucune voie connue pour le moment.';
export const DIVINE = { artefact: 'Artefacts', arcane: 'Arcanes', relique: 'Reliques' };
/** Couleur d'accent lisible sur fond sombre (le Spectre est presque noir). */
export const accent = c => (!c ? '#c9c3da' : isDark(c) ? '#9aa3b5' : c);
/** Admin : éléments masquables, pour toute la race et rang par rang (miroir de back game/raceGuide.ts). */
export const RACE_HIDE = [['race', 'Toute la race (absente de la page)'], ['access', 'Conditions pour accéder à la race'], ['traits', 'Dégâts reçus (physiques, magiques)'], ['stats', 'Caractéristiques de tous les rangs'], ['req', 'Conditions de passage de tous les rangs'], ['cap', 'Nombre de places de tous les rangs']];
export const RANK_HIDE = [['rank', 'Rang entier'], ['stats', 'Caractéristiques'], ['req', 'Conditions de passage'], ['cap', 'Places']];
export const toggle = (l, k) => (l.includes(k) ? l.filter(x => x !== k) : [...l, k]);
export const guideDraft = r => ({ text: r.guide_text ?? '', hide: [...(r.guide_hide ?? [])], ranks: Object.fromEntries(r.ranks.map(s => [s.id, [...(s.guide_hide ?? [])]])) });
