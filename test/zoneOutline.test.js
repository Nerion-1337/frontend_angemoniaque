import { test, expect } from 'vitest';
import { zoneEdges } from '../src/lib/zoneOutline.js';
test('contour : 4 × (2r+1) segments sur le bord extérieur', () => {
  const e = zoneEdges(10, 10, 2); expect(e).toHaveLength(20);
  expect(e[0]).toEqual([7.5, 7.5, 8.5, 7.5, 8, 8]);
  for (const [x1, z1, x2, z2] of e) expect([x1, z1, x2, z2].every(v => v >= 7.5 && v <= 12.5)).toBe(true);
  expect(zoneEdges(0, 0, 0)).toHaveLength(4);
});
