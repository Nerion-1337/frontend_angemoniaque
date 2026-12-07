import { describe, test, expect } from 'vitest';
import { aiBody, aiTypeValue, AI_FIELDS, AI_TYPE } from '../src/admin/monsterAi.js';
import { FIELDS } from '../src/admin/entityFields.js'; import { MONSTER_GROUPS } from '../src/admin/monsterDetails.js';
// IA des monstres (migration 74) : corps des valeurs générales et champs du type (vide = valeur générale).
describe('IA des monstres (admin)', () => {
  test('valeurs générales : entiers bornés, combat ≥ aggro, activation booléenne', () => {
    expect(aiBody({ enabled: 1, intervalS: '1', aggro: '5', combat: '2', flee: '99', fleeHp: '150' })).toEqual({ enabled: true, intervalS: 2, aggro: 5, combat: 5, flee: 50, fleeHp: 100 });
    expect(Object.keys(aiBody({}))).toEqual(['enabled', ...AI_FIELDS.map(([k]) => k)]);
  });
  test('champ du type : vide = null (valeur générale), sinon entier borné', () => {
    expect(aiTypeValue('ai_aggro', '')).toBeNull(); expect(aiTypeValue('ai_aggro', '3')).toBe(3);
    expect(aiTypeValue('ai_flee_hp', '120')).toBe(100); expect(aiTypeValue('ai_combat', '-4')).toBe(0);
  });
  test('les quatre champs du type sont dans le formulaire et le groupe « Comportement »', () => {
    const keys = Object.keys(AI_TYPE);
    expect(FIELDS.monster.filter(f => keys.includes(f[0])).map(f => f[2])).toEqual(['optnum', 'optnum', 'optnum', 'optnum']);
    expect(MONSTER_GROUPS.find(([t]) => t.startsWith('Comportement'))[1]).toEqual(keys);
  });
});
