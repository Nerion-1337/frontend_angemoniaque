// Coûts des objets portés et sort « Voler » (migration 9S).
import { test, expect } from 'vitest'; import { readFileSync } from 'node:fs';
import { costText, attackCost, gearPerHour } from '../src/lib/itemCosts.js'; import { itemBody } from '../src/admin/divine.js';
import { fxDraft, fxBody, fxSummary, flyOnly } from '../src/lib/spellFx.js'; import { cellSpells } from '../src/lib/cellSpells.js';
test('textes : par coup, par heure porté, attaque, barre', () => {
  expect([costText({}), costText({ divine_attack_cost: 5 }), costText({ divine_attack_cost: 5, energy_per_h: 2, divine_per_h: 1 }), costText({ divine_per_h: 3 })]).toEqual(['', '✦5 par coup', '✦5 par coup · ⚡2 et ✦1 par heure porté', '✦3 par heure porté']);
  expect([attackCost({ attack_cost: 7 }), attackCost({ attack_cost: 7, attack_divine: 3 })]).toEqual(['⚡7', '⚡7 ✦3']);
  expect(gearPerHour({ energy: 0, divine: 0 })).toBeNull(); expect(gearPerHour({ energy: 2, divine: 1 }).v).toBe('−2⚡ −1✦/h');
});
test('objet : vide = aucun ; par coup réservé aux armes ; rien sur un parchemin', () => {
  const f = { name: 'X', divine_attack_cost: '4', energy_per_h: '2', divine_per_h: '' };
  expect(itemBody({ ...f, slot: 'weapon' })).toMatchObject({ divine_attack_cost: 4, energy_per_h: 2, divine_per_h: 0 });
  expect(itemBody({ ...f, slot: 'chest' })).toMatchObject({ divine_attack_cost: 0, energy_per_h: 2 }); expect(itemBody({ ...f, slot: 'scroll' })).toMatchObject({ energy_per_h: 0 });
});
test('sort « Voler » : aller-retour du brouillon, résumé, proposé sur sa propre case seulement', () => {
  const b = fxBody({ ...fxDraft({}), flyOn: true }); expect(b.fly).toBe(true); expect(fxDraft(b).flyOn).toBe(true); expect(fxBody(fxDraft({}))).not.toHaveProperty('fly');
  expect(flyOnly(b)).toBe(true); expect(flyOnly({ fly: true, heal: 2 })).toBe(false); expect(fxSummary(b)).toMatch(/^décoller, ou se poser/); expect(fxSummary({ ...b, heal: 2 })).toMatch(/\+2 PV.*décoller/);
  const s = [{ id: 1, effects: b }]; expect(cellSpells(s, { dist: 0, self: true })).toHaveLength(1); expect(cellSpells(s, { dist: 1, entity: {} })).toHaveLength(0);
});
test('boutique : articles par pages, ouverte sur celle de l’article utilisé', () => {
  const s = readFileSync(new URL('../src/components/Shop.jsx', import.meta.url), 'utf8'); expect(s).toMatch(/const PER = 14/); expect(s).toMatch(/items\.slice\(\(cur - 1\) \* PER, cur \* PER\)/); expect(s).toMatch(/<Pager page=\{cur\}/);
});
