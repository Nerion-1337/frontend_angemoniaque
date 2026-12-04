import { test, expect } from 'vitest';
import { dotChip, leftLabel, shieldChip } from '../src/lib/dots.js';
// Barre du haut : un seul repère (total par heure, durée la plus longue), détail au survol.
test('un effet : montant par heure et temps restant', () => {
  expect(leftLabel(6000)).toBe('1 h 40'); expect(leftLabel(7200)).toBe('2 h'); expect(leftLabel(30)).toBe('1 min');
  expect(dotChip([{ name: 'Brûlure', damage_per_h: 6, heal_per_h: 0, left_s: 6000 }])).toEqual({ harm: true, v: '−6/h · 1 h 40', t: 'Brûlure : 6 dégâts par heure, encore 1 h 40' });
  expect(dotChip([])).toBeNull(); expect(dotChip([{ name: 'Rien', damage_per_h: 0, heal_per_h: 0, left_s: 60 }])).toBeNull();
});
test('plusieurs sorts : total, durée la plus longue, détail de chacun', () => {
  const c = dotChip([{ name: 'Brûlure', damage_per_h: 6, heal_per_h: 0, left_s: 3600 }, { name: 'Poison', damage_per_h: 2, heal_per_h: 0, left_s: 9000 }, { name: 'Source', damage_per_h: 0, heal_per_h: 3, left_s: 600 }]);
  expect(c.v).toBe('−8 +3/h · 2 h 30'); expect(c.harm).toBe(true);
  expect(c.t.split('\n')).toEqual(['Brûlure : 6 dégâts par heure, encore 1 h', 'Poison : 2 dégâts par heure, encore 2 h 30', 'Source : 3 PV rendus par heure, encore 10 min']);
});
// Bouclier : énergie / max, régénération, temps restant ; détail au survol.
test('bouclier : null sans bouclier', () => { expect(shieldChip([])).toBe(null); expect(shieldChip(undefined)).toBe(null); });
test('bouclier : total, régénération et temps restant', () => {
  const c = shieldChip([{ name: 'Égide', energy: 30, energy_max: 50, regen_per_h: 5, left_s: 7200 }]);
  expect(c.v).toBe('30/50 +5/h · 2 h'); expect(c.t).toContain('Égide : 30/50, +5/h, encore 2 h');
});
test('bouclier sans échéance : pas de durée', () => {
  const c = shieldChip([{ name: 'Mur', energy: 10, energy_max: 10, regen_per_h: 0, left_s: null }]);
  expect(c.v).toBe('10/10'); expect(c.t).toContain('sans régénération, sans fin');
});
