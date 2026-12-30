import { test, expect } from 'vitest';
import * as THREE from 'three';
import { STRUCTURES, STRUCT, FAMILIES, RACES, FACTORY_GROUPS, structureFor } from '../src/lib/structureCatalog.js';
import { SICONS, SICON, structIconKey } from '../src/lib/structureIcons.js';
import { buildStructure } from '../src/three/structures.js';
import { GROUPS } from '../src/lib/resources.js'; import HD from '../src/lib/hdModels.json';
// Designs de structures : 3 par famille et par race, usines : 3 par groupe de ressources et par race ; chaque design se construit,
// tient dans son emprise et s'anime ; choix automatique (rendus classiques) ; icônes.
const designs = STRUCTURES.filter(s => !s.legacy);
test('3 designs par famille et par race ; usines : 3 par ressource et par race ; clés valides et uniques', () => {
  for (const [race] of RACES) {
    for (const [fam, , names] of FAMILIES) if (names) expect(designs.filter(s => s.race === race && s.fam === fam).length, `${fam} ${race}`).toBe(3);
    for (const [g] of FACTORY_GROUPS) expect(designs.filter(s => s.race === race && s.fam === 'usine' && s.group === g).length, `usine ${g} ${race}`).toBe(3);
  }
  expect(designs.length).toBe(5 * 6 * 3 + 5 * 6 * 3); expect(RACES.map(r => r[0])).toEqual(['human', 'demon', 'angel', 'nephilim', 'spectre']);
  for (const s of designs) expect(HD[s.key], `modèle HD ${s.key}`).toBeTruthy();
  expect(new Set(STRUCTURES.map(s => s.key)).size).toBe(STRUCTURES.length);
  for (const s of STRUCTURES) { expect(s.key).toMatch(/^[a-z0-9_]{1,40}$/); expect(SICON[s.icon], `${s.key} → ${s.icon}`).toBeTruthy(); }
  expect(FACTORY_GROUPS.map(g => g[0]).sort()).toEqual(GROUPS.map(g => g.id).sort());   // un groupe d'usines par groupe de ressources
  expect(new Set(SICONS.map(i => i.key)).size).toBe(SICONS.length);
});
test('chaque design se construit, tient dans son emprise, a une hauteur et s’anime', () => {
  for (const D of designs) {
    const g = buildStructure(D), sz = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()), max = D.fam === 'capitale' ? 2.8 : 2.1;
    expect(Math.max(sz.x, sz.z), D.key).toBeLessThanOrEqual(max);
    expect(g.userData.height, D.key).toBeGreaterThan(0.5); expect(g.userData.height, D.key).toBeLessThan(4);
    expect(() => { g.userData.tick(0.4); g.userData.tick(2.9); }, D.key).not.toThrow();
  }
});
test('design automatique : choisi, sinon classique du type (capitale selon sa race) ; icône choisie, sinon du design', () => {
  expect(structureFor({ model: 'tour_demon_3', kind: 'wall' }).key).toBe('tour_demon_3');
  expect(structureFor({ model: 'inconnu', kind: 'tower' }).key).toBe('tower');
  expect(structureFor({ kind: 'capital', race: 'angel' }).key).toBe('capital_angel');
  expect(structureFor({ kind: 'capital', race: 'spectre' }).key).toBe('capitale_spectre_1'); expect(structureFor({ kind: 'capital', race: 'nephilim' }).key).toBe('capitale_nephilim_1');
  expect(structureFor({ kind: 'capital', race: 'nouvelle' }).key).toBe('capital_human');
  expect(structureFor({ kind: 'bizarre' }).key).toBe('wall');
  expect(STRUCT.usine_angel_eaux_1.name).toBe('Moulin à eau des Anges');
  expect(structIconKey({ icon: 'portail', model: 'tour_human_1' })).toBe('portail');
  expect(structIconKey({ icon: 'zzz', model: 'usine_human_bois_2' })).toBe('scierie');
  expect(structIconKey({ kind: 'door' })).toBe('porte');
});
