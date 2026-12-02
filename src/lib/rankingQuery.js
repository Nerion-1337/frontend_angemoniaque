/** Requête du classement : page demandée, sinon celle du joueur (`around`), sinon la 1re ; filtres race / palier / guilde (vides ignorés). */
export const rankingQuery = (page, me, f = {}) => {
  const q = new URLSearchParams({ size: '25' });
  if (page) q.set('page', page); else if (me) q.set('around', me); else q.set('page', '1');
  for (const k of ['race', 'rank', 'guild']) if (f[k] !== '' && f[k] != null) q.set(k, f[k]);
  return q.toString();
};
