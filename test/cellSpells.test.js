import { test, expect } from 'vitest';
import { cellSpells } from '../src/lib/cellSpells.js';
// Fiche de case : sorts proposés selon la case (vide / occupée), la distance et la portée (moteur v2 : portée 0 = soi-même).
const S = (id, effects, extra = {}) => ({ id, name: `s${id}`, effects, cooldown_left_s: 0, ...extra });
const spells = [
  S(1, { target: 'single', range: 3, damage: 10 }),                       // trait : une cible
  S(2, { target: 'area', range: 5, radius: 2, damage: 8 }),               // zone : même sur case vide
  S(3, { range: 2, summon: { kind: 'monster', refId: 7 } }),              // invocation à distance
  S(4, { target: 'single', range: 0, heal: 5 }),                          // soi-même : seulement sur sa propre case
  S(5, { target: 'self', heal: 5 }),                                      // ancien « soi-même » : idem
  S(7, { target: 'single', range: 2, affects: 'allies', heal: 5 }),       // soin d'un allié : aussi sur soi (sa case)
  S(6, {}),                                                               // aucun effet
  S(8, { summon: { kind: 'item', refId: 1 } }),                           // objet : rien à viser
];
const ids = r => r.map(x => [x.spell.id, x.why ?? 'ok']);
test('case vide : zone et invocation (à portée), jamais un sort à cible unique', () => {
  expect(ids(cellSpells(spells, { dist: 2, entity: null }))).toEqual([[2, 'ok'], [3, 'ok']]);
  expect(ids(cellSpells(spells, { dist: 4, entity: null }))).toEqual([[2, 'ok'], [3, 'hors de portée (2)']]);
});
test('case occupée par un adversaire : cible unique et zone, pas d\'invocation', () => {
  expect(ids(cellSpells(spells, { dist: 3, entity: { kind: 'monster' } }))).toEqual([[1, 'ok'], [2, 'ok'], [7, 'hors de portée (2)']]);
  expect(ids(cellSpells(spells, { dist: 5, entity: { kind: 'monster' } }))).toEqual([[1, 'hors de portée (3)'], [2, 'ok'], [7, 'hors de portée (2)']]);
});
test('sa propre case et recharge', () => {
  // sa case : sorts sur soi-même, de zone, et à cible unique sur les alliés ; jamais un sort offensif à cible unique ni une invocation
  expect(cellSpells(spells, { dist: 0, entity: null, self: true }).map(x => x.spell.id)).toEqual([2, 4, 5, 7]);
  expect(cellSpells([S(9, { target: 'area', range: 3 }, { cooldown_left_s: 60 })], { dist: 1, entity: null })[0].why).toBe('en recharge');
});
test('sort réservé à une autre race : montré, avec la raison', () => { expect(cellSpells([S(1, { target: 'single', range: 3, damage: 1 }, { reserved: true })], { dist: 1, entity: { kind: 'monster' } })[0].why).toMatch(/réservé/); });
