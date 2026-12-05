import { test, expect } from 'vitest';
import { wealthDraft, wealthDiff, STAT_KEYS } from '../src/admin/players.js';
// Onglet « Ressources & or » de la fiche joueur : brouillon et différence envoyée (seuls les champs changés ; ressources = contenu complet).
test('brouillon puis différence : or sur soi / coffre, ressources du sac / coffre', () => {
  const ch = { gold: 10, chest_gold: '300', resources: { bois: 4 }, chest_resources: {} }, f = wealthDraft(ch);
  expect(f).toEqual({ gold: 10, chest_gold: 300, resources: { bois: 4 }, chest_resources: {} });
  expect(wealthDiff(ch, f)).toEqual({});
  expect(wealthDiff(ch, { ...f, chest_gold: '450', gold: '-2' })).toEqual({ chest_gold: 450, gold: 0 });
  expect(wealthDiff(ch, { ...f, resources: { bois: '6', pierre: 2 } })).toEqual({ resources: { bois: 6, pierre: 2 } });
  expect(wealthDiff(ch, { ...f, resources: { bois: 0 } })).toEqual({ resources: {} });
  expect(wealthDiff(ch, { ...f, chest_resources: { fer: 0 } })).toEqual({});
  expect(wealthDiff(ch, { ...f, gold: '' })).toEqual({});
  expect(STAT_KEYS).not.toContain('gold');   // l'or se règle dans l'onglet « Ressources & or »
});
