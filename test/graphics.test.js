import { test, expect, beforeEach, afterEach } from 'vitest'; import fs from 'node:fs';
import MODELS from '../src/lib/hdModels.json'; import { gfx, setGfx, hdFile } from '../src/lib/graphics.js'; import { STRUCT } from '../src/lib/structureCatalog.js';
import { CREATURE } from '../src/lib/creatureCatalog.js'; import { LOOK_BY_KEY } from '../src/lib/heroLooks.js'; import { building } from '../src/three/entities.js';
const DECOR = ['nature', 'yggdrasil', 'sols_couleur', 'sols_normale', 'eau_normale'], store = {};
beforeEach(() => { globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } }; delete store.gfx; });
afterEach(() => { delete globalThis.localStorage; });
test('qualité : Rapide par défaut, choix gardé, valeur inconnue = Rapide ; sans stockage = Rapide', () => {
  expect(gfx()).toBe('light'); setGfx('hd'); expect(gfx()).toBe('hd'); setGfx('ultra'); expect(gfx()).toBe('light');
  delete globalThis.localStorage; expect(gfx()).toBe('light'); expect(() => setGfx('hd')).not.toThrow();
});
test('fichier HD : seulement en mode HD et pour un design qui en a un', () => {
  expect(hdFile('capitale_human_1')).toBeNull(); setGfx('hd');
  expect(hdFile('capitale_human_1')).toBe(`/hd/${MODELS.capitale_human_1.f}`); expect(hdFile('inconnu')).toBeNull(); expect(hdFile(undefined)).toBeNull(); expect(hdFile('constructor')).toBeNull();
});
test('index HD : chaque fichier existe avec sa taille, pèse moins de 1 Mo, et sa clé est un design du jeu ; aucun fichier orphelin', () => {
  const dir = new URL('../public/hd/', import.meta.url);
  for (const [k, m] of Object.entries(MODELS)) { expect(fs.statSync(new URL(m.f, dir)).size, k).toBe(m.o); expect(m.o, k).toBeLessThan(1e6); expect(DECOR.includes(k) || k in STRUCT || k in CREATURE || k.replace(/^heros_/, '') in LOOK_BY_KEY, k).toBe(true); }
  expect(fs.readdirSync(dir).filter(f => f !== 'draco_decoder.js').sort()).toEqual(Object.values(MODELS).map(m => m.f).sort());
});
test('en Rapide, une structure garde son modèle léger', () => { const g = building({ building_model: 'capitale_human_1' }); expect(g.userData.design).toBe('capitale_human_1'); expect(g.userData.height).toBeGreaterThan(1); });
