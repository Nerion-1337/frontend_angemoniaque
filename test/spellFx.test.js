import { test, expect } from 'vitest';
import { fxDraft, fxBody, fxSummary, fxV2, condDraft, condBody, condSummary, capBody, capLabel } from '../src/lib/spellFx.js';
// Moteur de sorts v2 côté admin (migration 63) : effets, conditions, plafond.
test('v1 → v2 : soi-même = portée 0 ; dégâts sur la durée = par heure + durée, dégâts d\'origine instantanés ; durée d\'invocation', () => {
  expect(fxV2({ target: 'self', heal: 3 })).toMatchObject({ target: 'single', range: 0, affects: 'all', heal: 3 });
  expect(fxV2({ damage: 10, dot: { damage: 2, hours: 3 } })).toMatchObject({ instantDamage: 10, damage: 2, durationH: 3 });
  expect(fxV2({ summon: { kind: 'monster', refId: 1, durationH: 5 } })).toEqual({ summon: { kind: 'monster', refId: 1 }, durationH: 5 });
  expect(fxV2({})).toEqual({});
});
test('fxBody : rayon seulement en zone ; portée 0 = soi-même (touche tout le monde) ; instantanés seulement avec une durée', () => {
  const d = { ...fxDraft({}), target: 'area', range: '40', radius: '2', affects: 'enemies', damage: '5', instantDamage: '9', durationH: 0, stats: [{ stat: 'strength', value: '2' }, { stat: 'agility', value: 0 }] };
  expect(fxBody(d)).toEqual({ target: 'area', range: 30, radius: 2, affects: 'enemies', damage: 5, heal: 0, instantDamage: 0, instantHeal: 0, durationH: 0, stats: [{ stat: 'strength', value: 2 }], summon: null, shield: null });
  expect(fxBody({ ...d, shOn: true, shMax: '50', shRegen: '5' }).shield).toEqual({ max: 50, regen: 5 });   // bouclier (migration 66)
  expect(fxBody({ ...d, durationH: '2' })).toMatchObject({ instantDamage: 9, durationH: 2 });
  expect(fxBody({ ...d, target: 'single', range: 0, radius: 3 })).toMatchObject({ range: 0, radius: 0, affects: 'all' });
  expect(fxBody({ ...d, sumOn: true, sumKind: 'monster', sumRef: '7', sumQty: 4 }).summon).toEqual({ kind: 'monster', refId: 7, qty: 1 });
  expect(fxDraft({ target: 'self', dot: { damage: 2, hours: 3 } })).toMatchObject({ range: 0, damage: 2, durationH: 3 });   // relu depuis un ancien sort
});
test('fxSummary : par heure avec une durée, définitif sans', () => {
  expect(fxSummary({ target: 'single', range: 3, affects: 'enemies', damage: 4, instantDamage: 10, durationH: 2 })).toBe('Cible unique · portée 3 · Ennemis · 10 dégâts au lancer · 4 dégâts/h · pendant 2 h');
  expect(fxSummary({ target: 'single', range: 0, stats: [{ stat: 'summon_cap', value: 1 }] })).toBe('Soi-même · +1 Invocations max (définitif)');
  expect(fxSummary({})).toBe('');
});
test('conditions : vides → {} ; pertes positives ; instantané seulement avec une durée ; résumé', () => {
  expect(condBody(condDraft({}))).toEqual({});
  const c = { ...condDraft({}), resources: [{ id: 'bois', qty: '2', consume: false }, { id: '', qty: 1 }], items: [{ itemId: '5', qty: 1, mode: 'worn', consume: true }], damage: '3', instantDamage: '8', durationH: 0, stats: [{ stat: 'agility', value: '-2' }] };
  expect(condBody(c)).toEqual({ resources: [{ id: 'bois', qty: 2, consume: false }], items: [{ itemId: 5, qty: 1, mode: 'worn', consume: true }], damage: 3, instantDamage: 0, durationH: 0, stats: [{ stat: 'agility', value: 2 }] });
  expect(condBody({ ...c, durationH: '1.5' })).toMatchObject({ instantDamage: 8, durationH: 1.5 });
  expect(condSummary(condBody(c), { bois: 'Bois' })).toBe('Bois ×2 (à posséder) · objet n°5 ×1 porté (consommé) · -3 PV · -2 Agilité (définitif)');
});
test('plafond : nombre entier, pourcentage ≤ 100, aucun', () => {
  expect(capBody('count', '3.7')).toEqual({ mode: 'count', value: 3 }); expect(capBody('percent', '150')).toEqual({ mode: 'percent', value: 100 });
  expect(capBody('none', 5)).toEqual({ mode: 'none', value: null }); expect(capLabel('percent', '10')).toBe('10 % des joueurs max');
});
