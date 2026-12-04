import { test, expect } from 'vitest';
import { dotChips, leftLabel } from '../src/lib/dots.js';
// Barre du haut : effets par heure en cours (montant, temps restant, origine).
test('dégâts / soin par heure et temps restant', () => {
  expect(leftLabel(6000)).toBe('1 h 40'); expect(leftLabel(7200)).toBe('2 h'); expect(leftLabel(30)).toBe('1 min');
  expect(dotChips([{ name: 'Brûlure', damage_per_h: 6, heal_per_h: 0, left_s: 6000 }])).toEqual([{ harm: true, v: '−6/h · 1 h 40', t: 'Brûlure : 6 dégâts par heure, encore 1 h 40' }]);
  expect(dotChips([{ name: 'Source', damage_per_h: 0, heal_per_h: 5, left_s: 1800 }])[0]).toMatchObject({ harm: false, v: '+5/h · 30 min' });
  expect(dotChips([{ name: 'Rien', damage_per_h: 0, heal_per_h: 0, left_s: 60 }])).toEqual([]);
});
