/** Niveaux (migration 81) : corps du coût en XP d'un niveau (entier ≥ 0, vide = 0). */
export const levelXpBody = v => ({ xpCost: Math.max(0, Math.trunc(Number(v) || 0)) });
