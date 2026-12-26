import { test, expect } from 'vitest'; import fs from 'node:fs';
import { deleteAll, bulkLabel } from '../src/admin/bulkDelete.js';
// Suppression groupée de l'admin : un refus n'arrête pas les autres ; confirmation avec les noms.
test('deleteAll : un élément refusé est conservé avec sa raison, les suivants sont supprimés', async () => {
  const seen = [], r = await deleteAll([{ id: 1 }, { id: 2 }, { id: 3 }], async x => { if (x.id === 2) throw new Error('Objet détenu par des joueurs'); }, n => seen.push(n));
  expect(r.done.map(x => x.id)).toEqual([1, 3]); expect(r.failed).toEqual([{ row: { id: 2 }, error: 'Objet détenu par des joueurs' }]); expect(seen).toEqual([1, 2, 3]);
});
test('bulkLabel : nombre, noms (12 au plus), précision', () => {
  expect(bulkLabel(['A', 'B'], 'objet(s)', 'note')).toBe('2 objet(s) (note) :\n• A\n• B\n\nConfirmer');
  expect(bulkLabel(Array.from({ length: 15 }, (_, i) => `n${i}`), 'sort(s)')).toMatch(/… et 3 de plus/);
});
test('Objets, Sorts, Parchemins, Structures, Monstres : sélection multiple', () => {
  for (const f of ['ItemsTab', 'SpellsTab', 'ScrollsTab', 'StructuresTab', 'MonsterDetails']) { const s = fs.readFileSync(`src/admin/${f}.jsx`, 'utf8'); for (const k of ['useBulk(', '<BulkBar', '<BulkAll', '<BulkBox']) expect(s.includes(k), `${f} ${k}`).toBe(true); }
});
