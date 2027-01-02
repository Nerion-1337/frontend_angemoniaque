// Chaque rendu 3D libère son contexte WebGL en partant : sinon, au 16e ouvert, le navigateur coupe le plus ancien (le fond du jeu disparaît).
import { test, expect } from 'vitest'; import { readFileSync, readdirSync } from 'node:fs';
test('tout fichier qui crée un WebGLRenderer appelle forceContextLoss', () => {
  const dir = new URL('../src/', import.meta.url), files = readdirSync(dir, { recursive: true }).filter(f => /\.jsx?$/.test(f)).map(f => [f, readFileSync(new URL(f, dir), 'utf8')]).filter(([, s]) => s.includes('new THREE.WebGLRenderer('));
  expect(files.length).toBeGreaterThan(1); for (const [f, s] of files) expect(s.split('.forceContextLoss()').length, f).toBe(s.split('new THREE.WebGLRenderer(').length);
});
