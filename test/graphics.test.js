import { test, expect, beforeEach, afterEach } from 'vitest'; import fs from 'node:fs';
import MODELS from '../src/lib/hdModels.json'; import { gfx, setGfx, hdFile } from '../src/lib/graphics.js'; import { STRUCT } from '../src/lib/structureCatalog.js';
import { CREATURE } from '../src/lib/creatureCatalog.js'; import { LOOK_BY_KEY } from '../src/lib/heroLooks.js'; import { building } from '../src/three/entities.js';
const DECOR = ['nature', 'yggdrasil', 'sols_couleur', 'sols_normale', 'eau_normale'], store = {};
beforeEach(() => { globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } }; delete store.gfx; });
afterEach(() => { delete globalThis.localStorage; });
test('qualité : HD par défaut, choix gardé, valeur inconnue = HD ; sans stockage : HD, choix gardé pendant la visite', () => {
  expect(gfx()).toBe('hd'); setGfx('light'); expect(gfx()).toBe('light'); setGfx('ultra'); expect(gfx()).toBe('hd');
  delete globalThis.localStorage; expect(gfx()).toBe('hd'); setGfx('light'); expect(gfx()).toBe('light'); setGfx('hd'); expect(gfx()).toBe('hd');
});
test('fichier HD : seulement en mode HD et pour un design qui en a un', () => {
  setGfx('light'); expect(hdFile('capitale_human_1')).toBeNull(); setGfx('hd');
  expect(hdFile('capitale_human_1')).toBe(`/hd/${MODELS.capitale_human_1.f}`); expect(hdFile('inconnu')).toBeNull(); expect(hdFile(undefined)).toBeNull(); expect(hdFile('constructor')).toBeNull();
});
test('index HD : chaque fichier existe avec sa taille, pèse moins de 1 Mo, et sa clé est un design du jeu ; aucun fichier orphelin', () => {
  const dir = new URL('../public/hd/', import.meta.url);
  for (const [k, m] of Object.entries(MODELS)) { expect(fs.statSync(new URL(m.f, dir)).size, k).toBe(m.o); expect(m.o, k).toBeLessThan(1e6); expect(DECOR.includes(k) || k in STRUCT || k in CREATURE || k.replace(/^heros_/, '') in LOOK_BY_KEY, k).toBe(true); }
  expect(fs.readdirSync(dir).filter(f => f !== 'draco_decoder.js').sort()).toEqual(Object.values(MODELS).map(m => m.f).sort());
});
test('en Rapide, une structure garde son modèle léger', () => { setGfx('light'); const g = building({ building_model: 'capitale_human_1' }); expect(g.userData.design).toBe('capitale_human_1'); expect(g.userData.height).toBeGreaterThan(1); });
/** Contenu JSON d'un GLB (premier bloc). */
const glb = f => { const b = fs.readFileSync(new URL(`../public/hd/${f}`, import.meta.url)); expect(b.toString('latin1', 0, 4)).toBe('glTF'); return JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12))); };
test('êtres vivants HD : squelette, mouvements sur des os existants, assise des créatures, pièces de rang des héros ; aucune animation ni extension inconnue', () => {
  for (const [k, m] of Object.entries(MODELS)) { if (!m.f.endsWith('.glb')) continue; const j = glb(m.f), names = new Set(j.nodes.map(n => n.name));
    expect((j.extensionsRequired ?? []).filter(x => !['KHR_draco_mesh_compression', 'EXT_texture_webp'].includes(x)), k).toEqual([]);
    const hero = k.startsWith('heros_'); if (!hero && !(k in CREATURE)) continue;
    const x = j.nodes.find(n => n.name === 'squelette')?.extras; expect(x, k).toBeTruthy(); expect(j.skins.length, k).toBeGreaterThan(0);
    for (const l of ['mouv', 'marche', 'assis']) for (const [os, axe, ...v] of JSON.parse(x[l] ?? '[]')) { expect(names.has(os), `${k} ${l} ${os}`).toBe(true); expect(['x', 'y', 'z', 'py', 'sx', 'sy', 'sz', 'tour'], k).toContain(axe); expect(v.every(Number.isFinite), k).toBe(true); }
    if (hero) for (const r of ['rang_2_5', 'rang_3_5', 'rang_3_4', 'rang_5_5']) expect(names.has(r), `${k} ${r}`).toBe(true);
    else expect(JSON.parse(x.selle), k).toHaveLength(3); }
});
test('catalogue des scripts Blender (modeles/catalogue.json) identique à celui du jeu', async () => {
  const cat = JSON.parse(fs.readFileSync(new URL('../modeles/catalogue.json', import.meta.url))), { CREATURES } = await import('../src/lib/creatureCatalog.js'), { HERO_LOOKS } = await import('../src/lib/heroLooks.js');
  expect(cat.creatures).toEqual(CREATURES.map(({ key, hab, plan, c, p }) => ({ key, hab, plan, c, p }))); expect(cat.heros).toEqual(HERO_LOOKS);
});
test('chaque design du jeu a son modèle HD', () => {
  expect(Object.values(STRUCT).filter(d => !d.legacy && !MODELS[d.key]).map(d => d.key)).toEqual([]); expect(Object.keys(CREATURE).filter(k => !MODELS[k])).toEqual([]); expect(Object.keys(LOOK_BY_KEY).filter(k => !MODELS[`heros_${k}`])).toEqual([]);
});
