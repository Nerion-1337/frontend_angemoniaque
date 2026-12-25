/** Niveaux (migration 81), côté jeu : libellé du bouton et appel de montée de niveau (payée avec l'XP du personnage). */
export const nextLevelLabel = n => (n ? `Niveau ${n.level} (${n.xp} XP)` : null);
export const canLevel = (n, xp) => !!n && Number(xp) >= Number(n.xp);
export const levelUpBody = (characterId, kind, id) => ({ characterId, kind, id });
