import { test, expect } from 'vitest'; import { hourlyText, hourlyNow } from '../src/lib/hourly.js';
test('gains par heure : total, et détail quand plusieurs sources', () => {
  expect(hourlyText({ xp: 12, gold: 10, parts: [{ label: 'Rang', xp: 10, gold: 10 }, { label: 'Pactes', xp: 2, gold: 0 }] }, 'xp')).toBe('Gain : +12 XP / h (Rang +10, Pactes +2)');
  expect(hourlyText({ xp: 12, gold: 10, parts: [{ label: 'Rang', xp: 10, gold: 10 }, { label: 'Pactes', xp: 2, gold: 0 }] }, 'gold')).toBe('Gain : +10 or / h');
  expect(hourlyText(undefined, 'gold')).toBe('Gain : +0 or / h');
});
test('tutoriel : gains actuels par heure et par jour, avec leur origine', () => {
  expect(hourlyNow({ xp: 3, gold: 2, parts: [{ label: 'Rang', xp: 3, gold: 2 }] })).toBe('En ce moment, votre personnage gagne +3 XP et +2 or par heure, soit 72 XP et 48 or par jour (Rang : +3 XP, +2 or).');
  expect(hourlyNow(null)).toBe(null);
});
