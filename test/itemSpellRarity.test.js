// Phase 4 : onglets admin Objets & Sorts — sous-onglets par rareté, filtre par type
// d'équipement, paramètre « qui peut s'en équiper / l'apprendre » (usable_by).
import { test, expect } from 'vitest';
import fs from 'node:fs';

test('rarity.js : raretés réglables (lib/rarities.js), 5 kinds miroir du back (plus de « monture ») + badge vide = tout le monde', () => {
  const s = fs.readFileSync('src/admin/rarity.js', 'utf8');
  // Dépôt back cloné à côté (« back » ou « backend ») ; absent en CI : la comparaison croisée est sautée.
  const back = ['../back', '../backend'].map(d => `${d}/src/routes/admin/common.ts`).find(p => fs.existsSync(p));
  expect(s.includes("export { RARITIES, RARITY_LABEL } from '../lib/rarities.js'")).toBe(true);
  expect(s.includes("'humain', 'ange', 'demon', 'monstre', 'structure']")).toBe(true);
  if (back) expect(fs.readFileSync(back, 'utf8').includes("'humain', 'ange', 'demon', 'monstre', 'structure']")).toBe(true);
  expect(s.includes('Tout le monde')).toBe(true);
});

test('ItemsTab : sous-onglets par rareté (Divin = objets uniques) + filtre par type + usable_by', () => {
  const s = fs.readFileSync('src/admin/ItemsTab.jsx', 'utf8');
  expect(s.includes('RARITIES')).toBe(true);
  expect(s.includes('<Divine itemId={edit}')).toBe(true);                       // Divin : même formulaire + exemplaires uniques de l'objet
  expect(s.includes('divine_family')).toBe(true);                               // famille divine (relique / arcane / artefact / libre)
  expect(s.includes("Type d'équipement")).toBe(true);
  expect(s.includes('value="none"')).toBe(true);                                 // « sans type » dans le filtre
  expect(s.includes('Détenu par')).toBe(true);
  expect(s.includes('usable_by')).toBe(true);
  expect(s.includes('/admin/content/items')).toBe(true);
});

test('SpellsTab : sous-onglets par rareté + décompte apprenants + plafond + conditions (plus de genre ni de « qui peut l\'apprendre »)', () => {
  const s = fs.readFileSync('src/admin/SpellsTab.jsx', 'utf8');
  expect(s.includes('RARITIES')).toBe(true);
  expect(s.includes('Appris par')).toBe(true);
  expect(s.includes('usableBy')).toBe(false); expect(s.includes('capMode')).toBe(true); expect(s.includes('<Conditions')).toBe(true);
  expect(s.includes('/admin/content/spells')).toBe(true);
});

test('index : sections « Objets » et « Sorts » (plus d’« Objets & Divins »)', () => {
  const s = fs.readFileSync('src/admin/index.jsx', 'utf8');
  expect(s.includes("['item', 'Objets']")).toBe(true);
  expect(s.includes("['spell', 'Sorts']")).toBe(true);
  expect(s.includes("Objets & Divins")).toBe(false);
  expect(s.includes('<ItemsTab />')).toBe(true);
  expect(s.includes('<SpellsTab />')).toBe(true);
});
