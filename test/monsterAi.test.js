import { describe, test, expect } from 'vitest';
import { aiBody, aiTypeValue, instAiBody, berserkBody, canToggleAir, AI_FIELDS, AI_TYPE } from '../src/admin/monsterAi.js';
import { FIELDS } from '../src/admin/entityFields.js'; import { MONSTER_GROUPS } from '../src/admin/monsterDetails.js';
// IA des monstres (migration 74) : corps des valeurs générales et champs du type (vide = valeur générale).
describe('IA des monstres (admin)', () => {
  test('valeurs générales : entiers bornés, combat ≥ aggro, activation booléenne', () => {
    expect(aiBody({ intervalS: '1', aggro: '5', combat: '2', flee: '99', fleeHp: '150' })).toEqual({ intervalS: 2, aggro: 5, combat: 5, flee: 50, fleeHp: 100 });
    expect(Object.keys(aiBody({}))).toEqual(AI_FIELDS.map(([k]) => k));
  });
  test('IA d\'un monstre posé : attribuée, ancrage entier, zones vides = celles du type', () => {
    expect(instAiBody({ enabled: 1, homeX: '12', homeY: '7', ai_aggro: '2', ai_combat: '', ai_flee: '', ai_flee_hp: '30' }))
      .toEqual({ enabled: true, mode: 'rules', berserkWhen: [], homeX: 12, homeY: 7, aggro: 2, combat: null, flee: null, fleeHp: 30 });
    expect(instAiBody({ enabled: 1, mode: 'learned', homeX: 1, homeY: 1 }).mode).toBe('learned');   // IA apprise (migration 85)
    expect(instAiBody({ enabled: 1, mode: 'berserker', homeX: 1, homeY: 1 }).mode).toBe('berserker');   // berserker (migration 87)
    expect(instAiBody({ mode: 'bof' }).mode).toBe('rules');
  });
  test('berserker automatique : conditions sans référence retirées, au moins 1, objet / sort en id', () => {
    expect(berserkBody([{ kind: 'item', ref: '12', min: '3' }, { kind: 'spell', ref: '', min: 2 }, { kind: 'resource', ref: 'or', min: 0 }]))
      .toEqual([{ kind: 'item', ref: 12, min: 3 }, { kind: 'resource', ref: 'or', min: 1 }]);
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
  test('vol combiné : décoller / se poser seulement si le type vole ET marche ou nage', () => {
    expect(canToggleAir(['land', 'air'])).toBe(true); expect(canToggleAir(['air'])).toBe(false); expect(canToggleAir(['land'])).toBe(false); expect(canToggleAir(null)).toBe(false);
  });
});
