// Conditions de passage de rang (admin) : deux voies indépendantes, définitive et temporaire.
import { test, expect } from 'vitest';
import { rankRows, condText } from '../src/lib/rankUp.js';
import { capDraft, capBody, capLabel, capError } from '../src/admin/rankCap.js';
import { reqDraft, reqBody, reqSummary } from '../src/admin/rankReq.js';
test('voies décochées → null ; cochées → entiers bornés, objets sans id retirés ; les deux à la fois', () => {
  expect(reqBody(reqDraft({}))).toEqual({ permanent: null, temporary: null });
  const d = reqDraft({});
  d.permanent = { ...d.permanent, on: true, items: [{ itemId: '4', qty: '0' }, { itemId: '', qty: 2 }], energyCost: '-1', divineEnergyCost: '7' };
  d.temporary = { ...d.temporary, on: true, resources: { bois: '3' }, durationH: '0', consume: false };
  expect(reqBody(d)).toEqual({
    permanent: { items: [{ itemId: 4, qty: 1 }], resources: {}, energyCost: 0, divineEnergyCost: 7, consume: true, previousRank: true, holdItems: [], spellId: null, spellMinutes: 5 },
    temporary: { items: [], resources: { bois: 3 }, energyCost: 0, divineEnergyCost: 0, consume: false, previousRank: true, holdItems: [], spellId: null, spellMinutes: 5, durationH: 1 } });
});
test('brouillon depuis l\'API et résumé', () => {
  const r = { permanent: { items: [{ itemId: 1, qty: 2 }], resources: { a: 1 }, energyCost: 5, consume: true }, temporary: { items: [], resources: {}, energyCost: 0, consume: false, durationH: 24 } };
  const d = reqDraft(r);
  expect([d.permanent.on, d.temporary.on, d.temporary.durationH]).toEqual([true, true, 24]);
  expect(reqSummary(r)).toBe('définitif (2 objet(s), 1 ressource(s), ⚡5, consommés) · temporaire 24 h (non consommés)');
  expect(reqSummary({})).toBe('');
});
test('rang précédent facultatif, objets à posséder, sort juste avant : corps, brouillon et résumé', () => {
  const d = reqDraft({});
  d.permanent = { ...d.permanent, on: true, previousRank: false, holdItems: [{ itemId: '9', qty: '2' }, { itemId: '', qty: 1 }], spellId: '3', spellMinutes: '0' };
  const b = reqBody(d);
  expect(b.permanent).toMatchObject({ previousRank: false, holdItems: [{ itemId: 9, qty: 2 }], spellId: 3, spellMinutes: 1 });
  expect(reqDraft(b).permanent).toMatchObject({ on: true, previousRank: false, spellId: 3 });
  expect(reqSummary(b)).toBe('définitif (2 à posséder, sort juste avant, sans le rang précédent, consommés)');
});
test('en jeu : une ligne par rang et par voie, conditions avec les noms', () => {
  const c = { items: [{ itemId: 1, qty: 2 }], resources: { bois: 3 }, holdItems: [{ itemId: 9, qty: 1 }], spellId: 3, energyCost: 5 };
  const r = { names: { items: { 1: 'Relique', 9: 'Faux' }, spells: { 3: 'Trépas' }, resources: { bois: 'Bois' } }, options: [
    { next: { id: 1, name: 'A' }, requirements: { permanent: c, temporary: c }, missing: { permanent: ['x'], temporary: [] } }, { next: { id: 2, name: 'B' }, requirements: { permanent: null, temporary: c }, missing: { temporary: [] } }, { next: { id: 3 }, requirements: null }] };
  expect(rankRows(r).map(x => [x.next.id, x.mode, x.miss.length])).toEqual([[1, 'permanent', 1], [1, 'temporary', 0], [2, 'temporary', 0]]);
  expect(condText(c, 0, r.names)).toBe('Relique ×2, Bois ×3, ⚡5, posséder Faux ×1, lancer « Trépas » juste avant');
});
test('capacité d\'un rang : % ou quantité fixe', () => {
  expect(capDraft({ max_population_percent: '0.1' })).toEqual({ unit: 'percent', value: 0.1, races: [] });
  expect(capDraft({ max_population_percent: '50', max_population_count: 3 })).toEqual({ unit: 'count', value: 3, races: [] });
  expect(capBody({ unit: 'count', value: '2.7' })).toEqual({ max_population_count: 2 });
  expect(capBody({ unit: 'percent', value: '140' })).toEqual({ max_population_count: null, max_population_races: null, max_population_percent: 100 });
  expect([capLabel({ max_population_percent: '0.1' }), capLabel({ max_population_count: 1 }), capLabel({ max_population_count: 4 })]).toEqual(['0.1 % des joueurs', '1 place', '4 places']);
});
test('capacité en % d\'une ou plusieurs races', () => {
  const s = { max_population_percent: '20', max_population_races: ['angel', 'demon'], places: 3, places_used: 1 }, d = capDraft(s);
  expect(d).toEqual({ unit: 'races', value: 20, races: ['angel', 'demon'] });
  expect(capBody(d)).toEqual({ max_population_count: null, max_population_races: ['angel', 'demon'], max_population_percent: 20 });
  expect(capBody({ ...d, unit: 'percent' }).max_population_races).toBeNull();
  expect([capError(d), capError({ ...d, races: [] }), capError({ unit: 'percent', value: 5, races: [] })]).toEqual([null, 'capacité : cochez au moins une race', null]);
  expect(capLabel(s)).toBe('20 % des Anges et Démons (1 occupée sur 3)');
});
