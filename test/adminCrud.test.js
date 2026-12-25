import { test, expect } from 'vitest'; import fs from 'node:fs';
// Catalogues admin regroupés : logique commune (useCrud) et éléments d'interface partagés (ui.jsx), plus de copies à la main.
test('Objets, Sorts, Parchemins : useCrud + panneau Editor ; sous-onglets partagés (SubTabs / RarityTabs)', () => {
  for (const f of ['ItemsTab', 'SpellsTab', 'ScrollsTab']) {
    const s = fs.readFileSync(`src/admin/${f}.jsx`, 'utf8');
    expect(s.includes('useCrud('), f).toBe(true); expect(s.includes('<Editor'), f).toBe(true);
    expect(s.includes('editor apanel'), f).toBe(false); expect(s.includes('useDispatch'), f).toBe(false);
  }
  for (const f of ['ItemsTab', 'SpellsTab']) expect(fs.readFileSync(`src/admin/${f}.jsx`, 'utf8').includes('<RarityTabs'), f).toBe(true);
  for (const f of ['TilesTab', 'PactTab', 'MonsterDetails', 'StructuresTab', 'PlayersTab'])
    expect(fs.readFileSync(`src/admin/${f}.jsx`, 'utf8').includes('<SubTabs'), f).toBe(true);
});
