import { test, expect } from 'vitest'; import { CHAPTERS } from '../src/components/Story.jsx';
test('histoire : chapitres uniques, chapitre des Portes et du Royaume des Morts, chaque chapitre (sauf l’épilogue) explique ce que c’est en jeu', () => {
  const ids = CHAPTERS.map(c => c.id); expect(new Set(ids).size).toBe(ids.length);
  expect(ids).toContain('portes'); expect(CHAPTERS.find(c => c.id === 'portes').game).toMatch(/Royaume des Morts/);
  for (const c of CHAPTERS.filter(c => c.id !== 'epilogue')) expect(c.game?.length).toBeGreaterThan(10);
});
