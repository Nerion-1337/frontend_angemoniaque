// Phase 4 : onglets admin Objets & Sorts — sous-onglets par rareté, filtre par type
// d'équipement, paramètre « qui peut s'en équiper / l'apprendre » (usable_by).
import { test, expect } from 'vitest';
import fs from 'node:fs';
import { usableBadge, raceTabs, inRaceTab } from '../src/admin/rarity.js'; import { FIELDS } from '../src/admin/entityFields.js'; import { INST_STATS, MONSTER_GROUPS } from '../src/admin/monsterDetails.js';

test('qui peut s’en servir : aucune liste de races en dur, badge, sous-onglets par race', () => {
  const s = fs.readFileSync('src/admin/rarity.js', 'utf8');
  expect(s.includes("export { RARITIES, RARITY_LABEL } from '../lib/rarities.js'")).toBe(true); expect(s).not.toMatch(/'(humain|human|ange|angel|demon)'/);
  expect(usableBadge([])).toBe('Tout le monde'); expect(usableBadge('["spectre","monstre"]')).toBe('Spectre, Monstre'); expect(usableBadge(['nouvelle'])).toBe('nouvelle');
  expect(raceTabs([['spectre', 'Spectres']]).map(t => t[0])).toEqual(['', '-', 'spectre']);
  expect(inRaceTab('', ['angel'])).toBe(true); expect(inRaceTab('-', ['angel'])).toBe(false); expect(inRaceTab('-', [])).toBe(true); expect(inRaceTab('angel', ['angel', 'demon'])).toBe(true); expect(inRaceTab('angel', null)).toBe(false);
  for (const f of ['ItemsTab', 'SpellsTab', 'ScrollsTab', 'MonsterDetails']) expect(fs.readFileSync(`src/admin/${f}.jsx`, 'utf8').includes('<RaceTabs'), f).toBe(true);
});
test('nouveau type de monstre : un seul champ de PV (PV max) ; le monstre posé garde PV et PV max', () => {
  expect(FIELDS.monster.some(f => f[0] === 'hp_current')).toBe(false); expect(FIELDS.monster.some(f => f[0] === 'hp_max')).toBe(true); expect(INST_STATS.some(f => f[0] === 'hp_current')).toBe(true);
  for (const k of MONSTER_GROUPS.flatMap(g => g[1])) expect(FIELDS.monster.some(f => f[0] === k), k).toBe(true);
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

test('SpellsTab : sous-onglets par rareté + décompte apprenants + plafond + conditions + « qui peut l\'utiliser »', () => {
  const s = fs.readFileSync('src/admin/SpellsTab.jsx', 'utf8');
  expect(s.includes('RARITIES')).toBe(true);
  expect(s.includes('Appris par')).toBe(true);
  expect(s.includes('usableBy')).toBe(true); expect(s.includes('capMode')).toBe(true); expect(s.includes('<Conditions')).toBe(true);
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
