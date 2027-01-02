// Sorts proposés sur une case choisie (fiche de case de la carte) : selon la case (vide ou occupée), la distance et la portée.
// Mêmes règles que le moteur serveur v2 (game/spellEffects.ts : cible unique, portée 4 par défaut, portée 0 = soi-même). Pur.
import { fxV2, tpOnly, flyOnly } from './spellFx.js';
const why = s => (s.reserved ? { why: 'réservé à une autre race' } : s.cooldown_left_s > 0 ? { why: 'en recharge' } : {});   // réservé : migration 9G
/**
 * `dist` : distance (Chebyshev) du personnage à la case ; `entity` : ce qui l'occupe (null = vide) ; `self` : sa propre case
 * (sorts sur soi-même, de zone, et à cible unique touchant les alliés ou tous ; 2026-12-04).
 * Renvoie [{ spell, why }] (why absent = lançable ; sinon raison affichée, bouton grisé). Sorts sans rapport avec la case : absents.
 */
export function cellSpells(spells, { dist, entity, self = false }) {
  const out = [];
  for (const s of spells ?? []) {
    const e = fxV2(s.effects ?? {}); if (!Object.keys(e).length) continue;
    const range = e.range ?? 4, target = e.target ?? 'single', acts = e.damage || e.heal || e.instantDamage || e.instantHeal || (e.stats ?? []).length;
    const shield = !!e.shield;
    if (tpOnly(e) || flyOnly(e)) { if (self) out.push({ spell: s, ...why(s) }); continue; }   // téléportation : depuis sa case, la destination se choisit sur la carte
    if (target === 'single' && range === 0) { if (self) out.push({ spell: s, ...why(s) }); continue; }   // soi-même : sur sa propre case
    let max;
    if (e.summon && !acts && !shield) { if (e.summon.kind === 'item' || entity || self) continue; max = Math.max(1, range); }   // invocation : case vide
    else if (target === 'single') { if (self ? (e.affects ?? 'enemies') === 'enemies' : !entity) continue; max = range; }   // cible unique : un occupant ; sa propre case : sorts sur les alliés / tous
    else max = range;   // zone : aussi sur une case vide (touche autour)
    out.push({ spell: s, ...(dist > max ? { why: `hors de portée (${max})` } : why(s)) });
  }
  return out;
}
