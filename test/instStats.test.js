import { describe, test, expect } from 'vitest';
import { INST_STATS, instStatsBody } from '../src/admin/monsterDetails.js';
describe('caractéristiques d\'un monstre posé', () => {
  test('toutes envoyées, entières et positives, vide = 0', () => {
    const b = instStatsBody({ hp_max: '120', strength: '7.8', armor: '-3', see: '' });
    expect(Object.keys(b)).toEqual(INST_STATS.map(([k]) => k));
    expect(b).toMatchObject({ hp_max: 120, strength: 7, armor: 0, see: 0, divine_energy_max: 0 });
  });
});
