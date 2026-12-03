import { test, expect } from 'vitest'; import { fitSize, ATTEMPTS, MAX_BYTES, MAX_IMAGES } from '../src/lib/compressImage.js';
test('compression des images de signalement : 3 images, 2 Mo, grand côté réduit, essais du plus fidèle au plus léger', () => {
  expect(MAX_IMAGES).toBe(3); expect(MAX_BYTES).toBe(2 * 1024 * 1024);
  expect(fitSize(3840, 2160, 1920)).toEqual({ w: 1920, h: 1080 }); expect(fitSize(800, 600, 1920)).toEqual({ w: 800, h: 600 });
  expect(fitSize(1000, 4000, 800)).toEqual({ w: 200, h: 800 });
  expect(ATTEMPTS[0]).toEqual({ max: 1920, q: 0.85 }); expect(ATTEMPTS.at(-1)).toEqual({ max: 800, q: 0.55 });
});
