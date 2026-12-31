import { test, expect } from 'vitest'; import { wearText, wearToast } from '../src/lib/wear.js'; import { itemBody } from '../src/admin/divine.js';
test('usure : récoltes restantes, message quand l’outil se brise ou presque', () => {
  expect(wearText({ durability: 50, uses_left: 43 })).toBe('43 / 50 récoltes'); expect(wearText({ durability: 50 })).toBe('50 / 50 récoltes'); expect(wearText({ durability: null })).toBe(null);
  expect(wearToast([{ name: 'Hache', left: 30, broken: false }])).toBe(null); expect(wearToast([{ name: 'Hache', left: 1, broken: false }])).toBe('Hache : plus que 1 récolte');
  expect(wearToast([{ name: 'Hache', left: 0, broken: true }])).toMatch(/brisé/); expect(wearToast(undefined)).toBe(null);
});
test('admin : durabilité vide = inusable', () => { expect(itemBody({ name: 'x', durability: '' }).durability).toBe(null); expect(itemBody({ name: 'x', durability: 30 }).durability).toBe(30); });
