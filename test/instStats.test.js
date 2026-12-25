import { describe, test, expect } from 'vitest';
import { INST_STATS, instStatsBody } from '../src/admin/monsterDetails.js';
describe('caractéristiques d\'un monstre posé', () => {
  test('toutes envoyées, entières et positives, vide = 0', () => {
    const b = instStatsBody({ hp_max: '120', strength: '7.8', armor: '-3', see: '' });
    expect(Object.keys(b)).toEqual(INST_STATS.map(([k]) => k));
    expect(b).toMatchObject({ hp_max: 120, strength: 7, armor: 0, see: 0, divine_energy_max: 0 });
  });
});
import { MONSTER_GROUPS } from '../src/admin/monsterDetails.js'; import { FIELDS } from '../src/admin/entityFields.js';
test('fiche du type : groupe Expérience (migration 80), énergie divine et invocation unique (79), tous décrits', () => {
  const g = Object.fromEntries(MONSTER_GROUPS);
  expect(g['Expérience (une fois invoqué)']).toEqual(['xp_enabled', 'xp_per_h', 'xp_unarmed', 'xp_keep']);
  expect(g['Vie et énergie']).toContain('divine_energy_max'); expect(g['Invocation et monte']).toContain('summon_unique');
  const known = new Set(FIELDS.monster.map(([k]) => k)); for (const k of MONSTER_GROUPS.flatMap(([, ks]) => ks)) expect(known.has(k), k).toBe(true);
});
import { isDark } from '../src/lib/raceColors.js';
test('pastille de race : couleur très sombre détectée (contour pâle)', () => { expect(isDark('#18181f')).toBe(true); expect(isDark('#292929')).toBe(true); expect(isDark('#d9b47a')).toBe(false); expect(isDark(undefined)).toBe(false); });
