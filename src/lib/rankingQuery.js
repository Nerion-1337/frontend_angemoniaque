/** Requête du classement : page demandée, sinon celle du joueur (`around`), sinon la 1re ; filtres race / palier (listes → virgules) et guilde (vides ignorés). */
export const rankingQuery = (page, me, f = {}) => {
  const q = new URLSearchParams({ size: '25' });
  if (page) q.set('page', page); else if (me) q.set('around', me); else q.set('page', '1');
  for (const k of ['race', 'rank', 'guild']) { const v = Array.isArray(f[k]) ? f[k].join(',') : f[k]; if (v !== '' && v != null) q.set(k, v); }
  return q.toString();
};
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Suggestions du champ Guilde : 5 au plus, celles qui COMMENCENT par le texte d'abord, puis celles qui le contiennent (sans accents ni casse). */
export const guildSuggest = (guilds, text, n = 5) => {
  const t = norm(text.trim()); if (!t) return guilds.slice(0, n);
  const all = guilds.filter(g => norm(g).includes(t));
  return [...all.filter(g => norm(g).startsWith(t)), ...all.filter(g => !norm(g).startsWith(t))].slice(0, n);
};
