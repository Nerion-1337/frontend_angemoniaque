// Places d'un rang (admin, testé dans test/rankReq.test.js) : % de tous les personnages, % d'une ou plusieurs races, ou quantité fixe.
import { RACE_PLURAL } from '../lib/raceColors.js'; import { listText } from '../lib/raceGuide.js';
export const capDraft = s => ({ unit: s?.max_population_count != null ? 'count' : s?.max_population_races?.length ? 'races' : 'percent', value: s?.max_population_count ?? Number(s?.max_population_percent ?? 100), races: [...(s?.max_population_races ?? [])] });
/** Champs envoyés : une quantité vide ou négative vaut 0 (personne) ; le % est borné à 0–100. */
export const capBody = c => c.unit === 'count' ? { max_population_count: Math.max(0, Math.trunc(Number(c.value) || 0)) }
  : { max_population_count: null, max_population_races: c.unit === 'races' ? c.races : null, max_population_percent: Math.min(100, Math.max(0, Number(c.value) || 0)) };
export const capError = c => (c.unit === 'races' && !c.races.length ? 'capacité : cochez au moins une race' : null);
/** « 20 % des Anges et Démons (1 occupée sur 3) ». */
export const capLabel = s => (s.max_population_count != null ? `${s.max_population_count} place${s.max_population_count > 1 ? 's' : ''}`
  : `${Number(s.max_population_percent)} % des ${s.max_population_races?.length ? listText(s.max_population_races.map(k => RACE_PLURAL[k] ?? k)) : 'joueurs'}`)
  + (s.places == null ? '' : ` (${s.places_used} occupée${s.places_used > 1 ? 's' : ''} sur ${s.places})`);
