import { test, expect } from 'vitest'; import { orderKeys, moveKey } from '../src/admin/navOrder.js';
test('menu admin : ordre enregistré appliqué, sections inconnues ignorées, nouvelles ajoutées ; déplacement', () => {
  const keys = ['a', 'b', 'c', 'd'];
  expect(orderKeys(keys, null)).toEqual(keys);
  expect(orderKeys(keys, ['c', 'zz', 'a', 'c'])).toEqual(['c', 'a', 'b', 'd']);
  expect(moveKey(['a', 'b', 'c', 'd'], 'a', 'c')).toEqual(['b', 'c', 'a', 'd']);
  expect(moveKey(['a', 'b', 'c', 'd'], 'd', 'b')).toEqual(['a', 'd', 'b', 'c']);
  expect(moveKey(['a', 'b'], 'a', 'x')).toEqual(['a', 'b']);
});
