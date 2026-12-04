// Lot 4 : bâtiments (attaques possibles contre l'occupant, production fusionnée dans data).
import { test, expect } from 'vitest';
import { buildingBody, buildingDraft, groupDraft, activationBody, groupSummary } from '../src/admin/building.js';
import { FIELDS } from '../src/admin/entityFields.js';
test('buildingBody : occupant_attack complet, production fusionnée dans data sans perdre les autres clés', () => {
  const b = buildingBody({ name: 'Tour', data: { storage: { bois: 50 }, production: { old: 9 } } }, { occupant_attack: { melee: false }, production: { bois: '3', fer: 0 } });
  expect(b.occupant_attack).toEqual({ melee: false, ranged: true, spell: true });
  expect(b.data).toEqual({ storage: { bois: 50 }, production: { bois: 3, fer: 1 } });
  expect(buildingBody({ name: 'X' }, { production: {} }).data).toEqual({});
});
test('buildingDraft isole la production ; FIELDS : armure, armure magique, rareté, zone ; plus de « Type » ni de bonus généraux (sorts liés)', () => {
  expect(buildingDraft({ id: 1, data: { production: { bois: 2 } } }).production).toEqual({ bois: 2 });
  for (const k of ['armor', 'magic_armor', 'rarity', 'occupiable', 'bonus_radius']) expect(FIELDS.building.some(f => f[0] === k)).toBe(true);
  for (const k of ['kind', 'bonus_armor', 'bonus_see', 'bonus_range', 'bonus_magic_armor']) expect(FIELDS.building.some(f => f[0] === k)).toBe(false);
});
test('buildingBody : combinaisons de réparation (entiers ≥ 1, vides retirées) ; brouillon repris de la fiche (ancien objet = 1 combinaison)', () => {
  expect(buildingBody({ name: 'Tour' }, { repair: [{ bois: '12.7', pierre: 0 }, {}, { fer: 3 }] }).repair).toEqual([{ bois: 12, pierre: 1 }, { fer: 3 }]);
  expect(buildingBody({ name: 'Tour' }, {}).repair).toEqual([]);
  expect(buildingDraft({ repair: [{ bois: 5 }, { fer: 1 }] }).repair).toEqual([{ bois: 5 }, { fer: 1 }]);
  expect(buildingDraft({ repair: { bois: 5 } }).repair).toEqual([{ bois: 5 }]);
  expect(buildingDraft({}).repair).toEqual([]);
});
test('conditions : race actuelle et XP totale (accès aux races)', () => {
  const g = groupDraft({ races: ['demon'], minXp: 500 });
  expect(activationBody([{ ...g, minXp: '750.4' }]).groups[0]).toMatchObject({ races: ['demon'], minXp: 750 });
  expect(groupSummary({ races: ['demon', 'angel'], minXp: 10, items: [], resources: {} })).toBe('race : demon ou angel, 10 XP au total');
});
