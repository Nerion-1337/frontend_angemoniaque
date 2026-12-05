// Logo / favicon : chaque fichier cité par index.html et le manifeste existe dans public/ (servi à la racine par Vite et nginx).
import { test, expect } from 'vitest'; import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname, html = fs.readFileSync(root + 'index.html', 'utf8');
test('icônes du site présentes', () => {
  const man = JSON.parse(fs.readFileSync(root + 'public/site.webmanifest', 'utf8'));
  const refs = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon|manifest)" href="\/([^"]+)"/g)].map(m => m[1]).concat(man.icons.map(i => i.src.slice(1)));
  expect(refs.length).toBeGreaterThanOrEqual(7);
  expect(refs.filter(f => !fs.existsSync(root + 'public/' + f))).toEqual([]);
  expect(man.icons.some(i => i.purpose === 'maskable')).toBe(true);
});
