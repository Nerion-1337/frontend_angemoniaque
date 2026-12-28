// Places d'un rang (admin, testé dans test/rankReq.test.js) : % de tous les personnages, ou quantité fixe.
export const capDraft = s => ({ unit: s?.max_population_count != null ? 'count' : 'percent', value: s?.max_population_count ?? Number(s?.max_population_percent ?? 100) });
/** Champs envoyés : une quantité vide ou négative vaut 0 (personne) ; le % est borné à 0–100. */
export const capBody = c => c.unit === 'count' ? { max_population_count: Math.max(0, Math.trunc(Number(c.value) || 0)) }
  : { max_population_count: null, max_population_percent: Math.min(100, Math.max(0, Number(c.value) || 0)) };
export const capLabel = s => s.max_population_count != null ? `${s.max_population_count} place${s.max_population_count > 1 ? 's' : ''}` : `${Number(s.max_population_percent)} % des joueurs`;
