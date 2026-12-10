// Helpers purs de l'IA des monstres (migration 74, testés dans test/monsterAi.test.js). Miroir de back game/monsterAi.ts (AiConfig).
export const AI_FIELDS = [['intervalS', 'Combat : une action (pas ou attaque) toutes les … secondes (2 à 3600)'], ['aggro', 'Zone d\'aggro (cases) : tout personnage qui y entre est attaqué'],
  ['combat', 'Zone de combat (cases) : un attaquant y est poursuivi'], ['flee', 'Zone de fuite (cases) : il fuit sans en sortir'], ['fleeHp', 'Fuite sous … % de vie (0 = jamais)']];
/** Champs du TYPE (vide = valeur générale) : clé de colonne → clé générale. */
export const AI_TYPE = { ai_aggro: 'aggro', ai_combat: 'combat', ai_flee: 'flee', ai_flee_hp: 'fleeHp' };
const MAX = { intervalS: 3600, fleeHp: 100 }, MIN = { intervalS: 2 };
const int = (v, k) => Math.min(MAX[k] ?? 50, Math.max(MIN[k] ?? 0, Math.trunc(Number(v) || 0)));
/** Corps des valeurs générales : entiers bornés, zone de combat au moins égale à l'aggro. */
export const aiBody = v => { const b = { ...Object.fromEntries(AI_FIELDS.map(([k]) => [k, int(v?.[k], k)])) }; b.combat = Math.max(b.combat, b.aggro); return b; };
/** IA d'un monstre posé : attribuée, ancrage (entier), zones propres (vide = celles du type). */
export const instAiBody = v => ({ enabled: !!v.enabled, mode: v.mode === 'learned' ? 'learned' : 'rules', homeX: Math.trunc(Number(v.homeX) || 0), homeY: Math.trunc(Number(v.homeY) || 0),
  ...Object.fromEntries(Object.entries(AI_TYPE).map(([col, k]) => [k, aiTypeValue(col, v[col])])) });
/** Valeur d'un champ du type : vide → null (= valeur générale), sinon entier borné. */
export const aiTypeValue = (k, v) => (v === '' || v == null ? null : int(v, AI_TYPE[k]));
/** Le type combine le vol avec un autre déplacement : il décolle / se pose (migration 78). Miroir de back layers.ts. */
export const canToggleAir = l => !!l?.includes('air') && l.some(x => x !== 'air');
