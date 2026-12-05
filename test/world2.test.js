import { test, expect } from 'vitest'; import { terrain, setWorld } from '../src/lib/terrain'; import { RESOURCES2, ZONES2, RES2_BY_ID, SIDES } from '../src/lib/resources2'; import { GROUPS } from '../src/lib/resources'; import { waterTint } from '../src/lib/world2';
test('monde 2 : terrain() par défaut suit setWorld et expose zone/ground pour le rendu', () => { setWorld(2); const t = terrain(75, 150); expect(t.zone).toBeTruthy(); expect(t.ground).toBeTypeOf('number'); expect(terrain(75, 150, 2)).toBe(t); setWorld(1); expect(terrain(75, 150).zone).toBeUndefined(); });
test('légende : chaque ressource du monde 2 a un groupe, un emplacement et un camp', () => { for (const r of RESOURCES2) { expect(GROUPS.some(g => g.id === r.group), r.id).toBe(true); expect(r.where.length).toBeGreaterThan(5); expect(SIDES[r.side]).toBeTruthy(); } });
test('chaque zone ne propose que des ressources du catalogue, poids = 100 %', () => { for (const z of ZONES2) { expect(z.res.reduce((a, e) => a + e[1], 0)).toBe(100); for (const [id] of z.res) expect(RES2_BY_ID[id], id).toBeTruthy(); } });
test('eau teintée selon la moitié', () => { expect(waterTint(2, 30)).not.toBe(waterTint(2, 270)); expect(waterTint(1, 30)).toBe(0x2a7fa3); });

// Carte globale (2026-12-05) : sans la carte des ressources, le monde 2 se peint par TYPE de case (comme le monde des Hommes),
// jamais par la couleur de zone qui trahirait ses ressources.
import { worldMapColor, COLORS } from '../src/lib/energy.js';
import { terrain as terrainAt } from '../src/lib/terrain.js';
test('carte globale du monde 2 : couleur du type de case, pas de la zone', () => {
  let n = 0;
  for (let x = 0; x < 200; x += 7) for (let y = 0; y < 200; y += 7) { const t = terrainAt(x, y, 2); if (t.ground == null) continue; n++;
    expect(worldMapColor(t)).toBe(COLORS[t.kind]); expect(Object.values(COLORS)).toContain(worldMapColor(t)); }
  expect(n).toBeGreaterThan(50);
});
