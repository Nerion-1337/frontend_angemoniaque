// Helpers purs de la section admin « Joueurs » (testés dans test/adminPlayers.test.js).
export const RACE_LABEL = { human: 'Humains', angel: 'Anges', demon: 'Démons', nephilim: 'Néphilims' };
export const PLACE_LABEL = { equipped: 'Équipé', bag: 'Sac', chest: 'Coffre-fort' };
/** Caractéristiques éditables (même liste que le back EDITABLE), groupées pour le formulaire. */
export const STAT_GROUPS = [
  ['Vie & énergie', [['hp_current', 'PV'], ['hp_max', 'PV max'], ['energy_current', 'Énergie'], ['energy_max', 'Énergie max'], ['divine_energy_current', 'Énergie divine'], ['divine_energy_max', 'Énergie divine max'], ['recovery', 'Régén/h']]],
  ['Combat', [['strength', 'Force'], ['agility', 'Agilité'], ['armor', 'Armure'], ['magic_armor', 'Armure magique'], ['range', 'Portée à distance'], ['see', 'Vue']]],
  ['Progression', [['xp', 'XP'], ['chest_size', 'Taille du coffre'], ['summon_cap', 'Invocations max']]],
];
export const STAT_KEYS = STAT_GROUPS.flatMap(([, f]) => f.map(([k]) => k));
/** Différence entre la fiche et le formulaire : seuls les champs modifiés, en entiers ≥ 0. */
export const statDiff = (orig, form) => {
  const out = {};
  for (const k of [...STAT_KEYS, 'specialization_id']) {
    if (form[k] === '' || form[k] == null) continue;
    const v = Math.max(0, Math.trunc(Number(form[k])));
    if (!Number.isNaN(v) && v !== Number(orig[k] ?? NaN)) out[k] = v;
  }
  return out;
};
/** Position lisible : « Monde 1 · 102, 98 » ou « — ». */
export const posLabel = r => (r.map_id == null ? '—' : `Monde ${r.map_id} · ${r.x}, ${r.y}`);
/** Caractéristiques éditables d'une invocation (même liste que le back SUMMON_STATS, migration 56). */
export const SUMMON_FIELDS = [['hp_current', 'PV'], ['hp_max', 'PV max'], ['energy_current', 'Énergie'], ['energy_max', 'Énergie max'], ['recovery', 'Régén/h'], ['see', 'Vue'],
  ['strength', 'Force'], ['agility', 'Agilité'], ['damage', 'Dégâts'], ['armor', 'Armure'], ['magic_armor', 'Armure magique']];
/** Différence d'une invocation : champs modifiés (entiers ≥ 0) et nom non vide. */
export const summonDiff = (orig, form) => {
  const out = {};
  for (const [k] of SUMMON_FIELDS) { if (form[k] === '' || form[k] == null) continue; const v = Math.max(0, Math.trunc(Number(form[k]))); if (!Number.isNaN(v) && v !== Number(orig[k] ?? NaN)) out[k] = v; }
  const n = (form.name ?? '').trim(); if (n && n !== orig.name) out.name = n;
  return out;
};
/** Onglet « Ressources & or » : or sur soi et au coffre, ressources du sac et du coffre ({ id: quantité }). */
export const wealthDraft = ch => ({ gold: Number(ch.gold ?? 0), chest_gold: Number(ch.chest_gold ?? 0), resources: { ...(ch.resources ?? {}) }, chest_resources: { ...(ch.chest_resources ?? {}) } });
const qty = v => Math.max(0, Math.trunc(Number(v) || 0));
const cleanRes = r => Object.fromEntries(Object.entries(r ?? {}).map(([k, v]) => [k, qty(v)]).filter(([, v]) => v > 0));
const sameRes = (a, b) => { const x = cleanRes(a), y = cleanRes(b); return Object.keys(x).length === Object.keys(y).length && Object.keys(x).every(k => x[k] === y[k]); };
/** Champs modifiés seulement ; une ressource modifiée renvoie tout le contenu de son emplacement (quantité 0 = retirée). */
export const wealthDiff = (ch, f) => {
  const out = {};
  for (const k of ['gold', 'chest_gold']) if (f[k] !== '' && f[k] != null && qty(f[k]) !== Number(ch[k] ?? 0)) out[k] = qty(f[k]);
  for (const k of ['resources', 'chest_resources']) if (!sameRes(ch[k], f[k])) out[k] = cleanRes(f[k]);
  return out;
};
