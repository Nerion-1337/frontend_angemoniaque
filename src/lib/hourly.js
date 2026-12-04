// Gains par heure du personnage (GET /characters/:id → hourly : { xp, gold, parts: [{ label, xp, gold }] }) : texte des infobulles.
/** « +12 XP / h (Rang +10, Pactes +2) » ; k = 'xp' | 'gold'. */
export const hourlyText = (h, k) => {
  const unit = k === 'xp' ? 'XP' : 'or', v = Number(h?.[k]) || 0, parts = (h?.parts ?? []).filter(p => p[k]);
  return `Gain : +${v} ${unit} / h${parts.length > 1 ? ` (${parts.map(p => `${p.label} +${p[k]}`).join(', ')})` : ''}`;
};
