import { test, expect } from 'vitest';
import { rankingQuery } from '../src/lib/rankingQuery.js';
test('rankingQuery : page, sinon around, filtres non vides seulement', () => {
  expect(rankingQuery(null, null)).toBe('size=25&page=1');
  expect(rankingQuery(null, 'Ève', { race: 'demon', rank: '', guild: 'Les Lames' })).toBe('size=25&around=%C3%88ve&race=demon&guild=Les+Lames');
  expect(rankingQuery(3, 'x', { rank: 2, guild: '-' })).toBe('size=25&page=3&rank=2&guild=-');
});
