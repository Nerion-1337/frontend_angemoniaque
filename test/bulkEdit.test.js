import { test, expect } from 'vitest';
import { filterRes, toggleView, namesOf, resBulkDraft, resBulkOn, resBulkBody, resBulkWrong } from '../src/admin/bulkEdit.js'; import { groupDraft } from '../src/admin/building.js';
// Modification groupée de l'admin : prix des articles, réglages des ressources.
const L = [{ id: 'chene', name: 'Chêne', group: 'Bois' }, { id: 'pin', name: 'Pin', group: 'Bois' }, { id: 'fer', name: 'Fer', group: 'Métal' }];
test('recherche sans accents et par groupe', () => {
  expect(filterRes(L, 'CHENE ', '').map(r => r.id)).toEqual(['chene']); expect(filterRes(L, '', 'Bois').length).toBe(2); expect(filterRes(L, 'fer', 'Bois')).toEqual([]);
});
test('tout sélectionner : les lignes affichées seulement, les autres restent cochées', () => {
  const s = toggleView(new Set(['fer']), L.slice(0, 2)); expect([...s].sort()).toEqual(['chene', 'fer', 'pin']); expect([...toggleView(s, L.slice(0, 2))]).toEqual(['fer']);
});
test('noms : 12 au plus', () => { expect(namesOf(['A', 'B'])).toBe('A, B'); expect(namesOf(Array.from({ length: 15 }, (_, i) => `n${i}`))).toMatch(/et 3 de plus$/); });
test('ressources : seules les parties cochées partent', () => {
  const f = resBulkDraft(); expect(resBulkOn(f)).toBe(false); expect(resBulkBody(['pin'], f)).toEqual({ resources: ['pin'] });
  expect(resBulkBody(['pin'], { ...f, stackOn: true, stack: '50', cell: '9' })).toEqual({ resources: ['pin'], stackMax: 50 });
  expect(resBulkBody(['pin'], { ...f, cellOn: true, cell: '8', regen: '2' }).cell).toEqual({ cellStock: 8, regenPerH: 2 });
  expect(resBulkBody(['pin'], { ...f, cellOn: true, cell: '', regen: '2' }).cell).toEqual({ cellStock: null, regenPerH: 0 });
  expect(resBulkBody(['pin'], { ...f, rulesOn: true, groups: [{ ...groupDraft(), items: [{ itemId: 3, qty: 1 }] }] }).harvest.groups[0].items).toEqual([{ itemId: 3, qty: 1 }]);
});
test('ressources : refus avant envoi', () => {
  const f = { ...resBulkDraft(), stackOn: true }; expect(resBulkWrong(0, f)).toMatch(/au moins une/); expect(resBulkWrong(2, { ...f, stack: '' })).toMatch(/1 au minimum/); expect(resBulkWrong(2, f)).toBeNull();
});
