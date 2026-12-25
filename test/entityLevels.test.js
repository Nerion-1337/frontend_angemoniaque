import { describe, test, expect } from 'vitest';
import { levelXpBody } from '../src/admin/levels.js'; import { nextLevelLabel, canLevel, levelUpBody } from '../src/lib/entityLevels.js';
describe('niveaux (migration 81)', () => {
  test('admin : coût en XP entier ≥ 0', () => { expect(levelXpBody('12.7')).toEqual({ xpCost: 12 }); expect(levelXpBody('-4')).toEqual({ xpCost: 0 }); expect(levelXpBody('')).toEqual({ xpCost: 0 }); });
  test('jeu : bouton du niveau suivant', () => {
    expect(nextLevelLabel({ level: 3, xp: 40 })).toBe('Niveau 3 (40 XP)'); expect(nextLevelLabel(null)).toBeNull();
    expect(canLevel({ level: 2, xp: 40 }, 39)).toBe(false); expect(canLevel({ level: 2, xp: 40 }, '40')).toBe(true); expect(canLevel(null, 999)).toBe(false);
    expect(levelUpBody(5, 'item', 9)).toEqual({ characterId: 5, kind: 'item', id: 9 });
  });
});
