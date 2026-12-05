import { test, expect } from 'vitest'; import { hourlyText } from '../src/lib/hourly.js';
test('gains par heure : total, et détail quand plusieurs sources', () => {
  expect(hourlyText({ xp: 12, gold: 10, parts: [{ label: 'Rang', xp: 10, gold: 10 }, { label: 'Pactes', xp: 2, gold: 0 }] }, 'xp')).toBe('Gain : +12 XP / h (Rang +10, Pactes +2)');
  expect(hourlyText({ xp: 12, gold: 10, parts: [{ label: 'Rang', xp: 10, gold: 10 }, { label: 'Pactes', xp: 2, gold: 0 }] }, 'gold')).toBe('Gain : +10 or / h');
  expect(hourlyText(undefined, 'gold')).toBe('Gain : +0 or / h');
});
