import { test, expect } from 'vitest';
import { rankingQuery, guildSuggest } from '../src/lib/rankingQuery.js';
test('rankingQuery : page, sinon around, filtres non vides seulement', () => {
  expect(rankingQuery(null, null)).toBe('size=25&page=1');
  expect(rankingQuery(null, 'Ève', { race: 'demon', rank: '', guild: 'Les Lames' })).toBe('size=25&around=%C3%88ve&race=demon&guild=Les+Lames');
  expect(rankingQuery(3, 'x', { rank: 2, guild: '-' })).toBe('size=25&page=3&rank=2&guild=-');
  expect(rankingQuery(1, null, { race: ['human', 'demon'], rank: [1, 3], guild: '' })).toBe('size=25&page=1&race=human%2Cdemon&rank=1%2C3');
  expect(rankingQuery(1, null, { race: [], rank: [] })).toBe('size=25&page=1');
});
test('guildSuggest : 5 max, début de nom d’abord, sans accents ni casse', () => {
  const G = ['Les Lames', 'Lame d’Or', 'Éclats', 'Clan Lamentin', 'A', 'B', 'C', 'D'];
  expect(guildSuggest(G, '')).toEqual(['Les Lames', 'Lame d’Or', 'Éclats', 'Clan Lamentin', 'A']);
  expect(guildSuggest(G, 'lam')).toEqual(['Lame d’Or', 'Les Lames', 'Clan Lamentin']);
  expect(guildSuggest(G, 'ecl')).toEqual(['Éclats']);
});
