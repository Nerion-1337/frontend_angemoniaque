import { test, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { raceOptions, plural, applyRaceColors, RACE_PLURAL } from '../src/lib/raceColors.js';
import { accessBadges } from '../src/lib/forum.js';
// Races des formulaires de l'admin : toujours celles de la base (une race ajoutée dans « Races & rangs » apparaît d'elle-même).
test('raceOptions : une option par race de la base, au pluriel ; une race cochée puis désactivée reste décochable', () => {
  const list = [{ key: 'human', name: 'Humain' }, { key: 'spectre', name: 'Spectre' }, { key: 'elfe', name: 'Elfe' }];
  expect(raceOptions(list)).toEqual([['human', 'Humains'], ['spectre', 'Spectres'], ['elfe', 'Elfes']]);
  expect(raceOptions(list, ['spectre', 'demon', 'disparue', undefined]).slice(3)).toEqual([['demon', 'Démons'], ['disparue', 'disparue']]);
  expect(plural('Humains')).toBe('Humains');
});
test('race ajoutée en admin : son nom apparaît aussi dans les badges du forum', () => {
  globalThis.document ??= { getElementById: () => ({}) };
  applyRaceColors([{ key: 'elfe', name: 'Elfe', color: '#00ff00' }]);
  expect(RACE_PLURAL.elfe).toBe('Elfes');
  expect(accessBadges({ read_access: 'members', post_access: 'members', races: ['elfe', 'spectre'], min_rank: 1 })[1][0]).toBe('Elfes, Spectres');
});
test('aucun formulaire de l’admin n’écrit la liste des races en dur', () => {
  const dir = new URL('../src/admin/', import.meta.url);
  // entityFields.js : mondes reliés par les portes (Hommes, Démons, Anges, Morts), pas des races
  const bad = readdirSync(dir).filter(f => /\.jsx?$/.test(f) && f !== 'entityFields.js' && /\['(human|demon|angel|nephilim)', '[A-ZÀ-Ý]/.test(readFileSync(new URL(f, dir), 'utf8')));
  expect(bad).toEqual([]);
});
