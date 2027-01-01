// Monstres en nombre : création aléatoire, réglages d'un groupe, réglages du type appliqués aux monstres posés.
import { test, expect } from 'vitest'; import fs from 'node:fs';
import { genDraft, genWrong, genBody, genDone, genZoneLabel, groupDraft, groupBody, GROUP_STATS, applyLabel, applyValue, applyTargets } from '../src/admin/monsterGroup.js'; import { placeBody } from '../src/admin/monsterDetails.js';
const g = { name: 'Meute', mixed: ['strength', 'respawn_limits', 'ai_flee'], common: { respawn: true, reincarnate_delay_h: 6, hp_max: 100, ai_enabled: true, ai_mode: 'rules', ai_berserk_when: [], ai_aggro: 4, ai_combat: null } };
test('création : motifs de refus, corps envoyé, bilan', () => {
  const f = genDraft(); expect(genWrong(f)).toMatch(/type/); f.types = [7]; expect(genWrong(f)).toMatch(/zone/); f.zones = [{ mapId: 1 }]; expect(genWrong({ ...f, count: 501 })).toMatch(/500/); expect(genWrong(f)).toBeNull();
  expect(genBody({ ...f, count: '12', delay: '', groupName: ' Loups ' })).toEqual({ monsterIds: [7], count: 12, zones: [{ mapId: 1 }], avoidPeace: true, groupName: 'Loups', respawn: true, reincarnateH: 0, ai: true, loot: false });
  expect(genBody({ ...f, groupId: '3', kinds: ['forest'] })).toMatchObject({ groupId: 3, kinds: ['forest'] });
  expect(genDone({ created: 8, asked: 10, group: { name: 'G' }, byType: { Loup: 8 } })).toMatch(/8 monstre.*8 Loup.*2 en moins/);
  expect(genZoneLabel({ mapId: 1 })).toMatch(/Hommes.*toute la carte/); expect(genZoneLabel({ mapId: 2, xMin: 1, yMin: 2, xMax: 3, yMax: 4 })).toMatch(/\(1, 2\) → \(3, 4\)/);
});
test('groupe : seules les valeurs changées partent ; « différents » reste intact ; vide = valeur générale pour l’IA', () => {
  const b = groupDraft(g); expect(b.strength).toBe(''); expect(b.reincarnate_delay_h).toBe(6); expect(groupBody(b, b)).toEqual({});
  expect(groupBody({ ...b, reincarnate_delay_h: '12' }, b)).toEqual({ settings: { reincarnate_delay_h: 12 } });
  expect(groupBody({ ...b, strength: '9', ai_aggro: '', respawn: 'false', name: 'Loups' }, b)).toEqual({ name: 'Loups', settings: { strength: 9, ai_aggro: null, respawn: false } });
  expect(groupBody({ ...b, respawn_limits: [] }, b)).toEqual({ settings: { respawn_limits: [] } });
  expect(groupBody({ ...b, respawn_limits: [{ kind: 'item', ref: '4', max: '2' }] }, b)).toEqual({ settings: { respawn_limits: [{ kind: 'item', ref: 4, max: 2 }] } });
  expect(groupBody({ ...b, hp_max: '' }, b)).toEqual({});   // champ vidé : rien n'est envoyé
  expect(GROUP_STATS.map(s => s[0])).not.toContain('hp_current'); expect(GROUP_STATS.map(s => s[0])).toContain('gold_current');
});
test('réglages du type à appliquer : libellés, valeurs, monstres visés', () => {
  expect(applyLabel('hp_max')).toBe('PV max'); expect(applyLabel('ai_aggro')).toBe('Zone d\'aggro'); expect(applyValue('locomotion', { locomotion: ['land', 'water'] })).toBe('Terrestre + Aquatique'); expect(applyValue('ai_aggro', {})).toBe('valeur générale'); expect(applyValue('ground_immune', { ground_immune: false })).toBe('non');
  const l = [{ id: 1, group_id: 5 }, { id: 2, group_id: null }]; expect(applyTargets(l, '').length).toBe(2); expect(applyTargets(l, '5')).toEqual([l[0]]); expect(applyTargets(l, 'none')).toEqual([l[1]]);
});
test('« + Ajouter » : le type choisi part bien avec la pose', () => {
  const s = fs.readFileSync('src/admin/MonsterDetails.jsx', 'utf8'); expect(s).toContain("placeBody({ ...nw, monsterId: nw.type, gold: '', reincarnateH: '' })");
  expect(placeBody({ type: 4, monsterId: 4, mapId: '1', x: 2, y: 3, gold: '', reincarnateH: '' })).toEqual({ monsterId: 4, mapId: 1, x: 2, y: 3, items: false, resources: false, divine: false });
});
