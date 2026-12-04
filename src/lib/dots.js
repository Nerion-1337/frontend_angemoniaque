// Effets par heure en cours sur l'acteur (sorts à durée, prix d'un sort ; GET /characters → `dots`) : libellés de la barre du haut. Pur.
/** Temps restant lisible : « 2 h 05 », « 40 min ». */
export const leftLabel = s => { const m = Math.max(1, Math.ceil((Number(s) || 0) / 60)), h = Math.floor(m / 60); return h ? `${h} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}` : `${m} min`; };
/** Une puce par effet : { harm, v: « −6/h · 1 h 40 », t: titre détaillé }. */
export const dotChips = dots => (dots ?? []).map(d => {
  const dmg = Number(d.damage_per_h) || 0, heal = Number(d.heal_per_h) || 0, left = leftLabel(d.left_s);
  const amt = [dmg ? `−${dmg}` : '', heal ? `+${heal}` : ''].filter(Boolean).join(' ');
  const what = [dmg ? `${dmg} dégâts` : '', heal ? `${heal} PV rendus` : ''].filter(Boolean).join(' et ');
  return { harm: dmg > heal, v: `${amt}/h · ${left}`, t: `${d.name} : ${what} par heure, encore ${left}` };
}).filter(c => !c.v.startsWith('/h'));
