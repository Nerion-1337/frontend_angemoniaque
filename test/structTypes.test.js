import { describe, test, expect } from 'vitest';
import { isTypeRow, changedOnly, buildingBody, buildingDraft, structKind, slotTierPrices } from '../src/admin/building';
// Lot du 2026-11-28 (3, migration 50) : types de structures / structures posées, réglages du coffre de la capitale.
describe('Types de structures, coffre', () => {
  test('liste « Types » : types et modèles sans position ; le reste est « Sur les cartes »', () => {
    expect([{ is_type: true }, { map_id: null }, { map_id: 1, type_id: 2 }, { map_id: null, home: { map: 1 } }, { map_id: null, type_id: 3 }].map(isTypeRow)).toEqual([true, true, false, false, false]);
  });
  test('structure posée : seules les valeurs modifiées partent (le reste suit le type)', () => {
    expect(changedOnly({ armor: 5, structure: 300, name: 'A', data: { race: 'human' }, kind: 'capital', model: null }, { armor: 5, structure: '200', name: 'A', data: { race: 'human' }, kind: 'capital', model: null }))
      .toEqual({ structure: 300 });
  });
  test('capitale : or par emplacement et coût (0 permis), race ; vides retirés', () => {
    const det = { kind: 'capital', data: { race: 'human', chestStart: 10 } }, dr = buildingDraft(det);
    expect(dr).toMatchObject({ race: 'human', goldPerSlot: '', slotCost: '' });
    expect(buildingBody({}, { ...dr, goldPerSlot: '1000', slotCost: '0', slotStep: '5', slotMultis: ['1', '2.5', ''] }).data).toEqual({ race: 'human', chestStart: 10, goldPerSlot: 1000, slotCost: 0, slotStep: 5, slotMultis: [1, 2.5] });
    expect(buildingBody({}, { ...dr, race: '' }).data).toEqual({ chestStart: 10, slotMultis: [1] });
    expect(slotTierPrices('500', [1, 2, 3])).toEqual([500, 1000, 1500]); expect(slotTierPrices('', [])).toEqual([500]);
  });
  test('bonus de structure sans effet : ni occupable ni rayon', () => {
    // genre interne (plus de champ « Type ») : capitale de race cochée, sinon la famille du design, sinon le genre actuel
    expect(structKind({ capital: true }, 'tour')).toBe('capital'); expect(structKind({ kind: 'capital' }, 'portail')).toBe('portal');
    expect(structKind({ kind: 'capital' })).toBe('hall'); expect(structKind({ kind: 'door' })).toBe('door'); expect(structKind({}, 'obelisque')).toBe('totem'); expect(structKind({})).toBe('tower');
  });
});
