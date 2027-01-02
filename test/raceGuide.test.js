import { test, expect } from 'vitest'; import { readFileSync } from 'node:fs';
import { statMax, barPct, placesText, limited, sensText, entryText, accent, guideDraft, toggle } from '../src/lib/raceGuide.js'; import { forumRoute } from '../src/lib/forum.js';
test('#races : rubrique à part, à côté du classement', () => {
  expect(forumRoute('#races')).toEqual({ view: 'races' });
  const f = readFileSync(new URL('../src/components/Forum.jsx', import.meta.url), 'utf8'); expect(f.indexOf("go('#races')")).toBeGreaterThan(f.indexOf("go('#classement')")); expect(f.indexOf("go('#races')")).toBeLessThan(f.indexOf("go('#legal/cgu')"));
});
test('barres : maximum visible toutes races confondues, caractéristiques masquées ignorées', () => {
  const m = statMax([{ ranks: [{ stats: { hp_max: 100 } }, {}] }, { ranks: [{ stats: { hp_max: 5000 } }] }]); expect(m.hp_max).toBe(5000); expect(m.see).toBe(1);
  expect(barPct(5000, 5000)).toBe(100); expect(barPct(100, 5000)).toBe(14); expect(barPct(0, 10)).toBe(0); expect(barPct(1, 1e6)).toBe(3);
});
test('textes : places, dégâts reçus, accès, couleur lisible', () => {
  expect([{ count: 1 }, { count: 4 }, { count: 0 }, { percent: 100 }, { percent: 0.1 }, undefined].map(placesText)).toEqual(['Une seule place', '4 places', 'Fermé', 'Ouvert à tous', '0,1 % des joueurs au plus', null]);
  expect([{ percent: 20, races: ['Ange', 'Démon'] }, { percent: 100, races: [null] }].map(placesText)).toEqual(['20 % des Anges et Démons au plus', '100 % des races secrètes au plus']);
  expect([undefined, { percent: 100 }, { percent: 100, races: ['Ange'] }, { percent: 5 }, { count: 2 }].map(limited)).toEqual([false, false, true, true, true]);
  expect([100, 50, 150, 0].map(sensText)).toEqual(['normaux', '50 % de moins', '50 % de plus', 'aucun']);
  expect(entryText({ selectable: true, perAccount: 3 })).toMatch(/3 par compte/); expect(entryText({ selectable: false, access: [{}] })).toMatch(/transformation/); expect(entryText({ selectable: false, access: [] })).toMatch(/Aucune voie/);
  expect(accent('#292929')).toBe('#9aa3b5'); expect(accent('#ec623c')).toBe('#ec623c'); expect(accent(null)).toMatch(/^#/);
});
test('admin : brouillon de la présentation', () => {
  expect(guideDraft({ guide_text: 'x', guide_hide: ['req'], ranks: [{ id: 4, guide_hide: ['stats'] }, { id: 5 }] })).toEqual({ text: 'x', hide: ['req'], ranks: { 4: ['stats'], 5: [] } });
  expect(toggle(['a'], 'a')).toEqual([]); expect(toggle(['a'], 'b')).toEqual(['a', 'b']);
});
test('menu « Le jeu » : mêmes rubriques, dans le même ordre que la barre du haut', () => {
  const order = (f, re) => [...readFileSync(new URL(f, import.meta.url), 'utf8').matchAll(re)].map(m => m[1].split('/')[0]);
  const top = order('../src/components/Forum.jsx', /<button className=\{.*?go\('#([^']+)'\)\}\s*aria-label/g); expect(top).toEqual(['histoire', 'forum', 'classement', 'races', 'legal', 'forum']);
  expect(order('../src/components/GameLinks.jsx', /acc-card link" href="#([^"]+)"/g).slice(0, 6)).toEqual(top);
});
