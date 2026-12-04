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
