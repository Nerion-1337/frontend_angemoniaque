// Gains par heure du personnage (GET /characters/:id → hourly : { xp, gold, parts: [{ label, xp, gold }] }) : texte des infobulles.
/** « +12 XP / h (Rang +10, Pactes +2) » ; k = 'xp' | 'gold'. */
export const hourlyText = (h, k) => {
  const unit = k === 'xp' ? 'XP' : 'or', v = Number(h?.[k]) || 0, parts = (h?.parts ?? []).filter(p => p[k]);
  return `Gain : +${v} ${unit} / h${parts.length > 1 ? ` (${parts.map(p => `${p.label} +${p[k]}`).join(', ')})` : ''}`;
};
/** Phrase du tutoriel : gains actuels par heure et par jour, avec leur origine ; null tant qu'ils ne sont pas connus. */
export const hourlyNow = h => {
  if (!h) return null;
  const x = Number(h.xp) || 0, g = Number(h.gold) || 0, parts = h.parts ?? [];
  return `En ce moment, votre personnage gagne +${x} XP et +${g} or par heure, soit ${x * 24} XP et ${g * 24} or par jour${parts.length ? ` (${parts.map(p => `${p.label} : +${p.xp} XP, +${p.gold} or`).join(' ; ')})` : ''}.`;
};
