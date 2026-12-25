import { test, expect } from 'vitest';
import { fxDraft, fxBody, fxSummary, tpOnly, tpCost, tpAreas, tpEnergy } from '../src/lib/spellFx.js'; import { cellSpells } from '../src/lib/cellSpells.js';
import { groupDraft, activationBody, groupSummary } from '../src/admin/building.js'; import { rulesBody, togglePair } from '../src/admin/rules.js'; import { terrain, DEAD_CIRCLE } from '../src/lib/terrain.js';
// Migration 98 : téléportation, mort en un lieu, races qui ne s'attaquent pas.
const info = { energyCost: 25, worldEnergy: 80, doorRadius: 20, teleport: { maxCells: 10 }, from: { mapId: 3, x: 50, y: 50 }, worlds: [{ id: 1, doors: [{ x: 100, y: 100 }] }] };
test('effets : aller-retour brouillon / corps ; option sans monde non enregistrée ; résumé', () => {
  const fx = { teleport: { maxCells: 10 }, worldTeleport: { maps: [1, 2], energy: 80 } };
  expect(fxBody(fxDraft(fx))).toMatchObject(fx); expect(fxBody({ ...fxDraft({}), wtOn: true })).not.toHaveProperty('worldTeleport'); expect(fxBody(fxDraft({}))).not.toHaveProperty('teleport');
  expect(fxBody(fxDraft({ worldTeleport: { maps: [1] } })).worldTeleport).toEqual({ maps: [1] });   // seule : pas d'énergie propre, celle du sort
  expect(tpOnly(fx)).toBe(true); expect(tpOnly({ ...fx, heal: 5 })).toBe(false); expect(fxSummary(fx)).toMatch(/jusqu'à 10 cases.*Monde des Hommes, Monde des Anges/);
});
test('énergie : prorata supérieur, zone des portes élargie, hors de portée', () => {
  expect([1, 5, 10].map(n => tpCost(info.teleport, 25, n))).toEqual([3, 13, 25]);
  expect(tpEnergy(info, 3, { x: 55, y: 48 })).toBe(13); expect(tpEnergy(info, 3, { x: 61, y: 50 })).toBe(null); expect(tpEnergy(info, 3, { x: 50, y: 50 })).toBe(null);
  expect(tpAreas(info, 1)).toEqual([{ x: 100, y: 100, r: 30 }]); expect(tpEnergy(info, 1, { x: 120, y: 100 })).toBe(80); expect(tpEnergy(info, 1, { x: 126, y: 100 })).toBe(95); expect(tpEnergy(info, 1, { x: 131, y: 100 })).toBe(null);
  expect(tpEnergy({ ...info, teleport: null }, 1, { x: 121, y: 100 })).toBe(null); expect(tpEnergy({ ...info, teleport: null }, 3, { x: 51, y: 50 })).toBe(null);
});
test('fiche de case : un sort de téléportation se lance depuis sa propre case', () => {
  const s = { id: 1, effects: { range: 0, teleport: { maxCells: 5 } } }, far = { id: 2, effects: { range: 4, teleport: { maxCells: 5 } } };
  expect(cellSpells([s, far], { dist: 0, entity: null, self: true })).toHaveLength(2); expect(cellSpells([s, far], { dist: 2, entity: { kind: 'monster' } })).toHaveLength(0);
});
test('mort : carte seule ou zone précise ; absente des autres conditions', () => {
  const death = { mapId: 3, x: 21, y: 13, radius: 2 }, g = groupDraft({ races: ['human'], death });
  expect(activationBody([g]).groups[0].death).toEqual(death); expect(activationBody([{ ...g, deathAt: false }]).groups[0].death).toEqual({ mapId: 3, x: null, y: null, radius: 0 });
  expect(activationBody([groupDraft()]).groups[0]).not.toHaveProperty('death'); expect(groupSummary({ death })).toBe('mourir : Monde des Morts en (21, 13) ± 2');
});
test('races qui ne s’attaquent pas : paire sans ordre ; cartes sans interdiction retirées', () => {
  let p = togglePair({}, 3, 'human', 'angel'); expect(p).toEqual({ 3: ['angel|human'] }); expect(rulesBody({ race_pvp: p }).race_pvp).toEqual(p);
  p = togglePair(p, 3, 'angel', 'human'); expect(rulesBody({ race_pvp: p }).race_pvp).toEqual({});
});
test('le cercle : même dessin que le serveur', () => { const k = (dx, dy) => terrain(DEAD_CIRCLE.x + dx, DEAD_CIRCLE.y + dy, 3).kind;
  expect([k(0, 0), k(2, 0), k(3, 0), k(2, 2), k(-2, 2), k(4, 0)]).toEqual(['mountain', 'plain', 'forest', 'plain', 'forest', 'plain']); });
