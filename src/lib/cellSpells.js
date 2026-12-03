// Sorts proposés sur une case choisie (fiche de case de la carte) : selon la case (vide ou occupée), la distance et la portée.
// Mêmes défauts que le moteur serveur (game/spellEffects.Effects : cible unique, portée 4, rayon 0). Pur.
const LEGACY = { attack: 4, summon: 1 };   // sorts historiques sans effets réglés : portée fixe du serveur
/**
 * `dist` : distance (Chebyshev) du personnage à la case ; `entity` : ce qui l'occupe (null = vide) ; `self` : sa propre case.
 * Renvoie [{ spell, why }] (why absent = lançable ; sinon raison affichée, bouton grisé). Sorts sans rapport avec la case : absents.
 */
export function cellSpells(spells, { dist, entity, self = false }) {
  const out = [];
  for (const s of spells ?? []) {
    const e = s.effects ?? {}, fx = Object.keys(e).length > 0;
    let range;
    if (!fx) {   // historique : attaque (une cible) ou invocation (case voisine libre)
      if (s.kind === 'attack' && entity && !self) range = LEGACY.attack;
      else if (s.kind === 'summon' && !entity && dist === 1) range = LEGACY.summon;
      else continue;
    } else {
      const target = e.target ?? 'single', summonOnly = e.summon && !(e.damage > 0) && !(e.heal > 0) && !e.dot && !(e.stats ?? []).length;
      if (summonOnly) { if (e.summon.kind === 'item' || entity || self) continue; range = Math.max(1, e.range ?? 4); }
      else if (target === 'self') continue;
      else if (target === 'single') { if (!entity || self) continue; range = e.range ?? 4; }
      else range = e.range ?? 4;   // zone : aussi sur une case vide (touche autour)
    }
    out.push({ spell: s, ...(dist > range ? { why: `hors de portée (${range})` } : s.cooldown_left_s > 0 ? { why: 'en recharge' } : {}) });
  }
  return out;
}
