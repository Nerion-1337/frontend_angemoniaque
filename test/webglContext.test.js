// Chaque rendu 3D libère son contexte WebGL en partant : sinon, au 16e ouvert, le navigateur coupe le plus ancien (le fond du jeu disparaît).
import { test, expect } from 'vitest'; import { readFileSync, readdirSync } from 'node:fs';
test('tout fichier qui crée un WebGLRenderer appelle forceContextLoss', () => {
  const dir = new URL('../src/', import.meta.url), files = readdirSync(dir, { recursive: true }).filter(f => /\.jsx?$/.test(f)).map(f => [f, readFileSync(new URL(f, dir), 'utf8')]).filter(([, s]) => s.includes('new THREE.WebGLRenderer('));
  expect(files.length).toBeGreaterThan(1); for (const [f, s] of files) expect(s.split('.forceContextLoss()').length, f).toBe(s.split('new THREE.WebGLRenderer(').length);
});
test('entité : toute différence d’apparence refait le modèle ; un déplacement ou une blessure, non', async () => {
  const { entityKey } = await import('../src/three/entities.js'), e = { kind: 'character', char_id: 4, name: 'Léa', race: 'angel', rank: 3, look: null, x: 1, y: 2, hp: 50 };
  expect(entityKey({ ...e, x: 9, hp: 3, flying: true })).toBe(entityKey(e));
  for (const c of [{ race: 'nephilim' }, { rank: 4 }, { look: 'x' }, { name: 'Lou' }, { mount_name: 'Loup' }, { char_id: 5 }]) expect(entityKey({ ...e, ...c })).not.toBe(entityKey(e));
  expect(entityKey({ kind: 'building', building_id: 1, building_model: 'tour_human_1' })).not.toBe(entityKey({ kind: 'building', building_id: 1, building_model: 'tour_human_2' }));
});
test('structure : sommet connu (l’occupant s’y tient), squelettes libérés avec leur copie', async () => {
  const src = f => readFileSync(new URL(`../src/three/${f}`, import.meta.url), 'utf8');
  expect(src('entities.js')).toMatch(/defineProperty\(wrap\.userData, 'height'/); expect(src('hd.js')).toMatch(/freeTree = .*skeleton\?\.dispose\(\)/); expect(src('scene.js')).toMatch(/webglcontextrestored/);
});
