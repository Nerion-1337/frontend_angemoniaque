import { test, expect } from 'vitest';
import { summonDiff, SUMMON_FIELDS } from '../src/admin/players.js';
// Migration 56 : édition d'une invocation dans la fiche admin d'un joueur.
test('summonDiff : seuls les champs modifiés, entiers ≥ 0, nom non vide', () => {
  const o = { name: 'Loup', hp_current: 20, hp_max: 60, strength: 4 };
  expect(summonDiff(o, { ...o })).toEqual({});
  expect(summonDiff(o, { ...o, hp_current: '35.7', strength: '-3', hp_max: '' })).toEqual({ hp_current: 35, strength: 0 });
  expect(summonDiff(o, { ...o, name: '  Croc  ' })).toEqual({ name: 'Croc' });
  expect(summonDiff(o, { ...o, name: '   ' })).toEqual({});
  expect(SUMMON_FIELDS.map(([k]) => k)).toContain('magic_armor');
});
