// Effets par heure en cours sur l'acteur (sorts à durée, prix d'un sort ; GET /characters → `dots`) : repère de la barre du haut. Pur.
/** Temps restant lisible : « 2 h 05 », « 40 min ». */
export const leftLabel = s => { const m = Math.max(1, Math.ceil((Number(s) || 0) / 60)), h = Math.floor(m / 60); return h ? `${h} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}` : `${m} min`; };
/**
 * Un seul repère pour tous les effets en cours : total par heure (dégâts / soin) et la durée la plus longue ; au survol, le détail
 * de chaque sort. null si aucun effet. Un même sort n'apparaît qu'une fois (son délai se renouvelle côté serveur).
 */
export const dotChip = dots => {
  const list = (dots ?? []).filter(d => Number(d.damage_per_h) || Number(d.heal_per_h));
  if (!list.length) return null;
  const dmg = list.reduce((n, d) => n + (Number(d.damage_per_h) || 0), 0), heal = list.reduce((n, d) => n + (Number(d.heal_per_h) || 0), 0);
  const left = leftLabel(Math.max(...list.map(d => Number(d.left_s) || 0)));
  const line = d => `${d.name} : ${[d.damage_per_h ? `${d.damage_per_h} dégâts` : '', d.heal_per_h ? `${d.heal_per_h} PV rendus` : ''].filter(Boolean).join(' et ')} par heure, encore ${leftLabel(d.left_s)}`;
  return { harm: dmg > heal, v: `${[dmg ? `−${dmg}` : '', heal ? `+${heal}` : ''].filter(Boolean).join(' ')}/h · ${left}`, t: list.map(line).join('\n') };
};
/**
 * Boucliers en cours (GET /characters → `shields`) : énergie totale / max, régénération, temps restant ; au survol, le détail.
 * null si aucun. `left_s` null = sans échéance.
 */
export const shieldChip = shields => {
  const list = shields ?? []; if (!list.length) return null;
  const e = list.reduce((n, s) => n + (Number(s.energy) || 0), 0), m = list.reduce((n, s) => n + (Number(s.energy_max) || 0), 0), regen = list.reduce((n, s) => n + (Number(s.regen_per_h) || 0), 0);
  const ends = list.filter(s => s.left_s != null).map(s => Number(s.left_s) || 0), left = ends.length === list.length ? leftLabel(Math.max(...ends)) : null;
  const line = s => `${s.name} : ${s.energy}/${s.energy_max}${Number(s.regen_per_h) ? `, +${s.regen_per_h}/h` : ', sans régénération'}, ${s.left_s == null ? 'sans fin' : `encore ${leftLabel(s.left_s)}`}`;
  return { v: `${e}/${m}${regen ? ` +${regen}/h` : ''}${left ? ` · ${left}` : ''}`, t: `Bouclier — encaisse les dégâts avant vos PV\n${list.map(line).join('\n')}` };
};
