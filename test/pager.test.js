import { test, expect } from 'vitest'; import { readFileSync } from 'node:fs';
import { pagesOf, clampPage } from '../src/components/Pager.jsx';
test('pages : au moins 1 ; page saisie bornée, saisie vide ou invalide ignorée', () => {
  expect(pagesOf(0, 10)).toBe(1); expect(pagesOf(21, 10)).toBe(3); expect(pagesOf(undefined, 10)).toBe(1);
  expect(clampPage('7', 5)).toBe(5); expect(clampPage('0', 5)).toBe(1); expect(clampPage('3', 5)).toBe(3);
  expect(clampPage('', 5)).toBeNull(); expect(clampPage('  ', 5)).toBeNull();
});
test('une seule pagination dans tout le front : composant Pager partout, anciennes versions supprimées', () => {
  const read = f => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
  for (const f of ['components/Guild.jsx', 'components/Forum.jsx', 'components/Ranking.jsx', 'admin/PlayersTab.jsx', 'admin/Pick.jsx']) expect(read(f)).toMatch(/<Pager[ \n]/);
  expect(read('lib/forum.js')).not.toContain('export function pager'); expect(read('admin/players.js')).not.toContain('pageWindow');
  const css = read('styles.css'); for (const k of ['.pagenav', '.fo-pages', '.pickpg', '.admin .pager']) expect(css).not.toContain(k);
});
