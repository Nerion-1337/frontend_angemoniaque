// Onglets admin Objets & Sorts (phase 4) : raretés et « qui peut s'en équiper / l'apprendre ».
// Raretés : réglables (Règles générales), mêmes objets que le jeu (lib/rarities.js). Races : jamais de liste en dur (useRaces.js).

import { RACE_NAME } from '../lib/raceColors.js';
export { RARITIES, RARITY_LABEL } from '../lib/rarities.js';
/** `usable_by` (tableau JSON, éventuellement en texte) → liste de clés. */
export const usableList = v => { let a = v; if (typeof v === 'string') { try { a = JSON.parse(v || '[]'); } catch { a = []; } } return Array.isArray(a) ? a : []; };
/** Clés en plus des races, pour un objet (miroir de back admin/items.ts). */
export const ITEM_EXTRA = [['monstre', 'Monstres'], ['structure', 'Structures']];
/** Badge compact : noms des races (lib/raceColors.js, complété par celles de la base), ou « Tout le monde ». */
export const usableBadge = v => usableList(v).map(k => RACE_NAME[k] ?? { monstre: 'Monstre', structure: 'Structure' }[k] ?? k).join(', ') || 'Tout le monde';
/** Sous-onglets par race : '' = tout, '-' = réservé à personne, sinon la race. */
export const raceTabs = races => [['', 'Toutes les races'], ['-', 'Sans restriction'], ...races];
export const inRaceTab = (tab, v) => { const l = usableList(v); return !tab || (tab === '-' ? !l.length : l.includes(tab)); };
